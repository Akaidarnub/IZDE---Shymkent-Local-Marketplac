
(() => {
  'use strict';

  const STORAGE_KEY = 'izde_language_v1';

  const LANGUAGES = [
    ['kk', 'Қазақша'],
    ['en', 'English'],
    ['zh', '中文'],
    ['es', 'Español'],
    ['ru', 'Русский'],
    ['ar', 'العربية'],
    ['fr', 'Français'],
    ['hi', 'हिन्दी'],
    ['pt', 'Português'],
    ['de', 'Deutsch'],
    ['ja', '日本語'],
    ['tr', 'Türkçe'],
    ['ko', '한국어'],
    ['id', 'Bahasa Indonesia'],
    ['uz', 'O‘zbekcha']
  ];

  // Әр жолдағы аудармалардың реті LANGUAGES ретімен бірдей.
  const PHRASES = {
    'Басты бет': [
      'Басты бет','Home','首页','Inicio','Главная','الرئيسية',
      'Accueil','होम','Início','Startseite','ホーム','Ana sayfa',
      '홈','Beranda','Bosh sahifa'
    ],
    'Маркет': [
      'Маркет','Market','商城','Mercado','Маркет','السوق',
      'Marché','बाज़ार','Mercado','Markt','マーケット','Pazar',
      '마켓','Pasar','Bozor'
    ],
    'Сатушы': [
      'Сатушы','Seller','卖家','Vendedor','Продавец','البائع',
      'Vendeur','विक्रेता','Vendedor','Verkäufer','販売者','Satıcı',
      '판매자','Penjual','Sotuvchi'
    ],
    'Жануарлар': [
      'Жануарлар','Animals','动物','Animales','Животные','الحيوانات',
      'Animaux','जानवर','Animais','Tiere','動物','Hayvanlar',
      '동물','Hewan','Hayvonlar'
    ],
    'Өрт және қауіпсіздік': [
      'Өрт және қауіпсіздік','Fire and Safety','消防与安全',
      'Incendios y seguridad','Пожарная безопасность',
      'الحريق والسلامة','Incendie et sécurité','आग और सुरक्षा',
      'Incêndio e segurança','Brand- und Sicherheitsschutz',
      '火災と安全','Yangın ve güvenlik','화재 및 안전',
      'Kebakaran dan keselamatan','Yong‘in va xavfsizlik'
    ],
    'Көлік': [
      'Көлік','Vehicles','车辆','Vehículos','Транспорт','المركبات',
      'Véhicules','वाहन','Veículos','Fahrzeuge','乗り物','Araçlar',
      '차량','Kendaraan','Transport'
    ],
    'Жұмыс': [
      'Жұмыс','Jobs','工作','Empleo','Работа','الوظائف',
      'Emploi','नौकरी','Empregos','Arbeit','仕事','İş',
      '일자리','Pekerjaan','Ish'
    ],
    'Ауыл шаруашылығы': [
      'Ауыл шаруашылығы','Agriculture','农业','Agricultura',
      'Сельское хозяйство','الزراعة','Agriculture','कृषि',
      'Agricultura','Landwirtschaft','農業','Tarım',
      '농업','Pertanian','Qishloq xo‘jaligi'
    ],
    'Жылжымайтын мүлік': [
      'Жылжымайтын мүлік','Real estate','房地产','Inmobiliaria',
      'Недвижимость','العقارات','Immobilier','रियल एस्टेट',
      'Imóveis','Immobilien','不動産','Gayrimenkul',
      '부동산','Properti','Ko‘chmas mulk'
    ],
    'Қызметтер': [
      'Қызметтер','Services','服务','Servicios','Услуги','الخدمات',
      'Services','सेवाएँ','Serviços','Dienstleistungen','サービス',
      'Hizmetler','서비스','Layanan','Xizmatlar'
    ],
    'Тамақ': [
      'Тамақ','Food','食品','Comida','Еда','الطعام',
      'Nourriture','भोजन','Comida','Essen','食べ物','Yemek',
      '음식','Makanan','Oziq-ovqat'
    ],
    'Денсаулық': [
      'Денсаулық','Health','健康','Salud','Здоровье','الصحة',
      'Santé','स्वास्थ्य','Saúde','Gesundheit','健康','Sağlık',
      '건강','Kesehatan','Sog‘liq'
    ],
    'Білім': [
      'Білім','Education','教育','Educación','Образование','التعليم',
      'Éducation','शिक्षा','Educação','Bildung','教育','Eğitim',
      '교육','Pendidikan','Ta’lim'
    ],
    'Саяхат': [
      'Саяхат','Travel','旅行','Viajes','Путешествия','السفر',
      'Voyage','यात्रा','Viagem','Reisen','旅行','Seyahat',
      '여행','Perjalanan','Sayohat'
    ],
    'Аудармашы': [
      'Аудармашы','Translator','翻译','Traductor','Переводчик',
      'المترجم','Traducteur','अनुवादक','Tradutor','Übersetzer',
      '翻訳','Çevirmen','번역기','Penerjemah','Tarjimon'
    ],
    'Такси/жеткізу': [
      'Такси/жеткізу','Taxi/Delivery','出租车/配送',
      'Taxi/Entrega','Такси/доставка','تاكسي/توصيل',
      'Taxi/Livraison','टैक्सी/डिलीवरी','Táxi/Entrega',
      'Taxi/Lieferung','タクシー/配達','Taksi/Teslimat',
      '택시/배달','Taksi/Pengiriman','Taksi/yetkazib berish'
    ],
    'Басқару': [
      'Басқару','Administration','管理','Administración',
      'Управление','الإدارة','Administration','प्रबंधन',
      'Administração','Verwaltung','管理','Yönetim',
      '관리','Administrasi','Boshqaruv'
    ],
    'Қауіпсіздік': [
      'Қауіпсіздік','Security','安全','Seguridad','Безопасность',
      'الأمان','Sécurité','सुरक्षा','Segurança','Sicherheit',
      'セキュリティ','Güvenlik','보안','Keamanan','Xavfsizlik'
    ],
    'Іздеу': [
      'Іздеу','Search','搜索','Buscar','Поиск','بحث',
      'Rechercher','खोजें','Pesquisar','Suchen','検索',
      'Ara','검색','Cari','Qidirish'
    ],
    'Барлық бөлімдер': [
      'Барлық бөлімдер','All sections','所有版块','Todas las secciones',
      'Все разделы','جميع الأقسام','Toutes les sections',
      'सभी अनुभाग','Todas as seções','Alle Bereiche',
      'すべてのセクション','Tüm bölümler','모든 섹션',
      'Semua bagian','Barcha bo‘limlar'
    ],
    'Сауданы бастау': [
      'Сауданы бастау','Start shopping','开始购物','Empezar a comprar',
      'Начать покупки','ابدأ التسوق','Commencer les achats',
      'खरीदारी शुरू करें','Começar a comprar','Einkaufen starten',
      '買い物を始める','Alışverişe başla','쇼핑 시작',
      'Mulai berbelanja','Savdoni boshlash'
    ],
    'Тауар іздеу...': [
      'Тауар іздеу...','Search products...','搜索商品...',
      'Buscar productos...','Поиск товаров...','ابحث عن المنتجات...',
      'Rechercher des produits...','उत्पाद खोजें...',
      'Pesquisar produtos...','Produkte suchen...',
      '商品を検索...','Ürün ara...','상품 검색...',
      'Cari produk...','Mahsulot qidirish...'
    ],
    'Тазалау': [
      'Тазалау','Clear','清除','Limpiar','Очистить','مسح',
      'Effacer','साफ़ करें','Limpar','Löschen','クリア',
      'Temizle','지우기','Hapus','Tozalash'
    ],
    'Аудару': [
      'Аудару','Translate','翻译','Traducir','Перевести',
      'ترجمة','Traduire','अनुवाद करें','Traduzir',
      'Übersetzen','翻訳','Çevir','번역','Terjemahkan','Tarjima qilish'
    ],
    'Тауарды сақтау': [
      'Тауарды сақтау','Save product','保存商品','Guardar producto',
      'Сохранить товар','حفظ المنتج','Enregistrer le produit',
      'उत्पाद सहेजें','Salvar produto','Produkt speichern',
      '商品を保存','Ürünü kaydet','상품 저장',
      'Simpan produk','Mahsulotni saqlash'
    ],
    'Өтінім жіберу': [
      'Өтінім жіберу','Submit application','提交申请',
      'Enviar solicitud','Отправить заявку','إرسال الطلب',
      'Envoyer la demande','आवेदन भेजें','Enviar solicitação',
      'Antrag senden','申請を送信','Başvuru gönder',
      '신청 제출','Kirim permohonan','Ariza yuborish'
    ],
    'Хабарландыру қосу': [
      'Хабарландыру қосу','Add listing','添加信息','Añadir anuncio',
      'Добавить объявление','إضافة إعلان','Ajouter une annonce',
      'विज्ञापन जोड़ें','Adicionar anúncio','Anzeige hinzufügen',
      '掲載を追加','İlan ekle','게시물 추가',
      'Tambah iklan','E’lon qo‘shish'
    ],
    'Байланысу': [
      'Байланысу','Contact','联系','Contactar','Связаться',
      'اتصل','Contacter','संपर्क करें','Contactar',
      'Kontaktieren','連絡する','İletişim','연락하기',
      'Hubungi','Bog‘lanish'
    ],
    'Тапсырыс беру': [
      'Тапсырыс беру','Order','下单','Pedir','Заказать',
      'اطلب','Commander','ऑर्डर करें','Encomendar',
      'Bestellen','注文する','Sipariş ver','주문하기',
      'Pesan','Buyurtma berish'
    ],
    'Мәтінді осында жазыңыз...': [
      'Мәтінді осында жазыңыз...','Enter text here...',
      '请在此输入文字...','Escriba el texto aquí...',
      'Введите текст здесь...','اكتب النص هنا...',
      'Écrivez le texte ici...','यहाँ पाठ लिखें...',
      'Escreva o texto aqui...','Text hier eingeben...',
      'ここにテキストを入力...','Metni buraya yazın...',
      '여기에 텍스트 입력...','Tulis teks di sini...',
      'Matnni shu yerga yozing...'
    ]
  };

  let currentLanguage = 'kk';

  function getTranslation(text, language) {
    const index = LANGUAGES.findIndex(item => item[0] === language);
    if (index < 0 || index === 0) return text;

    const values = PHRASES[text];
    return values ? values[index] : text;
  }

  function translateTextNodes(root) {
    if (currentLanguage === 'kk') {
      restoreOriginals(root);
      return;
    }

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      const original = node.__izdeOriginal ?? node.nodeValue;
      if (!node.__izdeOriginal) node.__izdeOriginal = original;

      const trimmed = original.trim();
      if (!trimmed) return;

      const translated = getTranslation(trimmed, currentLanguage);

      if (translated !== trimmed) {
        node.nodeValue = original.replace(trimmed, translated);
      } else {
        node.nodeValue = original;
      }
    });
  }

  function restoreOriginals(root) {
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.__izdeOriginal !== undefined) {
        node.nodeValue = node.__izdeOriginal;
      }
    }
  }

  function translateAttributes(root) {
    const elements = [root, ...root.querySelectorAll('*')];

    elements.forEach(el => {
      if (!el || !el.getAttribute) return;

      ['placeholder', 'title', 'aria-label'].forEach(attr => {
        if (!el.hasAttribute(attr)) return;

        const originalKey = '__izde_' + attr;
        if (!el[originalKey]) {
          el[originalKey] = el.getAttribute(attr);
        }

        const original = el[originalKey];
        el.setAttribute(
          attr,
          getTranslation(original, currentLanguage)
        );
      });
    });
  }

  function applyLanguage(language) {
    if (!LANGUAGES.some(item => item[0] === language)) {
      language = 'kk';
    }

    currentLanguage = language;
    localStorage.setItem(STORAGE_KEY, language);

    document.documentElement.lang = language;
    document.documentElement.dir =
      language === 'ar' ? 'rtl' : 'ltr';

    translateTextNodes(document.body);
    translateAttributes(document.body);

    const selector = document.getElementById('izdeLanguageSelect');
    if (selector) selector.value = language;

    document.dispatchEvent(
      new CustomEvent('izde:languageChanged', {
        detail: { language }
      })
    );
  }

  function createLanguageSelector() {
    if (document.getElementById('izdeLanguageSelect')) return;

    const header = document.querySelector('.top');
    if (!header) return;

    const select = document.createElement('select');
    select.id = 'izdeLanguageSelect';
    select.setAttribute('aria-label', 'Choose language');

    select.style.cssText = [
      'width:auto',
      'max-width:155px',
      'padding:9px',
      'border-radius:20px',
      'border:1px solid #ffffff66',
      'background:#ffffff',
      'color:#17251f',
      'font-size:12px'
    ].join(';');

    select.innerHTML = LANGUAGES.map(([code, name]) =>
      `<option value="${code}">${name}</option>`
    ).join('');

    select.addEventListener('change', () => {
      applyLanguage(select.value);
    });

    header.appendChild(select);
  }

  function start() {
    createLanguageSelector();

    const saved = localStorage.getItem(STORAGE_KEY) || 'kk';
    applyLanguage(saved);

    // Динамикалық жасалған бөлімдерді де аударуға әрекет жасайды.
    let scheduled = false;

    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;

      requestAnimationFrame(() => {
        scheduled = false;
        translateTextNodes(document.body);
        translateAttributes(document.body);
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  window.IZDELanguage = {
    apply: applyLanguage,
    getCurrent: () => currentLanguage,
    getLanguages: () => LANGUAGES
  };
})();

