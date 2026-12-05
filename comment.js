/* ═══════════════════════════════════════════════════════════════
   comment.js — Page « Comment ça marche ? » FoundIt
   ───────────────────────────────────────────────────────────────
   SOMMAIRE
   0. Configuration (liens sociaux, état)
   1. Utilitaires (icônes, toast, animations réduites)
   2. Hero : compteurs des statistiques
   3. Parcours : bascule « Perdu / Trouvé »
   4. Animation d'apparition (reveal)
   5. Vidéo de présentation
   6. Partage : compteur, QR codes, boutons, chiens mascotte
   7. Traduction FR ⇄ AR (liée au bouton FR/AR de base.js)
   8. Initialisation (DOMContentLoaded)
   Note : navbar, footer, fond et thème clair/sombre = base.js
   ═══════════════════════════════════════════════════════════════ */


/* ═══════════════════════════════════════════════════
   0. CONFIGURATION
   ═══════════════════════════════════════════════════ */

// Pour changer un lien : modifiez l'URL ici + data-qr / data-copy / href dans le HTML.
const SOCIAL_LINKS = {
  facebook:  { profile: 'https://www.facebook.com/foundit.univ' },
  instagram: { profile: 'https://www.instagram.com/foundit.univ' },
  youtube:   { profile: 'https://www.youtube.com/@foundit-univ' },
  linkedin:  { profile: 'https://www.linkedin.com/company/foundit-univ' },
  github:    { profile: 'https://github.com/foundit-univ' }
};

// État global de la page
const state = { path: 'lost', shares: 2348 };


/* ═══════════════════════════════════════════════════
   1. UTILITAIRES
   ═══════════════════════════════════════════════════ */

// L'utilisateur préfère-t-il moins d'animations ?
function prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// (Ré)génère les icônes Lucide
function initIcons() {
  try {
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  } catch (e) { console.warn('Icônes Lucide non initialisées', e); }
}

// Affiche un message temporaire (toast) pendant 2,8 s
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.hidden = false;
  toast.textContent = msg;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toast.hidden = true; }, 2800);
}


/* ═══════════════════════════════════════════════════
   2. HERO : COMPTEURS DES STATISTIQUES
   ═══════════════════════════════════════════════════ */

function formatHeroStat(value, suffix) {
  return String(value) + ' ' + (suffix || '').trim();
}

function animateHeroStat(el, target, suffix) {
  if (prefersReducedMotion()) { el.textContent = formatHeroStat(target, suffix); return; }
  const duration = 1350;
  const start = performance.now();
  function frame(now) {
    try {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatHeroStat(Math.round(target * eased), suffix);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = formatHeroStat(target, suffix);
    } catch (e) {
      console.warn('Animation stat hero impossible', e);
      el.textContent = formatHeroStat(target, suffix);
    }
  }
  requestAnimationFrame(frame);
}

function initHeroStats() {
  const stats = document.querySelectorAll('.hero-stats .stat strong[data-count-target]');
  if (!stats.length) return;
  const reduce = prefersReducedMotion();

  // Valeur de départ (0) ou valeur finale si animations réduites
  stats.forEach((el) => {
    const target = parseInt(el.getAttribute('data-count-target'), 10);
    const suffix = el.getAttribute('data-count-suffix') || '';
    if (Number.isNaN(target)) return;
    el.textContent = formatHeroStat(reduce ? target : 0, suffix);
  });
  if (reduce) return;

  const runAll = () => {
    stats.forEach((el) => {
      const t = parseInt(el.getAttribute('data-count-target'), 10);
      if (!Number.isNaN(t)) animateHeroStat(el, t, el.getAttribute('data-count-suffix') || '');
    });
  };

  const container = document.querySelector('.hero-stats');
  if (!container || !('IntersectionObserver' in window)) { runAll(); return; }

  // Lancement une seule fois, quand le bloc devient visible
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { runAll(); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe(container);
}


/* ═══════════════════════════════════════════════════
   3. PARCOURS : BASCULE « PERDU / TROUVÉ »
   ═══════════════════════════════════════════════════ */

function setPath(next, opts = {}) {
  if (next !== 'lost' && next !== 'found') return;
  state.path = next;

  const toggle     = document.getElementById('path-toggle');
  const tabLost    = document.getElementById('tab-lost');
  const tabFound   = document.getElementById('tab-found');
  const panelLost  = document.getElementById('steps-lost');
  const panelFound = document.getElementById('steps-found');
  const hint       = document.getElementById('toggle-hint');
  if (!toggle || !tabLost || !tabFound || !panelLost || !panelFound) return;

  const isLost = next === 'lost';

  // Onglets
  toggle.dataset.active = next;
  tabLost.classList.toggle('is-active', isLost);
  tabFound.classList.toggle('is-active', !isLost);
  tabLost.setAttribute('aria-selected', String(isLost));
  tabFound.setAttribute('aria-selected', String(!isLost));

  // Panneaux
  const showEl = isLost ? panelLost : panelFound;
  const hideEl = isLost ? panelFound : panelLost;
  hideEl.hidden = true;
  hideEl.classList.remove('is-visible');
  showEl.hidden = false;
  void showEl.offsetWidth; // force le reflow
  showEl.classList.add('is-visible');

  // Réapparition échelonnée des cartes
  showEl.querySelectorAll('.reveal').forEach((c, i) => {
    c.classList.remove('is-in');
    setTimeout(() => requestAnimationFrame(() => c.classList.add('is-in')), 60 * i + 40);
  });

  // Texte d'aide sous les onglets
  if (hint) hint.innerHTML = isLost
    ? 'Affichage : <strong>Parcours Perdu</strong> — 5 étapes vers la récupération'
    : 'Affichage : <strong>Parcours Trouvé</strong> — 5 étapes vers une bonne action';

  initIcons();
  if (!opts.silent) {
    showToast(isLost ? "Affichage : J'ai perdu un objet — 5 étapes" : "Affichage : J'ai trouvé un objet — 5 étapes");
  }
}

function initToggle() {
  // Clic + flèches clavier sur les onglets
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
  // Boutons du hero qui ouvrent directement un parcours
  document.querySelectorAll('[data-goto-path]').forEach((a) => {
    a.addEventListener('click', () => setPath(a.getAttribute('data-goto-path'), { silent: true }));
  });
}


/* ═══════════════════════════════════════════════════
   4. ANIMATION D'APPARITION (.reveal)
   ═══════════════════════════════════════════════════ */

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el) => io.observe(el));
}


