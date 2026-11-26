const $ = id => document.getElementById(id);



/* =====================================================
   TRANSLATIONS
===================================================== */

/* =========================================================
   TRADUCTIONS FR / AR
========================================================= */


const translations = {

    fr: {


        eyebrow: 'ESPACE DE DÉCLARATION',

        'page-title': 'Un objet perdu ou trouvé ?',

        'page-subtitle': 'Chaque objet mérite de retrouver son propriétaire. Déclarez votre perte ou votre trouvaille en quelques étapes.',

        'choose-title': 'Que souhaitez-vous déclarer ?',

        'choose-sub': 'Choisissez le type de déclaration pour afficher le formulaire adapté.',

        'lost-choice': "J'ai perdu un objet",

        'lost-desc': 'Je souhaite retrouver mon objet.',

        'found-choice': "J'ai trouvé un objet",

        'found-desc': 'Je souhaite aider son propriétaire.',

        'personal-title': 'Vos informations',

        'personal-sub': 'Pour que nous puissions vous contacter.',

        fullname: 'Nom complet *',

        email: 'Adresse e-mail universitaire *',

        'email-hint': 'Utilisez votre adresse universitaire se terminant par @uca.ac.ma.',

        phone: 'Téléphone (facultatif)',

        'item-title': "Informations sur l'objet",

        'item-sub': 'Donnez le maximum de détails pour faciliter son identification.',

        'item-name': "Nom de l'objet *",

        category: 'Catégorie *',

        'category-placeholder': 'Choisir une catégorie',

        'cat-electronics': 'Électronique',

        'cat-documents': 'Documents / Carte étudiant',

        'cat-keys': 'Clés',

        'cat-clothes': 'Vêtements / Accessoires',

        'cat-bag': 'Sac / Portefeuille',

        'cat-other': 'Autre',

        'lost-date': 'Date de perte *',

        'found-date': 'Date de découverte *',

        'lost-place': 'Lieu de perte *',

        'found-place': 'Lieu de découverte *',

        description: 'Description détaillée *',

        photo: 'Ajouter une photo (facultatif)',

        'upload-title': 'Choisir une image',

        'upload-hint': 'PNG, JPG ou JPEG — 5 Mo maximum',

        'required-note': "Les champs marqués d'un * sont obligatoires.",

        submit: 'Envoyer ma déclaration',

        'privacy-note': 'Vos informations seront utilisées uniquement dans le cadre du suivi de votre déclaration.',

        'email-error': 'Veuillez utiliser une adresse universitaire valide (@uca.ac.ma).',

        'required-error': 'Ce champ est obligatoire.',

        'file-error': 'La photo doit être au format PNG ou JPG et ne pas dépasser 5 Mo.',

        'success-lost': 'Votre annonce est publiée dans « Objets perdus » et ajoutée à votre profil.',

        'success-found': 'Votre annonce est publiée dans « Objets trouvés » et ajoutée à votre profil.',

        'map-title': 'Localisation sur la carte',

        'map-hint': "Cliquez sur la carte pour choisir l'emplacement.",

        'map-empty': 'Aucun emplacement sélectionné.',

        'map-selected': 'Emplacement sélectionné',

        'map-error': 'Veuillez sélectionner un emplacement sur la carte.',

        'nav-home': 'Accueil',
        'nav-lost': 'Objets perdus',
        'nav-found': 'Objets trouvés',
        'nav-contact': 'Contact',
        'nav-publish': 'Déclarer',

        login: 'Se connecter',
        signup: 'Créer un compte',
        myads: 'Mes annonces',
        logout: 'Déconnexion',
        notifs: 'Notifications',
        markall: 'Tout lire',

        'f-nav': 'Navigation',
        'f-home': 'Accueil',
        'f-lost': 'Objets perdus',
        'f-found': 'Objets trouvés',
        'f-declare': 'Déclarer un objet',
        'f-res': 'Ressources',
        'f-about': 'À propos',
        'f-contact': 'Contact',
        'f-how': 'Comment ça marche',
        'f-faq': 'FAQ',
        'f-love': 'Vous aimez l’idée ?',
        'f-spread': 'Faites passer le mot !',
        'f-like': 'Aimez, abonnez-vous et partagez nos réseaux sociaux',
        'f-find': 'Une trouvaille ?',
        'f-findtxt': 'Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?',
        'f-report': 'Signaler un objet',
        'f-copy': '© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.',

        eyebrow: 'ESPACE DE DÉCLARATION',

        'page-title': 'Un objet perdu ou trouvé ?',

        'page-subtitle': 'Chaque objet mérite de retrouver son propriétaire. Déclarez votre perte ou votre trouvaille en quelques étapes.',

        'choose-title': 'Que souhaitez-vous déclarer ?',

        'choose-sub': 'Choisissez le type de déclaration pour afficher le formulaire adapté.',

        'lost-choice': "J'ai perdu un objet",

        'lost-desc': 'Je souhaite retrouver mon objet.',

        'found-choice': "J'ai trouvé un objet",

        'found-desc': 'Je souhaite aider son propriétaire.',

        'personal-title': 'Vos informations',

        'personal-sub': 'Pour que nous puissions vous contacter.',

        'fullname': 'Nom complet *',

        'email': 'Adresse e-mail universitaire *',

        'email-hint': 'Utilisez votre adresse universitaire se terminant par @uca.ma ou @uca.ac.ma.',

        'phone': 'Téléphone (facultatif)',

        'item-title': "Informations sur l'objet",

        'item-sub': "Donnez le maximum de détails pour faciliter son identification.",

        'item-name': "Nom de l'objet *",

        'category': 'Catégorie *',

        'category-placeholder': 'Choisir une catégorie',

        'cat-electronics': 'Électronique',

        'cat-documents': 'Documents / Carte étudiant',

        'cat-keys': 'Clés',

        'cat-clothes': 'Vêtements / Accessoires',

        'cat-bag': 'Sac / Portefeuille',

        'cat-other': 'Autre',

        'lost-date': 'Date de perte *',

        'found-date': 'Date de découverte *',

        'lost-place': 'Lieu de perte *',

        'found-place': 'Lieu de découverte *',

        'description': 'Description détaillée *',

        'photo': 'Ajouter une photo (facultatif)',

        'upload-title': 'Choisir une image',

        'upload-hint': 'PNG, JPG ou JPEG — 5 Mo maximum',

        'required-note': "Les champs marqués d'un * sont obligatoires.",

        submit: 'Envoyer ma déclaration',

        'privacy-note': 'Vos informations seront utilisées uniquement dans le cadre du suivi de votre déclaration.',

        'email-error': 'Veuillez utiliser une adresse universitaire valide se terminant par @uca.ma ou @uca.ac.ma.',

        'required-error': 'Ce champ est obligatoire.',

        'file-error': 'La photo doit être au format PNG ou JPG et ne pas dépasser 5 Mo.',

        'success-lost': 'Votre annonce est publiée dans « Objets perdus » et ajoutée à votre profil.',

        'success-found': 'Votre annonce est publiée dans « Objets trouvés » et ajoutée à votre profil.',

        'map-selected': 'Emplacement sélectionné'

    },


        'photo-save-error': "La photo n'a pas pu être enregistrée (mémoire du navigateur pleine). L'annonce est publiée sans photo."


    },


    ar: {

        eyebrow: 'فضاء التصريح',

        'page-title': 'هل فقدت غرضاً أم عثرت عليه؟',

        'page-subtitle': 'كل غرض يستحق أن يعود إلى صاحبه. أخبرنا عن الغرض المفقود أو الذي عثرت عليه عبر خطوات بسيطة.',

        'choose-title': 'ماذا تريد أن تصرّح عنه؟',

        'choose-sub': 'اختر نوع التصريح لإظهار الاستمارة المناسبة.',

        'lost-choice': 'لقد أضعت غرضاً',

        'lost-desc': 'أريد العثور على غرضي.',

        'found-choice': 'لقد عثرت على غرض',

        'found-desc': 'أريد مساعدة صاحبه على استرجاعه.',

        'personal-title': 'معلوماتك الشخصية',

        'personal-sub': 'حتى نتمكن من التواصل معك.',

        fullname: 'الاسم الكامل *',

        email: 'البريد الإلكتروني الجامعي *',

        'email-hint': 'استعمل بريدك الجامعي الذي ينتهي بـ @uca.ac.ma.',

        phone: 'رقم الهاتف (اختياري)',

        'item-title': 'معلومات عن الغرض',

        'item-sub': 'قدم أكبر قدر من التفاصيل لتسهيل التعرف عليه.',

        'item-name': 'اسم الغرض *',

        category: 'الفئة *',

        'category-placeholder': 'اختر الفئة',

        'cat-electronics': 'إلكترونيات',

        'cat-documents': 'وثائق / بطاقة الطالب',

        'cat-keys': 'مفاتيح',

        'cat-clothes': 'ملابس / إكسسوارات',

        'cat-bag': 'حقيبة / محفظة',

        'cat-other': 'أخرى',

        'lost-date': 'تاريخ الضياع *',

        'found-date': 'تاريخ العثور *',

        'lost-place': 'مكان الضياع *',

        'found-place': 'مكان العثور *',

        description: 'وصف مفصل *',

        photo: 'إضافة صورة (اختياري)',

        'upload-title': 'اختر صورة',

        'upload-hint': 'PNG أو JPG — الحجم الأقصى 5 ميغابايت',

        'required-note': 'الحقول التي تحمل * إجبارية.',

        submit: 'إرسال التصريح',

        'privacy-note': 'ستُستخدم معلوماتك فقط من أجل متابعة التصريح الذي قدمته.',

        'email-error': 'يرجى استعمال بريد جامعي صحيح ينتهي بـ @uca.ac.ma.',

        'required-error': 'هذا الحقل إجباري.',

        'file-error': 'يجب أن تكون الصورة PNG أو JPG وألا يتجاوز حجمها 5 ميغابايت.',

        'success-lost': 'تم نشر إعلانك في «الأشياء المفقودة» وإضافته إلى ملفك الشخصي.',

        'success-found': 'تم نشر إعلانك في «الأشياء التي تم العثور عليها» وإضافته إلى ملفك الشخصي.',

        'map-title': 'تحديد الموقع على الخريطة',

        'map-hint': 'اضغط على الخريطة لاختيار المكان.',

        'map-empty': 'لم يتم تحديد أي مكان بعد.',

        'map-selected': 'تم تحديد المكان',

        'map-error': 'يرجى تحديد المكان على الخريطة.',

        'photo-save-error': 'تعذر حفظ الصورة (ذاكرة المتصفح ممتلئة). تم نشر الإعلان بدون صورة.'

    ar: {

        'nav-home': 'الرئيسية',
        'nav-lost': 'الأشياء المفقودة',
        'nav-found': 'الأشياء التي تم العثور عليها',
        'nav-contact': 'اتصل بنا',
        'nav-publish': 'صرّح',

        login: 'تسجيل الدخول',
        signup: 'إنشاء حساب',
        myads: 'إعلاناتي',
        logout: 'تسجيل الخروج',
        notifs: 'الإشعارات',
        markall: 'قراءة الكل',

        'f-nav': 'التنقل',
        'f-home': 'الرئيسية',
        'f-lost': 'الأشياء المفقودة',
        'f-found': 'الأشياء التي تم العثور عليها',
        'f-declare': 'التصريح عن غرض',
        'f-res': 'موارد',
        'f-about': 'من نحن',
        'f-contact': 'اتصل بنا',
        'f-how': 'كيف يعمل الموقع',
        'f-faq': 'الأسئلة الشائعة',
        'f-love': 'هل أعجبتك الفكرة؟',
        'f-spread': 'شارك الفكرة مع الآخرين!',
        'f-like': 'تابع صفحاتنا وشاركها على مواقع التواصل',
        'f-find': 'هل عثرت على شيء؟',
        'f-findtxt': 'هل وجدت غرضاً منسياً في المدرج أو المكتبة؟',
        'f-report': 'صرّح عن غرض',
        'f-copy': '© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.',

        eyebrow: 'فضاء التصريح',

        'page-title': 'هل فقدت غرضاً أم عثرت عليه؟',

        'page-subtitle': 'كل غرض يستحق أن يعود إلى صاحبه. أخبرنا عن الغرض المفقود أو الذي عثرت عليه عبر خطوات بسيطة.',

        'choose-title': 'ماذا تريد أن تصرّح عنه؟',

        'choose-sub': 'اختر نوع التصريح لإظهار الاستمارة المناسبة.',

        'lost-choice': 'لقد أضعت غرضاً',

        'lost-desc': 'أريد العثور على غرضي.',

        'found-choice': 'لقد عثرت على غرض',

        'found-desc': 'أريد مساعدة صاحبه على استرجاعه.',

        'personal-title': 'معلوماتك الشخصية',

        'personal-sub': 'حتى نتمكن من التواصل معك.',

        'fullname': 'الاسم الكامل *',

        'email': 'البريد الإلكتروني الجامعي *',

        'email-hint': 'استعمل بريدك الجامعي الذي ينتهي بـ @uca.ma أو @uca.ac.ma.',

        'phone': 'رقم الهاتف (اختياري)',

        'item-title': 'معلومات عن الغرض',

        'item-sub': 'قدم أكبر قدر من التفاصيل لتسهيل التعرف عليه.',

        'item-name': 'اسم الغرض *',

        'category': 'الفئة *',

        'category-placeholder': 'اختر الفئة',

        'cat-electronics': 'إلكترونيات',

        'cat-documents': 'وثائق / بطاقة الطالب',

        'cat-keys': 'مفاتيح',

        'cat-clothes': 'ملابس / إكسسوارات',

        'cat-bag': 'حقيبة / محفظة',

        'cat-other': 'أخرى',

        'lost-date': 'تاريخ الضياع *',

        'found-date': 'تاريخ العثور *',

        'lost-place': 'مكان الضياع *',

        'found-place': 'مكان العثور *',

        'description': 'وصف مفصل *',

        'photo': 'إضافة صورة (اختياري)',

        'upload-title': 'اختر صورة',

        'upload-hint': 'PNG أو JPG — الحجم الأقصى 5 ميغابايت',

        'required-note': 'الحقول التي تحمل * إجبارية.',

        submit: 'إرسال التصريح',

        'privacy-note': 'ستُستخدم معلوماتك فقط من أجل متابعة التصريح الذي قدمته.',

        'email-error': 'يرجى استعمال بريد جامعي صحيح ينتهي بـ @uca.ma أو @uca.ac.ma.',

        'required-error': 'هذا الحقل إجباري.',

        'file-error': 'يجب أن تكون الصورة PNG أو JPG وألا يتجاوز حجمها 5 ميغابايت.',

        'success-lost': 'تم نشر إعلانك في «الأشياء المفقودة» وإضافته إلى ملفك الشخصي.',

        'success-found': 'تم نشر إعلانك في «الأشياء الموجودة» وإضافته إلى ملفك الشخصي.',

        'map-selected': 'الموقع المحدد'


    }

};



