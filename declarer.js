const $ = (id) => document.getElementById(id);


/* =========================================================
   MENU - LANGUE - THEME
   ========================================================= */

const popupIds = [
  'lang-menu',
  'profile-panel',
  'profile-menu',
  'notif-popover'
];


function closeAll(except) {

  popupIds.forEach(id => {

    if (id !== except && $(id)) {
      $(id).classList.add('hidden');
    }

  });

  ['profile-trigger','profile-trigger-in'].forEach(id => {
    $(id)?.classList.remove('open');
  });

}


function togglePopup(id) {

  const el = $(id);

  const willOpen = el.classList.contains('hidden');

  closeAll(id);

  el.classList.toggle('hidden', !willOpen);

  const trigger = {
    'profile-panel':'profile-trigger',
    'profile-menu':'profile-trigger-in'
  }[id];

  if (trigger) {
    $(trigger)?.classList.toggle('open', willOpen);
  }

}


/* MENU MOBILE */

$('mobile-burger').addEventListener('click', () => {

  $('mobile-menu').classList.toggle('hidden');

});


/* THEME */

$('theme-toggle').addEventListener('click', () => {

  document.documentElement.classList.toggle('dark');

});


/* LANGUE */

$('lang-btn').addEventListener('click', () => {

  togglePopup('lang-menu');

});


/* PROFILE */

$('profile-trigger').addEventListener('click', () => {

  togglePopup('profile-panel');

});


$('profile-trigger-in').addEventListener('click', () => {

  togglePopup('profile-menu');

});


/* NOTIFICATIONS */

$('notif-trigger').addEventListener('click', () => {

  togglePopup('notif-popover');

});


document.addEventListener('click', e => {

  if (!e.target.closest('.lang-wrapper,.profile-wrapper,.notification-wrapper')) {
    closeAll();
  }

  if (!e.target.closest('.nav-shell') && $('mobile-menu')) {
    $('mobile-menu').classList.add('hidden');
  }

});


/* =========================================================
   TRADUCTIONS FR / AR
   ========================================================= */

