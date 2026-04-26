/* ============================================================
   Prieigos filtras LRMD diplomams.

   Slaptažodis saugomas kaip SHA-256 hash. Po sėkmingo
   prisijungimo — tokenas saugomas localStorage'e 30 dienų.
   ============================================================ */
(function () {
  const REQUIRED_USER = "LRMD";
  const REQUIRED_PASS_HASH =
    "122742517b0c0c879956aed3698029a60f8f15f2bf6ea46331de8a9c71e93076";
  const STORAGE_KEY = "lrmd_diplomai_auth";
  const TOKEN_VALID_MS = 30 * 24 * 60 * 60 * 1000;

  function hasValidToken() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const obj = JSON.parse(raw);
      if (!obj.t || !obj.h) return false;
      if (obj.h !== REQUIRED_PASS_HASH) return false;
      const age = Date.now() - obj.t;
      return age >= 0 && age < TOKEN_VALID_MS;
    } catch (e) {
      return false;
    }
  }

  async function sha256(text) {
    const buf = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function buildLoginUI() {
    document.documentElement.style.overflow = "hidden";

    const overlay = document.createElement("div");
    overlay.id = "auth-overlay";
    overlay.innerHTML = `
      <style>
        #auth-overlay {
          position: fixed; inset: 0; z-index: 99999;
          background: linear-gradient(135deg, #1B2575 0%, #0d143f 100%);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Open Sans', sans-serif;
        }
        #auth-card {
          background: white;
          padding: 40px 48px 36px;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          max-width: 380px;
          width: 90%;
          text-align: center;
        }
        #auth-card h1 {
          margin: 0 0 6px;
          font-size: 22px;
          color: #1B2575;
          font-weight: 700;
        }
        #auth-card .auth-sub {
          color: #777;
          font-size: 13px;
          margin-bottom: 24px;
        }
        #auth-card label {
          display: block;
          text-align: left;
          font-size: 12px;
          color: #555;
          font-weight: 600;
          margin-bottom: 12px;
        }
        #auth-card input {
          width: 100%;
          padding: 9px 12px;
          margin-top: 4px;
          border: 1px solid #bbb;
          border-radius: 6px;
          font-size: 14px;
          font-family: inherit;
          box-sizing: border-box;
          color: #222;
        }
        #auth-card input:focus {
          outline: 2px solid #1B2575;
          border-color: #1B2575;
        }
        #auth-card button {
          width: 100%;
          padding: 11px;
          background: #1B2575;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 8px;
        }
        #auth-card button:hover { background: #2a3a9a; }
        #auth-error {
          color: #c0392b;
          font-size: 12px;
          margin-top: 10px;
          min-height: 16px;
        }
        #auth-card .auth-foot {
          margin-top: 18px;
          font-size: 11px;
          color: #999;
        }
      </style>
      <div id="auth-card">
        <h1>LRMD diplomai</h1>
        <div class="auth-sub">Prisijungimas reikalingas</div>
        <form id="auth-form">
          <label>Vartotojo vardas
            <input id="auth-user" type="text" autocomplete="username" autofocus>
          </label>
          <label>Slaptažodis
            <input id="auth-pass" type="password" autocomplete="current-password">
          </label>
          <button type="submit">Prisijungti</button>
          <div id="auth-error"></div>
        </form>
        <div class="auth-foot">Susisiek su LRMD dėl prieigos</div>
      </div>
    `;
    document.body.appendChild(overlay);

    const form = document.getElementById("auth-form");
    const userInput = document.getElementById("auth-user");
    const passInput = document.getElementById("auth-pass");
    const errorEl = document.getElementById("auth-error");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorEl.textContent = "";
      const user = userInput.value.trim();
      const pass = passInput.value;
      if (!user || !pass) {
        errorEl.textContent = "Užpildyk abu laukus";
        return;
      }
      if (user !== REQUIRED_USER) {
        errorEl.textContent = "Neteisingas vartotojo vardas arba slaptažodis";
        passInput.value = "";
        return;
      }
      const hash = await sha256(pass);
      if (hash !== REQUIRED_PASS_HASH) {
        errorEl.textContent = "Neteisingas vartotojo vardas arba slaptažodis";
        passInput.value = "";
        return;
      }
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ t: Date.now(), h: REQUIRED_PASS_HASH })
        );
      } catch (e) {}
      overlay.remove();
      document.documentElement.style.overflow = "";
    });
  }

  if (!hasValidToken()) {
    if (document.body) {
      buildLoginUI();
    } else {
      document.addEventListener("DOMContentLoaded", buildLoginUI);
    }
  }
})();
