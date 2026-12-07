const TABS = ['home', 'profile', 'gadget', 'links'];

export function initInteractions() {
  let currentTab = 'home';

  const switchTab = (name, options = {}) => {
    const target = TABS.includes(name) ? name : 'home';
    const changed = target !== currentTab;
    currentTab = target;

    document.querySelectorAll('.panel').forEach((panel) => {
      const active = panel.id === `panel-${target}`;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      const active = tab.dataset.tab === target;
      tab.classList.toggle('is-selected', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });

    document.querySelectorAll('.nav-bar__item').forEach((item) => {
      const active = item.dataset.tab === target;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-current', active ? 'page' : 'false');
    });

    if (location.hash !== `#${target}`) {
      try {
        history.replaceState(null, '', `#${target}`);
      } catch {
        // ignore
      }
    }

    if (changed || options.force) {
      window.scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
    }
  };

  // タブ切り替えイベント委譲
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-tab]');
    if (!trigger) return;
    if (trigger.tagName === 'A') e.preventDefault();
    switchTab(trigger.dataset.tab);
  });

  // キーボードの左右キーでタブ移動 (ARIA tablist 準拠)
  const tabList = document.querySelector('.nav-tabs');
  if (tabList) {
    tabList.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tabs = Array.from(tabList.querySelectorAll('.nav-tab'));
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(idx + step + tabs.length) % tabs.length];
      next.focus();
      switchTab(next.dataset.tab);
    });
  }

  // ガジェットカテゴリフィルタ
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gadget-filter]');
    if (!btn) return;
    const filter = btn.dataset.gadgetFilter;

    document.querySelectorAll('[data-gadget-filter]').forEach((b) => {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });

    document.querySelectorAll('[data-gadget-group]').forEach((group) => {
      const show = filter === 'all' || group.dataset.gadgetGroup === filter;
      group.hidden = !show;
    });
  });

  // 外部リンク確認ダイアログ（フォーカストラップ＆HTTP警告付き）
  const modal = document.getElementById('extLinkModal');
  const urlSpan = document.getElementById('extLinkUrl');
  const warnBox = document.getElementById('extLinkWarn');
  const confirmBtn = document.getElementById('extLinkConfirmBtn');
  const cancelBtn = document.getElementById('extLinkCancelBtn');
  let lastTrigger = null;

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  };

  const openModal = (url, trigger) => {
    if (!modal) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (urlSpan) urlSpan.textContent = url;
    if (confirmBtn) confirmBtn.setAttribute('href', url);
    if (warnBox) {
      const isHttp = /^http:\/\//i.test(url);
      warnBox.hidden = !isHttp;
    }
    lastTrigger = trigger || null;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (cancelBtn) cancelBtn.focus();
  };

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    if (anchor.closest('#extLinkModal')) return;
    if (anchor.target !== '_blank') return;
    if (!/^https?:$/.test(anchor.protocol)) return;
    if (anchor.hostname === window.location.hostname) return;

    e.preventDefault();
    openModal(anchor.href, anchor);
  });

  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (confirmBtn) confirmBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 訪問者カウンターの読み込み失敗フォールバック
  const counterImg = document.querySelector('.counter img');
  if (counterImg) {
    const onErr = () => {
      const box = counterImg.closest('.counter');
      if (box) box.classList.add('is-empty');
    };
    counterImg.addEventListener('error', onErr);
    if (counterImg.complete && counterImg.naturalWidth === 0) onErr();
  }

  // スクロール検知 & トップへ戻るFAB
  const fab = document.getElementById('fabTop');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    document.documentElement.classList.toggle('is-scrolled', y > 8);
    if (fab) fab.classList.toggle('is-visible', y > 480);
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  if (fab) {
    fab.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  onScroll();


  // サイト入場アニメーション（動きを控える設定時は即座に完了）
  const intro = document.getElementById('introOverlay');
  const root = document.documentElement;
  const reducedMotion =
    root.getAttribute('data-motion') === 'reduced' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finishIntro = () => {
    root.classList.remove('is-entering');
    root.classList.add('is-entered');
    if (intro) {
      intro.classList.add('is-leaving');
      setTimeout(() => {
        intro.hidden = true;
      }, 450);
    }
  };

  if (!intro || reducedMotion) {
    root.classList.remove('is-entering');
    if (intro) intro.hidden = true;
  } else {
    setTimeout(finishIntro, 720);
  }


  // Material 3 Expressive リップル（動きを控える設定時はスキップ）
  document.addEventListener('pointerdown', (e) => {
    const rootEl = document.documentElement;
    if (
      rootEl.getAttribute('data-motion') === 'reduced' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target.closest('.btn, .nav-tab, .tool-btn, .fab, .nav-bar__item, .card--interactive, .tile, .filter-btn');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.1;
    const r = document.createElement('span');
    r.className = 'ripple';
    r.style.width = `${size}px`;
    r.style.height = `${size}px`;
    r.style.left = `${e.clientX - rect.left - size / 2}px`;
    r.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  });

  // 初期ハッシュタブ反映
  const initialHash = location.hash.replace('#', '');
  switchTab(TABS.includes(initialHash) ? initialHash : 'home', {
    instant: true,
    force: false
  });
}
