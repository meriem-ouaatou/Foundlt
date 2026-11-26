

const $ = id => document.getElementById(id);

let currentLanguage = document.documentElement.lang || 'fr';

let declarationType = 'lost';

const form = $('declaration-form');

let photoURL = null;


/* =====================================================
   2. TRANSLATIONS
===================================================== */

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

        'email-hint': 'Utilisez votre adresse universitaire se terminant par @uca.ac.ma ou @uca.ma.',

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

        'email-error': 'Veuillez utiliser une adresse universitaire valide (@uca.ma ou @uca.ac.ma).',

        'required-error': 'Ce champ est obligatoire.',

        'file-error': 'La photo doit être au format PNG ou JPG et ne pas dépasser 5 Mo.',

        'success-lost': 'Votre annonce est publiée dans « Objets perdus » et ajoutée à votre profil.',

        'success-found': 'Votre annonce est publiée dans « Objets trouvés » et ajoutée à votre profil.',

        'map-title': 'Localisation sur la carte',

        'map-hint': "Cliquez sur la carte pour choisir l'emplacement.",

        'map-empty': 'Aucun emplacement sélectionné.',

        'map-selected': 'Emplacement sélectionné',

        'map-error': 'Veuillez sélectionner un emplacement sur la carte.',

        'photo-save-error': "La photo n'a pas pu être enregistrée. L'annonce est publiée sans photo.",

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
        'f-findtxt': 'Vous avez trouvé un objet oublié dans un amphi ou la bibliothèque ?',
        'f-report': 'Signaler un objet',
        'f-copy': '© 2026 FoundIt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.'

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

        'email-hint': 'استعمل بريدك الجامعي الذي ينتهي بـ @uca.ac.ma أو @uca.ma.',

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

        'email-error': 'يرجى استعمال بريد جامعي صحيح ينتهي بـ @uca.ma أو @uca.ac.ma.',

        'required-error': 'هذا الحقل إجباري.',

        'file-error': 'يجب أن تكون الصورة PNG أو JPG وألا يتجاوز حجمها 5 ميغابايت.',

        'success-lost': 'تم نشر إعلانك في الأشياء المفقودة وإضافته إلى ملفك الشخصي.',

        'success-found': 'تم نشر إعلانك في الأشياء التي تم العثور عليها وإضافته إلى ملفك الشخصي.',

        'map-title': 'تحديد الموقع على الخريطة',

        'map-hint': 'اضغط على الخريطة لاختيار المكان.',

        'map-empty': 'لم يتم تحديد أي مكان بعد.',

        'map-selected': 'تم تحديد المكان',

        'map-error': 'يرجى تحديد المكان على الخريطة.',

        'photo-save-error': 'تعذر حفظ الصورة. تم نشر الإعلان بدون صورة.',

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
        'f-copy': '© 2026 FoundIt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.'

    }

};


/* =====================================================
   3. TRANSLATION SYSTEM
===================================================== */

function translatePage() {

    const t = translations[currentLanguage] || translations.fr;

    document.querySelectorAll('[data-i18n]').forEach(element => {

        const key = element.dataset.i18n;

        if (t[key]) {
            element.textContent = t[key];
        }

    });

    updateTypeLabels();

}


function updateTypeLabels() {

    const t = translations[currentLanguage] || translations.fr;

    $('date-label').textContent =
        t[declarationType === 'lost' ? 'lost-date' : 'found-date'];

    $('place-label').textContent =
        t[declarationType === 'lost' ? 'lost-place' : 'found-place'];

    $('place').placeholder = currentLanguage === 'ar'

        ? (declarationType === 'lost'
            ? 'مثال: كلية العلوم، المدرج...'
            : 'مثال: كلية العلوم، المكتبة...')

        : (declarationType === 'lost'
            ? 'Ex. : Faculté des Sciences, amphi...'
            : 'Ex. : Faculté des Sciences, bibliothèque...');

}


/* =====================================================
   4. LOST / FOUND CHOICE
===================================================== */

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


$('lost-choice').addEventListener('click', () => chooseType('lost'));

