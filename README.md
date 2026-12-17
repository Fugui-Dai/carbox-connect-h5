# 好连接 HaoLink（`carbox-connect-h5`）

纯静态 H5 车机盒子连接教程与单视频直达分享站，直接部署于自有静态服务器（无需后端与打包构建，也支持本地 `file://` 双击打开）。

---

## 一、产品总览与独立入口

> 三个型号内容（卡片视频、灯态、「常见问题与排查」）在 `js/data.js` 中完全独立维护，不共用或互混。

| 产品型号 | 芯片 | 独立教程入口（直接发客户） | 说明 |
| --- | --- | --- | --- |
| **H02L（3528）** | `rk3528a` | https://www.hctsz.link/carboxconnect/h02l.html | 已上线 8 正式 + 5 备选视频 |
| **H16A（4450）** | `sm4450` | https://www.hctsz.link/carboxconnect/h16a.html | 教程视频准备中（7 张文字占位卡 + 排查指南） |
| **H13A（6125）** | `sc138` | https://www.hctsz.link/carboxconnect/h13a.html | 教程视频准备中（7 张文字占位卡 + 排查指南） |

- <span style="color:#d93025;"><strong>三型号切换入口（内部核对）：</strong></span> https://www.hctsz.link/carboxconnect/index.html
- <span style="color:#d93025;"><strong>客服速查表（仅内部用，勿发客户）：</strong></span> https://www.hctsz.link/carboxconnect/staff-links.html （支持按型号筛选、分组/按编号排序、一键复制链接与话术，页面顶部可切换「自有服务器 / WorkBuddy 云发布」线路，本地也可直接双击打开）

---

## 二、单视频直达链接（客服单发）

### 1. H02L（3528）— 共 13 个

| 分组 | 原始视频文件 | 线上直达链接 |
| --- | --- | --- |
| 正式 | 1-盒子连接宝马车机.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/bmw-connect.html |
| 正式 | 2-苹果手机连接CarPlay.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/iphone-carplay.html |
| 正式 | 3-华为手机配对码连接.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/huawei-paircode.html |
| 正式 | 4-华为手机二维码连接.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/huawei-qr.html |
| 正式 | 5-荣耀手机二维码连接.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/honor-qr.html |
| 正式 | 10-小米手机CarLife热点连接1080P.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/xiaomi-hotspot-1080p.html |
| 正式 | 11-vivo手机CarLife热点连接.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/vivo-hotspot.html |
| 正式 | 12-OPPO手机CarLife热点连接.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/oppo-hotspot.html |
| 备选 | 6-谷歌手机连接AndroidAuto.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/google.html |
| 备选 | 7-小米手机CarLifeWLAN直连.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/xiaomi-wlan.html |
| 备选 | 8-OPPO手机CarLifeWLAN直连.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/oppo-wlan.html |
| 备选 | 9-vivo手机CarLifeWLAN直连.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/vivo-wlan.html |
| 备选 | 10小米手机CarLife热点连接720P.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/3528/xiaomi-hotspot.html |

### 2. 三型号共用视频（`common/`）

| 原始视频文件 | 线上直达链接 |
| --- | --- |
| 宝马ID8删除设备.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/common/bmw-id8-remove.html |
| 盒子不能进入程序抓取log.mp4 | https://www.hctsz.link/carboxconnect/carbox-videos-share/common/cant-enter-grab-log.html |

### 3. H16A（4450）/ H13A（6125）预留

- 已预留目录 `carbox-videos-share/4450/` 与 `carbox-videos-share/6125/`；后续补齐视频后，链接格式为 https://www.hctsz.link/carboxconnect/carbox-videos-share/{4450|6125}/<slug>.html 。

---

## 三、WorkBuddy 云发布直达链接（2026-12-16 上线）

本章节专门记录 WorkBuddy 云发布的一套链接，与上面自有服务器 hctsz.link 的链接互相独立、互不影响（README 第一节与第二节的 hctsz.link 链接是自有服务器那套，保持原样）。该发布方式覆盖了项目 AGENTS.md 的「no WorkBuddy hosting」约定，经用户确认后执行。

分享链接（三型号切换主入口）：https://haolianjie-carbox.app.workbuddy.host/?sharecode=CDONAPAXE6

管理入口：前往「设置—数据管理—应用」中管理。

注意：所有链接末尾的 ?sharecode=CDONAPAXE6 均不可删除，否则返回 403 打不开；发给客户时请整条复制。从带 sharecode 的链接进入后，浏览器持有鉴权 cookie，页面内的视频与封面可正常加载播放。