/* =====================================================
   LANGUAGE
===================================================== */

let currentLanguage = document.documentElement.lang || 'fr';


/* =========================================================
   LIAISON AVEC base.js
========================================================= */

let currentLanguage = document.documentElement.lang || 'fr';


/* =========================================================
   CHOIX OBJET PERDU / OBJET TROUVE
========================================================= */


let declarationType = 'lost';


function translatePage() {

    const t = translations[currentLanguage] || translations.fr;

    document.querySelectorAll('[data-i18n]').forEach(element => {

        const key = element.getAttribute('data-i18n');

        if (t[key]) {
            element.textContent = t[key];
        }

    });

    updateTypeLabels();

}


/* =====================================================
   LOST / FOUND
===================================================== */

function chooseType(type) {

    declarationType = type;

    $('declaration-type').value = type;

    $('lost-choice').classList.toggle('selected', type === 'lost');

    $('found-choice').classList.toggle('selected', type === 'found');


    $('lost-choice').setAttribute(
        'aria-pressed',
        String(type === 'lost')
    );

    $('found-choice').setAttribute(
        'aria-pressed',
        String(type === 'found')
    );

    $('lost-choice').setAttribute('aria-pressed', String(type === 'lost'));

    $('found-choice').setAttribute('aria-pressed', String(type === 'found'));


    updateTypeLabels();

    $('success-message').classList.add('hidden');

}


