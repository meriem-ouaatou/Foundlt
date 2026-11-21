/* ===== Foundlt — Profil.js (JavaScript pur, données dans localStorage) ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LOGO = 'F<svg class="lens" viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="20" r="14.5" fill="none" stroke="#D95D26" stroke-width="5"/><line class="handle" x1="31" y1="31" x2="43" y2="43" stroke-width="6.5" stroke-linecap="round"/></svg>und<span class="it">lt</span>';
 
/* ---------- Avatars prédéfinis (aucun upload de photo) ---------- */
const AV = {
  people: ['🧑‍🎓', '👩‍🎓', '👨‍💻', '👩‍💻', '🧑‍🔬', '👩‍🔬', '👨‍🏫', '👩‍🏫', '🧑‍🎨', '🧕', '👳', '🧑‍🚀'],
  animals: ['🐱', '🐶', '🦊', '🐼', '🦁', '🐯', '🐸', '🐵', '🦉', '🐧', '🐰', '🐨'],
  robots: ['🤖', '👾', '🛸', '🦾', '🧠', '⚙️', '🔌', '💾', '🖥️', '📡', '🛰️', '🔋'],
  emojis: ['🔬', '😎', '🤓', '🥳', '😺', '🌟', '🔥', '🍀', '🎧', '📚', '☕', '🌈']
};
const DEFAULT_AV = '🔬';
 
