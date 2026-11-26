const CATEGORIES = [
  { id: 'electronics', label: 'Électronique', color: '#2563eb' },
  { id: 'accessories', label: 'Accessoires', color: '#9333ea' },
  { id: 'documents', label: 'Documents', color: '#dc2626' },
  { id: 'clothing', label: 'Vêtements', color: '#059669' },
  { id: 'sports', label: 'Sport & Vélo', color: '#ea580c' },
  { id: 'pets', label: 'Animaux', color: '#ca8a04' },
];
const FACULTY_PLACES = ['Amphi A','Amphi B','Bibliothèque','Salle TD 101','Salle TP','Cafétéria','Cour principale','Parking','Résidence universitaire','Secrétariat','Laboratoire','Gymnase'];
const foundItems = [
  { id: 1, title: 'iPhone 14 Pro — coque verte', desc: 'Trouvé en Amphi A sur un banc, écran intact, fond d’écran montagne.', category: 'electronics', city: 'Amphi A', date: '2026-11-20', views: 342, img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80&auto=format&fit=crop' },
  { id: 2, title: 'Trousseau de 4 clés + porte-clés tour Eiffel', desc: 'Trouvé en Amphi B, rangée du fond. Anneau métallique avec badge bleu.', category: 'accessories', city: 'Amphi B', date: '2026-11-18', views: 198, img: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80&auto=format&fit=crop' },
  { id: 3, title: 'Sac à dos Herschel gris', desc: 'Oublié à la Bibliothèque, table 12. Contient carnet et gourde.', category: 'clothing', city: 'Bibliothèque', date: '2026-11-15', views: 276, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop' },
  { id: 4, title: 'Passeport + portefeuille cuir', desc: 'Découvert au Secrétariat. Documents au nom de M. D***, à réclamer avec pièce d’identité.', category: 'documents', city: 'Secrétariat', date: '2026-11-22', views: 512, img: 'https://images.unsplash.com/photo-1620101332349-7b0dd39cbd4e?w=800&q=80&auto=format&fit=crop' },
  { id: 5, title: 'Montre Seiko automatique', desc: 'Trouvée dans la Cour principale, près des bancs. Bracelet acier, fonctionne.', category: 'accessories', city: 'Cour principale', date: '2026-10-28', views: 429, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80&auto=format&fit=crop' },
  { id: 6, title: 'Vélo Décathlon Riverside bleu', desc: 'Attaché sans antivol depuis 5 jours au Parking. Gardé au local objets trouvés.', category: 'sports', city: 'Parking', date: '2026-11-10', views: 187, img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&q=80&auto=format&fit=crop' },
  { id: 7, title: 'Casque Sony WH-1000XM5 noir', desc: 'Oublié à la Cafétéria, table près du comptoir. Housse incluse.', category: 'electronics', city: 'Cafétéria', date: '2026-11-19', views: 264, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop' },
  { id: 8, title: 'Doudou lapin beige — enfant', desc: 'Trouvé au Gymnase, gradins côté entrée. Urgent : enfant inconsolable.', category: 'pets', city: 'Gymnase', date: '2026-11-23', views: 631, img: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&q=80&auto=format&fit=crop' },
  { id: 9, title: 'MacBook Air 13” + housse', desc: 'Découvert en Salle TD 101. Nécessite preuve d’achat pour réclamation.', category: 'electronics', city: 'Salle TD 101', date: '2026-11-05', views: 845, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80&auto=format&fit=crop' },
  { id: 10, title: 'Veste en cuir marron (M)', desc: 'Oubliée à la Résidence universitaire, hall B. Poche intérieure avec ticket de laverie.', category: 'clothing', city: 'Résidence universitaire', date: '2026-10-20', views: 142, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop' },
  { id: 11, title: 'Alliance or gravée « L & M »', desc: 'Trouvée au Laboratoire, paillasse n°3. Remise uniquement avec description précise.', category: 'accessories', city: 'Laboratoire', date: '2026-11-12', views: 723, img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80&auto=format&fit=crop' },
  { id: 12, title: 'Skateboard + sac de sport', desc: 'Oublié en Salle TP, près des casiers. Planche quasi neuve.', category: 'sports', city: 'Salle TP', date: '2026-11-21', views: 98, img: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=800&q=80&auto=format&fit=crop' },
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
  { id: 109, title: 'Perdue : trottinette Xiaomi grise', desc: 'Volée/perdue devant la Résidence universitaire, hall A. antivol coupé.', category: 'sports', city: 'Résidence universitaire', date: '2026-11-09', views: 523, img: 'https://images.unsplash.com/photo-1604868189265-219ba7bf7ea9?w=800&q=80&auto=format&fit=crop' },
  { id: 110, title: 'Perdu : chat tigré « Nala »', desc: 'Échappée près du Laboratoire. Porte collier rouge, très craintive.', category: 'pets', city: 'Laboratoire', date: '2026-11-23', views: 812, img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80&auto=format&fit=crop' },
  { id: 111, title: 'Perdu : classeur TP chimie + blouse', desc: 'Oublié en Salle TP, paillasse 6. Indispensable pour examen jeudi.', category: 'documents', city: 'Salle TP', date: '2026-11-18', views: 154, img: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800&q=80&auto=format&fit=crop' },
  { id: 112, title: 'Perdu : écharpe tricotée bordeaux', desc: 'Perdue au Secrétariat en déposant un dossier. Fait main par ma grand-mère.', category: 'clothing', city: 'Secrétariat', date: '2026-11-13', views: 97, img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80&auto=format&fit=crop' },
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
const fmtDate = (iso) => { try { return new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { console.warn('[FoundIt] fmtDate failed:', e); return iso; } };
const detailUrl = (id) => `/declarer?id=${encodeURIComponent(id)}&mode=${isLost() ? 'lost' : 'found'}`;
function safeIcons() { try { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); } catch (e) { console.warn('[FoundIt] lucide icons failed:', e); } }
function declarerExists() { return false; }
function goToDeclarerOrModal(id, href) {
  try {
    void href;
    void declarerExists();
    openModal(Number(id));
  } catch (e) {
    console.error('[FoundIt] modal fallback failed:', e);
    try { openModal(Number(id)); } catch (e2) { console.error('[FoundIt] openModal retry failed:', e2); }
  }
}
function getFiltered() {
  try {
    const q = (state.search || '').trim().toLowerCase();
    let out = currentDataset().filter((it) => {
      if (!it) return false;
      if (q && !((it.title || '').toLowerCase().includes(q) || (it.desc || '').toLowerCase().includes(q) || (it.city || '').toLowerCase().includes(q))) return false;
      if (state.category && it.category !== state.category) return false;
      if (state.city && it.city !== state.city) return false;
      if (state.dateFrom && (it.date || '') < state.dateFrom) return false;
      if (state.dateTo && (it.date || '') > state.dateTo) return false;
      return true;
    });
    if (state.sort === 'recent') out.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    else if (state.sort === 'oldest') out.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    else if (state.sort === 'views') out.sort((a, b) => (b.views || 0) - (a.views || 0));
    return out;
  } catch (e) {
    console.error('[FoundIt] getFiltered failed:', e);
    return [...currentDataset()];
  }
}
function syncModeTabs() {
  try {
    const tf = $('tab-found');
    const tl = $('tab-lost');
    const cf = $('count-found');
    const cl = $('count-lost');
    if (cf) cf.textContent = String(foundItems.length);
    if (cl) cl.textContent = String(lostItems.length);
    const pairs = [[tf, 'found'], [tl, 'lost']];
    pairs.forEach(([el, mode]) => {
      if (!el) return;
      const active = state.mode === mode;
      el.classList.toggle('active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
      el.setAttribute('tabindex', '0');
    });
    const g = grid();
    if (g) g.setAttribute('aria-labelledby', 'page-title');
  } catch (e) {
    console.warn('[FoundIt] syncModeTabs failed:', e);
  }
}
function syncModeTexts() {
  let n = 0;
  try { n = getFiltered().length; } catch (e) { console.error('[FoundIt] syncModeTexts count failed:', e); n = currentDataset().length; }
  const lost = isLost();
  try {
    const titleEl = $('page-title');
    const pillEl = $('hero-count');
    const rc = $('result-count');
    if (titleEl) titleEl.textContent = lost ? 'Objets Perdus' : 'Objets Trouvés';
    if (pillEl) pillEl.textContent = `${n} résultat${n > 1 ? 's' : ''}`;
    if (rc) rc.innerHTML = `<strong class="text-neutral-900">${n}</strong> ${lost ? `objet${n > 1 ? 's' : ''} perdu${n > 1 ? 's' : ''}` : `objet${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''}`}`;
    const et = $('empty-title');
    const ed = $('empty-desc');
    if (et) et.textContent = lost ? 'Aucun objet perdu déclaré' : 'Aucun objet trouvé';
    if (ed) ed.textContent = lost ? 'Aucune annonce ne correspond. Élargissez vos critères ou déclarez votre perte pour être alerté.' : 'Essayez d\u2019élargir vos critères : retirez un filtre, changez de lieu ou modifiez les dates.';
    const searchInput = $('search-input');
    if (searchInput) searchInput.placeholder = lost ? 'Rechercher un objet perdu : Amphi A, iPad, lunettes…' : 'Rechercher : Amphi A, bibliothèque, clés, sac…';
    const dateLabel = $('date-label');
    if (dateLabel) dateLabel.innerHTML = lost ? '<i data-lucide="calendar" class="w-3.5 h-3.5"></i> Date de perte' : '<i data-lucide="calendar" class="w-3.5 h-3.5"></i> Date de découverte';
    safeIcons();
  } catch (e) {
    console.error('[FoundIt] syncModeTexts failed:', e);
  }
}
function cardHTML(it, idx) {
  const lost = isLost();
  const href = `/declarer?id=${encodeURIComponent(it.id)}&mode=${lost ? 'lost' : 'found'}`;
  return `
  <article class="item-card" style="animation-delay:${Math.min(idx * 60, 300)}ms">
    <div class="card-media">
      <img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1494117462811-ce3a662b1a02?w=800&q=80&auto=format&fit=crop'">
      <span class="badge-trouve ${lost ? 'badge-perdu' : ''}"><i data-lucide="${lost ? 'search' : 'badge-check'}" class="w-3 h-3"></i> ${lost ? 'PERDU' : 'TROUVÉ'}</span>
      <span class="views-pill"><i data-lucide="eye" class="w-3 h-3"></i> ${it.views}</span>
    </div>
    <div class="card-body">
      <span class="card-cat" style="color:${catColor(it.category)}">● ${esc(catLabel(it.category))}</span>
      <h3 class="card-title">${esc(it.title)}</h3>
      <p class="card-desc">${esc(it.desc)}</p>
      <div class="card-meta">
        <span><i data-lucide="map-pin"></i> ${esc(it.city)}</span>
        <span><i data-lucide="calendar"></i> ${fmtDate(it.date)}</span>
      </div>
      <div class="card-foot">
        <span class="text-xs font-semibold text-neutral-400 inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ${esc(it.city)}</span>
        <!-- RESERVE: lien vers page /declarer existante -->
        <a class="card-link" href="${href}" data-detail="${it.id}">Voir les détails <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
      </div>
    </div>
  </article>`;
}
function renderActivePills() {
  const box = $('active-filters');
  if (!box) return;
  try {
    const pills = [];
    if (state.search) pills.push({ k: 'search', l: `« ${state.search} »` });
    if (state.category) pills.push({ k: 'category', l: catLabel(state.category) });
    if (state.city) pills.push({ k: 'city', l: state.city });
    if (state.dateFrom || state.dateTo) pills.push({ k: 'date', l: `${state.dateFrom || '…'} → ${state.dateTo || '…'}` });
    box.innerHTML = pills.map((p) => `<span class="pill">${esc(p.l)}<button data-clear="${p.k}" aria-label="Retirer le filtre ${esc(p.l)}"><i data-lucide="x" class="w-3 h-3"></i></button></span>`).join('');
    box.querySelectorAll('[data-clear]').forEach((b) => b.addEventListener('click', () => {
      try {
        const k = b.getAttribute('data-clear');
        if (k === 'search') { state.search = ''; const si = $('search-input'); if (si) si.value = ''; }
        if (k === 'category') { state.category = ''; syncCategories(); }
        if (k === 'city') { state.city = ''; const cs = $('city-select'); const hc = $('header-city'); if (cs) cs.value = ''; if (hc) hc.value = ''; }
        if (k === 'date') { state.dateFrom = ''; state.dateTo = ''; const df = $('date-from'); const dt = $('date-to'); if (df) df.value = ''; if (dt) dt.value = ''; document.querySelectorAll('[data-range]').forEach((x) => x.classList.remove('active')); }
        state.page = 1; render();
      } catch (e) { console.error('[FoundIt] clear pill failed:', e); }
    }));
    safeIcons();
  } catch (e) { console.warn('[FoundIt] renderActivePills failed:', e); }
}
function renderPagination(total) {
  const nav = $('pagination');
  if (!nav) return;
  try {
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (state.page > pages) state.page = pages;
    if (state.page < 1) state.page = 1;
    if (total <= PER_PAGE) { nav.innerHTML = ''; return; }
    let html = `<button class="page-btn" data-page="prev" ${state.page === 1 ? 'disabled' : ''} aria-label="Page précédente"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>`;
    for (let p = 1; p <= pages; p++) html += `<button class="page-btn ${p === state.page ? 'active' : ''}" data-page="${p}" aria-label="Page ${p}" ${p === state.page ? 'aria-current="page"' : ''}>${p}</button>`;
    html += `<button class="page-btn" data-page="next" ${state.page === pages ? 'disabled' : ''} aria-label="Page suivante"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>`;
    nav.innerHTML = html;
    nav.querySelectorAll('[data-page]').forEach((b) => b.addEventListener('click', () => {
      const v = b.getAttribute('data-page');
      if (v === 'prev' && state.page > 1) state.page--;
      else if (v === 'next' && state.page < pages) state.page++;
      else if (!isNaN(Number(v))) state.page = Number(v);
      render();
      const g = grid();
      if (g && g.scrollIntoView) { try { g.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { console.warn('[FoundIt] scroll failed:', e); } }
    }));
    safeIcons();
  } catch (e) { console.error('[FoundIt] renderPagination failed:', e); }
}
function hideLoading() { try { const ld = $('loading'); if (ld) { ld.hidden = true; ld.setAttribute('aria-hidden', 'true'); } } catch (e) { console.warn('[FoundIt] hideLoading failed:', e); } }
function render() {
  const g = grid();
  const emptyEl = $('empty-state');
  const errEl = $('error-state');
  if (!g) { hideLoading(); return; }
  try {
    syncModeTabs();
    syncModeTexts();
    const filtered = getFiltered();
    refreshCategoryCounts();
    const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    if (state.page < 1) state.page = 1;
    const slice = filtered.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    if (errEl) errEl.hidden = true;
    const isEmpty = filtered.length === 0;
    if (emptyEl) emptyEl.hidden = !isEmpty;
    g.hidden = false;
    g.setAttribute('aria-labelledby', 'page-title');
    g.innerHTML = slice.map(cardHTML).join('');
    renderPagination(filtered.length);
    renderActivePills();
    bindDetailButtons();
    safeIcons();
  } catch (e) {
    console.error('[FoundIt] render failed:', e);
    if (emptyEl) emptyEl.hidden = true;
    if (errEl) errEl.hidden = false;
    if (g) g.innerHTML = '';
  } finally {
    hideLoading();
  }
}
function renderWithLoading() {
  try {
    const ld = $('loading');
    const g = grid();
    const emptyEl = $('empty-state');
    const errEl = $('error-state');
    if (errEl) errEl.hidden = true;
    if (emptyEl) emptyEl.hidden = true;
    if (ld) { ld.hidden = false; ld.setAttribute('aria-hidden', 'false'); }
    if (g) g.innerHTML = '';
    setTimeout(() => { try { render(); } catch (e) { console.error('[FoundIt] renderWithLoading failed:', e); } finally { hideLoading(); } }, 280);
  } catch (e) {
    console.error('[FoundIt] renderWithLoading setup failed:', e);
    hideLoading();
  }
}
function setMode(mode) {
  if (mode !== 'found' && mode !== 'lost') { console.warn('[FoundIt] setMode invalid:', mode); return; }
  if (state.mode === mode) return;
  state.mode = mode;
  state.page = 1;
  syncModeTabs();
  try { refreshCategoryCounts(); } catch (e) { console.warn('[FoundIt] setMode counts failed:', e); }
  renderWithLoading();
  const label = mode === 'lost' ? 'Objets perdus affichés' : 'Objets trouvés affichés';
  showToast(label);
}
function syncCategories() {
  try {
    document.querySelectorAll('#category-list .cat-row').forEach((b) => {
      const active = b.getAttribute('data-cat') === state.category;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  } catch (e) { console.warn('[FoundIt] syncCategories failed:', e); }
}
function buildFilters() {
  try {
    const citySel = $('city-select');
    const headerCity = $('header-city');
    const list = $('category-list');
    const selects = [citySel, headerCity].filter(Boolean);
    selects.forEach((sel) => {
      const current = sel.value || '';
      sel.innerHTML = '<option value="">Tous les lieux</option>';
      [...FACULTY_PLACES].forEach((c) => { const o = document.createElement('option'); o.value = c; o.textContent = c; sel.appendChild(o); });
      sel.value = current;
    });
    if (!list) return;
    const counts = {};
    currentDataset().forEach((i) => { counts[i.category] = (counts[i.category] || 0) + 1; });
    list.innerHTML = CATEGORIES.map((c) => `
      <button class="cat-row" data-cat="${c.id}" aria-pressed="false">
        <span class="cat-dot" style="background:${c.color}"></span> ${esc(c.label)}
        <span class="count">${counts[c.id] || 0}</span>
      </button>`).join('');
    list.querySelectorAll('.cat-row').forEach((b) => b.addEventListener('click', () => {
      const v = b.getAttribute('data-cat');
      state.category = state.category === v ? '' : v;
      state.page = 1; syncCategories(); renderWithLoading();
    }));
  } catch (e) { console.error('[FoundIt] buildFilters failed:', e); }
}
function refreshCategoryCounts() {
  const counts = {};
  try { currentDataset().forEach((i) => { counts[i.category] = (counts[i.category] || 0) + 1; }); } catch (e) { console.warn('[FoundIt] counts failed:', e); }
  try {
    document.querySelectorAll('#category-list .cat-row').forEach((b) => {
      const id = b.getAttribute('data-cat');
      const el = b.querySelector('.count');
      if (el) el.textContent = String(counts[id] || 0);
    });
  } catch (e) { console.warn('[FoundIt] refreshCategoryCounts DOM failed:', e); }
}
function syncStateFromDOM() {
  try {
    const si = $('search-input');
    const hc = $('header-city');
    const cs = $('city-select');
    const df = $('date-from');
    const dt = $('date-to');
    const ss = $('sort-select');
    if (si) state.search = si.value || '';
    if (cs && cs.value) state.city = cs.value;
    else if (hc) state.city = hc.value || '';
    if (df) state.dateFrom = df.value || '';
    if (dt) state.dateTo = dt.value || '';
    if (ss && ss.value) state.sort = ss.value;
  } catch (e) { console.warn('[FoundIt] syncStateFromDOM failed:', e); }
}
function openSidebar() { try { const sb = $('filters-sidebar'); const ov = $('sidebar-overlay'); if (sb) { sb.classList.add('open'); sb.setAttribute('aria-modal', 'true'); } if (ov) ov.hidden = false; const cb = $('close-sidebar'); if (cb) cb.focus(); } catch (e) { console.warn('[FoundIt] openSidebar failed:', e); } }
function closeSidebar() { try { const sb = $('filters-sidebar'); const ov = $('sidebar-overlay'); if (sb) { sb.classList.remove('open'); sb.setAttribute('aria-modal', 'false'); } if (ov) ov.hidden = true; } catch (e) { console.warn('[FoundIt] closeSidebar failed:', e); } }
function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  try {
    t.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4"></i> ${esc(msg)}`;
    t.hidden = false;
    safeIcons();
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { t.hidden = true; }, 2600);
  } catch (e) { console.warn('[FoundIt] showToast failed:', e); }
}
function bindDetailButtons() {
  const g = grid();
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
  try { it = currentDataset().find((x) => x.id === Number(id)); } catch (e) { console.error('[FoundIt] openModal lookup failed:', e); return; }
  if (!it) { console.warn('[FoundIt] openModal: item not found', id); return; }
  try { it.views += 1; } catch (e) { console.warn('[FoundIt] views increment failed:', e); }
  const lost = isLost();
  const body = $('modal-body');
  const overlay = $('modal-overlay');
  if (!body || !overlay) { console.error('[FoundIt] modal DOM missing'); return; }
  const href = `/declarer?id=${encodeURIComponent(it.id)}&mode=${lost ? 'lost' : 'found'}`;
  try { lastFocused = document.activeElement; } catch (e) { console.warn('[FoundIt] lastFocused capture failed:', e); lastFocused = null; }
  body.innerHTML = `
    <img class="hero-img" src="${esc(it.img)}" alt="${esc(it.title)}" onerror="this.onerror=null;this.style.display='none'">
    <div class="p-6">
      <div class="flex flex-wrap gap-2 mb-3">
        <span class="badge-trouve ${lost ? 'badge-perdu' : ''}" style="position:static">${lost ? 'PERDU' : 'TROUVÉ'}</span>
        <span class="chip-sm" style="background:#f0fdf4;border-color:#bbf7d0;color:#166534">${esc(catLabel(it.category))}</span>
        <span class="chip-sm" style="background:#fff7ed;border-color:#fed7aa;color:#c2410c"><i data-lucide="map-pin" class="w-3 h-3 inline"></i> ${esc(it.city)}</span>
      </div>
      <h2 id="modal-title" class="text-xl font-extrabold text-neutral-900">${esc(it.title)}</h2>
      <p class="text-sm text-neutral-500 mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${esc(it.city)}</span>
        <span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${fmtDate(it.date)}</span>
        <span class="inline-flex items-center gap-1"><i data-lucide="eye" class="w-3.5 h-3.5"></i> ${it.views} vues</span>
      </p>
      <p class="text-[15px] text-neutral-600 leading-relaxed mt-3">${esc(it.desc)}</p>
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-4 text-[13px] text-amber-900 flex gap-2">
        <i data-lucide="shield-alert" class="w-4 h-4 shrink-0 mt-0.5"></i>
        <span>${lost ? 'Vous avez retrouvé cet objet ? Contactez son propriétaire via le bureau des objets trouvés en décrivant précisément où et quand vous l\u2019avez vu.' : 'Pour réclamer, présentez-vous au bureau des objets trouvés avec votre carte étudiante et une preuve (photo, description précise).'}</span>
      </div>
      <div class="flex gap-2 mt-5">
        <!-- RESERVE: lien vers page /declarer existante -->
        <a id="modal-claim" class="btn-primary flex-1 justify-center" href="${href}" data-detail="${it.id}"><i data-lucide="${lost ? 'phone' : 'hand-heart'}" class="w-4 h-4"></i> ${lost ? 'J\u2019ai trouvé cet objet — contacter' : 'C\u2019est mon objet — réclamer'}</a>
        <button id="modal-share" class="btn-outline" aria-label="Partager"><i data-lucide="share-2" class="w-4 h-4"></i></button>
      </div>
    </div>`;
  overlay.hidden = false;
  try { document.body.style.overflow = 'hidden'; } catch (e) { console.warn('[FoundIt] body lock failed:', e); }
  safeIcons();
  const closeBtn = $('modal-close');
  if (closeBtn) { try { closeBtn.focus(); } catch (e) { console.warn('[FoundIt] modal focus failed:', e); } }
  const claim = $('modal-claim');
  if (claim) claim.addEventListener('click', (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const chref = claim.getAttribute('href') || href;
    const cid = claim.getAttribute('data-detail') || String(it.id);
    goToDeclarerOrModal(cid, chref);
  });
  const share = $('modal-share');
  if (share) share.addEventListener('click', () => showToast('Lien copié dans le presse-papiers.'));
}
function closeModal() { try { const ov = $('modal-overlay'); if (ov) ov.hidden = true; document.body.style.overflow = ''; if (lastFocused && lastFocused.focus) { try { lastFocused.focus(); } catch (e) { console.warn('[FoundIt] focus restore failed:', e); } } lastFocused = null; } catch (e) { console.warn('[FoundIt] closeModal failed:', e); } }
document.addEventListener('DOMContentLoaded', () => {
  try { buildFilters(); } catch (e) { console.error('[FoundIt] init buildFilters failed:', e); }
  try { syncModeTabs(); } catch (e) { console.error('[FoundIt] init syncModeTabs failed:', e); }
  try { render(); } catch (e) { console.error('[FoundIt] init render failed:', e); }
  hideLoading();
  document.querySelectorAll('#mode-tabs [data-mode]').forEach((b) => {
    b.addEventListener('click', () => setMode(b.getAttribute('data-mode')));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const tabs = Array.from(document.querySelectorAll('#mode-tabs [data-mode]'));
        const idx = tabs.indexOf(b);
        let nextIdx = e.key === 'ArrowRight' ? idx + 1 : idx - 1;
        if (nextIdx < 0) nextIdx = tabs.length - 1;
        if (nextIdx >= tabs.length) nextIdx = 0;
        const nextEl = tabs[nextIdx];
        if (nextEl) { setMode(nextEl.getAttribute('data-mode')); nextEl.focus(); }
      }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMode(b.getAttribute('data-mode')); }
    });
  });
  let debounce;
  const searchInput = $('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => { state.search = e.target.value; state.page = 1; render(); }, 220);
    });
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const sb = $('search-btn'); if (sb) sb.click(); } });
  }
  const searchBtn = $('search-btn');
  if (searchBtn) searchBtn.addEventListener('click', () => {
    const si = $('search-input'); const hc = $('header-city'); const cs = $('city-select');
    if (si) state.search = si.value;
    if (hc) { state.city = hc.value; if (cs) cs.value = state.city; }
    state.page = 1; renderWithLoading();
  });
  const headerCity = $('header-city');
  if (headerCity) headerCity.addEventListener('change', (e) => { state.city = e.target.value; const cs = $('city-select'); if (cs) cs.value = state.city; state.page = 1; render(); });
  const citySel = $('city-select');
  if (citySel) citySel.addEventListener('change', (e) => { state.city = e.target.value; const hc = $('header-city'); if (hc) hc.value = state.city; state.page = 1; render(); });
  const sortSel = $('sort-select');
  if (sortSel) sortSel.addEventListener('change', (e) => { state.sort = e.target.value; state.page = 1; render(); });
  const dateFrom = $('date-from');
  if (dateFrom) dateFrom.addEventListener('change', (e) => { state.dateFrom = e.target.value || ''; state.page = 1; render(); });
  const dateTo = $('date-to');
  if (dateTo) dateTo.addEventListener('change', (e) => { state.dateTo = e.target.value || ''; state.page = 1; render(); });
  document.querySelectorAll('[data-quick]').forEach((b) => b.addEventListener('click', () => {
    const si = $('search-input');
    const q = b.getAttribute('data-quick') || '';
    if (si) si.value = q;
    state.search = q; state.page = 1; renderWithLoading();
  }));
  document.querySelectorAll('[data-range]').forEach((b) => b.addEventListener('click', () => {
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
  }));
  const apply = () => { syncStateFromDOM(); state.page = 1; renderWithLoading(); closeSidebar(); showToast('Filtres appliqués'); };
  const applyBtn = $('apply-filters');
  if (applyBtn) applyBtn.addEventListener('click', apply);
  const resetAll = () => {
    const keepMode = state.mode;
    Object.assign(state, { search: '', category: '', city: '', dateFrom: '', dateTo: '', sort: 'recent', page: 1, mode: keepMode });
    const si = $('search-input'); if (si) si.value = '';
    const hc = $('header-city'); if (hc) hc.value = '';
    const cs = $('city-select'); if (cs) cs.value = '';
    const df = $('date-from'); if (df) df.value = '';
    const dt = $('date-to'); if (dt) dt.value = '';
    const ss = $('sort-select'); if (ss) ss.value = 'recent';
    syncCategories();
    document.querySelectorAll('[data-range]').forEach((x) => x.classList.remove('active'));
    renderWithLoading();
  };
  const rf = $('reset-filters'); if (rf) rf.addEventListener('click', resetAll);
  const cf2 = $('clear-filters-2'); if (cf2) cf2.addEventListener('click', resetAll);
  const er = $('empty-reset'); if (er) er.addEventListener('click', resetAll);
  const retry = $('error-retry'); if (retry) retry.addEventListener('click', () => renderWithLoading());
  const mfb = $('mobile-filter-btn'); if (mfb) mfb.addEventListener('click', openSidebar);
  const csb = $('close-sidebar'); if (csb) csb.addEventListener('click', closeSidebar);
  const ov = $('sidebar-overlay'); if (ov) ov.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeSidebar(); closeModal(); }
  });
  const mov = $('modal-overlay');
  if (mov) mov.addEventListener('click', (e) => { if (e.target.id === 'modal-overlay') closeModal(); });
  const mc = $('modal-close'); if (mc) mc.addEventListener('click', closeModal);
  safeIcons();
});