function updateTypeLabels() {

    const t = translations[currentLanguage] || translations.fr;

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


    chooseType('lost');

});

$('found-choice').addEventListener('click', () => {
    chooseType('found');
});



/* =====================================================
   MAP - LEAFLET
===================================================== */

const campusLatitude = 31.64931;
const campusLongitude = -8.01571;

const campusMap = L.map('campus-map').setView(
    [campusLatitude, campusLongitude],
    17
);


L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(campusMap);


let mapMarker = null;


/* =====================================================
   LIEUX DU CAMPUS (points bleus)
   Pour ajouter un lieu : copier une ligne et changer les valeurs.
   Pour corriger la position : cliquer sur la carte à l'endroit exact,
   lire "latitude , longitude" sous la carte et les coller ici.
===================================================== */

const CAMPUS_PLACES = [

    {
        fr: 'Département Informatique',
        ar: 'قسم المعلوماتيك',
        lat: 31.64931,   // <-- À CORRIGER avec les vraies coordonnées du point bleu
        lng: -8.01571    // <-- À CORRIGER
    }

];


function placeName(place) {
    return currentLanguage === 'ar' ? place.ar : place.fr;
}


/* Place le marqueur de sélection + remplit les champs cachés */

function setMapPoint(latitude, longitude, place) {

    if (mapMarker) {
        campusMap.removeLayer(mapMarker);
    }

    mapMarker = L.marker([latitude, longitude]).addTo(campusMap);

    $('latitude').value = latitude;
    $('longitude').value = longitude;

    const t = translations[currentLanguage] || translations.fr;

    $('map-coordinates').textContent =
        t['map-selected'] + ': ' +
        (place ? placeName(place) + ' — ' : '') +
        latitude.toFixed(6) + ' , ' +
        longitude.toFixed(6);

    /* Un lieu connu remplit automatiquement le champ "Lieu" */

    if (place) {

        const placeInput = $('place');

        placeInput.value = placeName(place);

        const field = placeInput.closest('.field');

        if (field) {
            field.classList.remove('invalid');
            const error = field.querySelector('.error-message');
            if (error) error.textContent = '';
        }

    }

}


