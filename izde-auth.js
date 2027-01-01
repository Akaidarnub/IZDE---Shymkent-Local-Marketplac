
/* =================================================
   IZDE AUTH SYSTEM
   File: izde-auth.js
   Version: 1.0.0
   Kazakhstan Platform
================================================= */

(function () {
  "use strict";

  const CONFIG = {
    API: "/api/auth",
    VERSION: "1.0.0",
    FOUNDER_CODE_LENGTH: 7,
    PIN_MIN_LENGTH: 4,
    PIN_MAX_LENGTH: 6,
    REQUEST_TIMEOUT: 15000
  };

  const state = {
    authenticated: false,
    founder: false,
    accountId: null,
    method: null
  };

  /* =========================================
     API CONNECTION
  ========================================= */

  async function request(endpoint, data = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      CONFIG.REQUEST_TIMEOUT
    );

    try {
      const response = await fetch(
        CONFIG.API + endpoint,
        {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data),
          signal: controller.signal
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Қауіпсіздік тексеруінен өтпеді."
        );
      }

      return result;

    } finally {
      clearTimeout(timeout);
    }
  }

  /* =========================================
     PHONE + IIN VALIDATION
  ========================================= */

  function validatePhone(phone) {
    return /^\+?[\d\s()-]{10,18}$/.test(phone);
  }

  function validateIIN(iin) {
    if (!/^\d{12}$/.test(iin)) return false;

    const digits = [...iin].map(Number);

    const weights1 = [1,2,3,4,5,6,7,8,9,10,11];
    const weights2 = [3,4,5,6,7,8,9,10,11,1,2];

    let sum = digits.slice(0,11)
      .reduce((total, digit, index) =>
        total + digit * weights1[index], 0);

    let check = sum % 11;

    if (check === 10) {
      sum = digits.slice(0,11)
        .reduce((total, digit, index) =>
          total + digit * weights2[index], 0);

      check = sum % 11;
    }

    return check !== 10 && check === digits[11];
  }

  async function verifyIdentity(phone, iin) {
    if (!validatePhone(phone)) {
      throw new Error("Телефон нөмірі дұрыс емес.");
    }

    if (!validateIIN(iin)) {
      throw new Error("ЖСН тексеруінен өтпеді.");
    }

    return request("/identity/start", {
      phone,
      iin
    });
  }

  /* =========================================
     SMS VERIFICATION
  ========================================= */

  async function verifySMS(sessionId, smsCode) {
    if (!/^\d{6}$/.test(smsCode)) {
      throw new Error("SMS коды 6 саннан тұруы керек.");
    }

    return request("/sms/verify", {
      sessionId,
      code: smsCode
    });
  }

  /* =========================================
     FACE VERIFICATION
  ========================================= */

  async function verifyFace(sessionId, challengeResult) {
    if (!sessionId || !challengeResult) {
      throw new Error("Бет-әлпетті тексеру деректері жоқ.");
    }

    return request("/face/verify", {
      sessionId,
      challengeResult
    });
  }

  /* =========================================
     WEBAUTHN / FINGERPRINT
  ========================================= */

  function decodeBase64URL(value) {
    const base64 = value
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const binary = atob(
      base64 + "=".repeat((4 - base64.length % 4) % 4)
    );

    return Uint8Array.from(binary, c => c.charCodeAt(0));
  }

  function encodeBase64URL(buffer) {
    return btoa(
      String.fromCharCode(...new Uint8Array(buffer))
    )
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "");
  }

  function preparePublicKey(options) {
    const result = {...options};

    result.challenge = decodeBase64URL(options.challenge);

    if (options.user) {
      result.user = {
        ...options.user,
        id: decodeBase64URL(options.user.id)
      };
    }

    if (options.allowCredentials) {
      result.allowCredentials = options.allowCredentials.map(item => ({
        ...item,
        id: decodeBase64URL(item.id)
      }));
    }

    if (options.excludeCredentials) {
      result.excludeCredentials = options.excludeCredentials.map(item => ({
        ...item,
        id: decodeBase64URL(item.id)
      }));
    }

    return result;
  }

  function credentialToJSON(credential) {
    const response = {
      clientDataJSON: encodeBase64URL(
        credential.response.clientDataJSON
      )
    };

    if (credential.response.attestationObject) {
      response.attestationObject = encodeBase64URL(
        credential.response.attestationObject
      );
    }

    if (credential.response.authenticatorData) {
      response.authenticatorData = encodeBase64URL(
        credential.response.authenticatorData
      );
    }

    if (credential.response.signature) {
      response.signature = encodeBase64URL(
        credential.response.signature
      );
    }

    if (credential.response.userHandle) {
      response.userHandle = encodeBase64URL(
        credential.response.userHandle
      );
    }

    return {
      id: credential.id,
      rawId: encodeBase64URL(credential.rawId),
      type: credential.type,
      response,
      clientExtensionResults:
        credential.getClientExtensionResults()
    };
  }

  async function registerFingerprint() {
    if (!window.PublicKeyCredential ||
        !navigator.credentials) {
      throw new Error(
        "Бұл құрылғы биометриялық кіруді қолдамайды."
      );
    }

    const options = await request("/webauthn/register/options");

    const credential = await navigator.credentials.create({
      publicKey: preparePublicKey(options.publicKey)
    });

    if (!credential) {
      throw new Error("Биометрия тіркелмеді.");
    }

    return request("/webauthn/register/verify", {
      credential: credentialToJSON(credential),
      challengeId: options.challengeId
    });
  }

  async function loginFingerprint() {
    if (!window.PublicKeyCredential ||
        !navigator.credentials) {
      throw new Error("Биометрия қолжетімсіз.");
    }

    const options = await request("/webauthn/login/options");

    const credential = await navigator.credentials.get({
      publicKey: preparePublicKey(options.publicKey)
    });

    if (!credential) {
      throw new Error("Кіру орындалмады.");
    }

    const result = await request("/webauthn/login/verify", {
      credential: credentialToJSON(credential),
      challengeId: options.challengeId
    });

    setAuthenticated(result);
    return result;
  }

  /* =========================================
     PIN ALTERNATIVE
  ========================================= */

  async function setupPIN(sessionId, pin) {
    if (!new RegExp(
      "^\\d{" + CONFIG.PIN_MIN_LENGTH +
      "," + CONFIG.PIN_MAX_LENGTH + "}$"
    ).test(pin)) {
      throw new Error("PIN-код 4–6 сан болуы керек.");
    }

    return request("/pin/setup", {
      sessionId,
      pin
    });
  }

  async function loginPIN(pin) {
    if (!/^\d{4,6}$/.test(pin)) {
      throw new Error("PIN-код дұрыс емес.");
    }

    const result = await request("/pin/login", {pin});

    setAuthenticated(result);
    return result;
  }

  /* =========================================
     FOUNDER ACCESS — 7 CHARACTERS
  ========================================= */

  async function founderLogin(code) {
    if (typeof code !== "string" ||
        code.length !== CONFIG.FOUNDER_CODE_LENGTH) {
      throw new Error(
        "Құрылтайшы коды дәл 7 таңбадан тұруы керек."
      );
    }

    if (!/^[A-Za-z0-9]{7}$/.test(code)) {
      throw new Error(
        "7 таңбалы әріп-сан кодын енгізіңіз."
      );
    }

    const result = await request("/founder/login", {
      code
    });

    if (!result.authenticated || !result.founder) {
      throw new Error("Құрылтайшы рұқсаты берілмеді.");
    }

    state.founder = true;
    setAuthenticated(result);

    return result;
  }

  /* =========================================
     AUTH STATE
  ========================================= */

  function setAuthenticated(result) {
    state.authenticated = true;
    state.accountId = result.accountId || null;
    state.method = result.method || null;

    window.dispatchEvent(
      new CustomEvent("izde:authenticated", {
        detail: {
          founder: state.founder,
          method: state.method
        }
      })
    );
  }

  async function logout() {
    await request("/logout");

    state.authenticated = false;
    state.founder = false;
    state.accountId = null;
    state.method = null;

    window.dispatchEvent(
      new Event("izde:logout")
    );
  }

  /* =========================================
     PUBLIC INTERFACE
  ========================================= */

  window.IZDE_AUTH = Object.freeze({
    version: CONFIG.VERSION,
    verifyIdentity,
    verifySMS,
    verifyFace,
    registerFingerprint,
    loginFingerprint,
    setupPIN,
    loginPIN,
    founderLogin,
    logout,
    getState: () => ({...state})
  });

})();
