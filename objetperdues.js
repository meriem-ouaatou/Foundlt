/* FoundIt — Moteur Objets Trouvés & Perdus (final hardened, deployable) */
const CATEGORIES = [
  { id: 'electronics', label: 'Électronique', color: '#2563eb' },
  { id: 'accessories', label: 'Accessoires', color: '#9333ea' },
  { id: 'documents', label: 'Documents', color: '#dc2626' },
  { id: 'clothing', label: 'Vêtements', color: '#059669' },
  { id: 'sports', label: 'Sport & Vélo', color: '#ea580c' },
  { id: 'pets', label: 'Animaux', color: '#ca8a04' }
];
const FACULTY_PLACES = ['Amphi A','Amphi B','Bibliothèque','Salle TD 101','Salle TP','Cafétéria','Cour principale','Parking','Résidence universitaire','Secrétariat','Laboratoire','Gymnase'];
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1494117462811-ce3a662b1a02?w=800&q=80&auto=format&fit=crop';
const VIEW_KEY = 'foundit-view-mode';
let viewMode = 'grid';
const foundItems = [
  { id: 1, title: 'iPhone 14 Pro — coque verte', desc: 'Trouvé en Amphi A sur un banc, écran intact, fond d’écran montagne.', category: 'electronics', city: 'Amphi A', date: '2026-11-20', views: 342, img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80&auto=format&fit=crop' },
  { id: 2, title: 'Trousseau de 4 clés + porte-clés tour Eiffel', desc: 'Trouvé en Amphi B, rangée du fond. Anneau métallique avec badge bleu.', category: 'accessories', city: 'Amphi B', date: '2026-11-18', views: 198, img: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80&auto=format&fit=crop' },
  { id: 3, title: 'Sac à dos Herschel gris', desc: 'Oublié à la Bibliothèque, table 12. Contient carnet et gourde.', category: 'clothing', city: 'Bibliothèque', date: '2026-11-15', views: 276, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop' },
  { id: 4, title: 'Passeport + portefeuille cuir', desc: 'Découvert au Secrétariat. Documents à réclamer avec pièce d’identité.', category: 'documents', city: 'Secrétariat', date: '2026-11-22', views: 512, img: 'https://images.unsplash.com/photo-1620101332349-7b0dd39cbd4e?w=800&q=80&auto=format&fit=crop' },
  { id: 5, title: 'Montre Seiko automatique', desc: 'Trouvée dans la Cour principale, près des bancs. Bracelet acier, fonctionne.', category: 'accessories', city: 'Cour principale', date: '2026-10-28', views: 429, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80&auto=format&fit=crop' },
  { id: 6, title: 'Vélo Décathlon Riverside bleu', desc: 'Attaché sans antivol depuis 5 jours au Parking. Gardé au local objets trouvés.', category: 'sports', city: 'Parking', date: '2026-11-10', views: 187, img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&q=80&auto=format&fit=crop' },
  { id: 7, title: 'Casque Sony WH-1000XM5 noir', desc: 'Oublié à la Cafétéria, table près du comptoir. Housse incluse.', category: 'electronics', city: 'Cafétéria', date: '2026-11-19', views: 264, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop' },
  { id: 8, title: 'Doudou lapin beige — enfant', desc: 'Trouvé au Gymnase, gradins côté entrée. Urgent : enfant inconsolable.', category: 'pets', city: 'Gymnase', date: '2026-11-23', views: 631, img: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&q=80&auto=format&fit=crop' },
  { id: 9, title: 'MacBook Air 13” + housse', desc: 'Découvert en Salle TD 101. Nécessite preuve d’achat pour réclamation.', category: 'electronics', city: 'Salle TD 101', date: '2026-11-05', views: 845, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80&auto=format&fit=crop' },
  { id: 10, title: 'Veste en cuir marron (M)', desc: 'Oubliée à la Résidence universitaire, hall B. Poche intérieure avec ticket de laverie.', category: 'clothing', city: 'Résidence universitaire', date: '2026-10-20', views: 142, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop' },
  { id: 11, title: 'Alliance or gravée « L & M »', desc: 'Trouvée au Laboratoire, paillasse n°3. Remise uniquement avec description précise.', category: 'accessories', city: 'Laboratoire', date: '2026-11-12', views: 723, img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80&auto=format&fit=crop' },
  { id: 12, title: 'Skateboard + sac de sport', desc: 'Oublié en Salle TP, près des casiers. Planche quasi neuve.', category: 'sports', city: 'Salle TP', date: '2026-11-21', views: 98, img: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=800&q=80&auto=format&fit=crop' }
];
const lostItems = [
  { id: 101, title: 'Perdu : AirPods Pro + boîtier blanc', desc: 'Perdus en Amphi A après le cours de 10h. Boîtier gravé initiales L.M.', category: 'electronics', city: 'Amphi A', date: '2026-11-21', views: 214, img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop' },
  { id: 102, title: 'Perdu : cartable cuir + clés USB', desc: 'Oublié en Bibliothèque, espace silence 2e étage. Contient cours L3 droit.', category: 'documents', city: 'Bibliothèque', date: '2026-11-19', views: 176, img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80&auto=format&fit=crop' },
  { id: 103, title: 'Perdues : carte étudiante + carte Navigo', desc: 'Perdue à la Cafétéria entre 12h et 13h. Nom : S. Benali.', category: 'documents', city: 'Cafétéria', date: '2026-11-22', views: 389, img: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80&auto=format&fit=crop' },
  { id: 104, title: 'Perdu : blouson jean Levi’s (S)', desc: 'Oublié en Amphi B, rangée 5. Poche avec ticket BU et écouteurs.', category: 'clothing', city: 'Amphi B', date: '2026-11-17', views: 132, img: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=800&q=80&auto=format&fit=crop' },
  { id: 105, title: 'Perdues : lunettes Ray-Ban rondes', desc: 'Perdues Cour principale, près de la fontaine. Étui marron.', category: 'accessories', city: 'Cour principale', date: '2026-11-14', views: 245, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80&auto=format&fit=crop' },
  { id: 106, title: 'Perdu : iPad 10 + stylet bleu', desc: 'Oublié en Salle TD 101. Fond verrouillé avec photo de chat roux.', category: 'electronics', city: 'Salle TD 101', date: '2026-11-11', views: 468, img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop' },
  { id: 107, title: 'Perdu : ballon de basket Molten', desc: 'Oublié au Gymnase, vestiaire 2. Marqué au feutre : KEVIN STAPS.', category: 'sports', city: 'Gymnase', date: '2026-11-20', views: 89, img: 'https://images.unsplash.com/photo-1519861531472-704ec1e1c5a2?w=800&q=80&auto=format&fit=crop' },
  { id: 108, title: 'Perdu : portefeuille tissu + photo famille', desc: 'Perdu au Parking, vers 18h. Contient 20€ et carte CROUS.', category: 'accessories', city: 'Parking', date: '2026-11-16', views: 301, img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80&auto=format&fit=crop' },
  { id: 109, title: 'Perdue : trottinette Xiaomi grise', desc: 'Volée/perdue devant la Résidence universitaire, hall A. Antivol coupé.', category: 'sports', city: 'Résidence universitaire', date: '2026-11-09', views: 523, img: 'https://images.unsplash.com/photo-1604868189265-219ba7bf7ea9?w=800&q=80&auto=format&fit=crop' },
  { id: 110, title: 'Perdu : chat tigré « Nala »', desc: 'Échappée près du Laboratoire. Porte collier rouge, très craintive.', category: 'pets', city: 'Laboratoire', date: '2026-11-23', views: 812, img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80&auto=format&fit=crop' },
  { id: 111, title: 'Perdu : classeur TP chimie + blouse', desc: 'Oublié en Salle TP, paillasse 6. Indispensable pour examen jeudi.', category: 'documents', city: 'Salle TP', date: '2026-11-18', views: 154, img: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800&q=80&auto=format&fit=crop' },
  { id: 112, title: 'Perdu : écharpe tricotée bordeaux', desc: 'Perdue au Secrétariat en déposant un dossier. Fait main.', category: 'clothing', city: 'Secrétariat', date: '2026-11-13', views: 97, img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80&auto=format&fit=crop' }
];
const state = { mode: 'found', search: '', category: '', city: '', dateFrom: '', dateTo: '', sort: 'recent', page: 1 };
const PER_PAGE = 6;
const $ = (id) => document.getElementById(id);
const grid = () => $('results-grid');
const isLost = () => state.mode === 'lost';
const currentDataset = () => (isLost() ? lostItems : foundItems);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const catLabel = (id) => ((CATEGORIES.find((c) => c.id === id) || {}).label || id);
const catColor = (id) => ((CATEGORIES.find((c) => c.id === id) || {}).color || '#15803d');
const fmtDate = (iso) => { try { return new Date(String(iso) + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { console.warn('[FoundIt] fmtDate failed:', e); return String(iso); } };
const detailUrl = (id) => '/declarer?id=' + encodeURIComponent(String(id)) + '&mode=' + (isLost() ? 'lost' : 'found');
function safeIcons() { try { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); } catch (e) { console.warn('[FoundIt] lucide failed:', e); } }
function declarerExists() { return false; }
function goToDeclarerOrModal(id, href) {
  try { void href; void declarerExists(); openModal(Number(id)); }
  catch (e) { console.error('[FoundIt] modal fallback failed:', e); try { openModal(Number(id)); } catch (e2) { console.error('[FoundIt] openModal retry failed:', e2); } }
}
function getViewMode() {
  try {
    let v = null;
    try { v = localStorage.getItem(VIEW_KEY); } catch (e) { console.warn('[FoundIt] read viewMode failed:', e); v = null; }
    if (v === 'list' || v === 'grid') return v;
  } catch (e) { console.warn('[FoundIt] getViewMode failed:', e); }
  try { if (viewMode === 'list' || viewMode === 'grid') return viewMode; } catch (e) { console.warn(e); }
  return 'grid';
}
function applyViewMode() {
  try {
    const mode = getViewMode();
    try { viewMode = mode; } catch (e) { console.warn(e); }
    const g = grid();
    let gb = null; let lb = null;
    try { gb = $('view-grid-btn'); } catch (e) { console.warn(e); gb = null; }
    try { lb = $('view-list-btn'); } catch (e) { console.warn(e); lb = null; }
    const isList = mode === 'list';
    try { if (g) g.classList.toggle('list-view', isList); } catch (e) { console.warn('[FoundIt] toggle list-view failed:', e); }
    try { if (gb) { gb.setAttribute('aria-pressed', isList ? 'false' : 'true'); gb.classList.toggle('view-active', !isList); gb.classList.toggle('opacity-50', isList); } } catch (e) { console.warn(e); }
    try { if (lb) { lb.setAttribute('aria-pressed', isList ? 'true' : 'false'); lb.classList.toggle('view-active', isList); lb.classList.toggle('opacity-50', !isList); } } catch (e) { console.warn(e); }
  } catch (e) { console.warn('[FoundIt] applyViewMode failed:', e); }
}
function setViewMode(mode, opts) {
  try {
    if (mode !== 'grid' && mode !== 'list') { console.warn('[FoundIt] setViewMode invalid:', mode); return; }
    try { viewMode = mode; } catch (e) { console.warn(e); }
    try { localStorage.setItem(VIEW_KEY, mode); } catch (e) { console.warn('[FoundIt] persist viewMode failed:', e); }
    try { applyViewMode(); } catch (e) { console.warn('[FoundIt] apply after set failed:', e); }
    if (!opts || !opts.silent) { try { showToast(mode === 'list' ? 'Vue liste activée' : 'Vue grille activée'); } catch (e) { console.warn(e); } }
  } catch (e) { console.error('[FoundIt] setViewMode failed:', e); }
}
function getFiltered() {
  try {
    const q = (state.search || '').trim().toLowerCase();
    const out = currentDataset().filter((it) => {
      if (!it) return false;
      if (q && !((it.title || '').toLowerCase().includes(q) || (it.desc || '').toLowerCase().includes(q) || (it.city || '').toLowerCase().includes(q))) return false;
      if (state.category && it.category !== state.category) return false;
      if (state.city && it.city !== state.city) return false;
      if (state.dateFrom && String(it.date || '') < state.dateFrom) return false;
      if (state.dateTo && String(it.date || '') > state.dateTo) return false;
      return true;
    });
    if (state.sort === 'recent') out.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    else if (state.sort === 'oldest') out.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    else if (state.sort === 'views') out.sort((a, b) => (b.views || 0) - (a.views || 0));
    return out;
  } catch (e) { console.error('[FoundIt] getFiltered failed:', e); try { return [...currentDataset()]; } catch (e2) { console.error(e2); return []; } }
}
function syncModeTabs() {
  try {
    let tf = null; let tl = null; let cf = null; let cl = null;
    try { tf = $('tab-found'); } catch (e) { console.warn(e); }
    try { tl = $('tab-lost'); } catch (e) { console.warn(e); }
    try { cf = $('count-found'); } catch (e) { console.warn(e); }
    try { cl = $('count-lost'); } catch (e) { console.warn(e); }
    if (cf) { try { cf.textContent = String(foundItems.length); cf.setAttribute('aria-label', foundItems.length + ' objets trouvés'); } catch (e) { console.warn(e); } }
    if (cl) { try { cl.textContent = String(lostItems.length); cl.setAttribute('aria-label', lostItems.length + ' objets perdus'); } catch (e) { console.warn(e); } }
    const pairs = [[tl, 'lost'], [tf, 'found']];
    pairs.forEach(([el, mode]) => {
      try {
        if (!el) return;
        const active = state.mode === mode;
        el.classList.toggle('active', active);
        el.setAttribute('aria-selected', active ? 'true' : 'false');
        el.setAttribute('tabindex', '0');
      } catch (e) { console.warn('[FoundIt] tab sync failed:', e); }
    });
    try { const g = grid(); if (g) g.setAttribute('aria-labelledby', 'page-title'); } catch (e) { console.warn(e); }
  } catch (e) { console.warn('[FoundIt] syncModeTabs failed:', e); }
}
function syncBlueSearch() {
  try {
    let ti = null; let ts = null; let si = null; let ss = null;
    try { ti = $('title-search-input'); } catch (e) { console.warn(e); }
    try { ts = $('title-sort-select'); } catch (e) { console.warn(e); }
    try { si = $('search-input'); } catch (e) { console.warn(e); }
    try { ss = $('sort-select'); } catch (e) { console.warn(e); }
    try { if (ti && si && document.activeElement !== ti && ti.value !== (state.search || '')) ti.value = state.search || ''; } catch (e) { console.warn(e); }
    try { if (si && ti && document.activeElement !== si && si.value !== (state.search || '')) si.value = state.search || ''; } catch (e) { console.warn(e); }
    try { if (ts && document.activeElement !== ts && ts.value !== state.sort) ts.value = state.sort; } catch (e) { console.warn(e); }
    try { if (ss && document.activeElement !== ss && ss.value !== state.sort) ss.value = state.sort; } catch (e) { console.warn(e); }
  } catch (e) { console.warn('[FoundIt] syncBlueSearch failed:', e); }
}
function syncModeTexts() {
  let n = 0;
  try { n = getFiltered().length; } catch (e) { console.error('[FoundIt] count failed:', e); try { n = currentDataset().length; } catch (e2) { console.error(e2); n = 0; } }
  const lost = isLost();
  try {
    let titleEl = null; let pillEl = null; let rc = null; let bc = null;
    try { titleEl = $('page-title'); } catch (e) { console.warn(e); }
    try { pillEl = $('hero-count'); } catch (e) { console.warn(e); }
    try { rc = $('result-count'); } catch (e) { console.warn(e); }
    try { bc = $('breadcrumb-current'); } catch (e) { console.warn(e); }
    if (titleEl) { try { titleEl.textContent = lost ? 'Objets Perdus' : 'Objets Trouvés'; } catch (e) { console.warn(e); } }
    if (pillEl) { try { pillEl.textContent = n + ' résultat' + (n > 1 ? 's' : ''); } catch (e) { console.warn(e); } }
    if (bc) { try { bc.textContent = lost ? 'Objets Perdus' : 'Objets Trouvés'; } catch (e) { console.warn(e); } }
    if (rc) { try { rc.innerHTML = '<strong class="text-neutral-900">' + n + '</strong> ' + (lost ? 'objet' + (n > 1 ? 's' : '') + ' perdu' + (n > 1 ? 's' : '') : 'objet' + (n > 1 ? 's' : '') + ' trouvé' + (n > 1 ? 's' : '')); } catch (e) { console.warn(e); } }
    try { const et = $('empty-title'); if (et) et.textContent = lost ? 'Aucun objet perdu déclaré' : 'Aucun objet trouvé'; } catch (e) { console.warn(e); }
    try { const ed = $('empty-desc'); if (ed) ed.textContent = lost ? 'Aucune annonce ne correspond. Élargissez vos critères ou déclarez votre perte.' : 'Essayez d’élargir vos critères : retirez un filtre, changez de lieu ou modifiez les dates.'; } catch (e) { console.warn(e); }
    try {
      const ti = $('title-search-input'); const si = $('search-input');
      const ph = lost ? 'Rechercher parmi les objets perdus…' : 'Rechercher parmi les objets trouvés…';
      if (ti) ti.setAttribute('placeholder', ph);
      if (si) si.setAttribute('placeholder', lost ? 'Rechercher un objet perdu : Amphi A, iPad, lunettes…' : 'Rechercher : Amphi A, bibliothèque, clés, sac…');
    } catch (e) { console.warn(e); }
    try {
      const dateLabel = $('date-label');
      if (dateLabel) dateLabel.innerHTML = lost ? '<i data-lucide="calendar" class="w-3.5 h-3.5"></i> Date de perte' : '<i data-lucide="calendar" class="w-3.5 h-3.5"></i> Date de découverte';
    } catch (e) { console.warn(e); }
    try { syncBlueSearch(); } catch (e) { console.warn(e); }
    try { safeIcons(); } catch (e) { console.warn(e); }
  } catch (e) { console.error('[FoundIt] syncModeTexts failed:', e); }
}
function cardHTML(it, idx) {
  const lost = isLost();
  const href = detailUrl(it.id);
  return (
    '<article class="item-card" style="animation-delay:' + Math.min(idx * 60, 300) + 'ms">' +
    '<div class="card-media"><img src="' + esc(it.img) + '" alt="' + esc(it.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\'">' +
    '<span class="badge-trouve' + (lost ? ' badge-perdu' : '') + '"><i data-lucide="' + (lost ? 'search' : 'badge-check') + '" class="w-3 h-3"></i> ' + (lost ? 'PERDU' : 'TROUVÉ') + '</span>' +
    '<span class="views-pill"><i data-lucide="eye" class="w-3 h-3"></i> ' + esc(it.views) + '</span></div>' +
    '<div class="card-body"><span class="card-cat" style="color:' + esc(catColor(it.category)) + '">● ' + esc(catLabel(it.category)) + '</span>' +
    '<h3 class="card-title">' + esc(it.title) + '</h3><p class="card-desc">' + esc(it.desc) + '</p>' +
    '<div class="card-meta"><span><i data-lucide="map-pin"></i> ' + esc(it.city) + '</span><span><i data-lucide="calendar"></i> ' + esc(fmtDate(it.date)) + '</span></div>' +
    '<div class="card-foot"><span class="text-xs font-semibold text-neutral-400 inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ' + esc(it.city) + '</span>' +
    '<a class="card-link" href="' + esc(href) + '" data-detail="' + esc(it.id) + '">Voir les détails <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>' +
    '</div></div></article>'
  );
}
function renderActivePills() {
  let box = null;
  try { box = $('active-filters'); } catch (e) { console.warn(e); return; }
  if (!box) return;
  try {
    const pills = [];
    if (state.search) pills.push({ k: 'search', l: '« ' + state.search + ' »' });
    if (state.category) pills.push({ k: 'category', l: catLabel(state.category) });
    if (state.city) pills.push({ k: 'city', l: state.city });
    if (state.dateFrom || state.dateTo) pills.push({ k: 'date', l: (state.dateFrom || '…') + ' → ' + (state.dateTo || '…') });
    box.innerHTML = pills.map((p) => '<span class="pill">' + esc(p.l) + '<button type="button" data-clear="' + p.k + '" aria-label="Retirer le filtre ' + esc(p.l) + '"><i data-lucide="x" class="w-3 h-3"></i></button></span>').join('');
    box.querySelectorAll('[data-clear]').forEach((b) => b.addEventListener('click', () => {
      try {
        const k = b.getAttribute('data-clear');
        if (k === 'search') { state.search = ''; try { const si = $('search-input'); if (si) si.value = ''; } catch (e) { console.warn(e); } try { const ti = $('title-search-input'); if (ti) ti.value = ''; } catch (e) { console.warn(e); } }
        if (k === 'category') { state.category = ''; try { syncCategories(); } catch (e) { console.warn(e); } }
        if (k === 'city') { state.city = ''; try { const cs = $('city-select'); if (cs) cs.value = ''; } catch (e) { console.warn(e); } try { const hc = $('header-city'); if (hc) hc.value = ''; } catch (e) { console.warn(e); } }
        if (k === 'date') { state.dateFrom = ''; state.dateTo = ''; try { const df = $('date-from'); if (df) df.value = ''; } catch (e) { console.warn(e); } try { const dt = $('date-to'); if (dt) dt.value = ''; } catch (e) { console.warn(e); } try { document.querySelectorAll('[data-range]').forEach((x) => x.classList.remove('active')); } catch (e) { console.warn(e); } }
        state.page = 1; render();
      } catch (e) { console.error('[FoundIt] clear pill failed:', e); }
    }));
    safeIcons();
  } catch (e) { console.warn('[FoundIt] renderActivePills failed:', e); }
}
function renderPagination(total) {
  let nav = null;
  try { nav = $('pagination'); } catch (e) { console.warn(e); return; }
  if (!nav) return;
  try {
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (state.page > pages) state.page = pages;
    if (state.page < 1) state.page = 1;
    if (total <= PER_PAGE) { nav.innerHTML = ''; return; }
    let html = '<button type="button" class="page-btn" data-page="prev"' + (state.page === 1 ? ' disabled' : '') + ' aria-label="Page précédente"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>';
    for (let p = 1; p <= pages; p++) html += '<button type="button" class="page-btn' + (p === state.page ? ' active' : '') + '" data-page="' + p + '" aria-label="Page ' + p + '"' + (p === state.page ? ' aria-current="page"' : '') + '>' + p + '</button>';
    html += '<button type="button" class="page-btn" data-page="next"' + (state.page === pages ? ' disabled' : '') + ' aria-label="Page suivante"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>';
    nav.innerHTML = html;
    nav.querySelectorAll('[data-page]').forEach((b) => b.addEventListener('click', () => {
      try {
        const v = b.getAttribute('data-page');
        if (v === 'prev' && state.page > 1) state.page--;
        else if (v === 'next' && state.page < pages) state.page++;
        else if (!isNaN(Number(v))) state.page = Number(v);
        render();
        try { const g = grid(); if (g && g.scrollIntoView) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e2) { console.warn('[FoundIt] scroll failed:', e2); }
      } catch (e) { console.error('[FoundIt] pagination click failed:', e); }
    }));
    safeIcons();
  } catch (e) { console.error('[FoundIt] renderPagination failed:', e); }
}
function showLoading() { try { let ld = null; try { ld = $('loading'); } catch (e) { console.warn(e); } let g = null; try { g = grid(); } catch (e) { console.warn(e); } if (ld) { ld.hidden = false; ld.setAttribute('aria-hidden', 'false'); } if (g) g.setAttribute('aria-busy', 'true'); } catch (e) { console.warn('[FoundIt] showLoading failed:', e); } }
function hideLoading() { try { let ld = null; try { ld = $('loading'); } catch (e) { console.warn(e); } let g = null; try { g = grid(); } catch (e) { console.warn(e); } if (ld) { ld.hidden = true; ld.setAttribute('aria-hidden', 'true'); } if (g) g.setAttribute('aria-busy', 'false'); } catch (e) { console.warn('[FoundIt] hideLoading failed:', e); } }
function render() {
  let g = null; let emptyEl = null; let errEl = null;
  try { g = grid(); } catch (e) { console.warn(e); }
  try { emptyEl = $('empty-state'); } catch (e) { console.warn(e); }
  try { errEl = $('error-state'); } catch (e) { console.warn(e); }
  if (!g) { try { hideLoading(); } catch (e) { console.warn(e); } return; }
  try {
    try { syncModeTabs(); } catch (e) { console.warn(e); }
    try { syncModeTexts(); } catch (e) { console.warn(e); }
    const filtered = getFiltered();
    try { refreshCategoryCounts(); } catch (e) { console.warn(e); }
    const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    if (state.page < 1) state.page = 1;
    const slice = filtered.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    if (errEl) { try { errEl.hidden = true; } catch (e) { console.warn(e); } }
    const isEmpty = filtered.length === 0;
    if (emptyEl) { try { emptyEl.hidden = !isEmpty; } catch (e) { console.warn(e); } }
    try { g.hidden = isEmpty; } catch (e) { console.warn(e); }
    try { g.innerHTML = slice.map(cardHTML).join(''); } catch (e) { console.error('[FoundIt] grid inject failed:', e); }
    try { renderPagination(filtered.length); } catch (e) { console.warn(e); }
    try { renderActivePills(); } catch (e) { console.warn(e); }
    try { bindDetailButtons(); } catch (e) { console.warn(e); }
    try { applyViewMode(); } catch (e) { console.warn(e); }
    try { safeIcons(); } catch (e) { console.warn(e); }
  } catch (e) {
    console.error('[FoundIt] render failed:', e);
    try { if (emptyEl) emptyEl.hidden = true; if (errEl) errEl.hidden = false; if (g) { g.innerHTML = ''; g.hidden = true; } } catch (e2) { console.error(e2); }
  } finally { try { hideLoading(); } catch (e) { console.warn(e); } }
}
function renderWithLoading() {
  try {
    let emptyEl = null; let errEl = null; let g = null;
    try { emptyEl = $('empty-state'); } catch (e) { console.warn(e); }
    try { errEl = $('error-state'); } catch (e) { console.warn(e); }
    try { g = grid(); } catch (e) { console.warn(e); }
    if (errEl) { try { errEl.hidden = true; } catch (e) { console.warn(e); } }
    if (emptyEl) { try { emptyEl.hidden = true; } catch (e) { console.warn(e); } }
    try { showLoading(); } catch (e) { console.warn(e); }
    if (g) { try { g.innerHTML = ''; } catch (e) { console.warn(e); } }
    setTimeout(() => { try { render(); } catch (e) { console.error('[FoundIt] delayed render failed:', e); } finally { try { hideLoading(); } catch (e2) { console.warn(e2); } } }, 280);
  } catch (e) { console.error('[FoundIt] renderWithLoading setup failed:', e); try { hideLoading(); } catch (e2) { console.warn(e2); } }
}
function setMode(mode) {
  if (mode !== 'found' && mode !== 'lost') { console.warn('[FoundIt] setMode invalid:', mode); return; }
  if (state.mode === mode) return;
  state.mode = mode; state.page = 1;
  try { syncModeTabs(); } catch (e) { console.warn(e); }
  try { refreshCategoryCounts(); } catch (e) { console.warn('[FoundIt] counts failed:', e); }
  try { renderWithLoading(); } catch (e) { console.error(e); }
  try { showToast(mode === 'lost' ? 'Objets perdus affichés' : 'Objets trouvés affichés'); } catch (e) { console.warn(e); }
}
function syncCategories() {
  try {
    document.querySelectorAll('#category-list .cat-row').forEach((b) => {
      try {
        const active = b.getAttribute('data-cat') === state.category;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      } catch (e) { console.warn(e); }
    });
  } catch (e) { console.warn('[FoundIt] syncCategories failed:', e); }
}
function buildFilters() {
  try {
    let citySel = null; let headerCity = null; let list = null;
    try { citySel = $('city-select'); } catch (e) { console.warn(e); }
    try { headerCity = $('header-city'); } catch (e) { console.warn(e); }
    try { list = $('category-list'); } catch (e) { console.warn(e); }
    [citySel, headerCity].filter(Boolean).forEach((sel) => {
      try {
        const current = sel.value || '';
        sel.innerHTML = '<option value="">Tous les lieux</option>';
        [...FACULTY_PLACES].forEach((c) => { const o = document.createElement('option'); o.value = c; o.textContent = c; sel.appendChild(o); });
        sel.value = current;
      } catch (e) { console.warn('[FoundIt] city options failed:', e); }
    });
    if (!list) return;
    const counts = {};
    try { currentDataset().forEach((i) => { counts[i.category] = (counts[i.category] || 0) + 1; }); } catch (e) { console.warn('[FoundIt] counts failed:', e); }
    try { list.innerHTML = CATEGORIES.map((c) => '<button type="button" class="cat-row" data-cat="' + c.id + '" aria-pressed="false"><span class="cat-dot" style="background:' + c.color + '"></span> ' + esc(c.label) + '<span class="count">' + (counts[c.id] || 0) + '</span></button>').join(''); } catch (e) { console.error(e); }
    try {
      list.querySelectorAll('.cat-row').forEach((b) => b.addEventListener('click', () => {
        try { const v = b.getAttribute('data-cat'); state.category = state.category === v ? '' : v; state.page = 1; syncCategories(); renderWithLoading(); }
        catch (e) { console.error('[FoundIt] category click failed:', e); }
      }));
    } catch (e) { console.warn(e); }
    try { syncCategories(); } catch (e) { console.warn(e); }
  } catch (e) { console.error('[FoundIt] buildFilters failed:', e); }
}
function refreshCategoryCounts() {
  const counts = {};
  try { currentDataset().forEach((i) => { counts[i.category] = (counts[i.category] || 0) + 1; }); } catch (e) { console.warn('[FoundIt] counts failed:', e); }
  try {
    document.querySelectorAll('#category-list .cat-row').forEach((b) => {
      try { const el = b.querySelector('.count'); if (el) el.textContent = String(counts[b.getAttribute('data-cat')] || 0); } catch (e) { console.warn(e); }
    });
  } catch (e) { console.warn('[FoundIt] refreshCategoryCounts DOM failed:', e); }
}
function syncStateFromDOM() {
  try {
    let ti = null; let si = null; let hc = null; let cs = null; let df = null; let dt = null; let tss = null; let ss = null;
    try { ti = $('title-search-input'); } catch (e) { console.warn(e); }
    try { si = $('search-input'); } catch (e) { console.warn(e); }
    try { hc = $('header-city'); } catch (e) { console.warn(e); }
    try { cs = $('city-select'); } catch (e) { console.warn(e); }
    try { df = $('date-from'); } catch (e) { console.warn(e); }
    try { dt = $('date-to'); } catch (e) { console.warn(e); }
    try { tss = $('title-sort-select'); } catch (e) { console.warn(e); }
    try { ss = $('sort-select'); } catch (e) { console.warn(e); }
    if (ti) state.search = ti.value || '';
    else if (si) state.search = si.value || '';
    if (si && ti) { try { si.value = state.search; } catch (e) { console.warn(e); } }
    if (cs && cs.value) state.city = cs.value;
    else if (hc) state.city = hc.value || '';
    if (df) state.dateFrom = df.value || '';
    if (dt) state.dateTo = dt.value || '';
    if (tss && tss.value) state.sort = tss.value;
    else if (ss && ss.value) state.sort = ss.value;
    if (ss && tss) { try { ss.value = state.sort; } catch (e) { console.warn(e); } }
  } catch (e) { console.warn('[FoundIt] syncStateFromDOM failed:', e); }
}
function openSidebar() { try { let sb = null; let ov = null; let cb = null; try { sb = $('filters-sidebar'); } catch (e) { console.warn(e); } try { ov = $('sidebar-overlay'); } catch (e) { console.warn(e); } try { cb = $('close-sidebar'); } catch (e) { console.warn(e); } if (sb) { sb.classList.add('open'); sb.setAttribute('aria-modal', 'true'); } if (ov) ov.hidden = false; if (cb) cb.focus(); } catch (e) { console.warn('[FoundIt] openSidebar failed:', e); } }
function closeSidebar() { try { let sb = null; let ov = null; try { sb = $('filters-sidebar'); } catch (e) { console.warn(e); } try { ov = $('sidebar-overlay'); } catch (e) { console.warn(e); } if (sb) { sb.classList.remove('open'); sb.setAttribute('aria-modal', 'false'); } if (ov) ov.hidden = true; } catch (e) { console.warn('[FoundIt] closeSidebar failed:', e); } }
function showToast(msg) {
  let t = null;
  try { t = $('toast'); } catch (e) { console.warn(e); return; }
  if (!t) return;
  try {
    t.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4"></i> ' + esc(msg);
    t.hidden = false; safeIcons();
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { try { t.hidden = true; } catch (e) { console.warn(e); } }, 2600);
  } catch (e) { console.warn('[FoundIt] showToast failed:', e); }
}
function bindDetailButtons() {
  let g = null;
  try { g = grid(); } catch (e) { console.warn(e); return; }
  if (!g) return;
  try {
    g.querySelectorAll('a.card-link[data-detail]').forEach((a) => {
      a.addEventListener('click', (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const id = a.getAttribute('data-detail');
        const href = a.getAttribute('href') || detailUrl(id);
        goToDeclarerOrModal(id, href);
      });
    });
  } catch (e) { console.warn('[FoundIt] bindDetailButtons failed:', e); }
}
let lastFocused = null;
function openModal(id) {
  let it = null;
  try { it = currentDataset().find((x) => x.id === Number(id)); } catch (e) { console.error('[FoundIt] lookup failed:', e); return; }
  if (!it) { console.warn('[FoundIt] item not found', id); return; }
  try { it.views += 1; } catch (e) { console.warn('[FoundIt] views failed:', e); }
  const lost = isLost();
  let body = null; let overlay = null;
  try { body = $('modal-body'); } catch (e) { console.error(e); return; }
  try { overlay = $('modal-overlay'); } catch (e) { console.error(e); return; }
  if (!body || !overlay) { console.error('[FoundIt] modal DOM missing'); return; }
  const href = detailUrl(it.id);
  try { lastFocused = document.activeElement; } catch (e) { console.warn(e); lastFocused = null; }
  try {
    body.innerHTML =
      '<img class="hero-img" src="' + esc(it.img) + '" alt="' + esc(it.title) + '" onerror="this.onerror=null;this.style.display=\'none\'">' +
      '<div class="p-6"><div class="flex flex-wrap gap-2 mb-3">' +
      '<span class="badge-trouve' + (lost ? ' badge-perdu' : '') + '" style="position:static">' + (lost ? 'PERDU' : 'TROUVÉ') + '</span>' +
      '<span class="chip-sm" style="background:#f0fdf4;border-color:#bbf7d0;color:#166534">' + esc(catLabel(it.category)) + '</span>' +
      '<span class="chip-sm" style="background:#fff7ed;border-color:#fed7aa;color:#c2410c">' + esc(it.city) + '</span></div>' +
      '<h2 id="modal-title" class="text-xl font-extrabold text-neutral-900" tabindex="-1">' + esc(it.title) + '</h2>' +
      '<p class="text-sm text-neutral-500 mt-2 flex flex-wrap gap-x-4 gap-y-1"><span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ' + esc(it.city) + '</span>' +
      '<span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ' + esc(fmtDate(it.date)) + '</span>' +
      '<span class="inline-flex items-center gap-1"><i data-lucide="eye" class="w-3.5 h-3.5"></i> ' + esc(it.views) + ' vues</span></p>' +
      '<p class="text-[15px] text-neutral-600 leading-relaxed mt-3">' + esc(it.desc) + '</p>' +
      '<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-4 text-[13px] text-amber-900 flex gap-2"><i data-lucide="shield-alert" class="w-4 h-4 shrink-0 mt-0.5"></i><span>' + (lost ? 'Vous avez retrouvé cet objet ? Contactez son propriétaire via le bureau des objets trouvés.' : 'Pour réclamer, présentez-vous au bureau avec votre carte étudiante et une preuve.') + '</span></div>' +
      '<div class="flex gap-2 mt-5"><a id="modal-claim" class="btn-primary flex-1 justify-center" href="' + esc(href) + '" data-detail="' + esc(it.id) + '"><i data-lucide="' + (lost ? 'phone' : 'hand-heart') + '" class="w-4 h-4"></i> ' + (lost ? 'J’ai trouvé cet objet — contacter' : 'C’est mon objet — réclamer') + '</a>' +
      '<button id="modal-share" type="button" class="btn-outline" aria-label="Partager"><i data-lucide="share-2" class="w-4 h-4"></i></button></div></div>';
  } catch (e) { console.error('[FoundIt] modal inject failed:', e); return; }
  try { overlay.hidden = false; } catch (e) { console.warn(e); }
  try { document.body.style.overflow = 'hidden'; } catch (e) { console.warn(e); }
  try { safeIcons(); } catch (e) { console.warn(e); }
  try { const closeBtn = $('modal-close'); if (closeBtn) closeBtn.focus(); } catch (e) { console.warn(e); }
  try {
    const claim = $('modal-claim');
    if (claim) claim.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const chref = claim.getAttribute('href') || href;
      const cid = claim.getAttribute('data-detail') || String(it.id);
      goToDeclarerOrModal(cid, chref);
    });
  } catch (e) { console.warn(e); }
  try {
    const share = $('modal-share');
    if (share) share.addEventListener('click', () => showToast('Lien copié dans le presse-papiers.'));
  } catch (e) { console.warn(e); }
}
function closeModal() { try { let ov = null; try { ov = $('modal-overlay'); } catch (e) { console.warn(e); } if (ov) ov.hidden = true; try { document.body.style.overflow = ''; } catch (e) { console.warn(e); } if (lastFocused && lastFocused.focus) { try { lastFocused.focus(); } catch (e) { console.warn(e); } } lastFocused = null; } catch (e) { console.warn('[FoundIt] closeModal failed:', e); } }
document.addEventListener('DOMContentLoaded', () => {
  try { viewMode = getViewMode(); } catch (e) { console.warn('[FoundIt] init viewMode failed:', e); viewMode = 'grid'; }
  try { buildFilters(); } catch (e) { console.error('[FoundIt] buildFilters init failed:', e); }
  try { syncModeTabs(); } catch (e) { console.error(e); }
  try { render(); } catch (e) { console.error('[FoundIt] init render failed:', e); }
  finally { try { hideLoading(); } catch (e) { console.warn(e); } }
  try { applyViewMode(); } catch (e) { console.warn(e); }
  try {
    let gb = null; let lb = null;
    try { gb = $('view-grid-btn'); } catch (e) { console.warn(e); }
    try { lb = $('view-list-btn'); } catch (e) { console.warn(e); }
    if (gb) gb.addEventListener('click', () => { try { setViewMode('grid'); } catch (e) { console.error('[FoundIt] grid btn failed:', e); } });
    if (lb) lb.addEventListener('click', () => { try { setViewMode('list'); } catch (e) { console.error('[FoundIt] list btn failed:', e); } });
  } catch (e) { console.warn('[FoundIt] view toggle bind failed:', e); }
  try {
    document.querySelectorAll('#mode-tabs [data-mode]').forEach((b) => {
      b.addEventListener('click', () => setMode(b.getAttribute('data-mode')));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const tabs = Array.from(document.querySelectorAll('#mode-tabs [data-mode]'));
          const idx = tabs.indexOf(b);
          let ni = e.key === 'ArrowRight' ? idx + 1 : idx - 1;
          if (ni < 0) ni = tabs.length - 1;
          if (ni >= tabs.length) ni = 0;
          const nel = tabs[ni];
          if (nel) { setMode(nel.getAttribute('data-mode')); nel.focus(); }
        }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMode(b.getAttribute('data-mode')); }
      });
    });
  } catch (e) { console.warn(e); }
  let debounce;
  const wireSearch = (el) => {
    if (!el) return;
    el.addEventListener('input', (e) => {
      clearTimeout(debounce);
      const v = e.target.value;
      debounce = setTimeout(() => {
        try {
          state.search = v;
          let ti = null; let si = null;
          try { ti = $('title-search-input'); } catch (err) { console.warn(err); }
          try { si = $('search-input'); } catch (err) { console.warn(err); }
          if (ti && ti !== e.target && ti.value !== v) ti.value = v;
          if (si && si !== e.target && si.value !== v) si.value = v;
        } catch (err) { console.warn(err); }
        state.page = 1; render();
      }, 220);
    });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); try { const tb = $('title-apply-btn'); if (tb) tb.click(); } catch (err) { console.warn(err); } } });
  };
  try { wireSearch($('title-search-input')); } catch (e) { console.warn(e); }
  try { wireSearch($('search-input')); } catch (e) { console.warn(e); }
  try {
    const titleSort = $('title-sort-select');
    if (titleSort) titleSort.addEventListener('change', (e) => { try { state.sort = e.target.value; state.page = 1; const ss = $('sort-select'); if (ss) ss.value = state.sort; render(); } catch (err) { console.warn(err); } });
  } catch (e) { console.warn(e); }
  try {
    const titleApply = $('title-apply-btn');
    if (titleApply) titleApply.addEventListener('click', () => {
      try {
        const ti = $('title-search-input'); const si = $('search-input');
        const tss = $('title-sort-select'); const ss = $('sort-select');
        if (ti && si) si.value = ti.value;
        if (tss && ss) ss.value = tss.value;
        syncStateFromDOM();
        state.page = 1; renderWithLoading(); showToast('Filtres appliqués');
      } catch (err) { console.error('[FoundIt] title apply failed:', err); }
    });
  } catch (e) { console.warn(e); }
  try {
    const searchBtn = $('search-btn');
    if (searchBtn) searchBtn.addEventListener('click', () => {
      try {
        const si = $('search-input'); const hc = $('header-city'); const cs = $('city-select');
        if (si) state.search = si.value;
        if (hc) { state.city = hc.value; if (cs) cs.value = state.city; }
        const ti = $('title-search-input'); if (ti && si) ti.value = si.value;
        state.page = 1; renderWithLoading();
      } catch (e) { console.error(e); }
    });
  } catch (e) { console.warn(e); }
  try {
    const headerCity = $('header-city');
    if (headerCity) headerCity.addEventListener('change', (e) => { try { state.city = e.target.value; const cs = $('city-select'); if (cs) cs.value = state.city; state.page = 1; render(); } catch (err) { console.warn(err); } });
  } catch (e) { console.warn(e); }
  try {
    const citySel = $('city-select');
    if (citySel) citySel.addEventListener('change', (e) => { try { state.city = e.target.value; const hc = $('header-city'); if (hc) hc.value = state.city; state.page = 1; render(); } catch (err) { console.warn(err); } });
  } catch (e) { console.warn(e); }
  try {
    const sortSel = $('sort-select');
    if (sortSel) sortSel.addEventListener('change', (e) => { try { state.sort = e.target.value; const ts = $('title-sort-select'); if (ts) ts.value = state.sort; state.page = 1; render(); } catch (err) { console.warn(err); } });
  } catch (e) { console.warn(e); }
  try {
    const dateFrom = $('date-from');
    if (dateFrom) dateFrom.addEventListener('change', (e) => { try { state.dateFrom = e.target.value || ''; state.page = 1; render(); } catch (err) { console.warn(err); } });
  } catch (e) { console.warn(e); }
  try {
    const dateTo = $('date-to');
    if (dateTo) dateTo.addEventListener('change', (e) => { try { state.dateTo = e.target.value || ''; state.page = 1; render(); } catch (err) { console.warn(err); } });
  } catch (e) { console.warn(e); }
  try {
    document.querySelectorAll('[data-quick]').forEach((b) => b.addEventListener('click', () => {
      try {
        const q = b.getAttribute('data-quick') || '';
        const si = $('search-input'); const ti = $('title-search-input');
        if (si) si.value = q;
        if (ti) ti.value = q;
        state.search = q; state.page = 1; renderWithLoading();
      } catch (e) { console.warn(e); }
    }));
  } catch (e) { console.warn(e); }
  try {
    document.querySelectorAll('[data-range]').forEach((b) => b.addEventListener('click', () => {
      try {
        const days = Number(b.getAttribute('data-range'));
        const to = new Date('2026-11-25'); const from = new Date(to); from.setDate(from.getDate() - days);
        const iso = (d) => d.toISOString().slice(0, 10);
        const df = $('date-from'); const dt = $('date-to');
        if (df) df.value = iso(from);
        if (dt) dt.value = iso(to);
        state.dateFrom = iso(from); state.dateTo = iso(to); state.page = 1;
        document.querySelectorAll('[data-range]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        render();
      } catch (e) { console.warn(e); }
    }));
  } catch (e) { console.warn(e); }
  const apply = () => { try { syncStateFromDOM(); state.page = 1; renderWithLoading(); closeSidebar(); showToast('Filtres appliqués'); } catch (e) { console.error(e); } };
  try { const applyBtn = $('apply-filters'); if (applyBtn) applyBtn.addEventListener('click', apply); } catch (e) { console.warn(e); }
  const resetAll = () => {
    try {
      const keepMode = state.mode;
      Object.assign(state, { search: '', category: '', city: '', dateFrom: '', dateTo: '', sort: 'recent', page: 1, mode: keepMode });
      try { const si = $('search-input'); if (si) si.value = ''; } catch (e) { console.warn(e); }
      try { const ti = $('title-search-input'); if (ti) ti.value = ''; } catch (e) { console.warn(e); }
      try { const hc = $('header-city'); if (hc) hc.value = ''; } catch (e) { console.warn(e); }
      try { const cs = $('city-select'); if (cs) cs.value = ''; } catch (e) { console.warn(e); }
      try { const df = $('date-from'); if (df) df.value = ''; } catch (e) { console.warn(e); }
      try { const dt = $('date-to'); if (dt) dt.value = ''; } catch (e) { console.warn(e); }
      try { const ss = $('sort-select'); if (ss) ss.value = 'recent'; } catch (e) { console.warn(e); }
      try { const ts = $('title-sort-select'); if (ts) ts.value = 'recent'; } catch (e) { console.warn(e); }
      try { syncCategories(); } catch (e) { console.warn(e); }
      try { document.querySelectorAll('[data-range]').forEach((x) => x.classList.remove('active')); } catch (e) { console.warn(e); }
      renderWithLoading();
    } catch (e) { console.error('[FoundIt] reset failed:', e); }
  };
  try { const rf = $('reset-filters'); if (rf) rf.addEventListener('click', resetAll); } catch (e) { console.warn(e); }
  try { const cf2 = $('clear-filters-2'); if (cf2) cf2.addEventListener('click', resetAll); } catch (e) { console.warn(e); }
  try { const er = $('empty-reset'); if (er) er.addEventListener('click', resetAll); } catch (e) { console.warn(e); }
  try { const retry = $('error-retry'); if (retry) retry.addEventListener('click', () => renderWithLoading()); } catch (e) { console.warn(e); }
  try { const mfb = $('mobile-filter-btn'); if (mfb) mfb.addEventListener('click', openSidebar); } catch (e) { console.warn(e); }
  try { const csb = $('close-sidebar'); if (csb) csb.addEventListener('click', closeSidebar); } catch (e) { console.warn(e); }
  try { const ov = $('sidebar-overlay'); if (ov) ov.addEventListener('click', closeSidebar); } catch (e) { console.warn(e); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { try { closeSidebar(); } catch (err) { console.warn(err); } try { closeModal(); } catch (err) { console.warn(err); } } });
  document.addEventListener('keydown', (e) => {
    try {
      const mov = $('modal-overlay');
      if (e.key === 'Tab' && mov && !mov.hidden) {
        const focusables = mov.querySelectorAll('button, a[href], input, select, [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        const first = focusables[0]; const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    } catch (err) { console.warn(err); }
  });
  try { const mov = $('modal-overlay'); if (mov) mov.addEventListener('click', (e) => { if (e.target.id === 'modal-overlay') closeModal(); }); } catch (e) { console.warn(e); }
  try { const mc = $('modal-close'); if (mc) mc.addEventListener('click', closeModal); } catch (e) { console.warn(e); }
  try { safeIcons(); } catch (e) { console.warn(e); }
});