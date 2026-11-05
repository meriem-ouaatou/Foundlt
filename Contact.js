// Dictionnaire des traductions (FR / AR)
const translations = {
  fr: {
    "brand-name": "Foundlets",
    "nav-home": "Accueil",
    "nav-lost": "Objets perdus",
    "nav-found": "Objets trouvés",
    "nav-about": "A propos",
    "nav-login": "Connexion",
    "nav-register": "Inscription",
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
    "map-badge": "CAMPUS MARRAKECH",
    "map-title": "Localisation de la Faculté des Sciences Semlalia (FSS)",
    "map-btn": "Ouvrir dans Google Maps ↗",
    "map-info-1": "Bd. Prince My Abdellah, B.P. 2390, Marrakech",
    "map-info-2": "Bureau des Objets Perdus : Bloc Administratif",
    "map-info-3": "Carte d'étudiant requise pour la restitution",
    "footer-text": "© 2026 Foundlets - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.",
    "footer-privacy": "Confidentialité",
    "footer-faq": "FAQ",
    "footer-contact": "Contactez-nous"
  },
  ar: {
    "brand-name": "Foundlets",
    "nav-home": "الرئيسية",
    "nav-lost": "الأغراض المفقودة",
    "nav-found": "الأغراض المعثور عليها",
    "nav-about": "حول الموقع",
    "nav-login": "تسجيل الدخول",
    "nav-register": "إنشاء حساب",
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
    "map-badge": "المجمع الجامعي مراكش",
    "map-title": "موقع كلية العلوم السملالية (FSS)",
    "map-btn": "الفتح في خرائط جوجل ↗",
    "map-info-1": "شارع الأمير مولاي عبد الله، ص.ب 2390، مراكش",
    "map-info-2": "مكتب الأغراض المفقودة: الجناح الإداري",
    "map-info-3": "بطاقة الطالب ضرورية لاستلام الأغراض",
    "footer-text": "© 2026 Foundlets - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.",
    "footer-privacy": "سياسة الخصوصية",
    "footer-faq": "الأسئلة الشائعة",
    "footer-contact": "اتصل بنا"
  }
};

let currentLang = 'fr';

// Exécution au chargement complet du DOM
document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.getElementById('lang-btn');
  const langMenu = document.getElementById('lang-menu');
  const themeBtn = document.getElementById('theme-toggle');
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const darkIcon = document.getElementById('theme-icon-dark');
  const lightIcon = document.getElementById('theme-icon-light');

  // 1. Bouton de langue
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('hidden');
    });
  }

  // 2. Bouton mode sombre / clair
  if (themeBtn) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      if (darkIcon) darkIcon.classList.toggle('hidden', !isDark);
      if (lightIcon) lightIcon.classList.toggle('hidden', isDark);
    });
  }

  // 3. Menu Burger Mobile
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 4. Fermeture globale des menus au clic extérieur
  window.addEventListener('click', (e) => {
    const customDrop = document.getElementById('custom-dropdown');
    if (customDrop && !e.target.closest('#dropdown-btn')) {
      customDrop.classList.add('hidden');
    }
    if (langMenu && !e.target.closest('#lang-btn')) {
      langMenu.classList.add('hidden');
    }
    if (mobileMenu && !e.target.closest('#menu-btn') && !e.target.closest('#mobile-menu')) {
      mobileMenu.classList.add('hidden');
    }
  });
});

// Fonction de changement de langue
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const currentFlag = document.getElementById('current-flag');
  const currentLangText = document.getElementById('current-lang-text');

  if (currentFlag) currentFlag.innerText = lang === 'fr' ? '🇫🇷' : '🇲🇦';
  if (currentLangText) currentLangText.innerText = lang.toUpperCase();

  // Traduction des textes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });

  // Traduction des placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });

  const langMenu = document.getElementById('lang-menu');
  if (langMenu) langMenu.classList.add('hidden');
}

// Menu Déroulant du Formulaire
function toggleDropdown() {
  const drop = document.getElementById('custom-dropdown');
  if (drop) drop.classList.toggle('hidden');
}

function selectOption(key) {
  const selectedText = document.getElementById('selected-option-text');
  const drop = document.getElementById('custom-dropdown');
  if (selectedText) selectedText.innerText = translations[currentLang][key];
  if (drop) drop.classList.add('hidden');
}

// Gestion du menu mobile (fermeture au clic sur un lien)
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.add('hidden');
  }
}

// Navigation active au clic
function setActiveNav(element) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active-nav');
    link.style.color = '';
  });
  element.classList.add('active-nav');
  element.style.color = '#D95D26';
}

// Soumission du formulaire
function handleFormSubmit(e) {
  e.preventDefault();
  const msg = currentLang === 'ar' ? 'تم إرسال رسالتك بنجاح!' : 'Votre message a été envoyé avec succès !';
  alert(msg);
  e.target.reset();
}