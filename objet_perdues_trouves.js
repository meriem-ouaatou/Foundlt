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
    'skip-results': 'Aller aux résultats',
    'crumb-home': 'Accueil',
    'title-found': 'Objets Trouvés',
    'title-lost': 'Objets Perdus',
    'tab-lost': 'Perdus',
    'tab-found': 'Trouvés',
    'ph-search-found': 'Rechercher parmi les objets trouvés…',
    'ph-search-lost': 'Rechercher parmi les objets perdus…',
    'sort-recent': 'Plus récents',
    'sort-oldest': 'Plus anciens',
    'sort-views': 'Plus vus',
    'apply-btn': 'Appliquer',
    'filters-title': 'Filtres',
    'reset-btn': 'Réinitialiser',
    'clear-btn': 'Effacer',
    'cat-label': 'Catégorie',
    'place-label': 'Lieu à la faculté',
    'place-all': 'Tous les lieux',
    'date-found': 'Date de découverte',
    'date-lost': 'Date de perte',
    'date-from': 'Du',
    'date-to': 'Au',
    'range-7': '7 jours',
    'range-30': '30 jours',
    'range-90': '3 mois',
    'sort-label': 'Trier par',
    'results-label': 'Résultats',
    'result-one': 'résultat',
    'result-many': 'résultats',
    'count-found-one': 'objet trouvé',
    'count-found-many': 'objets trouvés',
    'count-lost-one': 'objet perdu',
    'count-lost-many': 'objets perdus',
    'view-grid': 'Vue grille',
    'view-list': 'Vue liste',
    'badge-found': 'TROUVÉ',
    'badge-lost': 'PERDU',
    'modal-found': 'Objet Trouvé',
    'modal-lost': 'Objet Perdu',
    'see-details': 'Voir les détails',
    'modal-place': 'Lieu',
    'modal-date': 'Date',
    'modal-views': 'Vues',
    'declare-note-found': 'Pour réclamer, présentez-vous au bureau avec votre carte étudiante et une preuve.',
    'declare-note-lost': 'Pour déclarer avoir aperçu ou retrouvé cet objet, signalez-le au bureau ou via la déclaration.',
    'declare-hint': 'Vérification requise sur place.',
    'claim-found': "C'est mon objet",
    'claim-lost': 'Je l\'ai vu — signaler',
    'share-toast': 'Lien copié dans le presse-papiers.',
    'empty-title': 'Aucun objet trouvé',
    'empty-desc': 'Essayez d’élargir vos critères : retirez un filtre, changez de lieu ou modifiez les dates.',
    'empty-reset': 'Réinitialiser les filtres',
    'toast-found': 'Objets trouvés',
    'toast-lost': 'Objets perdus',
    cats: {
      electronics: 'Électronique',
      accessories: 'Accessoires',
      documents: 'Documents',
      clothing: 'Vêtements',
      sports: 'Sport & Vélo',
      pets: 'Animaux'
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
      'Secrétariat': 'Secrétariat',
      'Laboratoire': 'Laboratoire',
      'Gymnase': 'Gymnase'
    }
  },
  ar: {
    'skip-results': 'الانتقال إلى النتائج',
    'crumb-home': 'الرئيسية',
    'title-found': 'الأشياء الموجودة',
    'title-lost': 'الأشياء المفقودة',
    'tab-lost': 'المفقودة',
    'tab-found': 'الموجودة',
    'ph-search-found': 'ابحث ضمن الأشياء الموجودة…',
    'ph-search-lost': 'ابحث ضمن الأشياء المفقودة…',
    'sort-recent': 'الأحدث',
    'sort-oldest': 'الأقدم',
    'sort-views': 'الأكثر مشاهدة',
    'apply-btn': 'تطبيق',
    'filters-title': 'الفلاتر',
    'reset-btn': 'إعادة ضبط',
    'clear-btn': 'مسح',
    'cat-label': 'الفئة',
    'place-label': 'المكان داخل الكلية',
    'place-all': 'جميع الأماكن',
    'date-found': 'تاريخ العثور',
    'date-lost': 'تاريخ الفقدان',
    'date-from': 'من',
    'date-to': 'إلى',
    'range-7': '7 أيام',
    'range-30': '30 يوماً',
    'range-90': '3 أشهر',
    'sort-label': 'ترتيب حسب',
    'results-label': 'النتائج',
    'result-one': 'نتيجة',
    'result-many': 'نتائج',
    'count-found-one': 'شيء موجود',
    'count-found-many': 'أشياء موجودة',
    'count-lost-one': 'شيء مفقود',
    'count-lost-many': 'أشياء مفقودة',
    'view-grid': 'عرض شبكة',
    'view-list': 'عرض قائمة',
    'badge-found': 'موجود',
    'badge-lost': 'مفقود',
    'modal-found': 'شيء موجود',
    'modal-lost': 'شيء مفقود',
    'see-details': 'عرض التفاصيل',
    'modal-place': 'المكان',
    'modal-date': 'التاريخ',
    'modal-views': 'المشاهدات',
    'declare-note-found': 'للتصريح بملكية هذا الشيء، توجه إلى المكتب مصحوباً ببطاقة الطالب وإثبات الملكية.',
    'declare-note-lost': 'للتصريح بمشاهدة أو العثور على هذا الشيء، أبلغ المكتب أو عبر التصريح.',
    'declare-hint': 'يلزم التحقق في عين المكان.',
    'claim-found': 'هذا غرضي',
    'claim-lost': 'لقد رأيته — أبلغ',
    'share-toast': 'تم نسخ الرابط إلى الحافظة.',
    'empty-title': 'لم يتم العثور على أي شيء',
    'empty-desc': 'حاول توسيع معايير البحث: أزل فلتراً، غيّر المكان أو عدّل التواريخ.',
    'empty-reset': 'إعادة ضبط الفلاتر',
    'toast-found': 'الأشياء الموجودة',
    'toast-lost': 'الأشياء المفقودة',
    cats: {
      electronics: 'إلكترونيات',
      accessories: 'إكسسوارات',
      documents: 'وثائق',
      clothing: 'ملابس',
      sports: 'رياضة ودراجات',
      pets: 'حيوانات'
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
      'Secrétariat': 'الكتابة العامة',
      'Laboratoire': 'المختبر',
      'Gymnase': 'القاعة الرياضية'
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
  const skip = document.querySelector('.skip-link');
  if (skip) skip.textContent = tr('skip-results');

  const crumbHome = document.querySelector('.crumb-link');
  if (crumbHome) crumbHome.textContent = tr('crumb-home');

  const tabLostSpan = $('tab-lost')?.querySelector('span:not(.mode-count)');
  const tabFoundSpan = $('tab-found')?.querySelector('span:not(.mode-count)');
  if (tabLostSpan) tabLostSpan.textContent = tr('tab-lost');
  if (tabFoundSpan) tabFoundSpan.textContent = tr('tab-found');

  const applySpan = $('title-apply-btn')?.querySelector('span');
  if (applySpan) applySpan.textContent = tr('apply-btn');

  const sortOpts = [
    { val: 'recent', key: 'sort-recent' },
    { val: 'oldest', key: 'sort-oldest' },
    { val: 'views', key: 'sort-views' }
  ];
  ['title-sort-select', 'sort-select'].forEach((id) => {
    const sel = $(id);
    if (!sel) return;
    sortOpts.forEach((o) => {
      const opt = sel.querySelector('option[value="' + o.val + '"]');
      if (opt) opt.textContent = tr(o.key);
    });
  });

  if ($('filter-title')) {
    $('filter-title').innerHTML = '<i data-lucide="sliders-horizontal" class="w-4 h-4 text-forest" aria-hidden="true"></i> ' + esc(tr('filters-title'));
  }
  if ($('reset-filters')) $('reset-filters').textContent = tr('reset-btn');
  if ($('clear-filters-2')) $('clear-filters-2').textContent = tr('clear-btn');

  const catLegend = document.querySelector('#category-list')?.closest('fieldset')?.querySelector('legend');
  if (catLegend) catLegend.innerHTML = '<i data-lucide="layout-grid" class="w-3.5 h-3.5" aria-hidden="true"></i> ' + esc(tr('cat-label'));

  const placeLabel = document.querySelector('label[for="city-select"]');
  if (placeLabel) placeLabel.innerHTML = '<i data-lucide="map-pin" class="w-3.5 h-3.5" aria-hidden="true"></i> ' + esc(tr('place-label'));

  const dateFromLabel = document.querySelector('label[for="date-from"]');
  const dateToLabel = document.querySelector('label[for="date-to"]');
  if (dateFromLabel) dateFromLabel.textContent = tr('date-from');
  if (dateToLabel) dateToLabel.textContent = tr('date-to');

  document.querySelectorAll('[data-range]').forEach((btn) => {
    const r = btn.getAttribute('data-range');
    if (r === '7') btn.textContent = tr('range-7');
    if (r === '30') btn.textContent = tr('range-30');
    if (r === '90') btn.textContent = tr('range-90');
  });

  if ($('sort-label')) {
    $('sort-label').innerHTML = '<i data-lucide="arrow-up-down" class="w-3.5 h-3.5" aria-hidden="true"></i> ' + esc(tr('sort-label'));
  }
  const applyFilterSpan = $('apply-filters')?.lastChild;
  if (applyFilterSpan && applyFilterSpan.nodeType === 3) applyFilterSpan.textContent = ' ' + tr('apply-btn');

  const resSection = document.querySelector('section.results');
  if (resSection) resSection.setAttribute('aria-label', tr('results-label'));
  if ($('view-grid-btn')) $('view-grid-btn').setAttribute('aria-label', tr('view-grid'));
  if ($('view-list-btn')) $('view-list-btn').setAttribute('aria-label', tr('view-list'));

  if ($('empty-title')) $('empty-title').textContent = tr('empty-title');
  if ($('empty-desc')) $('empty-desc').textContent = tr('empty-desc');
  if ($('empty-reset')) {
    $('empty-reset').innerHTML = '<i data-lucide="rotate-ccw" class="w-4 h-4" aria-hidden="true"></i> ' + esc(tr('empty-reset'));
  }

  const prevCity = state.city;
  const citySel = $('city-select');
  if (citySel) {
    citySel.innerHTML = '<option value="">' + esc(tr('place-all')) + '</option>' +
      FACULTY_PLACES.map((c) => '<option value="' + esc(c) + '">' + esc(trPlace(c)) + '</option>').join('');
    citySel.value = prevCity;
  }

  const list = $('category-list');
  if (list) {
    list.innerHTML = CATEGORIES.map((c) =>
      '<button type="button" class="cat-row' + (state.category === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' +
      '<span class="cat-dot" style="background:' + c.color + '"></span> ' + esc(trCat(c.id)) +
      '<span class="count">0</span></button>'
    ).join('');
    list.querySelectorAll('.cat-row').forEach((b) => {
      b.addEventListener('click', () => {
        const v = b.getAttribute('data-cat');
        state.category = state.category === v ? '' : v;
        state.page = 1;
        render();
      });
    });
  }
}

/* ============ ÉTAT & RENDU ============ */
const state = { mode: 'found', search: '', category: '', city: '', dateFrom: '', dateTo: '', sort: 'recent', page: 1 };
const PER_PAGE = 6;
const $ = (id) => document.getElementById(id);
const grid = () => $('results-grid');
const isLost = () => state.mode === 'lost';
const currentDataset = () => (isLost() ? lostItems : foundItems);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (iso) => {
  try {
    const loc = getLang() === 'ar' ? 'ar-MA' : 'fr-FR';
    return new Date(String(iso) + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });
  } catch (e) {
    return String(iso);
  }
};
const safeIcons = () => {
  try {
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  } catch (e) {}
};

function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { t.hidden = true; }, 2200);
}

