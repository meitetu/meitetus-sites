/* =====================================================================
   めいのーど's site — Material 3 Expressive
   theme / tabs / ripple / dialog / app bar
   ===================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'meinode_theme';
  var TABS = ['home', 'profile', 'gadget', 'links'];
  var META_COLOR = { light: '#fff8f8', dark: '#191114' };

  var root = document.documentElement;
  var metaColor = document.getElementById('metaThemeColor');
  var metaDark = window.matchMedia('(prefers-color-scheme: dark)');

  /* ------------------------------------------------
     テーマ
     ------------------------------------------------ */
  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    if (metaColor) metaColor.setAttribute('content', META_COLOR[theme]);

    var toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark'
        ? 'ライトテーマに切り替える'
        : 'ダークテーマに切り替える');
    }
  }

  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    applyTheme(next);
  }

  window.toggleTheme = toggleTheme;

  /* ------------------------------------------------
     タブ きりかえ
     ------------------------------------------------ */
  var currentTab = 'home';

  function switchTab(name, options) {
    if (TABS.indexOf(name) === -1) name = 'home';
    var opts = options || {};
    var changed = name !== currentTab;
    currentTab = name;

    document.querySelectorAll('.panel').forEach(function (panel) {
      var active = panel.id === 'panel-' + name;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    document.querySelectorAll('.segment').forEach(function (seg) {
      var active = seg.dataset.tab === name;
      seg.classList.toggle('is-selected', active);
      seg.setAttribute('aria-selected', active ? 'true' : 'false');
      seg.tabIndex = active ? 0 : -1;
    });

    document.querySelectorAll('.nav-bar__item').forEach(function (item) {
      item.classList.toggle('is-active', item.dataset.tab === name);
    });

    if (location.hash !== '#' + name) {
      try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }

    if (changed || opts.force) {
      window.scrollTo({ top: 0, behavior: opts.instant ? 'auto' : 'smooth' });
    }
  }

  window.switchTab = switchTab;

  /* ------------------------------------------------
     リップル (M3 の 波紋)
     ------------------------------------------------ */
  var RIPPLE_TARGETS = '.btn, .segment, .icon-button, .fab, .nav-bar__item, .card--interactive, .tile';

  function attachRipple(el) {
    el.addEventListener('pointerdown', function (event) {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      var rect = el.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 2.2;
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
      el.appendChild(ripple);
      ripple.addEventListener('animationend', function () { ripple.remove(); });
    });
  }

  function initRipples() {
    document.querySelectorAll(RIPPLE_TARGETS).forEach(attachRipple);
  }

  /* ------------------------------------------------
     スクロール: アプリ バー の 影 と FAB
     ------------------------------------------------ */
  function initScroll() {
    var fab = document.getElementById('fabTop');
    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset;
      root.classList.toggle('is-scrolled', y > 8);
      if (fab) fab.classList.toggle('is-visible', y > 620);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    if (fab) {
      fab.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      attachRipple(fab);
    }

    update();
  }

  /* ------------------------------------------------
     外部リンク ダイアログ
     ------------------------------------------------ */
  var extModal = document.getElementById('extLinkModal');
  var lastTrigger = null;

  function openExtModal(url, trigger) {
    if (!extModal) {
      if (window.confirm('外部サイトへ移動します:\n' + url + '\nよろしいですか？')) {
        window.open(url, '_blank', 'noopener');
      }
      return;
    }

    var urlSpan = document.getElementById('extLinkUrl');
    var confirmBtn = document.getElementById('extLinkConfirmBtn');
    var dialog = extModal.querySelector('.dialog');

    if (urlSpan) {
      try { urlSpan.textContent = new URL(url).hostname; }
      catch (e) { urlSpan.textContent = url; }
    }
    if (confirmBtn) confirmBtn.setAttribute('href', url);

    lastTrigger = trigger || null;
    extModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (dialog) dialog.focus();
  }

  function closeExtModal() {
    if (!extModal || extModal.hidden) return;
    extModal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  }

  window.openExtModal = openExtModal;
  window.closeExtModal = closeExtModal;

  function isExternal(anchor) {
    if (!anchor.href) return false;
    if (!/^https?:$/.test(anchor.protocol)) return false;
    if (anchor.target !== '_blank') return false;
    if (anchor.closest('#extLinkModal')) return false;
    return anchor.hostname !== window.location.hostname;
  }

  function initLinks() {
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      if (!isExternal(anchor)) return;
      anchor.addEventListener('click', function (event) {
        event.preventDefault();
        openExtModal(anchor.href, anchor);
      });
    });

    if (extModal) {
      extModal.addEventListener('click', function (event) {
        if (event.target === extModal) closeExtModal();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeExtModal();
    });
  }

  /* ------------------------------------------------
     カウンター が よみこめない とき
     ------------------------------------------------ */
  function initCounter() {
    var img = document.querySelector('.counter img');
    if (!img) return;
    function fallback() {
      var box = img.closest('.counter');
      if (box) box.classList.add('is-empty');
    }
    img.addEventListener('error', fallback);
    if (img.complete && img.naturalWidth === 0) fallback();
  }

  /* ------------------------------------------------
     キーボード (tablist)
     ------------------------------------------------ */
  function initKeyboard() {
    var segmented = document.querySelector('.segmented');
    if (!segmented) return;

    segmented.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      var segments = Array.prototype.slice.call(segmented.querySelectorAll('.segment'));
      var index = segments.indexOf(document.activeElement);
      if (index === -1) return;
      event.preventDefault();

      var step = event.key === 'ArrowRight' ? 1 : -1;
      var next = segments[(index + step + segments.length) % segments.length];
      next.focus();
      switchTab(next.dataset.tab);
    });
  }

  /* ------------------------------------------------
     せっしょく りんく
     ------------------------------------------------ */
  function initTabTriggers() {
    document.querySelectorAll('[data-tab]').forEach(function (el) {
      if (el.classList.contains('segment') || el.classList.contains('nav-bar__item')) return;
      el.addEventListener('click', function (event) {
        if (el.tagName === 'A') event.preventDefault();
        switchTab(el.dataset.tab);
      });
    });

    document.querySelectorAll('.segment, .nav-bar__item').forEach(function (el) {
      el.addEventListener('click', function () { switchTab(el.dataset.tab); });
    });
  }

  /* ------------------------------------------------
     しょきか
     ------------------------------------------------ */
  function init() {
    applyTheme(currentTheme());

    metaDark.addEventListener('change', function (event) {
      var saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
      if (!saved) applyTheme(event.matches ? 'dark' : 'light');
    });

    var toggle = document.getElementById('themeToggle');
    if (toggle) toggle.addEventListener('click', toggleTheme);

    initTabTriggers();
    initRipples();
    initScroll();
    initLinks();
    initCounter();
    initKeyboard();

    var hash = location.hash.replace('#', '');
    if (document.querySelector('.panel')) {
      switchTab(TABS.indexOf(hash) !== -1 ? hash : 'home', { instant: true, force: false });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