/* ═══════════════════════════════════════════════════
   5. VIDÉO DE PRÉSENTATION
   ═══════════════════════════════════════════════════ */

function initVideo() {
  const video   = document.getElementById('foundit-video');
  const overlay = document.getElementById('video-overlay');
  const playBtn = document.getElementById('play-btn');
  if (!video || !overlay || !playBtn) return;

  let sourceMissing = false;
  const MSG_SOON = 'Vidéo bientôt disponible — découvrez les étapes ci-dessous.';

  // Si la vidéo est introuvable : on garde l'overlay visible
  function keepPosterFallback(reason) {
    sourceMissing = true;
    try { video.removeAttribute('src'); video.load(); } catch (e) { console.warn('Repli poster vidéo :', e); }
    overlay.classList.remove('is-hidden');
    console.warn('Source vidéo introuvable', reason || '');
  }

  const sourceEl = video.querySelector('source');
  if (sourceEl) sourceEl.addEventListener('error', () => keepPosterFallback(), { once: true });
  video.addEventListener('error', () => {
    if (video.networkState === 3 || (video.readyState === 0 && !video.currentSrc)) keepPosterFallback();
  }, true);

  async function togglePlay() {
    if (sourceMissing) { overlay.classList.remove('is-hidden'); showToast(MSG_SOON); return; }
    try {
      if (video.paused) await video.play(); else video.pause();
    } catch (e) {
      console.warn('Lecture vidéo impossible', e);
      keepPosterFallback(e);
      showToast(MSG_SOON);
    }
  }

  // Bouton lecture + clic sur l'overlay + clavier
  playBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
  overlay.addEventListener('click', togglePlay);
  playBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); togglePlay(); }
  });

  // Affiche / masque l'overlay selon l'état de lecture
  video.addEventListener('play',  () => overlay.classList.add('is-hidden'));
  video.addEventListener('pause', () => overlay.classList.remove('is-hidden'));
  video.addEventListener('ended', () => overlay.classList.remove('is-hidden'));
}


/* ═══════════════════════════════════════════════════
   6. PARTAGE
   ═══════════════════════════════════════════════════ */

// ── 6.1 Compteur de partages ──
function animateCounter(from, to) {
  const el = document.getElementById('share-total');
  if (!el) return;
  if (prefersReducedMotion()) { el.textContent = to.toLocaleString('fr-FR') + ' partages'; return; }
  const start = performance.now();
  const dur = 600;
  function frame(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (to - from) * eased).toLocaleString('fr-FR') + ' partages';
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function bumpShares() {
  const from = state.shares;
  state.shares += 1;
  animateCounter(from, state.shares);
}

// ── 6.2 QR codes (générés depuis api.qrserver.com) ──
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
      img.decoding = 'async';
      img.onerror = () => {
        img.onerror = null;
        console.warn('QR indisponible pour ' + target);
        img.style.display = 'none';
      };
    } catch (e) { console.warn('Génération QR impossible', e); }
  });
}

// ── 6.3 Mascotte principale (apparition) ──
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