function syncNavbarLinks() {
  document.querySelectorAll('[data-view]').forEach((a) => {
    const v = a.getAttribute('data-view');
    const active = (v === 'lost' || v === 'found') && v === state.mode;
    a.classList.toggle('active', active);
  });
}

function syncModeTabs() {
  const tf = $('tab-found');
  const tl = $('tab-lost');
  const cf = $('count-found');
  const cl = $('count-lost');
  if (cf) cf.textContent = String(foundItems.length);
  if (cl) cl.textContent = String(lostItems.length);
  if (tf) {
    const active = state.mode === 'found';
    tf.classList.toggle('active', active);
    tf.setAttribute('aria-selected', String(active));
  }
  if (tl) {
    const active = state.mode === 'lost';
    tl.classList.toggle('active', active);
    tl.setAttribute('aria-selected', String(active));
  }
  syncNavbarLinks();
}

function syncModeTexts() {
  const filtered = getFiltered();
  const n = filtered.length;
  const lost = isLost();
  const lang = getLang();

  if ($('page-title')) $('page-title').textContent = lost ? tr('title-lost') : tr('title-found');
  if ($('breadcrumb-current')) $('breadcrumb-current').textContent = lost ? tr('title-lost') : tr('title-found');

  const resWord = lang === 'ar'
    ? (n === 1 ? tr('result-one') : tr('result-many'))
    : (n > 1 ? tr('result-many') : tr('result-one'));
  if ($('hero-count')) $('hero-count').textContent = n + ' ' + resWord;

  const countWord = lang === 'ar'
    ? (lost ? (n === 1 ? tr('count-lost-one') : tr('count-lost-many')) : (n === 1 ? tr('count-found-one') : tr('count-found-many')))
    : (lost ? (n > 1 ? tr('count-lost-many') : tr('count-lost-one')) : (n > 1 ? tr('count-found-many') : tr('count-found-one')));

  if ($('result-count')) {
    $('result-count').innerHTML = '<strong class="text-neutral-900">' + n + '</strong> ' + esc(countWord);
  }
  if ($('title-search-input')) {
    $('title-search-input').setAttribute('placeholder', lost ? tr('ph-search-lost') : tr('ph-search-found'));
  }
  if ($('date-label')) {
    $('date-label').innerHTML = '<i data-lucide="calendar" class="w-3.5 h-3.5" aria-hidden="true"></i> ' + esc(lost ? tr('date-lost') : tr('date-found'));
  }
}

