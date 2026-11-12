// Complète Contact.js : traductions de la navbar/footer, profil, notifications et état connecté.
// À charger APRÈS Contact.js.
(function () {
  const $ = id => document.getElementById(id);

  // 1) Traductions manquantes (on ne touche pas à celles de Contact.js)
  const T = {
  fr: { 'nav-home': 'Accueil', 'nav-lost': 'Objets perdus', 'nav-found': 'Objets trouvés', 'nav-contact': 'Contact', 'nav-publish': 'Déclarer', login: 'Se connecter', signup: 'Créer un compte', 'f-nav': 'Navigation', 'f-home': 'Accueil', 'f-lost': 'Objets perdus', 'f-found': 'Objets trouvés', 'f-declare': 'Déclarer un objet', 'f-res': 'Ressources', 'f-about': 'À propos', 'f-contact': 'Contact', 'f-how': 'Comment ça marche', 'f-faq': 'FAQ', 'f-love': 'Vous aimez l’idée ?', 'f-spread': 'Faites passer le mot !', 'f-like': 'Aimez, abonnez-vous et partagez nos réseaux sociaux', 'f-find': 'Une trouvaille ?', 'f-findtxt': 'Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?', 'f-report': 'Signaler un objet', 'f-copy': '© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.', myads: 'Mes annonces', logout: 'Déconnexion', notifs: 'Notifications', markall: 'Tout lire' },
  ar: { 'nav-home': 'الرئيسية', 'nav-lost': 'الأشياء المفقودة', 'nav-found': 'الأشياء الموجودة', 'nav-contact': 'اتصل بنا', 'nav-publish': 'أعلن', login: 'تسجيل الدخول', signup: 'إنشاء حساب', 'f-nav': 'التنقل', 'f-home': 'الرئيسية', 'f-lost': 'الأشياء المفقودة', 'f-found': 'الأشياء الموجودة', 'f-declare': 'التصريح بشيء', 'f-res': 'الموارد', 'f-about': 'حول', 'f-contact': 'اتصل بنا', 'f-how': 'كيف يعمل', 'f-faq': 'الأسئلة الشائعة', 'f-love': 'أعجبتك الفكرة؟', 'f-spread': 'انشر الخبر!', 'f-like': 'أعجب بصفحاتنا واشترك وشارك على مواقع التواصل', 'f-find': 'وجدت شيئاً؟', 'f-findtxt': 'هل عثرت على شيء منسي في مدرج أو في المكتبة؟', 'f-report': 'التصريح بشيء', 'f-copy': '© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.', myads: 'إعلاناتي', logout: 'تسجيل الخروج', notifs: 'الإشعارات', markall: 'قراءة الكل' }
};
  ['fr', 'ar'].forEach(l => { for (const k in T[l]) if (!(k in translations[l])) translations[l][k] = T[l][k]; });

  // 2) Panneaux profil / notifications
  const popups = ['profile-panel', 'profile-menu', 'notif-popover'];
  const closeAll = except => {
    popups.forEach(p => p !== except && $(p).classList.add('hidden'));
    ['profile-trigger', 'profile-trigger-in'].forEach(t => $(t).classList.remove('open'));
  };
  function toggle(id, trigger) {
    const el = $(id), open = el.classList.contains('hidden');
    closeAll(id); el.classList.toggle('hidden', !open);
    if (trigger) $(trigger).classList.toggle('open', open);
  }
  $('profile-trigger').onclick = () => toggle('profile-panel', 'profile-trigger');
  $('profile-trigger-in').onclick = () => toggle('profile-menu', 'profile-trigger-in');
  $('notif-trigger').onclick = () => toggle('notif-popover');
  document.addEventListener('click', e => { if (!e.target.closest('.profile-wrapper, .notification-wrapper')) closeAll(); });

  // 3) État connecté : lu depuis localStorage (rempli par connexion.html)
  function setAuth(user) {
    document.documentElement.dataset.auth = user ? 'in' : 'out';
    closeAll();
    if (!user) return;
    document.querySelectorAll('[data-user-name]').forEach(e => e.textContent = user.name);
    document.querySelectorAll('[data-user-email]').forEach(e => e.textContent = user.email || '');
    document.querySelectorAll('.user-avatar').forEach(i => i.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + encodeURIComponent(user.name));
  }
  let user = null;
  try { user = JSON.parse(localStorage.getItem('foundit_user') || 'null'); } catch (e) {}
  setAuth(user);
  $('logout-btn').onclick = () => { localStorage.removeItem('foundit_user'); setAuth(null); };
  $('goto-dashboard').onclick = () => { alert('Mes annonces : page à venir'); closeAll(); };

  // 4) Notifications (exemple)
  const notifs = [{ text: 'Quelqu’un a trouvé votre objet : clés', read: false }, { text: 'Votre annonce a été publiée', read: true }];
  function renderNotifs() {
    $('notif-list').innerHTML = notifs.map(n => `<div class="notif-item ${n.read ? '' : 'unread'}">${n.text}</div>`).join('');
    const c = notifs.filter(n => !n.read).length;
    $('notif-badge').textContent = c; $('notif-badge').classList.toggle('hidden', c === 0);
  }
  $('mark-all-read').onclick = () => { notifs.forEach(n => n.read = true); renderNotifs(); };
  renderNotifs();
  // 5) Mode sombre (remplace le gestionnaire de Contact.js, mémorisé dans localStorage)
  const oldBtn = $('theme-toggle');
  const btn = oldBtn.cloneNode(true);
  oldBtn.replaceWith(btn);
  const applyTheme = dark => document.documentElement.classList.toggle('dark', dark);
  let saved = null;
  try { saved = localStorage.getItem('foundit_theme'); } catch (e) {}
  applyTheme(saved === 'dark');
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const dark = !document.documentElement.classList.contains('dark');
    applyTheme(dark);
    try { localStorage.setItem('foundit_theme', dark ? 'dark' : 'light'); } catch (e) {}
  });
})();