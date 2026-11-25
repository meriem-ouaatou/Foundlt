/* ===== Foundlt — objettrouves.js (JavaScript pur) =====
   Lit les annonces « trouvé » publiées depuis declarer.js (localStorage « fl-items »),
   avec TOUTES les informations de la déclaration :
   objet, catégorie, lieu, date, description, photo, position GPS, déclarant.
   Dépend de base.js (navbar, langue, session, notifications) et de Leaflet (carte).
*/
(() => {
'use strict';

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* =====================================================
   DONNÉES
===================================================== */
const CAMPUS = [31.64931, -8.01571];   // centre du campus (même point que declarer.js)
const CATS = ['keys', 'tech', 'bags', 'docs', 'clothes', 'other'];   // mêmes codes que CAT_MAP de declarer.js
const EMO = { keys: '🔑', tech: '📱', bags: '🎒', docs: '📄', clothes: '👕', other: '📦' };
const PERIODS = { all: 0, today: 1, p7: 7, p30: 30 };
const PAGE = 9;
const DAY = 864e5;

const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const localISO = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const isoAgo = n => { const d = startOfToday(); d.setDate(d.getDate() - n); return localISO(d); };

/* Annonces de démonstration (visibles tant que la base est vide). Les coordonnées sont des repères approximatifs. */
const DEMO = [
  { id: 1,  c: 'keys',    t: 'Clés avec porte-clés',        l: 'Bibliothèque',             n: 0,  ds: 'Trousseau de 3 clés avec un petit porte-clés argenté.', pos: [31.64985, -8.01610] },
  { id: 2,  c: 'bags',    t: 'Porte-cartes noir',           l: 'Cafétéria',                n: 1,  ds: 'Porte-cartes noir contenant deux cartes bancaires.', pos: [31.64890, -8.01520] },
  { id: 3,  c: 'keys',    t: 'Trousseau de clés bleu',      l: 'Parking',                  n: 2,  ds: 'Trousseau avec une clé de voiture et deux petites clés.', pos: [31.64860, -8.01640] },
  { id: 4,  c: 'tech',    t: 'iPhone noir',                 l: 'Amphi A',                  n: 3,  ds: 'Téléphone noir avec coque transparente, écran verrouillé.', pos: [31.64950, -8.01500] },
  { id: 5,  c: 'bags',    t: 'Sac à dos noir',              l: 'Salle TP Chimie',          n: 4,  ds: 'Sac à dos noir avec un cahier de chimie à l’intérieur.', pos: [31.64915, -8.01690] },
  { id: 6,  c: 'docs',    t: 'Carte d’étudiant',            l: 'Département Informatique', n: 6,  ds: 'Carte d’étudiant FSSM. Le nom sera demandé à la remise.', pos: CAMPUS },
  { id: 7,  c: 'clothes', t: 'Veste grise',                 l: 'Amphi B',                  n: 8,  ds: 'Veste grise taille M, oubliée sur une chaise.', pos: [31.64960, -8.01470] },
  { id: 8,  c: 'tech',    t: 'Calculatrice Casio fx-991',   l: 'Bibliothèque',             n: 12, ds: 'Calculatrice scientifique avec initiales gravées au dos.', pos: [31.64985, -8.01610] },
  { id: 9,  c: 'other',   t: 'Lunettes de soleil',          l: 'Bibliothèque',             n: 20, ds: 'Lunettes de soleil noires dans leur étui.', pos: null },
  { id: 10, c: 'tech',    t: 'Écouteurs sans fil',          l: 'Cafétéria',                n: 40, ds: 'Boîtier blanc avec deux écouteurs.', pos: null }
].map(x => ({
  id: x.id, c: x.c, t: x.t, l: x.l, date: isoAgo(x.n), days: x.n, ds: x.ds, ph: '', created: 0,
  by: '', email: '', lat: x.pos ? x.pos[0] : null, lng: x.pos ? x.pos[1] : null
}));

/* Annonces publiées depuis la page Déclarer : on lit « fl-items » en entier
   (Base.items() retire la date, la position et le déclarant, dont on a besoin ici). */
function loadPublished() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem('fl-items') || '[]'); } catch { list = []; }
  if (!Array.isArray(list)) return [];
  const today = startOfToday();

  return list
    .filter(x => x && x.type === 'found' && x.st !== 'returned')
    .map(x => {
      const dt = new Date(x.date + 'T00:00:00');
      let days = Math.round((today - dt) / DAY);
      if (isNaN(days) || days < 0) days = 0;
      const lat = parseFloat(x.latitude), lng = parseFloat(x.longitude);
      return {
        id: x.id,
        c: CATS.includes(x.c) ? x.c : 'other',
        t: x.t || '',
        l: x.l || '',
        date: isNaN(dt) ? localISO(today) : x.date,
        days,
        ds: x.ds || '',
        ph: (window.Base && Base.photo(x.id)) || '',
        created: x.created || 0,
        by: x.by || '',
        email: x.owner || '',
        lat: isNaN(lat) ? null : lat,
        lng: isNaN(lng) ? null : lng
      };
    });
}

