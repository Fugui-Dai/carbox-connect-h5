#!/usr/bin/env node
'use strict';

/**
 * 配置驱动生成器：
 * 1. 从 js/data.js 读取 CARBOX_MODELS / CARBOX_MODEL_CAR_ITEMS / CARBOX_MODEL_BACKUP_VIDEOS
 * 2. 为每个有实际视频的条目生成 carbox-videos-share/{chip}/{shareSlug}.html 单视频直达页
 * 3. 在项目根目录生成内部客服速查页 staff-links.html（按型号隔离，支持搜索与一键复制生产链接/话术）
 *
 * 用法：node scripts/build-share.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.resolve(__dirname, '..');
const DATA_JS_PATH = path.join(ROOT, 'js', 'data.js');
const INDEX_HTML_PATH = path.join(ROOT, 'index.html');
const SHARE_ROOT = path.join(ROOT, 'carbox-videos-share');
const STAFF_HTML_PATH = path.join(ROOT, 'staff-links.html');
const PROD_BASE_URL = 'https://www.hctsz.link/carboxconnect/';
const WORKBUDDY_BASE_URL = 'https://haolianjie-carbox.app.workbuddy.host/';
const WORKBUDDY_SHARECODE = 'CDONAPAXE6';

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function encodePath(relPath) {
  return String(relPath || '')
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

function readAssetVersion() {
  const html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  const m = html.match(/css\/style\.css\?v=([A-Za-z0-9._-]+)/);
  return m ? m[1] : '20270119';
}

function loadDataFromJs() {
  const code = fs.readFileSync(DATA_JS_PATH, 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: DATA_JS_PATH });
  const w = sandbox.window;
  return {
    models: Array.isArray(w.CARBOX_MODELS) ? w.CARBOX_MODELS : [],
    cars: Array.isArray(w.CARBOX_CARS) ? w.CARBOX_CARS : [],
    carItemsByModel: w.CARBOX_MODEL_CAR_ITEMS || {},
    backupsByModel: w.CARBOX_MODEL_BACKUP_VIDEOS || {},
    commonVideos: Array.isArray(w.CARBOX_COMMON_VIDEOS) ? w.CARBOX_COMMON_VIDEOS : [],
  };
}

function resolveMediaPaths(fileBase) {
  const videoRel = `assets/videos/${fileBase}.mp4`;
  const videoAbs = path.join(ROOT, ...videoRel.split('/'));
  const coverRel = `assets/images/covers/${fileBase}.jpg`;
  const coverAbs = path.join(ROOT, ...coverRel.split('/'));
  const hasVideo = fs.existsSync(videoAbs);
  const hasCover = fs.existsSync(coverAbs);
  return {
    videoRel,
    coverRel: hasCover ? coverRel : 'assets/images/covers/default.jpg',
    hasVideo,
    hasCover,
  };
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
    const warnHtml = step.warn ? `\n              <span class="step-warn">${escapeHtml(step.warn)}</span>` : '';
    const subHtml = opts.length
      ? `\n              <ul class="step-sublist">\n                ${opts.map(renderStepOptionHtml).join('\n                ')}\n              </ul>`
      : '';
    return `<li>${textHtml}${warnHtml}${subHtml}</li>`;
  }
  return `<li>${escapeHtml(step)}</li>`;
}

function renderShareHtml({ model, item, videoName, videoRel, coverRel, version }) {
  const steps = Array.isArray(item.steps) ? item.steps.filter(Boolean) : [];
  const stepsHtml = steps.length
    ? `
        <div class="steps-box">
          <p class="steps-heading">文字操作步骤</p>
          <ol class="steps-list">
            ${steps.map(renderStepHtml).join('\n            ')}
          </ol>
        </div>`
    : '';

  const shareVideoSrc = `../../${encodePath(videoRel)}`;
  const sharePosterSrc = `../../${encodePath(coverRel)}`;

  const titlePrefix = model.isCommon ? '通用操作视频' : model.code;
  const badgeText = model.isCommon ? '三型号共用 · 通用教程' : `${model.code} 专用`;

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>好连接 HaoLink · ${escapeHtml(titlePrefix)} · ${escapeHtml(videoName)}</title>
    <link rel="stylesheet" href="../style.css?v=${escapeHtml(version)}" />
  </head>
  <body>
    <main class="wrap">
      <div class="share-head">
        <span class="brand"><span class="brand-cn">好连接</span><span class="brand-en">HaoLink</span></span>
        <span class="model-badge">${escapeHtml(badgeText)}</span>
      </div>
      <div class="player-box">
        <video
          class="player"
          playsinline
          webkit-playsinline
          preload="auto"
          poster="${escapeHtml(sharePosterSrc)}"
          src="${escapeHtml(shareVideoSrc)}"
        ></video>
        <img
          class="cover-img"
          src="${escapeHtml(sharePosterSrc)}"
          alt=""
          onerror="if(this.dataset.fb)return;this.dataset.fb='1';this.src='../../assets/images/covers/default.jpg';if(this.previousElementSibling)this.previousElementSibling.poster='../../assets/images/covers/default.jpg';"
        />
        <span class="cover-title">${escapeHtml(item.title || videoName)}</span>
        <button type="button" class="center-play-btn" aria-label="播放">
          <svg class="icon-play" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M8 6.35c0-.85.92-1.36 1.62-.88l8.2 5.65c.64.44.64 1.32 0 1.76l-8.2 5.65c-.7.48-1.62-.03-1.62-.88V6.35z" fill="currentColor" />
          </svg>
          <svg class="icon-pause" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <rect x="7.4" y="5.75" width="3.4" height="12.5" rx="1.7" fill="currentColor" />
            <rect x="13.2" y="5.75" width="3.4" height="12.5" rx="1.7" fill="currentColor" />
          </svg>
        </button>
      </div>
      <section class="meta-card">
        <div class="title-row">
          <h1 class="title">${escapeHtml(videoName)}</h1>
          ${item.dur ? `<span class="dur-pill">${escapeHtml(item.dur)}</span>` : ''}
        </div>
        <p class="note">适用产品：${escapeHtml(model.code)} · 时长约 ${escapeHtml(item.dur || '--:--')}。</p>${stepsHtml}
      </section>
    </main>
    <script src="../../js/player.js?v=${escapeHtml(version)}"></script>
    <script>
      (function () {
        if (!window.CARBOX_PLAYER) return;
        window.CARBOX_PLAYER.attach({
          container: document.querySelector('.player-box'),
          video: document.querySelector('video.player'),
          button: document.querySelector('.center-play-btn'),
        });
      })();
    </script>
  </body>
</html>
`;
}

function renderStaffLinksHtml({ catalog, version }) {
  const catalogJson = JSON.stringify(catalog).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>好连接 HaoLink · 内部客服链接速查表</title>
    <style>
      :root {
        --bg: #f5f6f8;
        --surface: #ffffff;
        --surface-soft: #eef1f6;
        --text: #111827;
        --muted: #5b6472;
        --border: rgba(15, 23, 42, 0.09);
        --accent: #0066cc;
        --accent-soft: #eaf3fe;
        --ok: #15803d;
        --ok-soft: #dcfce7;
        --warn: #b45309;
        --warn-soft: #fef3c7;
        --shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --bg: #101216;
          --surface: #181c23;
          --surface-soft: #222732;
          --text: #f3f5f8;
          --muted: #9aa4b2;
          --border: rgba(255, 255, 255, 0.1);
          --accent: #4d9cff;
          --accent-soft: rgba(77, 156, 255, 0.16);
          --ok: #4ade80;
          --ok-soft: rgba(74, 222, 128, 0.14);
          --warn: #fbbf24;
          --warn-soft: rgba(251, 191, 36, 0.14);
          --shadow: 0 8px 24px rgba(0, 0, 0, 0.42);
        }
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif;
        background: var(--bg);
        color: var(--text);
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
      }
      .wrap {
        max-width: 1180px;
        margin: 0 auto;
        padding: 20px 16px 48px;
      }
      .notice {
        padding: 12px 16px;
        border-radius: 14px;
        background: var(--warn-soft);
        color: var(--warn);
        font-size: 13.5px;
        font-weight: 600;
        margin-bottom: 16px;
      }
      .top-head {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 16px;
      }
      h1 {
        margin: 0;
        font-size: 24px;
        font-weight: 800;
      }
      .sub {
        margin: 4px 0 0;
        font-size: 13.5px;
        color: var(--muted);
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 18px;
      }
      .filter-pills,
      .sort-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      .filter-pills {
        flex: 1 1 100%;
      }
      .toolbar-label {
        font-size: 13px;
        font-weight: 600;
        color: var(--muted);
        white-space: nowrap;
      }
      .pill-btn {
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        border-radius: 999px;
        padding: 8px 14px;
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      }
      .pill-btn.active {
        background: var(--accent);
        border-color: var(--accent);
        color: #fff;
      }
      .search-input {
        flex: 1 1 220px;
        min-width: 200px;
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-size: 14px;
        outline: none;
      }
      .search-input:focus {
        border-color: var(--accent);
      }
      .base-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        margin-bottom: 18px;
        font-size: 13px;
      }
      .base-bar label {
        color: var(--muted);
        font-weight: 600;
      }
      .base-input {
        flex: 1 1 260px;
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-soft);
        color: var(--text);
        font-size: 13px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }
      .line-switch {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        flex: 1 1 100%;
      }
      .line-hint {
        flex: 1 1 100%;
        font-size: 12.5px;
        color: var(--muted);
        line-height: 1.45;
      }
      .model-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 18px;
        padding: 18px;
        margin-bottom: 18px;
        box-shadow: var(--shadow);
      }
      .model-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-bottom: 14px;
        border-bottom: 1px solid var(--border);
      }
      .model-title {
        margin: 0;
        font-size: 19px;
        font-weight: 800;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        background: var(--accent-soft);
        color: var(--accent);
      }
      .badge.is-ok { background: var(--ok-soft); color: var(--ok); }
      .badge.is-warn { background: var(--warn-soft); color: var(--warn); }
      .row-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 14px;
      }
      .link-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px;
        border-radius: 12px;
        background: var(--surface-soft);
      }
      .link-info {
        min-width: 220px;
        flex: 1 1 320px;
      }
      .link-name {
        font-size: 14.5px;
        font-weight: 700;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .tag-kind {
        font-size: 11.5px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 6px;
        background: var(--surface);
        color: var(--muted);
        border: 1px solid var(--border);
      }
      .link-url {
        margin-top: 4px;
        font-size: 12.5px;
        color: var(--muted);
        word-break: break-all;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .btn {
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        border-radius: 10px;
        padding: 7px 12px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
      }
      .btn-primary {
        background: var(--accent);
        border-color: var(--accent);
        color: #fff;
      }
      .btn:active { transform: scale(0.97); }
      .empty-tip {
        margin: 14px 0 2px;
        font-size: 13.5px;
        color: var(--muted);
      }
      .toast {
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%);
        background: #111827;
        color: #fff;
        padding: 9px 16px;
        border-radius: 999px;
        font-size: 13.5px;
        font-weight: 600;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        z-index: 99;
      }
      .toast[hidden] { display: none; }
    </style>
  </head>
  <body>
    <main class="wrap">
      <div class="notice">内部客服专用速查页：用于查找与复制各型号独立网页及单视频直达链接，请勿直接转发本页给客户。</div>

      <div class="top-head">
        <div>
          <h1>好连接 HaoLink · 客服链接总表</h1>
          <p class="sub">三个产品型号完全隔离；可发整套型号教程页，也可单独发某个操作视频链接。资源版本 v=${escapeHtml(version)}</p>
        </div>
      </div>

      <div class="base-bar">
        <div class="line-switch" id="lineSwitch">
          <span class="toolbar-label">链接线路：</span>
          <button type="button" class="pill-btn active" data-line="prod">自有服务器</button>
          <button type="button" class="pill-btn" data-line="wb">WorkBuddy 云发布</button>
        </div>
        <label for="baseUrlInput">当前链接前缀：</label>
        <input id="baseUrlInput" class="base-input" type="text" value="${escapeHtml(PROD_BASE_URL)}" />
        <button type="button" class="btn" id="resetBaseBtn">恢复默认前缀</button>
        <span class="line-hint" id="lineHint"></span>
      </div>

      <div class="toolbar">
        <div class="filter-pills" id="modelFilters"></div>
        <div class="sort-pills" id="sortOptions"></div>
        <input id="searchInput" class="search-input" type="search" placeholder="搜索手机品牌 / 连接方式 / 文件名..." />
      </div>

      <div id="catalogRoot"></div>
    </main>

    <div class="toast" id="toast" hidden>已复制到剪贴板</div>

    <script>
      (function () {
        var CATALOG = ${catalogJson};
        var activeChip = 'all';
        var sortMode = 'grouped';
        var query = '';
        try {
          var savedSort = localStorage.getItem('haolianjie_staff_sort');
          if (savedSort === 'grouped' || savedSort === 'number') sortMode = savedSort;
        } catch (e) {}

        var LINE_CONFIG = {
          prod: {
            base: '${escapeHtml(PROD_BASE_URL)}',
            sharecode: '',
            hint: '自有服务器链接：直接复制即可，无需 sharecode。'
          },
          wb: {
            base: '${escapeHtml(WORKBUDDY_BASE_URL)}',
            sharecode: '${escapeHtml(WORKBUDDY_SHARECODE)}',
            hint: 'WorkBuddy 云发布链接：必须整条复制并保留 ?sharecode=${escapeHtml(WORKBUDDY_SHARECODE)}，删掉 sharecode 会打不开（403）。'
          }
        };
        var currentLine = 'prod';
        var savedLine = null;
        try {
          savedLine = localStorage.getItem('haolianjie_staff_line');
        } catch (e) {}
        if (savedLine === 'prod' || savedLine === 'wb') {
          currentLine = savedLine;
        } else if (window.location.hostname && window.location.hostname.indexOf('workbuddy.host') !== -1) {
          currentLine = 'wb';
        }

        var baseInput = document.getElementById('baseUrlInput');
        var resetBaseBtn = document.getElementById('resetBaseBtn');
        var lineSwitch = document.getElementById('lineSwitch');
        var lineHint = document.getElementById('lineHint');
        var filterRoot = document.getElementById('modelFilters');
        var sortRoot = document.getElementById('sortOptions');
        var searchInput = document.getElementById('searchInput');
        var catalogRoot = document.getElementById('catalogRoot');
        var toastEl = document.getElementById('toast');
        var toastTimer = null;

        baseInput.value = LINE_CONFIG[currentLine].base;
        if ((window.location.protocol === 'http:' || window.location.protocol === 'https:') && currentLine === 'prod') {
          if (window.location.hostname && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
            baseInput.value = window.location.href.replace(/[^/]*([?#].*)?$/, '');
          }
        }

        function syncLineUi() {
          lineSwitch.querySelectorAll('[data-line]').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-line') === currentLine);
          });
          lineHint.textContent = LINE_CONFIG[currentLine].hint;
        }

        function applyLine(line, keepBase) {
          currentLine = LINE_CONFIG[line] ? line : 'prod';
          try {
            localStorage.setItem('haolianjie_staff_line', currentLine);
          } catch (e) {}
          if (!keepBase) baseInput.value = LINE_CONFIG[currentLine].base;
          syncLineUi();
          renderCatalog();
        }

        function previewHref(rel) {
          return currentLine === 'wb' ? fullUrl(rel) : rel;
        }

        function showToast(msg) {
          toastEl.textContent = msg;
          toastEl.hidden = false;
          clearTimeout(toastTimer);
          toastTimer = setTimeout(function () {
            toastEl.hidden = true;
          }, 2200);
        }

        function copyText(text, msg) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(
              function () { showToast(msg); },
              function () { fallbackCopy(text, msg); }
            );
          } else {
            fallbackCopy(text, msg);
          }
        }

        function fallbackCopy(text, msg) {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand('copy');
            showToast(msg);
          } catch (e) {
            showToast('复制失败，请手动复制');
          }
          document.body.removeChild(ta);
        }

        function fullUrl(rel) {
          var base = (baseInput.value || '').trim();
          if (base && !base.endsWith('/')) base += '/';
          var url = base + rel;
          var cfg = LINE_CONFIG[currentLine] || LINE_CONFIG.prod;
          if (cfg.sharecode) {
            url += (url.indexOf('?') === -1 ? '?' : '&') + 'sharecode=' + encodeURIComponent(cfg.sharecode);
          }
          return url;
        }

        function renderFilters() {
          var tabs = [{ chip: 'all', label: '全部分类' }].concat(
            CATALOG.map(function (m) {
              return { chip: m.chip, label: m.code + '（' + m.videos.length + '个视频）' };
            })
          );
          filterRoot.innerHTML = tabs
            .map(function (t) {
              return '<button type="button" class="pill-btn' + (activeChip === t.chip ? ' active' : '') + '" data-chip="' + t.chip + '">' + t.label + '</button>';
            })
            .join('');
          filterRoot.querySelectorAll('[data-chip]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              activeChip = btn.getAttribute('data-chip');
              renderFilters();
              renderCatalog();
            });
          });
        }

        function renderSortOptions() {
          var options = [
            { mode: 'grouped', label: '先正式后备选' },
            { mode: 'number', label: '按编号排序' }
          ];
          sortRoot.innerHTML =
            '<span class="toolbar-label">排序：</span>' +
            options
              .map(function (opt) {
                return '<button type="button" class="pill-btn' + (sortMode === opt.mode ? ' active' : '') + '" data-sort="' + opt.mode + '">' + opt.label + '</button>';
              })
              .join('');
          sortRoot.querySelectorAll('[data-sort]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              sortMode = btn.getAttribute('data-sort');
              try {
                localStorage.setItem('haolianjie_staff_sort', sortMode);
              } catch (e) {}
              renderSortOptions();
              renderCatalog();
            });
          });
        }

        function parseVideoOrder(name) {
          var m = String(name || '').match(/^(\\d+)/);
          return m ? parseInt(m[1], 10) : Infinity;
        }

        function esc(s) {
          return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
        }

        function renderCatalog() {
          var kw = query.trim().toLowerCase();
          var visibleModels = CATALOG.filter(function (m) {
            return activeChip === 'all' || m.chip === activeChip;
          });

          catalogRoot.innerHTML = visibleModels
            .map(function (m) {
              var pageUrl = fullUrl(m.pageFile);
              var filteredVideos = m.videos.filter(function (v) {
                if (!kw) return true;
                return (
                  v.videoName.toLowerCase().includes(kw) ||
                  v.title.toLowerCase().includes(kw) ||
                  v.shareRel.toLowerCase().includes(kw) ||
                  m.code.toLowerCase().includes(kw)
                );
              });
              if (sortMode === 'number') {
                filteredVideos = filteredVideos.slice().sort(function (a, b) {
                  var na = parseVideoOrder(a.videoName);
                  var nb = parseVideoOrder(b.videoName);
                  if (na !== nb) return na - nb;
                  if (a.kind !== b.kind) return a.kind === 'formal' ? -1 : 1;
                  return a.videoName.localeCompare(b.videoName, 'zh-CN', { numeric: true });
                });
              }

              var statusBadge = m.isCommon
                ? '<span class="badge is-ok">共 ' + m.videos.length + ' 个三型号共用视频</span>'
                : m.videos.length
                  ? '<span class="badge is-ok">已上线 ' + m.videos.length + ' 个单视频链接</span>'
                  : '<span class="badge is-warn">暂未上传视频（仅文字步骤占位）</span>';

              var rowsHtml = '';
              if (!m.isCommon && (!kw || m.code.toLowerCase().includes(kw) || m.pageFile.toLowerCase().includes(kw) || '完整教程'.includes(kw))) {
                rowsHtml +=
                  '<div class="link-row">' +
                    '<div class="link-info">' +
                      '<div class="link-name">' + esc(m.code) + ' 完整教程页 <span class="tag-kind">整页入口</span></div>' +
                      '<div class="link-url">' + esc(pageUrl) + '</div>' +
                    '</div>' +
                    '<div class="actions">' +
                      '<button type="button" class="btn btn-primary" data-copy="' + esc(pageUrl) + '">复制链接</button>' +
                      '<button type="button" class="btn" data-copy="' + esc('您好，这是【' + m.code + '】车机盒子完整连接教程页（含视频和排查方法）：' + pageUrl) + '">复制话术</button>' +
                      '<a class="btn" href="' + esc(previewHref(m.pageFile)) + '" target="_blank" rel="noopener">预览</a>' +
                    '</div>' +
                  '</div>';
              }

              rowsHtml += filteredVideos
                .map(function (v) {
                  var url = fullUrl(v.shareRel);
                  var kindLabel = m.isCommon ? '三型号共用视频' : (v.kind === 'formal' ? '正式教程页视频' : '备选单发视频');
                  var speech = m.isCommon
                    ? '您好，请按这个【' + v.title + '】操作视频步骤操作：' + url
                    : '您好，请按这个【' + m.code + ' · ' + v.title + '】操作视频步骤连接：' + url;
                  return (
                    '<div class="link-row">' +
                      '<div class="link-info">' +
                        '<div class="link-name">' + esc(v.videoName) + ' <span class="tag-kind">' + kindLabel + '</span> <span class="tag-kind">' + esc(v.dur || '--:--') + '</span></div>' +
                        '<div class="link-url">' + esc(url) + '</div>' +
                      '</div>' +
                      '<div class="actions">' +
                        '<button type="button" class="btn btn-primary" data-copy="' + esc(url) + '">复制链接</button>' +
                        '<button type="button" class="btn" data-copy="' + esc(speech) + '">复制话术</button>' +
                        '<a class="btn" href="' + esc(previewHref(v.shareRel)) + '" target="_blank" rel="noopener">预览</a>' +
                      '</div>' +
                    '</div>'
                  );
                })
                .join('');

              if (!m.videos.length && !kw) {
                rowsHtml += '<p class="empty-tip">该型号视频尚未录入：后续将视频放到 assets/videos/' + esc(m.chip) + '/ 并在 js/data.js 填入条目后，运行 node scripts/build-share.mjs 即可自动生成全部单视频链接。</p>';
              } else if (!rowsHtml) {
                rowsHtml += '<p class="empty-tip">该型号下无匹配搜索条件的视频。</p>';
              }

              return (
                '<section class="model-card">' +
                  '<div class="model-head">' +
                    '<h2 class="model-title">' + esc(m.code) + '</h2>' +
                    statusBadge +
                  '</div>' +
                  '<div class="row-list">' + rowsHtml + '</div>' +
                '</section>'
              );
            })
            .join('');

          catalogRoot.querySelectorAll('[data-copy]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              copyText(btn.getAttribute('data-copy'), '已复制到剪贴板');
            });
          });
        }

        baseInput.addEventListener('input', renderCatalog);
        lineSwitch.querySelectorAll('[data-line]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var line = btn.getAttribute('data-line');
            if (line === currentLine) return;
            applyLine(line, false);
            showToast(line === 'wb' ? '已切换 WorkBuddy 云发布线路（自动携带 sharecode）' : '已切换自有服务器线路');
          });
        });
        resetBaseBtn.addEventListener('click', function () {
          baseInput.value = LINE_CONFIG[currentLine].base;
          renderCatalog();
          showToast('已恢复当前线路默认前缀');
        });
        searchInput.addEventListener('input', function () {
          query = searchInput.value || '';
          renderCatalog();
        });

        syncLineUi();
        renderFilters();
        renderSortOptions();
        renderCatalog();
      })();
    </script>
  </body>
</html>
`;
}

function generateShareGroup({ groupModel, items, version }) {
  const chip = groupModel.chip;
  const chipDir = path.join(SHARE_ROOT, chip);
  fs.mkdirSync(chipDir, { recursive: true });

  const seenSlugs = new Set();
  const groupVideos = [];
  let generatedCount = 0;
  let missingVideos = 0;

  for (const item of items) {
    if (item.pending || !item.fileBase) continue;
    if (!item.shareSlug) {
      throw new Error(`Missing shareSlug for ${groupModel.code} item "${item.title}" (${item.fileBase})`);
    }
    if (seenSlugs.has(item.shareSlug)) {
      throw new Error(`Duplicate shareSlug "${item.shareSlug}" in group ${groupModel.code}`);
    }
    seenSlugs.add(item.shareSlug);

    const media = resolveMediaPaths(item.fileBase);
    if (!media.hasVideo) {
      missingVideos += 1;
      console.warn(`[WARN] Video missing for ${groupModel.code}: ${media.videoRel}`);
    }
    if (!media.hasCover) {
      console.warn(`[WARN] Poster missing, using default.jpg: ${item.fileBase}`);
    }

    const videoName = path.posix.basename(item.fileBase);
    const html = renderShareHtml({
      model: groupModel,
      item,
      videoName,
      videoRel: media.videoRel,
      coverRel: media.coverRel,
      version,
    });

    const outFile = path.join(chipDir, `${item.shareSlug}.html`);
    fs.writeFileSync(outFile, html, 'utf8');
    generatedCount += 1;

    groupVideos.push({
      title: item.title,
      videoName,
      dur: item.dur || '',
      kind: item.kind,
      shareSlug: item.shareSlug,
      shareRel: `carbox-videos-share/${chip}/${item.shareSlug}.html`,
    });
  }

  for (const entry of fs.readdirSync(chipDir)) {
    if (entry.endsWith('.html')) {
      const slug = entry.slice(0, -5);
      if (!seenSlugs.has(slug)) {
        fs.unlinkSync(path.join(chipDir, entry));
        console.log(`[CLEAN] Removed stale share page: carbox-videos-share/${chip}/${entry}`);
      }
    }
  }

  return { groupVideos, generatedCount, missingVideos };
}

function main() {
  const version = readAssetVersion();
  const { models, carItemsByModel, backupsByModel, commonVideos } = loadDataFromJs();
  const catalog = [];
  let generatedCount = 0;
  let missingVideos = 0;

  for (const model of models) {
    const chip = model.chip;
    if (!chip) {
      throw new Error(`Model ${model.id} is missing "chip" field in js/data.js`);
    }

    const modelCarMap = carItemsByModel[model.id] || {};
    const formalList = Object.values(modelCarMap).flat();
    const backupList = Array.isArray(backupsByModel[model.id]) ? backupsByModel[model.id] : [];

    const combined = [
      ...formalList.map((item) => ({ ...item, kind: 'formal' })),
      ...backupList.map((item) => ({ ...item, kind: 'backup' })),
    ];

    const res = generateShareGroup({ groupModel: model, items: combined, version });
    generatedCount += res.generatedCount;
    missingVideos += res.missingVideos;

    catalog.push({
      id: model.id,
      chip,
      code: model.code,
      isCommon: false,
      pageFile: model.pageFile || 'index.html',
      videos: res.groupVideos,
    });
  }

  if (commonVideos.length > 0) {
    const commonModel = {
      id: 'common',
      chip: 'common',
      code: '通用操作视频（3528 / 4450 / 6125 共用）',
      isCommon: true,
      pageFile: '',
    };
    const commonItems = commonVideos.map((item) => ({ ...item, kind: 'common' }));
    const res = generateShareGroup({ groupModel: commonModel, items: commonItems, version });
    generatedCount += res.generatedCount;
    missingVideos += res.missingVideos;

    catalog.push({
      id: commonModel.id,
      chip: commonModel.chip,
      code: '通用操作视频',
      isCommon: true,
      pageFile: '',
      videos: res.groupVideos,
    });
  }

  const staffHtml = renderStaffLinksHtml({ catalog, version });
  fs.writeFileSync(STAFF_HTML_PATH, staffHtml, 'utf8');

  console.log(`Generated ${generatedCount} share pages and staff-links.html (version=${version}).`);
  if (missingVideos > 0) {
    process.exitCode = 1;
  }
}

main();
