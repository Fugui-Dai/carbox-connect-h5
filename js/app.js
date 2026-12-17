(function () {
  const MODELS = window.CARBOX_MODELS || [];
  const CARS = window.CARBOX_CARS || [];
  const MODEL_CAR_ITEMS = window.CARBOX_MODEL_CAR_ITEMS || {};
  const MODEL_TROUBLES = window.CARBOX_MODEL_TROUBLES || {};
  const MEDIA = window.CARBOX_MEDIA;
  const PLAYER = window.CARBOX_PLAYER;
  const escapeHtml = MEDIA.escapeHtml;

  const THEME_KEY = 'haolianjie_theme';
  const FONT_KEY = 'haolianjie_font_scale';
  const FONT_MIN = 85;
  const FONT_MAX = 150;
  const FONT_STEP = 10;

  // 独立产品页在 <body data-lock-model="..."> 上锁定型号，页面不出现型号切换标签
  const LOCK_MODEL = (document.body && document.body.dataset.lockModel) || '';

  const state = {
    theme: 'light',
    fontScale: 100,
    modelId: LOCK_MODEL && MODELS.some((m) => m.id === LOCK_MODEL) ? LOCK_MODEL : MODELS[0] ? MODELS[0].id : 'rk3528a',
    tabId: CARS[0] ? CARS[0].id : 'bmw', // 'bmw' | 'help'
    openTroubleId: 'no-power',
  };

  function init() {
    initTheme();
    initFontSizer();
    renderModelTabs();
    renderCarTabs();
    syncHeaderTabs();
    renderGallery();
    renderHelpSection();

    const paramTab = new URLSearchParams(window.location.search).get('tab');
    if (paramTab === 'help') {
      state.tabId = 'help';
      syncHeaderTabs();
      toggleMainVsHelp();
      renderHelpSection();
    }
  }

  function initTheme() {
    const param = new URLSearchParams(window.location.search).get('theme');
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }
    state.theme =
      param === 'dark' || param === 'light'
        ? param
        : saved === 'dark' || saved === 'light'
          ? saved
          : 'light';
    applyTheme(state.theme);

    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        try {
          localStorage.setItem(THEME_KEY, state.theme);
        } catch {
          // ignore
        }
        applyTheme(state.theme);
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.getElementById('themeColorMeta');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#101216' : '#ffffff');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  function parseFontScale(raw) {
    if (!raw) return null;
    if (raw === 'normal') return 100;
    if (raw === 'large') return 120;
    if (raw === 'xlarge') return 140;
    const num = Number(raw);
    if (!Number.isFinite(num)) return null;
    return Math.min(FONT_MAX, Math.max(FONT_MIN, Math.round(num / 5) * 5));
  }

  function initFontSizer() {
    const param = new URLSearchParams(window.location.search).get('font');
    let saved = null;
    try {
      saved = localStorage.getItem(FONT_KEY) || localStorage.getItem('haolianjie_font');
    } catch {
      saved = null;
    }
    state.fontScale = parseFontScale(param) ?? parseFontScale(saved) ?? 100;
    applyFontScale(state.fontScale);

    const control = document.getElementById('fontControl');
    const toggleBtn = document.getElementById('fontToggle');
    const popover = document.getElementById('fontPopover');
    const decBtn = document.getElementById('fontDecBtn');
    const incBtn = document.getElementById('fontIncBtn');
    const rangeInput = document.getElementById('fontRange');
    const resetBtn = document.getElementById('fontResetBtn');
    if (!control || !toggleBtn || !popover) return;

    function setOpen(open) {
      popover.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
    }

    function updateFontScale(next) {
      const clamped = Math.min(FONT_MAX, Math.max(FONT_MIN, Math.round(next / 5) * 5));
      if (clamped === state.fontScale) return;
      state.fontScale = clamped;
      try {
        localStorage.setItem(FONT_KEY, String(state.fontScale));
      } catch {
        // ignore
      }
      applyFontScale(state.fontScale);
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(popover.hidden);
    });

    if (decBtn) {
      decBtn.addEventListener('click', () => updateFontScale(state.fontScale - FONT_STEP));
    }
    if (incBtn) {
      incBtn.addEventListener('click', () => updateFontScale(state.fontScale + FONT_STEP));
    }
    if (rangeInput) {
      rangeInput.addEventListener('input', () => updateFontScale(Number(rangeInput.value)));
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => updateFontScale(100));
    }

    document.addEventListener('click', (e) => {
      if (!popover.hidden && !control.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function applyFontScale(scalePct) {
    document.documentElement.style.setProperty('--font-scale', (scalePct / 100).toFixed(2));

    const labelEl = document.getElementById('fontToggleLabel');
    const pctEl = document.getElementById('fontPct');
    const rangeInput = document.getElementById('fontRange');
    const decBtn = document.getElementById('fontDecBtn');
    const incBtn = document.getElementById('fontIncBtn');
    const resetBtn = document.getElementById('fontResetBtn');

    if (labelEl) labelEl.textContent = scalePct === 100 ? '字号' : `${scalePct}%`;
    if (pctEl) pctEl.textContent = `${scalePct}%`;
    if (rangeInput) rangeInput.value = String(scalePct);
    if (decBtn) decBtn.disabled = scalePct <= FONT_MIN;
    if (incBtn) incBtn.disabled = scalePct >= FONT_MAX;
    if (resetBtn) resetBtn.disabled = scalePct === 100;
  }

  function currentModel() {
    return MODELS.find((m) => m.id === state.modelId) || MODELS[0];
  }

  function getTroubles() {
    const model = currentModel();
    return (model && MODEL_TROUBLES[model.id]) || [];
  }

  function renderModelTabs() {
    const tabsEl = document.getElementById('modelTabs');
    if (!tabsEl) return;

    if (LOCK_MODEL) {
      const locked = MODELS.find((m) => m.id === LOCK_MODEL);
      tabsEl.hidden = true;
      tabsEl.innerHTML = '';
      const titleEl = document.getElementById('pageTitle');
      if (titleEl && locked) titleEl.textContent = `${locked.code}连接教程`;
      return;
    }

    tabsEl.innerHTML = MODELS.map((m) => {
      const imgSrc = MEDIA.getModelImagePath(m.image || m.id);
      return `
        <button type="button" class="model-tab" data-model="${escapeHtml(m.id)}" role="tab" aria-selected="false">
          <div class="model-tab-thumb">
            <img class="model-tab-img" src="${escapeHtml(imgSrc)}" alt="" aria-hidden="true" />
          </div>
          <span class="model-tab-code">${escapeHtml(m.code)}</span>
        </button>
      `;
    }).join('');

    tabsEl.querySelectorAll('[data-model]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.modelId === btn.dataset.model) return;
        state.modelId = btn.dataset.model;
        pauseAllVideos();
        syncHeaderTabs();
        renderGallery();
        renderHelpSection();
      });
    });
  }

  function renderCarTabs() {
    const tabsEl = document.getElementById('carTabs');
    if (!tabsEl) return;

    const carButtons = CARS.map(
      (c) => `
        <button type="button" class="car-tab" data-tab="${escapeHtml(c.id)}" role="tab" aria-selected="false">
          ${escapeHtml(c.name)}
        </button>
      `
    ).join('');

    tabsEl.innerHTML =
      carButtons +
      `<button type="button" class="car-tab is-help-tab" data-tab="help" role="tab" aria-selected="false">常见问题与排查</button>`;

    tabsEl.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.tabId === btn.dataset.tab) return;
        state.tabId = btn.dataset.tab;
        pauseAllVideos();
        syncHeaderTabs();
        toggleMainVsHelp();
        if (state.tabId === 'help') {
          renderHelpSection();
        } else {
          renderGallery();
        }
      });
    });
  }

  function toggleMainVsHelp() {
    const mainEl = document.getElementById('cardList');
    const helpEl = document.getElementById('helpSection');
    const isHelp = state.tabId === 'help';
    if (mainEl) mainEl.hidden = isHelp;
    if (helpEl) helpEl.hidden = !isHelp;
  }

  function syncHeaderTabs() {
    document.querySelectorAll('.model-tab').forEach((btn) => {
      const active = btn.dataset.model === state.modelId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.car-tab').forEach((btn) => {
      const active = btn.dataset.tab === state.tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderStepOptionHtml(opt) {
    if (opt && typeof opt === 'object') {
      const label = opt.label ? `<strong>${escapeHtml(opt.label)}</strong>` : '';
      return `<li>${label}${escapeHtml(opt.text || '')}</li>`;
    }
    return `<li>${escapeHtml(opt)}</li>`;
  }

  function renderStepHtml(step) {
    if (step && typeof step === 'object') {
      const opts = Array.isArray(step.options) ? step.options.filter(Boolean) : [];
      const textHtml = step.text
        ? `<span${step.tone === 'warn' ? ' class="step-warn"' : ''}>${escapeHtml(step.text)}</span>`
        : '';
      const warnHtml = step.warn ? `<span class="step-warn">${escapeHtml(step.warn)}</span>` : '';
      const subHtml = opts.length
        ? `<ul class="step-sublist">${opts.map(renderStepOptionHtml).join('')}</ul>`
        : '';
      return `<li>${textHtml}${warnHtml}${subHtml}</li>`;
    }
    return `<li>${escapeHtml(step)}</li>`;
  }

  function renderGallery() {
    const mainEl = document.getElementById('cardList');
    if (!mainEl) return;
    const carKey = state.tabId === 'help' ? CARS[0].id : state.tabId;
    const modelItems = MODEL_CAR_ITEMS[state.modelId] || {};
    const items = modelItems[carKey] || [];
    const fallbackSrc = MEDIA.getDefaultCoverPath();
    const firstVideoIdx = items.findIndex((it) => !it.pending);

    mainEl.innerHTML = items
      .map((item, idx) => {
        const isPending = Boolean(item.pending);
        const coverSrc = isPending
          ? fallbackSrc
          : item.coverSrc || MEDIA.getCoverPath(item.fileBase);
        const videoSrc = isPending ? '' : item.videoSrc || MEDIA.getVideoPath(item.fileBase);
        const preloadMode = idx === firstVideoIdx ? 'auto' : 'metadata';
        const delayMs = Math.min(idx * 35, 210);
        const stepsHtml = (item.steps || []).map(renderStepHtml).join('');

        const mediaHtml = isPending
          ? `
              <img class="vid pending-img" src="${escapeHtml(coverSrc)}" alt="" />
              <span class="title">${escapeHtml(item.title)}</span>
              <span class="pending-tag">教程视频准备中</span>
            `
          : `
              <video
                class="vid"
                src="${escapeHtml(videoSrc)}"
                poster="${escapeHtml(coverSrc)}"
                preload="${preloadMode}"
                playsinline
                webkit-playsinline
              ></video>
              <img
                class="cover-img"
                src="${escapeHtml(coverSrc)}"
                alt=""
                onerror="if(this.dataset.fb)return;this.dataset.fb='1';this.src='${escapeHtml(fallbackSrc)}';if(this.previousElementSibling)this.previousElementSibling.poster='${escapeHtml(fallbackSrc)}';"
              />
              <span class="title">${escapeHtml(item.title)}</span>
              <button type="button" class="center-play-btn" aria-label="播放">
                <svg class="icon-play" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M8 6.35c0-.85.92-1.36 1.62-.88l8.2 5.65c.64.44.64 1.32 0 1.76l-8.2 5.65c-.7.48-1.62-.03-1.62-.88V6.35z" fill="currentColor" />
                </svg>
                <svg class="icon-pause" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <rect x="7.4" y="5.75" width="3.4" height="12.5" rx="1.7" fill="currentColor" />
                  <rect x="13.2" y="5.75" width="3.4" height="12.5" rx="1.7" fill="currentColor" />
                </svg>
              </button>
            `;

        return `
          <div class="card-unit" style="--enter-delay:${delayMs}ms">
            <article class="card${isPending ? ' is-pending' : ''}">
              ${mediaHtml}
            </article>
            <button type="button" class="step-toggle-btn" aria-expanded="false">
              <span class="step-toggle-label">查看文字步骤</span>
              <svg class="step-arrow" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M5.5 7.5L10 12l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="step-drawer" aria-hidden="true">
              <div class="step-drawer-inner">
                <ol class="step-ol">${stepsHtml}</ol>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    mainEl.querySelectorAll('.card-unit').forEach((unit) => {
      const card = unit.querySelector('.card');
      const v = unit.querySelector('video.vid');
      const centerBtn = unit.querySelector('.center-play-btn');
      const toggleBtn = unit.querySelector('.step-toggle-btn');
      const drawer = unit.querySelector('.step-drawer');
      const labelEl = toggleBtn ? toggleBtn.querySelector('.step-toggle-label') : null;

      if (v && card && PLAYER) {
        PLAYER.attach({ container: card, video: v, button: centerBtn });
      }

      if (toggleBtn && drawer) {
        toggleBtn.addEventListener('click', () => {
          const open = !drawer.classList.contains('is-open');
          drawer.classList.toggle('is-open', open);
          drawer.setAttribute('aria-hidden', String(!open));
          toggleBtn.setAttribute('aria-expanded', String(open));
          if (labelEl) labelEl.textContent = open ? '收起文字步骤' : '查看文字步骤';
        });
      }
    });
  }

  function pauseAllVideos() {
    if (PLAYER) PLAYER.pauseAll();
  }

  function renderHelpSection() {
    renderLightCheck();
    renderTroubles();
  }

  function renderLightCheck() {
    const model = currentModel();
    const titleEl = document.getElementById('ledCardTitle');
    const listEl = document.getElementById('lightList');
    if (!model || !listEl) return;

    const leds = model.leds || [];
    const cardEl = document.querySelector('.light-check-card');
    if (cardEl) cardEl.hidden = leds.length === 0;

    if (titleEl) {
      titleEl.textContent = `${model.code}现在是什么状态？`;
    }

    listEl.innerHTML = leds
      .map((led) => {
        const text = led.action
          ? `<strong class="light-status-label">${escapeHtml(led.label)}：</strong>${escapeHtml(led.action)}`
          : `<strong class="light-status-label">${escapeHtml(led.label)}</strong>`;
        return `
          <p class="light-status-line">
            <span class="dot-swatch tone-${escapeHtml(led.tone)}" aria-hidden="true"></span>
            <span class="light-status-text">${text}</span>
          </p>
        `;
      })
      .join('');
  }

  function renderTroubles() {
    const host = document.getElementById('troubleList');
    if (!host) return;

    const model = currentModel();
    const modelId = model ? model.id : '';
    const list = getTroubles();

    if (!host.children.length || host.dataset.modelId !== modelId) {
      host.dataset.modelId = modelId;
      host.innerHTML = list.map((t, idx) => {
        const delayMs = Math.min(idx * 35, 175);
        return `
          <article class="trouble-item" data-trouble-item="${escapeHtml(t.id)}" style="--enter-delay:${delayMs}ms">
            <button type="button" class="trouble-trigger" data-trouble="${escapeHtml(t.id)}" aria-expanded="false">
              <div>
                <h3 class="trouble-title">${escapeHtml(t.title)}</h3>
                <p class="trouble-sub">${escapeHtml(t.summary)}</p>
              </div>
              <svg class="step-arrow" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style="flex-shrink:0;">
                <path d="M5.5 7.5L10 12l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="trouble-body" aria-hidden="true">
              <div class="trouble-body-inner">
                <ol class="trouble-steps">
                  ${t.steps.map(renderStepHtml).join('')}
                </ol>
              </div>
            </div>
          </article>
        `;
      }).join('');

      host.querySelectorAll('[data-trouble]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.trouble;
          state.openTroubleId = state.openTroubleId === id ? '' : id;
          syncTroubleStates();
        });
      });
    }

    syncTroubleStates();
  }

  function syncTroubleStates() {
    const host = document.getElementById('troubleList');
    if (!host) return;

    host.querySelectorAll('[data-trouble-item]').forEach((item) => {
      const open = item.dataset.troubleItem === state.openTroubleId;
      item.classList.toggle('is-open', open);
      const trigger = item.querySelector('.trouble-trigger');
      const body = item.querySelector('.trouble-body');
      if (trigger) trigger.setAttribute('aria-expanded', String(open));
      if (body) body.setAttribute('aria-hidden', String(!open));
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
