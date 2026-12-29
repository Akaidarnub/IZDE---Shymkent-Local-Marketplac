'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const session = require('express-session');
const PgSession = require('connect-pg-simple')(session);
const { Pool } = require('pg');
const rateLimit = require('express-rate-limit');
const crypto = require('crypto');

const {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse
} = require('@simplewebauthn/server');

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN;
const RP_ID = process.env.RP_ID;
const RP_NAME = 'IZDE';

const SESSION_SECRET = process.env.SESSION_SECRET;
const DATABASE_URL = process.env.DATABASE_URL;
const SIGNUP_CODE = process.env.SIGNUP_CODE;

if (!FRONTEND_ORIGIN || !RP_ID || !SESSION_SECRET || !DATABASE_URL) {
  console.error(
    'Қате: FRONTEND_ORIGIN, RP_ID, SESSION_SECRET және DATABASE_URL қажет.'
  );
  process.exit(1);
}

if (SESSION_SECRET.length < 32) {
  console.error('SESSION_SECRET кемінде 32 таңбадан тұруы керек.');
  process.exit(1);
}

const isProduction = NODE_ENV === 'production';

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: isProduction ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});

// ------------------------------
// ҚАУІПСІЗДІК ЖӘНЕ CORS
// ------------------------------

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false
}));

app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json({ limit: '100kb' }));

// Басқа сайттан келген POST сұраныстарын қабылдамау
app.use((req, res, next) => {
  if (['POST', 'DELETE'].includes(req.method)) {
    const origin = req.get('origin');

    if (origin !== FRONTEND_ORIGIN) {
      return res.status(403).json({
        success: false,
        message: 'Рұқсат етілмеген сұраныс.'
      });
    }
  }

  next();
});

// ------------------------------
// POSTGRESQL СЕССИЯСЫ
// ------------------------------

app.use(session({
  name: 'izde_session',
  store: new PgSession({
    pool,
    tableName: 'izde_sessions',
    createTableIfMissing: true
  }),
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: 12 * 60 * 60 * 1000
  }
}));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Тым көп әрекет. 15 минуттан кейін қайталаңыз.'
  }
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  standardHeaders: 'draft-8',
  legacyHeaders: false
});

app.use('/api', generalLimiter);