/* Points bleus : lieux connus du campus */

CAMPUS_PLACES.forEach(function(place) {

    const dot = L.circleMarker([place.lat, place.lng], {
        radius: 9,
        color: '#ffffff',
        weight: 2,
        fillColor: '#2563eb',
        fillOpacity: 1,
        bubblingMouseEvents: false   // le clic ne doit pas aussi déclencher le clic de la carte
    }).addTo(campusMap);

    dot.bindTooltip(placeName(place), { direction: 'top', offset: [0, -8] });

    dot.on('click', function() {
        setMapPoint(place.lat, place.lng, place);
    });

    place.dot = dot;

    chooseType('found');


});



/* Clic libre sur la carte */

campusMap.on('click', function(event) {

    setMapPoint(event.latlng.lat, event.latlng.lng, null);

/* =====================================================
   MAP - LEAFLET
===================================================== */

// Centre de la Faculté des Sciences Semlalia

const campusLatitude = 31.64931;
const campusLongitude = -8.01571;


// Initialisation de la carte

const campusMap = L.map('campus-map', {
    zoomControl: true,
    scrollWheelZoom: true
}).setView(
    [campusLatitude, campusLongitude],
    16
);


// Fond de carte OpenStreetMap

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 20
    }
).addTo(campusMap);


