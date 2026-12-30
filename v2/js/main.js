/* ============================================================
   Prashant Kumar — portfolio behaviour
   ============================================================ */

(function () {
  'use strict';

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Nav: mobile menu
     --------------------------------------------------------- */
  var navEl = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  function setMenu(open) {
    if (!toggle || !links) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    links.classList.toggle('is-open', open);
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  if (links) {
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }

  var wide = window.matchMedia('(min-width: 54.0625rem)');
  function onWide(e) { if (e.matches) setMenu(false); }
  if (wide.addEventListener) wide.addEventListener('change', onWide);
  else if (wide.addListener) wide.addListener(onWide);

  /* ---------------------------------------------------------
     Nav: solidify once the page moves, and mark the section
     you are currently in
     --------------------------------------------------------- */
  var navLinks = document.querySelectorAll('.nav__links a[data-nav]');
  var sections = [];

  Array.prototype.forEach.call(navLinks, function (link) {
    var el = document.getElementById(link.getAttribute('data-nav'));
    if (el) sections.push({ link: link, el: el });
  });

  function update() {
    if (navEl) navEl.classList.toggle('is-stuck', window.scrollY > 24);

    if (!sections.length) return;
    var marker = window.innerHeight * 0.38;
    var active = null;

    sections.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= marker) active = s;
    });

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
      active = sections[sections.length - 1];
    }

    sections.forEach(function (s) { s.link.removeAttribute('aria-current'); });
    if (active) active.link.setAttribute('aria-current', 'true');
  }

  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () { update(); queued = false; });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* ---------------------------------------------------------
     Certificate viewer
     --------------------------------------------------------- */
  var viewer = document.getElementById('viewer');
  var viewerImg = document.getElementById('viewerImg');
  var viewerCap = document.getElementById('viewerCap');
  var viewerClose = document.getElementById('viewerClose');
  var lastFocused = null;

  function openViewer(src, caption, opener) {
    if (!viewer) return;
    lastFocused = opener || document.activeElement;
    viewerImg.src = src;
    viewerImg.alt = caption;
    viewerCap.textContent = caption;
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    viewerClose.focus();
  }

  function closeViewer() {
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    viewerImg.src = '';
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.cert'), function (btn) {
    var img = btn.querySelector('img');
    var title = btn.getAttribute('data-title') || 'Certificate';
    if (img) img.alt = title;
    btn.setAttribute('aria-label', 'View certificate: ' + title);

    btn.addEventListener('click', function () {
      if (img && img.complete && img.naturalWidth === 0) {
        toast('That certificate image could not be loaded');
        return;
      }
      openViewer(btn.getAttribute('data-img'), title, btn);
    });
  });

  if (viewerClose) viewerClose.addEventListener('click', closeViewer);

  if (viewer) {
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer) closeViewer();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeViewer(); setMenu(false); }
    if (e.key === 'Tab' && viewer && !viewer.hidden) {
      e.preventDefault();
      viewerClose.focus();
    }
  });

  /* ---------------------------------------------------------
     Copy to clipboard
     --------------------------------------------------------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      copyText(value).then(
        function () { toast('Copied ' + value); },
        function () { toast('Could not copy — select the text instead'); }
      );
    });
  });

})();
