// 统一播放器控制：覆盖封面、苹果风居中播放/暂停按钮、全屏与跨端（iOS / 安卓微信 / 国产浏览器 / 桌面端）兼容
window.CARBOX_PLAYER = (function () {
  const controllers = new WeakMap();
  const registered = new Set();
  let activeVideo = null;
  let globalInitialized = false;

  function isAndroidWeChat() {
    const ua = navigator.userAgent || '';
    return /Android/i.test(ua) && /MicroMessenger/i.test(ua);
  }

  function getFullscreenElement() {
    const d = document;
    return (
      d.fullscreenElement ||
      d.webkitFullscreenElement ||
      d.mozFullScreenElement ||
      d.msFullscreenElement ||
      null
    );
  }

  function exitFullscreenIfActive() {
    const d = document;
    if (!getFullscreenElement()) return;
    try {
      const exitFs =
        d.exitFullscreen ||
        d.webkitExitFullscreen ||
        d.mozCancelFullScreen ||
        d.msExitFullscreen;
      if (typeof exitFs === 'function') {
        const ret = exitFs.call(d);
        if (ret && typeof ret.catch === 'function') ret.catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  function restorePlaysInline(v) {
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
  }

  function clearPendingMeta(ctrl) {
    if (ctrl && ctrl.onMeta) {
      ctrl.video.removeEventListener('loadedmetadata', ctrl.onMeta);
      ctrl.onMeta = null;
    }
  }

  function clearPendingFs(ctrl) {
    if (!ctrl) return;
    if (ctrl.onReadyFs) {
      ctrl.video.removeEventListener('canplay', ctrl.onReadyFs);
      ctrl.video.removeEventListener('playing', ctrl.onReadyFs);
      ctrl.onReadyFs = null;
    }
    if (ctrl.fsWaitTimer) {
      clearTimeout(ctrl.fsWaitTimer);
      ctrl.fsWaitTimer = 0;
    }
  }

  function clearResetTimer(ctrl) {
    if (ctrl && ctrl.resetTimer) {
      clearTimeout(ctrl.resetTimer);
      ctrl.resetTimer = 0;
    }
  }

  function clearHudTimers(ctrl) {
    if (!ctrl) return;
    clearTimeout(ctrl.hudTimer);
    clearTimeout(ctrl.touchTimer);
    ctrl.hudTimer = 0;
    ctrl.touchTimer = 0;
  }

  function syncUi(ctrl) {
    const { container, video, button } = ctrl;
    const playing = !video.paused && !video.ended;
    if (container) container.classList.toggle('is-playing-now', playing);
    if (button) button.setAttribute('aria-label', playing ? '暂停' : '播放');
    if (!playing) {
      clearHudTimers(ctrl);
      if (container) container.classList.remove('is-hud-visible');
    }
  }

  function showHud(ctrl, ms) {
    const { container, video } = ctrl;
    if (!container) return;
    clearTimeout(ctrl.hudTimer);
    container.classList.add('is-hud-visible');
    if (ms > 0) {
      ctrl.hudTimer = setTimeout(() => {
        if (!video.paused && !video.ended) {
          container.classList.remove('is-hud-visible');
        }
      }, ms);
    }
  }

  function isVideoActive(ctrl) {
    if (!ctrl) return false;
    const { container, video } = ctrl;
    return Boolean(
      ctrl.hasActivated ||
      !video.paused ||
      video.controls ||
      video.currentTime > 0 ||
      (container &&
        (container.classList.contains('is-playing') ||
          container.classList.contains('is-playing-now')))
    );
  }

  function resetToCover(ctrl) {
    if (!ctrl) return;
    const { container, video } = ctrl;
    const wasActive = isVideoActive(ctrl);
    clearPendingMeta(ctrl);
    clearPendingFs(ctrl);
    clearHudTimers(ctrl);
    if (!wasActive) return;

    ctrl.hasActivated = false;
    clearResetTimer(ctrl);

    try {
      if (!video.paused) video.pause();
      video.controls = false;
      restorePlaysInline(video);
    } catch {
      // ignore
    }

    if (container) {
      container.classList.remove('is-playing', 'is-playing-now', 'is-hud-visible');
    }
    syncUi(ctrl);

    // 延迟释放解码层，避免在原生全屏退出动画未结束时同步 load() 导致 WebView 画面冻结
    ctrl.resetTimer = setTimeout(() => {
      ctrl.resetTimer = 0;
      if (getFullscreenElement()) return;
      if (!video.paused && !video.ended) return;
      if (container && container.classList.contains('is-playing')) return;
      try {
        video.load();
      } catch {
        // ignore
      }
    }, 160);
  }

  function tryIosEnterFullscreen(ctrl) {
    const { video } = ctrl;
    if (typeof video.webkitEnterFullscreen !== 'function') return;
    clearPendingMeta(ctrl);
    try {
      if (video.readyState >= 1 || video.webkitSupportsFullscreen) {
        video.webkitEnterFullscreen();
        return;
      }
    } catch {
      // fall through to loadedmetadata
    }
    ctrl.onMeta = () => {
      clearPendingMeta(ctrl);
      if (video.paused || video.ended) return;
      try {
        video.webkitEnterFullscreen();
      } catch {
        // ignore
      }
    };
    video.addEventListener('loadedmetadata', ctrl.onMeta, { once: true });
  }

  function enterVideoFullscreen(ctrl) {
    const { video } = ctrl;
    const reqFs =
      video.requestFullscreen ||
      video.webkitRequestFullscreen ||
      video.mozRequestFullScreen ||
      video.msRequestFullscreen;

    if (typeof reqFs === 'function') {
      try {
        const ret = reqFs.call(video);
        if (ret && typeof ret.catch === 'function') {
          ret.catch(() => {
            if (typeof video.webkitEnterFullscreen === 'function') {
              tryIosEnterFullscreen(ctrl);
            } else {
              video.controls = true;
            }
          });
        }
        return;
      } catch {
        // fall through
      }
    }

    if (typeof video.webkitEnterFullscreen === 'function') {
      tryIosEnterFullscreen(ctrl);
    } else {
      video.controls = true;
    }
  }

  function scheduleWeChatFullscreen(ctrl) {
    const { video } = ctrl;
    clearPendingFs(ctrl);
    const trigger = () => {
      clearPendingFs(ctrl);
      if (!ctrl.hasActivated || video.paused || video.ended || getFullscreenElement()) return;
      enterVideoFullscreen(ctrl);
    };
    ctrl.onReadyFs = trigger;
    video.addEventListener('canplay', ctrl.onReadyFs, { once: true });
    video.addEventListener('playing', ctrl.onReadyFs, { once: true });
    ctrl.fsWaitTimer = setTimeout(trigger, 1800);
  }

  function startPlayback(ctrl) {
    const { video } = ctrl;
    ctrl.hasActivated = true;
    clearResetTimer(ctrl);
    clearPendingMeta(ctrl);
    clearPendingFs(ctrl);

    const reqFs =
      video.requestFullscreen ||
      video.webkitRequestFullscreen ||
      video.mozRequestFullScreen ||
      video.msRequestFullscreen;
    const isIosNativeFsOnly = !reqFs && typeof video.webkitEnterFullscreen === 'function';

    if (isIosNativeFsOnly) {
      video.removeAttribute('playsinline');
      video.removeAttribute('webkit-playsinline');
    }

    // 安卓微信 XWeb 在 DOM 全屏下带 controls 会吞掉点击呼出控制栏；省略 controls 由 XWeb 原生播放器接管
    const wxAndroid = isAndroidWeChat();
    video.controls = !wxAndroid && !isIosNativeFsOnly;

    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }

    // 安卓微信 XWeb 在 readyState < 3（未就绪）时立刻进全屏会降级为无控件的裸 DOM 全屏；
    // 等待 canplay/playing 就绪后再进全屏（通常仅 100-300ms，仍在用户手势有效期内）
    if (wxAndroid && video.readyState < 3) {
      scheduleWeChatFullscreen(ctrl);
    } else {
      enterVideoFullscreen(ctrl);
    }
  }

  function pauseAll(exceptVideo) {
    registered.forEach((ctrl) => {
      if (!document.contains(ctrl.video)) {
        clearPendingMeta(ctrl);
        clearPendingFs(ctrl);
        clearResetTimer(ctrl);
        clearHudTimers(ctrl);
        registered.delete(ctrl);
        return;
      }
      if (ctrl.video === exceptVideo) return;
      resetToCover(ctrl);
    });
  }

  function initGlobalListeners() {
    if (globalInitialized) return;
    globalInitialized = true;

    const onFsChange = () => {
      if (!getFullscreenElement()) {
        pauseAll();
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    document.addEventListener('mozfullscreenchange', onFsChange);

    let spaceHandled = false;
    document.addEventListener('keydown', (e) => {
      if (e.code !== 'Space' && e.key !== ' ') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target;
      if (target && target.closest('input, textarea, select, [contenteditable]')) return;

      const fsEl = getFullscreenElement();
      const fsVideo =
        fsEl && fsEl.tagName === 'VIDEO'
          ? fsEl
          : fsEl && typeof fsEl.querySelector === 'function'
            ? fsEl.querySelector('video')
            : null;

      let v = fsVideo;
      if (!v && activeVideo && document.contains(activeVideo)) {
        const ctrl = controllers.get(activeVideo);
        if (!ctrl || (ctrl.container && ctrl.container.offsetParent !== null)) {
          v = activeVideo;
        }
      }
      if (!v) return;

      const ctrl = controllers.get(v);
      const isCenterBtn = Boolean(ctrl && ctrl.button && (target === ctrl.button || ctrl.button.contains(target)));
      if (!fsVideo && !isCenterBtn && target && target.closest('button, a, [role="tab"]')) {
        return;
      }
      if (target === v && v.controls) return;

      e.preventDefault();
      if (e.repeat) return;
      spaceHandled = true;

      if (v.paused || v.ended) {
        if (ctrl) startPlayback(ctrl);
        else v.play().catch(() => {});
      } else {
        v.pause();
      }
    });

    document.addEventListener('keyup', (e) => {
      if ((e.code === 'Space' || e.key === ' ') && spaceHandled) {
        e.preventDefault();
        spaceHandled = false;
      }
    });
  }

  function attach(opts) {
    if (!opts || !opts.video || !opts.container) return null;
    initGlobalListeners();

    const ctrl = {
      container: opts.container,
      video: opts.video,
      button: opts.button || null,
      hasActivated: false,
      hudTimer: 0,
      touchTimer: 0,
      resetTimer: 0,
      onMeta: null,
      onReadyFs: null,
      fsWaitTimer: 0,
    };

    controllers.set(ctrl.video, ctrl);
    registered.add(ctrl);

    const { container, video, button } = ctrl;

    if (video.preload === 'auto' && video.networkState === 0) {
      try {
        video.load();
      } catch {
        // ignore
      }
    }

    video.addEventListener('play', () => {
      activeVideo = video;
      ctrl.hasActivated = true;
      clearResetTimer(ctrl);
      pauseAll(video);
      container.classList.add('is-playing');
      syncUi(ctrl);
      clearTimeout(ctrl.hudTimer);
      container.classList.remove('is-hud-visible');
      if (button && document.activeElement === button) {
        button.blur();
      }
    });
    video.addEventListener('playing', () => syncUi(ctrl));
    video.addEventListener('pause', () => syncUi(ctrl));
    video.addEventListener('ended', () => syncUi(ctrl));

    const onNativeExit = () => {
      exitFullscreenIfActive();
      if (!getFullscreenElement()) {
        resetToCover(ctrl);
      }
    };
    video.addEventListener('webkitendfullscreen', onNativeExit);
    video.addEventListener('x5videoexitfullscreen', onNativeExit);

    container.addEventListener('click', (e) => {
      if (video.controls || (!video.paused && !video.ended)) return;
      if (button && (e.target === button || button.contains(e.target))) return;
      startPlayback(ctrl);
    });

    if (button) {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video.paused || video.ended) {
          startPlayback(ctrl);
        } else {
          video.pause();
        }
      });
    }

    container.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || video.paused || video.ended) return;
      showHud(ctrl, 1800);
    });

    container.addEventListener('mouseleave', () => {
      if (!video.paused && !video.ended) {
        clearTimeout(ctrl.hudTimer);
        container.classList.remove('is-hud-visible');
      }
    });

    container.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType !== 'touch' || video.paused || video.ended) return;
        if (button && (e.target === button || button.contains(e.target))) return;
        if (!container.classList.contains('is-hud-visible')) {
          clearTimeout(ctrl.touchTimer);
          ctrl.touchTimer = setTimeout(() => {
            if (!video.paused && !video.ended) showHud(ctrl, 2200);
          }, 80);
        }
      },
      { passive: true }
    );

    return ctrl;
  }

  return {
    attach,
    pauseAll,
  };
})();