const ITEMS = [...loadPublished(), ...DEMO];
const hasPos = i => i.lat != null && i.lng != null;

/* Demandes déjà envoyées (une par utilisateur et par objet) */
const ck = id => (((window.Base && Base.user()) || {}).email || '') + ':' + id;
let CLAIMS = {};
try { CLAIMS = JSON.parse(localStorage.getItem('fl-claims') || '{}'); } catch { CLAIMS = {}; }


/* =====================================================
   TRADUCTIONS
===================================================== */
const T = {
  fr: {
    'o-home': 'Accueil', 'o-title': 'Objets trouvés',
    'o-lead': 'Objets signalés par la communauté du campus. Vous reconnaissez le vôtre ? Ouvrez sa fiche et décrivez un détail que seul le propriétaire peut connaître.',
    'o-seg-lost': 'Perdus', 'o-seg-found': 'Trouvés',
    'o-search-ph': 'Rechercher un objet, un lieu, un détail…',
    'o-s-recent': 'Plus récents', 'o-s-old': 'Plus anciens',
    'o-view-list': 'Liste', 'o-view-map': 'Carte',
    'o-filters': 'Filtres', 'o-reset': 'Réinitialiser', 'o-cat': 'Catégorie', 'o-loc': 'Lieu', 'o-period': 'Période',
    'o-c-all': 'Toutes', 'o-c-keys': 'Clés', 'o-c-tech': 'Électronique', 'o-c-bags': 'Sacs et portefeuilles', 'o-c-docs': 'Documents', 'o-c-clothes': 'Vêtements', 'o-c-other': 'Autres',
    'o-all': 'Toute période', 'o-today': 'Aujourd’hui', 'o-p7': '7 derniers jours', 'o-p30': '30 derniers jours',
    'o-res-1': '{n} objet', 'o-res-n': '{n} objets',
    'o-more': 'Afficher plus', 'o-shown': '{a} sur {b} affichés',
    'o-claimed': 'Demande envoyée',
    'o-d-today': 'Aujourd’hui', 'o-d-yest': 'Hier', 'o-d-ago': 'Il y a {n} jours',
    'o-empty-t': 'Aucun objet ne correspond', 'o-empty-d': 'Modifiez votre recherche ou retirez des filtres pour voir plus de résultats.',
    'o-open': 'Voir la fiche', 'o-nopos': '{n} objet(s) sans position ne sont pas affichés sur la carte.',
    'o-d-loc': 'Lieu de découverte', 'o-d-date': 'Date de découverte', 'o-d-cat': 'Catégorie', 'o-d-by': 'Signalé par',
    'o-d-desc': 'Description', 'o-d-map': 'Position indiquée par le déclarant',
    'o-claim-t': 'Cet objet est à vous ?',
    'o-claim-lbl': 'Décrivez un détail que seul le propriétaire connaît (marque, contenu, signe distinctif…).',
    'o-claim-btn': 'Envoyer ma demande', 'o-close': 'Fermer',
    'o-e-claim': 'Écrivez au moins 10 caractères pour décrire l’objet.',
    'o-sent': 'Demande envoyée. Le déclarant vous contactera.',
    'o-claimed-note': 'Votre demande est envoyée. Le déclarant vous contactera après avoir vérifié votre description.',
    'o-own': 'C’est votre annonce. Vous pouvez la gérer depuis votre profil.',
    'o-privacy': 'Votre description est transmise au déclarant, qui la vérifie avant de restituer l’objet.',
    'o-sort': 'Trier par'
  },
  ar: {
    'o-home': 'الرئيسية', 'o-title': 'الأشياء الموجودة',
    'o-lead': 'أغراض صرّح بها أفراد من مجتمع الحرم الجامعي. هل تعرّفت على غرضك؟ افتح بطاقته وصف تفصيلاً لا يعرفه إلا المالك.',
    'o-seg-lost': 'مفقودة', 'o-seg-found': 'موجودة',
    'o-search-ph': 'ابحث عن غرض أو مكان أو تفصيل…',
    'o-s-recent': 'الأحدث', 'o-s-old': 'الأقدم',
    'o-view-list': 'قائمة', 'o-view-map': 'خريطة',
    'o-filters': 'التصفية', 'o-reset': 'إعادة التعيين', 'o-cat': 'الفئة', 'o-loc': 'المكان', 'o-period': 'الفترة',
    'o-c-all': 'الكل', 'o-c-keys': 'مفاتيح', 'o-c-tech': 'إلكترونيات', 'o-c-bags': 'حقائب ومحافظ', 'o-c-docs': 'وثائق', 'o-c-clothes': 'ملابس', 'o-c-other': 'أخرى',
    'o-all': 'كل الفترات', 'o-today': 'اليوم', 'o-p7': 'آخر 7 أيام', 'o-p30': 'آخر 30 يوماً',
    'o-res-1': '{n} غرض', 'o-res-n': '{n} أغراض',
    'o-more': 'عرض المزيد', 'o-shown': 'عرض {a} من {b}',
    'o-claimed': 'تم إرسال الطلب',
    'o-d-today': 'اليوم', 'o-d-yest': 'أمس', 'o-d-ago': 'منذ {n} أيام',
    'o-empty-t': 'لا توجد نتائج مطابقة', 'o-empty-d': 'غيّر كلمات البحث أو أزل بعض المرشحات لعرض المزيد.',
    'o-open': 'عرض البطاقة', 'o-nopos': '{n} غرض بدون موقع لا يظهر على الخريطة.',
    'o-d-loc': 'مكان العثور', 'o-d-date': 'تاريخ العثور', 'o-d-cat': 'الفئة', 'o-d-by': 'صرّح به',
    'o-d-desc': 'الوصف', 'o-d-map': 'الموقع الذي حدده المصرّح',
    'o-claim-t': 'هل هذا الغرض لك؟',
    'o-claim-lbl': 'صف تفصيلاً لا يعرفه إلا المالك (العلامة التجارية، المحتوى، علامة مميزة…).',
    'o-claim-btn': 'إرسال طلبي', 'o-close': 'إغلاق',
    'o-e-claim': 'اكتب 10 أحرف على الأقل لوصف الغرض.',
    'o-sent': 'تم إرسال الطلب. سيتواصل معك المصرّح.',
    'o-claimed-note': 'تم إرسال طلبك. سيتواصل معك المصرّح بعد التحقق من وصفك.',
    'o-own': 'هذا إعلانك. يمكنك تدبيره من ملفك الشخصي.',
    'o-privacy': 'يُرسل وصفك إلى المصرّح، وسيتحقق منه قبل تسليم الغرض.',
    'o-sort': 'ترتيب'
  }
};

