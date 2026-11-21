/* ===== Foundlt — objettrouves.js (JavaScript pur) ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LOGO = 'F<svg class="lens" viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><circle cx="20" cy="20" r="14.5" fill="none" stroke="#D95D26" stroke-width="5"/><line class="handle" x1="31" y1="31" x2="43" y2="43" stroke="#1D4E3E" stroke-width="6.5" stroke-linecap="round"/></svg>und<span class="it">lt</span>';

const CATS = [['all', '▦'], ['keys', '🔑'], ['tech', '📱'], ['bags', '🎒'], ['docs', '📄'], ['clothes', '👕'], ['other', '📦']];
const DEFAULT_ITEMS = [
  { id: 1, c: 'keys', t: 'Clés avec porte-clés', l: 'Bibliothèque', d: 0, r: 0, ds: 'Trousseau de 3 clés avec un petit porte-clés argenté.' },
  { id: 2, c: 'docs', t: 'Argent et cartes bancaires', l: 'Cafétéria', d: 1, r: 0, ds: 'Porte-cartes noir avec deux cartes et un peu d’argent.' },
  { id: 3, c: 'keys', t: 'Trousseau de clés bleu', l: 'Parking', d: 2, r: 50, ds: 'Trousseau avec clé de voiture et deux petites clés.' },
  { id: 4, c: 'tech', t: 'iPhone noir', l: 'Amphi A', d: 3, r: 200, ds: 'Téléphone noir avec coque transparente, écran verrouillé.' },
  { id: 5, c: 'bags', t: 'Sac à dos noir', l: 'Salle TP Chimie', d: 4, r: 0, ds: 'Sac à dos noir avec un cahier de chimie à l’intérieur.' },
  { id: 6, c: 'docs', t: 'Carte d’étudiant', l: 'Département Informatique', d: 6, r: 0, ds: 'Carte d’étudiant FSSM. Le nom sera demandé à la remise.' },
  { id: 7, c: 'clothes', t: 'Veste grise', l: 'Amphi B', d: 8, r: 0, ds: 'Veste grise taille M, oubliée sur une chaise.' },
  { id: 8, c: 'tech', t: 'Calculatrice Casio fx-991', l: 'Bibliothèque', d: 12, r: 0, ds: 'Calculatrice scientifique avec initiales gravées au dos.' },
  { id: 9, c: 'other', t: 'Lunettes Ray-Ban', l: 'Bibliothèque', d: 20, r: 100, ds: 'Lunettes de soleil noires dans leur étui.' },
  { id: 10, c: 'tech', t: 'Écouteurs sans fil', l: 'Cafétéria', d: 40, r: 0, ds: 'Boîtier blanc avec deux écouteurs.' }
];

function EMO_KEYS(k) {
  return ['keys', 'tech', 'bags', 'docs', 'clothes', 'other'].includes(k) ? k : 'other';
}

let customItems = [];
try {
  const saved = JSON.parse(localStorage.getItem('fl-trouves') || localStorage.getItem('fl-items') || '[]');
  if (Array.isArray(saved)) {
    customItems = saved
      .filter(x => !x.type || x.type === 'found' || x.type === 'trouve')
      .map((x, idx) => ({
        id: x.id || (1000 + idx),
        c: EMO_KEYS(x.c || x.cat),
        t: x.t || x.title || 'Objet trouvé',
        l: x.l || x.loc || 'Campus Semlalia',
        d: Number.isFinite(x.d) ? x.d : 0,
        r: Number(x.r || x.reward || 0),
        ds: x.ds || x.desc || ''
      }));
  }
} catch {}

const ITEMS = [...customItems, ...DEFAULT_ITEMS];
const EMO = { keys: '🔑', tech: '📱', bags: '🎒', docs: '📄', clothes: '👕', other: '📦' };
const PERIODS = [['all', 0], ['today', 1], ['p7', 7], ['p30', 30]];
const PAGE = 6;

let CLAIMS = {};
try { CLAIMS = JSON.parse(localStorage.getItem('fl-claims') || '{}'); } catch { CLAIMS = {}; }

const T = {
  fr: {
    home: 'Accueil', lost: 'Objets perdus', found: 'Objets trouvés', contact: 'Contact', declare: 'Déclarer', 'seg-lost': 'Perdus', 'seg-found': 'Trouvés',
    ph: 'Rechercher un objet, un lieu...', 's-recent': 'Plus récents', 's-old': 'Plus anciens', 's-reward': 'Avec récompense', apply: 'Appliquer',
    filters: 'FILTRES', reset: 'Réinitialiser', cat: 'Catégorie', loc: 'Lieu', period: 'Période', 'rw-only': 'Avec récompense seulement', results: 'résultat(s)', more: 'Voir plus',
    'c-all': 'Toutes', 'c-keys': 'Clés', 'c-tech': 'Électronique', 'c-bags': 'Bagages', 'c-docs': 'Papiers', 'c-clothes': 'Vêtements', 'c-other': 'Autres',
    all: 'Tous', today: 'Aujourd’hui', p7: '7 derniers jours', p30: '30 derniers jours', tag: 'TROUVÉ', claimed: 'Demande envoyée', reward: 'Récompense', details: 'Voir détails',
    'd-today': 'Aujourd’hui', 'd-yest': 'Hier', 'd-ago': 'Il y a {n} jours', empty: 'Aucun objet ne correspond. Essaie d’autres mots ou réinitialise les filtres.',
    'd-loc': 'Trouvé à', 'd-date': 'Date', 'd-cat': 'Catégorie', claim: 'C’est mon objet', 'claim-lbl': 'Prouve que c’est à toi : décris un détail que seul le propriétaire connaît.',
    'already-claimed': '✔ Tu as déjà envoyé une demande pour cet objet. Le trouveur te contactera bientôt.',
    send: 'Envoyer la demande', close: 'Fermer', 'e-claim': 'Écris au moins 10 caractères pour décrire l’objet.', sent: 'Demande envoyée. Le trouveur te contactera.',
    'f-nav': 'Navigation', 'f-decl': 'Déclarer un objet', 'f-res': 'Ressources', 'f-about': 'À propos', 'f-how': 'Comment ça marche', 'f-love': 'Vous aimez l’idée ?', 'f-spread': 'Faites passer le mot !', 'f-find': 'Une trouvaille ?',
    'f-txt': 'Vous avez mis la main sur un objet oublié dans un amphi ou la bibliothèque ?', 'f-report': 'Signaler un objet', 'f-copy': '© 2026 Foundlt - Faculté des Sciences Semlalia Marrakech. Tous droits réservés.'
  },
  ar: {
    home: 'الرئيسية', lost: 'الأشياء المفقودة', found: 'الأشياء الموجودة', contact: 'اتصل بنا', declare: 'أعلن', 'seg-lost': 'مفقودة', 'seg-found': 'موجودة',
    ph: 'ابحث عن شيء أو مكان...', 's-recent': 'الأحدث', 's-old': 'الأقدم', 's-reward': 'مع مكافأة', apply: 'تطبيق',
    filters: 'التصفية', reset: 'إعادة التعيين', cat: 'الفئة', loc: 'المكان', period: 'الفترة', 'rw-only': 'مع مكافأة فقط', results: 'نتيجة', more: 'عرض المزيد',
    'c-all': 'الكل', 'c-keys': 'مفاتيح', 'c-tech': 'إلكترونيات', 'c-bags': 'حقائب', 'c-docs': 'وثائق', 'c-clothes': 'ملابس', 'c-other': 'أخرى',
    all: 'الكل', today: 'اليوم', p7: 'آخر 7 أيام', p30: 'آخر 30 يوماً', tag: 'موجود', claimed: 'تم إرسال الطلب', reward: 'مكافأة', details: 'عرض التفاصيل',
    'd-today': 'اليوم', 'd-yest': 'أمس', 'd-ago': 'منذ {n} أيام', empty: 'لا توجد أشياء مطابقة. جرّب كلمات أخرى أو أعد تعيين التصفية.',
    'd-loc': 'وُجد في', 'd-date': 'التاريخ', 'd-cat': 'الفئة', claim: 'هذا الشيء لي', 'claim-lbl': 'أثبت أنه لك: صف تفصيلاً لا يعرفه إلا المالك.',
    'already-claimed': '✔ لقد أرسلت طلباً لاسترجاع هذا الشيء مسبقاً. سيتواصل معك من وجده قريباً.',
    send: 'إرسال الطلب', close: 'إغلاق', 'e-claim': 'اكتب 10 أحرف على الأقل لوصف الشيء.', sent: 'تم إرسال الطلب. سيتواصل معك من وجد الشيء.',
    'f-nav': 'التنقل', 'f-decl': 'التصريح بشيء', 'f-res': 'الموارد', 'f-about': 'حول', 'f-how': 'كيف يعمل', 'f-love': 'أعجبتك الفكرة؟', 'f-spread': 'انشر الخبر!', 'f-find': 'وجدت شيئاً؟',
    'f-txt': 'هل عثرت على شيء منسي في مدرج أو في المكتبة؟', 'f-report': 'التصريح بشيء', 'f-copy': '© 2026 Foundlt - كلية العلوم السملالية مراكش. جميع الحقوق محفوظة.'
  }
};
let L = localStorage.getItem('fl-lang') || 'fr';
const t = k => (T[L] && T[L][k]) || T.fr[k] || k;
const dayTxt = n => n === 0 ? t('d-today') : n === 1 ? t('d-yest') : t('d-ago').replace('{n}', n);
const toast = m => { const el = document.createElement('div'); el.className = 'toast'; el.textContent = m; document.body.append(el); setTimeout(() => el.remove(), 2600); };

const F = { q: '', sort: 'recent', cat: 'all', locs: new Set(), period: 'all', rw: false, shown: PAGE };

function filtered() {
  const maxDays = PERIODS.find(p => p[0] === F.period)[1];
  const q = F.q.trim().toLowerCase();
  let list = ITEMS.filter(i =>
    (F.cat === 'all' || i.c === F.cat) &&
    (!F.locs.size || F.locs.has(i.l)) &&
    (!maxDays || i.d < maxDays) &&
    (!F.rw || i.r > 0) &&
    (!q || (i.t + ' ' + i.l + ' ' + i.ds).toLowerCase().includes(q)));
  if (F.sort === 'old') list.sort((a, b) => b.d - a.d);
  else if (F.sort === 'reward') list.sort((a, b) => b.r - a.r || a.d - b.d);
  else list.sort((a, b) => a.d - b.d);
  return list;
}

function renderFilters() {
  $('#cats').innerHTML = CATS.map(([k, e]) => `<button type="button" class="cat ${F.cat === k ? 'on' : ''}" data-cat="${k}"><span>${e}</span>${t('c-' + k)}</button>`).join('');
  const locs = [...new Set(ITEMS.map(i => i.l))].sort();
  $('#locs').innerHTML = locs.map(l => `<label class="opt"><input type="checkbox" value="${esc(l)}" ${F.locs.has(l) ? 'checked' : ''}>${esc(l)}</label>`).join('');
  $('#periods').innerHTML = PERIODS.map(([k]) => `<label class="opt"><input type="radio" name="per" value="${k}" ${F.period === k ? 'checked' : ''}>${t(k)}</label>`).join('');
}

function renderActive() {
  const chips = [];
  if (F.q.trim()) chips.push(['q', `« ${F.q.trim()} »`]);
  if (F.cat !== 'all') chips.push(['cat', t('c-' + F.cat)]);
  F.locs.forEach(l => chips.push(['loc:' + l, l]));
  if (F.period !== 'all') chips.push(['period', t(F.period)]);
  if (F.rw) chips.push(['rw', t('reward')]);
  $('#active').innerHTML = chips.map(([k, l]) => `<button type="button" class="chip on" data-rm="${esc(k)}">${esc(l)} ✕</button>`).join('');
}

function renderCards() {
  const list = filtered(), n = list.length;
  $('#count').textContent = n;
  $('#count-top').textContent = `${n} ${t('results')}`;
  $('#cards').innerHTML = n ? list.slice(0, F.shown).map(i => `<article class="it" data-id="${i.id}" tabindex="0">
    <div class="thumb">
      <span class="tg">✔ ${t('tag')}</span>
      ${i.r ? `<span class="rw">🎁 ${i.r} DH</span>` : ''}
      ${CLAIMS[i.id] ? `<span class="clm">⏳ ${t('claimed')}</span>` : ''}
      <span class="e">${EMO[i.c]}</span>${t('c-' + i.c)}
    </div>
    <div class="ib2">
      <h3>${esc(i.t)}</h3>
      <p>📍 ${esc(i.l)}</p>
      <div class="row"><span>${dayTxt(i.d)}</span><span>${t('details')} →</span></div>
    </div></article>`).join('')
    : `<div class="empty" style="grid-column:1/-1"><p>${t('empty')}</p><button type="button" class="btn out" id="empty-reset">${t('reset')}</button></div>`;
  $('#more').classList.toggle('hidden', n <= F.shown);
  renderActive();
}

const renderAll = () => { renderFilters(); renderCards(); };
const refresh = () => { F.shown = PAGE; renderCards(); };
const resetAll = () => {
  Object.assign(F, { q: '', sort: 'recent', cat: 'all', locs: new Set(), period: 'all', rw: false });
  $('#q').value = '';
  $('#sort').value = 'recent';
  $('#rw').checked = false;
  renderAll();
};

$('#sform').onsubmit = e => { e.preventDefault(); F.q = $('#q').value; F.sort = $('#sort').value; refresh(); };
$('#q').oninput = e => { F.q = e.target.value; refresh(); };
$('#sort').onchange = e => { F.sort = e.target.value; refresh(); };
$('#cats').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; F.cat = b.dataset.cat; renderFilters(); refresh(); };
$('#locs').onchange = e => { e.target.checked ? F.locs.add(e.target.value) : F.locs.delete(e.target.value); refresh(); };
$('#periods').onchange = e => { F.period = e.target.value; refresh(); };
$('#rw').onchange = e => { F.rw = e.target.checked; refresh(); };
$('#more').onclick = () => { F.shown += PAGE; renderCards(); };
$('#reset').onclick = resetAll;
$('#active').onclick = e => {
  const b = e.target.closest('[data-rm]'); if (!b) return; const k = b.dataset.rm;
  if (k === 'q') { F.q = ''; $('#q').value = ''; }
  else if (k === 'cat') F.cat = 'all';
  else if (k === 'period') F.period = 'all';
  else if (k === 'rw') { F.rw = false; $('#rw').checked = false; }
  else F.locs.delete(k.slice(4));
  renderFilters(); refresh();
};

const ov = $('#ov'), mod = $('#mod');
const closeM = () => ov.classList.add('hidden');
ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) closeM(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); if (e.key === 'Enter' && e.target.classList.contains('it')) e.target.click(); });

$('#cards').onclick = e => {
  if (e.target.id === 'empty-reset') { resetAll(); return; }
  const card = e.target.closest('.it'); if (!card) return; e.preventDefault();
  const i = ITEMS.find(x => x.id == card.dataset.id);
  const isClaimed = !!CLAIMS[i.id];

  mod.innerHTML = `<h2>${esc(i.t)}</h2><div class="dthumb">${EMO[i.c]}</div>
    <div class="dl">
      <span>📍 ${t('d-loc')} : <b>${esc(i.l)}</b></span>
      <span>🗓 ${t('d-date')} : <b>${dayTxt(i.d)}</b></span>
      <span>🏷 ${t('d-cat')} : <b>${t('c-' + i.c)}</b></span>
      ${i.r ? `<span>🎁 ${t('reward')} : <b>${i.r} DH</b></span>` : ''}
      <span style="margin-top:6px">${esc(i.ds)}</span>
    </div>
    ${isClaimed
      ? `<div class="claimed-box">${t('already-claimed')}</div><div class="mfoot" style="margin-top:14px"><button type="button" class="btn out" data-x>${t('close')}</button></div>`
      : `<form class="claim" id="fc" novalidate style="grid-template-columns:1fr">
          <label for="proof" style="font-weight:600">${t('claim-lbl')}</label>
          <textarea id="proof" required></textarea>
          <span class="err" id="perr"></span>
          <div class="mfoot"><button type="button" class="btn out" data-x>${t('close')}</button><button type="submit" class="btn">${t('claim')}</button></div>
        </form>`}`;

  ov.classList.remove('hidden');
  if (!isClaimed) {
    $('#fc').onsubmit = ev => {
      ev.preventDefault();
      const proof = $('#proof').value.trim();
      if (proof.length < 10) { $('#perr').textContent = t('e-claim'); return; }
      CLAIMS[i.id] = { proof, at: Date.now() };
      localStorage.setItem('fl-claims', JSON.stringify(CLAIMS));
      closeM();
      renderCards();
      toast(t('sent'));
    };
  }
};

function setLang(l) {
  L = l; localStorage.setItem('fl-lang', l);
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $('#lang').textContent = l === 'ar' ? 'AR' : 'FR';
  $$('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  $$('[data-ph]').forEach(el => el.placeholder = t(el.dataset.ph));
  renderAll();
}
$('#lang').onclick = () => setLang(L === 'fr' ? 'ar' : 'fr');
function setTheme(d) { document.documentElement.classList.toggle('dark', d); $('#theme').textContent = d ? '☀️' : '🌙'; localStorage.setItem('fl-dark', d ? '1' : ''); }
$('#theme').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));

$$('.logo').forEach(l => {
  l.innerHTML = LOGO;
  l.addEventListener('click', e => {
    const href = l.getAttribute('href');
    if (href && href !== '#') {
      e.preventDefault();
      window.location.href = href;
    }
  });
});
try { const P = JSON.parse(localStorage.getItem('fl-profil')); if (P) { $('#nav-av').textContent = P.av; $('#nav-name').textContent = P.name.split(' ')[0]; } } catch { }
setTheme(!!localStorage.getItem('fl-dark'));
setLang(L);