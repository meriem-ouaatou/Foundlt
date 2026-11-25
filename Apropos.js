
// ==========================================
// FOUNDLT - JAVASCRIPT COMMUN
// ==========================================

// 1. Fonction raccourcie
const $ = id => document.getElementById(id);


// ==========================================
// 2. NAVIGATION ENTRE LES PAGES
// ==========================================

// أسماء ملفات الصفحات
const pageLinks = {
  home: "home.html",
  lost: "objets-perdus.html",
  found: "objets-trouves.html",
  contact: "contact.html",
  about: "apropos.html"
};

// تحديد الصفحة الحالية
const currentPage = window.location.pathname.split("/").pop() || "home.html";

// إبراز الرابط الخاص بالصفحة الحالية
document.querySelectorAll(".main-nav a, .mobile-menu a").forEach(link => {
  const href = link.getAttribute("href");

  if (href === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

// إغلاق القائمة عند الضغط على رابط
document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    $("mobile-menu")?.classList.add("hidden");
  });
});

// ربط الشعار بالصفحة الرئيسية
if ($("logo-home")) {
  $("logo-home").href = pageLinks.home;
}


// ==========================================
// 3. GESTION DES MENUS
// ==========================================

const popups = [
  "lang-menu",
  "profile-panel",
  "profile-menu",
  "notif-popover"
];

function closeAll(except = null) {
  popups.forEach(id => {
    if (id !== except && $(id)) {
      $(id).classList.add("hidden");
    }
  });

  ["profile-trigger", "profile-trigger-in"].forEach(id => {
    $(id)?.classList.remove("open");
  });
}

function toggle(id) {
  const element = $(id);

  if (!element) return;

  const open = element.classList.contains("hidden");

  closeAll(id);
  element.classList.toggle("hidden", !open);

  const trigger = {
    "profile-panel": "profile-trigger",
    "profile-menu": "profile-trigger-in"
  }[id];

  if (trigger) {
    $(trigger)?.classList.toggle("open", open);
  }
}


// ==========================================
// 4. MENU MOBILE
// ==========================================

if ($("mobile-burger")) {
  $("mobile-burger").addEventListener("click", () => {
    $("mobile-menu")?.classList.toggle("hidden");
  });
}


// ==========================================
// 5. MODE SOMBRE / CLAIR
// ==========================================

if ($("theme-toggle")) {
  $("theme-toggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");

    const darkMode = document.documentElement.classList.contains("dark");

    localStorage.setItem("foundlt-theme", darkMode ? "dark" : "light");
  });
}

// استرجاع الوضع المختار سابقاً
const savedTheme = localStorage.getItem("foundlt-theme");

if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}


// ==========================================
// 6. CHANGEMENT DE LANGUE
// ==========================================

const T = {
  fr: {
    "nav-home": "Accueil",
    "nav-lost": "Objets perdus",
    "nav-found": "Objets trouvés",
    "nav-contact": "Contact",
    "nav-publish": "Déclarer",

    "login": "Se connecter",
    "signup": "Créer un compte",

    "f-nav": "Navigation",
    "f-home": "Accueil",
    "f-lost": "Objets perdus",
    "f-found": "Objets trouvés",
    "f-declare": "Déclarer un objet",
    "f-res": "Ressources",
    "f-about": "À propos",
    "f-contact": "Contact",
    "f-how": "Comment ça marche",
    "f-faq": "FAQ",

    "f-love": "Vous aimez l’idée ?",
    "f-spread": "Faites passer le mot !",
    "f-like": "Aimez, abonnez-vous et partagez nos réseaux sociaux",

    "f-find": "Une trouvaille ?",
    "f-findtxt": "Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?",
    "f-report": "Signaler un objet",

    "f-copy": "© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.",

    "myads": "Mes annonces",
    "logout": "Déconnexion",
    "notifs": "Notifications",
    "markall": "Tout lire"
  },

  ar: {
    "nav-home": "الرئيسية",
    "nav-lost": "الأشياء المفقودة",
    "nav-found": "الأشياء الموجودة",
    "nav-contact": "اتصل بنا",
    "nav-publish": "أعلن",

    "login": "تسجيل الدخول",
    "signup": "إنشاء حساب",

    "f-nav": "التنقل",
    "f-home": "الرئيسية",
    "f-lost": "الأشياء المفقودة",
    "f-found": "الأشياء الموجودة",
    "f-declare": "التصريح بشيء",
    "f-res": "الموارد",
    "f-about": "حول",
    "f-contact": "اتصل بنا",
    "f-how": "كيف يعمل",
    "f-faq": "الأسئلة الشائعة",

    "f-love": "أعجبتك الفكرة؟",
    "f-spread": "انشر الخبر!",
    "f-like": "أعجب بصفحاتنا واشترك وشارك على مواقع التواصل",

    "f-find": "وجدت شيئاً؟",
    "f-findtxt": "هل عثرت على شيء منسي في مدرج أو في المكتبة؟",
    "f-report": "التصريح بشيء",

    "f-copy": "© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.",

    "myads": "إعلاناتي",
    "logout": "تسجيل الخروج",
    "notifs": "الإشعارات",
    "markall": "قراءة الكل"
  }
};