/* ---------- Traductions FR / AR ---------- */
const T = {
  fr: {
    home: 'Accueil', lost: 'Objets perdus', found: 'Objets trouvés', contact: 'Contact', declare: 'Déclarer', myads: 'Mes annonces', logout: 'Déconnexion',
    newad: 'Nouvelle annonce', share: 'Partager', 's-lost': 'Perdus signalés', 's-found': 'Trouvés signalés', 's-ret': 'Rendus', 's-xp': 'XP total',
    next: 'Prochain rang', act: 'XP / action', 't-pubs': 'Mes publications', 't-badges': 'Badges', 't-set': 'Paramètres', 't-pw': 'Mot de passe',
    'pubs-sub': 'Gère tes objets perdus et trouvés.', 'f-all': 'Tous', 'f-lost': 'Perdu', 'f-found': 'Trouvé', 'f-ret': 'Rendu',
    'st-lost': 'PERDU', 'st-found': 'TROUVÉ', 'st-returned': 'RENDU', edit: 'Modifier', resolve: 'Marquer résolu', del: 'Supprimer', details: 'Détails', empty: 'Aucune publication ici.',
    'b-title': 'Badges & exploits', 'b-sub': 'Ta serviabilité récompensée.', 'b-all': 'Voir tous les badges', locked: 'Verrouillé', earned: 'Obtenus', 'f-lockd': 'Verrouillés',
    'set-title': 'Paramètres du compte', 'set-sub': 'Mets à jour tes infos.', name: 'Nom complet', phone: 'Téléphone', fac: 'Filière / Faculté', save: 'Enregistrer',
    'pw-title': 'Changer le mot de passe', 'pw-sub': 'Mot de passe actuel requis.', 'pw-cur': 'Mot de passe actuel', 'pw-new': 'Nouveau mot de passe', 'pw-conf': 'Confirmer', 'pw-btn': 'Mettre à jour',
    'av-title': 'Choisis ton avatar', 'av-def': 'Avatar par défaut', 'c-people': 'Personnes', 'c-animals': 'Animaux', 'c-robots': 'Robots', 'c-emojis': 'Émojis',
    cancel: 'Annuler', 'del-q': 'Supprimer cette publication ? Cette action est définitive.', 'ed-title': 'Modifier la publication', title: 'Titre', loc: 'Lieu', date: 'Date', close: 'Fermer',
    'e-req': 'Ce champ est obligatoire.', 'e-title': 'Le titre doit contenir au moins 3 caractères.', 'e-mail': 'Email invalide.', 'e-phone': 'Numéro invalide (ex. +212 661-000000).',
    'e-cur': 'Mot de passe actuel incorrect.', 'e-len': 'Minimum 8 caractères.', 'e-match': 'Les mots de passe ne correspondent pas.',
    'ok-save': 'Modifications enregistrées', 'ok-pw': 'Mot de passe mis à jour', 'ok-res': 'Publication marquée comme rendue (+120 XP)', 'ok-del': 'Publication supprimée', 'ok-copy': 'Lien copié', 'ok-edit': 'Publication modifiée', 'ok-out': 'Déconnexion (démo)',
    'm-since': 'Membre depuis Sept 2024', level: 'Niv.',
    'f-nav': 'Navigation', 'f-decl': 'Déclarer un objet', 'f-res': 'Ressources', 'f-about': 'À propos', 'f-how': 'Comment ça marche', 'f-love': 'Vous aimez l’idée ?', 'f-spread': 'Faites passer le mot !', 'f-find': 'Une trouvaille ?',
    'f-txt': 'Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?', 'f-report': 'Signaler un objet', 'f-copy': '© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.'
  },
  ar: {
    home: 'الرئيسية', lost: 'الأشياء المفقودة', found: 'الأشياء الموجودة', contact: 'اتصل بنا', declare: 'أعلن', myads: 'إعلاناتي', logout: 'تسجيل الخروج',
    newad: 'إعلان جديد', share: 'مشاركة', 's-lost': 'مفقودات مُعلَنة', 's-found': 'موجودات مُعلَنة', 's-ret': 'أشياء مُسلَّمة', 's-xp': 'مجموع النقاط',
    next: 'الرتبة القادمة', act: 'نقطة / عملية', 't-pubs': 'منشوراتي', 't-badges': 'الأوسمة', 't-set': 'الإعدادات', 't-pw': 'كلمة المرور',
    'pubs-sub': 'أدر أغراضك المفقودة والموجودة.', 'f-all': 'الكل', 'f-lost': 'مفقود', 'f-found': 'موجود', 'f-ret': 'مُسلَّم',
    'st-lost': 'مفقود', 'st-found': 'موجود', 'st-returned': 'مُسلَّم', edit: 'تعديل', resolve: 'تحديد كمحلول', del: 'حذف', details: 'التفاصيل', empty: 'لا توجد منشورات هنا.',
    'b-title': 'الأوسمة والإنجازات', 'b-sub': 'مساعدتك للآخرين تُكافَأ.', 'b-all': 'عرض كل الأوسمة', locked: 'مقفل', earned: 'المحصَّلة', 'f-lockd': 'المقفلة',
    'set-title': 'إعدادات الحساب', 'set-sub': 'حدّث معلوماتك.', name: 'الاسم الكامل', phone: 'الهاتف', fac: 'الشعبة / الكلية', save: 'حفظ',
    'pw-title': 'تغيير كلمة المرور', 'pw-sub': 'كلمة المرور الحالية مطلوبة.', 'pw-cur': 'كلمة المرور الحالية', 'pw-new': 'كلمة المرور الجديدة', 'pw-conf': 'تأكيد', 'pw-btn': 'تحديث',
    'av-title': 'اختر صورتك الرمزية', 'av-def': 'الصورة الافتراضية', 'c-people': 'أشخاص', 'c-animals': 'حيوانات', 'c-robots': 'روبوتات', 'c-emojis': 'رموز تعبيرية',
    cancel: 'إلغاء', 'del-q': 'حذف هذا المنشور؟ لا يمكن التراجع عن هذا الإجراء.', 'ed-title': 'تعديل المنشور', title: 'العنوان', loc: 'المكان', date: 'التاريخ', close: 'إغلاق',
    'e-req': 'هذا الحقل إجباري.', 'e-title': 'يجب أن يحتوي العنوان على 3 أحرف على الأقل.', 'e-mail': 'بريد إلكتروني غير صالح.', 'e-phone': 'رقم غير صالح (مثال: 000000-661 212+).',
    'e-cur': 'كلمة المرور الحالية غير صحيحة.', 'e-len': '8 أحرف على الأقل.', 'e-match': 'كلمتا المرور غير متطابقتين.',
    'ok-save': 'تم حفظ التعديلات', 'ok-pw': 'تم تحديث كلمة المرور', 'ok-res': 'تم تحديد المنشور كمُسلَّم (+120 نقطة)', 'ok-del': 'تم حذف المنشور', 'ok-copy': 'تم نسخ الرابط', 'ok-edit': 'تم تعديل المنشور', 'ok-out': 'تسجيل الخروج (تجريبي)',
    'm-since': 'عضو منذ شتنبر 2024', level: 'المستوى',
    'f-nav': 'التنقل', 'f-decl': 'التصريح بشيء', 'f-res': 'الموارد', 'f-about': 'حول', 'f-how': 'كيف يعمل', 'f-love': 'أعجبتك الفكرة؟', 'f-spread': 'انشر الخبر!', 'f-find': 'وجدت شيئاً؟',
    'f-txt': 'هل عثرت على شيء منسي في مدرج أو في المكتبة؟', 'f-report': 'التصريح بشيء', 'f-copy': '© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.'
  }
};
const RANKS = [[0, 'Débutante', 'مبتدئة'], [400, 'Curieuse', 'فضولية'], [1000, 'Exploratrice', 'مستكشفة'], [1500, 'Chercheuse', 'باحثة'], [2500, 'Détective', 'محققة']];
/* [emoji, nom FR, nom AR, condition FR, condition AR, obtenu ?] */
const BADGES = [
  ['🌱', 'Premier pas', 'الخطوة الأولى', '1ère annonce', 'أول إعلان', 1], ['🤝', 'Bon voisin', 'الجار الطيب', '5 retours', '5 تسليمات', 1], ['🔎', 'Détective', 'المحقق', '10 trouvés', '10 موجودات', 1],
  ['⚡', 'Flash', 'البرق', '<24h', 'أقل من 24 ساعة', 1], ['🔬', 'Scientifique', 'العالم', '', '', 0], ['🦸', 'Héros FSSM', 'بطل الكلية', '', '', 0],
  ['👁️', 'Veilleur', 'المراقب', '', '', 0], ['🏆', 'Légende', 'الأسطورة', '', '', 0], ['💚', 'Grand coeur', 'القلب الكبير', '', '', 0]
];
 
