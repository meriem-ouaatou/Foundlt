// ═══════════════════════════════════════════════════
// ⚙️ CONFIGURATION DES LIENS SOCIAUX — MODIFIEZ ICI
// ═══════════════════════════════════════════════════
// 👉 Pour changer un lien, modifiez l'URL ci-dessous + l'attribut data-qr / data-copy / href dans le HTML.
// Les QR codes sont générés automatiquement depuis ces URLs.
const SOCIAL_LINKS = {
  facebook: { profile: 'https://www.facebook.com/foundit.univ', followers: '12,4 k abonnés', button: 'Partager' },
  instagram: { profile: 'https://www.instagram.com/foundit.univ', followers: '8,9 k abonnés', button: 'Copier le lien' },
  youtube: { profile: 'https://www.youtube.com/@foundit-univ', followers: '3,2 k abonnés', button: 'Copier le lien' },
  linkedin: { profile: 'https://www.linkedin.com/company/foundit-univ', followers: '6,7 k abonnés', button: 'Partager' },
  github: { profile: 'https://github.com/foundit-univ', followers: 'Open-source · Soutenez-nous', button: 'Voir le projet' }
};
const state = { path: 'lost', shares: 2348 };

// ── HERO : captions partagées (rotation indépendante vidéo) ──
const HERO_CAPTIONS = ['Un objet perdu ?', 'Une communauté prête à aider.', 'Une récupération sécurisée.', 'Avec FoundIt, chaque objet mérite de retrouver son propriétaire.'];
let heroCapIdx = 0;
let heroCapTimer = null;
function renderHeroCaption() {
  try {
    const captionEl = document.getElementById('video-caption');
    if (captionEl) captionEl.textContent = HERO_CAPTIONS[heroCapIdx];
    document.querySelectorAll('.caption-row .cap').forEach((c, i) => c.classList.toggle('is-active', i === heroCapIdx));
  } catch (e) { console.warn('Rendu caption hero impossible', e); }
}
function initCaptionLoop() {
  const caps = document.querySelectorAll('.caption-row .cap');
  if (!caps || caps.length === 0) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderHeroCaption();
  if (reduce) return;
  if (heroCapTimer !== null) return;
  heroCapTimer = setInterval(() => {
    try {
      heroCapIdx = (heroCapIdx + 1) % HERO_CAPTIONS.length;
      renderHeroCaption();
    } catch (e) { console.warn('Rotation captions hero impossible', e); }
  }, 2500);
  window.addEventListener('pagehide', () => { if (heroCapTimer !== null) { clearInterval(heroCapTimer); heroCapTimer = null; } });
}

// ── HERO : count-up des 3 stats (une seule fois) ──
function formatHeroStat(value, suffix) {
  const s = (suffix || '').trim();
  return String(value) + ' ' + s;
}
function animateHeroStat(el, target, suffix) {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = formatHeroStat(target, suffix); return; }
  const duration = 1350;
  const start = performance.now();
  function frame(now) {
    try {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = formatHeroStat(val, suffix);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = formatHeroStat(target, suffix);
    } catch (e) { console.warn('Animation stat hero impossible', e); el.textContent = formatHeroStat(target, suffix); }
  }
  requestAnimationFrame(frame);
}
function initHeroStats() {
  const stats = document.querySelectorAll('.hero-stats .stat strong[data-count-target]');
  if (!stats || stats.length === 0) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  stats.forEach((el) => {
    try {
      const target = parseInt(el.getAttribute('data-count-target'), 10);
      const suffix = el.getAttribute('data-count-suffix') || '';
      if (Number.isNaN(target)) return;
      if (reduce) { el.textContent = formatHeroStat(target, suffix); return; }
      el.textContent = formatHeroStat(0, suffix);
    } catch (e) { console.warn('Initialisation stat hero impossible', e); }
  });
  if (reduce) return;
  const container = document.querySelector('.hero-stats');
  if (!container) { stats.forEach((el) => { const t = parseInt(el.getAttribute('data-count-target'), 10); if (!Number.isNaN(t)) animateHeroStat(el, t, el.getAttribute('data-count-suffix') || ''); }); return; }
  let done = false;
  function runOnce() {
    if (done) return;
    done = true;
    stats.forEach((el) => {
      const t = parseInt(el.getAttribute('data-count-target'), 10);
      if (Number.isNaN(t)) return;
      animateHeroStat(el, t, el.getAttribute('data-count-suffix') || '');
    });
  }
  try {
    if (!('IntersectionObserver' in window)) { runOnce(); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { runOnce(); try { io.disconnect(); } catch (e) { console.warn(e); } } });
    }, { threshold: 0.4 });
    io.observe(container);
  } catch (e) { console.warn('Observer stats hero impossible', e); runOnce(); }
}

