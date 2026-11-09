// // Dictionnaire des traductions (FR / AR)
const translations = {
  fr: {
    "brand-name": "Foundlt",
    "nav-home": "Accueil",
    "nav-lost": "Objets perdus",
    "nav-found": "Objets trouvés",
    "nav-contact": "Contact",
    "nav-publish": "Déclarer",
    "hero-tagline": "BESOIN D'AIDE ?",
    "hero-title": "Contactez le Support",
    "hero-sub": "Signalez un objet ou demandez une restitution. Notre équipe administrative vous répond sous 24h.",
    "hero-badge-1": "Support 24/7",
    "hero-badge-2": "Réponse sous 24h",
    "guide-title": "Guide de Restitution",
    "guide-step1-prefix": "Veuillez utiliser votre",
    "guide-step1-bold": "Email académique",
    "guide-step2": "Décrivez précisément l'objet pour confirmer l'appartenance.",
    "card1-title": "Horaires Administratifs",
    "card1-sub": "Lun - Ven : 09:00 - 16:30",
    "card2-title": "Support Technique",
    "form-name-label": "Nom Complet",
    "form-name-ph": "Ahmed Bennani",
    "form-email-label": "Email Universitaire",
    "form-subject-label": "Objet du message",
    "option-1": "Suivi de récupération",
    "option-2": "Problème dans le site",
    "option-3": "Autre",
    "form-msg-label": "Votre message",
    "form-msg-ph": "Précisez le lieu, l'heure et la description de l'objet...",
    "form-submit-btn": "Envoyer le message",
    "privacy-badge": "PROTECTION DES DONNÉES",
    "privacy-title": "Politique de Confidentialité",
    "privacy-item1-title": "🔒 Données Collectées",
    "privacy-item1-desc": "Seuls votre nom complet, e-mail universitaire (@uca.ac.ma) et les descriptions d'objets sont demandés pour traiter vos requêtes.",
    "privacy-item2-title": "🎯 Usage Exclusif",
    "privacy-item2-desc": "Vos données servent uniquement au bureau des objets perdus pour vérifier votre identité lors de la restitution.",
    "privacy-item3-title": "🛡️ Partage & Sécurité",
    "privacy-item3-desc": "Vos informations personnelles ne sont jamais vendues ni cédées à des tiers à des fins commerciales.",
    "privacy-item4-title": "✏️ Vos Droits",
    "privacy-item4-desc": "Vous pouvez demander la modification ou suppression de vos données en contactant support@foundlt-fssm.ma.",
    "map-badge": "CAMPUS MARRAKECH",
    "map-title": "Localisation de la Faculté des Sciences Semlalia (FSSM)",
    "map-btn": "Ouvrir dans Google Maps ↗",
    "map-info-1": "Bd. Prince My Abdellah, B.P. 2390, Marrakech",
    "map-info-2": "Bureau des Objets Perdus : Bloc Administratif",
    "map-info-3": "Carte d'étudiant requise pour la restitution",
    "footer-text": "© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.",
    "footer-privacy": "Confidentialité",
    "footer-faq": "FAQ",
    "footer-contact": "Contactez-nous",
    "footer-nav-title": "Navigation",
    "footer-found-title": "Une trouvaille ?",
    "footer-mission": "La solution solidaire pour connecter les étudiants et retrouver plus facilement les objets égarés dans l'enceinte de la faculté.",
    "footer-found-desc": "Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?"
  },
  ar: {
    "brand-name": "Foundlt",
    "nav-home": "الرئيسية",
    "nav-lost": "الأغراض المفقودة",
    "nav-found": "الأغراض المعثور عليها",
    "nav-contact": "اتصل بنا",
    "nav-publish": "إبلاغ",
    "hero-tagline": "هل تحتاج إلى مساعدة؟",
    "hero-title": "الاتصال بالدعم",
    "hero-sub": "أبلغ عن غرض مفقود أو اطلب استرجاعه. يجيب فريقنا الإداري في غضون 24 ساعة.",
    "hero-badge-1": "دعم على مدار 24/7",
    "hero-badge-2": "إجابة خلال 24 ساعة",
    "guide-title": "دليل الاسترجاع",
    "guide-step1-prefix": "يرجى استخدام",
    "guide-step1-bold": "البريد الإلكتروني الجامعي",
    "guide-step2": "صف الغرض بدقة لتأكيد الملكية.",
    "card1-title": "أوقات العمل الإدارية",
    "card1-sub": "الإثنين - الجمعة : 09:00 - 16:30",
    "card2-title": "الدعم الفني",
    "form-name-label": "الاسم الكامل",
    "form-name-ph": "أحمد بناني",
    "form-email-label": "البريد الإلكتروني الجامعي",
    "form-subject-label": "موضوع الرسالة",
    "option-1": "متابعة الاسترجاع",
    "option-2": "مشكلة في الموقع",
    "option-3": "آخر",
    "form-msg-label": "رسالتك",
    "form-msg-ph": "حدد المكان، الوقت، ووصف الغرض...",
    "form-submit-btn": "إرسال الرسالة",
    "privacy-badge": "حماية البيانات",
    "privacy-title": "سياسة الخصوصية",
    "privacy-item1-title": "🔒 البيانات المجمعة",
    "privacy-item1-desc": "يطلب فقط اسمك الكامل، البريد الجامعي (@uca.ac.ma) ووصف الأغراض لمعالجة طلباتك.",
    "privacy-item2-title": "🎯 الاستخدام الحصري",
    "privacy-item2-desc": "تستخدم بياناتك فقط من طرف مكتب الأغراض المفقودة للتحقق من هويتك عند الاسترجاع.",
    "privacy-item3-title": "🛡️ المشاركة والأمان",
    "privacy-item3-desc": "لا يتم بيع أو مشاركة معلوماتك الشخصية مطلقاً مع أي طرف ثالث لأغراض تجارية.",
    "privacy-item4-title": "✏️ حقوقك",
    "privacy-item4-desc": "يمكنك طلب تعديل أو حذف بياناتك في أي وقت عبر التواصل مع support@foundlt-fssm.ma.",
    "map-badge": "المجمع الجامعي مراكش",
    "map-title": "موقع كلية العلوم السملالية (FSSM)",
    "map-btn": "الفتح في خرائط جوجل ↗",
    "map-info-1": "شارع الأمير مولاي عبد الله، ص.ب 2390، مراكش",
    "map-info-2": "مكتب الأغراض المفقودة: الجناح الإداري",
    "map-info-3": "بطاقة الطالب ضرورية لاستلام الأغراض",
    "footer-text": "© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.",
    "footer-privacy": "سياسة الخصوصية",
    "footer-faq": "الأسئلة الشائعة",
    "footer-contact": "اتصل بنا",
    "footer-nav-title": "التنقل",
    "footer-found-title": "هل عثرت على شيء؟",
    "footer-mission": "الحل التضامني لربط الطلاب والعثور بسهولة أكبر على الأغراض المفقودة داخل حرم الكلية.",
    "footer-found-desc": "هل وجدت غرضاً منسياً في مدرج أو في المكتبة؟"
  }
};

