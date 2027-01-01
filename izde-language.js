
/* ==========================================
   IZDE — 15 LANGUAGE SYSTEM
   Version 1.0.0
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
      change_language: "Тілді өзгерту"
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
      change_language: "Изменить язык"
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
      change_language: "Change language"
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
      change_language: "更改语言"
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
      change_language: "Dili değiştir"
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
      change_language: "Sprache ändern"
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
      change_language: "Changer de langue"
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
      change_language: "언어 변경"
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
      change_language: "言語を変更"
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
      change_language: "تغيير اللغة"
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
      change_language: "Tilni o‘zgartirish"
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
      change_language: "Cambiar idioma"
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
      change_language: "Cambia lingua"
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
      change_language: "Zmień język"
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
      change_language: "भाषा बदलें"
    }
  };

  // ==========================================
  // IZDE — 16 БӨЛІМГЕ ҚОСЫМША АУДАРМАЛАР
  // ==========================================

  const extraTranslations = {
    kk: {
      customer: "Сатып алушы",
      government: "Қоғамдық және мемлекеттік қызметтер",
      map: "IZDE MAP",
      services_title: "IZDE қызметтері"
    },
    ru: {
      customer: "Покупатель",
      government: "Общественные и государственные услуги",
      map: "IZDE MAP",
      services_title: "Сервисы IZDE"
    },
    en: {
      customer: "Customer",
      government: "Public and Government Services",
      map: "IZDE MAP",
      services_title: "IZDE Services"
    },
    zh: {
      customer: "买家",
      government: "公共和政府服务",
      map: "IZDE MAP",
      services_title: "IZDE 服务"
    },
    tr: {
      customer: "Müşteri",
      government: "Kamu ve Devlet Hizmetleri",
      map: "IZDE MAP",
      services_title: "IZDE Hizmetleri"
    },
    de: {
      customer: "Kunde",
      government: "Öffentliche und staatliche Dienste",
      map: "IZDE MAP",
      services_title: "IZDE Dienste"
    },
    fr: {
      customer: "Acheteur",
      government: "Services publics et gouvernementaux",
      map: "IZDE MAP",
      services_title: "Services IZDE"
    },
    ko: {
      customer: "구매자",
      government: "공공 및 정부 서비스",
      map: "IZDE MAP",
      services_title: "IZDE 서비스"
    },
    ja: {
      customer: "購入者",
      government: "公共・政府サービス",
      map: "IZDE MAP",
      services_title: "IZDE サービス"
    },
    ar: {
      customer: "المشتري",
      government: "الخدمات العامة والحكومية",
      map: "IZDE MAP",
      services_title: "خدمات IZDE"
    },
    uz: {
      customer: "Xaridor",
      government: "Jamoat va davlat xizmatlari",
      map: "IZDE MAP",
      services_title: "IZDE xizmatlari"
    },
    es: {
      customer: "Comprador",
      government: "Servicios públicos y gubernamentales",
      map: "IZDE MAP",
      services_title: "Servicios IZDE"
    },
    it: {
      customer: "Acquirente",
      government: "Servizi pubblici e governativi",
      map: "IZDE MAP",
      services_title: "Servizi IZDE"
    },
    pl: {
      customer: "Kupujący",
      government: "Usługi publiczne i rządowe",
      map: "IZDE MAP",
      services_title: "Usługi IZDE"
    },
    hi: {
      customer: "खरीदार",
      government: "सार्वजनिक और सरकारी सेवाएँ",
      map: "IZDE MAP",
      services_title: "IZDE सेवाएँ"
    }
  };

  Object.keys(extraTranslations).forEach(language => {
    Object.assign(translations[language], extraTranslations[language]);
  });

  const IZDELanguage = {
    languages,
    translations,
    currentLanguage: DEFAULT_LANGUAGE,

    init: function () {
      let saved = null;

      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        console.warn("IZDE: тіл параметрін оқу мүмкін болмады", error);
      }

      if (languages.some(item => item.id === saved)) {
        this.currentLanguage = saved;
      } else {
        this.currentLanguage = DEFAULT_LANGUAGE;
      }

      this.applyDocumentLanguage();
      return this.currentLanguage;
    },

    t: function (key) {
      const dictionary = translations[this.currentLanguage] || {};
      return dictionary[key] || translations.kk[key] || key;
    },

    setLanguage: function (id) {
      if (!languages.some(item => item.id === id)) {
        return false;
      }

      this.currentLanguage = id;

      try {
        localStorage.setItem(STORAGE_KEY, id);
      } catch (error) {
        console.warn("IZDE: тілді сақтау мүмкін болмады", error);
      }

      this.applyDocumentLanguage();

      document.dispatchEvent(
        new CustomEvent("izde:languageChanged", {
          detail: { language: id }
        })
      );

      return true;
    },

    apply: function (root) {
      const container = root || document;

      container.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = this.t(element.dataset.i18n);
      });

      container.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = this.t(element.dataset.i18nPlaceholder);
      });

      container.querySelectorAll("[data-i18n-title]").forEach(element => {
        element.title = this.t(element.dataset.i18nTitle);
      });

      container.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        element.setAttribute(
          "aria-label",
          this.t(element.dataset.i18nAriaLabel)
        );
      });
    },

    applyDocumentLanguage: function () {
      document.documentElement.lang = this.currentLanguage;
      document.documentElement.dir =
        this.currentLanguage === "ar" ? "rtl" : "ltr";

      this.apply(document);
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

      const list = document.createElement("div");

      Object.assign(list.style, {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "8px"
      });

      let selected = this.currentLanguage;

      languages.forEach(language => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = language.flag + " " + language.name;

        Object.assign(button.style, {
          padding: "12px 8px",
          borderRadius: "10px",
          border: "1px solid #d5e5dd",
          background: language.id === selected ? "#dff4e9" : "#f7faf8",
          color: "#18352c",
          cursor: "pointer"
        });

        button.addEventListener("click", () => {
          selected = language.id;

          Array.from(list.children).forEach(item => {
            item.style.background = "#f7faf8";
            item.style.border = "1px solid #d5e5dd";
          });

          button.style.background = "#dff4e9";
          button.style.border = "2px solid #087f62";
        });

        list.appendChild(button);
      });

      const save = document.createElement("button");
      save.type = "button";
      save.textContent = this.t("save");

      Object.assign(save.style, {
        width: "100%",
        marginTop: "16px",
        padding: "14px",
        background: "#087f62",
        color: "#ffffff",
        border: "0",
        borderRadius: "10px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer"
      });

      save.addEventListener("click", () => {
        this.setLanguage(selected);
        overlay.remove();
      });

      panel.appendChild(heading);
      panel.appendChild(list);
      panel.appendChild(save);
      overlay.appendChild(panel);
      document.body.appendChild(overlay);
    }
  };

  window.IZDELanguage = IZDELanguage;

  function start() {
    IZDELanguage.init();

    let saved = null;

    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      saved = null;
    }

    if (!saved || !languages.some(item => item.id === saved)) {
      IZDELanguage.openPicker();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

})();