let L = localStorage.getItem('fl-lang') || 'fr';
const t = k => (T[L] && T[L][k]) || T.fr[k] || k;
const fmt = (k, o) => t(k).replace(/\{(\w+)\}/g, (_, n) => o[n]);
const dayTxt = n => n === 0 ? t('o-d-today') : n === 1 ? t('o-d-yest') : fmt('o-d-ago', { n });
const dateLong = iso => new Date(iso + 'T00:00:00').toLocaleDateString(L === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const shortName = n => { const p = String(n || '').trim().split(/\s+/).filter(Boolean); return p.length > 1 ? p[0] + ' ' + p[p.length - 1][0] + '.' : (p[0] || ''); };

const ic = (d, s = 14) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  pin: ic('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>'),
  clock: ic('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  cal: ic('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
  tag: ic('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>'),
  user: ic('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  x: ic('<path d="M18 6 6 18M6 6l12 12"/>', 16),
  check: ic('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>', 18),
  box: ic('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>', 28)
};

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('#toasts').append(el);
  setTimeout(() => el.remove(), 2800);
}


/* =====================================================
   FILTRAGE
===================================================== */
const F = { q: '', sort: 'recent', cat: 'all', locs: new Set(), period: 'all', shown: PAGE, view: 'list' };

function filtered() {
  const maxDays = PERIODS[F.period];
  const q = F.q.trim().toLowerCase();

  const list = ITEMS.filter(i =>
    (F.cat === 'all' || i.c === F.cat) &&
    (!F.locs.size || F.locs.has(i.l)) &&
    (!maxDays || i.days < maxDays) &&
    (!q || (i.t + ' ' + i.l + ' ' + i.ds + ' ' + t('o-c-' + i.c)).toLowerCase().includes(q)));

  if (F.sort === 'old') list.sort((a, b) => b.days - a.days || (a.created || 0) - (b.created || 0));
  else list.sort((a, b) => (b.created || 0) - (a.created || 0) || a.days - b.days);   // dernières annonces publiées en premier
  return list;
}

const activeFilters = () => (F.cat !== 'all') + F.locs.size + (F.period !== 'all');


/* =====================================================
   RENDU
===================================================== */
function renderFilters() {
  $('#cats').innerHTML = ['all', ...CATS].map(k => {
    const n = k === 'all' ? ITEMS.length : ITEMS.filter(i => i.c === k).length;
    if (k !== 'all' && !n) return '';
    return `<button type="button" class="cat ${F.cat === k ? 'on' : ''}" data-cat="${k}" aria-pressed="${F.cat === k}">
      <span class="em" aria-hidden="true">${k === 'all' ? '▦' : EMO[k]}</span><span class="lbl">${t('o-c-' + k)}</span><span class="n">${n}</span></button>`;
  }).join('');

  const locs = [...new Set(ITEMS.map(i => i.l).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  $('#locs').innerHTML = locs.map(l =>
    `<label class="opt"><input type="checkbox" value="${esc(l)}" ${F.locs.has(l) ? 'checked' : ''}><span>${esc(l)}</span><span class="n">${ITEMS.filter(i => i.l === l).length}</span></label>`).join('');

  $('#periods').innerHTML = Object.keys(PERIODS).map(k =>
    `<label class="opt"><input type="radio" name="per" value="${k}" ${F.period === k ? 'checked' : ''}><span>${t('o-' + k)}</span></label>`).join('');
}

function renderActive() {
  const chips = [];
  if (F.q.trim()) chips.push(['q', `« ${F.q.trim()} »`]);
  if (F.cat !== 'all') chips.push(['cat', t('o-c-' + F.cat)]);
  F.locs.forEach(l => chips.push(['loc:' + l, l]));
  if (F.period !== 'all') chips.push(['period', t('o-' + F.period)]);
  $('#active').innerHTML = chips.map(([k, l]) => `<button type="button" class="chip" data-rm="${esc(k)}">${esc(l)} ${ICON.x.replace('width="16" height="16"', 'width="12" height="12"')}</button>`).join('');

  const n = activeFilters();
  $('#fcount').textContent = n;
  $('#fcount').classList.toggle('hidden', !n);
}

const cardHTML = i => `<article class="item" data-id="${esc(i.id)}" tabindex="0" role="button" aria-label="${esc(t('o-open'))} : ${esc(i.t)}">
  <div class="ph" data-c="${i.c}">
    ${i.ph ? `<img src="${esc(i.ph)}" alt="" loading="lazy">` : `<span class="ph-emo" aria-hidden="true">${EMO[i.c]}</span>`}
    ${CLAIMS[ck(i.id)] ? `<span class="flag">${ICON.clock}${t('o-claimed')}</span>` : ''}
  </div>
  <div class="item-body">
    <span class="cat-label">${t('o-c-' + i.c)}</span>
    <h3>${esc(i.t)}</h3>
    <p class="loc">${ICON.pin}<span>${esc(i.l)}</span></p>
    <p class="when">${ICON.cal}<span>${dayTxt(i.days)}</span></p>
  </div></article>`;

function render() {
  const list = filtered(), n = list.length;
  $('#rcount').innerHTML = `<b>${n}</b> ${fmt(n === 1 ? 'o-res-1' : 'o-res-n', { n: '' }).trim()}`;
  renderActive();

  const isMap = F.view === 'map';
  $('#cards').classList.toggle('hidden', isMap);
  $('#more-wrap').classList.toggle('hidden', isMap || n <= F.shown);
  $('#mapview').classList.toggle('hidden', !isMap);

  if (isMap) { renderMap(list); return; }

  $('#cards').innerHTML = n
    ? list.slice(0, F.shown).map(cardHTML).join('')
    : `<div class="empty">${ICON.box}<h3>${t('o-empty-t')}</h3><p>${t('o-empty-d')}</p>
       ${(activeFilters() || F.q.trim()) ? `<button type="button" class="btn ghost" id="empty-reset">${t('o-reset')}</button>` : ''}</div>`;

  $('#shown').textContent = fmt('o-shown', { a: Math.min(F.shown, n), b: n });
}

const renderAll = () => { renderFilters(); render(); };
const refresh = () => { F.shown = PAGE; render(); };

function resetAll() {
  Object.assign(F, { q: '', cat: 'all', locs: new Set(), period: 'all', shown: PAGE });
  $('#q').value = '';
  renderAll();
}


/* =====================================================
   CARTE GÉNÉRALE (Leaflet)
===================================================== */
let map = null, markers = null;
const tiles = () => L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 19 });

function renderMap(list) {
  if (!window.L) return;
  if (!map) {
    map = L.map('map', { scrollWheelZoom: false }).setView(CAMPUS, 16);
    tiles().addTo(map);
    markers = L.layerGroup().addTo(map);
    map.on('popupopen', e => {
      const b = e.popup.getElement().querySelector('[data-open]');
      if (b) b.onclick = () => openItem(b.dataset.open);
    });
  }
  markers.clearLayers();
  const pts = list.filter(hasPos);

  pts.forEach(i => {
    L.circleMarker([i.lat, i.lng], { radius: 9, color: '#fff', weight: 2, fillColor: '#1D4E3E', fillOpacity: 1 })
      .bindPopup(`<strong class="pop-title">${esc(i.t)}</strong><span class="pop-loc">${esc(i.l)}</span><button type="button" class="pop-btn" data-open="${esc(i.id)}">${esc(t('o-open'))}</button>`)
      .addTo(markers);
  });

  const missing = list.length - pts.length;
  $('#mapnote').textContent = missing ? fmt('o-nopos', { n: missing }) : '';

  map.invalidateSize();
  if (pts.length) map.fitBounds(L.latLngBounds(pts.map(i => [i.lat, i.lng])), { padding: [48, 48], maxZoom: 18 });
  else map.setView(CAMPUS, 16);
}


/* =====================================================
   ÉVÈNEMENTS : RECHERCHE ET FILTRES
===================================================== */
$('#sform').onsubmit = e => { e.preventDefault(); F.q = $('#q').value; refresh(); };
$('#q').oninput = e => { F.q = e.target.value; refresh(); };
$('#sort').onchange = e => { F.sort = e.target.value; refresh(); };

$('#cats').onclick = e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  F.cat = b.dataset.cat; renderFilters(); refresh();
};
$('#locs').onchange = e => { e.target.checked ? F.locs.add(e.target.value) : F.locs.delete(e.target.value); refresh(); };
$('#periods').onchange = e => { F.period = e.target.value; refresh(); };
$('#more').onclick = () => { F.shown += PAGE; render(); };
$('#reset').onclick = resetAll;