const translations = {


fr: {

'nav-home':'Accueil',
'nav-lost':'Objets perdus',
'nav-found':'Objets trouvés',
'nav-contact':'Contact',
'nav-publish':'Déclarer',

login:'Se connecter',
signup:'Créer un compte',
myads:'Mes annonces',
logout:'Déconnexion',
notifs:'Notifications',
markall:'Tout lire',

'f-nav':'Navigation',
'f-home':'Accueil',
'f-lost':'Objets perdus',
'f-found':'Objets trouvés',
'f-declare':'Déclarer un objet',
'f-res':'Ressources',
'f-about':'À propos',
'f-contact':'Contact',
'f-how':'Comment ça marche',
'f-faq':'FAQ',
'f-love':'Vous aimez l’idée ?',
'f-spread':'Faites passer le mot !',
'f-like':'Aimez, abonnez-vous et partagez nos réseaux sociaux',
'f-find':'Une trouvaille ?',
'f-findtxt':'Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?',
'f-report':'Signaler un objet',
'f-copy':'© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.',

eyebrow:'ESPACE DE DÉCLARATION',

'page-title':'Un objet perdu ou trouvé ?',

'page-subtitle':'Chaque objet mérite de retrouver son propriétaire. Déclarez votre perte ou votre trouvaille en quelques étapes.',

'choose-title':'Que souhaitez-vous déclarer ?',

'choose-sub':'Choisissez le type de déclaration pour afficher le formulaire adapté.',

'lost-choice':"J'ai perdu un objet",

'lost-desc':'Je souhaite retrouver mon objet.',

'found-choice':"J'ai trouvé un objet",

'found-desc':'Je souhaite aider son propriétaire.',

'personal-title':'Vos informations',

'personal-sub':'Pour que nous puissions vous contacter.',

'fullname':'Nom complet *',

'email':'Adresse e-mail universitaire *',

'email-hint':'Utilisez votre adresse universitaire se terminant par @uca.ac.ma.',

'phone':'Téléphone (facultatif)',

'item-title':"Informations sur l'objet",

'item-sub':"Donnez le maximum de détails pour faciliter son identification.",

'item-name':"Nom de l'objet *",

'category':'Catégorie *',

'category-placeholder':'Choisir une catégorie',

'cat-electronics':'Électronique',

'cat-documents':'Documents / Carte étudiant',

'cat-keys':'Clés',

'cat-clothes':'Vêtements / Accessoires',

'cat-bag':'Sac / Portefeuille',

'cat-other':'Autre',

'lost-date':'Date de perte *',

'found-date':'Date de découverte *',

'lost-place':'Lieu de perte *',

'found-place':'Lieu de découverte *',

'description':'Description détaillée *',

'photo':'Ajouter une photo (facultatif)',

'upload-title':'Choisir une image',

'upload-hint':'PNG, JPG ou JPEG — 5 Mo maximum',

'required-note':"Les champs marqués d'un * sont obligatoires.",

submit:'Envoyer ma déclaration',

'privacy-note':'Vos informations seront utilisées uniquement dans le cadre du suivi de votre déclaration.',

'email-error':'Veuillez utiliser une adresse universitaire valide se terminant par @uca.ac.ma.',

'required-error':'Ce champ est obligatoire.',

'file-error':'La photo doit être au format PNG ou JPG et ne pas dépasser 5 Mo.',

'success-lost':'Votre déclaration de perte a été vérifiée. (Démo : elle ne sera pas enregistrée sans serveur/backend.)',

'success-found':'Votre déclaration de trouvaille a été vérifiée. (Démo : elle ne sera pas enregistrée sans serveur/backend.)'

},


ar: {

'nav-home':'الرئيسية',
'nav-lost':'الأشياء المفقودة',
'nav-found':'الأشياء التي تم العثور عليها',
'nav-contact':'اتصل بنا',
'nav-publish':'صرّح',

login:'تسجيل الدخول',
signup:'إنشاء حساب',
myads:'إعلاناتي',
logout:'تسجيل الخروج',
notifs:'الإشعارات',
markall:'قراءة الكل',

'f-nav':'التنقل',
'f-home':'الرئيسية',
'f-lost':'الأشياء المفقودة',
'f-found':'الأشياء التي تم العثور عليها',
'f-declare':'التصريح عن غرض',
'f-res':'موارد',
'f-about':'من نحن',
'f-contact':'اتصل بنا',
'f-how':'كيف يعمل الموقع',
'f-faq':'الأسئلة الشائعة',
'f-love':'هل أعجبتك الفكرة؟',
'f-spread':'شارك الفكرة مع الآخرين!',
'f-like':'تابع صفحاتنا وشاركها على مواقع التواصل',
'f-find':'هل عثرت على شيء؟',
'f-findtxt':'هل وجدت غرضاً منسياً في المدرج أو المكتبة؟',
'f-report':'صرّح عن غرض',
'f-copy':'© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.',

eyebrow:'فضاء التصريح',

'page-title':'هل فقدت غرضاً أم عثرت عليه؟',

'page-subtitle':'كل غرض يستحق أن يعود إلى صاحبه. أخبرنا عن الغرض المفقود أو الذي عثرت عليه عبر خطوات بسيطة.',

'choose-title':'ماذا تريد أن تصرّح عنه؟',

'choose-sub':'اختر نوع التصريح لإظهار الاستمارة المناسبة.',

'lost-choice':'لقد أضعت غرضاً',

'lost-desc':'أريد العثور على غرضي.',

'found-choice':'لقد عثرت على غرض',

'found-desc':'أريد مساعدة صاحبه على استرجاعه.',

'personal-title':'معلوماتك الشخصية',

'personal-sub':'حتى نتمكن من التواصل معك.',

'fullname':'الاسم الكامل *',

'email':'البريد الإلكتروني الجامعي *',

'email-hint':'استعمل بريدك الجامعي الذي ينتهي بـ @uca.ac.ma.',

'phone':'رقم الهاتف (اختياري)',

'item-title':'معلومات عن الغرض',

'item-sub':'قدم أكبر قدر من التفاصيل لتسهيل التعرف عليه.',

'item-name':'اسم الغرض *',

'category':'الفئة *',

'category-placeholder':'اختر الفئة',

'cat-electronics':'إلكترونيات',

'cat-documents':'وثائق / بطاقة الطالب',

'cat-keys':'مفاتيح',

'cat-clothes':'ملابس / إكسسوارات',

'cat-bag':'حقيبة / محفظة',

'cat-other':'أخرى',

'lost-date':'تاريخ الضياع *',

'found-date':'تاريخ العثور *',

'lost-place':'مكان الضياع *',

'found-place':'مكان العثور *',

'description':'وصف مفصل *',

'photo':'إضافة صورة (اختياري)',

'upload-title':'اختر صورة',

'upload-hint':'PNG أو JPG — الحجم الأقصى 5 ميغابايت',

'required-note':'الحقول التي تحمل * إجبارية.',

submit:'إرسال التصريح',

'privacy-note':'ستُستخدم معلوماتك فقط من أجل متابعة التصريح الذي قدمته.',

'email-error':'يرجى استعمال بريد جامعي صحيح ينتهي بـ @uca.ac.ma.',

'required-error':'هذا الحقل إجباري.',

'file-error':'يجب أن تكون الصورة PNG أو JPG وألا يتجاوز حجمها 5 ميغابايت.',

'success-lost':'تم التحقق من تصريح الضياع. (نسخة تجريبية: لن يتم حفظه دون خادم وقاعدة بيانات.)',

'success-found':'تم التحقق من تصريح العثور. (نسخة تجريبية: لن يتم حفظه دون خادم وقاعدة بيانات.)'

}

};