// ------------------------------
// ДЕРЕКҚОР КЕСТЕЛЕРІ
// ------------------------------

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS izde_users (
      id UUID PRIMARY KEY,
      username VARCHAR(80) UNIQUE NOT NULL,
      pin_salt TEXT NOT NULL,
      pin_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS izde_passkeys (
      id BIGSERIAL PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES izde_users(id)
        ON DELETE CASCADE,
      credential_id TEXT UNIQUE NOT NULL,
      public_key TEXT NOT NULL,
      counter BIGINT NOT NULL DEFAULT 0,
      transports JSONB DEFAULT '[]'::jsonb,
      device_type TEXT,
      backed_up BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS izde_passkeys_user_id_idx
      ON izde_passkeys(user_id);
  `);

  console.log('IZDE дерекқоры дайын.');
}

// ------------------------------
// КӨМЕКШІ ФУНКЦИЯЛАР
// ------------------------------

function normalizeUsername(value) {
  return String(value || '').trim().toLowerCase();
}

function validUsername(value) {
  return /^[a-z0-9_.-]{3,80}$/.test(value);
}

function validPin(value) {
  return /^\d{6,12}$/.test(String(value || ''));
}

function hashPin(pin, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(
      String(pin),
      salt,
      64,
      (error, derivedKey) => {
        if (error) return reject(error);
        resolve(derivedKey.toString('hex'));
      }
    );
  });
}

async function verifyPin(pin, salt, savedHash) {
  const calculated = await hashPin(pin, salt);

  const a = Buffer.from(calculated, 'hex');
  const b = Buffer.from(savedHash, 'hex');

  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      success: false,
      message: 'Алдымен жүйеге кіріңіз.'
    });
  }

  next();
}

async function getUserPasskeys(userId) {
  const result = await pool.query(
    `SELECT * FROM izde_passkeys WHERE user_id = $1`,
    [userId]
  );

  return result.rows;
}

function safeUser(user) {
  return {
    id: user.id,
    username: user.username
  };
}

function regenerateSession(req) {
  return new Promise((resolve, reject) => {
    req.session.regenerate(error => {
      if (error) return reject(error);
      resolve();
    });
  });
}

// ------------------------------
// СЕРВЕРДІ ТЕКСЕРУ
// ------------------------------

app.get('/', (req, res) => {
  res.json({
    service: 'IZDE SECURITY SERVER',
    status: 'online',
    version: '1.0.0'
  });
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');

    res.json({
      success: true,
      server: 'online',
      database: 'connected'
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      server: 'online',
      database: 'disconnected'
    });
  }
});

// ------------------------------
// ТІРКЕЛУ ЖӘНЕ PIN-КОД ОРНАТУ
// ------------------------------

app.post('/api/auth/signup', authLimiter, async (req, res, next) => {
  try {
    const username = normalizeUsername(req.body.username);
    const pin = String(req.body.pin || '');
    const signupCode = String(req.body.signupCode || '');

    if (!validUsername(username)) {
      return res.status(400).json({
        success: false,
        message: 'Логин 3-80 таңба болуы керек.'
      });
    }

    if (!validPin(pin)) {
      return res.status(400).json({
        success: false,
        message: 'PIN-код 6-12 саннан тұруы керек.'
      });
    }

    if (SIGNUP_CODE && signupCode !== SIGNUP_CODE) {
      return res.status(403).json({
        success: false,
        message: 'Тіркелу коды дұрыс емес.'
      });
    }

    if (!SIGNUP_CODE) {
      return res.status(503).json({
        success: false,
        message: 'Серверде SIGNUP_CODE орнатылмаған.'
      });
    }

    const existing = await pool.query(
      'SELECT id FROM izde_users WHERE username = $1',
      [username]
    );

    if (existing.rows.length) {
      return res.status(409).json({
        success: false,
        message: 'Бұл логин тіркелген.'
      });
    }

    const id = crypto.randomUUID();
    const salt = crypto.randomBytes(32).toString('hex');
    const pinHash = await hashPin(pin, salt);

    const result = await pool.query(
      `INSERT INTO izde_users
       (id, username, pin_salt, pin_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, username`,
      [id, username, salt, pinHash]
    );

    await regenerateSession(req);

    req.session.userId = id;
    req.session.username = username;

    res.status(201).json({
      success: true,
      message: 'IZDE аккаунты құрылды.',
      user: safeUser(result.rows[0])
    });
  } catch (error) {
    next(error);
  }
});

// ------------------------------
// PIN-КОДПЕН КІРУ
// ------------------------------

app.post('/api/auth/pin/login', authLimiter, async (req, res, next) => {
  try {
    const username = normalizeUsername(req.body.username);
    const pin = String(req.body.pin || '');

    if (!validUsername(username) || !validPin(pin)) {
      return res.status(400).json({
        success: false,
        message: 'Логин немесе PIN-код дұрыс емес.'
      });
    }

    const result = await pool.query(
      'SELECT * FROM izde_users WHERE username = $1',
      [username]
    );

    if (!result.rows.length) {
      return res.status(401).json({
        success: false,
        message: 'Логин немесе PIN-код дұрыс емес.'
      });
    }

    const user = result.rows[0];

    const valid = await verifyPin(
      pin,
      user.pin_salt,
      user.pin_hash
    );

    if (!valid) {
      return res.status(401).json({
        success: false,
        message: 'Логин немесе PIN-код дұрыс емес.'
      });
    }

    await regenerateSession(req);

    req.session.userId = user.id;
    req.session.username = user.username;

    res.json({
      success: true,
      message: 'Жүйеге сәтті кірдіңіз.',
      user: safeUser(user)
    });
  } catch (error) {
    next(error);
  }
});

// ------------------------------
// PASSKEY ТІРКЕУ OPTIONS
// ------------------------------

app.post(
  '/api/auth/passkey/register/options',
  requireLogin,
  async (req, res, next) => {
    try {
      const userResult = await pool.query(
        'SELECT id, username FROM izde_users WHERE id = $1',
        [req.session.userId]
      );

      if (!userResult.rows.length) {
        return res.status(401).json({
          success: false,
          message: 'Қолданушы табылмады.'
        });
      }

      const user = userResult.rows[0];
      const existingKeys = await getUserPasskeys(user.id);

      const options = await generateRegistrationOptions({
        rpName: RP_NAME,
        rpID: RP_ID,
        userName: user.username,
        userID: new Uint8Array(Buffer.from(user.id)),
        attestationType: 'none',
        excludeCredentials: existingKeys.map(key => ({
          id: key.credential_id,
          transports: key.transports || []
        })),
        authenticatorSelection: {
          residentKey: 'preferred',
          userVerification: 'required',
          authenticatorAttachment: 'platform'
        }
      });

      req.session.registrationChallenge = options.challenge;

      res.json(options);
    } catch (error) {
      next(error);
    }
  }
);

// ------------------------------
// PASSKEY ТІРКЕУДІ ТЕКСЕРУ
// ------------------------------

app.post(
  '/api/auth/passkey/register/verify',
  requireLogin,
  async (req, res, next) => {
    try {
      const challenge = req.session.registrationChallenge;

      if (!challenge) {
        return res.status(400).json({
          success: false,
          message: 'Тіркеу сұранысының мерзімі аяқталған.'
        });
      }

      delete req.session.registrationChallenge;

      const verification = await verifyRegistrationResponse({
        response: req.body,
        expectedChallenge: challenge,
        expectedOrigin: FRONTEND_ORIGIN,
        expectedRPID: RP_ID,
        requireUserVerification: true
      });

      if (!verification.verified || !verification.registrationInfo) {
        return res.status(400).json({
          success: false,
          message: 'Биометриялық тіркеу расталмады.'
        });
      }

      const info = verification.registrationInfo;
      const credential = info.credential;

      await pool.query(
        `INSERT INTO izde_passkeys
         (user_id, credential_id, public_key, counter,
          transports, device_type, backed_up)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          req.session.userId,
          credential.id,
          Buffer.from(credential.publicKey).toString('base64'),
          credential.counter,
          JSON.stringify(credential.transports || []),
          info.credentialDeviceType,
          info.credentialBackedUp
        ]
      );

      res.json({
        success: true,
        verified: true,
        message: 'Passkey құрылғыға тіркелді.'
      });
    } catch (error) {
      next(error);
    }
  }
);