// ── 6.4 Petits chiens qui sortent des cartes ──
// Le dessin SVG est écrit une seule fois ici et copié dans chaque .dog-peek
// (les variantes dog-v1…v5 sont gérées par comment.css).
const PEEK_DOG_SVG =
  '<svg class="peek-svg" viewBox="0 0 120 78" focusable="false">' +
    '<g class="peek-tail"><path d="M96 52 Q110 46 108 28 Q107 22 102 22 Q97 22 98 30 Q100 40 91 44 Z" fill="#E67E22"/><circle cx="103" cy="23" r="4.5" fill="#FFF8EE" stroke="#EEDDCB" stroke-width="1.5"/></g>' +
    '<g class="peek-head">' +
      '<ellipse cx="34" cy="30" rx="8" ry="16" fill="#C96A12" transform="rotate(14 34 30)"/>' +
      '<ellipse cx="86" cy="30" rx="8" ry="16" fill="#C96A12" transform="rotate(-14 86 30)"/>' +
      '<ellipse cx="60" cy="32" rx="27" ry="24" fill="#E67E22"/>' +
      '<ellipse cx="60" cy="43" rx="15.5" ry="11.5" fill="#FFF3DF"/>' +
      '<ellipse class="peek-eye" cx="50" cy="29" rx="3.4" ry="4.4" fill="#2D3436"/>' +
      '<ellipse class="peek-eye" cx="70" cy="29" rx="3.4" ry="4.4" fill="#2D3436"/>' +
      '<circle class="peek-glint" cx="51" cy="27.5" r="1.1" fill="#fff"/>' +
      '<circle class="peek-glint" cx="71" cy="27.5" r="1.1" fill="#fff"/>' +
      '<path class="peek-wink" d="M64 28 Q70 31 76 28" stroke="#2D3436" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="40" rx="4" ry="3" fill="#2D3436"/>' +
      '<path d="M60 43 Q60 46 56.5 46 M60 43 Q60 46 63.5 46" stroke="#2D3436" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M46 54 L74 54 L71 62 L49 62 Z" fill="#7A9A6B"/>' +
      '<circle cx="60" cy="58" r="3.2" fill="#fff"/>' +
      '<ellipse cx="43" cy="37" rx="4" ry="2.6" fill="#F5B04C" opacity=".7"/>' +
      '<ellipse cx="77" cy="37" rx="4" ry="2.6" fill="#F5B04C" opacity=".7"/>' +
      '<path class="peek-tongue" d="M57 47 Q60 56 63 47 Q60 49 57 47" fill="#E86A7A"/>' +
    '</g>' +
    '<g class="peek-paws">' +
      '<g class="paw-l"><ellipse cx="42" cy="66" rx="11" ry="9" fill="#FFF8EE" stroke="#EEDDCB" stroke-width="2"/><path d="M38 63 L38 69 M43 62 L43 70" stroke="#EEDDCB" stroke-width="1.6" stroke-linecap="round"/></g>' +
      '<g class="paw-r"><ellipse cx="78" cy="66" rx="11" ry="9" fill="#FFF8EE" stroke="#EEDDCB" stroke-width="2"/><path d="M74 63 L74 69 M79 62 L79 70" stroke="#EEDDCB" stroke-width="1.6" stroke-linecap="round"/></g>' +
    '</g>' +
  '</svg>';

function initPeekDogs() {
  const dogs = document.querySelectorAll('.dog-peek');
  if (!dogs.length) return;
  dogs.forEach((d) => { d.innerHTML = PEEK_DOG_SVG; });

  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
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
        idx = Math.max(0, Array.from(card.parentElement.querySelectorAll('.share-card')).indexOf(card));
      }
      setTimeout(() => el.classList.add('is-in'), idx * 120); // apparition échelonnée
      io.unobserve(el);
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -20px 0px' });
  dogs.forEach((d) => io.observe(d));
}

// ── 6.5 Boutons des cartes (partager / copier / visiter) ──
function initShare() {
  initQrCodes();
  initShareHero();
  initPeekDogs();

  document.querySelectorAll('.share-card').forEach((card) => {
    const kind = card.getAttribute('data-share') || 'unknown';
    const cfg = SOCIAL_LINKS[kind];
    const shareBtn = card.querySelector('[data-action="share"]');
    const copyBtn  = card.querySelector('[data-action="copy"]');
    const visitBtn = card.querySelector('[data-action="visit"]');

    // Partager (popup)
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

    // Copier le lien
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const link = copyBtn.getAttribute('data-copy') || (cfg && cfg.profile) || window.location.href;
        const done = () => { showToast('Lien copié ! Partagez FoundIt autour de vous 🐾'); bumpShares(); };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(done).catch(done);
          } else {
            // Plan B pour les anciens navigateurs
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

    // Voir le projet (GitHub)
    if (visitBtn) {
      visitBtn.addEventListener('click', () => {
        showToast('Merci ! Découvrez notre projet open-source sur GitHub 🐶');
        bumpShares();
      });
    }
  });
}