let currentLanguage = 'fr';


function setLanguage(lang) {

  currentLanguage = lang;

  document.documentElement.lang = lang;

  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  $('current-lang-text').textContent = lang.toUpperCase();


  document.querySelectorAll('[data-i18n]').forEach(el => {

    const key = el.dataset.i18n;

    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }

  });


  updateTypeLabels();

  renderNotifications();

  closeAll();

}


document.querySelectorAll('[data-lang]').forEach(btn => {

  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));

});


/* =========================================================
   COMPTE ET NOTIFICATIONS
   ========================================================= */

function setAuth(state) {

  document.documentElement.dataset.auth = state;

  renderNotifications();

  closeAll();

}


$('logout-btn').addEventListener('click', () => {

  setAuth('out');

});


$('goto-dashboard').addEventListener('click', () => {

  alert(
    currentLanguage === 'ar'
      ? 'صفحة إعلاناتي غير مفعلة بعد.'
      : 'La page Mes annonces n’est pas encore activée.'
  );

});


const notifications = [
  {
    text:'Votre déclaration sera affichée après validation.',
    read:false
  }
];


function renderNotifications() {

  const logged = document.documentElement.dataset.auth === 'in';

  $('mark-all-read').classList.toggle('hidden', !logged);

  $('notif-list').innerHTML = logged

    ? notifications.map(n =>
        `<div class="notif-item ${n.read?'':'unread'}">${n.text}</div>`
      ).join('')

    : `<div class="notif-item">
        ${currentLanguage==='ar'
          ? 'سجّل الدخول لعرض إشعاراتك.'
          : 'Connectez-vous pour voir vos notifications.'}
      </div>`;

}


$('mark-all-read').addEventListener('click', () => {

  notifications.forEach(n => n.read = true);

  renderNotifications();

});


/* =========================================================
   CHOIX OBJET PERDU / OBJET TROUVE
   ========================================================= */

let declarationType = 'lost';


function chooseType(type) {

  declarationType = type;

  $('declaration-type').value = type;


  $('lost-choice').classList.toggle('selected', type === 'lost');

  $('found-choice').classList.toggle('selected', type === 'found');


  $('lost-choice').setAttribute('aria-pressed', String(type === 'lost'));

  $('found-choice').setAttribute('aria-pressed', String(type === 'found'));


  updateTypeLabels();

  $('success-message').classList.add('hidden');

}


