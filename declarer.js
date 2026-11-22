const $ = (id) => document.getElementById(id);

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

'email-hint':'Utilisez votre adresse universitaire se terminant par @uca.ma ou @uca.ac.ma.',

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

'email-error':'Veuillez utiliser une adresse universitaire valide se terminant par @uca.ma ou @uca.ac.ma.',

'required-error':'Ce champ est obligatoire.',

'file-error':'La photo doit être au format PNG ou JPG et ne pas dépasser 5 Mo.',

'success-lost':'Votre annonce est publiée dans « Objets perdus » et ajoutée à votre profil.',

'success-found':'Votre annonce est publiée dans « Objets trouvés » et ajoutée à votre profil.'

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

'email-hint':'استعمل بريدك الجامعي الذي ينتهي بـ @uca.ma أو @uca.ac.ma.',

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

'email-error':'يرجى استعمال بريد جامعي صحيح ينتهي بـ @uca.ma أو @uca.ac.ma.',

'required-error':'هذا الحقل إجباري.',

'file-error':'يجب أن تكون الصورة PNG أو JPG وألا يتجاوز حجمها 5 ميغابايت.',

'success-lost':'تم نشر إعلانك في «الأشياء المفقودة» وإضافته إلى ملفك الشخصي.',

'success-found':'تم نشر إعلانك في «الأشياء الموجودة» وإضافته إلى ملفك الشخصي.'

}

};

/* =========================================================
   LIAISON AVEC base.js (langue, navbar, session)
   ========================================================= */

let currentLanguage = document.documentElement.lang || 'fr';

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


/* =========================================================
   PUBLICATION : liste publique (fl-items) + profil (fl-profil)
   ========================================================= */

const CAT_MAP = {            // valeur du formulaire -> [catégorie des listes, emoji, couleur 1, couleur 2]
  electronique: ['tech',    '📱', '#dfe7f5', '#8fa6d6'],
  documents:    ['docs',    '📄', '#e8dccb', '#c9a97b'],
  cles:         ['keys',    '🔑', '#e3f3ec', '#8fcdb0'],
  vetements:    ['clothes', '👕', '#f1dfe8', '#d79ab8'],
  sac:          ['bags',    '🎒', '#cfd5dc', '#8e99a6'],
  autre:        ['other',   '📦', '#ece6d8', '#c4b58f']
};

function publishDeclaration() {
  const [c, e, c1, c2] = CAT_MAP[$('category').value] || CAT_MAP.autre;
  const id = Date.now();
  const title = $('item-name').value.trim();
  const place = $('place').value.trim();
  const date = $('item-date').value;
  const user = Base.user() || {};
  const email = user.email || $('email').value.trim();
  const name = user.name || $('fullname').value.trim();

  /* 1) liste publique : lue par les pages Objets perdus / Objets trouvés */
  try {
    const items = JSON.parse(localStorage.getItem('fl-items') || '[]');
    items.unshift({
      id, type: declarationType, c, t: title, l: place, date,
      ds: $('description').value.trim(), r: 0, st: 'open',
      owner: email, by: name, phone: $('phone').value.trim(), created: id
    });
    localStorage.setItem('fl-items', JSON.stringify(items));
  } catch (err) {}

  /* 2) profil : apparaît dans « Mes publications » */
  let P = null;
  try { P = JSON.parse(localStorage.getItem('fl-profil')); } catch (err) {}
  if (!P || (email && P.email !== email)) {
    let acc = {};
    try { acc = (JSON.parse(localStorage.getItem('foundletsUsers') || '{}') || {})[String(email).toLowerCase()] || {}; } catch (err) {}
    P = { av: '🔬', xp: 0, since: Date.now(), name, email, phone: '', fac: '', pw: acc.password || '', pubs: [] };
  }
  if (!Array.isArray(P.pubs)) P.pubs = [];
  P.pubs.unshift({ id, t: title, l: place, d: date, st: declarationType, e, c1, c2, created: id });
  try { localStorage.setItem('fl-profil', JSON.stringify(P)); } catch (err) {}
}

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


  const universityEmail = /^[a-zA-Z0-9._%+-]+@uca(\.ac)?\.ma$/i;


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


  /* Publier l'annonce (listes publiques + profil), puis vider le formulaire */

  publishDeclaration();

  form.reset();

  $('declaration-type').value = declarationType;

  $('file-name').textContent = translations[currentLanguage]['upload-hint'];

  prefillFromSession();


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

function prefillFromSession() {
  const u = Base.user();
  if (!u) return;
  if (!$('fullname').value) $('fullname').value = u.name || '';
  if (!$('email').value) $('email').value = u.email || '';
}
prefillFromSession();


Base.addTranslations(translations);          // traductions de la page + celles de la base
currentLanguage = document.documentElement.lang || 'fr';
updateTypeLabels();

document.addEventListener('base:lang', e => {  // quand on clique sur FR/AR dans la navbar
  currentLanguage = e.detail;
  updateTypeLabels();
});