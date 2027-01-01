
/* ==========================================
   IZDE — 15 LANGUAGE SYSTEM
   Version 2.0.0
   FULL LANGUAGE SWITCHER
   15 LANGUAGES
   INSTANT SWITCH
   AUTO SAVE
========================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "izde_selected_language";
  const DEFAULT_LANGUAGE = "kk";
  const BUTTON_ID = "izde-language-button";
  const OVERLAY_ID = "izde-language-overlay";

  // ==========================================
  // 1. 15 ТІЛ
  // ==========================================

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

  // ==========================================
  // 2. НЕГІЗГІ АУДАРМАЛАР
  // ==========================================

  const translations = {
    kk: {
      choose_language: "Тілді таңдаңыз",
      home: "Басты бет",
      market: "Нарық",
      seller: "Сатушы",
      animals: "Жануарлар",
      vehicles: "Көліктер",
      jobs: "Жұмыс",
      agri: "Ауыл шаруашылығы",
      property: "Жылжымайтын мүлік",
      services: "Қызметтер",
      food: "Тағам",
      health: "Денсаулық",
      education: "Білім",
      travel: "Саяхат",
      translate: "Аудармашы",
      delivery: "Жеткізу",
      admin: "Әкімшілік",
      security: "Қауіпсіздік",
      search: "Іздеу",
      save: "Сақтау",
      cancel: "Болдырмау",
      settings: "Баптаулар",
      language: "Тіл",
      change_language: "Тілді өзгерту",
      close: "Жабу",
      selected_language: "Таңдалған тіл",
      customer: "Сатып алушы",
      government: "Қоғамдық және мемлекеттік қызметтер",
      map: "IZDE MAP",
      services_title: "IZDE қызметтері"
    },

    ru: {
      choose_language: "Выберите язык",
      home: "Главная",
      market: "Рынок",
      seller: "Продавец",
      animals: "Животные",
      vehicles: "Транспорт",
      jobs: "Работа",
      agri: "Сельское хозяйство",
      property: "Недвижимость",
      services: "Услуги",
      food: "Еда",
      health: "Здоровье",
      education: "Образование",
      travel: "Путешествия",
      translate: "Переводчик",
      delivery: "Доставка",
      admin: "Администрирование",
      security: "Безопасность",
      search: "Поиск",
      save: "Сохранить",
      cancel: "Отмена",
      settings: "Настройки",
      language: "Язык",
      change_language: "Изменить язык",
      close: "Закрыть",
      selected_language: "Выбранный язык",
      customer: "Покупатель",
      government: "Общественные и государственные услуги",
      map: "IZDE MAP",
      services_title: "Сервисы IZDE"
    },

    en: {
      choose_language: "Choose your language",
      home: "Home",
      market: "Marketplace",
      seller: "Seller",
      animals: "Animals",
      vehicles: "Vehicles",
      jobs: "Jobs",
      agri: "Agriculture",
      property: "Property",
      services: "Services",
      food: "Food",
      health: "Health",
      education: "Education",
      travel: "Travel",
      translate: "Translator",
      delivery: "Delivery",
      admin: "Administration",
      security: "Security",
      search: "Search",
      save: "Save",
      cancel: "Cancel",
      settings: "Settings",
      language: "Language",
      change_language: "Change language",
      close: "Close",
      selected_language: "Selected language",
      customer: "Customer",
      government: "Public and Government Services",
      map: "IZDE MAP",
      services_title: "IZDE Services"
    },

    zh: {
      choose_language: "选择语言",
      home: "首页",
      market: "市场",
      seller: "卖家",
      animals: "动物",
      vehicles: "车辆",
      jobs: "工作",
      agri: "农业",
      property: "房地产",
      services: "服务",
      food: "食品",
      health: "健康",
      education: "教育",
      travel: "旅行",
      translate: "翻译",
      delivery: "配送",
      admin: "管理",
      security: "安全",
      search: "搜索",
      save: "保存",
      cancel: "取消",
      settings: "设置",
      language: "语言",
      change_language: "更改语言",
      close: "关闭",
      selected_language: "已选择语言",
      customer: "买家",
      government: "公共和政府服务",
      map: "IZDE MAP",
      services_title: "IZDE 服务"
    },

    tr: {
      choose_language: "Dil seçin",
      home: "Ana sayfa",
      market: "Pazar",
      seller: "Satıcı",
      animals: "Hayvanlar",
      vehicles: "Araçlar",
      jobs: "İş",
      agri: "Tarım",
      property: "Gayrimenkul",
      services: "Hizmetler",
      food: "Yemek",
      health: "Sağlık",
      education: "Eğitim",
      travel: "Seyahat",
      translate: "Çevirmen",
      delivery: "Teslimat",
      admin: "Yönetim",
      security: "Güvenlik",
      search: "Ara",
      save: "Kaydet",
      cancel: "İptal",
      settings: "Ayarlar",
      language: "Dil",
      change_language: "Dili değiştir",
      close: "Kapat",
      selected_language: "Seçilen dil",
      customer: "Müşteri",
      government: "Kamu ve Devlet Hizmetleri",
      map: "IZDE MAP",
      services_title: "IZDE Hizmetleri"
    },

    de: {
      choose_language: "Sprache auswählen",
      home: "Startseite",
      market: "Marktplatz",
      seller: "Verkäufer",
      animals: "Tiere",
      vehicles: "Fahrzeuge",
      jobs: "Arbeit",
      agri: "Landwirtschaft",
      property: "Immobilien",
      services: "Dienstleistungen",
      food: "Essen",
      health: "Gesundheit",
      education: "Bildung",
      travel: "Reisen",
      translate: "Übersetzer",
      delivery: "Lieferung",
      admin: "Verwaltung",
      security: "Sicherheit",
      search: "Suche",
      save: "Speichern",
      cancel: "Abbrechen",
      settings: "Einstellungen",
      language: "Sprache",
      change_language: "Sprache ändern",
      close: "Schließen",
      selected_language: "Ausgewählte Sprache",
      customer: "Kunde",
      government: "Öffentliche und staatliche Dienste",
      map: "IZDE MAP",
      services_title: "IZDE Dienste"
    },

    fr: {
      choose_language: "Choisissez une langue",
      home: "Accueil",
      market: "Marché",
      seller: "Vendeur",
      animals: "Animaux",
      vehicles: "Véhicules",
      jobs: "Emplois",
      agri: "Agriculture",
      property: "Immobilier",
      services: "Services",
      food: "Nourriture",
      health: "Santé",
      education: "Éducation",
      travel: "Voyage",
      translate: "Traducteur",
      delivery: "Livraison",
      admin: "Administration",
      security: "Sécurité",
      search: "Rechercher",
      save: "Enregistrer",
      cancel: "Annuler",
      settings: "Paramètres",
      language: "Langue",
      change_language: "Changer de langue",
      close: "Fermer",
      selected_language: "Langue sélectionnée",
      customer: "Acheteur",
      government: "Services publics et gouvernementaux",
      map: "IZDE MAP",
      services_title: "Services IZDE"
    },

    ko: {
      choose_language: "언어 선택",
      home: "홈",
      market: "시장",
      seller: "판매자",
      animals: "동물",
      vehicles: "차량",
      jobs: "일자리",
      agri: "농업",
      property: "부동산",
      services: "서비스",
      food: "음식",
      health: "건강",
      education: "교육",
      travel: "여행",
      translate: "번역기",
      delivery: "배달",
      admin: "관리",
      security: "보안",
      search: "검색",
      save: "저장",
      cancel: "취소",
      settings: "설정",
      language: "언어",
      change_language: "언어 변경",
      close: "닫기",
      selected_language: "선택한 언어",
      customer: "구매자",
      government: "공공 및 정부 서비스",
      map: "IZDE MAP",
      services_title: "IZDE 서비스"
    },

    ja: {
      choose_language: "言語を選択",
      home: "ホーム",
      market: "マーケット",
      seller: "販売者",
      animals: "動物",
      vehicles: "車両",
      jobs: "仕事",
      agri: "農業",
      property: "不動産",
      services: "サービス",
      food: "食べ物",
      health: "健康",
      education: "教育",
      travel: "旅行",
      translate: "翻訳",
      delivery: "配達",
      admin: "管理",
      security: "セキュリティ",
      search: "検索",
      save: "保存",
      cancel: "キャンセル",
      settings: "設定",
      language: "言語",
      change_language: "言語を変更",
      close: "閉じる",
      selected_language: "選択した言語",
      customer: "購入者",
      government: "公共・政府サービス",
      map: "IZDE MAP",
      services_title: "IZDE サービス"
    },

    ar: {
      choose_language: "اختر اللغة",
      home: "الرئيسية",
      market: "السوق",
      seller: "البائع",
      animals: "الحيوانات",
      vehicles: "المركبات",
      jobs: "الوظائف",
      agri: "الزراعة",
      property: "العقارات",
      services: "الخدمات",
      food: "الطعام",
      health: "الصحة",
      education: "التعليم",
      travel: "السفر",
      translate: "المترجم",
      delivery: "التوصيل",
      admin: "الإدارة",
      security: "الأمان",
      search: "بحث",
      save: "حفظ",
      cancel: "إلغاء",
      settings: "الإعدادات",
      language: "اللغة",
      change_language: "تغيير اللغة",
      close: "إغلاق",
      selected_language: "اللغة المختارة",
      customer: "المشتري",
      government: "الخدمات العامة والحكومية",
      map: "IZDE MAP",
      services_title: "خدمات IZDE"
    },

    uz: {
      choose_language: "Tilni tanlang",
      home: "Bosh sahifa",
      market: "Bozor",
      seller: "Sotuvchi",
      animals: "Hayvonlar",
      vehicles: "Transport",
      jobs: "Ish",
      agri: "Qishloq xo‘jaligi",
      property: "Ko‘chmas mulk",
      services: "Xizmatlar",
      food: "Taom",
      health: "Salomatlik",
      education: "Ta'lim",
      travel: "Sayohat",
      translate: "Tarjimon",
      delivery: "Yetkazib berish",
      admin: "Boshqaruv",
      security: "Xavfsizlik",
      search: "Qidirish",
      save: "Saqlash",
      cancel: "Bekor qilish",
      settings: "Sozlamalar",
      language: "Til",
      change_language: "Tilni o‘zgartirish",
      close: "Yopish",
      selected_language: "Tanlangan til",
      customer: "Xaridor",
      government: "Jamoat va davlat xizmatlari",
      map: "IZDE MAP",
      services_title: "IZDE xizmatlari"
    },

    es: {
      choose_language: "Elige un idioma",
      home: "Inicio",
      market: "Mercado",
      seller: "Vendedor",
      animals: "Animales",
      vehicles: "Vehículos",
      jobs: "Empleos",
      agri: "Agricultura",
      property: "Propiedades",
      services: "Servicios",
      food: "Comida",
      health: "Salud",
      education: "Educación",
      travel: "Viajes",
      translate: "Traductor",
      delivery: "Entrega",
      admin: "Administración",
      security: "Seguridad",
      search: "Buscar",
      save: "Guardar",
      cancel: "Cancelar",
      settings: "Ajustes",
      language: "Idioma",
      change_language: "Cambiar idioma",
      close: "Cerrar",
      selected_language: "Idioma seleccionado",
      customer: "Comprador",
      government: "Servicios públicos y gubernamentales",
      map: "IZDE MAP",
      services_title: "Servicios IZDE"
    },

    it: {
      choose_language: "Scegli la lingua",
      home: "Home",
      market: "Mercato",
      seller: "Venditore",
      animals: "Animali",
      vehicles: "Veicoli",
      jobs: "Lavoro",
      agri: "Agricoltura",
      property: "Immobili",
      services: "Servizi",
      food: "Cibo",
      health: "Salute",
      education: "Istruzione",
      travel: "Viaggi",
      translate: "Traduttore",
      delivery: "Consegna",
      admin: "Amministrazione",
      security: "Sicurezza",
      search: "Cerca",
      save: "Salva",
      cancel: "Annulla",
      settings: "Impostazioni",
      language: "Lingua",
      change_language: "Cambia lingua",
      close: "Chiudi",
      selected_language: "Lingua selezionata",
      customer: "Acquirente",
      government: "Servizi pubblici e governativi",
      map: "IZDE MAP",
      services_title: "Servizi IZDE"
    },

    pl: {
      choose_language: "Wybierz język",
      home: "Strona główna",
      market: "Rynek",
      seller: "Sprzedawca",
      animals: "Zwierzęta",
      vehicles: "Pojazdy",
      jobs: "Praca",
      agri: "Rolnictwo",
      property: "Nieruchomości",
      services: "Usługi",
      food: "Jedzenie",
      health: "Zdrowie",
      education: "Edukacja",
      travel: "Podróże",
      translate: "Tłumacz",
      delivery: "Dostawa",
      admin: "Administracja",
      security: "Bezpieczeństwo",
      search: "Szukaj",
      save: "Zapisz",
      cancel: "Anuluj",
      settings: "Ustawienia",
      language: "Język",
      change_language: "Zmień język",
      close: "Zamknij",
      selected_language: "Wybrany język",
      customer: "Kupujący",
      government: "Usługi publiczne i rządowe",
      map: "IZDE MAP",
      services_title: "Usługi IZDE"
    },

    hi: {
      choose_language: "भाषा चुनें",
      home: "होम",
      market: "बाज़ार",
      seller: "विक्रेता",
      animals: "जानवर",
      vehicles: "वाहन",
      jobs: "नौकरी",
      agri: "कृषि",
      property: "संपत्ति",
      services: "सेवाएँ",
      food: "भोजन",
      health: "स्वास्थ्य",
      education: "शिक्षा",
      travel: "यात्रा",
      translate: "अनुवादक",
      delivery: "डिलीवरी",
      admin: "प्रशासन",
      security: "सुरक्षा",
      search: "खोजें",
      save: "सहेजें",
      cancel: "रद्द करें",
      settings: "सेटिंग्स",
      language: "भाषा",
      change_language: "भाषा बदलें",
      close: "बंद करें",
      selected_language: "चयनित भाषा",
      customer: "खरीदार",
      government: "सार्वजनिक और सरकारी सेवाएँ",
      map: "IZDE MAP",
      services_title: "IZDE सेवाएँ"
    }
  };

  // ==========================================
  // 3. ТІЛДІК ЖҮЙЕ
  // ==========================================

  const IZDELanguage = {

    languages: languages,
    translations: translations,
    currentLanguage: DEFAULT_LANGUAGE,

    // ТІЛДІ ЖҮКТЕУ
    init: function () {

      let saved = DEFAULT_LANGUAGE;

      try {
        saved =
          localStorage.getItem(STORAGE_KEY) ||
          DEFAULT_LANGUAGE;
      } catch (error) {
        console.warn("IZDE language storage error", error);
      }

      if (!languages.some(item => item.id === saved)) {
        saved = DEFAULT_LANGUAGE;
      }

      this.currentLanguage = saved;

      this.applyDocumentLanguage();
      this.createLanguageButton();

      return this.currentLanguage;
    },

    // АУДАРМАНЫ ШАҚЫРУ
    t: function (key) {

      const dictionary =
        translations[this.currentLanguage] || {};

      return dictionary[key] ||
        translations.kk[key] ||
        key;
    },

    // ТІЛДІ ӨЗГЕРТУ
    setLanguage: function (id) {

      if (!languages.some(item => item.id === id)) {
        return false;
      }

      this.currentLanguage = id;

      try {
        localStorage.setItem(STORAGE_KEY, id);
      } catch (error) {
        console.warn("IZDE language save error", error);
      }

      this.applyDocumentLanguage();
      this.updateLanguageButton();

      document.dispatchEvent(
        new CustomEvent("izde:languageChanged", {
          detail: {
            language: id,
            name: languages.find(x => x.id === id).name
          }
        })
      );

      return true;
    },

    // HTML МӘТІНДЕРІН АУДАРУ
    apply: function (root) {

      const container = root || document;

      container.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent =
          this.t(element.dataset.i18n);
      });

      container.querySelectorAll(
        "[data-i18n-placeholder]"
      ).forEach(element => {
        element.placeholder =
          this.t(element.dataset.i18nPlaceholder);
      });

      container.querySelectorAll(
        "[data-i18n-title]"
      ).forEach(element => {
        element.title =
          this.t(element.dataset.i18nTitle);
      });

      container.querySelectorAll(
        "[data-i18n-aria-label]"
      ).forEach(element => {
        element.setAttribute(
          "aria-label",
          this.t(element.dataset.i18nAriaLabel)
        );
      });

      container.querySelectorAll(
        "[data-i18n-value]"
      ).forEach(element => {
        element.value =
          this.t(element.dataset.i18nValue);
      });
    },

    // HTML ТІЛІН АУЫСТЫРУ
    applyDocumentLanguage: function () {

      document.documentElement.lang =
        this.currentLanguage;

      document.documentElement.dir =
        this.currentLanguage === "ar" ? "rtl" : "ltr";

      this.apply(document);
    },

    // ==========================================
    // 4. ТҰРАҚТЫ ТІЛ БАТЫРМАСЫ
    // ==========================================

    createLanguageButton: function () {

      if (document.getElementById(BUTTON_ID)) {
        this.updateLanguageButton();
        return;
      }

      const button = document.createElement("button");

      button.id = BUTTON_ID;
      button.type = "button";

      button.setAttribute(
        "aria-label",
        "Change language"
      );

      Object.assign(button.style, {
        position: "fixed",
        top: "12px",
        right: "12px",
        zIndex: "999998",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        minHeight: "40px",
        padding: "8px 13px",
        background: "#087f62",
        color: "#ffffff",
        border: "1px solid #0aa77e",
        borderRadius: "30px",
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

    // БАТЫРМАНЫ ЖАҢАРТУ
    updateLanguageButton: function () {

      const button =
        document.getElementById(BUTTON_ID);

      if (!button) return;

      const selected = languages.find(
        item => item.id === this.currentLanguage
      );

      if (!selected) return;

      button.textContent =
        "🌐 " + selected.flag + " " +
        selected.id.toUpperCase();

      button.title = this.t("change_language");
    },

    // ==========================================
    // 5. 15 ТІЛДІ ТАҢДАУ ТЕРЕЗЕСІ
    // ==========================================

    openPicker: function () {

      const old =
        document.getElementById(OVERLAY_ID);

      if (old) old.remove();

      const overlay = document.createElement("div");

      overlay.id = OVERLAY_ID;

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
        width: "100%",
        maxWidth: "430px",
        maxHeight: "85vh",
        overflowY: "auto",
        padding: "20px",
        background: "#ffffff",
        color: "#18352c",
        borderRadius: "18px",
        boxShadow: "0 10px 40px rgba(0,0,0,.3)",
        fontFamily: "Arial,sans-serif"
      });

      const header = document.createElement("div");

      Object.assign(header.style, {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "18px"
      });

      const heading = document.createElement("h2");

      heading.textContent =
        this.t("choose_language");

      Object.assign(heading.style, {
        fontSize: "19px",
        margin: "0",
        color: "#18352c"
      });

      const close = document.createElement("button");

      close.type = "button";
      close.textContent = "✕";

      Object.assign(close.style, {
        border: "0",
        background: "#edf5f0",
        color: "#18352c",
        borderRadius: "50%",
        width: "35px",
        height: "35px",
        fontSize: "18px",
        cursor: "pointer"
      });

      close.addEventListener("click", () => {
        overlay.remove();
      });

      header.appendChild(heading);
      header.appendChild(close);

      // 15 ТІЛДІҢ ТІЗІМІ
      const list = document.createElement("div");

      Object.assign(list.style, {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "9px"
      });

      languages.forEach(language => {

        const item = document.createElement("button");

        item.type = "button";

        item.textContent =
          language.flag + " " + language.name;

        const isSelected =
          language.id === this.currentLanguage;

        Object.assign(item.style, {
          minHeight: "48px",
          padding: "10px 7px",
          borderRadius: "10px",
          border: isSelected
            ? "2px solid #087f62"
            : "1px solid #d5e5dd",
          background: isSelected
            ? "#dff4e9"
            : "#f7faf8",
          color: "#18352c",
          fontSize: "14px",
          fontWeight: isSelected ? "bold" : "normal",
          cursor: "pointer",
          textAlign: "center"
        });

        // БІРДЕН АУЫСТЫРУ
        item.addEventListener("click", () => {

          this.setLanguage(language.id);

          overlay.remove();

        });

        list.appendChild(item);
      });

      panel.appendChild(header);
      panel.appendChild(list);

      overlay.appendChild(panel);

      overlay.addEventListener("click", event => {

        if (event.target === overlay) {
          overlay.remove();
        }

      });

      document.body.appendChild(overlay);
    },

    // ==========================================
    // 6. ҚОСЫМША ТІЛДІК ФУНКЦИЯЛАР
    // ==========================================

    getCurrentLanguage: function () {
      return this.currentLanguage;
    },

    getLanguages: function () {
      return languages.slice();
    },

    getLanguageName: function (id) {

      const item = languages.find(
        language => language.id === id
      );

      return item ? item.name : "";
    },

    resetLanguage: function () {

      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (error) {}

      return this.setLanguage(DEFAULT_LANGUAGE);
    }

  };

  // ==========================================
  // 7. GLOBAL API
  // ==========================================

  window.IZDELanguage = IZDELanguage;

  // ==========================================
  // 8. БӨЛІМДЕРДЕ ҚАЙТА ҚОЛДАНУ
  // ==========================================

  document.addEventListener(
    "izde:languageChanged",
    function () {

      IZDELanguage.apply(document);

    }
  );

  // ==========================================
  // 9. ІСКЕ ҚОСУ
  // ==========================================

  function start() {

    IZDELanguage.init();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );

  } else {

    start();

  }

})();