let currentLang = 'fr';

function setLanguage(lang) {
  currentLang = lang;
  const elements = document.querySelectorAll('[data-i18n]');
  
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  const placeholders = document.querySelectorAll('[data-i18n-ph]');
  placeholders.forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  const flagSpan = document.getElementById('current-flag');
  const langTextSpan = document.getElementById('current-lang-text');
  
  if (lang === 'ar') {
    if (flagSpan) flagSpan.textContent = '🇲🇦';
    if (langTextSpan) langTextSpan.textContent = 'AR';
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  } else {
    if (flagSpan) flagSpan.textContent = '🇫🇷';
    if (langTextSpan) langTextSpan.textContent = 'FR';
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'fr');
  }

  const langMenu = document.getElementById('lang-menu');
  if (langMenu) langMenu.classList.add('hidden');
}

function toggleDropdown() {
  const dropdown = document.getElementById('custom-dropdown');
  if (dropdown) dropdown.classList.toggle('hidden');
}

function selectOption(optionKey) {
  const selectedTextSpan = document.getElementById('selected-option-text');
  if (selectedTextSpan) {
    selectedTextSpan.setAttribute('data-i18n', optionKey);
    selectedTextSpan.textContent = translations[currentLang][optionKey];
  }
  toggleDropdown();
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  alert(currentLang === 'ar' ? "تم إرسال رسالتك بنجاح! سنرد عليك قريباً." : "Votre message a été envoyé avec succès ! Nous vous répondrons bientôt.");
  event.target.reset();
}

document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.getElementById('lang-btn');
  const langMenu = document.getElementById('lang-menu');
  const themeBtn = document.getElementById('theme-toggle');
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const darkIcon = document.getElementById('theme-icon-dark');
  const lightIcon = document.getElementById('theme-icon-light');

  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('hidden');
    });
  }

  window.addEventListener('click', () => {
    if (langMenu && !langMenu.classList.contains('hidden')) {
      langMenu.classList.add('hidden');
    }
  });

  if (themeBtn) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      if (darkIcon) darkIcon.classList.toggle('hidden', !isDark);
      if (lightIcon) lightIcon.classList.toggle('hidden', isDark);
    });
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});