- <span style="color:#d93025;"><strong>客服速查表（仅内部用，勿发客户）：</strong></span> https://haolianjie-carbox.app.workbuddy.host/staff-links.html?sharecode=CDONAPAXE6 （页面顶部可切换「自有服务器 / WorkBuddy 云发布」线路；WorkBuddy 线路会自动为每个链接追加 sharecode）

### 1. 独立入口页（4）

| 页面 | 链接 |
| --- | --- |
| index（切换页） | https://haolianjie-carbox.app.workbuddy.host/index.html?sharecode=CDONAPAXE6 |
| H02L（3528）教程 | https://haolianjie-carbox.app.workbuddy.host/h02l.html?sharecode=CDONAPAXE6 |
| H16A（4450）教程 | https://haolianjie-carbox.app.workbuddy.host/h16a.html?sharecode=CDONAPAXE6 |
| H13A（6125）教程 | https://haolianjie-carbox.app.workbuddy.host/h13a.html?sharecode=CDONAPAXE6 |

### 2. 单视频直达链接（15）

H02L（3528）— 正式（8）

| 视频 | 链接 |
| --- | --- |
| 盒子连接宝马车机 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/bmw-connect.html?sharecode=CDONAPAXE6 |
| 苹果手机 CarPlay | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/iphone-carplay.html?sharecode=CDONAPAXE6 |
| 华为手机配对码 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/huawei-paircode.html?sharecode=CDONAPAXE6 |
| 华为手机二维码 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/huawei-qr.html?sharecode=CDONAPAXE6 |
| 荣耀手机二维码 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/honor-qr.html?sharecode=CDONAPAXE6 |
| 小米手机 CarLife 热点 1080P | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/xiaomi-hotspot-1080p.html?sharecode=CDONAPAXE6 |
| vivo 手机 CarLife 热点 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/vivo-hotspot.html?sharecode=CDONAPAXE6 |
| OPPO 手机 CarLife 热点 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/oppo-hotspot.html?sharecode=CDONAPAXE6 |

H02L（3528）— 备选（5）

| 视频 | 链接 |
| --- | --- |
| 谷歌手机 AndroidAuto | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/google.html?sharecode=CDONAPAXE6 |
| 小米手机 CarLife WLAN 直连 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/xiaomi-wlan.html?sharecode=CDONAPAXE6 |
| OPPO 手机 CarLife WLAN 直连 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/oppo-wlan.html?sharecode=CDONAPAXE6 |
| vivo 手机 CarLife WLAN 直连 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/vivo-wlan.html?sharecode=CDONAPAXE6 |
| 小米手机 CarLife 热点 720P | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/3528/xiaomi-hotspot.html?sharecode=CDONAPAXE6 |

三型号共用（2）

| 视频 | 链接 |
| --- | --- |
| 宝马 ID8 删除设备 | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/common/bmw-id8-remove.html?sharecode=CDONAPAXE6 |
| 盒子不能进入程序抓取 log | https://haolianjie-carbox.app.workbuddy.host/carbox-videos-share/common/cant-enter-grab-log.html?sharecode=CDONAPAXE6 |

### 3. 验证与维护说明

- 上线时已实测：4 个入口页 + 13 个 3528 视频页 + 2 个 common 视频页共 19 个页面全部返回 200，视频文件返回 video/mp4 可播放、可拖动进度条。
- H16A（4450）/ H13A（6125）暂无正式视频，仅有文字占位卡，故无单视频直达链接；补齐视频并重新发布后再补充本节链接。
- 这套链接是新域名，与第一节、第二节的 hctsz.link 链接互不替换；后续改动站内内容后需重新发布才会同步到线上。

---

## 四、目录结构

```text
carbox-connect-h5/
├── index.html / h02l.html / h16a.html / h13a.html   # 教程入口页
├── staff-links.html                                 # 内部客服链接速查页（自动生成）
├── carbox-videos-share/                             # 单视频分享页（style.css + 3528/4450/6125/common）
├── css/style.css                                    # 主站样式
├── js/{data,media,player,app}.js                    # 数据、路径拼接、播放器与页面交互
├── assets/images/{models,covers}/                   # 型号图与视频封面图（含 default.jpg）
├── assets/videos/{3528,4450,6125,common}/           # 线上 H.264 + faststart 压缩视频库（原片见 ../carbox-videos-backup/）
├── scripts/build-share.mjs                          # 生成全部单视频页与 staff-links.html
├── manual/                                          # 三款产品官方中文说明书 PDF 存档
└── .agents/skills/                                  # 本地开发工作流规范
```

---

## 五、视频压缩规范与日常维护

### 1. 视频压缩标准格式（上传前必看）