$('found-choice').addEventListener('click', () => chooseType('found'));


/* =====================================================
   5. CAMPUS MAP - LEAFLET
===================================================== */

const campusLatitude = 31.64931;

const campusLongitude = -8.01571;


const campusMap = L.map('campus-map', {

    zoomControl: true,

    scrollWheelZoom: true

}).setView(

    [campusLatitude, campusLongitude],

    16

);


/* OpenStreetMap */

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '&copy; OpenStreetMap contributors',

    maxZoom: 20

}).addTo(campusMap);


/* =====================================================
   6. CAMPUS DEPARTMENTS
===================================================== */

const CAMPUS_PLACES = [

    {

        fr: 'Département de Chimie',

        ar: 'قسم الكيمياء',

        lat: 31.647984,

        lng: -8.015350

    },

    {

        fr: 'Département d’Informatique',

        ar: 'قسم المعلوماتيات',

        lat: 31.650495,

        lng: -8.016123

    }

];


function placeName(place) {

    return currentLanguage === 'ar' ? place.ar : place.fr;

}


/* Selected marker */

let mapMarker = null;


/* Select location */

function setMapPoint(latitude, longitude, place = null) {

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


    /* Fill place automatically for known locations */

    if (place) {

        $('place').value = placeName(place);

        const field = $('place').closest('.field');

        field.classList.remove('invalid');

        const error = field.querySelector('.error-message');

        if (error) error.textContent = '';

    }

}


/* Add department markers */

CAMPUS_PLACES.forEach(place => {

    const marker = L.marker([place.lat, place.lng]).addTo(campusMap);

    marker.bindPopup(`<strong>${place.fr}</strong>`);

    marker.bindTooltip(placeName(place), {

        direction: 'top',

        offset: [0, -8]

    });

    marker.on('click', () => {

        setMapPoint(place.lat, place.lng, place);

    });

    place.marker = marker;

});


/* Click anywhere on the map */

campusMap.on('click', event => {

    setMapPoint(

        event.latlng.lat,

        event.latlng.lng

    );

});


/* Update map when language changes */

function updateMapLanguage() {

    CAMPUS_PLACES.forEach(place => {

        if (place.marker) {

            place.marker.setTooltipContent(placeName(place));

            place.marker.setPopupContent(`<strong>${placeName(place)}</strong>`);

        }

    });

}


/* Fix map display */

function refreshMap() {

    setTimeout(() => {

        campusMap.invalidateSize(true);

    }, 300);

}


window.addEventListener('load', refreshMap);

window.addEventListener('resize', refreshMap);


/* Observe map container size changes */

if (window.ResizeObserver) {

    const mapObserver = new ResizeObserver(() => {

        campusMap.invalidateSize();

    });

    mapObserver.observe($('campus-map'));

}


/* =====================================================
   7. FORM ERRORS
===================================================== */

function showError(input, message) {

    const field = input.closest('.field');

    if (!field) return;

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


form.querySelectorAll('input, select, textarea').forEach(input => {

    ['input', 'change'].forEach(eventName => {

        input.addEventListener(eventName, () => {

            const field = input.closest('.field');

            if (!field) return;

            field.classList.remove('invalid');

            const error = field.querySelector('.error-message');

            if (error) error.textContent = '';

        });

    });

});


/* =====================================================
   8. PHOTO PREVIEW
===================================================== */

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

});


/* =====================================================
   9. CATEGORIES
===================================================== */

const CAT_MAP = {

    electronique: ['tech', '📱', '#dfe7f5', '#8fa6d6'],

    documents: ['docs', '📄', '#e8dccb', '#c9a97b'],

    cles: ['keys', '🔑', '#e3f3ec', '#8fcdb0'],

    vetements: ['clothes', '👕', '#f1dfe8', '#d79ab8'],

    sac: ['bags', '🎒', '#cfd5dc', '#8e99a6'],

    autre: ['other', '📦', '#ece6d8', '#c4b58f']

};