/* =====================================================
   CAMPUS DEPARTMENTS
===================================================== */

// Département de Chimie

const chimieMarker = L.marker([
    31.647984,
    -8.015350
]).addTo(campusMap);

chimieMarker.bindPopup(
    '<strong>Département de Chimie</strong>'
);

chimieMarker.bindTooltip(
    'Département de Chimie',
    {
        permanent: true,
        direction: 'top'
    }
);


// Département d'Informatique

const informatiqueMarker = L.marker([
    31.650495,
    -8.016123
]).addTo(campusMap);

informatiqueMarker.bindPopup(
    '<strong>Département d’Informatique</strong>'
);

informatiqueMarker.bindTooltip(
    'Département d’Informatique',
    {
        permanent: true,
        direction: 'top'
    }
);


// Marqueur de localisation sélectionnée

let mapMarker = null;


// Sélection d'un emplacement par clic

campusMap.on('click', function(event) {

    const latitude = event.latlng.lat;
    const longitude = event.latlng.lng;

    // Supprimer l'ancien marqueur

    if (mapMarker) {
        campusMap.removeLayer(mapMarker);
    }

    // Ajouter le nouveau marqueur

    mapMarker = L.marker([latitude, longitude])
        .addTo(campusMap);

    // Enregistrer les coordonnées

    $('latitude').value = latitude;
    $('longitude').value = longitude;

    // Afficher les coordonnées

    const t = translations[currentLanguage] || translations.fr;

    $('map-coordinates').textContent =
        t['map-selected'] + ': ' +
        latitude.toFixed(6) + ' , ' +
        longitude.toFixed(6);


});