// تطبيق اللغة المختارة
function setLanguage(language) {

  if (!T[language]) return;

  document.documentElement.lang = language;

  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  if ($("current-lang-text")) {
    $("current-lang-text").textContent = language.toUpperCase();
  }

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (T[language][key] !== undefined) {
      element.textContent = T[language][key];
    }

  });

  localStorage.setItem("foundlt-language", language);

  renderNotifs();
  closeAll();
}


// زر اللغة
if ($("lang-btn")) {
  $("lang-btn").addEventListener("click", () => {
    toggle("lang-menu");
  });
}

// اختيار اللغة
document.querySelectorAll("[data-lang]").forEach(button => {

  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });

});

// استرجاع اللغة السابقة
const savedLanguage = localStorage.getItem("foundlt-language") || "fr";

setLanguage(savedLanguage);


// ==========================================
// 7. GESTION DU PROFIL
// ==========================================

if ($("profile-trigger")) {
  $("profile-trigger").addEventListener("click", () => {
    toggle("profile-panel");
  });
}

if ($("profile-trigger-in")) {
  $("profile-trigger-in").addEventListener("click", () => {
    toggle("profile-menu");
  });
}


// ==========================================
// 8. GESTION DES NOTIFICATIONS
// ==========================================

const notifs = [
  {
    text: "Quelqu’un a trouvé votre objet : clés",
    read: false
  },
  {
    text: "Votre annonce a été publiée",
    read: true
  }
];

function renderNotifs() {

  if (!$("notif-list")) return;

  const loggedIn =
    document.documentElement.dataset.auth === "in";

  if ($("mark-all-read")) {
    $("mark-all-read").classList.toggle("hidden", !loggedIn);
  }

  if (!loggedIn) {

    const message =
      document.documentElement.lang === "ar"
        ? "سجّل الدخول لعرض إشعاراتك."
        : "Connectez-vous pour voir vos notifications.";

    $("notif-list").innerHTML =
      `<div class="notif-item">${message}</div>`;

    return;
  }

  $("notif-list").innerHTML = notifs.map(notification => `
    <div class="notif-item ${notification.read ? "" : "unread"}">
      ${notification.text}
    </div>
  `).join("");

}


// زر الإشعارات
if ($("notif-trigger")) {
  $("notif-trigger").addEventListener("click", () => {
    toggle("notif-popover");
  });
}

// قراءة جميع الإشعارات
if ($("mark-all-read")) {

  $("mark-all-read").addEventListener("click", () => {

    notifs.forEach(notification => {
      notification.read = true;
    });

    renderNotifs();

  });

}


// ==========================================
// 9. AUTHENTIFICATION
// ==========================================

function setAuth(status) {

  document.documentElement.dataset.auth = status;

  localStorage.setItem("foundlt-auth", status);

  renderNotifs();
  closeAll();

}

// استرجاع حالة تسجيل الدخول
const savedAuth = localStorage.getItem("foundlt-auth");

if (savedAuth === "in" || savedAuth === "out") {
  document.documentElement.dataset.auth = savedAuth;
} else {
  document.documentElement.dataset.auth = "out";
}


// تسجيل الدخول التجريبي
// ملاحظة: هذا مجرد اختبار وليس تسجيل دخول حقيقي

if ($("demo-login")) {

  $("demo-login").addEventListener("click", event => {

    event.preventDefault();

    setAuth("in");

  });

}


// تسجيل الخروج
if ($("logout-btn")) {

  $("logout-btn").addEventListener("click", () => {

    setAuth("out");

  });

}


// Mes annonces
if ($("goto-dashboard")) {

  $("goto-dashboard").addEventListener("click", () => {

    alert("Aller à Mes annonces");

    closeAll();

  });

}


// ==========================================
// 10. FERMER LES MENUS EN CLIQUANT À L'EXTÉRIEUR
// ==========================================

document.addEventListener("click", event => {

  if (!event.target.closest(
    ".lang-wrapper, .profile-wrapper, .notification-wrapper"
  )) {

    closeAll();

  }

});


// ==========================================
// 11. INITIALISATION
// ==========================================

renderNotifs();