function initIcons() {
  try { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); }
  catch (e) { console.warn('Icônes Lucide non initialisées', e); }
}
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.hidden = false;
  toast.textContent = msg;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toast.hidden = true; }, 2800);
}

function setPath(next, opts = {}) {
  if (next !== 'lost' && next !== 'found') return;
  state.path = next;
  const toggle = document.getElementById('path-toggle');
  const tabLost = document.getElementById('tab-lost');
  const tabFound = document.getElementById('tab-found');
  const panelLost = document.getElementById('steps-lost');
  const panelFound = document.getElementById('steps-found');
  const hint = document.getElementById('toggle-hint');
  if (!toggle || !tabLost || !tabFound || !panelLost || !panelFound) return;
  toggle.dataset.active = next;
  const isLost = next === 'lost';
  tabLost.classList.toggle('is-active', isLost);
  tabFound.classList.toggle('is-active', !isLost);
  tabLost.setAttribute('aria-selected', String(isLost));
  tabFound.setAttribute('aria-selected', String(!isLost));
  const showEl = isLost ? panelLost : panelFound;
  const hideEl = isLost ? panelFound : panelLost;
  hideEl.hidden = true;
  hideEl.classList.remove('is-visible');
  showEl.hidden = false;
  void showEl.offsetWidth;
  showEl.classList.add('is-visible');
  showEl.querySelectorAll('.reveal').forEach((c, i) => {
    c.classList.remove('is-in');
    setTimeout(() => requestAnimationFrame(() => c.classList.add('is-in')), 60 * i + 40);
  });
  if (hint) hint.innerHTML = isLost
    ? 'Affichage : <strong>Parcours Perdu</strong> — 5 étapes vers la récupération'
    : 'Affichage : <strong>Parcours Trouvé</strong> — 5 étapes vers une bonne action';
  try { initIcons(); } catch (e) { console.warn(e); }
  if (!opts.silent) showToast(isLost ? "Affichage : J'ai perdu un objet — 5 étapes" : "Affichage : J'ai trouvé un objet — 5 étapes");
}
function initToggle() {
  document.querySelectorAll('#path-toggle [data-path]').forEach((btn) => {
    btn.addEventListener('click', () => setPath(btn.dataset.path));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = state.path === 'lost' ? 'found' : 'lost';
        setPath(next);
        const t = document.querySelector('#path-toggle [data-path="' + next + '"]');
        if (t) t.focus();
      }
    });
  });
  document.querySelectorAll('[data-goto-path]').forEach((a) => {
    a.addEventListener('click', () => setPath(a.getAttribute('data-goto-path'), { silent: true }));
  });
}
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el) => io.observe(el));
}

const captions = HERO_CAPTIONS;
function initVideo() {
  const video = document.getElementById('foundit-video');
  const overlay = document.getElementById('video-overlay');
  const playBtn = document.getElementById('play-btn');
  if (!video || !overlay || !playBtn) return;
  let sourceMissing = false;
  function keepPosterFallback(reason) {
    sourceMissing = true;
    try { video.removeAttribute('src'); video.load(); } catch (e) { console.warn('Repli poster vidéo :', e); }
    overlay.classList.remove('is-hidden');
    if (reason) console.warn('Source vidéo /video/foundit-presentation.mp4 introuvable', reason);
    else console.warn('Source vidéo /video/foundit-presentation.mp4 introuvable');
  }
  const sourceEl = video.querySelector('source');
  if (sourceEl) sourceEl.addEventListener('error', () => keepPosterFallback(), { once: true });
  video.addEventListener('error', () => { if (video.networkState === 3 || (video.readyState === 0 && !video.currentSrc)) keepPosterFallback(); }, true);
  async function togglePlay() {
    if (sourceMissing) { overlay.classList.remove('is-hidden'); showToast('Vidéo bientôt disponible — découvrez les étapes ci-dessous.'); return; }
    try { if (video.paused) await video.play(); else video.pause(); }
    catch (e) { console.warn('Lecture vidéo impossible, fichier /video/foundit-presentation.mp4 peut être absent', e); keepPosterFallback(e); showToast('Vidéo bientôt disponible — découvrez les étapes ci-dessous.'); }
  }
  playBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
  overlay.addEventListener('click', togglePlay);
  video.addEventListener('play', () => { overlay.classList.add('is-hidden'); });
  const showOverlay = () => { overlay.classList.remove('is-hidden'); };
  video.addEventListener('pause', showOverlay);
  video.addEventListener('ended', showOverlay);
  playBtn.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); togglePlay(); } });
}