/* ---------- État (localStorage) ---------- */
const fresh = () => ({
  av: DEFAULT_AV, xp: 1360, name: 'Yasmine El Fassi', email: 'y.elfassi@uca.ac.ma', phone: '+212 661-000000', fac: 'Informatique S5 — FSSM',
  pw: 'demo1234', /* mot de passe de démonstration (à remplacer par ton vrai système de connexion) */
  pubs: [
    { id: 1, t: 'Sac à dos noir — Amphi A', l: 'Amphi A • FSSM', d: '2026-11-12', st: 'returned', e: '🎒', c1: '#cfd5dc', c2: '#8e99a6' },
    { id: 2, t: 'Calculatrice Casio fx-991', l: 'Bibliothèque • Étage 2', d: '2026-11-15', st: 'found', e: '🧮', c1: '#e8dccb', c2: '#c9a97b' },
    { id: 3, t: 'MacBook + chargeur', l: 'Salle TP Chimie', d: '2026-11-17', st: 'found', e: '💻', c1: '#6a3fd0', c2: '#e07a5f' }
  ]
});
let S; try { S = JSON.parse(localStorage.getItem('fl-profil')) || fresh(); } catch { S = fresh(); }
const save = () => { try { localStorage.setItem('fl-profil', JSON.stringify(S)); } catch { } };
let L = localStorage.getItem('fl-lang') || 'fr', filter = 'all';
const t = k => (T[L] && T[L][k]) || T.fr[k] || k;
const fmt = d => new Date(d).toLocaleDateString(L === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
const toast = m => { const el = document.createElement('div'); el.className = 'toast'; el.textContent = m; document.body.append(el); setTimeout(() => el.remove(), 2200); };
 
/* ---------- Fenêtres modales ---------- */
const ov = $('#ov'), mod = $('#mod');
const openM = h => { mod.innerHTML = h; ov.classList.remove('hidden'); };
const closeM = () => ov.classList.add('hidden');
ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) closeM(); });
 