// ------------------------------
// PASSKEY АРҚЫЛЫ КІРУ OPTIONS
// ------------------------------

app.post(
  '/api/auth/passkey/login/options',
  authLimiter,
  async (req, res, next) => {
    try {
      const username = normalizeUsername(req.body.username);

      if (!validUsername(username)) {
        return res.status(400).json({
          success: false,
          message: 'Логин дұрыс емес.'
        });
      }

      const userResult = await pool.query(
        'SELECT id, username FROM izde_users WHERE username = $1',
        [username]
      );

      if (!userResult.rows.length) {
        return res.status(401).json({
          success: false,
          message: 'Аккаунт немесе Passkey табылмады.'
        });
      }

      const user = userResult.rows[0];
      const keys = await getUserPasskeys(user.id);

      if (!keys.length) {
        return res.status(404).json({
          success: false,
          message: 'Бұл аккаунтқа Passkey тіркелмеген.'
        });
      }

      const options = await generateAuthenticationOptions({
        rpID: RP_ID,
        userVerification: 'required',
        allowCredentials: keys.map(key => ({
          id: key.credential_id,
          transports: key.transports || []
        }))
      });

      req.session.authenticationChallenge = options.challenge;
      req.session.authenticationUserId = user.id;

      res.json(options);
    } catch (error) {
      next(error);
    }
  }
);

// ------------------------------
// PASSKEY РАСТАУ ЖӘНЕ ЖҮЙЕГЕ КІРУ
// ------------------------------