function animateCounter(from, to) {
  const el = document.getElementById('share-total');
  if (!el) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = to.toLocaleString('fr-FR') + ' partages'; return; }
  const start = performance.now();
  const dur = 600;
  function frame(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(from + (to - from) * eased);
    el.textContent = val.toLocaleString('fr-FR') + ' partages';
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function bumpShares() {
  const from = state.shares;
  state.shares += 1;
  animateCounter(from, state.shares);
}
function buildQrUrl(profileUrl) {
  return 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&color=2D3436&bgcolor=FFFFFF&data=' + encodeURIComponent(profileUrl);
}
function initQrCodes() {
  document.querySelectorAll('img.share-qr').forEach((img) => {
    try {
      const card = img.closest('.share-card');
      const key = (card && card.getAttribute('data-share')) || '';
      const fallbackProfile = (SOCIAL_LINKS[key] && SOCIAL_LINKS[key].profile) || window.location.href;
      const target = img.getAttribute('data-qr') || fallbackProfile;
      img.src = buildQrUrl(target);
      img.loading = 'lazy';
      img.decoding = 'async';
      img.onerror = () => {
        img.onerror = null;
        console.warn('QR indisponible pour ' + target + ' — vérifiez la connexion à api.qrserver.com');
        img.style.display = 'none';
      };
    } catch (e) { console.warn('Génération QR impossible', e); }
  });
}
function initShare() {
  initQrCodes();
  initShareHero();
  initPeekDogs();
  document.querySelectorAll('.share-card').forEach((card) => {
    const kind = card.getAttribute('data-share') || 'unknown';
    const cfg = SOCIAL_LINKS[kind];
    const shareBtn = card.querySelector('[data-action="share"]');
    const copyBtn = card.querySelector('[data-action="copy"]');
    const visitBtn = card.querySelector('[data-action="visit"]');
    if (shareBtn) {
      shareBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const href = shareBtn.getAttribute('href');
        if (!href) return;
        try { window.open(href, '_blank', 'width=600,height=540,menubar=no,toolbar=no'); }
        catch (err) { console.warn('Fenêtre de partage bloquée', err); window.location.href = href; }
        showToast('Merci ! Vous aidez FoundIt à grandir 🐾');
        bumpShares();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const link = copyBtn.getAttribute('data-copy') || (cfg && cfg.profile) || window.location.href;
        const done = () => { showToast('Lien copié ! Partagez FoundIt autour de vous 🐾'); bumpShares(); };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(done).catch(() => { done(); });
          } else {
            const ta = document.createElement('textarea');
            ta.value = link;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (err) { console.warn('Copie impossible', err); }
            document.body.removeChild(ta);
            done();
          }
        } catch (err) { console.warn('Copie impossible', err); done(); }
      });
    }
    if (visitBtn) {
      visitBtn.addEventListener('click', () => {
        showToast('Merci ! Découvrez notre projet open-source sur GitHub 🐶');
        bumpShares();
      });
    }
  });
}
function initShareHero() {
  const hero = document.getElementById('share-hero');
  if (!hero || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { hero.classList.add('is-in'); io.disconnect(); }
    });
  }, { threshold: 0.4 });
  io.observe(hero);
}
function initPeekDogs() {
  const dogs = document.querySelectorAll('.dog-peek');
  if (!dogs.length) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    dogs.forEach((d) => d.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const card = el.closest('.share-card');
      let idx = 0;
      if (card && card.parentElement) {
        const cards = Array.from(card.parentElement.querySelectorAll('.share-card'));
        idx = Math.max(0, cards.indexOf(card));
      }
      setTimeout(() => { el.classList.add('is-in'); }, idx * 120);
      io.unobserve(el);
      const remaining = document.querySelectorAll('.dog-peek:not(.is-in)');
      if (remaining.length === 0) io.disconnect();
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -20px 0px' });
  dogs.forEach((d) => io.observe(d));
}

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initToggle();
  initReveal();
  initVideo();
  initCaptionLoop();
  initHeroStats();
  initShare();
  setPath('lost', { silent: true });
  setTimeout(initIcons, 600);
});