/* ═══════════════════════════════════════════════════
   7. TRADUCTION FR ⇄ AR
   Se déclenche quand base.js change la langue (événement
   « base:lang » ou attribut lang/dir de <html>).
   Navbar et footer sont traduits par base.js lui-même.
   ═══════════════════════════════════════════════════ */

// ── 7.1 Dictionnaire : texte français EXACT (clé) → arabe (valeur) ──
// Si vous modifiez un texte dans le HTML, modifiez aussi la clé ici.
// (Les apostrophes ’ et la faute « Foundlt » sont corrigées automatiquement par norm().)
const AR = {
  // ── Accessibilité / <head> ──
  "FoundIt — Comment ça marche ? | Objets trouvés de l'université": "FoundIt — كيف يعمل؟ | المفقودات والمعثورات في الجامعة",
  "Découvrez comment FoundIt centralise les objets perdus et trouvés via le Bureau officiel des objets trouvés. Perdu ou trouvé ? On vous guide étape par étape.": "اكتشف كيف تجمع FoundIt الأغراض المفقودة والمعثور عليها عبر المكتب الرسمي للمفقودات. ضائع أم موجود؟ نرشدك خطوة بخطوة.",
  "Aller au contenu": "انتقل إلى المحتوى",
  "Présentation vidéo FoundIt": "فيديو تعريفي بـ FoundIt",
  "Lire la vidéo de présentation": "تشغيل الفيديو التعريفي",
  "Choisissez votre parcours": "اختر مسارك",
  "Statistiques de la plateforme": "إحصائيات المنصة",
  "Mascotte chien FoundIt avec foulard vert": "كلب FoundIt التميمة بوشاح أخضر",

  // ── Hero vidéo ──
  "Chaque objet perdu mérite de": "كل غرض ضائع يستحق أن",
  "retrouver son propriétaire.": "يعود إلى صاحبه.",
  "Suivez l'histoire d'une étudiante de la FSSM : elle perd son cahier sur le campus et le déclare en 2 minutes sur FoundIt. Une camarade le trouve et le dépose au Bureau des objets trouvés après l'avoir publié sur FoundIt, le responsable vérifie son identité, et elle le récupère avec le sourire. Une ambiance solidaire et sécurisée.":
    "تابع قصة طالبة من كلية العلوم (FSSM): فقدت دفترها في الحرم الجامعي وصرّحت به في دقيقتين على FoundIt. وجدته زميلة لها فنشرته على المنصة وسلّمته إلى مكتب المفقودات، ثم تحقق المسؤول من هويتها فاستعادته وهي مبتسمة. أجواء من التضامن والأمان.",
  "J'ai perdu un objet": "ضاع لي غرض",
  "J'ai trouvé un objet": "وجدت غرضا",

  // ── Hero texte ──
  "Bureau officiel des objets trouvés": "المكتب الرسمي للمفقودات",
  "Plébiscité par 24 000+ étudiants": "يثق به أكثر من 24 000 طالب",
  "Perdu quelque chose ?": "ضاع لك شيء؟",
  "On vous aide à le retrouver.": "نساعدك على إيجاده.",
  "FoundIt n'est pas une marketplace entre particuliers. Chaque récupération physique est centralisée, vérifiée et remise par le Bureau officiel des objets trouvés de votre université — en toute sécurité, avec suivi et confidentialité.":
    "FoundIt ليست سوقا بين الأفراد. كل عملية استرجاع مادية تتم مركزيا، ويتم التحقق منها وتسليمها من طرف المكتب الرسمي للمفقودات في جامعتك — بأمان وتتبع وسرية.",
  "taux de récupération": "نسبة الاسترجاع",
  "correspondance moyenne": "متوسط مدة التطابق",
  "remises vérifiées": "عمليات تسليم موثّقة",
  "Pourquoi centraliser ? Jamais de rendez-vous entre inconnus.": "لماذا التمركز؟ لا مواعيد أبدا بين غرباء.",
  "Les personnes qui trouvent déposent au Bureau. Les propriétaires récupèrent au Bureau avec pièce d'identité + preuve. Votre adresse et votre téléphone restent privés.":
    "من يعثر على غرض يودعه في المكتب، والمالك يسترجعه من المكتب بوثيقة هوية + إثبات. عنوانك ورقم هاتفك يبقيان سريين.",
  "Centre étudiant, Bur. 104": "مركز الطالب، المكتب 104",
  "Lun–Ven · 9h–17h": "الاثنين–الجمعة · 9:00–17:00",
  "Lun–Ven · 9h–16h:30min": "الاثنين–الجمعة · 9:00–16:30",

  // ── Choix du parcours ──
  "Fonctionnement": "طريقة العمل",
  "Choisissez votre situation": "اختر وضعيتك",
  "Deux parcours simples, une seule destination sûre — le Bureau des objets trouvés. Sélectionnez votre parcours pour voir étape par étape ce qui se passe.":
    "مساران بسيطان ووجهة واحدة آمنة — مكتب المفقودات. اختر مسارك لترى ما يحدث خطوة بخطوة.",
  "Déclarer et récupérer": "صرّح واسترجع",
  "Déposer et aider": "أودِع وساعد",
  "Affichage :": "العرض:",
  "Parcours Perdu": "مسار المفقود",
  "Parcours Trouvé": "مسار الموجود",
  "— 5 étapes vers la récupération": "— 5 مراحل نحو الاسترجاع",
  "— 5 étapes vers une bonne action": "— 5 مراحل نحو عمل خير",

  // ── Parcours PERDU ──
  "Étape 1 · 10 secondes": "المرحلة 1 · 10 ثوان",
  "Déclarez votre perte en 10 secondes": "صرّح بفقدانك في 10 ثوان",
  "Indiquez quoi, où et quand. Ajoutez photos, couleur, marque et dernier lieu aperçu. Plus c'est détaillé, plus l'identification par les autres étudiants va vite.":
    "حدد ما فُقد وأين ومتى. أضف صورا واللون والعلامة التجارية وآخر مكان شوهد فيه. كلما كانت التفاصيل أكثر كان التعرف عليه من طرف الطلبة أسرع.",
  "Formulaire guidé par catégories": "نموذج موجّه حسب الفئات",
  "Photos de référence": "صور مرجعية",
  "Perdu : AirPods Pro": "مفقود: AirPods Pro",
  "Bibliothèque · 2e étage · Mar. 15h": "الخزانة · الطابق الثاني · الثلاثاء 15:00",
  "Recherche en cours…": "البحث جارٍ…",

  "Étape 2 · Recherche": "المرحلة 2 · البحث",
  "Consultez les annonces publiées": "اطّلع على الإعلانات المنشورة",
  "Parcourez la page « Objets trouvés » pour vérifier si un étudiant ou un membre du campus a déjà retrouvé et signalé votre objet.":
    "تصفح صفحة «المعثورات» للتأكد مما إذا كان طالب أو أحد أفراد الحرم الجامعي قد عثر على غرضك وأبلغ عنه.",
  "Filtrez par catégorie, date ou lieu sur le campus": "رشّح حسب الفئة أو التاريخ أو المكان في الحرم",
  "Objet retrouvé ?": "هل عُثر على الغرض؟",
  "Consultez les détails et le Bureau pour le récupérer.": "اطّلع على التفاصيل وتوجه إلى المكتب لاسترجاعه.",
  "Voir les annonces": "عرض الإعلانات",

  "Étape 3 · Clôture": "المرحلة 3 · الإغلاق",
  "Marquez votre objet comme retrouvé": "علّم غرضك على أنه استُرجع",
  "Une fois votre objet récupéré, accédez à la section « Mes annonces » dans votre profil et cliquez sur « Objet retrouvé » pour mettre à jour votre publication.":
    "بعد استرجاع غرضك، افتح قسم «إعلاناتي» في ملفك الشخصي وانقر على «تم العثور على الغرض» لتحديث منشورك.",
  "Mise à jour instantanée": "تحديث فوري",
  "Annonce clôturée": "إغلاق الإعلان",
  "Statut mis à jour": "تم تحديث الحالة",
  "Votre annonce passe en mode « Retrouvé » automatiquement": "يتحول إعلانك تلقائيا إلى حالة «تم العثور عليه»",
  "Objet retrouvé": "تم العثور على الغرض",

  "Étape 4 · Retrait": "المرحلة 4 · الاستلام",
  "Récupérez au Bureau": "استرجع من المكتب",
  "Rendez-vous au bureau indiqué dans l'annonce avec votre carte étudiante pour vérifier votre scolarité. Répondez aux questions de vérification, renseignez votre nom, prénom, CNE et signature comme preuve de retrait, puis récupérez votre objet.":
    "توجه إلى المكتب المحدد في الإعلان ببطاقة الطالب للتحقق من تسجيلك. أجب عن أسئلة التحقق، وأدخل اسمك العائلي والشخصي ورقم CNE وتوقيعك كإثبات للاستلام، ثم استلم غرضك.",
  "Vérification & preuve": "التحقق والإثبات",
  "Carte étudiante, questions, nom, prénom, CNE et signature enregistrés.": "تُسجَّل بطاقة الطالب والأجوبة والاسم و CNE والتوقيع.",
  "Lun–Ven 9h–17h": "الاثنين–الجمعة 9:00–17:00",

  "Étape 5 · Terminé": "المرحلة 5 · انتهى",
  "remerciement": "الشكر",
  "Votre objet vous est remis en main propre et vous remerciez l'équipe de sécurité. C'est tout, l'opération est terminée !":
    "يُسلَّم لك غرضك يدا بيد وتشكر فريق الأمن. هذا كل شيء، انتهت العملية!",
  "Retrouvé !": "تم الاسترجاع!",
  "Objet remis et sécurité remerciée": "تم تسليم الغرض وشكر فريق الأمن",

  // ── Parcours TROUVÉ ──
  "Étape 1 · 1 minute": "المرحلة 1 · دقيقة واحدة",
  "Signalez ce que vous avez trouvé": "بلّغ عما وجدت",
  "Prenez une photo sur place, épinglez le lieu, l'heure et la catégorie — sans publier vos informations personnelles.":
    "التقط صورة في عين المكان، وحدد المكان والوقت والفئة — دون نشر معلوماتك الشخصية.",
  "Photo + lieu": "صورة + مكان",
  "Description": "وصف",
  "Trouvé : Clés + USB": "موجود: مفاتيح + USB",
  "Amphi 1 · buvette · bibliothèque": "المدرج 1 · المقصف · الخزانة",
  "Annonce enregistrée": "تم حفظ الإعلان",

  "Étape 2 · dépôt sécurisé": "المرحلة 2 · إيداع آمن",
  "Déposez au Bureau": "أودِع في المكتب",
  "Apportez simplement l'objet trouvé au point de dépôt le plus proche de vous afin qu'il reste conservé en toute sécurité.":
    "ما عليك سوى إحضار الغرض إلى أقرب نقطة إيداع ليبقى محفوظا بأمان.",
  "Dépôt terminé — suivi et sécurisé": "تم الإيداع — متابَع ومؤمَّن",
  "Reçu de dépôt": "وصل الإيداع",
  "En sécurité": "في أمان",
  "Fait en 2 min": "تم في دقيقتين",

  "Étape 3 · Suivi actif": "المرحلة 3 · متابعة نشطة",
  "Votre annonce reste active en toute sécurité": "يبقى إعلانك نشطا بأمان",
  "L'annonce reste en ligne tant que l'objet perdu n'a pas été retrouvé en toute sécurité, et n'est supprimée qu'au bout de 3 mois.":
    "يبقى الإعلان منشورا ما دام الغرض لم يُسترجع بأمان، ولا يُحذف إلا بعد 3 اشهر.",
  "Publication maintenue": "المنشور مستمر",
  "Aucune action requise": "لا إجراء مطلوب",

  "Étape 4 · Vérifié": "المرحلة 4 · التحقق",
  "Le propriétaire vérifie et récupère": "المالك يتحقق ويسترجع",
  "Le demandeur prouve la propriété à l'équipe et récupère avec sa pièce d'identité. On ne vous demandera jamais de rencontrer quelqu'un ni de partager vos coordonnées.":
    "يثبت صاحب الطلب ملكيته للفريق ويسترجع الغرض بوثيقة هويته. لن يُطلب منك أبدا لقاء أحد أو مشاركة بياناتك.",
  "Confidentialité protégée": "السرية محمية",
  "Votre nom reste masqué sauf accord": "يبقى اسمك مخفيا إلا بموافقتك",

  "Étape 5 · Bravo": "المرحلة 5 · أحسنت",
  "Gagnez des points Bon Citoyen": "اكسب نقاط المواطن الصالح",
  "Recevez un badge de remerciement sur votre profil et participez aux tirages mensuels. La gentillesse, reconnue.":
    "احصل على شارة شكر في ملفك الشخصي وشارك في السحوبات الشهرية. اللطف يُكافَأ.",
  "+50 points gagnés": "+50 نقطة مكتسبة",
  "Badge Bon Citoyen débloqué": "تم فتح شارة المواطن الصالح",

  // ── Sécurité ──
  "Sécurité et confidentialité": "الأمان والسرية",
  "Pensé pour la confiance, pas pour les transactions": "مصمَّمة للثقة لا للمعاملات",
  "Contrairement aux marketplaces, FoundIt n'encourage jamais les rencontres entre inconnus. Le Bureau est le seul point de remise, supervisé.":
    "بخلاف الأسواق الإلكترونية، لا تشجع FoundIt أبدا اللقاءات بين الغرباء. المكتب هو نقطة التسليم الوحيدة وهو تحت الإشراف.",
  "Remises vérifiées par le Bureau": "تسليم موثّق من المكتب",
  "Chaque objet est enregistré, scellé et remis uniquement avec carte étudiante. Traçabilité complète, de bout en bout.":
    "يُسجَّل كل غرض ويُختم ولا يُسلَّم إلا ببطاقة الطالب. تتبع كامل من البداية إلى النهاية.",
  "Confidentiel par conception": "سري بحكم التصميم",
  "Numéros et adresses jamais affichés. Contacte le team finders si besoin. Signalement anonyme possible.":
    "لا تُعرض الأرقام والعناوين أبدا. تواصل مع فريق Finders عند الحاجة. التبليغ المجهول ممكن.",
  "Preuve de propriété": "إثبات الملكية",
  "Les demandeurs répondent à des questions réservées au propriétaire. L'équipe refuse les réclamations vagues.":
    "يجيب أصحاب الطلبات عن أسئلة لا يعرف جوابها إلا المالك. ويرفض الفريق الطلبات الغامضة.",
  "Vos données restent sur FoundIt": "بياناتك تبقى على FoundIt",
  "Vos annonces restent visibles pendant 3 mois : vous avez des mois entiers pour retrouver votre objet, ou la supprimer dès que vous le récupérez.":
    "تبقى إعلاناتك ظاهرة 3 أشهر: لديك أشهر كاملة لاسترجاع غرضك، أو يمكنك حذفها بمجرد استرجاعه.",
  "Objets de valeur ? Soin renforcé.": "أغراض ثمينة؟ عناية مضاعفة.",
  "Ordinateurs, pièces d'identité et portefeuilles vont directement au coffre.":
    "الحواسيب ووثائق الهوية والمحافظ تذهب مباشرة إلى الخزنة.",
  "Tout est sous contrôle": "كل شيء تحت السيطرة",

  // ── Partage ──
  "Faites passer le mot": "انشر الخبر",
  "Aidez FoundIt à grandir": "ساعد FoundIt على النمو",
  "Vous admirez l'idée et souhaitez aider à faire connaître FoundIt ? Parlez-en autour de vous. Likez et partagez notre page sur Facebook, Instagram, YouTube, LinkedIn et GitHub.":
    "أعجبتك الفكرة وتريد المساعدة في التعريف بـ FoundIt؟ حدّث من حولك عنها. أعجب بصفحاتنا وشاركها على Facebook وInstagram وYouTube وLinkedIn وGitHub.",
  "Ouaf ! Un partage = un objet retrouvé 🐾": "هاو هاو! مشاركة واحدة = غرض يعود لصاحبه 🐾",
  "Scannez un QR ou partagez — merci pour votre aide !": "امسح رمز QR أو شارك — شكرا على مساعدتك!",
  "Plus la communauté partage, plus les objets retrouvent vite leurs propriétaires. Un simple partage peut réunir un étudiant avec son ordinateur, ses clés ou ses souvenirs. Merci pour votre soutien !":
    "كلما شاركت المجموعة أكثر، عادت الأغراض إلى أصحابها أسرع. مشاركة بسيطة قد تعيد للطالب حاسوبه أو مفاتيحه أو ذكرياته. شكرا على دعمكم!",
  "Open-source · Soutenez-nous": "مفتوح المصدر · ادعمنا",
  "Partager": "شارك",
  "Copier le lien": "نسخ الرابط",
  "Voir le projet": "عرض المشروع",
  "QR code vers la page Facebook FoundIt": "رمز QR لصفحة FoundIt على Facebook",
  "QR code vers la page Instagram FoundIt": "رمز QR لصفحة FoundIt على Instagram",
  "QR code vers la chaîne YouTube FoundIt": "رمز QR لقناة FoundIt على YouTube",
  "QR code vers la page LinkedIn FoundIt": "رمز QR لصفحة FoundIt على LinkedIn",
  "QR code vers le projet GitHub FoundIt": "رمز QR لمشروع FoundIt على GitHub",
  "Déjà": "بالفعل",
  "par la communauté étudiante": "من طرف مجتمع الطلبة",

  // ── Appel à l'action ──
  "Moins de 2 minutes": "أقل من دقيقتين",
  "Prêt à retrouver": "مستعد لاسترجاع",
  "vos affaires ?": "أغراضك؟",
  "Après avoir compris le fonctionnement, passez à l'action : rejoignez +24 000 étudiants qui ont récupéré portefeuilles, clés, ordinateurs et cette fameuse gourde adorée.":
    "بعدما فهمت طريقة العمل، حان وقت التنفيذ: انضم إلى أكثر من 24 000 طالب استرجعوا محافظهم ومفاتيحهم وحواسيبهم وحتى قنينة الماء المحبوبة.",
  "Déclarer un objet": "التصريح بغرض",
  "Aller à l'accueil": "الذهاب إلى الرئيسية",
  "Relire les étapes": "إعادة قراءة المراحل",
  "Connexion universitaire · Zéro spam · Gratuit pour toujours": "دخول بحساب الجامعة · بدون إزعاج · مجاني دائما",

  // ── Messages (toasts) générés par le JS ──
  "Vidéo bientôt disponible — découvrez les étapes ci-dessous.": "الفيديو سيتوفر قريبا — اكتشف المراحل أدناه.",
  "Affichage : J'ai perdu un objet — 5 étapes": "العرض: ضاع لي غرض — 5 مراحل",
  "Affichage : J'ai trouvé un objet — 5 étapes": "العرض: وجدت غرضا — 5 مراحل",
  "Merci ! Vous aidez FoundIt à grandir 🐾": "شكرا! أنت تساعد FoundIt على النمو 🐾",
  "Lien copié ! Partagez FoundIt autour de vous 🐾": "تم نسخ الرابط! شارك FoundIt مع من حولك 🐾",
  "Merci ! Découvrez notre projet open-source sur GitHub 🐶": "شكرا! اكتشف مشروعنا مفتوح المصدر على GitHub 🐶"
};

