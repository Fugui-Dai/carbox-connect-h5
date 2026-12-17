---
name: carbox-video-onboarding
description: >-
  Use when adding, replacing, or auditing tutorial/backup MP4 videos (for 3528,
  4450, or 6125) in carbox-connect-h5, updating step instructions from real
  recordings, extracting 1.0s cover posters, or regenerating share pages and
  staff-links.html.
---

# CarBox Video Onboarding & Verification

Use this workflow whenever new MP4 files arrive or video steps need synchronization across the tutorial site and standalone share pages.

## Steps

1. **Keep model isolation, backup originals, and normalize web MP4 encoding:**
   - Save untouched original MP4 files into sibling `..\carbox-videos-backup\{chip|common}\...` (mirroring `assets/videos/` structure).
   - Place formal videos in `assets/videos/{chip}/正式操作视频/`, backup/direct-send videos in `assets/videos/{chip}/备选操作视频/`, and cross-model shared videos once in `assets/videos/common/`. Never rename, renumber, or transliterate source filenames.
   - Always transcode web copies in `assets/videos/` directly from `..\carbox-videos-backup\` originals (never re-encode an already compressed file in `assets/videos/`) via a `.tmp.mp4` temp output, preserving original resolution and fps (`ffmpeg -y -v warning -i "<orig>.mp4" -c:v libx264 -preset medium -crf 25 -maxrate 1600k -bufsize 3200k -pix_fmt yuv420p -profile:v high -level 4.1 -c:a aac -b:a 96k -movflags +faststart "<out>.tmp.mp4"`), skipping only if the source is already lightweight `H.264 + faststart` (e.g. `<= 1 Mbps`). Verify binary MP4 atom order (`ftyp` then `moov`) and zero leftover `.tmp.mp4` files; keep the first playable gallery `<video>` at `preload="auto"`, remaining gallery cards at `preload="metadata"`, and standalone share pages at `preload="auto"`.

2. **Inspect every video frame-by-frame before drafting `steps`:**
   - Generate `2x4` contact sheets at 2-second intervals into a scratch folder:
     ```powershell
     ffmpeg -y -v error -i "<video.mp4>" -vf "fps=0.5,scale=720:-2,tile=2x4" -q:v 3 "<scratch>\sheet_%02d.jpg"
     ```
   - Read the contact sheets (and `fps=1` zoom sheets if a popup transitions quickly) to record exact menu paths, button names, Bluetooth/permission prompts, and confirmation dialogs.
   - Cross-check device modes, LED states, upgrade/log steps, and warnings against that chip's official PDF manual under `manual/` (`RK3528A...pdf`, `SM4450...pdf`, `QCM6125...pdf`). Because those manuals are outlined (`-转曲.pdf`, OCR text empty), render wide foldout pages via `Windows.Data.Pdf.PdfDocument` at `6400px` width and crop `4x2` tiles with `ffmpeg` before reading each panel via `read_file`.
   - Follow `AGENTS.md` copywriting invariants (protocol + `配对码`/`二维码` card titles, no `summary`/`steps[0]` duplication, explicit feature names on headings, `「」` brackets, no `本机`, bold `ID7：`/`ID8：` options on plain newlines, `warn` red alert via `.step-warn` when needed).

3. **Extract bright cover posters (default `1.0s`, verify with `read_file`):**
   ```powershell
   ffmpeg -y -ss 1.0 -i "<video.mp4>" -frames:v 1 -vf "scale=1280:-2" -q:v 3 "assets/images/covers/{chip|common}/.../<basename>.jpg"
   ```
   - Always inspect the extracted `.jpg` via `read_file`; if `1.0s` is still a dark title card or fade-in, check the `fps=1` contact sheet and re-extract at the first bright content frame (e.g., `-ss 3.0`).

4. **Update `js/data.js` inside that chip's own data block only:**
   - Formal cards: update that chip's builder inside `CARBOX_MODEL_CAR_ITEMS` (remove `pending: true`, set `fileBase`, `dur`, `shareSlug`, and `steps`).
   - Backup-only videos: append to `CARBOX_MODEL_BACKUP_VIDEOS[modelId]` with unique `shareSlug` and `steps`.
   - Cross-model shared videos: append to `CARBOX_COMMON_VIDEOS` with `fileBase: 'common/<basename>'`, unique `shareSlug`, and verified `steps` (do not mix into single-model arrays).

5. **Bump `?v=` and regenerate share artifacts:**
   - Increment `?v=...` identically across `index.html`, `h02l.html`, `h16a.html`, `h13a.html`, `AGENTS.md`, and `README.md`.
   - Run:
     ```powershell
     node --check js/data.js
     node --check js/player.js
     node --check js/app.js
     node scripts/build-share.mjs
     ```

6. **Audit generated share pages and `staff-links.html`:**
   - Confirm every `carbox-videos-share/{chip|common}/*.html` file contains `<ol class="steps-list">`, uses encoded relative paths matching real `.mp4` and `.jpg` files on disk, carries zero stale `?v=` parameters, passes inline `<script>` syntax validation (`new Function`), keeps bare URLs/filenames (no backticks) in `README.md`, and leaves zero `[TEST-ONLY]` Toast or debug log code in `js/player.js`.

7. **Verify live deployment (`Range` / cache) and create remarked backups when requested:**
   - When auditing live deployment via CLI (`curl.exe` with WeChat Android `User-Agent`), verify HTML/`?v=` parity, check `.mp4` `HEAD` and `Range: bytes=0-1` responses for `206 Partial Content`, `Content-Range`, and `Accept-Ranges: bytes`, and inspect HTML `Cache-Control` (note if `max-age=604800` requires a fresh `?t=` query param during phone testing; warn if a mirror like `workbuddy.host` returns full `200 OK` without `206`).
   - When asked to back up the project, mirror `carbox-connect-h5` to sibling `..\carbox-connect-h5-backup-YYYYMMDD-HHMM-<备注>` via `robocopy /E /COPY:DAT`, verify `DIFF_COUNT=0` (exact recursive file count and byte sum match), and never modify `..\carbox-videos-backup\` or older backups.