function getFiltered() {
  const q = (state.search || '').trim().toLowerCase();
  const out = currentDataset().filter((it) => {
    const catTranslated = trCat(it.category).toLowerCase();
    const placeTranslated = trPlace(it.city).toLowerCase();
    if (q && !(
      (it.title || '').toLowerCase().includes(q) ||
      (it.desc || '').toLowerCase().includes(q) ||
      (it.city || '').toLowerCase().includes(q) ||
      catTranslated.includes(q) ||
      placeTranslated.includes(q)
    )) return false;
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
}

function cardHTML(it, idx) {
  const lost = isLost();
  const placeName = trPlace(it.city);
  const catName = trCat(it.category);
  const catItem = CATEGORIES.find((c) => c.id === it.category);
  const color = (catItem && catItem.color) || '#15803d';

  return (
    '<article class="item-card" style="animation-delay:' + Math.min(idx * 60, 300) + 'ms">' +
      '<div class="card-media">' +
        (it.emoji ? '<div class="emoji-ph" style="' + phStyle(it) + '" aria-hidden="true"><span>' + it.emoji + '</span></div>' : '<img src="' + esc(it.img) + '" alt="' + esc(it.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\'">') +
        '<span class="badge-trouve' + (lost ? ' badge-perdu' : '') + '"><i data-lucide="' + (lost ? 'search' : 'badge-check') + '" class="w-3 h-3"></i> ' + esc(lost ? tr('badge-lost') : tr('badge-found')) + '</span>' +
        '<span class="views-pill"><i data-lucide="eye" class="w-3 h-3"></i> ' + esc(it.views) + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<span class="card-cat" style="color:' + esc(color) + '">● ' + esc(catName) + '</span>' +
        '<h3 class="card-title">' + esc(it.title) + '</h3>' +
        '<p class="card-desc">' + esc(it.desc) + '</p>' +
        '<div class="card-meta">' +
          '<span><i data-lucide="map-pin"></i> ' + esc(placeName) + '</span>' +
          '<span><i data-lucide="calendar"></i> ' + esc(fmtDate(it.date)) + '</span>' +
        '</div>' +
        '<div class="card-foot">' +
          '<span class="text-xs font-semibold text-neutral-400 inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ' + esc(placeName) + '</span>' +
          '<button type="button" class="card-link" data-open-modal="' + esc(it.id) + '">' + esc(tr('see-details')) + ' <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function applyViewMode() {
  const g = grid();
  const gb = $('view-grid-btn');
  const lb = $('view-list-btn');
  const isList = viewMode === 'list';
  if (g) g.classList.toggle('list-view', isList);
  if (gb) { gb.classList.toggle('view-active', !isList); gb.classList.toggle('opacity-50', isList); gb.setAttribute('aria-pressed', String(!isList)); }
  if (lb) { lb.classList.toggle('view-active', isList); lb.classList.toggle('opacity-50', !isList); lb.setAttribute('aria-pressed', String(isList)); }
}

function renderActivePills() {
  const box = $('active-filters');
  if (!box) return;
  const pills = [];
  if (state.search) pills.push({ k: 'search', l: '« ' + state.search + ' »' });
  if (state.category) pills.push({ k: 'category', l: trCat(state.category) });
  if (state.city) pills.push({ k: 'city', l: trPlace(state.city) });
  if (state.dateFrom || state.dateTo) pills.push({ k: 'date', l: (state.dateFrom || '…') + ' → ' + (state.dateTo || '…') });

  box.innerHTML = pills.map((p) => '<span class="pill">' + esc(p.l) + '<button type="button" data-clear="' + p.k + '">×</button></span>').join('');
  box.querySelectorAll('[data-clear]').forEach((b) => {
    b.addEventListener('click', () => {
      const k = b.getAttribute('data-clear');
      if (k === 'search') { state.search = ''; if ($('title-search-input')) $('title-search-input').value = ''; }
      if (k === 'category') state.category = '';
      if (k === 'city') { state.city = ''; if ($('city-select')) $('city-select').value = ''; }
      if (k === 'date') { state.dateFrom = ''; state.dateTo = ''; if ($('date-from')) $('date-from').value = ''; if ($('date-to')) $('date-to').value = ''; }
      state.page = 1;
      render();
    });
  });
}

function renderPagination(total) {
  const nav = $('pagination');
  if (!nav) return;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  if (state.page > pages) state.page = pages;
  if (total <= PER_PAGE) { nav.innerHTML = ''; return; }
  let html = '';
  for (let p = 1; p <= pages; p++) {
    html += '<button type="button" class="page-btn ' + (p === state.page ? 'active' : '') + '" data-page="' + p + '">' + p + '</button>';
  }
  nav.innerHTML = html;
  nav.querySelectorAll('[data-page]').forEach((b) => {
    b.addEventListener('click', () => {
      state.page = Number(b.getAttribute('data-page'));
      render();
    });
  });
}

function refreshCategoryCounts() {
  const counts = {};
  currentDataset().forEach((i) => { counts[i.category] = (counts[i.category] || 0) + 1; });
  document.querySelectorAll('#category-list .cat-row').forEach((b) => {
    const el = b.querySelector('.count');
    if (el) el.textContent = String(counts[b.getAttribute('data-cat')] || 0);
    const active = b.getAttribute('data-cat') === state.category;
    b.classList.toggle('active', active);
  });
}

function render() {
  const g = grid();
  const emptyEl = $('empty-state');
  if (!g) return;
  syncModeTabs();
  syncModeTexts();
  refreshCategoryCounts();
  const filtered = getFiltered();
  const slice = filtered.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
  const isEmpty = filtered.length === 0;
  if (emptyEl) emptyEl.hidden = !isEmpty;
  g.hidden = isEmpty;
  g.innerHTML = slice.map(cardHTML).join('');
  renderPagination(filtered.length);
  renderActivePills();
  applyViewMode();
  safeIcons();
}

function setMode(mode) {
  if (mode !== 'found' && mode !== 'lost') return;
  state.mode = mode;
  state.page = 1;
  if (location.hash !== '#' + mode) {
    try { history.replaceState(null, '', '#' + mode); } catch (e) {}
  }
  render();
  showToast(mode === 'lost' ? tr('toast-lost') : tr('toast-found'));
}

function openModal(id) {
  const item = [...foundItems, ...lostItems].find((x) => Number(x.id) === Number(id));
  if (!item) return;
  item.views += 1;
  const lost = lostItems.some((x) => Number(x.id) === Number(id));
  const placeName = trPlace(item.city);
  const catName = trCat(item.category);

  $('modal-body').innerHTML =
    (item.emoji ? '<div class="hero-img emoji-ph" style="' + phStyle(item) + '" aria-hidden="true"><span>' + item.emoji + '</span></div>' : '<img class="hero-img" src="' + esc(item.img) + '" alt="' + esc(item.title) + '" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\'">') +
    '<div class="modal-detail-content">' +
      '<div class="modal-tags-row">' +
        '<span class="modal-status-badge' + (lost ? ' is-lost' : '') + '">' + esc(lost ? tr('badge-lost') : tr('badge-found')) + '</span>' +
        '<span class="modal-meta-pill">' + esc(catName) + '</span>' +
        '<span class="modal-meta-pill">' + esc(placeName) + '</span>' +
      '</div>' +
      '<h2 id="modal-title" class="modal-heading">' + esc(item.title) + '</h2>' +
      '<div class="modal-meta-line">' +
        '<span><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ' + esc(placeName) + '</span>' +
        '<span><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ' + esc(fmtDate(item.date)) + '</span>' +
        '<span><i data-lucide="eye" class="w-3.5 h-3.5"></i> ' + esc(item.views) + ' ' + esc(tr('modal-views').toLowerCase()) + '</span>' +
      '</div>' +
      '<p class="modal-desc">' + esc(item.desc) + '</p>' +
      '<div class="modal-declare-box">' +
        '<i data-lucide="shield-alert" aria-hidden="true"></i>' +
        '<span>' + esc(lost ? tr('declare-note-lost') : tr('declare-note-found')) + '</span>' +
      '</div>' +
      '<div class="modal-actions">' +
        '<button type="button" id="modal-claim-btn" class="modal-claim-btn">' +
          '<i data-lucide="hand-helping" class="w-4 h-4" aria-hidden="true"></i> ' + esc(lost ? tr('claim-lost') : tr('claim-found')) +
        '</button>' +
        '<button type="button" id="modal-share-btn" class="modal-share-btn" aria-label="Partager">' +
          '<i data-lucide="share-2" class="w-4 h-4" aria-hidden="true"></i>' +
        '</button>' +
      '</div>' +
    '</div>';

  $('modal-overlay').hidden = false;
  safeIcons();
  render();

  $('modal-claim-btn')?.addEventListener('click', () => showToast(tr('declare-hint')));
  $('modal-share-btn')?.addEventListener('click', async () => {
    const shareUrl = location.origin + location.pathname + '#' + (lost ? 'lost' : 'found') + '-item-' + item.id;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch (e) {}
    showToast(tr('share-toast'));
  });
}

function bindEvents() {
  $('tab-found')?.addEventListener('click', () => setMode('found'));
  $('tab-lost')?.addEventListener('click', () => setMode('lost'));

  document.addEventListener('click', (e) => {
    const navItem = e.target.closest('[data-view]');
    if (!navItem) return;
    const v = navItem.getAttribute('data-view');
    if (v === 'lost' || v === 'found') {
      e.preventDefault();
      e.stopImmediatePropagation();
      const mm = $('mobile-menu');
      if (mm) mm.classList.add('hidden');
      setMode(v);
    }
  }, true);

  $('title-search-input')?.addEventListener('input', (e) => { state.search = e.target.value; state.page = 1; render(); });
  $('title-apply-btn')?.addEventListener('click', () => { state.page = 1; render(); });
  $('apply-filters')?.addEventListener('click', () => { state.page = 1; render(); });

  $('title-sort-select')?.addEventListener('change', (e) => { state.sort = e.target.value; if ($('sort-select')) $('sort-select').value = state.sort; render(); });
  $('sort-select')?.addEventListener('change', (e) => { state.sort = e.target.value; if ($('title-sort-select')) $('title-sort-select').value = state.sort; render(); });
  $('city-select')?.addEventListener('change', (e) => { state.city = e.target.value; state.page = 1; render(); });
  $('date-from')?.addEventListener('change', (e) => { state.dateFrom = e.target.value; state.page = 1; render(); });
  $('date-to')?.addEventListener('change', (e) => { state.dateTo = e.target.value; state.page = 1; render(); });

  document.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const days = Number(btn.getAttribute('data-range'));
      if (!days) return;
      const toDate = new Date();
      const fromDate = new Date();
      fromDate.setDate(toDate.getDate() - days);
      const toStr = toDate.toISOString().slice(0, 10);
      const fromStr = fromDate.toISOString().slice(0, 10);
      state.dateFrom = fromStr;
      state.dateTo = toStr;
      if ($('date-from')) $('date-from').value = fromStr;
      if ($('date-to')) $('date-to').value = toStr;
      state.page = 1;
      render();
    });
  });

  const resetFn = () => {
    state.search = ''; state.category = ''; state.city = ''; state.dateFrom = ''; state.dateTo = ''; state.sort = 'recent'; state.page = 1;
    if ($('title-search-input')) $('title-search-input').value = '';
    if ($('city-select')) $('city-select').value = '';
    if ($('date-from')) $('date-from').value = '';
    if ($('date-to')) $('date-to').value = '';
    if ($('sort-select')) $('sort-select').value = 'recent';
    if ($('title-sort-select')) $('title-sort-select').value = 'recent';
    render();
  };
  $('reset-filters')?.addEventListener('click', resetFn);
  $('clear-filters-2')?.addEventListener('click', resetFn);
  $('empty-reset')?.addEventListener('click', resetFn);

  $('view-grid-btn')?.addEventListener('click', () => { viewMode = 'grid'; render(); });
  $('view-list-btn')?.addEventListener('click', () => { viewMode = 'list'; render(); });

  $('results-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-modal]');
    if (btn) openModal(btn.getAttribute('data-open-modal'));
  });
  $('modal-close')?.addEventListener('click', () => { $('modal-overlay').hidden = true; });
  $('modal-overlay')?.addEventListener('click', (e) => { if (e.target === $('modal-overlay')) $('modal-overlay').hidden = true; });

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace('#', '').toLowerCase();
    if (h === 'lost' || h === 'found') setMode(h);
  });

  document.addEventListener('base:lang', () => {
    applyStaticTranslations();
    render();
    safeIcons();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const h = location.hash.replace('#', '').toLowerCase();
  if (h === 'lost' || h === 'found') state.mode = h;
  applyStaticTranslations();
  bindEvents();
  render();
  safeIcons();
});