// ── 7.2 Règles pour les textes à nombres variables ──
const AR_RX = [
  [/^([\d\s.,]+) partages?$/, '$1 مشاركة'],   // « 2 349 partages »
  [/^([\d.,]+) k abonnés$/,   '$1 ألف متابع'], // « 12,4 k abonnés »
  [/^(\d+) h$/,               '$1 ساعة']       // « 48 h »
];

// ── 7.3 Outils de recherche dans le dictionnaire ──
const TITLE_FR  = document.title;
const META_DESC = document.querySelector('meta[name="description"]');
const META_FR   = META_DESC ? META_DESC.getAttribute('content') : '';
const ATTRS     = ['aria-label', 'alt', 'title'];

// Langue active : arabe si <html lang="ar"> ou dir="rtl"
const isAr = () => {
  const h = document.documentElement;
  return (h.lang || '').toLowerCase().startsWith('ar') || h.dir === 'rtl';
};

// Normalise un texte pour la recherche dans le dictionnaire :
//  - espaces multiples / insécables → un seul espace
//  - apostrophes courbes ’ ‘ → apostrophe droite '
//  - faute fréquente « Foundlt » (L minuscule) → « FoundIt » (I majuscule)
const norm = (s) => s
  .replace(/\s+/g, ' ')
  .replace(/[’‘]/g, "'")
  .replace(/Foundlt/gi, 'FoundIt')
  .trim();