$('#active').onclick = e => {
  const b = e.target.closest('[data-rm]'); if (!b) return;
  const k = b.dataset.rm;
  if (k === 'q') { F.q = ''; $('#q').value = ''; }
  else if (k === 'cat') F.cat = 'all';
  else if (k === 'period') F.period = 'all';
  else F.locs.delete(k.slice(4));
  renderFilters(); refresh();
};

document.querySelectorAll('.viewtoggle [data-view]').forEach(b => b.onclick = () => {
  F.view = b.dataset.view;
  document.querySelectorAll('.viewtoggle [data-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  render();
});
if (!window.L) $('#map-toggle').classList.add('hidden');   // pas de Leaflet (hors ligne) : on masque la vue carte

$('#ftoggle').onclick = () => {
  const open = $('#filters-panel').classList.toggle('open');
  $('#ftoggle').setAttribute('aria-expanded', String(open));
};


/* =====================================================
   FICHE DÉTAIL + DEMANDE DE RESTITUTION
===================================================== */
const ov = $('#ov'), mod = $('#mod');
let current = null, lastFocus = null, dmap = null;

function destroyDetailMap() { if (dmap) { dmap.remove(); dmap = null; } }

function closeSheet() {
  if (ov.classList.contains('hidden')) return;
  destroyDetailMap();
  ov.classList.add('hidden');
  document.documentElement.classList.remove('lock');
  current = null;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function sheetHTML(i) {
  const user = (window.Base && Base.user()) || {};
  const own = i.email && user.email && i.email.toLowerCase() === String(user.email).toLowerCase();
  const claimed = !!CLAIMS[ck(i.id)];
  const by = shortName(i.by);

  const action = own
    ? `<div class="note">${ICON.check}<span>${t('o-own')}</span></div>`
    : claimed
      ? `<div class="note">${ICON.check}<span>${t('o-claimed-note')}</span></div>`
      : `<form class="claim" id="fc" novalidate>
           <h3>${t('o-claim-t')}</h3>
           <label for="proof">${t('o-claim-lbl')}</label>
           <textarea id="proof" required></textarea>
           <span class="err" id="perr"></span>
           <div class="claim-foot"><button type="submit" class="btn">${t('o-claim-btn')}</button></div>
           <p class="privacy">${t('o-privacy')}</p>
         </form>`;

  return `
    <button type="button" class="x" data-x aria-label="${esc(t('o-close'))}">${ICON.x}</button>

    <div class="sheet-media">
      <div class="ph" data-c="${i.c}">${i.ph ? `<img src="${esc(i.ph)}" alt="${esc(i.t)}">` : `<span class="ph-emo" aria-hidden="true">${EMO[i.c]}</span>`}</div>
      ${hasPos(i) && window.L ? `<div class="dmap" id="dmap" role="img" aria-label="${esc(t('o-d-map'))}"></div>` : ''}
    </div>

    <div class="sheet-body">
      <h2 id="m-title">${esc(i.t)}</h2>

      <dl class="facts">
        <div><dt>${ICON.pin}${t('o-d-loc')}</dt><dd>${esc(i.l)}</dd></div>
        <div><dt>${ICON.cal}${t('o-d-date')}</dt><dd>${dateLong(i.date)}<small>${dayTxt(i.days)}</small></dd></div>
        <div><dt>${ICON.tag}${t('o-d-cat')}</dt><dd>${EMO[i.c]} ${t('o-c-' + i.c)}</dd></div>
        ${by ? `<div><dt>${ICON.user}${t('o-d-by')}</dt><dd>${esc(by)}</dd></div>` : ''}
      </dl>

      <div>
        <p class="desc-title">${t('o-d-desc')}</p>
        <p class="desc">${esc(i.ds)}</p>
      </div>

      ${action}
    </div>`;
}

function renderSheet(i) {
  destroyDetailMap();
  mod.innerHTML = sheetHTML(i);

  if (hasPos(i) && window.L && $('#dmap')) {
    dmap = L.map('dmap', { scrollWheelZoom: false, zoomControl: true }).setView([i.lat, i.lng], 18);
    tiles().addTo(dmap);
    L.circleMarker([i.lat, i.lng], { radius: 10, color: '#fff', weight: 3, fillColor: '#D95D26', fillOpacity: 1 }).addTo(dmap);
    setTimeout(() => dmap && dmap.invalidateSize(), 60);
  }

  const form = $('#fc');
  if (form) {
    form.onsubmit = ev => {
      ev.preventDefault();
      const proof = $('#proof').value.trim();
      if (proof.length < 10) {
        form.classList.add('invalid');
        $('#perr').textContent = t('o-e-claim');
        $('#proof').focus();
        return;
      }
      CLAIMS[ck(i.id)] = { proof, at: Date.now() };
      try { localStorage.setItem('fl-claims', JSON.stringify(CLAIMS)); } catch { /* stockage plein : la demande reste valable pour la session */ }
      if (window.Base) Base.respond(i.id, proof);   // notification dans la cloche du déclarant
      render();
      renderSheet(i);
      toast(t('o-sent'));
    };
    $('#proof').oninput = () => { form.classList.remove('invalid'); $('#perr').textContent = ''; };
  }
}

function openItem(id) {
  const i = ITEMS.find(x => String(x.id) === String(id));
  if (!i) return;
  lastFocus = document.activeElement;
  current = i;
  renderSheet(i);
  ov.classList.remove('hidden');
  document.documentElement.classList.add('lock');
  if (map) map.closePopup();
  const first = mod.querySelector('[data-x]');
  if (first) first.focus();
}

$('#cards').onclick = e => {
  if (e.target.closest('#empty-reset')) { resetAll(); return; }
  const card = e.target.closest('.item');
  if (card) openItem(card.dataset.id);
};

ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) closeSheet(); });

document.addEventListener('keydown', e => {
  const open = !ov.classList.contains('hidden');

  if (e.key === 'Escape' && open) { closeSheet(); return; }

  if ((e.key === 'Enter' || e.key === ' ') && !open && e.target.classList && e.target.classList.contains('item')) {
    e.preventDefault();
    openItem(e.target.dataset.id);
    return;
  }

  if (e.key === 'Tab' && open) {   // le focus reste dans la fiche
    const f = [...mod.querySelectorAll('button, textarea, a[href], input')].filter(x => !x.disabled);
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});


/* =====================================================
   LIAISON AVEC base.js (langue, navbar)
===================================================== */
document.addEventListener('base:lang', e => {
  L = e.detail;
  renderAll();
  if (current && !ov.classList.contains('hidden')) renderSheet(current);
});

renderAll();
Base.addTranslations(T);   // traductions de la page + celles de la base (applique aussi la langue)

})();