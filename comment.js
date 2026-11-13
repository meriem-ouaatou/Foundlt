// ═══════════════════════════════════════════════════
// ⚙️ CONFIGURATION DES LIENS SOCIAUX — MODIFIEZ ICI
// ═══════════════════════════════════════════════════
// 👉 Pour changer un lien, modifiez l'URL ci-dessous + l'attribut data-qr / data-copy / href dans index.html.
// Les QR codes sont générés automatiquement depuis ces URLs. 100% français.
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
  return String(value) + ' ' + s;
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