/* acceuil.js — traductions FR/AR + icônes + annonces + bouton « haut de page » */
const T = {
  fr: {
    'h-t1': 'Perdu à la fac ?', 'h-em': 'Retrouvé', 'h-t2': 'avec FoundIt FSSM.',
    'h-p1': "La plateforme d'entraide des étudiants de Semlalia. Vous déclarez en ligne, puis vous déposez ou récupérez ",
    'h-s1': "en personne auprès d'un responsable", 'h-p2': '. Par sécurité, ', 'h-s2': 'aucun contact direct entre étudiants', 'h-p3': '.',
    'h-lost': "J'ai perdu un objet", 'h-found': "J'ai trouvé un objet",
    b1: 'Dépôt physique obligatoire', b2: "Carte d'étudiant vérifiée", b3: 'Responsables officiels',
    q1: 'Voir les annonces', q2: 'Voir les dépôts',
    'a-eye': 'Les annonces du campus', 'a-t1': 'Les dernières ', 'a-hl': 'annonces', 'a-t2': ' déclarées',
    'a-sub': 'Un objet perdu ou trouvé sur le campus apparaît ici dès sa déclaration. Parcourez les catégories, puis déclarez la vôtre.',
    c1: 'Clés', c2: "Carte d'étudiant", c3: 'Sacs & pochettes', c4: 'Lunettes', c5: 'Parapluies', c6: 'Cahiers & livres', c7: 'Argent', c8: 'Autres',
    e1: 'Aucune annonce pour le moment.', e2: 'Les objets déclarés par les étudiants apparaîtront ici automatiquement. Soyez le premier à signaler une perte ou une trouvaille.', e3: 'Déclarer un objet →',
    'ph-fb': 'Faculté', 't-lieu': 'Lieu :', 't-date': 'Date :', 't-more': 'Voir détail',
    n1: 'Vous ne savez pas comment déposer ?', n2: "Découvrez les étapes : déclaration en ligne, dépôt en main propre, vérification par carte d'étudiant.", n3: 'Accéder à la page Comment ça marche',
    'd-eye': 'Points de dépôt officiels', 'd-t1': 'Trois lieux ', 'd-hl': 'où déposer', 'd-t2': ' et récupérer',
    'd-sub': "Le dépôt physique est obligatoire. Présentez-vous avec votre carte d'étudiant, le responsable s'occupe du reste.",
    m1: 'Sécurité · Entrée', m2: 'Sécurité · Intérieur', m3: 'Commerce · Devant fac',
    p1r: 'Agent de sécurité', p1t: 'Sécurité — entrée principale', p1d: "Juste à l'entrée principale de la faculté. Idéal pour déposer un objet volumineux ou récupérer votre bien en passant.",
    p2r: 'Tenue agent intérieur', p2t: 'Poste de sécurité intérieur', p2d: "À l'intérieur de la faculté, reconnaissable à la tenue des agents. Parfait pour les objets trouvés en amphi et en salles.",
    p3r: 'Propriétaire du commerce', p3t: 'Commerce devant la faculté', p3d: "L'épicerie située juste devant la faculté. Remettez l'objet directement à son propriétaire, gardé en lieu sûr.",
    r1: "N'oubliez pas votre carte d'étudiant", r2: "Sans elle, aucune restitution n'est possible. Le responsable vérifie votre identité à chaque remise, en face à face."
  },
  ar: {
    'h-t1': 'ضاع منك شيء في الكلية؟', 'h-em': 'استرجعه', 'h-t2': 'مع FoundIt FSSM.',
    'h-p1': 'منصّة تضامن طلبة السملالية. تصرّح عبر الإنترنت، ثم تودع أو تسترجع الغرض ',
    'h-s1': 'شخصياً لدى مسؤول', 'h-p2': '. حفاظاً على الأمان، ', 'h-s2': 'لا يوجد أي تواصل مباشر بين الطلبة', 'h-p3': '.',
    'h-lost': 'ضاع مني غرض', 'h-found': 'وجدت غرضاً',
    b1: 'الإيداع الفعلي إلزامي', b2: 'التحقق من بطاقة الطالب', b3: 'مسؤولون رسميون',
    q1: 'عرض الإعلانات', q2: 'عرض نقاط الإيداع',
    'a-eye': 'إعلانات الحرم الجامعي', 'a-t1': 'آخر ', 'a-hl': 'الإعلانات', 'a-t2': ' المصرَّح بها',
    'a-sub': 'يظهر هنا كل غرض مفقود أو موجود في الحرم الجامعي بمجرد التصريح به. تصفّح الفئات ثم صرّح بغرضك.',
    c1: 'مفاتيح', c2: 'بطاقة الطالب', c3: 'حقائب ومحافظ', c4: 'نظارات', c5: 'مظلات', c6: 'دفاتر وكتب', c7: 'مال', c8: 'أخرى',
    e1: 'لا توجد إعلانات حالياً.', e2: 'ستظهر هنا تلقائياً الأغراض التي يصرّح بها الطلبة. كن أول من يبلّغ عن غرض ضائع أو موجود.', e3: 'التصريح بغرض ←',
    'ph-fb': 'الكلية', 't-lieu': 'المكان :', 't-date': 'التاريخ :', 't-more': 'عرض التفاصيل',
    n1: 'لا تعرف كيف تودع الغرض؟', n2: 'اكتشف الخطوات: التصريح عبر الإنترنت، التسليم باليد، والتحقق ببطاقة الطالب.', n3: 'الانتقال إلى صفحة كيف يعمل',
    'd-eye': 'نقاط الإيداع الرسمية', 'd-t1': 'ثلاثة أماكن ', 'd-hl': 'للإيداع', 'd-t2': ' والاسترجاع',
    'd-sub': 'الإيداع الفعلي إلزامي. قدّم بطاقة الطالب وسيتكفّل المسؤول بالباقي.',
    m1: 'الأمن · المدخل', m2: 'الأمن · الداخل', m3: 'محل تجاري · أمام الكلية',
    p1r: 'عون أمن', p1t: 'الأمن — المدخل الرئيسي', p1d: 'عند المدخل الرئيسي للكلية مباشرة. مثالي لإيداع غرض كبير أو لاسترجاع غرضك أثناء مرورك.',
    p2r: 'عون بزيّ رسمي بالداخل', p2t: 'مركز الأمن الداخلي', p2d: 'داخل الكلية، ويُعرف بزيّ الأعوان. مناسب للأغراض الموجودة في المدرجات والقاعات.',
    p3r: 'صاحب المحل', p3t: 'محل أمام الكلية', p3d: 'البقالة الموجودة أمام الكلية مباشرة. سلّم الغرض لصاحب المحل، وسيحتفظ به في مكان آمن.',
    r1: 'لا تنسَ بطاقة الطالب', r2: 'بدونها لا يمكن استرجاع أي غرض. يتحقق المسؤول من هويتك عند كل تسليم، وجهاً لوجه.'
  }
};
const icons = () => window.lucide && window.lucide.createIcons();
const retranslate = () => window.Base && window.Base.setLanguage(document.documentElement.lang || 'fr');

