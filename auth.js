
/* =====================================================
   IZDE AUTH SECURITY
   PIN + WebAuthn Passkey + Session
   Version: 1.0
   ===================================================== */

(() => {
  "use strict";

  const CONFIG = {
    sessionKey: "izde_auth_session",
    pinKey: "izde_auth_pin_hash",
    credentialKey: "izde_passkey_id",
    maxAttempts: 5,
    lockTime: 60 * 1000,
    sessionTime: 15 * 60 * 1000
  };

  const $ = (id) => document.getElementById(id);

  let attempts = 0;
  let lockedUntil = 0;

  // Base64URL helpers
  function toBase64URL(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    bytes.forEach(byte => binary += String.fromCharCode(byte));

    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  function fromBase64URL(value) {
    const base64 = value
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
    const binary = atob(padded);

    return Uint8Array.from(binary, char => char.charCodeAt(0));
  }

  // Secure random challenge
  function randomChallenge(size = 32) {
    const bytes = new Uint8Array(size);
    crypto.getRandomValues(bytes);
    return bytes;
  }

  // PIN hashing
  async function hashPIN(pin, salt) {
    const data = new TextEncoder().encode(pin + ":" + salt);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return toBase64URL(hash);
  }

  function getSalt() {
    let salt = localStorage.getItem("izde_auth_salt");

    if (!salt) {
      salt = toBase64URL(randomChallenge(16));
      localStorage.setItem("izde_auth_salt", salt);
    }

    return salt;
  }

  // PIN setup
  async function setPIN(pin) {
    if (!/^\d{6}$/.test(pin)) {
      throw new Error("PIN 6 саннан тұруы керек.");
    }

    const salt = getSalt();
    const hash = await hashPIN(pin, salt);

    localStorage.setItem(CONFIG.pinKey, hash);

    return true;
  }

  // PIN verification
  async function verifyPIN(pin) {
    if (Date.now() < lockedUntil) {
      throw new Error("Қауіпсіздік үшін уақытша бұғатталды.");
    }

    const savedHash = localStorage.getItem(CONFIG.pinKey);

    if (!savedHash) {
      throw new Error("Алдымен PIN-код орнатыңыз.");
    }

    const enteredHash = await hashPIN(pin, getSalt());

    if (enteredHash !== savedHash) {
      attempts++;

      if (attempts >= CONFIG.maxAttempts) {
        lockedUntil = Date.now() + CONFIG.lockTime;
        attempts = 0;
      }

      throw new Error("PIN-код қате.");
    }

    attempts = 0;
    createSession();

    return true;
  }

  // Session
  function createSession() {
    const session = {
      authenticated: true,
      createdAt: Date.now(),
      expiresAt: Date.now() + CONFIG.sessionTime
    };

    sessionStorage.setItem(
      CONFIG.sessionKey,
      JSON.stringify(session)
    );
  }

  function isAuthenticated() {
    try {
      const session = JSON.parse(
        sessionStorage.getItem(CONFIG.sessionKey) || "null"
      );

      if (
        !session ||
        session.authenticated !== true ||
        Date.now() > session.expiresAt
      ) {
        logout();
        return false;
      }

      return true;
    } catch {
      logout();
      return false;
    }
  }

  function logout() {
    sessionStorage.removeItem(CONFIG.sessionKey);
  }

  // WebAuthn availability
  function isPasskeyAvailable() {
    return !!(
      window.PublicKeyCredential &&
      navigator.credentials &&
      window.isSecureContext
    );
  }

  // Register Passkey
  async function registerPasskey(userId) {
    if (!isPasskeyAvailable()) {
      throw new Error("Бұл құрылғыда Passkey қолжетімсіз.");
    }

    const challenge = randomChallenge();

    const credential = await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: {
          name: "IZDE",
          id: location.hostname
        },
        user: {
          id: new TextEncoder().encode(userId),
          name: userId,
          displayName: "IZDE қолданушысы"
        },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },
          { type: "public-key", alg: -257 }
        ],
        authenticatorSelection: {
          residentKey: "preferred",
          userVerification: "required"
        },
        timeout: 60000,
        attestation: "none"
      }
    });

    if (!credential) {
      throw new Error("Passkey тіркелмеді.");
    }

    // This is only a local demo record.
    // Production must store the public key on the server.
    localStorage.setItem(
      CONFIG.credentialKey,
      toBase64URL(credential.rawId)
    );

    return true;
  }

  // Authenticate with Passkey
  async function verifyPasskey() {
    if (!isPasskeyAvailable()) {
      throw new Error("Passkey қолжетімсіз.");
    }

    const savedId = localStorage.getItem(CONFIG.credentialKey);

    if (!savedId) {
      throw new Error("Алдымен Passkey тіркеу қажет.");
    }

    const challenge = randomChallenge();

    const credential = await navigator.credentials.get({
      publicKey: {
        challenge,
        rpId: location.hostname,
        allowCredentials: [
          {
            type: "public-key",
            id: fromBase64URL(savedId)
          }
        ],
        userVerification: "required",
        timeout: 60000
      }
    });

    if (!credential) {
      throw new Error("Биометриялық растау өтпеді.");
    }

    // Production must verify the signed assertion on the server.
    throw new Error(
      "Серверлік WebAuthn тексеруі қосылмаған. Кіру расталған жоқ."
    );
  }

  // Public API
  window.IZDEAuth = {
    setPIN,
    verifyPIN,
    registerPasskey,
    verifyPasskey,
    isPasskeyAvailable,
    isAuthenticated,
    createSession,
    logout
  };

})();