/* =====================================================
   FORM VALIDATION
===================================================== */

// Actualiser l'affichage de la carte

setTimeout(function() {
    campusMap.invalidateSize();
}, 500);


/* =========================================================
   FORM VALIDATION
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


        field.classList.remove('invalid');

    });


    document.querySelectorAll('.error-message').forEach(error => {

        error.textContent = '';


    });

}


/* Remove errors while typing */

form.querySelectorAll('input, select, textarea').forEach(input => {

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


/* =====================================================
   PHOTO PREVIEW
===================================================== */

let photoURL = null;



$('photo').addEventListener('change', function() {

    const file = this.files[0];

    const preview = $('photo-preview');

    const t = translations[currentLanguage] || translations.fr;

    $('file-name').textContent = file
        ? file.name
        : t['upload-hint'];

    if (photoURL) {
        URL.revokeObjectURL(photoURL);
        photoURL = null;
    }

    if (file && file.type.startsWith('image/')) {

        photoURL = URL.createObjectURL(file);

        preview.src = photoURL;

        preview.style.display = 'block';

    } else {

        preview.removeAttribute('src');

        preview.style.display = 'none';

    }

    const file = $('photo').files[0];

    $('file-name').textContent = file
        ? file.name
        : translations[currentLanguage]['upload-hint'];

});



/* =====================================================
   CATEGORIES
===================================================== */

/* =========================================================
   PUBLICATION
   liste publique (fl-items) + profil (fl-profil)
========================================================= */

// valeur du formulaire -> [catégorie des listes, emoji, couleur 1, couleur 2]


const CAT_MAP = {

    electronique: ['tech', '📱', '#dfe7f5', '#8fa6d6'],

    documents: ['docs', '📄', '#e8dccb', '#c9a97b'],

    cles: ['keys', '🔑', '#e3f3ec', '#8fcdb0'],

    vetements: ['clothes', '👕', '#f1dfe8', '#d79ab8'],

    sac: ['bags', '🎒', '#cfd5dc', '#8e99a6'],

    autre: ['other', '📦', '#ece6d8', '#c4b58f']

};



/* =====================================================
   USER SESSION
===================================================== */

function getCurrentUser() {

    if (window.Base && typeof Base.user === 'function') {
        return Base.user() || {};
    }

    return {};

}


function prefillFromSession() {

    const user = getCurrentUser();

    if (!$('fullname').value) {
        $('fullname').value = user.name || '';
    }

    if (!$('email').value) {
        $('email').value = user.email || '';
    }

}


/* =====================================================
   PUBLISH DECLARATION
===================================================== */

function publishDeclaration() {

    const [category, emoji, color1, color2] =
        CAT_MAP[$('category').value] || CAT_MAP.autre;

    const id = Date.now();

    const title = $('item-name').value.trim();

    const place = $('place').value.trim();

    const date = $('item-date').value;

    const description = $('description').value.trim();

    const user = getCurrentUser();

    const email = user.email || $('email').value.trim();

    const name = user.name || $('fullname').value.trim();

    const latitude = $('latitude').value || null;

    const longitude = $('longitude').value || null;


    /* PUBLIC LIST */


function publishDeclaration() {

    const [c, e, c1, c2] =
        CAT_MAP[$('category').value] || CAT_MAP.autre;

    const id = Date.now();

    const title = $('item-name').value.trim();

    const place = $('place').value.trim();

    const date = $('item-date').value;

    const user = Base.user() || {};

    const email = user.email || $('email').value.trim();

    const name = user.name || $('fullname').value.trim();


    /* 1) Liste publique */

    try {

        const items = JSON.parse(localStorage.getItem('fl-items') || '[]');

        items.unshift({

            id,
            type: declarationType,
            c,
            t: title,
            l: place,
            date,

            latitude: $('latitude').value,
            longitude: $('longitude').value,

            ds: $('description').value.trim(),

            r: 0,
            st: 'open',

            owner: email,
            by: name,

            phone: $('phone').value.trim(),

            created: id

        });

        localStorage.setItem('fl-items', JSON.stringify(items));

    } catch (err) {}


    /* 2) Profil */

    let P = null;

    try {
        P = JSON.parse(localStorage.getItem('fl-profil'));
    } catch (err) {}


    try {


        const items = JSON.parse(
            localStorage.getItem('fl-items') || '[]'
        );

        items.unshift({

            id,

            type: declarationType,

            c: category,

            t: title,

            l: place,

            date,

            ds: description,

            r: 0,

            st: 'open',

            owner: email,

            by: name,

            phone: $('phone').value.trim(),

            latitude,

            longitude,

            created: id

        });

        localStorage.setItem('fl-items', JSON.stringify(items));

    } catch (error) {

        console.error('Erreur fl-items:', error);

    if (!P || (email && P.email !== email)) {

        let acc = {};

        try {

            acc = (
                JSON.parse(localStorage.getItem('foundletsUsers') || '{}') || {}
            )[String(email).toLowerCase()] || {};

        } catch (err) {}


        P = {

            av: '🔬',
            xp: 0,
            since: Date.now(),

            name,
            email,

            phone: '',
            fac: '',

            pw: acc.password || '',

            pubs: []

        };


    }



    /* USER PROFILE */

    let profile = null;

    try {

        profile = JSON.parse(localStorage.getItem('fl-profil'));

    } catch (error) {

        profile = null;

    }


    if (!profile || (email && profile.email !== email)) {

        profile = {

            av: '🔬',

            xp: 0,

            since: Date.now(),

            name,

            email,

            phone: '',

            fac: '',

            pw: '',

            pubs: []

        };

    }


    if (!Array.isArray(profile.pubs)) {
        profile.pubs = [];
    }


    profile.pubs.unshift({

        id,

        t: title,

        l: place,

        d: date,

        st: declarationType,

        e: emoji,

        c1: color1,

        c2: color2,

        latitude,

        longitude,

        created: id

    });


    try {

        localStorage.setItem(
            'fl-profil',
            JSON.stringify(profile)
        );

    } catch (error) {

        console.error('Erreur profil:', error);

    }

    return id;

}


/* =====================================================
   FORM SUBMISSION
===================================================== */

form.addEventListener('submit', async function(event) {

    event.preventDefault();

    clearErrors();

    $('success-message').classList.add('hidden');


    let valid = true;

    const t = translations[currentLanguage] || translations.fr;


    const requiredFields = [

        'fullname',

        'email',

        'item-name',

        'category',

        'item-date',

        'place',

        'description'

    ];


    /* REQUIRED FIELDS */

    if (!Array.isArray(P.pubs)) {
        P.pubs = [];
    }


    P.pubs.unshift({

        id,

        t: title,
        l: place,
        d: date,

        st: declarationType,

        e,
        c1,
        c2,

        created: id

    });


    try {

        localStorage.setItem('fl-profil', JSON.stringify(P));

    } catch (err) {}

}


/* =========================================================
   ENVOI DU FORMULAIRE
========================================================= */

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


            showError(input, t['required-error']);

            showError(
                input,
                translations[currentLanguage]['required-error']
            );


            valid = false;

        }

    });



    /* UNIVERSITY EMAIL */

    const email = $('email');

    const universityEmail = /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i;

    /* Vérifier l'adresse universitaire */

    const email = $('email');

    const universityEmail = /^[a-zA-Z0-9._%+-]+@uca(\.ac)?\.ma$/i;



    if (
        email.value.trim() &&
        !universityEmail.test(email.value.trim())
    ) {


        showError(email, t['email-error']);

        showError(
            email,
            translations[currentLanguage]['email-error']
        );

        valid = false;

    }



    /* PHOTO VALIDATION */

    /* Vérifier la photo */


    const photo = $('photo').files[0];



    if (photo) {

        if (
            !['image/png', 'image/jpeg'].includes(photo.type) ||
            photo.size > 5 * 1024 * 1024
        ) {

            alert(t['file-error']);

            valid = false;

        }

    if (
        photo &&
        (
            !['image/png', 'image/jpeg'].includes(photo.type) ||
            photo.size > 5 * 1024 * 1024
        )
    ) {

        alert(translations[currentLanguage]['file-error']);

        valid = false;


    }



    /* STOP IF INVALID */

    if (!valid) {

        const firstError = document.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');

    /* Si le formulaire n'est pas valide */

    if (!valid) {

        const firstError = document.querySelector(
            '.field.invalid input,.field.invalid select,.field.invalid textarea'
        );


        firstError?.focus();

        return;

    }



    /* PUBLISH */

    const newId = publishDeclaration();


    /* PHOTO : compressée et stockée par base.js (localStorage « fl-photos ») */

    if (photo && window.Base && typeof Base.savePhoto === 'function') {

        const saved = await Base.savePhoto(newId, photo);

        if (!saved) {
            alert(t['photo-save-error']);
        }

    }


    /* SUCCESS MESSAGE */

    $('success-message').textContent =
        t[declarationType === 'lost' ? 'success-lost' : 'success-found'];

    $('success-message').classList.remove('hidden');


    /* RESET FORM */

    /* Publier l'annonce */

    publishDeclaration();


    /* Vider le formulaire */


    form.reset();

    $('declaration-type').value = declarationType;


    $('file-name').textContent = t['upload-hint'];

    $('photo-preview').style.display = 'none';

    $('photo-preview').removeAttribute('src');


    if (photoURL) {

        URL.revokeObjectURL(photoURL);

        photoURL = null;

    }


    /* RESET MAP */

    $('latitude').value = '';

    $('longitude').value = '';

    if (mapMarker) {

        campusMap.removeLayer(mapMarker);

        mapMarker = null;

    }

    $('map-coordinates').textContent = t['map-empty'];


    $('file-name').textContent =
        translations[currentLanguage]['upload-hint'];
 

    prefillFromSession();



    $('success-message').scrollIntoView({

        behavior: 'smooth',

        block: 'nearest'

    })
    /* Message de réussite */

    $('success-message').textContent =
        translations[currentLanguage][
            declarationType === 'lost'
                ? 'success-lost'
                : 'success-found'
        ];


    $('success-message').classList.remove('hidden');


    $('success-message').scrollIntoView({

        behavior: 'smooth',
        block: 'nearest'

    });


    /*
        IMPORTANT :
        Cette version est une démonstration Front-end.
        Pour enregistrer réellement les déclarations,
        il faudra connecter un Backend et une base de données.
    */


});



/* =====================================================
   INITIALIZATION
===================================================== */


/* =========================================================
   INITIALISATION
========================================================= */

function prefillFromSession() {

    const u = Base.user();

    if (!u) return;

    if (!$('fullname').value) {
        $('fullname').value = u.name || '';
    }

    if (!$('email').value) {
        $('email').value = u.email || '';
    }

}



prefillFromSession();

translatePage();


/* CONNECT TO base.js */

if (window.Base && typeof Base.addTranslations === 'function') {

    Base.addTranslations(translations);

}


document.addEventListener('base:lang', function(event) {

    currentLanguage = event.detail;

    translatePage();

    CAMPUS_PLACES.forEach(function(place) {
        place.dot.setTooltipContent(placeName(place));
    });

});


/* FIX MAP SIZE */

setTimeout(function() {

    campusMap.invalidateSize();

}, 300);

Base.addTranslations(translations);

currentLanguage = document.documentElement.lang || 'fr';

updateTypeLabels();


document.addEventListener('base:lang', e => {

    currentLanguage = e.detail;

    updateTypeLabels();

});

