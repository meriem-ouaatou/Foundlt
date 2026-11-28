/* ===== Foundlt — objet_perdues_trouves.js ===== */
const CATEGORIES = [
  { id: 'electronics', label: 'Électronique', color: '#2563eb' },
  { id: 'accessories', label: 'Accessoires', color: '#9333ea' },
  { id: 'documents', label: 'Documents', color: '#dc2626' },
  { id: 'clothing', label: 'Vêtements', color: '#059669' },
  { id: 'sports', label: 'Sport & Vélo', color: '#ea580c' },
  { id: 'pets', label: 'Animaux', color: '#ca8a04' }
];

const FACULTY_PLACES = [
  'Amphi A', 'Amphi B', 'Bibliothèque', 'Salle TD 101', 'Salle TP',
  'Cafétéria', 'Cour principale', 'Parking', 'Résidence universitaire',
  'Secrétariat', 'Laboratoire', 'Gymnase'
];

/* image de secours 100 % locale (pas de réseau) : s'affiche si la photo ne charge pas */
const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#e7e5e4"/><g fill="none" stroke="#a8a29e" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"><path d="M400 210l110 60v120l-110 60-110-60V270z"/><path d="M290 270l110 60 110-60M400 330v120"/></g></svg>');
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

/* ============ ANNONCES PUBLIÉES VIA « DÉCLARER » (localStorage « fl-items ») ============
   Les annonces de l'utilisateur passent en tête de liste, avant les exemples. */
const BASE_FOUND = foundItems.slice(), BASE_LOST = lostItems.slice();
const USER_CAT = { tech: 'electronics', docs: 'documents', keys: 'accessories', clothes: 'clothing', bags: 'accessories', other: 'accessories' };
/* sans photo : icône + dégradé de la catégorie, comme dans Profil */
const USER_ICON = {
  tech: ['📱', '#dfe7f5', '#8fa6d6'], docs: ['📄', '#e8dccb', '#c9a97b'], keys: ['🔑', '#e3f3ec', '#8fcdb0'],
  clothes: ['👕', '#f1dfe8', '#d79ab8'], bags: ['🎒', '#cfd5dc', '#8e99a6'], other: ['📦', '#ece6d8', '#c4b58f']
};
const phStyle = (it) => 'background:linear-gradient(135deg,' + it.c1 + ',' + it.c2 + ')';

function syncUserItems() {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('fl-items') || '[]'); } catch (e) {}
  const mine = { found: [], lost: [] };
  (Array.isArray(saved) ? saved : []).forEach((x) => {
    if (!x || x.st === 'returned' || !mine[x.type]) return;
    if (x.l && !FACULTY_PLACES.includes(x.l)) FACULTY_PLACES.push(x.l);   // le lieu saisi devient filtrable
    const photo = (window.Base && Base.photo(x.id)) || '';
    const ic = USER_ICON[x.c] || USER_ICON.other;
    mine[x.type].push({
      id: x.id, title: x.t, desc: x.ds || '', category: USER_CAT[x.c] || 'accessories', city: x.l || '',
      date: x.date, views: Number(x.r) || 0, img: photo || FALLBACK_IMG,
      emoji: photo ? '' : ic[0], c1: ic[1], c2: ic[2]
    });
  });
  foundItems.splice(0, foundItems.length, ...mine.found, ...BASE_FOUND);
  lostItems.splice(0, lostItems.length, ...mine.lost, ...BASE_LOST);
}
syncUserItems();
window.addEventListener('storage', (e) => { if (e.key === 'fl-items' || e.key === 'fl-photos') { syncUserItems(); render(); } });