// Cherche la traduction d'un texte déjà normalisé (ou null)
function arOf(k) {
  if (!k) return null;
  if (AR[k]) return AR[k];
  for (const [re, to] of AR_RX) if (re.test(k)) return k.replace(re, to);
  return null;
}

// ── 7.4 Moteur : textes ──
const origText = new WeakMap(); // nœud texte → texte français d'origine

function translateTextNode(n) {
  let raw = origText.get(n);
  if (raw === undefined) {
    if (!arOf(norm(n.nodeValue))) return;   // rien à traduire
    raw = n.nodeValue;
    origText.set(n, raw);                    // on mémorise le français
  }
  const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/); // garde les espaces autour
  const next = isAr() ? m[1] + arOf(norm(raw)) + m[3] : raw;
  if (n.nodeValue !== next) n.nodeValue = next;
}

// ── 7.5 Moteur : attributs (aria-label, alt, title) ──
const origAttrs = new WeakMap(); // élément → { attribut: texte français }

function translateAttrs(el) {
  ATTRS.forEach((a) => {
    if (!el.hasAttribute(a)) return;
    const store = origAttrs.get(el) || {};
    let fr = store[a];
    if (fr === undefined) {
      const cur = el.getAttribute(a);
      if (!arOf(norm(cur))) return;
      fr = cur;
      store[a] = fr;
      origAttrs.set(el, store);
    }
    el.setAttribute(a, isAr() ? arOf(norm(fr)) : fr);
  });
}

