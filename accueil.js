(function () {
  'use strict';
  var reduceMotion = false;
  try { reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  function onReady(fn) {
    try {
      if (document.readyState !== 'loading') { fn(); }
      else { document.addEventListener('DOMContentLoaded', fn); }
    } catch (e) { try { fn(); } catch (err) {} }
  }
  function initIcons() {
    try { if (window.lucide && typeof window.lucide.createIcons === 'function') { window.lucide.createIcons(); } }
    catch (e) { try { console.warn('icons failed', e); } catch (err) {} }
  }
  onReady(initIcons);
  setTimeout(function () { try { initIcons(); } catch (e) {} }, 600);
  function initReveal() {
    try {
      var targets = document.querySelectorAll('.reveal');
      if (!targets || !targets.length) return;
      if (reduceMotion || !('IntersectionObserver' in window)) {
        Array.prototype.forEach.call(targets, function (el) { try { el.classList.add('active'); } catch (e) {} });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          try {
            if (en && en.isIntersecting && en.target) {
              var t = en.target; var delay = 0;
              try { var sibs = t.parentElement ? Array.prototype.indexOf.call(t.parentElement.children, t) : 0; delay = Math.min(Math.max(sibs, 0), 4) * 70; } catch (e) { delay = 0; }
              if (!reduceMotion && delay > 0) { t.style.transitionDelay = delay + 'ms'; }
              t.classList.add('active'); io.unobserve(t);
            }
          } catch (e) {}
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      Array.prototype.forEach.call(targets, function (el) { try { io.observe(el); } catch (e) {} });
    } catch (e) { try { console.warn('reveal failed', e); } catch (err) {} }
  }
  onReady(initReveal);
  async function renderAnnonces() {
    var mount = null;
    try { mount = document.getElementById('dernieres-annonces'); } catch (e) { mount = null; }
    if (!mount) { initIcons(); return; }
    var source = '/api/annonces';
    try { var attr = mount.getAttribute('data-source'); if (attr && typeof attr === 'string' && attr.length > 0) source = attr; } catch (e) {}
    if (!source) { initIcons(); return; }
    try {
      var res = await fetch(source, { headers: { Accept: 'application/json' } });
      if (!res || !res.ok) { initIcons(); return; }
      var ct = '';
      try { ct = (res.headers && res.headers.get('content-type')) || ''; } catch (e) { ct = ''; }
      if (!ct || (ct.indexOf('application/json') === -1 && ct.indexOf('+json') === -1)) {
        try { console.warn('annonces: non-JSON response, keep empty state'); } catch (e) {}
        initIcons(); return;
      }
      var data = null;
      try { data = await res.json(); } catch (e) { try { console.warn('annonces: JSON invalide', e); } catch (err) {} initIcons(); return; }
      var list = null;
      try {
        if (Array.isArray(data)) list = data;
        else if (data && Array.isArray(data.annonces)) list = data.annonces;
        else list = null;
      } catch (e) { list = null; }
      if (!list || !list.length) { initIcons(); return; }
      var tpl = null;
      try { tpl = document.getElementById('annonce-card-template'); } catch (e) { tpl = null; }
      if (!tpl || !tpl.content || typeof tpl.content.cloneNode !== 'function') { initIcons(); return; }
      try { mount.innerHTML = ''; } catch (e) {}
      try { mount.classList.add('has-data'); } catch (e) {}
      list.slice(0, 6).forEach(function (a) {
        try {
          if (!a || typeof a !== 'object') return;
          var node = tpl.content.cloneNode(true);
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
          if (desc) desc.textContent = a.description || a.titre || a.title || "Description de l’objet…";
          if (depot) depot.textContent = a.pointDepot || a.point_depot || a.depot || 'Point de dépôt';
          var src = a.photo || a.image;
          if (img && typeof src === 'string' && src.length > 0) {
            try {
              img.src = src; img.alt = (a.titre || a.title || a.description || 'Photo objet'); img.hidden = false;
              var fb = node.querySelector('.annonce-photo-fallback'); if (fb) fb.style.display = 'none';
            } catch (e) {}
          }
          if (lien) {
            var type = '';
            try { type = String(a.type || a.statut || '').toLowerCase(); } catch (e) { type = ''; }
            var fallback = (type.indexOf('trouv') !== -1 || type.indexOf('found') !== -1) ? '/trouve' : '/perdu';
            var href = fallback;
            try { href = a.lien || a.url || a.link || a.href || fallback; } catch (e) {}
            try { lien.setAttribute('href', href); } catch (e) {}
          }
          mount.appendChild(node);
        } catch (e) { try { console.warn('annonce clone failed', e); } catch (err) {} }
      });
      initIcons();
    } catch (e) { try { console.warn('annonces indisponibles', e); } catch (err) {} initIcons(); }
  }
  onReady(renderAnnonces);
  function initTop() {
    try {
      var btn = document.getElementById('toTop');
      if (!btn) return;
      function toggle() {
        try { var y = window.scrollY || window.pageYOffset || 0; if (y > 600) btn.classList.add('show'); else btn.classList.remove('show'); } catch (e) {}
      }
      window.addEventListener('scroll', toggle, { passive: true }); toggle();
      btn.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }
        catch (e) { try { window.scrollTo(0, 0); } catch (err) {} }
      });
    } catch (e) { try { console.warn('toTop failed', e); } catch (err) {} }
  }
  onReady(initTop);
  function initAnchors() {
    try {
      var hints = document.querySelectorAll('a.scroll-hint[href^="#"]');
      if (!hints || !hints.length) return;
      Array.prototype.forEach.call(hints, function (a) {
        try {
          a.addEventListener('click', function (ev) {
            try {
              var id = a.getAttribute('href');
              if (!id || id.length < 2) return;
              var target = document.querySelector(id);
              if (!target) return;
              ev.preventDefault();
              try { target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }
              catch (e) { try { window.location.hash = id; } catch (err) {} }
            } catch (e) {}
          });
        } catch (e) {}
      });
    } catch (e) { try { console.warn('anchors failed', e); } catch (err) {} }
  }
  onReady(initAnchors);
})();