/* ═══════════════════════════════════════════════════
   TRADUCTION FR → AR  (liée au bouton FR/AR de base.js)
   Thème clair/sombre : géré par base.js (html.dark) + comment.css
   ═══════════════════════════════════════════════════ */
const AR = {
"Aller au contenu":"انتقل إلى المحتوى",
"Comment ça marche ?":"كيف يعمل؟",
"Chaque objet perdu mérite de":"كل غرض مفقود يستحق أن",
"retrouver son propriétaire.":"يجد صاحبه.",
"Suivez l'histoire d'une étudiante de la FSSM : elle perd son portefeuille sur le campus, le déclare en 2 minutes sur FoundIt, une camarade le dépose au Bureau des objets trouvés, le responsable vérifie son identité, et elle le récupère avec le sourire. Une ambiance universitaire marocaine, solidaire et sécurisée.":"تابع حكاية طالبة من كلية العلوم السملالية: تفقد محفظتها داخل الحرم الجامعي، وتصرّح بها في دقيقتين على FoundIt، فتودعها زميلة لها في مكتب الأشياء الموجودة، ويتحقق المسؤول من هويتها، وتسترجعها مبتسمة. أجواء جامعية مغربية، متضامنة وآمنة.",
"J'ai perdu un objet":"ضاع لي شيء",
"J'ai trouvé un objet":"وجدت شيئًا",
"Sous-titres FR":"ترجمة بالفرنسية",
"Un objet perdu ?":"ضاع منك شيء؟",
"Une communauté prête à aider.":"مجتمع مستعد للمساعدة.",
"Une récupération sécurisée.":"استرجاع آمن.",
"Avec FoundIt, chaque objet mérite de retrouver son propriétaire.":"مع FoundIt، كل غرض يستحق أن يجد صاحبه.",
"Bureau officiel des objets trouvés":"المكتب الرسمي للأشياء الموجودة",
"Plébiscité par 24 000+ étudiants":"يحظى بثقة أكثر من 24 000 طالب",
"Perdu quelque chose ?":"ضاع منك شيء؟",
"On vous aide à le retrouver.":"نساعدك على إيجاده.",
"FoundIt n'est pas une marketplace entre particuliers. Chaque récupération physique est centralisée, vérifiée et remise par le Bureau officiel des objets trouvés de votre université — en toute sécurité, avec suivi et confidentialité.":"FoundIt ليس سوقًا بين الأفراد. كل عملية استرجاع فعلية تتم مركزيًا، ويتم التحقق منها وتسليمها من طرف المكتب الرسمي للأشياء الموجودة في جامعتك — في أمان تام، مع تتبّع وسرّية.",
"taux de récupération":"نسبة الاسترجاع",
"correspondance moyenne":"متوسط وقت المطابقة",
"remises vérifiées":"تسليمات موثّقة",
"Pourquoi centraliser ? Jamais de rendez-vous entre inconnus.":"لماذا المركزية؟ لا مواعيد أبدًا بين غرباء.",
"Les personnes qui trouvent déposent au Bureau. Les propriétaires récupèrent au Bureau avec pièce d'identité + preuve. Votre adresse et votre téléphone restent privés.":"من يعثر على شيء يودعه في المكتب. وأصحابه يسترجعونه من المكتب بإدلاء وثيقة الهوية + إثبات الملكية. عنوانك ورقم هاتفك يبقيان خاصَّين.",
"Centre étudiant, Bur. 104":"مركز الطلبة، المكتب 104",
"Lun–Ven · 9h–17h":"الاثنين–الجمعة · 9:00–17:00",
"Fonctionnement":"طريقة العمل",
"Choisissez votre situation":"اختر وضعيتك",
"Deux parcours simples, une seule destination sûre — le Bureau des objets trouvés. Sélectionnez votre parcours pour voir étape par étape ce qui se passe.":"مساران بسيطان، ووجهة آمنة واحدة — مكتب الأشياء الموجودة. اختر مسارك لترى خطوة بخطوة ما يحدث.",
"Déclarer et récupérer":"صرّح واسترجع",
"Déposer et aider":"أودع وساعد",
"Affichage :":"العرض :",
"Parcours Perdu":"مسار المفقود",
"— 5 étapes vers la récupération":"— 5 خطوات نحو الاسترجاع",
"Parcours Trouvé":"مسار الموجود",
"— 5 étapes vers une bonne action":"— 5 خطوات نحو عمل خير",
"Étape 1 · 2 minutes":"الخطوة 1 · دقيقتان",
"Déclarez votre perte en quelques secondes":"صرّح بضياع شيئك في ثوانٍ",
"Indiquez quoi, où et quand. Ajoutez photos, couleur, marque et dernier lieu aperçu. Plus c'est détaillé, plus notre recherche intelligente va vite.":"حدّد ماذا وأين ومتى. أضف الصور واللون والعلامة وآخر مكان رأيته فيه. كلما كان الوصف أدق، كان بحثنا الذكي أسرع.",
"Formulaire guidé par catégories":"استمارة موجّهة حسب الفئات",
"Photos de référence":"صور مرجعية",
"Perdu : AirPods Pro":"مفقود: AirPods Pro",
"Bibliothèque · 2e étage · Mar. 15h":"المكتبة · الطابق الثاني · الثلاثاء 15:00",
"Recherche en cours…":"البحث جارٍ…",
"Étape 2 · Automatique":"الخطوة 2 · تلقائي",
"Recevez des correspondances intelligentes":"توصَّل بمطابقات ذكية",
"Nous comparons chaque nouvel objet déposé au Bureau avec votre description. Vous recevez un e-mail et une alerte dès qu'un objet ressemble au vôtre.":"نقارن كل غرض جديد يُودَع في المكتب بوصفك. وتتوصل ببريد إلكتروني وتنبيه بمجرد أن يشبه غرض ما غرضك.",
"94 % — Portefeuille noir, bibliothèque":"94 % — محفظة سوداء، المكتبة",
"Correspondance potentielle !":"مطابقة محتملة!",
"Vérifiez les photos en privé, sans coordonnées exposées":"تحقق من الصور بشكل خاص، دون عرض معطياتك الشخصية",
"Voir la correspondance":"عرض المطابقة",
"Étape 3 · Vérification":"الخطوة 3 · التحقق",
"Prouvez que c'est à vous, en privé":"أثبت أنه ملكك، بشكل خاص",
"Confirmez des détails que seul le propriétaire connaît — gravure, fond d'écran, contenu. Le Bureau vérifie. Aucune réclamation publique, aucun rendez-vous gênant.":"أكّد تفاصيل لا يعرفها سوى المالك — نقش، خلفية الشاشة، المحتوى. يتحقق المكتب. لا مطالبة علنية ولا موعد محرج.",
"2 questions secrètes":"سؤالان سريان",
"Double contrôle du Bureau":"مراقبة مزدوجة من المكتب",
"Propriété vérifiée":"تم التحقق من الملكية",
"Ticket n° F-2841 émis":"صدرت التذكرة رقم F-2841",
"QR prêt":"رمز QR جاهز",
"Étape 4 · Retrait":"الخطوة 4 · الاستلام",
"Récupérez au Bureau":"استرجع من المكتب",
"Présentez votre carte étudiante + QR au Centre étudiant Bur. 104. Montrez, signez, et vous êtes réunis. Moins de 3 minutes.":"قدّم بطاقتك الطلابية + رمز QR في مركز الطلبة، المكتب 104. أظهر، ووقّع، ويلتئم شملكما. أقل من 3 دقائق.",
"QR de retrait":"رمز QR للاستلام",
"Valide 7 jours · Bur. 104":"صالح 7 أيام · المكتب 104",
"Lun–Ven 9h–17h":"الاثنين–الجمعة 9:00–17:00",
"Étape 5 · Terminé":"الخطوة 5 · انتهى",
"Clôturez et remerciez":"أغلق الملف واشكر",
"Confirmez la récupération, donnez votre avis et remerciez anonymement la personne. Les objets non réclamés sont conservés 60 jours en sécurité.":"أكّد الاسترجاع، وأعطِ رأيك واشكر الشخص بشكل مجهول. الأغراض غير المطالَب بها تُحفظ 60 يومًا في أمان.",
"Retrouvé !":"تم العثور عليه!",
"Merci envoyé anonymement":"أُرسل الشكر بشكل مجهول",
"Étape 1 · 1 minute":"الخطوة 1 · دقيقة واحدة",
"Signalez ce que vous avez trouvé":"بلّغ عمّا وجدته",
"Prenez une photo sur place, épinglez le lieu, l'heure et la catégorie — sans publier votre numéro de téléphone.":"التقط صورة في عين المكان، وحدّد المكان والوقت والفئة — دون نشر رقم هاتفك.",
"Photo + lieu":"صورة + مكان",
"Anonyme par défaut":"مجهول افتراضيًا",
"Trouvé : Clés + USB":"موجود: مفاتيح + USB",
"Bât. Sciences · Banc extérieur":"بناية العلوم · مقعد خارجي",
"Brouillon enregistré":"تم حفظ المسودة",
"Étape 2 · Le jour même":"الخطوة 2 · في اليوم نفسه",
"Déposez au Bureau":"أودع في المكتب",
"Apportez l'objet au Centre étudiant Bur. 104. L'équipe l'enregistre, le met sous scellé et le relie à votre signalement. Reçu de dépôt immédiat.":"أحضر الغرض إلى مركز الطلبة، المكتب 104. يسجّله الفريق ويختمه ويربطه ببلاغك. تتوصل بوصل الإيداع فورًا.",
"Dépôt terminé — suivi et sécurisé":"تم الإيداع — متتبَّع وآمن",
"Reçu de dépôt":"وصل الإيداع",
"Étiquette n° IN-9032 · Sachet scellé":"الملصق رقم IN-9032 · كيس مختوم",
"Fait en 2 min":"تم في دقيقتين",
"Étape 3 · Automatique":"الخطوة 3 · تلقائي",
"On s'occupe de la correspondance":"نتكفل بالمطابقة",
"Le système et l'équipe comparent l'objet à toutes les déclarations de perte. S'il y a un match, le propriétaire est prévenu — vous n'avez rien d'autre à faire.":"يقارن النظام والفريق الغرض بجميع تصريحات الضياع. وإن وُجدت مطابقة، يُبلَّغ المالك — ولا شيء آخر عليك فعله.",
"Comparaison auto…":"مقارنة تلقائية…",
"3 déclarations analysées":"تم تحليل 3 تصريحات",
"Aucune action requise":"لا إجراء مطلوب",
"Étape 4 · Vérifié":"الخطوة 4 · تم التحقق",
"Le propriétaire vérifie et récupère":"المالك يتحقق ويسترجع",
"Le demandeur prouve la propriété à l'équipe et récupère avec sa pièce d'identité. On ne vous demandera jamais de rencontrer quelqu'un ni de partager vos coordonnées.":"يثبت صاحب الطلب ملكيته للفريق ويسترجع الغرض بوثيقة هويته. لن يُطلب منك أبدًا لقاء أي شخص أو مشاركة معطياتك.",
"Confidentialité protégée":"السرّية محمية",
"Votre nom reste masqué sauf accord":"يبقى اسمك مخفيًا إلا بموافقتك",
"Étape 5 · Bravo":"الخطوة 5 · أحسنت",
"Gagnez des points Bon Citoyen":"اربح نقاط المواطن الصالح",
"Recevez un badge de remerciement sur votre profil et participez aux tirages mensuels. La gentillesse, reconnue.":"احصل على شارة شكر في ملفك الشخصي وشارك في السحوبات الشهرية. اللطف يُكافأ.",
"+50 points gagnés":"+50 نقطة مكتسبة",
"Badge Bon Citoyen débloqué":"تم فتح شارة المواطن الصالح",
"Sécurité et confidentialité":"الأمان والسرّية",
"Pensé pour la confiance, pas pour les transactions":"مُصمَّم للثقة، لا للمعاملات",
"Contrairement aux marketplaces, FoundIt n'encourage jamais les rencontres entre inconnus. Le Bureau est le seul point de remise, supervisé.":"على عكس الأسواق الإلكترونية، لا يشجّع FoundIt أبدًا اللقاءات بين الغرباء. المكتب هو نقطة التسليم الوحيدة، وهي خاضعة للإشراف.",
"Remises vérifiées par le Bureau":"تسليمات يتحقق منها المكتب",
"Chaque objet est enregistré, scellé et remis uniquement avec carte étudiante + QR. Traçabilité complète, de bout en bout.":"كل غرض يُسجَّل ويُختم ولا يُسلَّم إلا ببطاقة الطالب + رمز QR. تتبّع كامل من البداية إلى النهاية.",
"Registre de traçabilité":"سجل التتبّع",
"Confidentiel par conception":"سرّي بحكم التصميم",
"Numéros et adresses jamais affichés. Messagerie masquée et modérée si besoin. Signalement anonyme possible.":"لا تُعرض الأرقام والعناوين أبدًا. مراسلة مخفية ومُراقَبة عند الحاجة. التبليغ المجهول ممكن.",
"Comment ça protège":"كيف يحمي",
"Preuve de propriété":"إثبات الملكية",
"Les demandeurs répondent à des questions réservées au propriétaire. L'équipe refuse les réclamations vagues.":"يجيب أصحاب الطلبات عن أسئلة خاصة بالمالك فقط. ويرفض الفريق المطالبات الغامضة.",
"Politique de vérification":"سياسة التحقق",
"Vos données restent sur le campus":"بياناتك تبقى داخل الحرم الجامعي",
"Hébergées par l'université, conservées 90 jours après clôture, supprimables à tout moment. Conforme RGPD.":"تستضيفها الجامعة، وتُحفظ 90 يومًا بعد الإغلاق، ويمكن حذفها في أي وقت. مطابق للائحة حماية البيانات (RGPD).",
"Données et conservation":"البيانات ومدة الحفظ",
"Objets de valeur ? Soin renforcé.":"أغراض ثمينة؟ عناية مضاعفة.",
"Ordinateurs, pièces d'identité et portefeuilles vont directement au coffre. Série, photo ou nom requis.":"الحواسيب ووثائق الهوية والمحافظ تذهب مباشرة إلى الخزنة. يُطلب الرقم التسلسلي أو الصورة أو الاسم.",
"Lire le guide sécurité":"قراءة دليل الأمان",
"Faites passer le mot":"انشر الخبر",
"Aidez FoundIt à grandir":"ساعد FoundIt على النمو",
"Vous admirez l'idée et souhaitez aider à faire connaître FoundIt ? Parlez-en autour de vous. Likez et partagez notre page sur Facebook, Instagram, YouTube, LinkedIn et GitHub.":"هل أعجبتك الفكرة وتريد المساعدة في التعريف بـ FoundIt؟ حدّث من حولك عنه. أعجب بصفحتنا وشاركها على فيسبوك وإنستغرام ويوتيوب ولينكدإن وغيت هاب.",
"Ouaf ! Un partage = un objet retrouvé 🐾":"هاو! مشاركة واحدة = غرض يُسترجع 🐾",
"Scannez un QR ou partagez — merci pour votre aide !":"امسح رمز QR أو شارك — شكرًا على مساعدتك!",
"Plus la communauté partage, plus les objets retrouvent vite leurs propriétaires. Un simple partage peut réunir un étudiant avec son ordinateur, ses clés ou ses souvenirs. Merci pour votre soutien !":"كلما شارك المجتمع أكثر، وجدت الأغراض أصحابها أسرع. مشاركة بسيطة قد تجمع طالبًا بحاسوبه أو مفاتيحه أو ذكرياته. شكرًا على دعمك!",
"12,4 k abonnés":"12,4 ألف متابع",
"8,9 k abonnés":"8,9 ألف متابع",
"3,2 k abonnés":"3,2 ألف متابع",
"6,7 k abonnés":"6,7 ألف متابع",
"Open-source · Soutenez-nous":"مفتوح المصدر · ادعمنا",
"Partager":"مشاركة",
"Copier le lien":"نسخ الرابط",
"Voir le projet":"عرض المشروع",
"Déjà":"بالفعل",
"par la communauté étudiante":"من طرف مجتمع الطلبة",
"Moins de 2 minutes":"أقل من دقيقتين",
"Prêt à retrouver":"مستعد لاسترجاع",
"vos affaires ?":"أغراضك؟",
"Après avoir compris le fonctionnement, passez à l'action : rejoignez 24 000+ étudiants qui ont récupéré portefeuilles, clés, ordinateurs et cette fameuse gourde adorée.":"بعد أن فهمت طريقة العمل، انتقل إلى الفعل: انضم إلى أكثر من 24 000 طالب استرجعوا محافظهم ومفاتيحهم وحواسيبهم وتلك القارورة المحبوبة.",
"Déclarer un objet":"التصريح بشيء",
"Aller au tableau de bord":"الانتقال إلى لوحة التحكم",
"Relire les étapes":"إعادة قراءة الخطوات",
"Connexion universitaire · Zéro spam · Gratuit pour toujours":"دخول بحساب الجامعة · بدون رسائل مزعجة · مجاني دائمًا",
"Vidéo bientôt disponible — découvrez les étapes ci-dessous.":"الفيديو سيتوفر قريبًا — اكتشف الخطوات أدناه.",
"Affichage : J'ai perdu un objet — 5 étapes":"العرض: ضاع لي شيء — 5 خطوات",
"Affichage : J'ai trouvé un objet — 5 étapes":"العرض: وجدت شيئًا — 5 خطوات",
"Merci ! Vous aidez FoundIt à grandir 🐾":"شكرًا! أنت تساعد FoundIt على النمو 🐾",
"Lien copié ! Partagez FoundIt autour de vous 🐾":"تم نسخ الرابط! شارك FoundIt مع من حولك 🐾",
"Merci ! Découvrez notre projet open-source sur GitHub 🐶":"شكرًا! اكتشف مشروعنا مفتوح المصدر على غيت هاب 🐶"
};