/* ============ TRADUCTION FR / AR ============ */
const OBJ_I18N = {
  fr: {
    'skip-results': 'Aller aux résultats', 'crumb-home': 'Accueil', 'title-found': 'Objets Trouvés', 'title-lost': 'Objets Perdus',
    'tab-lost': 'Perdus', 'tab-found': 'Trouvés', 'ph-search-found': 'Rechercher parmi les objets trouvés…',
    'ph-search-lost': 'Rechercher parmi les objets perdus…', 'sort-recent': 'Plus récents', 'sort-oldest': 'Plus anciens', 'sort-views': 'Plus vus',
    'apply-btn': 'Appliquer', 'filters-title': 'Filtres', 'reset-btn': 'Réinitialiser', 'clear-btn': 'Effacer', 'cat-label': 'Catégorie',
    'place-label': 'Lieu à la faculté', 'place-all': 'Tous les lieux', 'date-found': 'Date de découverte', 'date-lost': 'Date de perte',
    'date-from': 'Du', 'date-to': 'Au', 'range-7': '7 jours', 'range-30': '30 jours', 'range-90': '3 mois', 'sort-label': 'Trier par',
    'results-label': 'Résultats', 'result-one': 'résultat', 'result-many': 'résultats', 'count-found-one': 'objet trouvé',
    'count-found-many': 'objets trouvés', 'count-lost-one': 'objet perdu', 'count-lost-many': 'objets perdus', 'view-grid': 'Vue grille',
    'view-list': 'Vue liste', 'badge-found': 'TROUVÉ', 'badge-lost': 'PERDU', 'modal-found': 'Objet Trouvé', 'modal-lost': 'Objet Perdu',
    'see-details': 'Voir les détails', 'modal-place': 'Lieu', 'modal-date': 'Date', 'modal-views': 'Vues',
    'declare-note-found': 'Pour réclamer, présentez-vous au bureau avec votre carte étudiante et une preuve.',
    'declare-note-lost': 'Pour déclarer avoir aperçu ou retrouvé cet objet, signalez-le au bureau ou via la déclaration.',
    'declare-hint': 'Vérification requise sur place.', 'claim-found': "C'est mon objet", 'claim-lost': 'Je l\'ai vu — signaler',
    'share-toast': 'Lien copié dans le presse-papiers.', 'empty-title': 'Aucun objet trouvé',
    'empty-desc': 'Essayez d’élargir vos critères : retirez un filtre, changez de lieu ou modifiez les dates.',
    'empty-reset': 'Réinitialiser les filtres', 'toast-found': 'Objets trouvés', 'toast-lost': 'Objets perdus',
    cats: {
      electronics: 'Électronique', accessories: 'Accessoires', documents: 'Documents', clothing: 'Vêtements', sports: 'Sport & Vélo', pets: 'Animaux'
    },
    places: {
      'Amphi A': 'Amphi A',
      'Amphi B': 'Amphi B',
      'Bibliothèque': 'Bibliothèque',
      'Salle TD 101': 'Salle TD 101',
      'Salle TP': 'Salle TP',
      'Cafétéria': 'Cafétéria',
      'Cour principale': 'Cour principale',
      'Parking': 'Parking',
      'Résidence universitaire': 'Résidence universitaire',
      'Secrétariat': 'Secrétariat', 'Laboratoire': 'Laboratoire', 'Gymnase': 'Gymnase'
    }
  },
  ar: {
    'skip-results': 'الانتقال إلى النتائج', 'crumb-home': 'الرئيسية', 'title-found': 'الأشياء الموجودة', 'title-lost': 'الأشياء المفقودة',
    'tab-lost': 'المفقودة', 'tab-found': 'الموجودة', 'ph-search-found': 'ابحث ضمن الأشياء الموجودة…', 'ph-search-lost': 'ابحث ضمن الأشياء المفقودة…',
    'sort-recent': 'الأحدث', 'sort-oldest': 'الأقدم', 'sort-views': 'الأكثر مشاهدة', 'apply-btn': 'تطبيق', 'filters-title': 'الفلاتر',
    'reset-btn': 'إعادة ضبط', 'clear-btn': 'مسح', 'cat-label': 'الفئة', 'place-label': 'المكان داخل الكلية', 'place-all': 'جميع الأماكن',
    'date-found': 'تاريخ العثور', 'date-lost': 'تاريخ الفقدان', 'date-from': 'من', 'date-to': 'إلى', 'range-7': '7 أيام', 'range-30': '30 يوماً',
    'range-90': '3 أشهر', 'sort-label': 'ترتيب حسب', 'results-label': 'النتائج', 'result-one': 'نتيجة', 'result-many': 'نتائج',
    'count-found-one': 'شيء موجود', 'count-found-many': 'أشياء موجودة', 'count-lost-one': 'شيء مفقود', 'count-lost-many': 'أشياء مفقودة',
    'view-grid': 'عرض شبكة', 'view-list': 'عرض قائمة', 'badge-found': 'موجود', 'badge-lost': 'مفقود', 'modal-found': 'شيء موجود',
    'modal-lost': 'شيء مفقود', 'see-details': 'عرض التفاصيل', 'modal-place': 'المكان', 'modal-date': 'التاريخ', 'modal-views': 'المشاهدات',
    'declare-note-found': 'للتصريح بملكية هذا الشيء، توجه إلى المكتب مصحوباً ببطاقة الطالب وإثبات الملكية.',
    'declare-note-lost': 'للتصريح بمشاهدة أو العثور على هذا الشيء، أبلغ المكتب أو عبر التصريح.', 'declare-hint': 'يلزم التحقق في عين المكان.',
    'claim-found': 'هذا غرضي', 'claim-lost': 'لقد رأيته — أبلغ', 'share-toast': 'تم نسخ الرابط إلى الحافظة.',
    'empty-title': 'لم يتم العثور على أي شيء', 'empty-desc': 'حاول توسيع معايير البحث: أزل فلتراً، غيّر المكان أو عدّل التواريخ.',
    'empty-reset': 'إعادة ضبط الفلاتر', 'toast-found': 'الأشياء الموجودة', 'toast-lost': 'الأشياء المفقودة',
    cats: {
      electronics: 'إلكترونيات', accessories: 'إكسسوارات', documents: 'وثائق', clothing: 'ملابس', sports: 'رياضة ودراجات', pets: 'حيوانات'
    },
    places: {
      'Amphi A': 'المدرج A',
      'Amphi B': 'المدرج B',
      'Bibliothèque': 'المكتبة',
      'Salle TD 101': 'قاعة الأعمال الموجهة TD 101',
      'Salle TP': 'قاعة الأعمال التطبيقية TP',
      'Cafétéria': 'المقصف',
      'Cour principale': 'الساحة الرئيسية',
      'Parking': 'موقف السيارات',
      'Résidence universitaire': 'الحي الجامعي',
      'Secrétariat': 'الكتابة العامة', 'Laboratoire': 'المختبر', 'Gymnase': 'القاعة الرياضية'
    }
  }
};

