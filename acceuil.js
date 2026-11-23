(function () {
  'use strict';
  function ensureSocialFallback() {
    try {
      var pastilles = document.querySelectorAll('.soc-pastille');
      if (!pastilles || !pastilles.length) return;
      pastilles.forEach(function (p) {
        try {
          if (!p) return;
          var hasSvg = !!p.querySelector('svg');
          if (!hasSvg) p.classList.add('show-fallback');
          else p.classList.remove('show-fallback');
        } catch (e) {}
      });
    } catch (e) {}
  }
  function initIcons() {
    try {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
        if (document.body) document.body.classList.remove('no-lucide');
      } else {
        if (document.body) document.body.classList.add('no-lucide');
        console.warn('lucide CDN indisponible, fallback texte affiche');
      }
    } catch (e) {
      try { if (document.body) document.body.classList.add('no-lucide'); } catch (e2) {}
      console.warn('icons failed', e);
    }
    try { ensureSocialFallback(); } catch (e) {}
  }
  initIcons();
  if (document.readyState !== 'loading') {
    initIcons();
  } else {
    document.addEventListener('DOMContentLoaded', initIcons);
  }
  var reduceMotion = false;
  try {
    reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) { console.warn('matchMedia failed', e); }
  var targets = document.querySelectorAll('.reveal');
  function addStagger(root) {
    try {
      if (!root || !root.querySelectorAll) return;
      var kids = root.querySelectorAll('.parc-lost, .parc-found, .obj-card, .tip-card, .cp-card, .disc-card, .annonce-card, .engage-grid article, .depot-vignette, .browser-mock, .shield-illus, .hero-illus, .teaser-visual, .soc-card, .contact-pill, .suivez-art, .contact-info-card, .contact-form-card');
      kids.forEach(function (el, i) {
        el.classList.add('stagger');
        if (!reduceMotion) el.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
      });
    } catch (e) { console.warn('stagger failed', e); }
  }
  try { targets.forEach(addStagger); } catch (e) { console.warn('stagger init failed', e); }
  function activateAll() {
    targets.forEach(function (el) { if (el) el.classList.add('active'); });
  }
  if (reduceMotion || !('IntersectionObserver' in window)) {
    activateAll();
  } else {
    try {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en && en.isIntersecting && en.target) {
            en.target.classList.add('active');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      targets.forEach(function (el) { if (el) io.observe(el); });
    } catch (e) {
      console.warn('observer failed', e);
      activateAll();
    }
  }
  async function renderAnnonces() {
    var mount = document.getElementById('dernieres-annonces');
    if (!mount) { initIcons(); return; }
    var source = mount.getAttribute('data-source') || '/api/annonces';
    if (!source) { initIcons(); return; }
    try {
      var res = await fetch(source, { headers: { Accept: 'application/json' } });
      if (!res || !res.ok) { initIcons(); return; }
      var ct = '';
      try { ct = (res.headers && res.headers.get('content-type')) || ''; } catch (e) { ct = ''; }
      if (ct && ct.indexOf('application/json') === -1 && ct.indexOf('+json') === -1) {
        initIcons();
        return;
      }
      var data;
      try {
        data = await res.json();
      } catch (e) {
        console.warn('annonces: invalid JSON, keeping empty state', e);
        initIcons();
        return;
      }
      var list = Array.isArray(data) ? data : (data && Array.isArray(data.annonces) ? data.annonces : null);
      if (!list || list.length === 0) { initIcons(); return; }
      var tpl = document.getElementById('annonce-card-template');
      if (!tpl || !tpl.content || typeof tpl.content.cloneNode !== 'function') { initIcons(); return; }
      mount.innerHTML = '';
      mount.classList.add('has-data');
      list.slice(0, 6).forEach(function (a) {
        try {
          if (!a || typeof a !== 'object') return;
          var node = tpl.content.cloneNode(true);
          if (!node) return;
          var cat = node.querySelector('[data-field="categorie"]');
          var lieu = node.querySelector('[data-field="lieu"]');
          var date = node.querySelector('[data-field="date"]');
          var desc = node.querySelector('[data-field="description"]');
          var depot = node.querySelector('[data-field="point-depot"]');
          var img = node.querySelector('[data-field="photo"]');
          var lien = node.querySelector('[data-field="lien"]');
          if (cat) cat.textContent = a.categorie || a.category || 'Autres';
          if (lieu) lieu.textContent = a.lieu || a.place || 'Faculté';
          if (date) date.textContent = a.date || '—';
          var descText = a.description || a.titre || a.title || 'Description de l’objet…';
          if (desc) desc.textContent = descText;
          if (depot) depot.textContent = a.pointDepot || a.point_depot || a.depot || 'Point de dépôt';
          var src = a.photo || a.image;
          if (img && typeof src === 'string' && src.length > 0) {
            img.src = src;
            img.alt = (a.titre || a.title || a.description || 'Photo objet');
            img.hidden = false;
            var fb = node.querySelector('.annonce-photo-fallback');
            if (fb) fb.style.display = 'none';
          }
          if (lien) {
            var type = (a.type || a.statut || '').toString().toLowerCase();
            var fallbackHref = (type.indexOf('trouv') !== -1 || type.indexOf('found') !== -1) ? 'objettrouves.html' : 'objetperdues.html';
            var href = a.lien || a.url || a.link || a.href || fallbackHref;
            try { lien.setAttribute('href', href); } catch (e) {}
          }
          mount.appendChild(node);
        } catch (e) { console.warn('annonce clone failed', e); }
      });
      initIcons();
    } catch (e) {
      console.warn('annonces indisponibles, etat vide conserve', e);
      initIcons();
    }
  }
  if (document.readyState !== 'loading') {
    renderAnnonces();
  } else {
    document.addEventListener('DOMContentLoaded', renderAnnonces);
  }
  try {
    var pins = Array.prototype.slice.call(document.querySelectorAll('.pin'));
    var cards = {
      p1: document.getElementById('card-p1'),
      p2: document.getElementById('card-p2'),
      p3: document.getElementById('card-p3')
    };
    function activate(id) {
      if (!id) return;
      pins.forEach(function (p) {
        if (!p) return;
        p.classList.toggle('is-active', p.getAttribute('data-point') === id);
      });
      Object.keys(cards).forEach(function (k) {
        if (cards[k]) cards[k].classList.toggle('is-active', k === id);
      });
    }
    pins.forEach(function (p) {
      if (!p) return;
      var id = p.getAttribute('data-point');
      if (!id) return;
      p.addEventListener('mouseenter', function () { activate(id); });
      p.addEventListener('focus', function () { activate(id); });
      p.addEventListener('click', function () {
        activate(id);
        var c = cards[id];
        if (c) {
          try { c.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {}
          try { c.focus({ preventScroll: true }); } catch (e) { try { c.focus(); } catch (e2) {} }
        }
      });
    });
    Object.keys(cards).forEach(function (k) {
      var c = cards[k];
      if (!c) return;
      c.addEventListener('mouseenter', function () { activate(k); });
      c.addEventListener('focus', function () { activate(k); });
      c.addEventListener('click', function () { activate(k); });
    });
  } catch (e) { console.warn('pins failed', e); }
  function bindCopy() {
    try {
      var btns = document.querySelectorAll('[data-copy]');
      btns.forEach(function (btn) {
        if (!btn || btn.dataset.bound) return;
        btn.dataset.bound = '1';
        btn.addEventListener('click', function () {
          var text = btn.getAttribute('data-copy') || '';
          if (!text) return;
          function done(ok) {
            try {
              var label = btn.querySelector('span');
              if (ok && label) {
                var prev = label.textContent;
                label.textContent = 'Copié !';
                btn.classList.add('is-copied');
                initIcons();
                setTimeout(function () {
                  try {
                    label.textContent = prev || 'Copier';
                    btn.classList.remove('is-copied');
                    initIcons();
                  } catch (e) {}
                }, 2000);
              }
            } catch (e) {}
          }
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
            } else {
              fallbackCopy(text, done);
            }
          } catch (e) { fallbackCopy(text, done); }
        });
      });
    } catch (e) { console.warn('copy bind failed', e); }
  }
  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      try { document.body.removeChild(ta); } catch (e) {}
      done(!!ok);
    } catch (e) { try { done(false); } catch (e2) {} }
  }
  if (document.readyState !== 'loading') { bindCopy(); }
  else { document.addEventListener('DOMContentLoaded', bindCopy); }
  function bindContactForm() {
    try {
      var form = document.getElementById('contact-form');
      if (!form) return;
      if (form.dataset.bound) return;
      form.dataset.bound = '1';
      form.addEventListener('submit', function (ev) {
        try {
          ev.preventDefault();
          var nomEl = document.getElementById('contact-nom');
          var emailEl = document.getElementById('contact-email');
          var sujetEl = document.getElementById('contact-sujet');
          var msgEl = document.getElementById('contact-message');
          var confirm = document.getElementById('contact-confirm');
          var nom = nomEl && nomEl.value ? nomEl.value.trim() : '';
          var email = emailEl && emailEl.value ? emailEl.value.trim() : '';
          var sujet = sujetEl && sujetEl.value ? sujetEl.value : '';
          var message = msgEl && msgEl.value ? msgEl.value.trim() : '';
          if (!nom || !email || !sujet || !message) {
            if (confirm) {
              confirm.hidden = false;
              confirm.textContent = 'Merci de remplir tous les champs avant d\u2019envoyer votre message.';
            }
            if (typeof form.reportValidity === 'function') { try { form.reportValidity(); } catch (e) {} }
            return;
          }
          var sujetLabel = sujet === 'perdu' ? 'Objet perdu' : (sujet === 'trouve' ? 'Objet trouvé' : 'Autre question');
          var subject = '[FoundIt - ' + sujetLabel + '] Message de ' + nom;
          var body = 'Nom : ' + nom + '\nEmail : ' + email + '\nSujet : ' + sujetLabel + '\n\nMessage :\n' + message + '\n\n— Envoyé depuis FoundIt FSSM (page Accueil, section Contactez-nous).';
          var href = 'mailto:foundit@uca.ac.ma?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
          try { window.location.href = href; } catch (e) { console.warn('mailto failed', e); }
          if (confirm) {
            confirm.hidden = false;
            confirm.textContent = 'Merci ' + nom + ' ! Votre messagerie vient de s\u2019ouvrir avec un email pré-rempli à foundit@uca.ac.ma. Il ne reste qu\u2019à cliquer sur Envoyer.';
          }
          try { if (msgEl) { msgEl.value = ''; } } catch (e) {}
          try { initIcons(); } catch (e) {}
        } catch (e) { console.warn('contact submit failed', e); }
      });
    } catch (e) { console.warn('contact bind failed', e); }
  }
  if (document.readyState !== 'loading') { bindContactForm(); }
  else { document.addEventListener('DOMContentLoaded', bindContactForm); }
  var ticking = false;
  function parallax() {
    ticking = false;
    if (reduceMotion) return;
    var y = 0;
    try { y = window.scrollY || 0; } catch (e) { return; }
    if (y > 900) return;
    try {
      var frame = document.querySelector('.campus-frame');
      var heroIllus = document.querySelector('.hero-illus');
      var b1 = document.querySelector('.hero-blob.b1');
      var b2 = document.querySelector('.hero-blob.b2');
      if (frame) frame.style.transform = 'translateY(' + (y * 0.04) + 'px)';
      if (heroIllus) heroIllus.style.transform = 'translateY(' + (y * -0.05) + 'px)';
      if (b1) b1.style.transform = 'translateY(' + (y * 0.08) + 'px)';
      if (b2) b2.style.transform = 'translateY(' + (y * -0.06) + 'px)';
    } catch (e) { console.warn('parallax failed', e); }
  }
  function onScrollTop() {
    try {
      var toTop = document.getElementById('toTop');
      if (!toTop) return;
      var y = window.scrollY || 0;
      if (y > 600) toTop.classList.add('show');
      else toTop.classList.remove('show');
    } catch (e) { console.warn('toTop toggle failed', e); }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    onScrollTop();
  }, { passive: true });
  try {
    var fine = false;
    try { fine = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches); } catch (e) { fine = false; }
    if (fine && !reduceMotion) {
      var tiltEls = document.querySelectorAll('.tilt, .obj-card, .tip-card');
      tiltEls.forEach(function (el) {
        if (!el) return;
        el.addEventListener('mousemove', function (ev) {
          try {
            var r = el.getBoundingClientRect();
            if (!r || !r.width || !r.height) return;
            var px = (ev.clientX - r.left) / r.width - 0.5;
            var py = (ev.clientY - r.top) / r.height - 0.5;
            el.style.transform = 'perspective(700px) rotateX(' + (-py * 4).toFixed(2) + 'deg) rotateY(' + (px * 4).toFixed(2) + 'deg) translateY(-4px)';
          } catch (e) {}
        });
        el.addEventListener('mouseleave', function () { try { el.style.transform = ''; } catch (e) {} });
      });
    }
  } catch (e) { console.warn('tilt failed', e); }
  try {
    if (reduceMotion) {
      var tracks = document.querySelectorAll('.marquee-track');
      tracks.forEach(function (t) { if (t) t.style.animation = 'none'; });
      var pulses = document.querySelectorAll('.pulse-cta');
      pulses.forEach(function (p) { if (p) p.style.animation = 'none'; });
    }
  } catch (e) { console.warn('marquee failed', e); }
  onScrollTop();
  try {
    var toTopBtn = document.getElementById('toTop');
    if (toTopBtn) {
      toTopBtn.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }
        catch (e) { window.scrollTo(0, 0); }
      });
    }
  } catch (e) { console.warn('toTop click failed', e); }
  setTimeout(function () { try { initIcons(); } catch (e) {} try { ensureSocialFallback(); } catch (e) {} }, 500);
})();