function updateTypeLabels() {

  const t = translations[currentLanguage];


  $('date-label').textContent =
    t[declarationType === 'lost' ? 'lost-date' : 'found-date'];


  $('place-label').textContent =
    t[declarationType === 'lost' ? 'lost-place' : 'found-place'];


  $('place').placeholder = currentLanguage === 'ar'

    ? (
        declarationType === 'lost'
          ? 'مثال: كلية العلوم، المدرج...'
          : 'مثال: كلية العلوم، المكتبة...'
      )

    : (
        declarationType === 'lost'
          ? 'Ex. : Faculté des Sciences, amphi...'
          : 'Ex. : Faculté des Sciences, bibliothèque...'
      );

}


$('lost-choice').addEventListener('click', () => {

  chooseType('lost');

});


$('found-choice').addEventListener('click', () => {

  chooseType('found');

});


/* =========================================================
   VALIDATION DU FORMULAIRE
   ========================================================= */

const form = $('declaration-form');


function showError(input, message) {

  const field = input.closest('.field');

  field.classList.add('invalid');

  const error = field.querySelector('.error-message');

  if (error) {
    error.textContent = message;
  }

}


function clearErrors() {

  document.querySelectorAll('.field.invalid').forEach(field => {

    field.classList.remove('invalid');

  });


  document.querySelectorAll('.error-message').forEach(error => {

    error.textContent = '';

  });

}


/* Effacer les erreurs pendant la saisie */

form.querySelectorAll('input,select,textarea').forEach(input => {

  input.addEventListener('input', () => {

    const field = input.closest('.field');

    if (field) {

      field.classList.remove('invalid');

      const error = field.querySelector('.error-message');

      if (error) {
        error.textContent = '';
      }

    }

  });


  input.addEventListener('change', () => {

    const field = input.closest('.field');

    if (field) {

      field.classList.remove('invalid');

      const error = field.querySelector('.error-message');

      if (error) {
        error.textContent = '';
      }

    }

  });

});


/* PHOTO */

$('photo').addEventListener('change', () => {

  const file = $('photo').files[0];

  $('file-name').textContent = file
    ? file.name
    : translations[currentLanguage]['upload-hint'];

});


/* ENVOI DU FORMULAIRE */

form.addEventListener('submit', e => {

  e.preventDefault();

  clearErrors();

  $('success-message').classList.add('hidden');


  let valid = true;


  const requiredFields = [
    'fullname',
    'email',
    'item-name',
    'category',
    'item-date',
    'place',
    'description'
  ];


  /* Vérifier les champs obligatoires */

  requiredFields.forEach(id => {

    const input = $(id);

    if (!input.value.trim()) {

      showError(
        input,
        translations[currentLanguage]['required-error']
      );

      valid = false;

    }

  });


  /* Vérifier l'adresse universitaire */

  const email = $('email');


  const universityEmail = /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i;


  if (
    email.value.trim() &&
    !universityEmail.test(email.value.trim())
  ) {

    showError(
      email,
      translations[currentLanguage]['email-error']
    );

    valid = false;

  }


  /* Vérifier la photo */

  const photo = $('photo').files[0];


  if (
    photo &&
    (
      !['image/png','image/jpeg'].includes(photo.type) ||
      photo.size > 5*1024*1024
    )
  ) {

    alert(translations[currentLanguage]['file-error']);

    valid = false;

  }


  /* Si le formulaire n'est pas valide */

  if (!valid) {

    const firstError = document.querySelector(
      '.field.invalid input,.field.invalid select,.field.invalid textarea'
    );

    firstError?.focus();

    return;

  }


  /* Message de réussite */

  $('success-message').textContent =
    translations[currentLanguage][
      declarationType === 'lost'
        ? 'success-lost'
        : 'success-found'
    ];


  $('success-message').classList.remove('hidden');


  $('success-message').scrollIntoView({
    behavior:'smooth',
    block:'nearest'
  });


  /*
    IMPORTANT :
    Cette version est une démonstration Front-end.
    Pour enregistrer réellement les déclarations,
    il faudra connecter un Backend et une base de données.
  */

});


/* INITIALISATION */

setLanguage('fr');

renderNotifications();