/* compteurs dynamiques : "2 349 partages" / "48 h" */
const AR_RX = [[/^([\d ,.]+) partages$/, '$1 مشاركة'], [/^(\d+) h$/, '$1 ساعة']];
const TITLE_FR = document.title;
const isAr = () => document.documentElement.lang === 'ar';

function arOf(k) {
  if (AR[k]) return AR[k];
  for (const [re, to] of AR_RX) if (re.test(k)) return k.replace(re, to);
  return null;
}

const orig = new WeakMap();   // mémorise le texte français d'origine de chaque nœud
function tx(n) {
  if (!orig.has(n)) {
    const k = n.nodeValue.trim().replace(/\s+/g, ' ');
    if (!k || !arOf(k)) return;
    orig.set(n, n.nodeValue);
  }
  const raw = orig.get(n);
  const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const next = isAr() ? m[1] + arOf(m[2].replace(/\s+/g, ' ')) + m[3] : raw;
  if (n.nodeValue !== next) n.nodeValue = next;
}
function walk(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) tx(n);
}
function applyLang() {
  walk(document.getElementById('main'));
  walk(document.getElementById('toast'));
  document.title = isAr() ? 'FoundIt — كيف يعمل؟ | أغراض الجامعة الموجودة' : TITLE_FR;
}

applyLang();
document.addEventListener('base:lang', applyLang);   // bouton FR/AR de base.js
// sécurité : si l'attribut lang de <html> change, on retraduit aussi
new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

// textes ajoutés par le JS (hint, caption, compteurs, toasts) : traduits automatiquement
const obs = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
  if (n.nodeType === 3) tx(n);
  else if (n.nodeType === 1) walk(n);
})));
['main', 'toast'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) obs.observe(el, { childList: true, subtree: true });
});

console.log('[traduction] chargée, langue =', document.documentElement.lang);