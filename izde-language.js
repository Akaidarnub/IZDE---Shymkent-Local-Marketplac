/* ==========================================
   IZDE — 15 LANGUAGE SYSTEM
   Version 1.1.0
   ALWAYS VISIBLE LANGUAGE BUTTON
========================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "izde_selected_language";
  const DEFAULT_LANGUAGE = "kk";

  const languages = [
    { id: "kk", name: "Қазақша", flag: "🇰🇿" },
    { id: "ru", name: "Русский", flag: "🇷🇺" },
    { id: "en", name: "English", flag: "🇬🇧" },
    { id: "zh", name: "中文", flag: "🇨🇳" },
    { id: "tr", name: "Türkçe", flag: "🇹🇷" },
    { id: "de", name: "Deutsch", flag: "🇩🇪" },
    { id: "fr", name: "Français", flag: "🇫🇷" },
    { id: "ko", name: "한국어", flag: "🇰🇷" },
    { id: "ja", name: "日本語", flag: "🇯🇵" },
    { id: "ar", name: "العربية", flag: "🇸🇦" },
    { id: "uz", name: "O‘zbekcha", flag: "🇺🇿" },
    { id: "es", name: "Español", flag: "🇪🇸" },
    { id: "it", name: "Italiano", flag: "🇮🇹" },
    { id: "pl", name: "Polski", flag: "🇵🇱" },
    { id: "hi", name: "हिन्दी", flag: "🇮🇳" }
  ];

  const translations = __TRANSLATIONS__;

  const IZDELanguage = {
    languages,
    translations,
    currentLanguage: DEFAULT_LANGUAGE,

    init: function () {
      let saved = DEFAULT_LANGUAGE;

      try {
        saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANGUAGE;
      } catch (error) {}

      this.currentLanguage = languages.some(x => x.id === saved)
        ? saved : DEFAULT_LANGUAGE;

      this.applyDocumentLanguage();
      this.createLanguageButton();

      return this.currentLanguage;
    },

    t: function (key) {
      const dictionary = translations[this.currentLanguage] || {};
      return dictionary[key] ||
        (translations.kk && translations.kk[key]) || key;
    },

    setLanguage: function (id) {
      if (!languages.some(x => x.id === id)) return false;

      this.currentLanguage = id;

      try {
        localStorage.setItem(STORAGE_KEY, id);
      } catch (error) {}

      this.applyDocumentLanguage();
      this.updateLanguageButton();

      document.dispatchEvent(
        new CustomEvent("izde:languageChanged", {
          detail: { language: id }
        })
      );

      return true;
    },

    apply: function (root) {
      const container = root || document;

      container.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = this.t(el.dataset.i18n);
      });

      container.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        el.placeholder = this.t(el.dataset.i18nPlaceholder);
      });

      container.querySelectorAll("[data-i18n-title]").forEach(el => {
        el.title = this.t(el.dataset.i18nTitle);
      });

      container.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
        el.setAttribute("aria-label", this.t(el.dataset.i18nAriaLabel));
      });
    },

    applyDocumentLanguage: function () {
      document.documentElement.lang = this.currentLanguage;
      document.documentElement.dir =
        this.currentLanguage === "ar" ? "rtl" : "ltr";

      this.apply(document);
    },

    createLanguageButton: function () {
      if (document.getElementById("izde-language-button")) return;

      const button = document.createElement("button");
      button.id = "izde-language-button";
      button.type = "button";

      Object.assign(button.style, {
        position: "fixed",
        top: "12px",
        right: "12px",
        zIndex: "999998",
        padding: "10px 13px",
        border: "1px solid #0aa77e",
        borderRadius: "30px",
        background: "#087f62",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0 3px 12px rgba(0,0,0,.2)"
      });

      button.addEventListener("click", () => {
        this.openPicker();
      });

      document.body.appendChild(button);
      this.updateLanguageButton();
    },

    updateLanguageButton: function () {
      const button = document.getElementById("izde-language-button");
      if (!button) return;

      const selected = languages.find(
        x => x.id === this.currentLanguage
      );

      button.textContent = "🌐 " +
        (selected ? selected.flag + " " + selected.id.toUpperCase() : "KK");

      button.title = this.t("change_language");
    },

    openPicker: function () {
      const old = document.getElementById("izde-language-overlay");
      if (old) old.remove();

      const overlay = document.createElement("div");
      overlay.id = "izde-language-overlay";

      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "999999",
        background: "rgba(0,0,0,.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "15px"
      });

      const panel = document.createElement("div");

      Object.assign(panel.style, {
        background: "#ffffff",
        color: "#18352c",
        borderRadius: "18px",
        padding: "20px",
        width: "100%",
        maxWidth: "430px",
        maxHeight: "85vh",
        overflowY: "auto",
        fontFamily: "Arial,sans-serif"
      });

      const heading = document.createElement("h2");
      heading.textContent = this.t("choose_language");

      const close = document.createElement("button");
      close.type = "button";
      close.textContent = "✕";
      close.setAttribute("aria-label", "Close");

      Object.assign(close.style, {
        float: "right",
        border: "0",
        background: "transparent",
        fontSize: "20px",
        cursor: "pointer",
        color: "#18352c"
      });

      close.addEventListener("click", () => overlay.remove());

      const list = document.createElement("div");

      Object.assign(list.style, {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "8px",
        clear: "both"
      });

      languages.forEach(language => {
        const item = document.createElement("button");
        item.type = "button";
        item.textContent = language.flag + " " + language.name;

        Object.assign(item.style, {
          padding: "13px 7px",
          borderRadius: "10px",
          border: language.id === this.currentLanguage
            ? "2px solid #087f62" : "1px solid #d5e5dd",
          background: language.id === this.currentLanguage
            ? "#dff4e9" : "#f7faf8",
          color: "#18352c",
          cursor: "pointer",
          fontSize: "14px"
        });

        item.addEventListener("click", () => {
          this.setLanguage(language.id);
          overlay.remove();
        });

        list.appendChild(item);
      });

      panel.appendChild(close);
      panel.appendChild(heading);
      panel.appendChild(list);
      overlay.appendChild(panel);

      overlay.addEventListener("click", event => {
        if (event.target === overlay) overlay.remove();
      });

      document.body.appendChild(overlay);
    }
  };

  window.IZDELanguage = IZDELanguage;

  function start() {
    IZDELanguage.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

})();
