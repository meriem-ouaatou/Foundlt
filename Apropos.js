const $ = id => document.getElementById(id);

const popups = [
'lang-menu',
'profile-panel',
'profile-menu',
'notif-popover'
];

function closeAll(except) {
popups.forEach(p => {
if (p !== except) $(p).classList.add('hidden');
});
}

function toggle(id) {
const el = $(id);
const open = el.classList.contains('hidden');

closeAll(id);
el.classList.toggle('hidden', !open);
}

// Navigation

document.querySelectorAll('[data-view]').forEach(a => {

a.addEventListener('click', e => {

e.preventDefault();

document.querySelectorAll('[data-view]').forEach(x => {
x.classList.toggle('active', x.dataset.view === a.dataset.view);
});

$('mobile-menu').classList.add('hidden');

});

});

// Logo

$('logo-home').onclick = e => {
e.preventDefault();
document.querySelector('.main-nav [data-view="home"]').click();
};

// Mobile menu

$('mobile-burger').onclick = () => {
$('mobile-menu').classList.toggle('hidden');
};

// Dark mode

$('theme-toggle').onclick = () => {
document.documentElement.classList.toggle('dark');
};

// Language

const T = {

fr: {
'nav-home':'Accueil',
'nav-lost':'Objets perdus',
'nav-found':'Objets trouvés',
'nav-contact':'Contact',
'nav-publish':'Déclarer',
login:'Se connecter',
signup:'Créer un compte',
'f-nav':'Navigation',
'f-res':'Ressources',
'f-home':'Accueil',
'f-lost':'Objets perdus',
'f-found':'Objets trouvés',
'f-declare':'Déclarer un objet',
'f-about':'À propos',
'f-contact':'Contact',
'f-how':'Comment ça marche',
'f-faq':'FAQ',
myads:'Mes annonces',
logout:'Déconnexion',
notifs:'Notifications',
markall:'Tout lire'
},

ar: {
'nav-home':'الرئيسية',
'nav-lost':'الأشياء المفقودة',
'nav-found':'الأشياء الموجودة',
'nav-contact':'اتصل بنا',
'nav-publish':'أعلن',
login:'تسجيل الدخول',
signup:'إنشاء حساب',
'f-nav':'التنقل',
'f-res':'الموارد',
'f-home':'الرئيسية',
'f-lost':'الأشياء المفقودة',
'f-found':'الأشياء الموجودة',
'f-declare':'التصريح بشيء',
'f-about':'حول',
'f-contact':'اتصل بنا',
'f-how':'كيف يعمل',
'f-faq':'الأسئلة الشائعة',
myads:'إعلاناتي',
logout:'تسجيل الخروج',
notifs:'الإشعارات',
markall:'قراءة الكل'
}

};

function setLanguage(l) {

document.documentElement.lang = l;

document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';

$('current-lang-text').textContent = l.toUpperCase();

document.querySelectorAll('[data-i18n]').forEach(el => {

if (T[l][el.dataset.i18n]) {
el.textContent = T[l][el.dataset.i18n];
}

});

renderNotifs();

closeAll();

}

$('lang-btn').onclick = () => toggle('lang-menu');

document.querySelectorAll('[data-lang]').forEach(b => {

b.onclick = () => setLanguage(b.dataset.lang);

});

// Profile

$('profile-trigger').onclick = () => toggle('profile-panel');

$('profile-trigger-in').onclick = () => toggle('profile-menu');

// Notifications

$('notif-trigger').onclick = () => toggle('notif-popover');

// Close popups

document.addEventListener('click', e => {

if (!e.target.closest('.lang-wrapper, .profile-wrapper, .notification-wrapper')) {
closeAll();
}

});

// Authentication (DEMO)

function setAuth(a) {

document.documentElement.dataset.auth = a;

renderNotifs();

closeAll();

}

$('demo-login').addEventListener('click', e => {

e.preventDefault();

setAuth('in');

});

$('logout-btn').onclick = () => setAuth('out');

$('goto-dashboard').onclick = () => {

alert('Aller à Mes annonces');

closeAll();

};

// Notifications

const notifs = [

{
text:'Quelqu’un a trouvé votre objet : clés',
read:false
},

{
text:'Votre annonce a été publiée',
read:true
}

];

function renderNotifs() {

const loggedIn = document.documentElement.dataset.auth === 'in';

$('mark-all-read').classList.toggle('hidden', !loggedIn);

if (!loggedIn) {

$('notif-list').innerHTML =
'<div class="notif-item">Connectez-vous pour voir vos notifications.</div>';

return;

}

$('notif-list').innerHTML = notifs.map(n => {

return `<div class="notif-item ${n.read ? '' : 'unread'}">${n.text}</div>`;

}).join('');

}

$('mark-all-read').onclick = () => {

notifs.forEach(n => n.read = true);

renderNotifs();

};

// Initialisation

renderNotifs();

setLanguage('fr');