/* ---------- Affichage ---------- */
function rankInfo() {
  let i = 0; RANKS.forEach((r, k) => { if (S.xp >= r[0]) i = k; });
  return { cur: RANKS[i], nxt: RANKS[i + 1] };
}
function renderHead() {
  const { cur, nxt } = rankInfo(), ci = L === 'ar' ? 2 : 1, lvl = Math.floor(S.xp / 200) + 1;
  $('#big-av').firstChild.nodeType === 3 ? ($('#big-av').firstChild.textContent = S.av) : $('#big-av').prepend(S.av);
  ['#nav-av', '#menu-av'].forEach(s => $(s).textContent = S.av);
  $('#nav-name').textContent = S.name.split(' ')[0]; $('#menu-name').textContent = S.name.split(' ')[0]; $('#menu-mail').textContent = S.email;
  $('#h-name').textContent = S.name;
  $('#h-meta').textContent = `${S.email} • ${S.fac} • ${t('m-since')}`;
  $('#rank').textContent = `🎖 ${cur[ci]} • ${t('level')} ${lvl}`;
  $('#n-lost').textContent = S.pubs.filter(p => p.st === 'lost').length;
  $('#n-found').textContent = S.pubs.filter(p => p.st === 'found').length;
  $('#n-ret').textContent = 18 + S.pubs.filter(p => p.st === 'returned').length;
  $('#n-xp').textContent = S.xp;
  $('#cnt').textContent = S.pubs.length;
  if (nxt) {
    $('#next').textContent = `✨ ${t('next')} : ${nxt[ci]} (+120 ${t('act')})`;
    $('#xp-txt').textContent = `${S.xp} / ${nxt[0]} XP`;
    $('#bar').style.width = Math.min(100, S.xp / nxt[0] * 100) + '%';
  } else { $('#next').textContent = '🏆 ' + cur[ci]; $('#xp-txt').textContent = S.xp + ' XP'; $('#bar').style.width = '100%'; }
}
function pubCard(p) {
  return `<article class="pub" data-id="${p.id}"><div class="ph" style="background:linear-gradient(135deg,${p.c1},${p.c2})">${p.e}<b class="bd ${p.st}">${t('st-' + p.st)}</b></div>
  <h3>${esc(p.t)}</h3><p class="loc">📍 ${esc(p.l)}</p><div class="row"><span>${fmt(p.d)}</span><a href="#">${t('details')} →</a></div>
  <div class="acts"><button data-a="edit">✎ ${t('edit')}</button><button data-a="res" ${p.st === 'returned' ? 'disabled' : ''}>✔ ${t('resolve')}</button><button class="red" data-a="del">🗑 ${t('del')}</button></div></article>`;
}
function renderPubs() {
  const list = S.pubs.filter(p => filter === 'all' || p.st === filter);
  $('#pubs').innerHTML = list.length ? list.map(pubCard).join('') : `<p class="empty">${t('empty')}</p>`;
}
const badgeHTML = b => { const i = L === 'ar' ? 2 : 1; return `<div class="badge ${b[5] ? '' : 'lock'}"><div class="ic">${b[5] ? b[0] : '🔒'}</div><b>${b[i]}</b><small>${b[5] ? b[i + 2] : t('locked')}</small></div>`; };
function renderBadges() {
  $('#badges').innerHTML = BADGES.map(badgeHTML).join('');
  $('#b-count').textContent = `🏆 ${BADGES.filter(b => b[5]).length} / ${BADGES.length}`;
}
function renderAll() { renderHead(); renderPubs(); renderBadges(); $('#i-name').value = S.name; $('#i-mail').value = S.email; $('#i-phone').value = S.phone; $('#i-fac').value = S.fac; }
 