app.post(
  '/api/auth/passkey/login/verify',
  authLimiter,
  async (req, res, next) => {
    try {
      const challenge = req.session.authenticationChallenge;
      const userId = req.session.authenticationUserId;

      if (!challenge || !userId) {
        return res.status(400).json({
          success: false,
          message: 'Кіру сұранысының мерзімі аяқталған.'
        });
      }

      delete req.session.authenticationChallenge;
      delete req.session.authenticationUserId;

      const result = await pool.query(
        `SELECT * FROM izde_passkeys
         WHERE user_id = $1 AND credential_id = $2`,
        [userId, String(req.body.id || '')]
      );

      if (!result.rows.length) {
        return res.status(401).json({
          success: false,
          message: 'Passkey табылмады.'
        });
      }

      const key = result.rows[0];

      const verification = await verifyAuthenticationResponse({
        response: req.body,
        expectedChallenge: challenge,
        expectedOrigin: FRONTEND_ORIGIN,
        expectedRPID: RP_ID,
        requireUserVerification: true,
        credential: {
          id: key.credential_id,
          publicKey: new Uint8Array(
            Buffer.from(key.public_key, 'base64')
          ),
          counter: Number(key.counter),
          transports: key.transports || []
        }
      });

      if (!verification.verified) {
        return res.status(401).json({
          success: false,
          message: 'Passkey растауы сәтсіз аяқталды.'
        });
      }

      await pool.query(
        'UPDATE izde_passkeys SET counter = $1 WHERE id = $2',
        [
          verification.authenticationInfo.newCounter,
          key.id
        ]
      );

      const userResult = await pool.query(
        'SELECT id, username FROM izde_users WHERE id = $1',
        [userId]
      );

      if (!userResult.rows.length) {
        return res.status(401).json({
          success: false,
          message: 'Қолданушы табылмады.'
        });
      }

      const user = userResult.rows[0];

      await regenerateSession(req);

      req.session.userId = user.id;
      req.session.username = user.username;

      res.json({
        success: true,
        verified: true,
        message: 'Passkey арқылы жүйеге кірдіңіз.',
        user: safeUser(user)
      });
    } catch (error) {
      next(error);
    }
  }
);

// ------------------------------
// ҚОЛДАНУШЫНЫҢ СЕССИЯСЫН ТЕКСЕРУ
// ------------------------------

app.get('/api/auth/me', requireLogin, async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, username FROM izde_users WHERE id = $1',
      [req.session.userId]
    );

    if (!result.rows.length) {
      return res.status(401).json({
        success: false,
        message: 'Аккаунт табылмады.'
      });
    }

    res.json({
      success: true,
      user: safeUser(result.rows[0])
    });
  } catch (error) {
    next(error);
  }
});

// ------------------------------
// ТІРКЕЛГЕН PASSKEY ТІЗІМІ
// ------------------------------

app.get(
  '/api/auth/passkey/list',
  requireLogin,
  async (req, res, next) => {
    try {
      const keys = await getUserPasskeys(req.session.userId);

      res.json({
        success: true,
        passkeys: keys.map(key => ({
          id: key.id,
          createdAt: key.created_at,
          deviceType: key.device_type,
          backedUp: key.backed_up
        }))
      });
    } catch (error) {
      next(error);
    }
  }
);

// ------------------------------
// ЖҮЙЕДЕН ШЫҒУ
// ------------------------------

app.post('/api/auth/logout', (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);

    res.clearCookie('izde_session', {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax'
    });

    res.json({
      success: true,
      message: 'Жүйеден шықтыңыз.'
    });
  });
});

// ------------------------------
// ҚАТЕЛЕРДІ ӨҢДЕУ
// ------------------------------

app.use((error, req, res, next) => {
  console.error('IZDE SERVER ERROR:', error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    success: false,
    message: 'Серверде қате пайда болды.'
  });
});

// ------------------------------
// ІСКЕ ҚОСУ
// ------------------------------

async function startServer() {
  try {
    await pool.query('SELECT 1');
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log('-----------------------------');
      console.log('IZDE SECURITY SERVER READY');
      console.log('Port:', PORT);
      console.log('Environment:', NODE_ENV);
      console.log('RP ID:', RP_ID);
      console.log('-----------------------------');
    });
  } catch (error) {
    console.error('Сервер іске қосылмады:', error);
    process.exit(1);
  }
}

startServer();