/* =====================================================
   10. USER SESSION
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
   11. PUBLISH DECLARATION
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

            latitude,

            longitude,

            ds: description,

            r: 0,

            st: 'open',

            owner: email,

            by: name,

            phone: $('phone').value.trim(),

            created: id

        });

        localStorage.setItem('fl-items', JSON.stringify(items));

    } catch (error) {

        console.error('Erreur fl-items:', error);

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

        localStorage.setItem('fl-profil', JSON.stringify(profile));

    } catch (error) {

        console.error('Erreur profil:', error);

    }


    return id;

}


/* =====================================================
   12. FORM VALIDATION
===================================================== */

form.addEventListener('submit', async function(event) {

    event.preventDefault();

    clearErrors();

    $('success-message').classList.add('hidden');


    let valid = true;

    const t = translations[currentLanguage] || translations.fr;


    /* Required fields */

    const requiredFields = [

        'fullname',

        'email',

        'item-name',

        'category',

        'item-date',

        'place',

        'description'

    ];


    requiredFields.forEach(id => {

        const input = $(id);

        if (!input.value.trim()) {

            showError(input, t['required-error']);

            valid = false;

        }

    });


    /* University email */

    const email = $('email');

    const universityEmail = /^[a-zA-Z0-9._%+-]+@uca(\.ac)?\.ma$/i;

    if (

        email.value.trim() &&

        !universityEmail.test(email.value.trim())

    ) {

        showError(email, t['email-error']);

        valid = false;

    }


    /* Map validation */

    if (!$('latitude').value || !$('longitude').value) {

        $('map-coordinates').textContent = t['map-error'];

        valid = false;

    }


    /* Photo validation */

    const photo = $('photo').files[0];

    if (photo) {

        if (

            !['image/png', 'image/jpeg'].includes(photo.type) ||

            photo.size > 5 * 1024 * 1024

        ) {

            alert(t['file-error']);

            valid = false;

        }

    }


    /* Stop if invalid */

    if (!valid) {

        const firstError = document.querySelector(

            '.field.invalid input, .field.invalid select, .field.invalid textarea'

        );

        firstError?.focus();

        return;

    }


    /* Publish only once */

    const newId = publishDeclaration();


    /* Save photo */

    if (photo && window.Base && typeof Base.savePhoto === 'function') {

        try {

            const saved = await Base.savePhoto(newId, photo);

            if (!saved) {

                alert(t['photo-save-error']);

            }

        } catch (error) {

            console.error('Erreur photo:', error);

            alert(t['photo-save-error']);

        }

    }


    /* Success message */

    $('success-message').textContent =

        t[declarationType === 'lost' ? 'success-lost' : 'success-found'];

    $('success-message').classList.remove('hidden');


    /* Reset form */

    form.reset();

    $('declaration-type').value = declarationType;


    /* Reset photo */

    $('file-name').textContent = t['upload-hint'];

    $('photo-preview').style.display = 'none';

    $('photo-preview').removeAttribute('src');


    if (photoURL) {

        URL.revokeObjectURL(photoURL);

        photoURL = null;

    }


    /* Reset map selection */

    $('latitude').value = '';

    $('longitude').value = '';

    if (mapMarker) {

        campusMap.removeLayer(mapMarker);

        mapMarker = null;

    }

    $('map-coordinates').textContent = t['map-empty'];


    /* Keep user information */

    prefillFromSession();


    /* Refresh map */

    refreshMap();


    $('success-message').scrollIntoView({

        behavior: 'smooth',

        block: 'nearest'

    });

});


/* =====================================================
   13. INITIALIZATION
===================================================== */

chooseType('lost');

prefillFromSession();

translatePage();


/* Connect translations to base.js */

if (window.Base && typeof Base.addTranslations === 'function') {

    Base.addTranslations(translations);

}


/* Language change event */

document.addEventListener('base:lang', function(event) {

    currentLanguage = event.detail || 'fr';

    translatePage();

    updateMapLanguage();

    refreshMap();

});


/* Initial map refresh */

setTimeout(() => {

    campusMap.invalidateSize(true);

}, 500);
