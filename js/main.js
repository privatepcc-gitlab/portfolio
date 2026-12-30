/* ============================================================
   Prashant Kumar — portfolio behaviour
   ============================================================ */

(function () {
  'use strict';

  /* ---------------------------------------------------------
     Footer year
     --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Mobile menu
     --------------------------------------------------------- */
  var menuBtn = document.getElementById('menuBtn');
  var railNav = document.getElementById('railNav');
  var railFoot = document.querySelector('.rail__foot');

  function setMenu(open) {
    if (!menuBtn || !railNav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    railNav.classList.toggle('is-open', open);
    if (railFoot) railFoot.classList.toggle('is-open', open);
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
  }

  if (railNav) {
    railNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }

  /* Reset the menu when we grow past the mobile breakpoint. */
  var wide = window.matchMedia('(min-width: 62.0625rem)');
  function onWidthChange(e) { if (e.matches) setMenu(false); }
  if (wide.addEventListener) wide.addEventListener('change', onWidthChange);
  else if (wide.addListener) wide.addListener(onWidthChange);

  /* ---------------------------------------------------------
     Which section am I in — highlight the matching nav item
     --------------------------------------------------------- */
  var navLinks = document.querySelectorAll('.rail__nav a[data-nav]');
  var sections = [];

  Array.prototype.forEach.call(navLinks, function (link) {
    var section = document.getElementById(link.getAttribute('data-nav'));
    if (section) sections.push({ link: link, el: section });
  });

  function clearCurrent() {
    sections.forEach(function (s) { s.link.removeAttribute('aria-current'); });
  }

  function updateCurrent() {
    if (!sections.length) return;

    var marker = window.innerHeight * 0.35;
    var active = null;

    sections.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= marker) active = s;
    });

    /* At the very bottom of the page, the last section wins. */
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
      active = sections[sections.length - 1];
    }

    clearCurrent();
    if (active) active.link.setAttribute('aria-current', 'true');
  }

  var scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      updateCurrent();
      scrollQueued = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateCurrent();

  /* ---------------------------------------------------------
     Certificates — only treat a card as viewable once its
     image has actually loaded, so empty slots stay honest.
     --------------------------------------------------------- */
  var certButtons = document.querySelectorAll('.cert__btn');

  Array.prototype.forEach.call(certButtons, function (btn) {
    var frame = btn.querySelector('.cert__frame');
    var img = btn.querySelector('img');
    var title = btn.getAttribute('data-title') || 'Certificate';
    if (!img || !frame) return;

    function markLoaded() {
      frame.classList.add('has-image');
      img.alt = title;
      btn.setAttribute('aria-label', 'View certificate: ' + title);
    }

    function markMissing() {
      frame.classList.remove('has-image');
      btn.setAttribute('aria-label', title + ' — certificate image not added yet');
    }

    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded(); else markMissing();
    } else {
      img.addEventListener('load', markLoaded);
      img.addEventListener('error', markMissing);
    }

    btn.addEventListener('click', function () {
      if (!frame.classList.contains('has-image')) {
        toast('That certificate image has not been added yet');
        return;
      }
      openViewer(img.currentSrc || img.src, title, btn);
    });
  });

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

  if (viewerClose) viewerClose.addEventListener('click', closeViewer);

  if (viewer) {
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer) closeViewer();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeViewer();
      setMenu(false);
    }
    /* Keep tabbing inside the viewer while it is open. */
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
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-on');
    }, 2200);
  }

  /* Older browsers, and pages opened straight from disk with file://,
     don't get the Clipboard API — fall back to a hidden textarea. */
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
      ok ? resolve() : reject(new Error('execCommand copy failed'));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      /* If the clipboard permission is refused, still try the old way. */
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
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