function getLang() {
  return document.documentElement.lang === 'ar' ? 'ar' : 'fr';
}

function tr(key) {
  const l = getLang();
  return (OBJ_I18N[l] && OBJ_I18N[l][key]) || (OBJ_I18N.fr && OBJ_I18N.fr[key]) || key;
}

function trCat(id) {
  const l = getLang();
  return (OBJ_I18N[l] && OBJ_I18N[l].cats && OBJ_I18N[l].cats[id]) ||
    (OBJ_I18N.fr.cats && OBJ_I18N.fr.cats[id]) || id;
}

function trPlace(place) {
  const l = getLang();
  return (OBJ_I18N[l] && OBJ_I18N[l].places && OBJ_I18N[l].places[place]) ||
    (OBJ_I18N.fr.places && OBJ_I18N.fr.places[place]) || place;
}

function applyStaticTranslations() {
  const set = (el, v) => { if (el) el.textContent = v; };
  const html = (el, v) => { if (el) el.innerHTML = v; };
  const lab = (sel, icon, cls, key) => html(document.querySelector(sel), ico(icon, cls) + ' ' + esc(tr(key)));

  set(document.querySelector('.skip-link'), tr('skip-results'));
  set(document.querySelector('.crumb-link'), tr('crumb-home'));
  set($('tab-lost')?.querySelector('span:not(.mode-count)'), tr('tab-lost'));
  set($('tab-found')?.querySelector('span:not(.mode-count)'), tr('tab-found'));
  set($('title-apply-btn')?.querySelector('span'), tr('apply-btn'));
  ['title-sort-select', 'sort-select'].forEach((id) => ['recent', 'oldest', 'views'].forEach((v) =>
    set($(id)?.querySelector('option[value="' + v + '"]'), tr('sort-' + v))));

  lab('#filter-title', 'sliders-horizontal', 'w-4 h-4 text-forest', 'filters-title');
  set($('reset-filters'), tr('reset-btn'));
  set($('clear-filters-2'), tr('clear-btn'));
  html($('category-list')?.closest('fieldset')?.querySelector('legend'), ico('layout-grid', 'w-3.5 h-3.5') + ' ' + esc(tr('cat-label')));
  lab('label[for="city-select"]', 'map-pin', 'w-3.5 h-3.5', 'place-label');
  set(document.querySelector('label[for="date-from"]'), tr('date-from'));
  set(document.querySelector('label[for="date-to"]'), tr('date-to'));
  $$('[data-range]').forEach((b) => { if (['7', '30', '90'].includes(b.dataset.range)) b.textContent = tr('range-' + b.dataset.range); });
  lab('#sort-label', 'arrow-up-down', 'w-3.5 h-3.5', 'sort-label');
  const af = $('apply-filters')?.lastChild;
  if (af && af.nodeType === 3) af.textContent = ' ' + tr('apply-btn');

  document.querySelector('section.results')?.setAttribute('aria-label', tr('results-label'));
  $('view-grid-btn')?.setAttribute('aria-label', tr('view-grid'));
  $('view-list-btn')?.setAttribute('aria-label', tr('view-list'));
  set($('empty-title'), tr('empty-title'));
  set($('empty-desc'), tr('empty-desc'));
  html($('empty-reset'), ico('rotate-ccw', 'w-4 h-4') + ' ' + esc(tr('empty-reset')));

  const city = $('city-select');
  if (city) {
    const prev = state.city;
    city.innerHTML = '<option value="">' + esc(tr('place-all')) + '</option>' +
      FACULTY_PLACES.map((c) => '<option value="' + esc(c) + '">' + esc(trPlace(c)) + '</option>').join('');
    city.value = prev;
  }

  const list = $('category-list');
  if (list) {
    list.innerHTML = CATEGORIES.map((c) =>
      '<button type="button" class="cat-row' + (state.category === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' +
      '<span class="cat-dot" style="background:' + c.color + '"></span> ' + esc(trCat(c.id)) + '<span class="count">0</span></button>').join('');
    list.querySelectorAll('.cat-row').forEach((b) => b.addEventListener('click', () => {
      state.category = state.category === b.dataset.cat ? '' : b.dataset.cat;
      state.page = 1; render();
    }));
  }
}

/* ============ ÉTAT & RENDU ============ */
const state = { mode: 'found', search: '', category: '', city: '', dateFrom: '', dateTo: '', sort: 'recent', page: 1 };
const PER_PAGE = 6;
const $ = (id) => document.getElementById(id);
const $$ = (s) => document.querySelectorAll(s);
const isLost = () => state.mode === 'lost';
const currentDataset = () => (isLost() ? lostItems : foundItems);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (name, cls) => '<i data-lucide="' + name + '" class="' + cls + '" aria-hidden="true"></i>';
const setVal = (id, v) => { const el = $(id); if (el) el.value = v; };
const safeIcons = () => { try { window.lucide?.createIcons?.(); } catch (e) {} };
const fmtDate = (iso) => {
  try { return new Date(String(iso) + 'T12:00:00').toLocaleDateString(getLang() === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch (e) { return String(iso); }
};

function showToast(msg) {
  const t = $('toast'); if (!t) return;
  t.textContent = msg; t.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { t.hidden = true; }, 2200);
}

function syncModeTabs() {
  $('count-found') && ($('count-found').textContent = foundItems.length);
  $('count-lost') && ($('count-lost').textContent = lostItems.length);
  [['found', 'tab-found'], ['lost', 'tab-lost']].forEach(([m, id]) => {
    const b = $(id); if (!b) return;
    b.classList.toggle('active', state.mode === m);
    b.setAttribute('aria-selected', String(state.mode === m));
  });
  $$('[data-view]').forEach((a) => { const v = a.dataset.view; a.classList.toggle('active', (v === 'lost' || v === 'found') && v === state.mode); });
}

function syncModeTexts() {
  const n = getFiltered().length, lost = isLost(), many = getLang() === 'ar' ? n !== 1 : n > 1;
  const title = tr(lost ? 'title-lost' : 'title-found');
  if ($('page-title')) $('page-title').textContent = title;
  if ($('breadcrumb-current')) $('breadcrumb-current').textContent = title;
  if ($('hero-count')) $('hero-count').textContent = n + ' ' + tr(many ? 'result-many' : 'result-one');
  if ($('result-count')) $('result-count').innerHTML = '<strong class="text-neutral-900">' + n + '</strong> ' + esc(tr((lost ? 'count-lost-' : 'count-found-') + (many ? 'many' : 'one')));
  $('title-search-input')?.setAttribute('placeholder', tr(lost ? 'ph-search-lost' : 'ph-search-found'));
  if ($('date-label')) $('date-label').innerHTML = ico('calendar', 'w-3.5 h-3.5') + ' ' + esc(tr(lost ? 'date-lost' : 'date-found'));
}

function getFiltered() {
  const q = (state.search || '').trim().toLowerCase(), has = (s) => String(s || '').toLowerCase().includes(q);
  const out = currentDataset().filter((it) => {
    if (q && !(has(it.title) || has(it.desc) || has(it.city) || has(trCat(it.category)) || has(trPlace(it.city)))) return false;
    const d = String(it.date || '');
    return (!state.category || it.category === state.category) && (!state.city || it.city === state.city) &&
           (!state.dateFrom || d >= state.dateFrom) && (!state.dateTo || d <= state.dateTo);
  });
  const by = {
    recent: (a, b) => String(b.date).localeCompare(String(a.date)),
    oldest: (a, b) => String(a.date).localeCompare(String(b.date)),
    views: (a, b) => (b.views || 0) - (a.views || 0)
  };
  return out.sort(by[state.sort] || (() => 0));
}

/* photo, ou icône + dégradé de la catégorie quand l'annonce n'a pas de photo */
const mediaHTML = (it, cls) => it.emoji
  ? '<div class="' + cls + ' emoji-ph" style="' + phStyle(it) + '" aria-hidden="true"><span>' + it.emoji + '</span></div>'
  : '<img class="' + cls + '" src="' + esc(it.img) + '" alt="' + esc(it.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\'">';

function cardHTML(it, idx) {
  const lost = isLost(), place = esc(trPlace(it.city)), color = (CATEGORIES.find((c) => c.id === it.category) || {}).color || '#15803d';
  return (
    '<article class="item-card" style="animation-delay:' + Math.min(idx * 60, 300) + 'ms">' +
      '<div class="card-media">' + mediaHTML(it, '') +
        '<span class="badge-trouve' + (lost ? ' badge-perdu' : '') + '"><i data-lucide="' + (lost ? 'search' : 'badge-check') + '" class="w-3 h-3"></i> ' + esc(tr(lost ? 'badge-lost' : 'badge-found')) + '</span>' +
        '<span class="views-pill"><i data-lucide="eye" class="w-3 h-3"></i> ' + esc(it.views) + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<span class="card-cat" style="color:' + esc(color) + '">● ' + esc(trCat(it.category)) + '</span>' +
        '<h3 class="card-title">' + esc(it.title) + '</h3>' +
        '<p class="card-desc">' + esc(it.desc) + '</p>' +
        '<div class="card-meta"><span><i data-lucide="map-pin"></i> ' + place + '</span><span><i data-lucide="calendar"></i> ' + esc(fmtDate(it.date)) + '</span></div>' +
        '<div class="card-foot">' +
          '<span class="text-xs font-semibold text-neutral-400 inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ' + place + '</span>' +
          '<button type="button" class="card-link" data-open-modal="' + esc(it.id) + '">' + esc(tr('see-details')) + ' <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function applyViewMode() {
  const list = viewMode === 'list';
  $('results-grid')?.classList.toggle('list-view', list);
  [['view-grid-btn', !list], ['view-list-btn', list]].forEach(([id, on]) => {
    const b = $(id); if (!b) return;
    b.classList.toggle('view-active', on); b.classList.toggle('opacity-50', !on); b.setAttribute('aria-pressed', String(on));
  });
}

function renderActivePills() {
  const box = $('active-filters'); if (!box) return;
  const pills = [];
  if (state.search) pills.push(['search', '« ' + state.search + ' »']);
  if (state.category) pills.push(['category', trCat(state.category)]);
  if (state.city) pills.push(['city', trPlace(state.city)]);
  if (state.dateFrom || state.dateTo) pills.push(['date', (state.dateFrom || '…') + ' → ' + (state.dateTo || '…')]);
  box.innerHTML = pills.map(([k, l]) => '<span class="pill">' + esc(l) + '<button type="button" data-clear="' + k + '">×</button></span>').join('');
  box.querySelectorAll('[data-clear]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.clear;
    if (k === 'date') { state.dateFrom = state.dateTo = ''; setVal('date-from', ''); setVal('date-to', ''); }
    else { state[k] = ''; setVal({ search: 'title-search-input', city: 'city-select' }[k], ''); }
    state.page = 1; render();
  }));
}

function renderPagination(total) {
  const nav = $('pagination'); if (!nav) return;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  state.page = Math.min(state.page, pages);
  nav.innerHTML = total <= PER_PAGE ? '' : Array.from({ length: pages }, (_, i) =>
    '<button type="button" class="page-btn ' + (i + 1 === state.page ? 'active' : '') + '" data-page="' + (i + 1) + '">' + (i + 1) + '</button>').join('');
  nav.querySelectorAll('[data-page]').forEach((b) => b.addEventListener('click', () => { state.page = Number(b.dataset.page); render(); }));
}

function refreshCategoryCounts() {
  const counts = {};
  currentDataset().forEach((i) => { counts[i.category] = (counts[i.category] || 0) + 1; });
  $$('#category-list .cat-row').forEach((b) => {
    const el = b.querySelector('.count');
    if (el) el.textContent = counts[b.dataset.cat] || 0;
    b.classList.toggle('active', b.dataset.cat === state.category);
  });
}

function render() {
  const g = $('results-grid'); if (!g) return;
  syncModeTabs(); syncModeTexts(); refreshCategoryCounts();
  const filtered = getFiltered(), empty = filtered.length === 0;
  if ($('empty-state')) $('empty-state').hidden = !empty;
  g.hidden = empty;
  g.innerHTML = filtered.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE).map(cardHTML).join('');
  renderPagination(filtered.length); renderActivePills(); applyViewMode(); safeIcons();
}

function setMode(mode) {
  if (mode !== 'found' && mode !== 'lost') return;
  state.mode = mode; state.page = 1;
  if (location.hash !== '#' + mode) { try { history.replaceState(null, '', '#' + mode); } catch (e) {} }
  render();
  showToast(tr(mode === 'lost' ? 'toast-lost' : 'toast-found'));
}

function openModal(id) {
  const item = [...foundItems, ...lostItems].find((x) => Number(x.id) === Number(id));
  if (!item) return;
  item.views += 1;
  const lost = lostItems.some((x) => Number(x.id) === Number(id)), place = esc(trPlace(item.city));
  $('modal-body').innerHTML = mediaHTML(item, 'hero-img') +
    '<div class="modal-detail-content">' +
      '<div class="modal-tags-row">' +
        '<span class="modal-status-badge' + (lost ? ' is-lost' : '') + '">' + esc(tr(lost ? 'badge-lost' : 'badge-found')) + '</span>' +
        '<span class="modal-meta-pill">' + esc(trCat(item.category)) + '</span><span class="modal-meta-pill">' + place + '</span>' +
      '</div>' +
      '<h2 id="modal-title" class="modal-heading">' + esc(item.title) + '</h2>' +
      '<div class="modal-meta-line">' +
        '<span>' + ico('map-pin', 'w-3.5 h-3.5') + ' ' + place + '</span>' +
        '<span>' + ico('calendar', 'w-3.5 h-3.5') + ' ' + esc(fmtDate(item.date)) + '</span>' +
        '<span>' + ico('eye', 'w-3.5 h-3.5') + ' ' + esc(item.views) + ' ' + esc(tr('modal-views').toLowerCase()) + '</span>' +
      '</div>' +
      '<p class="modal-desc">' + esc(item.desc) + '</p>' +
      '<div class="modal-declare-box">' + ico('shield-alert', '') + '<span>' + esc(tr(lost ? 'declare-note-lost' : 'declare-note-found')) + '</span></div>' +
      '<div class="modal-actions">' +
        '<button type="button" id="modal-claim-btn" class="modal-claim-btn">' + ico('hand-helping', 'w-4 h-4') + ' ' + esc(tr(lost ? 'claim-lost' : 'claim-found')) + '</button>' +
        '<button type="button" id="modal-share-btn" class="modal-share-btn" aria-label="Partager">' + ico('share-2', 'w-4 h-4') + '</button>' +
      '</div>' +
    '</div>';
  $('modal-overlay').hidden = false;
  safeIcons(); render();

  $('modal-claim-btn')?.addEventListener('click', () => showToast(tr('declare-hint')));
  $('modal-share-btn')?.addEventListener('click', async () => {
    try { await navigator.clipboard?.writeText(location.origin + location.pathname + '#' + (lost ? 'lost' : 'found') + '-item-' + item.id); } catch (e) {}
    showToast(tr('share-toast'));
  });
}

function bindEvents() {
  const on = (id, evt, fn) => $(id)?.addEventListener(evt, fn);
  const go = (fn) => () => { fn(); state.page = 1; render(); };   // applique un changement de filtre et revient à la page 1

  on('tab-found', 'click', () => setMode('found'));
  on('tab-lost', 'click', () => setMode('lost'));
  document.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]')?.dataset.view;
    if (v !== 'lost' && v !== 'found') return;
    e.preventDefault(); e.stopImmediatePropagation();
    $('mobile-menu')?.classList.add('hidden');
    setMode(v);
  }, true);

  on('title-search-input', 'input', (e) => go(() => { state.search = e.target.value; })());
  on('title-apply-btn', 'click', go(() => {}));
  on('apply-filters', 'click', go(() => {}));
  [['title-sort-select', 'sort-select'], ['sort-select', 'title-sort-select']].forEach(([id, other]) =>
    on(id, 'change', (e) => { state.sort = e.target.value; setVal(other, state.sort); render(); }));
  on('city-select', 'change', (e) => go(() => { state.city = e.target.value; })());
  on('date-from', 'change', (e) => go(() => { state.dateFrom = e.target.value; })());
  on('date-to', 'change', (e) => go(() => { state.dateTo = e.target.value; })());

  $$('[data-range]').forEach((btn) => btn.addEventListener('click', () => {
    const days = Number(btn.dataset.range); if (!days) return;
    const to = new Date(), from = new Date();
    from.setDate(to.getDate() - days);
    state.dateFrom = from.toISOString().slice(0, 10); state.dateTo = to.toISOString().slice(0, 10);
    setVal('date-from', state.dateFrom); setVal('date-to', state.dateTo);
    state.page = 1; render();
  }));

  const reset = () => {
    Object.assign(state, { search: '', category: '', city: '', dateFrom: '', dateTo: '', sort: 'recent', page: 1 });
    ['title-search-input', 'city-select', 'date-from', 'date-to'].forEach((id) => setVal(id, ''));
    setVal('sort-select', 'recent'); setVal('title-sort-select', 'recent');
    render();
  };
  ['reset-filters', 'clear-filters-2', 'empty-reset'].forEach((id) => on(id, 'click', reset));

  on('view-grid-btn', 'click', () => { viewMode = 'grid'; render(); });
  on('view-list-btn', 'click', () => { viewMode = 'list'; render(); });
  on('results-grid', 'click', (e) => { const b = e.target.closest('[data-open-modal]'); if (b) openModal(b.dataset.openModal); });
  on('modal-close', 'click', () => { $('modal-overlay').hidden = true; });
  on('modal-overlay', 'click', (e) => { if (e.target === $('modal-overlay')) $('modal-overlay').hidden = true; });

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace('#', '').toLowerCase();
    if (h === 'lost' || h === 'found') setMode(h);
  });
  document.addEventListener('base:lang', () => { applyStaticTranslations(); render(); safeIcons(); });
}

document.addEventListener('DOMContentLoaded', () => {
  const h = location.hash.replace('#', '').toLowerCase();
  if (h === 'lost' || h === 'found') state.mode = h;
  applyStaticTranslations(); bindEvents(); render(); safeIcons();
});