因自有服务器持续出口带宽约 `5.6 Mbps`，未压缩原片（`HEVC`、`~8.2 Mbps`、`moov` 索引在文件尾，全套 `601.51 MB`）在线播放易卡顿且部分安卓/微信环境兼容较差。项目内 `assets/videos/` 统一存放从原片压制后的高清晰流畅版本（当前 15 个视频合计 `126.29 MB`），**所有原版视频均按原目录结构单独备份在项目同级目录** `E:\carbox-connect\carbox-videos-backup\`（切勿删除或覆盖原备份，二次调优也一律从原备份重压）。

- **目标规格**：
  - **封装格式**：`MP4`（必须启用 `faststart`，将 `moov` 索引移至文件头部以支持秒播和进度条快拖）
  - **视频编码**：`H.264 / AVC`（`-c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p`）
  - **分辨率与帧率**：**保留原分辨率与原帧率**（如 `1906×1080` / `1280×720` / `1270×720`，`30 fps`，不降帧）
  - **码率参数**：`-preset medium -crf 25 -maxrate 1600k -bufsize 3200k`（兼顾文字清晰度与流畅加载）
  - **音频编码**：`AAC`（`-c:a aac -b:a 96k`）
- **转换命令**：
  ```powershell
  ffmpeg -y -v warning -i "<原片路径>.mp4" -c:v libx264 -preset medium -crf 25 -maxrate 1600k -bufsize 3200k -pix_fmt yuv420p -profile:v high -level 4.1 -c:a aac -b:a 96k -movflags +faststart "<输出路径>.mp4"
  ```
- **免重压例外**：若收到的视频本身已是 `H.264`、含 `faststart`（`ftyp,moov`）且码率/体积已很小（例如 common/盒子不能进入程序抓取log.mp4 为 `0.65 MB`、`442 kbps`、`24 fps`），直接保留原文件即可，避免二次压缩降质或体积变大。
- **网页加载配合**：卡片页列表首个视频设为 `preload="auto"` 默认预加载，其余 `<video>` 设为 `preload="metadata"`（仅轻读 `+faststart` 文件头，避免并发拉流同时确保微信首播就绪）；单视频直达分享页设 `preload="auto"`。

### 2. 日常新增与重新生成

1. **备份与压缩视频**：先将原 MP4 按相同子目录结构存入同级备份目录 `..\carbox-videos-backup\{chip|common}\...`，再按上方命令压制后放入 `assets/videos\{chip|common}\...`（保留原始中文文件名）。
2. **提取封面图**：用 FFmpeg 提取亮帧封面（常规取 `1.0s`，带黑屏片头则取首帧内容画面，如 `3.0s`）到 `assets/images/covers/` 同名 `.jpg`：
   ```bash
   ffmpeg -y -ss 1.0 -i "video.mp4" -frames:v 1 -vf "scale=1280:-2" -q:v 3 "同名.jpg"
   ```
3. **更新配置**：在 `js/data.js` 对应型号或 `CARBOX_COMMON_VIDEOS` 补齐 `fileBase`、`shareSlug`、`dur` 和图文 `steps`（`4450`/`6125` 正式卡片接入后移除 `pending: true`）。
4. **刷新版本与生成页面**：当前静态资源缓存版本号为 `?v=20270221`。修改 CSS/JS 后需同步更新 4 个入口 HTML 中的 `?v=`，再执行：
   ```bash
   node --check js/data.js
   node --check js/player.js
   node --check js/app.js
   node scripts/build-share.mjs
   ```

---

## 六、自有服务器部署要点

1. 将网站文件上传至服务器站点 `carboxconnect/` 目录（上传时**务必跳过 `.git/`**，另外 `manual/`、`scripts/`、`.agents/`、`.gitignore`、`AGENTS.md`、`README.md` 仅作本地开发和存档，可一并跳过）。每次修改 `js/` 或 `css/` 后，除根目录入口页外，请同步覆盖 `carbox-videos-share/` 子目录，确保单视频分享页同步切到新版本。
2. 服务器路径需使用 **UTF-8**（保留中文目录与文件名），返回 `Content-Type: video/mp4` 并开启 `Range` 分片请求；建议 Nginx 对 `.html` 文件配置 `Cache-Control: no-cache, must-revalidate`（避免客户手机微信缓存旧 HTML 导致带新 `?v=` 的静态资源延迟生效）。
3. 上传后直接验证 https://www.hctsz.link/carboxconnect/h02l.html 、https://www.hctsz.link/carboxconnect/h16a.html 、https://www.hctsz.link/carboxconnect/h13a.html 及单视频分享页。