if (window.Base) window.Base.addTranslations(T);   // ajoute nos textes à ceux de base.js
icons();

/* Annonces : /api/annonces doit renvoyer du JSON (tableau ou {annonces:[...]}) ; sinon l'état vide reste affiché */
async function renderAnnonces() {
  const mount = document.getElementById('dernieres-annonces');
  const tpl = document.getElementById('annonce-card-template');
  if (!mount || !tpl) return;
  try {
    const get = t => (window.Base ? window.Base.items(t) : []).map(x => ({ ...x, type: t }));
const list = [...get('lost'), ...get('found')]
  .sort((a, b) => (b.created || 0) - (a.created || 0))
  .map(x => ({
    categorie: x.c, lieu: x.l, titre: x.t, description: x.ds || x.t,
    date: new Date(Date.now() - x.d * 864e5).toLocaleDateString('fr-FR'),
    pointDepot: 'Dépôt physique obligatoire', photo: x.ph,
    lien: x.type === 'found' ? 'objet_perdues_trouves.html#found' : 'objet_perdues_trouves.html#lost'
  }));
if (!list.length) return;
    mount.innerHTML = '';
    mount.classList.add('has-data');
    list.slice(0, 6).forEach(a => {
      if (!a || typeof a !== 'object') return;
      const n = tpl.content.cloneNode(true), f = k => n.querySelector(`[data-field="${k}"]`);
      f('categorie').textContent = a.categorie || a.category || 'Autres';
      f('lieu').textContent = a.lieu || a.place || '—';
      f('date').textContent = a.date || '—';
      f('description').textContent = a.description || a.titre || a.title || '';
      f('point-depot').textContent = a.pointDepot || a.point_depot || a.depot || '—';
      const src = a.photo || a.image, img = f('photo');
      if (typeof src === 'string' && src) {
        img.src = src; img.alt = a.titre || a.title || ''; img.hidden = false;
        n.querySelector('.annonce-photo-fallback').style.display = 'none';
      }
      const type = String(a.type || a.statut || '').toLowerCase();
      f('lien').href = a.lien || a.url || a.link || a.href || (/trouv|found/.test(type) ? 'objettrouves.html' : 'objetperdues.html');
      mount.appendChild(n);
    });
    icons(); retranslate(); window.revealCards && window.revealCards();   // icônes + traduction + apparition des cartes
  } catch (e) { console.warn('annonces indisponibles', e); }
}
renderAnnonces();

/* bouton « haut de page » */
const top = document.getElementById('toTop');
if (top) {
  const t = () => top.classList.toggle('show', (window.scrollY || 0) > 600);
  addEventListener('scroll', t, { passive: true }); t();
  top.onclick = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

/* ---------- apparition au scroll : un bloc après l'autre ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = !calm && 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('in'); io.unobserve(el);
    // après l'animation on retire les classes pour retrouver les effets hover normaux
    setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d'); }, 1500);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) : null;

function reveal(list, step = 110) {
  if (!io) return;
  [...list].forEach((el, i) => {
    if (el.classList.contains('reveal')) return;
    el.style.setProperty('--d', Math.min(i, 8) * step + 'ms');   // les éléments d'un même groupe arrivent en cascade
    el.classList.add('reveal');
    io.observe(el);
  });
}
const q = s => document.querySelectorAll(s);
['#annonces', '#depots'].forEach(s => reveal(q(`${s} .eyebrow, ${s} .h2, ${s} .sub`), 120));
reveal(q('.cat-row .cat-pill'), 70);
reveal(q('#dernieres-annonces .annonces-empty'));
reveal(q('.annonces-help, .annonces-links'), 150);
reveal(q('.campus-map'));
reveal(q('.depot-cards .cp-card'), 160);
reveal(q('.id-reminder'));
window.revealCards = () => reveal(q('#dernieres-annonces .annonce-card'), 130);   // cartes chargées depuis l'API