/* ---------- Langue & thème ---------- */
function setLang(l) {
  L = l; localStorage.setItem('fl-lang', l);
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $('#lang').textContent = l === 'ar' ? 'AR' : 'FR';
  $$('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  renderAll();
}
$('#lang').onclick = () => setLang(L === 'fr' ? 'ar' : 'fr');
function setTheme(d) { document.documentElement.classList.toggle('dark', d); $('#theme').textContent = d ? '☀️' : '🌙'; localStorage.setItem('fl-dark', d ? '1' : ''); }
$('#theme').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));
 
/* ---------- Menu profil ---------- */
const menu = $('#menu'), pill = $('#pill');
pill.onclick = e => { e.stopPropagation(); menu.classList.toggle('hidden'); pill.classList.toggle('open'); };
const closeMenu = () => { menu.classList.add('hidden'); pill.classList.remove('open'); };
document.addEventListener('click', e => { if (!e.target.closest('.pw')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeM(); } });
$('#logout').onclick = () => { closeMenu(); toast(t('ok-out')); };
$('#to-pubs').onclick = () => { closeMenu(); showTab('pubs'); };
$('#share').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast(t('ok-copy')); } catch { toast(location.href); } };
 
/* ---------- Onglets & filtres ---------- */
function showTab(n) {
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === n));
  $$('.tab').forEach(s => s.classList.toggle('hidden', s.id !== 'tab-' + n));
}
$$('.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
$$('#filters .chip').forEach(c => c.onclick = () => { filter = c.dataset.f; $$('#filters .chip').forEach(x => x.classList.toggle('on', x === c)); renderPubs(); });
 
/* ---------- Publications : Modifier / Marquer résolu / Supprimer ---------- */
$('#pubs').addEventListener('click', e => {
  const btn = e.target.closest('[data-a]'); if (!btn) return;
  const card = btn.closest('.pub'), p = S.pubs.find(x => x.id == card.dataset.id);
  if (btn.dataset.a === 'res') {
    p.st = 'returned'; S.xp += 120; save(); renderAll(); toast(t('ok-res'));
  } else if (btn.dataset.a === 'del') {
    openM(`<h2>${t('del')}</h2><p class="sub" style="margin-top:8px">${t('del-q')}</p>
      <div class="mfoot"><button class="btn out" data-x>${t('cancel')}</button><button class="btn" id="ok-del" style="background:#c0392b;border-color:#c0392b">🗑 ${t('del')}</button></div>`);
    $('#ok-del').onclick = () => {
      closeM(); card.classList.add('gone');
      setTimeout(() => { S.pubs = S.pubs.filter(x => x.id !== p.id); save(); renderAll(); toast(t('ok-del')); }, 350);
    };
  } else editPub(p);
});
function editPub(p) {
  openM(`<h2>${t('ed-title')}</h2><form id="f-ed" novalidate style="grid-template-columns:1fr;margin-top:14px">
    <label>${t('title')}<input id="e-t" value="${esc(p.t)}"><span class="err"></span></label>
    <label>${t('loc')}<input id="e-l" value="${esc(p.l)}"><span class="err"></span></label>
    <label>${t('date')}<input id="e-d" type="date" value="${p.d}"><span class="err"></span></label>
    <div class="mfoot"><button type="button" class="btn out" data-x>${t('cancel')}</button><button class="btn">${t('save')}</button></div></form>`);
  $('#f-ed').onsubmit = e => {
    e.preventDefault();
    const ok = [check('#e-t', v => v.length >= 3, 'e-title'), check('#e-l', v => v.length > 0, 'e-req'), check('#e-d', v => v, 'e-req')].every(Boolean);
    if (!ok) return;
    p.t = $('#e-t').value.trim(); p.l = $('#e-l').value.trim(); p.d = $('#e-d').value; save(); closeM(); renderAll(); toast(t('ok-edit'));
  };
}
 
/* ---------- Validation des formulaires ---------- */
function check(sel, test, msg) {
  const inp = $(sel), err = inp.closest('label').querySelector('.err'), ok = !!test(inp.value.trim());
  err.textContent = ok ? '' : t(msg); return ok;
}
$('#f-set').onsubmit = e => {
  e.preventDefault();
  const ok = [check('#i-name', v => v.length >= 3, 'e-req'), check('#i-mail', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'e-mail'),
    check('#i-phone', v => /^\+?[\d\s-]{9,16}$/.test(v), 'e-phone'), check('#i-fac', v => v.length > 0, 'e-req')].every(Boolean);
  if (!ok) return;
  S.name = $('#i-name').value.trim(); S.email = $('#i-mail').value.trim(); S.phone = $('#i-phone').value.trim(); S.fac = $('#i-fac').value.trim();
  save(); renderAll(); toast(t('ok-save'));
};
$('#p-new').oninput = e => {
  const v = e.target.value, s = [v.length >= 8, /[A-Z]/.test(v), /\d/.test(v), /[^\w]/.test(v)].filter(Boolean).length;
  $('#str').style.width = (v ? s * 25 : 0) + '%'; $('#str').style.background = ['', '#d93025', '#e8a23c', '#7fb069', '#1D4E3E'][s] || '';
};
$('#f-pw').onsubmit = e => {
  e.preventDefault();
  const ok = [check('#p-cur', v => v === S.pw, 'e-cur'), check('#p-new', v => v.length >= 8, 'e-len'), check('#p-conf', v => v === $('#p-new').value, 'e-match')].every(Boolean);
  if (!ok) return;
  S.pw = $('#p-new').value; save(); e.target.reset(); $('#str').style.width = 0; toast(t('ok-pw'));
};
$$('[data-eye]').forEach(b => b.onclick = () => { const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; });
 
/* ---------- Avatar : choix dans la grille uniquement ---------- */
$('#edit-av').onclick = () => avatarModal('people');
function avatarModal(cat) {
  openM(`<h2>${t('av-title')}</h2>
    <div class="chips" style="margin-top:12px">${Object.keys(AV).map(k => `<button class="chip ${k === cat ? 'on' : ''}" data-cat="${k}">${t('c-' + k)}</button>`).join('')}</div>
    <div class="agrid">${AV[cat].map(a => `<button data-av="${a}" class="${a === S.av ? 'sel' : ''}" aria-label="avatar">${a}</button>`).join('')}</div>
    <div class="mfoot"><button class="btn out" id="av-def">${t('av-def')}</button><button class="btn out" data-x>${t('close')}</button></div>`);
  $$('[data-cat]').forEach(b => b.onclick = () => avatarModal(b.dataset.cat));
  $$('[data-av]').forEach(b => b.onclick = () => { S.av = b.dataset.av; save(); renderHead(); avatarModal(cat); });
  $('#av-def').onclick = () => { S.av = DEFAULT_AV; save(); renderHead(); avatarModal(cat); };
}
 
/* ---------- Tous les badges (filtres) ---------- */
$('#all-badges').onclick = () => badgesModal('all');
function badgesModal(f) {
  const list = BADGES.filter(b => f === 'all' || (f === 'earned' ? b[5] : !b[5]));
  openM(`<h2>${t('b-title')}</h2><div class="chips" style="margin:12px 0">
    ${[['all', 'f-all'], ['earned', 'earned'], ['locked', 'f-lockd']].map(([k, l]) => `<button class="chip ${k === f ? 'on' : ''}" data-bf="${k}">${t(l)}</button>`).join('')}</div>
    <div class="bgrid">${list.map(badgeHTML).join('')}</div><div class="mfoot"><button class="btn out" data-x>${t('close')}</button></div>`);
  $$('[data-bf]').forEach(b => b.onclick = () => badgesModal(b.dataset.bf));
}
 
/* ---------- Démarrage ---------- */
$$('.logo').forEach(l => l.innerHTML = LOGO);
setTheme(!!localStorage.getItem('fl-dark'));
setLang(L);