// ── 7.6 Parcours d'une zone du DOM ──
function walk(root) {
  if (!root) return;
  if (root.nodeType === 3) { translateTextNode(root); return; }
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) translateTextNode(n);
  translateAttrs(root);
  root.querySelectorAll('[aria-label],[alt],[title]').forEach(translateAttrs);
}

// ── 7.7 Applique la langue courante à toute la page ──
function applyLang() {
  ['.skip-link', '#main', '#toast'].forEach((sel) => walk(document.querySelector(sel)));
  document.title = isAr() ? (arOf(norm(TITLE_FR)) || TITLE_FR) : TITLE_FR;
  if (META_DESC) META_DESC.setAttribute('content', isAr() ? (arOf(norm(META_FR)) || META_FR) : META_FR);
}

// ── 7.8 Branchements (changement de langue + contenu dynamique) ──
function initTranslation() {
  applyLang();

  // a) bouton FR/AR de base.js
  document.addEventListener('base:lang', applyLang);

  // b) sécurité : si lang / dir de <html> changent
  new MutationObserver(applyLang).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang', 'dir']
  });

  // c) textes ajoutés par le JS (hint, compteurs, toasts...)
  const obs = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(walk)));
  ['main', 'toast'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) obs.observe(el, { childList: true, subtree: true });
  });
}


/* ═══════════════════════════════════════════════════
   8. INITIALISATION
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initToggle();
  initReveal();
  initVideo();
  initHeroStats();
  initShare();
  setPath('lost', { silent: true });
  initIcons();
  initTranslation();                 // en dernier : traduit tout ce qui vient d'être créé
  setTimeout(initIcons, 600);
});