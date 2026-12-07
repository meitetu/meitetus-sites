const STORAGE_KEYS = {
  theme: 'meinode_theme',
  fontSize: 'meinode_ud_font_size',
  contrast: 'meinode_ud_contrast',
  motion: 'meinode_ud_motion'
};

const META_COLORS = {
  light: '#faf6f8',
  dark: '#130f13'
};

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

export function initUdSettings() {
  const root = document.documentElement;
  const metaTheme = document.getElementById('metaThemeColor');
  const themeBtn = document.getElementById('themeToggle');
  const udBtn = document.getElementById('udToggle');
  const udPopover = document.getElementById('udPopover');
  const udClose = document.getElementById('udClose');
  const udReset = document.getElementById('udReset');
  const liveRegion = document.getElementById('udLiveRegion');

  const announce = (msg) => {
    if (liveRegion) {
      liveRegion.textContent = '';
      requestAnimationFrame(() => {
        liveRegion.textContent = msg;
      });
    }
  };

  const applyTheme = (theme) => {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');

    if (metaTheme) metaTheme.setAttribute('content', META_COLORS[theme] || META_COLORS.light);
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'ライトテーマに切り替える' : 'ダークテーマに切り替える'
      );
      themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  };

  const applyFontSize = (size) => {
    const normalized = ['standard', 'large', 'xlarge'].includes(size) ? size : 'standard';
    if (normalized === 'standard') root.removeAttribute('data-font-size');
    else root.setAttribute('data-font-size', normalized);

    document.querySelectorAll('[data-ud-font]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.udFont === normalized ? 'true' : 'false');
    });
  };

  const applyContrast = (high) => {
    if (high) root.setAttribute('data-contrast', 'high');
    else root.removeAttribute('data-contrast');

    const btn = document.getElementById('udContrastToggle');
    if (btn) {
      btn.setAttribute('aria-pressed', high ? 'true' : 'false');
      const sw = btn.querySelector('.ud-switch');
      if (sw) sw.textContent = high ? 'ON' : 'OFF';
    }
  };

  const applyMotion = (reduced) => {
    if (reduced) root.setAttribute('data-motion', 'reduced');
    else root.removeAttribute('data-motion');

    const btn = document.getElementById('udMotionToggle');
    if (btn) {
      btn.setAttribute('aria-pressed', reduced ? 'true' : 'false');
      const sw = btn.querySelector('.ud-switch');
      if (sw) sw.textContent = reduced ? 'ON' : 'OFF';
    }
  };

  // 初期状態反映
  const initialTheme =
    root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(initialTheme);
  applyFontSize(safeGet(STORAGE_KEYS.fontSize) || 'standard');
  applyContrast(safeGet(STORAGE_KEYS.contrast) === 'high');
  applyMotion(safeGet(STORAGE_KEYS.motion) === 'reduced');

  // テーマ切替
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      safeSet(STORAGE_KEYS.theme, next);
      applyTheme(next);
      announce(next === 'dark' ? 'ダークテーマに切り替えました' : 'ライトテーマに切り替えました');
    });
  }

  // OSのテーマ変化に追従（手動保存がない場合）
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
  mediaDark.addEventListener('change', (e) => {
    if (!safeGet(STORAGE_KEYS.theme)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // UD設定ポップオーバー開閉
  const setPopoverOpen = (open) => {
    if (!udPopover || !udBtn) return;
    udPopover.hidden = !open;
    udBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      const firstControl = udPopover.querySelector('button');
      if (firstControl) firstControl.focus();
    }
  };

  if (udBtn && udPopover) {
    udBtn.addEventListener('click', () => {
      setPopoverOpen(udPopover.hidden);
    });

    if (udClose) {
      udClose.addEventListener('click', () => {
        setPopoverOpen(false);
        udBtn.focus();
      });
    }

    document.addEventListener('click', (e) => {
      if (!udPopover.hidden && !udPopover.contains(e.target) && !udBtn.contains(e.target)) {
        setPopoverOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !udPopover.hidden) {
        setPopoverOpen(false);
        udBtn.focus();
      }
    });
  }

  // 文字サイズ選択
  document.querySelectorAll('[data-ud-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.udFont;
      safeSet(STORAGE_KEYS.fontSize, val);
      applyFontSize(val);
      const labels = { standard: '標準', large: '大', xlarge: '特大' };
      announce(`文字サイズを${labels[val] || '標準'}に変更しました`);
    });
  });

  // 高コントラスト切替
  const contrastBtn = document.getElementById('udContrastToggle');
  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-contrast') !== 'high';
      safeSet(STORAGE_KEYS.contrast, next ? 'high' : 'normal');
      applyContrast(next);
      announce(next ? '高コントラストモードをオンにしました' : '高コントラストモードをオフにしました');
    });
  }

  // アニメーション軽減切替
  const motionBtn = document.getElementById('udMotionToggle');
  if (motionBtn) {
    motionBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-motion') !== 'reduced';
      safeSet(STORAGE_KEYS.motion, next ? 'reduced' : 'normal');
      applyMotion(next);
      announce(next ? 'アニメーション軽減をオンにしました' : 'アニメーション軽減をオフにしました');
    });
  }

  // リセット
  if (udReset) {
    udReset.addEventListener('click', () => {
      safeSet(STORAGE_KEYS.fontSize, null);
      safeSet(STORAGE_KEYS.contrast, null);
      safeSet(STORAGE_KEYS.motion, null);
      applyFontSize('standard');
      applyContrast(false);
      applyMotion(false);
      announce('表示設定を初期状態にリセットしました');
    });
  }
}
