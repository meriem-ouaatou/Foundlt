/* ===== Foundlt — base.js =====
   LA BASE COMMUNE : fond + navbar + footer + thème + langue + session.
   Dans chaque page il suffit d'écrire, à la fin du <body> :

       <script src="base.js"></script>

   (ne plus recopier la navbar/footer/CSS de base dans les pages ; garder son <main> et son JS)
   Options : <body data-protected> = page réservée aux connectés.
   API : Base.savePhoto(id, file) · Base.photo(id) · Base.removePhoto(id) · Base.respond(idAnnonce, message) · Base.login({name,email}) · Base.logout() · Base.user() · Base.addTranslations({fr:{},ar:{}})
*/
(function(){
var CSS = ":root {\n  --background: #F9F7F2; --foreground: #1D1D1D;\n  --primary-orange: #D95D26; --primary-found: #1D4E3E;\n  --muted-foreground: #5f6670;\n  --nav-bg: rgba(255,255,255,.55); --nav-border: rgba(255,255,255,.7); --btn-bg: rgba(255,255,255,.78); --btn-border: rgba(29,29,29,.1); --pop-bg: rgba(255,255,255,.88); --text-soft: rgba(29,29,29,.62); --line: rgba(29,29,29,.1);\n  --cream: #F9F7F2;\n}\nhtml.dark { --background: #0f1513; --foreground: #F9F7F2; --muted-foreground: #a3adb0; --nav-bg: rgba(26,38,34,.55); --nav-border: rgba(255,255,255,.12); --btn-bg: rgba(26,38,34,.85); --btn-border: rgba(255,255,255,.12); --pop-bg: rgba(26,38,34,.92); --text-soft: rgba(249,247,242,.7); --line: rgba(255,255,255,.12); }\n* { margin: 0; padding: 0; box-sizing: border-box; }\n.hidden { display: none !important; }\nbody { font-family: 'Plus Jakarta Sans', Tajawal, sans-serif; color: var(--foreground); background: var(--background); min-height: 100vh; display: flex; flex-direction: column; transition: background .3s, color .3s; }\nhtml[dir=\"rtl\"] body { font-family: Tajawal, 'Plus Jakarta Sans', sans-serif; }\n \n/* FOND */\n.bg { position: fixed; inset: 0; z-index: -1; overflow: hidden; background: var(--background); }\n.bg .blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: .5; }\n.bg .b1 { width: 520px; height: 520px; background: var(--primary-orange); top: -140px; left: -120px; }\n.bg .b2 { width: 600px; height: 600px; background: var(--primary-found); top: 30%; right: -200px; opacity: .4; }\n.bg .b3 { width: 460px; height: 460px; background: #f0c9a8; bottom: -160px; left: 25%; }\nhtml.dark .bg .blob { opacity: .3; }\n@media (prefers-reduced-motion: no-preference) {\n  .bg .b1 { animation: d1 22s ease-in-out infinite alternate; } .bg .b2 { animation: d2 28s ease-in-out infinite alternate; }\n}\n@keyframes d1 { to { transform: translate(160px,120px); } } @keyframes d2 { to { transform: translate(-140px,-100px); } }\n \n/* NAVBAR VERTE (verre) */\n.nav-shell { position: sticky; top: 14px; z-index: 100; padding: 0 16px; }\n.nav-glass {\n  position: relative; /* AJOUT : sert de repère pour centrer les liens */\n  max-width: 80rem; margin: 0 auto; height: 68px; padding: 0 20px;\n  display: flex; align-items: center; gap: 28px;\n  background: var(--nav-bg); backdrop-filter: blur(18px) saturate(160%); -webkit-backdrop-filter: blur(18px) saturate(160%);\n  border: 1px solid var(--nav-border); border-radius: 12px;\n  box-shadow: 0 18px 40px rgba(29,78,62,.14), inset 0 1px 0 rgba(255,255,255,.5);\n}\n \n/* LOGO (version claire sur fond vert) */\n.logo { display: inline-flex; align-items: baseline; font-family: 'Marcellus', Georgia, serif; font-size: 30px; line-height: 1; color: var(--primary-orange); text-decoration: none; cursor: pointer; flex-shrink: 0; }\n.logo .it { color: var(--primary-found); }\nhtml.dark .logo .it { color: #4fae8e; }\n.logo .handle { stroke: var(--primary-found); }\nhtml.dark .logo .handle { stroke: #4fae8e; }\n.logo .lens { width: .83em; height: .83em; flex-shrink: 0; margin: 0 -.04em 0 .01em; transform: translateY(.235em); overflow: visible; direction: ltr; }\n \n/* LIENS */\n.main-nav { display: flex; gap: 26px; }\n/* AJOUT : liens centrés au milieu de la barre */\n@media (min-width: 900px) {\n  .main-nav { position: absolute; left: 50%; transform: translateX(-50%); }\n}\n.nav-link { color: var(--text-soft); text-decoration: none; font-weight: 600; font-size: .92rem; padding: 6px 0; border-bottom: 2px solid transparent; transition: color .2s, border-color .2s; }\n.nav-link:hover { color: var(--primary-orange); }\n.nav-link.active { color: var(--primary-orange); border-bottom-color: var(--primary-orange); }\n \n/* ACTIONS */\n.header-actions { display: flex; align-items: center; gap: 10px; margin-inline-start: auto; }\n.icon-button, .mobile-burger, .lang-btn {\n  height: 42px; border-radius: 999px; display: flex; align-items: center; justify-content: center; gap: 6px;\n  background: var(--btn-bg); color: var(--foreground); border: 1px solid var(--btn-border); cursor: pointer; transition: border-color .2s, background .2s;\n}\n.icon-button, .mobile-burger { width: 42px; }\n.lang-btn { padding: 0 14px; font: 600 .85rem 'Plus Jakarta Sans', sans-serif; }\n.icon-button:hover, .lang-btn:hover, .mobile-burger:hover { border-color: var(--primary-orange); background: var(--btn-bg); }\n.icon-button.open { border-color: var(--primary-orange); box-shadow: 0 0 0 3px rgba(217,93,38,.3); }\n#theme-icon { color: #e0a100; }\n.desktop-only { display: none; } .mobile-burger { display: flex; }\n@media (min-width: 900px) { .desktop-only { display: flex; } .mobile-burger { display: none; } }\n \n.nav-shell .btn-declare { align-items: center; gap: 4px; padding: 0 20px; height: 42px; border-radius: 999px; background: var(--primary-orange); color: #fff; font-weight: 700; font-size: .88rem; text-decoration: none; box-shadow: 0 8px 20px rgba(217,93,38,.4); transition: transform .25s cubic-bezier(.34,1.56,.64,1), background .2s; }\n.nav-shell .btn-declare:hover { background: #c44f1e; transform: scale(1.05); }\n.lang-wrapper, .profile-wrapper { position: relative; }\n \n/* POPOVERS */\n.pop { position: absolute; top: 58px; inset-inline-end: 0; z-index: 101; background: var(--pop-bg); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px); border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 24px 50px rgba(29,78,62,.18); color: var(--foreground); }\n.lang-menu { width: 160px; padding: 6px; }\n.menu-item { width: 100%; background: transparent; border: none; color: var(--foreground); font: 600 .9rem inherit; font-family: inherit; text-align: start; padding: 11px 14px; border-radius: 10px; cursor: pointer; display: flex; gap: 8px; }\n.menu-item:hover { background: rgba(29,78,62,.1); }\n \n/* PANNEAU PROFIL (invité) */\n.profile-panel { width: 320px; max-width: 88vw; padding: 26px 20px 20px; text-align: center; }\n.profile-avatar { width: 72px; height: 72px; margin: 0 auto 14px; border-radius: 50%; background: rgba(217,93,38,.18); display: flex; align-items: center; justify-content: center; color: var(--primary-orange); }\n.profile-title { font-size: 1.15rem; font-weight: 700; }\n.profile-sub { font-size: .85rem; color: var(--text-soft); margin: 6px 0 22px; }\n.panel-btn { display: block; width: 100%; padding: 14px; border-radius: 12px; font-weight: 700; font-size: .95rem; text-decoration: none; transition: all .2s; font-family: inherit; }\n.panel-btn.primary { background: var(--primary-orange); color: #fff; border: 1px solid var(--primary-orange); margin-bottom: 10px; }\n.panel-btn.primary:hover { background: #c44f1e; }\n.panel-btn.outline { background: transparent; color: var(--foreground); border: 1px solid var(--line); }\n.panel-btn.outline:hover { border-color: var(--primary-orange); color: var(--primary-orange); }\n \n/* MENU MOBILE */\n.mobile-menu { max-width: 80rem; margin: 8px auto 0; padding: 8px 20px 16px; border-radius: 12px; background: var(--nav-bg); backdrop-filter: blur(18px); border: 1px solid var(--nav-border); }\n.mobile-menu a { display: block; padding: 12px 0; color: var(--foreground); text-decoration: none; font-weight: 600; }\n.mobile-menu a.active { color: var(--primary-orange); }\n.mobile-menu .btn-declare { display: inline-flex; margin-top: 8px; color: #fff; }\n \n/* ===== FOOTER ===== */\n.site-footer { background: #163B30; color: #F9F7F2; position: relative; margin-top: 90px; }\n.waves { position: absolute; left: 0; width: 100%; top: -89px; height: 90px; line-height: 0; pointer-events: none; }\n.waves svg { width: 100%; height: 100%; display: block; }\n.waves use { animation: wave-move 25s cubic-bezier(.55,.5,.45,.5) infinite; }\n.waves use:nth-child(1) { animation-delay: -2s; animation-duration: 8s; }\n.waves use:nth-child(2) { animation-delay: -3s; animation-duration: 12s; }\n.waves use:nth-child(3) { animation-delay: -4s; animation-duration: 16s; }\n.waves use:nth-child(4) { animation-delay: -5s; animation-duration: 22s; }\n@keyframes wave-move { 0% { transform: translate3d(-90px,0,0); } 100% { transform: translate3d(85px,0,0); } }\n@media (prefers-reduced-motion: reduce) { .waves use { animation: none; } }\n.footer-grid {\n  max-width: 80rem; margin: 0 auto; padding: 64px 24px 48px;\n  display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px;\n}\n.footer-col h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: 20px; color: #F9F7F2; }\n.footer-col ul { list-style: none; }\n.footer-col li + li { margin-top: 14px; }\n.footer-col a { color: rgba(249,247,242,.72); text-decoration: none; font-size: .95rem; transition: color .2s; }\n.footer-col a:hover { color: var(--primary-orange); }\n.footer-col p { color: rgba(249,247,242,.72); font-size: .95rem; line-height: 1.65; }\n.footer-col p + p { margin-top: 10px; }\n \n/* Love the idea */\n.socials { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; }\n.socials a {\n  width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center;\n  background: rgba(255,255,255,.06); border: 1px solid rgba(249,247,242,.2); color: rgba(249,247,242,.8); transition: all .2s;\n}\n.socials a:hover { background: var(--primary-orange); border-color: var(--primary-orange); color: #fff; transform: translateY(-2px); }\n \n/* Une trouvaille ? */\n.footer-btn {\n  display: inline-block; margin-top: 20px; padding: 13px 22px; border-radius: 12px;\n  background: var(--primary-orange); color: #fff !important; font-weight: 700; font-size: .95rem;\n  transition: background .2s, transform .25s cubic-bezier(.34,1.56,.64,1);\n}\n.footer-btn:hover { background: #c44f1e; transform: translateY(-2px); }\n \n/* Petite barre du bas */\n.footer-bottom { padding: 0 16px 20px; }\n.footer-bottom p { max-width: 80rem; margin: 0 auto; padding: 18px 24px; font-size: .85rem; color: rgba(249,247,242,.7); background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); border-radius: 12px; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }\n \n@media (max-width: 960px) { .footer-grid { grid-template-columns: repeat(2, 1fr); } }\n@media (max-width: 560px) { .footer-grid { grid-template-columns: 1fr; padding: 48px 20px 32px; } }\n \nmain { flex: 1; min-height: 80vh; }\n \n/* Le logo ne s'inverse jamais en arabe (RTL) */\n.logo { direction: ltr; unicode-bidi: isolate; }\n \n/* ===== LOGO DANS LE FOOTER ===== */\n.footer-brand { max-width: 80rem; margin: 0 auto; padding: 56px 24px 0; }\n.footer-brand .logo { font-size: 36px; }\nhtml .site-footer .logo .it { color: #F9F7F2; }\nhtml .site-footer .logo .handle { stroke: #F9F7F2; }\n.site-footer .footer-grid { padding-top: 36px; }\n \n/* ===== ÉTATS CONNECTÉ / INVITÉ ===== */\nhtml[data-auth=\"out\"] .auth-in { display: none !important; }\nhtml[data-auth=\"in\"] .auth-out { display: none !important; }\n.notification-wrapper { position: relative; }\n.font-bold { font-weight: 700; } .text-red { color: #ef4444 !important; }\n.notif-popover { width: 320px; max-width: 88vw; overflow: hidden; }\n.notif-header { padding: 16px; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; align-items: center; }\n#mark-all-read { background: none; border: none; color: var(--primary-orange); font: 700 .72rem 'Plus Jakarta Sans', sans-serif; cursor: pointer; }\n.notif-item { padding: 14px 16px; font-size: .87rem; border-bottom: 1px solid var(--line); }\n.notif-item:last-child { border-bottom: none; }\n.notif-item.unread { background: rgba(217,93,38,.1); }\n.profile-pill { display: flex; align-items: center; gap: 10px; height: 42px; padding: 0 12px 0 4px; border-radius: 999px; background: var(--btn-bg); color: var(--foreground); border: 1px solid var(--btn-border); cursor: pointer; font: 600 .9rem 'Plus Jakarta Sans', sans-serif; transition: border-color .2s; }\n.profile-pill:hover, .profile-pill.open { border-color: var(--primary-orange); }\n.avatar-circle { width: 32px; height: 32px; border-radius: 50%; overflow: hidden; background: #e8e4da; flex-shrink: 0; display: block; }\n.avatar-circle img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.profile-menu { width: 250px; padding: 8px; }\n.menu-header { display: flex; align-items: center; gap: 12px; padding: 12px; }\n.menu-email { font-size: .75rem; color: var(--text-soft); }\n.menu-divider { height: 1px; background: var(--line); margin: 4px 0; }\n@media (max-width: 899px) { .profile-pill .profile-name { display: none; } .profile-pill { padding: 0 10px 0 4px; } }\n\n/* ===== Navbar collée en haut, pleine largeur ===== */\n.nav-shell { top: 0 !important; padding: 0 !important; background: rgba(249,247,242,.88); -webkit-backdrop-filter: blur(18px) saturate(160%); backdrop-filter: blur(18px) saturate(160%); border-bottom: 1px solid rgba(29,29,29,.1); box-shadow: 0 2px 14px rgba(29,78,62,.06); }\nhtml.dark .nav-shell { background: rgba(15,21,19,.88); border-bottom-color: rgba(255,255,255,.12); }\n.nav-shell .nav-glass { border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: transparent !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }\n.nav-shell .mobile-menu { margin: 0 auto; border-radius: 0 0 12px 12px; border-left: 0; border-right: 0; }\n";
var BG_NAV = "<div class=\"bg\"><div class=\"blob b1\"></div><div class=\"blob b2\"></div><div class=\"blob b3\"></div></div>\n \n<div class=\"nav-shell\">\n  <header class=\"nav-glass\">\n \n    <a class=\"logo\" id=\"logo-home\" aria-label=\"Foundlt\">F<svg class=\"lens\" viewBox=\"0 0 48 48\" aria-hidden=\"true\">\n      <circle cx=\"20\" cy=\"20\" r=\"14.5\" fill=\"none\" stroke=\"#D95D26\" stroke-width=\"5\"/>\n      <path d=\"M12.5 17.5a8.5 8.5 0 0 1 6-5\" fill=\"none\" stroke=\"#D95D26\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".55\"/>\n      <line class=\"handle\" x1=\"31\" y1=\"31\" x2=\"43\" y2=\"43\" stroke-width=\"6.5\" stroke-linecap=\"round\"/>\n    </svg>und<span class=\"it\">lt</span></a>\n \n    <nav class=\"main-nav desktop-only\">\n      <a href=\"#\" class=\"nav-link active\" data-view=\"home\" data-i18n=\"nav-home\">Accueil</a>\n      <a href=\"#\" class=\"nav-link\" data-view=\"lost\" data-i18n=\"nav-lost\">Objets perdus</a>\n      <a href=\"#\" class=\"nav-link\" data-view=\"found\" data-i18n=\"nav-found\">Objets trouvés</a>\n    </nav>\n \n    <div class=\"header-actions\">\n      <button class=\"icon-button\" id=\"theme-toggle\" title=\"Thème\" aria-label=\"Thème\">\n        <svg id=\"theme-icon\" width=\"18\" height=\"18\" viewBox=\"0 0 20 20\" fill=\"currentColor\"><path d=\"M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z\"/></svg>\n      </button>\n \n      <div class=\"lang-wrapper\">\n        <button class=\"lang-btn\" id=\"lang-btn\" type=\"button\">\n          <span id=\"current-lang-text\">FR</span>\n          <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" opacity=\".7\"><path d=\"m6 9 6 6 6-6\"/></svg>\n        </button>\n        <div class=\"pop lang-menu hidden\" id=\"lang-menu\">\n          <button class=\"menu-item\" data-lang=\"fr\">Français</button>\n          <button class=\"menu-item\" data-lang=\"ar\">العربية</button>\n        </div>\n      </div>\n \n      <!-- CLOCHE : toujours visible (entre FR et profil), sans badge -->\n      <div class=\"notification-wrapper\">\n        <button class=\"icon-button\" id=\"notif-trigger\" aria-label=\"Notifications\">\n          <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.3\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/></svg>\n        </button>\n        <div class=\"pop notif-popover hidden\" id=\"notif-popover\">\n          <div class=\"notif-header\"><span class=\"font-bold\" data-i18n=\"notifs\">Notifications</span><button id=\"mark-all-read\" data-i18n=\"markall\">Tout lire</button></div>\n          <div id=\"notif-list\"></div>\n        </div>\n      </div>\n \n      <div class=\"profile-wrapper\">\n        <button class=\"icon-button auth-out\" id=\"profile-trigger\" title=\"Mon compte\" aria-label=\"Mon compte\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z\"/></svg>\n        </button>\n        <div class=\"pop profile-panel auth-out hidden\" id=\"profile-panel\">\n          <div class=\"profile-avatar\">\n            <svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4 21a8 8 0 0116 0H4z\"/></svg>\n          </div>\n          <p class=\"profile-title\" data-i18n=\"login\">Se connecter</p>\n          <p class=\"profile-sub\" data-i18n=\"signup\">Créer un compte</p>\n          <a href=\"connexion.html\" class=\"panel-btn primary\" data-i18n=\"login\">Se connecter</a>\n          <a href=\"connexion.html#register\" class=\"panel-btn outline\" data-i18n=\"signup\">Créer un compte</a>\n        </div>\n \n        <button class=\"profile-pill auth-in\" id=\"profile-trigger-in\" aria-label=\"Mon profil\" title=\"Mon profil\">\n          <span class=\"avatar-circle\"><img src=\"https://api.dicebear.com/7.x/avataaars/svg?seed=Lina\" alt=\"Lina\"></span>\n          <span class=\"profile-name\">Lina</span>\n        </button>\n        <div class=\"pop profile-menu auth-in hidden\" id=\"profile-menu\">\n          <div class=\"menu-header\">\n            <span class=\"avatar-circle\"><img src=\"https://api.dicebear.com/7.x/avataaars/svg?seed=Lina\" alt=\"Lina\"></span>\n            <div><p class=\"font-bold\">Lina</p><p class=\"menu-email\">lina@example.com</p></div>\n          </div>\n          <div class=\"menu-divider\"></div>\n          <button class=\"menu-item\" id=\"goto-dashboard\" data-i18n=\"myads\">Mes annonces</button>\n          <button class=\"menu-item text-red\" id=\"logout-btn\" data-i18n=\"logout\">Déconnexion</button>\n        </div>\n      </div>\n \n      <a href=\"#\" class=\"btn-declare desktop-only\"><span>+</span><span data-i18n=\"nav-publish\">Déclarer</span></a>\n \n      <button class=\"mobile-burger\" id=\"mobile-burger\" aria-label=\"Menu\">\n        <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/></svg>\n      </button>\n    </div>\n  </header>\n \n  <div class=\"mobile-menu hidden\" id=\"mobile-menu\">\n    <a href=\"#\" class=\"active\" data-view=\"home\" data-i18n=\"nav-home\">Accueil</a>\n    <a href=\"#\" data-view=\"lost\" data-i18n=\"nav-lost\">Objets perdus</a>\n    <a href=\"#\" data-view=\"found\" data-i18n=\"nav-found\">Objets trouvés</a>\n    <a href=\"#\" class=\"btn-declare\"><span>+</span><span data-i18n=\"nav-publish\">Déclarer</span></a>\n  </div>\n</div>";
var FOOTER = "<footer class=\"site-footer\">\n  <div class=\"waves\" aria-hidden=\"true\">\n    <svg viewBox=\"0 24 150 28\" preserveAspectRatio=\"none\">\n      <defs><path id=\"wave\" d=\"M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z\"/></defs>\n      <g>\n        <use href=\"#wave\" x=\"48\" y=\"0\" fill=\"rgba(29,78,62,.35)\"/>\n        <use href=\"#wave\" x=\"48\" y=\"3\" fill=\"rgba(29,78,62,.5)\"/>\n        <use href=\"#wave\" x=\"48\" y=\"5\" fill=\"rgba(22,59,48,.7)\"/>\n        <use href=\"#wave\" x=\"48\" y=\"7\" fill=\"#163B30\"/>\n      </g>\n    </svg>\n  </div>\n  <div class=\"footer-brand\">\n    <a class=\"logo\" href=\"acceuil.html\" aria-label=\"Foundlt\">F<svg class=\"lens\" viewBox=\"0 0 48 48\" aria-hidden=\"true\">\n      <circle cx=\"20\" cy=\"20\" r=\"14.5\" fill=\"none\" stroke=\"#D95D26\" stroke-width=\"5\"/>\n      <path d=\"M12.5 17.5a8.5 8.5 0 0 1 6-5\" fill=\"none\" stroke=\"#D95D26\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".55\"/>\n      <line class=\"handle\" x1=\"31\" y1=\"31\" x2=\"43\" y2=\"43\" stroke-width=\"6.5\" stroke-linecap=\"round\"/>\n    </svg>und<span class=\"it\">lt</span></a>\n  </div>\n \n  <div class=\"footer-grid\">\n \n    <div class=\"footer-col\">\n      <h3 data-i18n=\"f-nav\">Navigation</h3>\n      <ul>\n        <li><a href=\"acceuil.html\" data-i18n=\"f-home\">Accueil</a></li>\n        <li><a href=\"objetperdues.html\" data-i18n=\"f-lost\">Objets perdus</a></li>\n        <li><a href=\"objettrouves.html\" data-i18n=\"f-found\">Objets trouvés</a></li>\n        <li><a href=\"declarer.html\" data-i18n=\"f-declare\">Déclarer un objet</a></li>\n      </ul>\n    </div>\n \n    <div class=\"footer-col\">\n      <h3 data-i18n=\"f-res\">Ressources</h3>\n      <ul>\n        <li><a href=\"Apropos.html\" data-i18n=\"f-about\">À propos</a></li>\n        <li><a href=\"Contact.html\" data-i18n=\"f-contact\">Contact</a></li>\n        <li><a href=\"comment.html\" data-i18n=\"f-how\">Comment ça marche</a></li>\n        <li><a href=\"Apropos.html#faq\" data-i18n=\"f-faq\">FAQ</a></li>\n      </ul>\n    </div>\n \n    <div class=\"footer-col\">\n      <h3 data-i18n=\"f-love\">Love the idea?</h3>\n      <p data-i18n=\"f-spread\">Spread the word!</p>\n      <p data-i18n=\"f-like\">Like, subscribe and share our social media</p>\n      <div class=\"socials\">\n        <a href=\"#\" aria-label=\"Instagram\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.3\" cy=\"6.7\" r=\".6\" fill=\"currentColor\"/></svg></a>\n        <a href=\"#\" aria-label=\"LinkedIn\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z\"/><rect x=\"2\" y=\"9\" width=\"4\" height=\"12\"/><circle cx=\"4\" cy=\"4\" r=\"2\"/></svg></a>\n        <a href=\"#\" aria-label=\"YouTube\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49 49 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49 49 0 0 1-16.2 0A2 2 0 0 1 2.5 17\"/><path d=\"m10 15 5-3-5-3z\"/></svg></a>\n        <a href=\"#\" aria-label=\"Facebook\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\"/></svg></a>\n        <a href=\"#\" aria-label=\"GitHub\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4\"/><path d=\"M9 18c-4.51 2-5-2-7-2\"/></svg></a>\n      </div>\n    </div>\n \n    <div class=\"footer-col\">\n      <h3 data-i18n=\"f-find\">Une trouvaille ?</h3>\n      <p data-i18n=\"f-findtxt\">Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?</p>\n      <a href=\"declarer.html\" class=\"footer-btn\" data-i18n=\"f-report\">Signaler un objet</a>\n    </div>\n \n  </div>\n \n  <div class=\"footer-bottom\">\n    <p data-i18n=\"f-copy\">© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.</p>\n  </div>\n</footer>";
(function () {
  if (window.__baseLoaded) return;
  window.__baseLoaded = true;

  /* ============ RÉGLAGES (modifie ici = modifié dans toutes les pages) ============ */
  var PAGES   = { home: 'acceuil.html', lost: 'objetperdues.html', found: 'objettrouves.html', contact: 'Contact.html' };
  var DECLARE = 'declarer.html';   // bouton + Déclarer
  var DASH    = 'Profil.html';     // Mes annonces
  var LOGIN   = 'connexion.html';  // page de connexion
  var K = { dark: 'fl-dark', lang: 'fl-lang', session: 'fl-session' };
  /* Pages réservées aux membres (compte obligatoire) : consulter les objets perdus / trouvés + déclarer */
  var PROTECTED_PAGES = ['objetperdues.html', 'objettrouves.html', 'declarer.html'];
  function pageFile() { return location.pathname.split('/').pop() || ''; }
  function needsLogin() {
    return document.body.hasAttribute('data-protected') || PROTECTED_PAGES.indexOf(pageFile().toLowerCase()) !== -1;
  }
  function goLogin() { location.replace(LOGIN + '?next=' + encodeURIComponent(pageFile())); }

  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* Suppression automatique : toute annonce publiée il y a plus de 3 mois est effacée
     (liste publique « fl-items » + « Mes publications » du profil « fl-profil ») */
  var EXPIRE_MONTHS = 3;
  function purgeExpired() {
    var cut = new Date(); cut.setMonth(cut.getMonth() - EXPIRE_MONTHS); cut = cut.getTime();
    function fresh(x) {
      if (!x) return false;
      var t = x.created || new Date((x.date || x.d) + 'T00:00:00').getTime();
      return isNaN(t) || t >= cut;   // date inconnue : on garde
    }
    try {
      var items = JSON.parse(store.get('fl-items')) || [];
      var keep = items.filter(fresh);
      if (keep.length !== items.length) store.set('fl-items', JSON.stringify(keep));
    } catch (e) {}
    try {
      var AP = JSON.parse(store.get('fl-profils')) || {}, ch = false;
      Object.keys(AP).forEach(function (k) {
        if (AP[k] && Array.isArray(AP[k].pubs)) { var f = AP[k].pubs.filter(fresh); if (f.length !== AP[k].pubs.length) { AP[k].pubs = f; ch = true; } }
      });
      if (ch) store.set('fl-profils', JSON.stringify(AP));
    } catch (e) {}
    try {
      var P = JSON.parse(store.get('fl-profil'));
      if (P && Array.isArray(P.pubs)) {
        var kp = P.pubs.filter(fresh);
        if (kp.length !== P.pubs.length) { P.pubs = kp; store.set('fl-profil', JSON.stringify(P)); }
      }
    } catch (e) {}
  }

  /* Photos des annonces : stockées dans « fl-photos » { idAnnonce: dataURL }, compressées (JPEG, 800px max) */
  var PK = 'fl-photos';
  function readPhotos() { try { var o = JSON.parse(store.get(PK)); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch (e) { return {}; } }
  function writePhotos(o) { try { localStorage.setItem(PK, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = reject;
      fr.onload = function () {
        var img = new Image();
        img.onerror = reject;
        img.onload = function () {
          var max = 800, k = Math.min(1, max / Math.max(img.width, img.height));
          var cv = document.createElement('canvas');
          cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
          var ctx = cv.getContext('2d');
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          var q = 0.75, out = cv.toDataURL('image/jpeg', q);
          while (out.length > 300000 && q > 0.35) { q -= 0.1; out = cv.toDataURL('image/jpeg', q); }
          resolve(out);
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  /* supprime les photos dont l'annonce n'existe plus */
  function cleanPhotos() {
    var P = readPhotos(), ids = {}, ch = false, items = [];
    try { items = JSON.parse(store.get('fl-items')) || []; } catch (e) {}
    items.forEach(function (x) { if (x) ids[x.id] = 1; });
    Object.keys(P).forEach(function (k) { if (!ids[k]) { delete P[k]; ch = true; } });
    if (ch) writePhotos(P);
  }

  /* Un profil par utilisateur : « fl-profil » = profil de la personne connectée,
     « fl-profils » = tous les profils rangés par email (rien n'est écrasé quand on change de compte) */
  function swapProfile(email) {
    var all = {}, cur = null;
    try { all = JSON.parse(store.get('fl-profils')) || {}; } catch (e) {}
    try { cur = JSON.parse(store.get('fl-profil')); } catch (e) {}
    if (cur && cur.email) all[String(cur.email).toLowerCase()] = cur;      // range le profil actif
    var next = email ? all[String(email).toLowerCase()] : null;
    if (next) store.set('fl-profil', JSON.stringify(next)); else store.del('fl-profil');
    store.set('fl-profils', JSON.stringify(all));
  }
  function getUser() { try { return JSON.parse(store.get(K.session)) || null; } catch (e) { return null; } }

  /* ============ TRADUCTIONS (les pages peuvent en ajouter : Base.addTranslations) ============ */
  var T = {
    fr: { 'nav-home': 'Accueil', 'nav-lost': 'Objets perdus', 'nav-found': 'Objets trouvés', 'nav-contact': 'Contact', 'nav-publish': 'Déclarer', login: 'Se connecter', signup: 'Créer un compte', 'f-nav': 'Navigation', 'f-home': 'Accueil', 'f-lost': 'Objets perdus', 'f-found': 'Objets trouvés', 'f-declare': 'Déclarer un objet', 'f-res': 'Ressources', 'f-about': 'À propos', 'f-contact': 'Contact', 'f-how': 'Comment ça marche', 'f-faq': 'FAQ', 'f-love': 'Vous aimez l’idée ?', 'f-spread': 'Faites passer le mot !', 'f-like': 'Aimez, abonnez-vous et partagez nos réseaux sociaux', 'f-find': 'Une trouvaille ?', 'f-findtxt': 'Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?', 'f-report': 'Signaler un objet', 'f-copy': '© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.', myads: 'Mes annonces', logout: 'Déconnexion', notifs: 'Notifications', markall: 'Tout lire' },
    ar: { 'nav-home': 'الرئيسية', 'nav-lost': 'الأشياء المفقودة', 'nav-found': 'الأشياء الموجودة', 'nav-contact': 'اتصل بنا', 'nav-publish': 'أعلن', login: 'تسجيل الدخول', signup: 'إنشاء حساب', 'f-nav': 'التنقل', 'f-home': 'الرئيسية', 'f-lost': 'الأشياء المفقودة', 'f-found': 'الأشياء الموجودة', 'f-declare': 'التصريح بشيء', 'f-res': 'الموارد', 'f-about': 'حول', 'f-contact': 'اتصل بنا', 'f-how': 'كيف يعمل', 'f-faq': 'الأسئلة الشائعة', 'f-love': 'أعجبتك الفكرة؟', 'f-spread': 'انشر الخبر!', 'f-like': 'أعجب بصفحاتنا واشترك وشارك على مواقع التواصل', 'f-find': 'وجدت شيئاً؟', 'f-findtxt': 'هل عثرت على شيء منسي في مدرج أو في المكتبة؟', 'f-report': 'التصريح بشيء', 'f-copy': '© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.', myads: 'إعلاناتي', logout: 'تسجيل الخروج', notifs: 'الإشعارات', markall: 'قراءة الكل' }
  };
  /* ============ NOTIFICATIONS (stockées dans « fl-notifs », une liste par destinataire = email) ============ */
  var NK = 'fl-notifs';
  function allNotifs() { try { var a = JSON.parse(store.get(NK)); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function myEmail() { var u = getUser(); return u && u.email ? String(u.email).toLowerCase() : ''; }
  function myNotifs() { var me = myEmail(); return me ? allNotifs().filter(function (n) { return n.to === me; }).sort(function (a, b) { return b.at - a.at; }) : []; }
  function escH(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function notifText(n, lang) {
    var who = escH(n.by) + (n.email ? ' (' + escH(n.email) + ')' : ''), t = escH(n.title), m = n.msg ? escH(n.msg) : '';
    if (lang === 'ar') return who + (n.type === 'found' ? ' عثر على غرضك المفقود «' : ' يطالب بغرضك الموجود «') + t + '»' + (m ? ' : ' + m : '');
    return who + (n.type === 'found' ? ' a trouvé votre objet perdu « ' : ' réclame votre objet trouvé « ') + t + ' »' + (m ? ' : « ' + m + ' »' : '');
  }
  var popups = ['lang-menu', 'profile-panel', 'profile-menu', 'notif-popover'];

  /* ============ INJECTION ============ */
  function injectCSS() {
    var st = document.createElement('style');
    st.id = 'base-css';
    st.textContent = CSS + '\n/* renfort */\n/* profil : plus despace */\n.header-actions { gap: 14px; }\n.profile-pill { padding: 0 18px 0 4px !important; gap: 12px; }\n.profile-pill .profile-name { max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n@media (max-width: 899px) { .profile-pill { padding: 0 6px 0 4px !important; } }\nhtml, body { margin: 0 !important; padding: 0 !important; }\n.nav-shell { position: sticky !important; top: 0 !important; left: 0 !important; right: 0 !important; width: 100% !important; margin: 0 !important; padding: 0 !important; border-radius: 0 !important; z-index: 1000 !important; }\n.nav-shell .nav-glass { margin: 0 auto !important; border-radius: 0 !important; }\n#notif-trigger { position: relative; }\n.notif-dot { position: absolute; top: -4px; inset-inline-end: -4px; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 99px; background: #ef4444; color: #fff; font: 700 .68rem/18px sans-serif; text-align: center; }\n.lang-btn svg { display: none; }\n.mobile-menu a.btn-declare { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: auto; height: 44px; padding: 0 26px; margin-top: 10px; color: #fff; white-space: nowrap; }\n';
    document.head.appendChild(st);
    if (!document.querySelector('link[href*="fonts.googleapis.com"]')) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Marcellus&family=Plus+Jakarta+Sans:wght@500;600;700&family=Tajawal:wght@500;700&display=swap';
      document.head.appendChild(l);
    }
  }

  function closeAll(except) {
    popups.forEach(function (p) { if (p !== except && $(p)) $(p).classList.add('hidden'); });
    ['profile-trigger', 'profile-trigger-in'].forEach(function (t) { if ($(t)) $(t).classList.remove('open'); });
  }
  function toggle(id) {
    var el = $(id); if (!el) return;
    var open = el.classList.contains('hidden');
    closeAll(id); el.classList.toggle('hidden', !open);
    var trig = { 'profile-panel': 'profile-trigger', 'profile-menu': 'profile-trigger-in' }[id];
    if (trig && $(trig)) $(trig).classList.toggle('open', open);
  }

  function renderNotifs() {
    var lang = document.documentElement.lang === 'ar' ? 'ar' : 'fr';
    var loggedIn = document.documentElement.dataset.auth === 'in';
    var mine = loggedIn ? myNotifs() : [], unread = mine.filter(function (n) { return !n.read; }).length;
    var dot = $('notif-dot');
    if (dot) { dot.textContent = unread > 9 ? '9+' : unread; dot.classList.toggle('hidden', !unread); }
    if (!$('notif-list')) return;
    $('mark-all-read').classList.toggle('hidden', !loggedIn || !unread);
    if (!loggedIn) {
      $('notif-list').innerHTML = '<div class="notif-item">' + (lang === 'ar' ? 'سجّل الدخول لعرض إشعاراتك.' : 'Connectez-vous pour voir vos notifications.') + '</div>';
      return;
    }
    if (!mine.length) {
      $('notif-list').innerHTML = '<div class="notif-item">' + (lang === 'ar' ? 'لا توجد إشعارات.' : 'Aucune notification.') + '</div>';
      return;
    }
    $('notif-list').innerHTML = mine.slice(0, 30).map(function (n) {
      return '<div class="notif-item ' + (n.read ? '' : 'unread') + '">' + notifText(n, lang) + '</div>';
    }).join('');
  }

  function setLanguage(l) {
    if (!T[l]) l = 'fr';
    var root = document.documentElement;
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    if ($('current-lang-text')) $('current-lang-text').textContent = l.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = T[l][el.dataset.i18n];
      if (v !== undefined) el.textContent = v;          // clés inconnues : on ne touche pas
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var p = T[l][el.dataset.i18nPh];
      if (p !== undefined) el.placeholder = p;
    });
    store.set(K.lang, l);
    renderNotifs(); closeAll();
    document.dispatchEvent(new CustomEvent('base:lang', { detail: l }));
  }

  function syncProfile() {
    var user = getUser(); if (!user) return;
    var P = null; try { P = JSON.parse(store.get('fl-profil')); } catch (e) {}
    var name = (P && P.name) || user.name || '';
    document.querySelectorAll('.profile-name').forEach(function (e) { e.textContent = name.split(' ')[0]; });
    if (P && P.av) {
      document.querySelectorAll('.profile-pill .avatar-circle').forEach(function (c) {
        c.innerHTML = '<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:19px;background:#e8e4da">' + P.av + '</span>';
      });
    }
  }

  function setAuth(user) {
    document.documentElement.dataset.auth = user ? 'in' : 'out';
    if (user) {
      var seed = encodeURIComponent(user.name || 'user');
      document.querySelectorAll('.profile-pill img, .profile-menu img').forEach(function (i) {
        i.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + seed; i.alt = user.name || '';
      });
      document.querySelectorAll('.profile-name').forEach(function (e) { e.textContent = (user.name || '').split(' ')[0]; });
      var b = document.querySelector('.profile-menu .font-bold'); if (b) b.textContent = user.name || '';
      var m = document.querySelector('.profile-menu .menu-email'); if (m) m.textContent = user.email || '';
    }
    syncProfile();
    renderNotifs(); closeAll();
    document.dispatchEvent(new CustomEvent('base:auth', { detail: user }));
  }

  function init() {
    purgeExpired();
    cleanPhotos();
    injectCSS();
    document.body.insertAdjacentHTML('afterbegin', BG_NAV);
    document.body.insertAdjacentHTML('beforeend', FOOTER);
    var nt = $('notif-trigger');
    if (nt && !$('notif-dot')) { var dot = document.createElement('span'); dot.id = 'notif-dot'; dot.className = 'notif-dot hidden'; nt.appendChild(dot); }
    window.addEventListener('storage', function (e) { if (e.key === NK || e.key === K.session) renderNotifs(); });

    /* liens de navigation + page active */
    var current = (location.pathname.split('/').pop() || PAGES.home).toLowerCase();
    document.querySelectorAll('[data-view]').forEach(function (a) {
      var href = PAGES[a.dataset.view];
      a.setAttribute('href', href);
      a.classList.toggle('active', href.toLowerCase() === current);
    });
    document.querySelectorAll('.btn-declare').forEach(function (a) { a.setAttribute('href', DECLARE); });
    $('logo-home').setAttribute('href', PAGES.home);

    /* menu mobile, thème */
    $('mobile-burger').onclick = function () { $('mobile-menu').classList.toggle('hidden'); };
    document.documentElement.classList.toggle('dark', !!store.get(K.dark));
    $('theme-toggle').onclick = function () {
      var dark = document.documentElement.classList.toggle('dark');
      store.set(K.dark, dark ? '1' : '');
    };

    /* langue, panneaux */
    $('lang-btn').onclick = function () { setLanguage(document.documentElement.lang === 'ar' ? 'fr' : 'ar'); };
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.onclick = function () { setLanguage(b.dataset.lang); }; });
    $('profile-trigger').onclick = function () { toggle('profile-panel'); };
    $('profile-trigger-in').onclick = function () { location.href = DASH; };   // va sur le profil
    $('notif-trigger').onclick = function () { toggle('notif-popover'); };
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.lang-wrapper, .profile-wrapper, .notification-wrapper')) closeAll();
    });
    $('mark-all-read').onclick = function () { var me = myEmail(); var a = allNotifs(); a.forEach(function (n) { if (n.to === me) n.read = true; }); store.set(NK, JSON.stringify(a)); renderNotifs(); };

    /* invité : un clic sur un lien protégé mène à la connexion, puis retour à la page voulue */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || getUser()) return;
      var f = (a.getAttribute('href') || '').split('#')[0].split('?')[0].split('/').pop();
      if (PROTECTED_PAGES.indexOf(f.toLowerCase()) !== -1) {
        e.preventDefault();
        location.href = LOGIN + '?next=' + encodeURIComponent(f);
      }
    });

    /* session */
    var user = getUser();
    if (needsLogin() && !user) { goLogin(); return; }
    $('goto-dashboard').onclick = function () { location.href = DASH; };
    $('logout-btn').onclick = function () { Base.logout(); };
    setAuth(user);
    setLanguage(store.get(K.lang) || 'fr');
  }

  /* ============ API pour les pages ============ */
  var Base = window.Base = {
    user: getUser,
    login: function (user) { swapProfile(user.email); store.set(K.session, JSON.stringify({ name: user.name, email: user.email })); setAuth(getUser()); },
    logout: function () {
      swapProfile(null); store.del(K.session); setAuth(null);
      if (needsLogin()) location.replace(LOGIN);
    },
    respond: function (itemId, msg) {   /* quelqu'un répond à une annonce : le propriétaire est notifié (cloche) */
      var u = getUser(); if (!u) return false;
      var items = []; try { items = JSON.parse(store.get('fl-items')) || []; } catch (e) {}
      var it = items.filter(function (x) { return x.id == itemId; })[0];
      if (!it || !it.owner) return false;                                   /* annonce de démonstration : personne à prévenir */
      if (String(it.owner).toLowerCase() === String(u.email).toLowerCase()) return false;
      var a = allNotifs();
      a.push({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), to: String(it.owner).toLowerCase(), type: it.type === 'lost' ? 'found' : 'claim',
               by: u.name || u.email, email: u.email, title: it.t, msg: String(msg || '').slice(0, 200), itemId: it.id, at: Date.now(), read: false });
      store.set(NK, JSON.stringify(a)); renderNotifs(); return true;
    },
    items: function (type) {   /* annonces publiées (fl-items) d'un type : 'lost' | 'found', prêtes pour les pages de listes */
      var list = []; try { list = JSON.parse(store.get('fl-items')) || []; } catch (e) {}
      if (!Array.isArray(list)) list = [];
      var today = new Date(); today.setHours(0, 0, 0, 0), PH = readPhotos();
      return list.filter(function (x) { return x && x.type === type && x.st !== 'returned'; }).map(function (x) {
        var d = Math.round((today - new Date(x.date + 'T00:00:00')) / 864e5);
        return { id: x.id, c: x.c, t: x.t, l: x.l, d: (isNaN(d) || d < 0) ? 0 : d, r: Number(x.r) || 0, ds: x.ds || '', ph: PH[x.id] || '', created: x.created || 0 };
      });
    },
    savePhoto: function (id, file) {   /* Promise<boolean> : compresse la photo et la range dans « fl-photos » */
      return compressImage(file).then(function (url) { var P = readPhotos(); P[id] = url; return writePhotos(P); }, function () { return false; });
    },
    photo: function (id) { return readPhotos()[id] || ''; },
    removePhoto: function (id) { var P = readPhotos(); if (id in P) { delete P[id]; writePhotos(P); } },
    setLanguage: setLanguage,
    syncProfile: syncProfile,
    addTranslations: function (extra) {
      ['fr', 'ar'].forEach(function (l) { if (extra[l]) for (var k in extra[l]) T[l][k] = extra[l][k]; });
      setLanguage(document.documentElement.lang || 'fr');
    }
  };

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();

})();