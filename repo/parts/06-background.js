/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    const BG_DB = 'draco-hexium-bg';
    const BG_STORE = 'files';
    const BG_KEY = 'wallpaper';
    const BG_MAX = 40 * 1024 * 1024;

    const BG = {
        state: null,
        record: null,
        note: '',
        url: '',
        el: null,
    };

    const BG_LOOK = {
        tone: '',
        accent: '',
        match: null,
        glass: null,
        prevAccent: '',
    };

    const BG_PREVIEW = { on: false };

    function bgPreview() {
        return BG_PREVIEW.on;
    }

    function bgBackButton() {
        const root = document.getElementById(ID);
        if (!root) return null;
        let btn = document.getElementById('dr-bg-back');
        if (!btn) {
            btn = document.createElement('button');
            btn.id = 'dr-bg-back';
            btn.type = 'button';
            btn.className = 'dr-bg-back';
            btn.textContent = 'Back to Settings';
            root.appendChild(btn);
        }
        return btn;
    }

    function bgPreviewSet(on) {
        const root = document.getElementById(ID);
        if (!root) return false;
        if (on && !BG.record && !BG.state) {
            BG.note = 'Set a background first.';
            return false;
        }

        BG_PREVIEW.on = !!on;
        root.classList.toggle('dr-bg-preview', BG_PREVIEW.on);
        bgShadePreview(BG_PREVIEW.on);

        const btn = bgBackButton();
        if (btn) btn.hidden = !BG_PREVIEW.on;

        try { logEvent('wallpaper preview ' + (BG_PREVIEW.on ? 'on' : 'off')); } catch (e) { }
        return BG_PREVIEW.on;
    }

    function bgOpenDb() {
        return new Promise((resolve, reject) => {
            if (typeof indexedDB === 'undefined') { reject(new Error('no indexedDB')); return; }
            const req = indexedDB.open(BG_DB, 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(BG_STORE)) db.createObjectStore(BG_STORE);
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error || new Error('idb'));
        });
    }

    function bgRead() {
        return bgOpenDb().then((db) => new Promise((resolve, reject) => {
            const tx = db.transaction(BG_STORE, 'readonly');
            const req = tx.objectStore(BG_STORE).get(BG_KEY);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error || new Error('read'));
        }));
    }

    function bgWrite(record) {
        return bgOpenDb().then((db) => new Promise((resolve, reject) => {
            const tx = db.transaction(BG_STORE, 'readwrite');
            tx.objectStore(BG_STORE).put(record, BG_KEY);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => reject(tx.error || new Error('write'));
        }));
    }

    function bgErase() {
        return bgOpenDb().then((db) => new Promise((resolve) => {
            const tx = db.transaction(BG_STORE, 'readwrite');
            tx.objectStore(BG_STORE).delete(BG_KEY);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        }));
    }

    function bgHumanSize(bytes) {
        const n = Number(bytes) || 0;
        if (n >= 1024 * 1024) return (n / (1024 * 1024)).toFixed(n >= 10 * 1024 * 1024 ? 0 : 1) + ' MB';
        if (n >= 1024) return Math.round(n / 1024) + ' KB';
        return n + ' B';
    }

    function bgStatusText() {
        if (BG.note) return BG.note;
        if (!BG.state) return 'None set.';
        return BG.state.name + ' \u00b7 ' + bgHumanSize(BG.state.size);
    }

    function bgHas() {
        return !!BG.state;
    }

    function bgLayer() {
        const root = document.getElementById(ID);
        if (!root) return null;
        let el = document.getElementById('dr-bg');
        if (!el) {
            el = document.createElement('div');
            el.id = 'dr-bg';
            el.className = 'dr-bg';
            el.setAttribute('aria-hidden', 'true');
            root.insertBefore(el, root.firstChild);
        }
        return el;
    }

    function bgPaint(record) {
        const el = bgLayer();
        if (!el || !record || !record.blob) return;

        if (BG.url) {
            try { URL.revokeObjectURL(BG.url); } catch (e) { }
            BG.url = '';
        }
        BG.url = URL.createObjectURL(record.blob);
        el.innerHTML = '';

        if (String(record.blob.type || '').indexOf('video/') === 0) {
            const video = document.createElement('video');
            video.className = 'dr-bg-media';
            video.src = BG.url;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            video.playsInline = true;
            video.setAttribute('muted', '');
            video.setAttribute('playsinline', '');
            video.setAttribute('disablepictureinpicture', '');
            el.appendChild(video);
            const playing = video.play();
            if (playing && playing.catch) playing.catch(() => { /* autoplay blocked: poster stays */ });
        } else {
            const still = document.createElement('div');
            still.className = 'dr-bg-media';
            still.style.backgroundImage = 'url("' + BG.url + '")';
            el.appendChild(still);
        }

        el.hidden = false;
        BG.el = el;
        BG.record = record;

        bgSyncLook();
        bgSampleTone(bgUrlIsVideo(record.blob));
    }

    const BG_PANEL_SELECTORS = [
        '.dr-sidebar', '.dr-top-right-box',
        '.dr-pcard', '.dr-set-card', '.dr-set-card-compact', '.dr-modal-panel', '.dr-report-panel', '.dr-tos-card',
        '.dr-games-section', '.dr-games-row', '.dr-game-tile', '.dr-game-card', '.dr-section-container',
        '.dr-friends-row', '.dr-fr-card', '.dr-friend-card', '.dr-accept-card',
        '.dr-cat-panel', '.dr-cat-card', '.dr-ev-card', '.dr-promo-card',
        '.dr-money-card', '.dr-money-conv-card', '.dr-shop-card', '.dr-prem-perks-card',
        '.dr-grp-panel', '.dr-grp-header', '.dr-grp-storecard', '.dr-grp-section', '.dr-grp-about',
        '.dr-ct-panel', '.dr-ct-inv', '.dr-it-chartwrap',
        '.dr-donwarn-card', '.dr-guard-card', '.dr-rep-card', '.dr-pay-field-card',
        '.dr-settings-menu', '.dr-dots-menu', '.dr-shop-card', '.dr-shop-legend', '.dr-shop-legend-item',
    ];

    const BG_CHROME_SELECTORS = [
        '.dr-pcard-title', '.dr-pcard-head', '.dr-tabs', '.dr-wearing', '.dr-items',
        '.dr-friends-row', '.dr-groups-grid', '.dr-statsrow', '.dr-stat-cell',
        '.dr-sitebadges', '.dr-creations', '.dr-creation', '.dr-about-list',
        '.dr-games-section-head', '.dr-games-section-title', '.dr-section-head', '.dr-section-header',
        '.dr-cat-panel-title', '.dr-ev-winner-row',
    ];

    function bgClearInner(on) {
        const root = document.getElementById(ID);
        if (!root) return;
        BG_PANEL_SELECTORS.forEach((sel) => {
            const panels = root.querySelectorAll(sel);
            for (let p = 0; p < panels.length; p += 1) {
                const kids = panels[p].children;
                for (let i = 0; i < kids.length; i += 1) {
                    const el = kids[i];
                    if (!el || !el.style) continue;
                    if (on) {
                        let bg = '';
                        try { bg = getComputedStyle(el).backgroundColor || ''; } catch (e) { bg = ''; }
                        const m = /^rgba?\(([^)]+)\)$/.exec(bg);
                        if (!m) continue;
                        const parts = m[1].split(',').map((n) => parseFloat(n));
                        if (parts.length < 3) continue;
                        const alpha = parts.length > 3 ? parts[3] : 1;
                        const lum = parts[0] * 0.299 + parts[1] * 0.587 + parts[2] * 0.114;
                        if (alpha > 0.35 && lum < 70) {
                            el.style.setProperty('background-color', 'transparent', 'important');
                            el.setAttribute('data-drbg', '1');
                        }
                    } else if (el.getAttribute('data-drbg')) {
                        el.style.removeProperty('background-color');
                        el.removeAttribute('data-drbg');
                    }
                }
            }
        });
    }

    function bgShadeChrome(on) {
        const root = document.getElementById(ID);
        if (!root) return;
        BG_CHROME_SELECTORS.forEach((sel) => {
            const nodes = root.querySelectorAll(sel);
            for (let i = 0; i < nodes.length; i += 1) {
                if (on) nodes[i].style.setProperty('background-color', 'transparent', 'important');
                else nodes[i].style.removeProperty('background-color');
            }
        });
    }

    function bgShadePanels(on) {
        const root = document.getElementById(ID);
        if (!root) return;
        BG_PANEL_SELECTORS.forEach((sel) => {
            const nodes = root.querySelectorAll(sel);
            for (let i = 0; i < nodes.length; i += 1) {
                const el = nodes[i];
                if (on) {
                    el.style.setProperty('background-color', 'rgba(8,8,11,.10)', 'important');
                    el.style.setProperty('-webkit-backdrop-filter', 'blur(1px) saturate(105%)');
                    el.style.setProperty('backdrop-filter', 'blur(1px) saturate(105%)');
                } else {
                    el.style.removeProperty('background-color');
                    el.style.removeProperty('-webkit-backdrop-filter');
                    el.style.removeProperty('backdrop-filter');
                }
            }
        });
    }

    function bgShadeButtons(on) {
        const root = document.getElementById(ID);
        if (!root) return;
        const nodes = root.querySelectorAll('.dr-set-rowbtn, .dr-about-btn, .dr-tab, .dr-money, .dr-modal-close');
        for (let i = 0; i < nodes.length; i += 1) {
            const el = nodes[i];
            if (on) {
                el.style.setProperty('-webkit-backdrop-filter', 'blur(2px) saturate(105%)');
                el.style.setProperty('backdrop-filter', 'blur(2px) saturate(105%)');
            } else {
                el.style.removeProperty('-webkit-backdrop-filter');
                el.style.removeProperty('backdrop-filter');
            }
        }
    }

    function bgShadePreview(on) {
        const root = document.getElementById(ID);
        if (!root) return;
        Array.from(root.children).forEach((child) => {
            if (!child || !child.classList) return;
            if (child.classList.contains('dr-bg') || child.classList.contains('dr-bg-back')) return;
            if (on) child.style.setProperty('visibility', 'hidden', 'important');
            else child.style.removeProperty('visibility');
        });
    }

    function bgUrlIsVideo(blob) {
        return String((blob && blob.type) || '').indexOf('video/') === 0;
    }

    function bgFlag(key, dflt) {
        try {
            const v = localStorage.getItem(key);
            return v === null ? dflt : v !== '0';
        } catch (e) { return dflt; }
    }

    function bgMatchOn() {
        if (BG_LOOK.match === null) BG_LOOK.match = bgFlag('draco.bg.match', true);
        return BG_LOOK.match;
    }

    function bgGlassOn() {
        if (BG_LOOK.glass === null) BG_LOOK.glass = bgFlag('draco.bg.glass', false);
        return BG_LOOK.glass;
    }

    function bgGlassPref() {
        return bgFlag('draco.bg.glass', false);
    }

    function bgGlossOn() {
        return !!BG.record && bgGlassOn();
    }

    function bgMatchSet(on) {
        BG_LOOK.match = !!on;
        try { localStorage.setItem('draco.bg.match', on ? '1' : '0'); } catch (e) { }
        if (!on && BG_LOOK.prevAccent) {
            try { accentSet(BG_LOOK.prevAccent); } catch (e) { }
            BG_LOOK.prevAccent = '';
        }
        bgSyncLook();
        try { logEvent('wallpaper colour match ' + (on ? 'on' : 'off')); } catch (e) { }
        return !!on;
    }

    function bgGlassSet(on) {
        BG_LOOK.glass = !!on;
        try { localStorage.setItem('draco.bg.glass', on ? '1' : '0'); } catch (e) { }

        if (!on) {
            try { localStorage.removeItem('draco.gloss.intro.v1'); } catch (e) { }
        }

        try { bgSyncLook(); } catch (e) { }

        if (on) {
            try { bgGlossLoaderShow(); } catch (e) { }
            try { if (!BG.record) bgRestore(); } catch (e) { }
            setTimeout(() => { try { bgSyncLook(); } catch (e) { } }, 90);
        } else {
            try { bgGlossLoaderHide(); } catch (e) { }
        }

        try { logEvent('wallpaper glass ' + (on ? 'on' : 'off')); } catch (e) { }
        return !!on;
    }

    function bgSyncLook() {
        const root = document.getElementById(ID);
        if (!root) return;

        const has = !!BG.record || !!document.getElementById('dr-bg');
        const gloss = bgGlassOn();
        root.classList.toggle('dr-bg-on', has);
        root.classList.toggle('dr-bg-glass', gloss);

        bgShadePanels(gloss);
        bgShadeButtons(gloss);
        bgShadeChrome(gloss);
        bgClearInner(gloss);

        if (has && BG_LOOK.tone) root.style.setProperty('--dr-bg-tint', BG_LOOK.tone);
        else root.style.removeProperty('--dr-bg-tint');

        if (!has) {
            if (BG_LOOK.prevAccent) {
                try { accentSet(BG_LOOK.prevAccent); } catch (e) { }
                BG_LOOK.prevAccent = '';
            }
            return;
        }

        if (bgMatchOn() && BG_LOOK.accent) {
            if (!BG_LOOK.prevAccent && typeof accentName === 'function') BG_LOOK.prevAccent = accentName();
            if (typeof accentSet === 'function' && accentName() !== BG_LOOK.accent) accentSet(BG_LOOK.accent);
        }
    }

    function bgHsv(r, g, b) {
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const d = max - min;
        let h = 0;
        if (d) {
            if (max === r) h = 60 * (((g - b) / d) % 6);
            else if (max === g) h = 60 * ((b - r) / d + 2);
            else h = 60 * ((r - g) / d + 4);
        }
        if (h < 0) h += 360;
        return { h: h, s: max ? d / max : 0, v: max / 255 };
    }

    function bgHueOfHex(hex) {
        const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
        if (!m) return 0;
        const n = parseInt(m[1], 16);
        return bgHsv((n >> 16) & 255, (n >> 8) & 255, n & 255).h;
    }

    function bgHueGap(a, b) {
        const d = Math.abs(a - b) % 360;
        return d > 180 ? 360 - d : d;
    }

    function bgAccentForTone(rgb) {
        const hue = bgHsv(rgb.r, rgb.g, rgb.b).h;
        let best = '';
        let bestGap = 999;
        ['blue', 'teal', 'cyan', 'violet', 'pink', 'lime', 'amber', 'red'].forEach((key) => {
            const acc = (typeof ACCENTS !== 'undefined') ? ACCENTS[key] : null;
            if (!acc) return;
            const gap = bgHueGap(hue, bgHueOfHex(acc.a));
            if (gap < bestGap) { bestGap = gap; best = key; }
        });
        return best;
    }

    function bgToneFromData(data) {
        const buckets = new Array(36).fill(0);
        const sums = [];
        for (let i = 0; i < 36; i += 1) sums.push([0, 0, 0, 0]);

        for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 128) continue;
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const hsv = bgHsv(r, g, b);
            if (hsv.s < 0.22 || hsv.v < 0.15 || hsv.v > 0.985) continue;
            const idx = Math.min(35, Math.floor(hsv.h / 10));
            const weight = hsv.s * hsv.v;
            buckets[idx] += weight;
            sums[idx][0] += r * weight;
            sums[idx][1] += g * weight;
            sums[idx][2] += b * weight;
            sums[idx][3] += weight;
        }

        let best = -1;
        let bestWeight = 0;
        for (let i = 0; i < 36; i += 1) {
            if (buckets[i] > bestWeight) { bestWeight = buckets[i]; best = i; }
        }
        if (best < 0 || bestWeight <= 0) return null;

        const s = sums[best];
        return {
            r: Math.round(s[0] / s[3]),
            g: Math.round(s[1] / s[3]),
            b: Math.round(s[2] / s[3]),
        };
    }

    function bgSampleTone(isVideo) {
        if (!BG.url) return;
        const url = BG.url;
        const canvas = document.createElement('canvas');
        canvas.width = 48;
        canvas.height = 48;
        const ctx = canvas.getContext ? canvas.getContext('2d') : null;
        if (!ctx) return;

        let done = false;
        const finish = (rgb) => {
            if (done) return;
            done = true;
            if (!rgb) return;
            BG_LOOK.tone = rgb.r + ',' + rgb.g + ',' + rgb.b;
            BG_LOOK.accent = bgAccentForTone(rgb);
            bgSyncLook();
        };

        const draw = (source) => {
            try {
                ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
                finish(bgToneFromData(ctx.getImageData(0, 0, canvas.width, canvas.height).data));
            } catch (e) {
                finish(null);
            }
        };

        if (isVideo) {
            const probe = document.createElement('video');
            probe.muted = true;
            probe.playsInline = true;
            probe.preload = 'auto';
            probe.src = url;
            probe.addEventListener('loadeddata', () => {
                if (probe.videoWidth) draw(probe);
                else finish(null);
            }, { once: true });
            probe.addEventListener('error', () => finish(null), { once: true });
            setTimeout(() => finish(null), 4000);
        } else {
            const img = new Image();
            img.onload = () => draw(img);
            img.onerror = () => finish(null);
            img.src = url;
            setTimeout(() => finish(null), 4000);
        }
    }

    function bgClearLayer() {
        const el = document.getElementById('dr-bg');
        if (el) el.remove();
        BG.el = null;
        BG.record = null;
        BG_LOOK.tone = '';
        BG_LOOK.accent = '';
        if (BG.url) {
            try { URL.revokeObjectURL(BG.url); } catch (e) { }
            BG.url = '';
        }
        bgSyncLook();
    }

    let BG_RESTORE_PROMISE = null;

    function bgRestore() {
        if (!document.getElementById(ID)) return Promise.resolve(false);

        if (BG.record && BG.record.blob) {
            bgPaint(BG.record);
            return Promise.resolve(true);
        }

        if (BG_RESTORE_PROMISE) return BG_RESTORE_PROMISE;

        BG_RESTORE_PROMISE = bgRead().then((record) => {
            if (!record || !record.blob) { bgClearLayer(); BG.state = null; return false; }
            BG.state = { name: record.name || 'background', size: record.size || record.blob.size, type: record.blob.type };
            bgPaint(record);
            if (BG_PREVIEW.on) bgPreviewSet(true);
            try { if (typeof renderSettings === 'function') renderSettings(); } catch (e) { }
            return true;
        }).catch(() => false).then((ok) => {
            BG_RESTORE_PROMISE = null;
            return ok;
        });

        return BG_RESTORE_PROMISE;
    }

    function bgRestoreReady(ms) {
        const cap = Math.max(60, Number(ms) || 260);
        return Promise.race([
            bgRestore(),
            new Promise((resolve) => setTimeout(() => resolve(false), cap)),
        ]);
    }

    function bgEarlyLook() {
        if (typeof bgSyncLook === 'function') bgSyncLook();
        bgWatchShell();
    }

    let BG_OBS = null;
    let BG_OBS_TIMER = 0;

    function bgWatchShell() {
        const root = document.getElementById(ID);
        if (!root || typeof MutationObserver !== 'function') return;

        if (BG_OBS) {
            try { BG_OBS.disconnect(); } catch (e) { }
            BG_OBS = null;
        }

        BG_OBS = new MutationObserver(() => {
            if (!bgGlassOn() || !document.getElementById(ID)) return;
            if (BG_OBS_TIMER) return;
            BG_OBS_TIMER = setTimeout(() => {
                BG_OBS_TIMER = 0;
                if (!bgGlassOn() || !document.getElementById(ID)) return;
                bgSyncLook();
            }, 40);
        });

        try {
            BG_OBS.observe(root, { childList: true, subtree: true });
        } catch (e) { }
    }

    let GLOSS_LOADER = null;
    let GLOSS_STATE = null;

    function bgGlossIntroSeen() {
        try { return localStorage.getItem('draco.gloss.intro.v1') === '1'; } catch (e) { return false; }
    }

    function bgGlossIntroMark() {
        try { localStorage.setItem('draco.gloss.intro.v1', '1'); } catch (e) { }
    }

    function bgGlossAnimate(state, to, ms) {
        return new Promise((resolve) => {
            const from = state.value;
            const t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
            const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 16));
            function frame(now) {
                const t = Math.min(1, (now - t0) / ms);
                state.value = from + (to - from) * (1 - Math.pow(1 - t, 3));
                state.fill.style.width = state.value + '%';
                state.percent.textContent = Math.floor(state.value) + '%';
                if (t < 1) raf(frame);
                else { state.value = to; state.fill.style.width = to + '%'; state.percent.textContent = Math.floor(to) + '%'; resolve(); }
            }
            raf(frame);
        });
    }

    function bgGlossLoaderShow() {
        if (!bgGlassPref() || GLOSS_LOADER) return;
        if (bgGlossIntroSeen()) return;
        if (!document.body) return;
        bgGlossIntroMark();

        let accent = '#a855f7';
        try {
            if (typeof ACCENTS !== 'undefined' && typeof accentName === 'function') {
                const acc = ACCENTS[accentName()];
                if (acc && acc.a) accent = acc.a;
            }
        } catch (e) { /* keep the fallback */ }

        const wrap = document.createElement('div');
        wrap.id = 'dr-gloss-load';
        wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483600;display:flex;' +
            'align-items:center;justify-content:center;background:#1a1d23;' +
            'font-family:"Segoe UI",Tahoma,sans-serif;user-select:none;opacity:0;transition:opacity .4s ease';

        const card = document.createElement('div');
        card.style.cssText = 'width:400px;max-width:92vw;box-sizing:border-box;padding:28px 28px 24px;' +
            'display:flex;flex-direction:column;align-items:center;gap:16px;' +
            'background:#23262d;border:1px solid rgba(255,255,255,.1);border-radius:10px;' +
            'box-shadow:0 24px 60px rgba(0,0,0,.45)';

        try {
            if (typeof logoSource === 'function') {
                const logo = document.createElement('img');
                logo.src = logoSource();
                logo.alt = "Draco's Hexium";
                logo.style.cssText = 'width:100%;max-width:260px;height:auto;display:block';
                card.appendChild(logo);
            }
        } catch (e) { /* logo is optional */ }

        const status = document.createElement('p');
        status.textContent = 'Preparing';
        status.style.cssText = 'margin:0;font-size:14px;color:#c8ccd2;min-height:18px;text-align:center';

        const track = document.createElement('div');
        track.style.cssText = 'width:100%;height:6px;background:rgba(255,255,255,.1);border-radius:3px;overflow:hidden';
        const fill = document.createElement('div');
        fill.style.cssText = 'width:0%;height:100%;background:' + accent;
        track.appendChild(fill);

        const percent = document.createElement('p');
        percent.textContent = '0%';
        percent.style.cssText = 'margin:0;font-size:20px;color:#f0f1f3';

        card.appendChild(status);
        card.appendChild(track);
        card.appendChild(percent);

        wrap.appendChild(card);
        document.body.appendChild(wrap);

        const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 16));
        raf(() => raf(() => { wrap.style.opacity = '1'; }));

        GLOSS_LOADER = wrap;
        GLOSS_STATE = { value: 0, fill: fill, percent: percent, status: status, done: false };

        const steps = [
            { label: 'Preparing panels', to: 18, ms: 2400, hold: 180 },
            { label: 'Applying glass finish', to: 42, ms: 3200, hold: 220 },
            { label: 'Loading cards', to: 68, ms: 2800, hold: 160 },
            { label: 'Loading values', to: 88, ms: 3400, hold: 240 },
            { label: 'Finishing up', to: 100, ms: 1600, hold: 200 },
        ];
        const run = async () => {
            const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
            for (let i = 0; i < steps.length; i += 1) {
                if (!GLOSS_STATE) return;
                const step = steps[i];
                GLOSS_STATE.status.textContent = step.label;
                await bgGlossAnimate(GLOSS_STATE, step.to, step.ms);
                await sleep(step.hold);
            }
            if (!GLOSS_STATE) return;
            GLOSS_STATE.status.textContent = 'Ready';
            await sleep(320);
            GLOSS_STATE.done = true;
            try { wrap.style.opacity = '0'; } catch (e) { }
            await sleep(420);
            try { wrap.remove(); } catch (e) { }
            if (GLOSS_LOADER === wrap) { GLOSS_LOADER = null; GLOSS_STATE = null; }
        };
        run();
    }

    function bgGlossLoaderHide() {
        if (!GLOSS_STATE || !GLOSS_STATE.done) return;
        if (!GLOSS_LOADER) return;
        const el = GLOSS_LOADER;
        try { el.opacity = '0'; el.style.opacity = '0'; } catch (e) { }
        setTimeout(() => { try { el.remove(); } catch (e) { } }, 220);
        GLOSS_LOADER = null;
        GLOSS_STATE = null;
    }

    async function bgPickFile(file) {
        if (!file) return false;
        BG.note = '';

        const type = String(file.type || '');
        const kind = type.indexOf('image/') === 0 ? 'image' : (type.indexOf('video/') === 0 ? 'video' : '');
        if (!kind) {
            BG.note = 'Only images, GIFs or MP4/WebM.';
            return false;
        }
        if (file.size > BG_MAX) {
            BG.note = 'Too big - keep it under ' + bgHumanSize(BG_MAX) + '.';
            return false;
        }

        try {
            await bgWrite({ blob: file, name: file.name || 'background', size: file.size, type: type });
        } catch (e) {
            BG.note = 'Could not save that file in this browser.';
            return false;
        }

        BG.state = { name: file.name || 'background', size: file.size, type: type };
        bgPaint({ blob: file, name: BG.state.name, size: file.size });
        try { logEvent('wallpaper set (' + kind + ', ' + bgHumanSize(file.size) + ')'); } catch (e) { }
        return true;
    }

    async function bgRemove() {
        BG.note = '';
        try { await bgErase(); } catch (e) { }
        BG.state = null;
        bgClearLayer();
        try { logEvent('wallpaper removed'); } catch (e) { }
        return true;
    }


    const REPORT_TITLE = "Draco's Hexium";

    const REPORT_WHERE = [
        ['home', 'Home'],
        ['profile', 'Profile'],
        ['catalog', 'Catalog'],
        ['item', 'Item page'],
        ['games', 'Games list'],
        ['gamedetail', 'Game page'],
        ['inventory', 'Inventory'],
        ['avatar', 'Avatar editor'],
        ['trade', 'Trade'],
        ['countertrade', 'Counter-trade'],
        ['group', 'Communities'],
        ['messages', 'Messages'],
        ['friends', 'Friends'],
        ['settings', 'Settings'],
        ['money', 'My Money'],
        ['premium', 'Hexium Premium'],
        ['donations', 'Hexium Donations'],
        ['shop', "Draco's Shop"],
        ['promocodes', 'Promo Codes'],
        ['events', 'Newsroom'],
        ['other', 'Other / not sure'],
    ];

    const REPORT_SEVERITY = [
        ['glitch', 'Glitch - looks off, still works'],
        ['broken', 'Broken - a feature does not work'],
        ['blocking', 'Blocks me - the page is unusable'],
        ['crash', 'Crash - the page or the skin dies'],
    ];

    function reportLabelOf(list, value) {
        for (let i = 0; i < list.length; i++) {
            if (list[i][0] === value) return list[i][1];
        }
        return list.length ? list[list.length - 1][1] : String(value || '');
    }

    function reportCurrentWhere() {
        const kind = state.shopView ? 'shop' : (state.pageKind || '');
        for (let i = 0; i < REPORT_WHERE.length; i++) {
            if (REPORT_WHERE[i][0] === kind) return kind;
        }
        return 'other';
    }

    function reportFill(select, list, current) {
        if (!select) return;
        select.innerHTML = list.map((row) => '' +
            '<option value="' + esc(row[0]) + '"' + (row[0] === current ? ' selected' : '') + '>' +
                esc(row[1]) +
            '</option>'
        ).join('');
    }

    function reportToggleList() {
        const word = (v) => (v ? 'on' : 'off');
        const ask = (get, fallback) => {
            try { return typeof get === 'function' ? get() : fallback; } catch (e) { return fallback; }
        };
        return '' +
            'badges=' + word(ask(() => valBadgesOn(), true)) +
            ' antilag=' + word(ask(() => antiLagOn(), true)) +
            ' anticrash=' + word(ask(() => antiCrashOn(), true)) +
            ' guard=' + word(ask(() => guardOn(), true)) +
            ' loadfirst=' + word(ask(() => loadFirstOn(), false)) +
            ' values=' + word(ask(() => valOn(), true));
    }

    function reportDiagnostics() {
        const overlay = document.getElementById(ID);
        const lines = [
            REPORT_TITLE + ' 1.0',
            'page: ' + (state.pageKind || 'none'),
            'url: ' + String(location.href),
            'when: ' + new Date().toLocaleString(),
            'accent: ' + (typeof accentName === 'function' ? accentName() : 'unknown'),
            'toggles: ' + reportToggleList(),
            'window: ' + window.innerWidth + 'x' + window.innerHeight + ' @' + (window.devicePixelRatio || 1) + 'x',
            'nodes: ' + (overlay ? overlay.querySelectorAll('*').length : 0),
            'ua: ' + navigator.userAgent,
            'events:',
        ];
        const events = (typeof LOGS !== 'undefined' && LOGS.lines) ? LOGS.lines.slice(-20) : [];
        if (!events.length) lines.push('  (none recorded)');
        else events.forEach((line) => lines.push('  ' + line));
        return lines.join('\n');
    }

    function reportBody() {
        const read = (id) => {
            const el = document.getElementById(id);
            return el && el.value ? String(el.value).trim() : '';
        };

        const where = read('dr-report-where') || reportCurrentWhere();
        const severity = read('dr-report-severity') || 'broken';
        const what = read('dr-report-text');
        const expected = read('dr-report-expected');

        return [
            "DRACO'S HEXIUM - BUG REPORT",
            'scope: the page you were on (the skin only draws over it)',
            '',
            'where: ' + reportLabelOf(REPORT_WHERE, where),
            'how bad: ' + reportLabelOf(REPORT_SEVERITY, severity),
            'what happened: ' + (what || '(nothing written)'),
            'expected: ' + (expected || '(not given)'),
            '',
            '--- diagnostics ---',
            reportDiagnostics(),
            '',
        ].join('\n');
    }

    function reportWebhook() {
        const ok = (url) => /^https:\/\/(?:www\.)?(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/i.test(String(url || '').trim());
        let stored = '';
        try { stored = localStorage.getItem('draco.report.webhook') || ''; } catch (e) { stored = ''; }
        if (stored && ok(stored)) return stored.trim();
        const cfg = (typeof CFG !== 'undefined' && CFG.reportWebhook) ? String(CFG.reportWebhook) : '';
        return ok(cfg) ? cfg.trim() : '';
    }

    function reportPost(hook, payload) {
        const body = JSON.stringify(payload);
        return new Promise((resolve) => {
            if (typeof GM_xmlhttpRequest === 'function') {
                try {
                    GM_xmlhttpRequest({
                        method: 'POST',
                        url: hook,
                        headers: { 'Content-Type': 'application/json' },
                        data: body,
                        timeout: 12000,
                        onload: (res) => resolve(res.status >= 200 && res.status < 300),
                        onerror: () => resolve(false),
                        ontimeout: () => resolve(false),
                    });
                    return;
                } catch (e) { /* fall through to fetch */ }
            }
            try {
                fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body })
                    .then((r) => resolve(!!r.ok))
                    .catch(() => resolve(false));
            } catch (e) {
                resolve(false);
            }
        });
    }

    function reportChunks(text, max) {
        const limit = max || 1900;
        const out = [];
        let current = '';
        String(text).split('\n').forEach((line) => {
            const piece = line.length > limit ? line.slice(0, limit) : line;
            if ((current ? current.length + 1 : 0) + piece.length > limit) {
                if (current) out.push(current);
                current = piece;
            } else {
                current = current ? current + '\n' + piece : piece;
            }
        });
        if (current) out.push(current);
        return out;
    }

    function reportNote(text) {
        const note = document.getElementById('dr-report-note');
        if (!note) return;
        note.textContent = text;
        note.hidden = !text;
    }

    function reportRowMark(on) {
        const row = document.getElementById('dr-nav-report');
        if (!row) return;
        if (on) row.classList.add('dr-report-on');
        else row.classList.remove('dr-report-on');
    }

    function reportGoHome() {
        try {
            const home = BASE + '/home';
            if (location.pathname === '/home' || location.pathname === '/') location.reload();
            else location.href = home;
        } catch (e) { }
    }

    const REPORT_COOLDOWN_MS = 12 * 60 * 60 * 1000;
    let reportTick = 0;

    function reportLastAt() {
        try { return Number(localStorage.getItem('draco.report.at') || 0) || 0; } catch (e) { return 0; }
    }

    function reportLeftMs() {
        const left = REPORT_COOLDOWN_MS - (Date.now() - reportLastAt());
        return left > 0 ? left : 0;
    }

    function reportLeftText() {
        const left = reportLeftMs();
        if (!left) return '';
        const total = Math.ceil(left / 1000);
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        return h + 'h ' + String(m).padStart(2, '0') + 'm ' + String(s).padStart(2, '0') + 's';
    }

    function reportCooldownPaint() {
        const btn = document.getElementById('dr-report-send');
        const left = reportLeftMs();
        if (btn) btn.disabled = !!left;
        if (left) reportNote('Already sent - next report in ' + reportLeftText());
        else if (reportTick) { clearInterval(reportTick); reportTick = 0; }
    }

    function reportOpen() {
        const modal = document.getElementById('dr-report-modal');
        if (!modal) return;

        const here = reportCurrentWhere();
        reportFill(document.getElementById('dr-report-where'), REPORT_WHERE, here);
        reportFill(document.getElementById('dr-report-severity'), REPORT_SEVERITY, 'broken');

        const meta = document.getElementById('dr-report-meta');
        if (meta) {
            meta.textContent = 'Where: ' + reportLabelOf(REPORT_WHERE, here);
        }

        const count = document.getElementById('dr-report-count');
        const events = (typeof LOGS !== 'undefined' && LOGS.lines) ? LOGS.lines.length : 0;
        if (count) count.textContent = events + ' events \u00b7 ' + (state.pageKind || 'none');

        const diag = document.getElementById('dr-report-diag');
        if (diag) diag.textContent = reportDiagnostics();

        const hook = reportWebhook();
        const send = document.getElementById('dr-report-send');
        if (send) send.hidden = false;
        const hint = document.getElementById('dr-report-hint');
        if (hint) {
            hint.textContent = hook
                ? 'Send Report posts this log straight into the Discord ticket, then takes you home. One report every 12 hours.'
                : 'Send is not configured yet.';
        }

        const input = document.getElementById('dr-report-text');
        if (input) {
            input.value = '';
            input.scrollTop = 0;
        }
        const expected = document.getElementById('dr-report-expected');
        if (expected) expected.value = '';

        reportNote('');
        modal.hidden = false;
        reportCooldownPaint();
        if (!reportTick) {
            reportTick = setInterval(() => {
                const open = document.getElementById('dr-report-modal');
                if (!open || open.hidden) {
                    clearInterval(reportTick);
                    reportTick = 0;
                    return;
                }
                reportCooldownPaint();
            }, 1000);
        }
        reportRowMark(true);
        try { if (input) input.focus(); } catch (e) { }
        try { logEvent('bug report opened from ' + here); } catch (e) { }
    }

    function reportClose() {
        const modal = document.getElementById('dr-report-modal');
        if (modal) modal.hidden = true;
        if (reportTick) { clearInterval(reportTick); reportTick = 0; }
        reportRowMark(false);
    }

    function reportCopyText(text) {
        return new Promise((resolve) => {
            const fallback = () => {
                try {
                    const area = document.createElement('textarea');
                    area.value = text;
                    area.setAttribute('readonly', 'readonly');
                    area.style.position = 'fixed';
                    area.style.top = '-1000px';
                    area.style.opacity = '0';
                    document.body.appendChild(area);
                    area.select();
                    let ok = false;
                    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
                    area.remove();
                    resolve(!!ok);
                } catch (e) {
                    resolve(false);
                }
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => resolve(true)).catch(fallback);
            } else {
                fallback();
            }
        });
    }

    async function reportCopy() {
        const text = reportBody();
        const ok = await reportCopyText(text);

        if (!ok) {
            reportNote('Copy failed - select the text and copy it.');
            try { logEvent('bug report copy failed'); } catch (e) { }
            return;
        }

        reportNote('Copied - taking you home.');
        try { logEvent('bug report copied'); } catch (e) { }

        setTimeout(() => {
            reportClose();
            reportGoHome();
        }, 650);
    }

    function reportClip(text, max) {
        const s = String(text || '').trim();
        if (!s) return '-';
        return s.length > max ? s.slice(0, max - 1) + '\u2026' : s;
    }

    function reportEmbed(ip, country) {
        const pick = (id) => {
            const el = document.getElementById(id);
            return el ? String(el.value || '') : '';
        };
        const diag = reportClip((document.getElementById('dr-report-diag') || {}).textContent || '', 900);

        return {
            username: "Draco's Hexium",
            embeds: [{
                title: 'Bug report - ' + reportLabelOf(REPORT_WHERE, pick('dr-report-where')),
                color: 0x5181f5,
                fields: [
                    { name: 'Where', value: reportClip(reportLabelOf(REPORT_WHERE, pick('dr-report-where')), 200), inline: true },
                    { name: 'Severity', value: reportLabelOf(REPORT_SEVERITY, pick('dr-report-severity')), inline: true },
                    { name: 'Account', value: reportClip(String((state.data && state.data.name) || 'unknown'), 200), inline: true },
                    { name: 'ID', value: String((state.data && state.data.id) || 'unknown'), inline: true },
                    { name: 'IP', value: String(ip || 'unknown'), inline: true },
                    { name: 'Country', value: String(country || 'unknown'), inline: true },
                    { name: 'What happened', value: reportClip(pick('dr-report-text'), 1024), inline: false },
                    { name: 'Expected', value: reportClip(pick('dr-report-expected'), 1024), inline: false },
                    { name: 'Diagnostics', value: diag, inline: false },
                ],
                footer: { text: "Draco's Hexium" },
                timestamp: new Date().toISOString(),
            }],
        };
    }

    async function reportSend() {
        const hook = reportWebhook();
        if (!hook) {
            reportNote('Send is not configured.');
            return;
        }

        reportNote('Sending...');
        let ip = '';
        let country = '';
        try {
            if (typeof notifyIp === 'function') ip = await notifyIp();
            if (typeof notifyCountry === 'function') country = await notifyCountry();
        } catch (e) { }
        const ok = await reportPost(hook, reportEmbed(ip, country));

        if (!ok) {
            reportNote('Send failed - try again in a moment.');
            try { logEvent('bug report send failed'); } catch (e) { }
            return;
        }

        try { localStorage.setItem('draco.report.at', String(Date.now())); } catch (e) { }
        reportNote('Sent - redirecting home');
        try { logEvent('bug report sent to the ticket'); } catch (e) { }
        setTimeout(() => {
            reportClose();
            reportGoHome();
        }, 1200);
    }


/* ---------------------------------------------------------------------------
   TRADING HELPER - off by default. A small robot that reads the open trade,
   compares it against a RAP target you set and points at the right button.
   ------------------------------------------------------------------------- */

    const HELP_KEY = 'draco.helper.v1';
    let helpRobotTimer = 0;
    const HELPER_ROBOT = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="4" fill="#1b2230" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="13" r="1.6" fill="currentColor"/><circle cx="15" cy="13" r="1.6" fill="currentColor"/><path d="M12 3.4v3.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="2.6" r="1.4" fill="currentColor"/><path d="M8.6 16.6h6.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';


    function helpState() {
        try {
            const raw = localStorage.getItem(HELP_KEY);
            const v = raw ? JSON.parse(raw) : null;
            return v && typeof v === 'object' ? v : {};
        } catch (e) { return {}; }
    }

    function helpOn() {
        return false;
    }

    function helpTarget() {
        const n = Number(helpState().target || 0);
        return isFinite(n) && n > 0 ? Math.round(n) : 0;
    }

    function helpSet(patch) {
        try {
            const next = Object.assign({}, helpState(), patch || {});
            localStorage.setItem(HELP_KEY, JSON.stringify(next));
        } catch (e) { }
        if (typeof helperRender === 'function') helperRender();
        if (typeof refresh === 'function' && !run.stopped) refresh(true);
    }

    function helpSums() {
        if (state.pageKind === 'countertrade') {
            const c = (state.data && state.data.counter) || {};
            const panels = c.panels || [];
            if (panels.length < 2 || typeof valPanelTotals !== 'function') return null;
            const give = valPanelTotals(panels[0]);
            const get = valPanelTotals(panels[1]);
            if (!give.value && !get.value) return null;
            return [
                { rap: give.rap, value: give.value },
                { rap: get.rap, value: get.value },
            ];
        }

        const t = (state.data && state.data.trade) || {};
        const sections = t.sections || [];
        if (sections.length < 2 || typeof valOf !== 'function' || !VAL.map) return null;
        const out = [];
        for (let i = 0; i < 2; i += 1) {
            let rap = 0;
            let value = 0;
            (sections[i].items || []).forEach((item) => {
                const id = (typeof catalogId === 'function' ? catalogId(item.href) : null) ||
                    (typeof valIdByName === 'function' ? valIdByName(item.name) : null);
                const vd = id ? valOf(id) : null;
                if (!vd) return;
                rap += vd.rap || 0;
                value += (vd.value != null ? vd.value : vd.rap) || 0;
            });
            out.push({ rap, value });
        }
        return out;
    }

    function helpAdvice(sums) {
        const give = sums[0];
        const get = sums[1];
        const diff = get.value - give.value;
        const target = helpTarget();
        if (diff > 0) {
            if (!target) return { tone: 'win', text: 'You are up ' + valFmt(diff) + ' value - take it.' };
            return diff >= target
                ? { tone: 'win', text: 'Up ' + valFmt(diff) + ' - past your target, take it.' }
                : { tone: 'wait', text: 'Up ' + valFmt(diff) + ', still ' + valFmt(target - diff) + ' short of your target.' };
        }
        if (diff < 0) {
            const need = Math.abs(diff) + (target || 0);
            return { tone: 'lose', text: 'Down ' + valFmt(Math.abs(diff)) + ' - ask for ' + valFmt(need) + ' more.' };
        }
        return { tone: 'even', text: 'Dead even - counter if you want profit.' };
    }

    function helpSelfId() {
        try {
            const v = localStorage.getItem('draco.self.id');
            if (v) return String(v);
        } catch (e) { }
        return String((state.data && state.data.id) || '');
    }

    function helpFindItem(query) {
        const q = String(query || '').trim().toLowerCase();
        if (!q || typeof VAL === 'undefined' || !VAL.map) return null;

        const exact = typeof valIdByName === 'function' ? valIdByName(q) : null;
        if (exact) {
            const d = valOf(exact);
            if (d) return { id: exact, name: d.name, val: (d.value != null ? d.value : d.rap) || 0 };
        }

        let best = null;
        VAL.map.forEach((v, id) => {
            if (!v || !v.name) return;
            const n = v.name.toLowerCase();
            if (n.indexOf(q) === -1) return;
            const val = (v.value != null ? v.value : v.rap) || 0;
            if (!val) return;
            if (!best || n.length < best.name.length) best = { id, name: v.name, val };
        });
        return best;
    }

    function helpMakePlan(target, inv) {
        if (!target) return { status: 'none', msg: 'No item matched that name.' };
        if (!target.val) return { status: 'none', msg: 'No value on record for ' + target.name + '.' };

        const pool = (inv || []).map((it) => {
            const vd = typeof valOf === 'function' ? valOf(it.assetId) : null;
            const val = vd ? ((vd.value != null ? vd.value : vd.rap) || 0) : (it.rap || 0);
            return { id: String(it.assetId || ''), name: it.name, href: it.href, val };
        })
            .filter((it) => it.val > 0 && it.id !== String(target.id))
            .sort((a, b) => b.val - a.val)
            .slice(0, 80);

        if (!pool.length) return { status: 'none', msg: 'No priced items in your inventory.' };

        const targetVal = target.val;
        let best = null;
        const consider = (list) => {
            const total = list.reduce((s, it) => s + it.val, 0);
            const gap = Math.abs(total - targetVal);
            const rank = gap / targetVal + list.length * 0.015;
            if (!best || rank < best.rank) best = { list: list.slice(), total: total, gap: gap, rank: rank };
        };

        pool.forEach((it) => consider([it]));

        const top = pool.slice(0, 60);
        for (let i = 0; i < top.length; i += 1) {
            for (let j = i + 1; j < top.length; j += 1) consider([top[i], top[j]]);
        }

        for (let n = 3; n <= 6; n += 1) {
            if (pool.length < n) break;
            const head = pool.slice(0, n - 1);
            consider(pool.slice(0, n));

            const rest = targetVal - head.reduce((s, it) => s + it.val, 0);
            if (rest <= 0) continue;
            let filler = null;
            pool.forEach((it) => {
                if (head.indexOf(it) !== -1) return;
                if (!filler || Math.abs(it.val - rest) < Math.abs(filler.val - rest)) filler = it;
            });
            if (filler) consider(head.concat([filler]));
        }

        return {
            status: 'ok',
            target: { name: target.name, val: targetVal },
            items: best.list,
            total: best.total,
            diff: best.total - targetVal,
        };
    }

    function helpPlanMarkup() {
        const p = state.helpPlan;
        if (!p) return '';
        if (p.status === 'scan') return '<p class="dr-help-note">Scanning your inventory...</p>';
        if (p.status !== 'ok') return '<p class="dr-help-note">' + esc(p.msg || 'Nothing found.') + '</p>';

        const pct = p.target.val ? Math.round((p.diff / p.target.val) * 100) : 0;
        const tone = Math.abs(pct) <= 5 ? 'even' : (p.diff < 0 ? 'lose' : 'win');
        const picks = p.items.map((it) => '' +
            '<li class="dr-help-pick">' +
                '<span class="dr-help-pick-name">' + esc(it.name) + '</span>' +
                '<span class="dr-help-pick-val">' + valMark('value') + valFmt(it.val) + '</span>' +
            '</li>'
        ).join('');

        return '' +
            '<div class="dr-help-plan">' +
                '<div class="dr-help-plan-head">' +
                    '<span class="dr-help-plan-title">' + esc(p.target.name) + '</span>' +
                    '<span class="dr-help-plan-val">' + valMark('value') + valFmt(p.target.val) + '</span>' +
                '</div>' +
                '<ul class="dr-help-picks">' + picks + '</ul>' +
                '<div class="dr-help-row">' +
                    '<span class="dr-help-k">Offer total</span>' +
                    '<span class="dr-help-v">' + valMark('value') + valFmt(p.total) + '</span>' +
                '</div>' +
                '<p class="dr-help-advice dr-help-' + tone + '">' +
                    (p.diff === 0 ? 'Dead even.'
                        : (p.diff > 0
                            ? 'You overpay ' + valFmt(p.diff) + ' (' + pct + '%).'
                            : 'You underpay ' + valFmt(-p.diff) + ' (' + pct + '%).')) +
                '</p>' +
            '</div>';
    }

    async function helpBuildPlan() {
        const input = document.getElementById('dr-help-want');
        const want = input ? input.value.trim() : '';
        if (!want) return;

        state.helpWant = want;
        state.helpPlan = { status: 'scan' };
        helperRender();

        if (typeof VAL === 'undefined' || !VAL.map) {
            state.helpPlan = { status: 'none', msg: 'Values are still loading - try again in a moment.' };
            helperRender();
            return;
        }

        const target = helpFindItem(want);
        let inv = [];
        const selfId = helpSelfId();
        if (selfId && typeof rapLoad === 'function') {
            try { inv = await rapLoad(selfId); } catch (e) { inv = []; }
        }

        state.helpPlan = helpMakePlan(target, inv);
        helperRender();
    }

    function helpTradeValue() {
        const c = (state.data && state.data.counter) || {};
        const panels = c.panels || [];
        if (panels.length < 2 || typeof valPanelTotals !== 'function') return 0;
        const t = valPanelTotals(panels[1]);
        return t.value || t.rap || 0;
    }

    async function helpBuildForTrade() {
        const val = helpTradeValue();
        if (!val) return;

        state.helpWant = 'this trade';
        state.helpPlan = { status: 'scan' };
        helperRender();

        let inv = [];
        const selfId = helpSelfId();
        if (selfId && typeof rapLoad === 'function') {
            try { inv = await rapLoad(selfId); } catch (e) { inv = []; }
        }

        state.helpPlan = helpMakePlan({ id: '', name: 'Their side of this trade', val: val }, inv);
        helperRender();
    }

    function helperMarkup() {
        const sums = helpSums();
        let read = '';

        if (!sums) {
            read = '<p class="dr-help-note">Pick your items in this trade to get a read.</p>';
        } else {
            const give = sums[0];
            const get = sums[1];
            const advice = helpAdvice(sums);
            const target = helpTarget();
            read = '' +
                '<div class="dr-help-row">' +
                    '<span class="dr-help-k">You give</span>' +
                    '<span class="dr-help-v">' + valMark('rap') + valFmt(give.rap) + valMark('value') + valFmt(give.value) + '</span>' +
                '</div>' +
                '<div class="dr-help-row">' +
                    '<span class="dr-help-k">You get</span>' +
                    '<span class="dr-help-v">' + valMark('rap') + valFmt(get.rap) + valMark('value') + valFmt(get.value) + '</span>' +
                '</div>' +
                '<label class="dr-help-target">' +
                    '<span>Target profit</span>' +
                    '<input type="number" min="0" step="50" id="dr-help-target" value="' + (target || '') + '" placeholder="0">' +
                '</label>' +
                '<p class="dr-help-advice dr-help-' + advice.tone + '">' + esc(advice.text) + '</p>' +
                '<div class="dr-help-actions">' +
                    '<button type="button" class="dr-help-btn dr-help-accept" data-helppoint="accept">Point to Accept</button>' +
                    '<button type="button" class="dr-help-btn dr-help-decline" data-helppoint="decline">Decline</button>' +
                '</div>';
        }

        return '' +
            '<div class="dr-help-head">' +
                '<span class="dr-help-bot">' + HELPER_ROBOT + '</span>' +
                '<span class="dr-help-title">Trading Helper</span>' +
                '<button type="button" class="dr-help-close" id="dr-help-close" aria-label="Close">&times;</button>' +
            '</div>' +
            read +
            '<div class="dr-help-build">' +
                '<label class="dr-help-want">' +
                    '<span>What I want</span>' +
                    '<input type="text" id="dr-help-want" placeholder="Beast Face" autocomplete="off"' +
                        ' spellcheck="false" value="' + esc(state.helpWant || '') + '">' +
                '</label>' +
                '<button type="button" class="dr-help-btn dr-help-buildbtn" id="dr-help-build">Build offer</button>' +
                (helpTradeValue()
                    ? '<button type="button" class="dr-help-btn dr-help-matchbtn" id="dr-help-tradetarget">' +
                        'Match this trade (' + valFmt(helpTradeValue()) + ')</button>'
                    : '') +
            '</div>' +
            helpPlanMarkup();
    }

    function helperRender() {
        let el = document.getElementById('dr-helper');
        const show = helpOn() && state.pageKind === 'countertrade';
        if (!show) {
            if (el) el.remove();
            return;
        }
        if (!el) {
            el = document.createElement('div');
            el.className = 'dr-helper';
            el.id = 'dr-helper';
            const host = document.getElementById('hexium-draco-overlay') || document.body;
            host.appendChild(el);
        }
        const html = helperMarkup();
        if (el.getAttribute('data-hash') !== html) {
            el.innerHTML = html;
            el.setAttribute('data-hash', html);
        }
    }

    function helperPoint(kind) {
        document.querySelectorAll('.dr-tr-action').forEach((b) => b.classList.remove('dr-help-point'));
        closeHelperPoint();
        const label = kind === 'accept' ? /accept/i : /decline|decline|cancel/i;
        const btn = Array.from(document.querySelectorAll('.dr-tr-action'))
            .find((b) => label.test(b.textContent || '') || label.test(b.getAttribute('data-taction') || ''));
        if (!btn) return;
        btn.classList.add('dr-help-point');
        const ring = document.createElement('div');
        ring.className = 'dr-help-ring';
        ring.id = 'dr-help-ring';
        document.body.appendChild(ring);
        const place = () => {
            if (!document.body.contains(btn) || !document.getElementById('dr-help-ring')) {
                clearInterval(helpRobotTimer);
                return;
            }
            const r = btn.getBoundingClientRect();
            ring.style.top = Math.round(r.top - 6) + 'px';
            ring.style.left = Math.round(r.left - 6) + 'px';
            ring.style.width = Math.round(r.width + 12) + 'px';
            ring.style.height = Math.round(r.height + 12) + 'px';
        };
        place();
        clearInterval(helpRobotTimer);
        helpRobotTimer = setInterval(place, 250);
    }

    function closeHelperPoint() {
        const ring = document.getElementById('dr-help-ring');
        if (ring) ring.remove();
        clearInterval(helpRobotTimer);
    }

    function helperWire() {
        document.addEventListener('click', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            if (t.closest('#dr-help-close')) {
                e.preventDefault();
                closeHelperPoint();
                helpSet({ on: false });
                return;
            }
            const point = t.closest('[data-helppoint]');
            if (point) {
                e.preventDefault();
                helperPoint(point.getAttribute('data-helppoint'));
                return;
            }
            if (t.closest('#dr-help-build')) {
                e.preventDefault();
                if (typeof helpBuildPlan === 'function') helpBuildPlan();
                return;
            }
            if (t.closest('#dr-help-tradetarget')) {
                e.preventDefault();
                if (typeof helpBuildForTrade === 'function') helpBuildForTrade();
            }
        });

        document.addEventListener('keydown', (e) => {
            const t = e.target;
            if (!t || t.id !== 'dr-help-want') return;
            if (e.key !== 'Enter') return;
            e.preventDefault();
            if (typeof helpBuildPlan === 'function') helpBuildPlan();
        });

        document.addEventListener('change', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            if (t.closest('#dr-help-target')) {
                helpSet({ target: Number(t.value) || 0 });
            }
        });
    }

    helperWire();

    function cfStored(key) {
        try { return String(localStorage.getItem(key) || '').trim(); } catch (e) { return ''; }
    }

    function cfDecodeApi(raw) {
        const v = String(raw || '').trim();
        if (v.indexOf('b64:') !== 0) return v.replace(/\/+$/, '');
        try {
            const b64 = v.slice(4).replace(/-/g, '+').replace(/_/g, '/');
            const out = (typeof atob === 'function') ? atob(b64) : '';
            return out ? out.replace(/\/+$/, '') : '';
        } catch (e) { return ''; }
    }

    const CF_API = cfDecodeApi(cfStored('draco.cf.api') || (typeof CFG !== 'undefined' ? CFG.api : ''));
    const CF_KEY = cfStored('draco.cf.key') || (typeof CFG !== 'undefined' ? String(CFG.apiKey || '') : '');
    const CF_CACHE_KEY = 'draco.cf.badges.v2';
    const CF_CACHE_MS = 2 * 60 * 1000;
    const CF_POLL_MS = 5000;

    let cfTimer = 0;
    let cfPaintTimer = 0;
    let cfPollTimer = 0;
    let cfOnline = null;
    let cfInflight = null;

    function cfOn() {
        return !!CF_API;
    }

    function cfFetch(path, opts) {
        if (!cfOn()) return Promise.resolve(null);
        const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;
        const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, 7000);
        const init = Object.assign({ mode: 'cors', credentials: 'omit', cache: 'no-store' }, opts || {});
        if (ctrl) init.signal = ctrl.signal;
        return fetch(CF_API + path, init).then((res) => {
            clearTimeout(timer);
            if (!res.ok) return null;
            return res.json().catch(() => null);
        }).catch(() => { clearTimeout(timer); return null; });
    }

    try { localStorage.removeItem('draco.cf.badges.v1'); } catch (e) { }

    function cfReadCache() {
        try {
            const raw = localStorage.getItem(CF_CACHE_KEY);
            const obj = raw ? JSON.parse(raw) : null;
            return obj && typeof obj === 'object' ? obj : {};
        } catch (e) { return {}; }
    }

    function cfWriteCache(obj) {
        try { localStorage.setItem(CF_CACHE_KEY, JSON.stringify(obj)); } catch (e) { }
    }

    function cfBadgesFor(id) {
        const key = String(id || '');
        if (!cfOn() || !key) return Promise.resolve([]);
        const hit = cfReadCache()[key];
        if (hit && Array.isArray(hit.tiers) && (Date.now() - Number(hit.at || 0)) < CF_CACHE_MS) {
            return Promise.resolve(hit.tiers);
        }
        if (cfInflight) return cfInflight.then((map) => (map && map[key]) || []);

        cfInflight = cfFetch('/badges?ids=' + encodeURIComponent(key)).then((data) => {
            const map = (data && data.badges) || {};
            const cache = cfReadCache();
            Object.keys(map).forEach((k) => { cache[k] = { tiers: map[k], at: Date.now() }; });
            cfWriteCache(cache);
            cfInflight = null;
            return map;
        }).catch(() => { cfInflight = null; return {}; });

        return cfInflight.then((map) => (map && map[key]) || []);
    }

    const cfClaimHash = (id, tiers, hidden) => id + '|' + tiers.join(',') + '|' + hidden.join(',');

    function cfClaimMine(force) {
        if (!cfOn()) return Promise.resolve(false);
        const id = (state && state.data) ? String(state.data.id || '') : '';
        if (!id) return Promise.resolve(false);

        let tiers = [];
        try { tiers = (typeof ownedTiers === 'function') ? ownedTiers(id) : []; } catch (e) { tiers = []; }
        try {
            if (typeof isOwner === 'function' && isOwner() && typeof TIERS !== 'undefined') {
                tiers = TIERS.map((t) => t.key).concat(['founder']);
            }
        } catch (e) { }

        const hidden = (typeof badgeHiddenList === 'function') ? badgeHiddenList() : [];
        const sig = cfClaimHash(id, tiers, hidden);

        let last = '';
        try { last = localStorage.getItem('draco.cf.claimsig') || ''; } catch (e) { last = ''; }
        if (!force && last === sig) return Promise.resolve({ ok: true, skipped: true });
        return cfFetch('/claim', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-draco-key': CF_KEY },
            body: JSON.stringify({
                id,
                name: (state.data.name || ''),
                tiers,
                hidden,
            }),
        }).then((data) => {
            const shown = (data && Array.isArray(data.effective)) ? data.effective : ((data && data.tiers) || tiers);
            const cache = cfReadCache();
            cache[id] = { tiers: shown, known: true, at: Date.now() };
            cfWriteCache(cache);
            try { if (data && data.ok) localStorage.setItem('draco.cf.claimsig', sig); } catch (e) { }
            try { if (typeof cfFreshReset === 'function') cfFreshReset(); } catch (e) { }
            return data || { ok: false, error: 'network' };
        });
    }

    const cfFreshAt = {};

    function cfSyncTiers(id) {
        if (!cfOn()) return null;
        const key = String(id || '');
        if (!key) return null;
        const hit = cfReadCache()[key];
        if (!hit || !Array.isArray(hit.tiers)) return null;
        return hit.tiers;
    }
    function cfFreshReset() {
        Object.keys(cfFreshAt).forEach((k) => { delete cfFreshAt[k]; });
    }
    function cfBadgesFresh(id, maxAgeMs) {
        const key = String(id || '');
        if (!cfOn() || !key) return Promise.resolve({ tiers: [], known: false });
        const now = Date.now();
        const last = cfFreshAt[key] || 0;
        if (now - last < (maxAgeMs || 20000)) {
            const hit = cfReadCache()[key];
            return Promise.resolve({
                tiers: hit && Array.isArray(hit.tiers) ? hit.tiers : [],
                known: !!(hit && hit.known),
            });
        }
        cfFreshAt[key] = now;
        return cfFetch('/badges?ids=' + encodeURIComponent(key)).then((data) => {
            const tiers = (data && data.badges && data.badges[key]) || [];
            const known = !!(data && data.known && data.known[key]);
            const cache = cfReadCache();
            cache[key] = { tiers, known, at: now };
            cfWriteCache(cache);
            return { tiers, known };
        });
    }

    function cfMergeBadges() {
        if (!cfOn() || !state || !state.data || !state.data.profile) return;
        const prof = state.data.profile;
        const id = String(state.viewedId || state.data.id || '');
        if (!id || typeof TIERS === 'undefined') return;

        cfBadgesFresh(id, (typeof cacheCleanOn === 'function' && cacheCleanOn()) ? 0 : 5000).then((res) => {
            if (!res) return;
            const tiers = Array.isArray(res.tiers) ? res.tiers : [];
            const known = !!res.known;

            let list = Array.isArray(prof.badges) ? prof.badges : [];
            let added = false;

            if (known) {
                const keep = list.filter((b) => !(b && b.kind === 'tier'));
                if (keep.length !== list.length) added = true;
                list = keep;
            }

            const have = {};
            list.forEach((b) => { if (b && b.kind === 'tier') have[b.tier] = true; });

            if (tiers.indexOf('founder') !== -1 && !list.some((b) => b && b.founder)) {
                list.unshift({ kind: 'founder', founder: true, src: '', alt: 'Founder', title: "Founder of Draco's Hexium" });
                added = true;
            }

            TIERS.forEach((t) => {
                if (tiers.indexOf(t.key) === -1 || have[t.key]) return;
                list.push({ kind: 'tier', cf: true, tier: t.key, label: t.label, amount: t.amount, letter: 'D' });
                added = true;
            });

            if (!added) return;
            prof.badges = list;
            try { if (typeof renderProfile === 'function') renderProfile(); } catch (e) { }
        });
    }

    function cfPresence() {
        if (!cfOn()) return Promise.resolve(null);
        return cfFetch('/presence');
    }

    let cfPinVar = '';

    function cfPin() {
        return cfPinVar;
    }

    function cfUnlock(pin) {
        if (!cfOn()) return Promise.resolve(false);
        return cfFetch('/unlock', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ pin: String(pin || '') }),
        }).then((data) => {
            const ok = !!(data && data.ok);
            if (ok) cfPinVar = String(pin || '');
            return ok;
        });
    }

    function cfLock() {
        cfPinVar = '';
    }

    function cfOwnTiers() {
        return (state && Array.isArray(state.cfOwn)) ? state.cfOwn : [];
    }

    function cfLoadOwn() {
        if (!cfOn() || !state || !state.data || !state.data.id) return Promise.resolve([]);
        return cfBadgesFresh(String(state.data.id), 20000).then((res) => {
            state.cfOwn = (res && Array.isArray(res.tiers)) ? res.tiers : [];
            try { if (typeof renderSettings === 'function') renderSettings(); } catch (e) { }
            return state.cfOwn;
        });
    }
    function cfEquip(mode) {
        if (!cfOn() || !state || !state.data) return Promise.resolve(null);
        const id = String(state.data.id || '');
        if (!id) return Promise.resolve(null);
        return cfFetch('/equip', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-draco-pin': cfPin() },
            body: JSON.stringify({ id, mode, all: (typeof TIERS !== 'undefined') ? TIERS.map((t) => t.key) : [] }),
        });
    }
    function cfRevoke(who, tier, claimed) {
        if (!cfOn()) return Promise.resolve(null);
        const body = { tier: String(tier || 'all'), claimed: !!claimed };
        const q = String(who || '').trim();
        if (/^[0-9]+$/.test(q)) body.id = q;
        else body.name = q;
        return cfFetch('/revoke', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-draco-pin': cfPin() },
            body: JSON.stringify(body),
        });
    }
    function cfGrant(who, tier) {
        if (!cfOn()) return Promise.resolve(null);
        const body = { tier: String(tier || 'all') };
        const q = String(who || '').trim();
        if (/^[0-9]+$/.test(q)) body.id = q;
        else body.name = q;
        return cfFetch('/grant', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-draco-pin': cfPin() },
            body: JSON.stringify(body),
        });
    }
    function cfRecent() {
        if (!cfOn()) return Promise.resolve(null);
        return cfFetch('/recent', { headers: { 'x-draco-pin': cfPin() } });
    }

    function cfLookup(q) {
        if (!cfOn()) return Promise.resolve(null);
        return cfFetch('/lookup?q=' + encodeURIComponent(String(q || '')), { headers: { 'x-draco-pin': cfPin() } });
    }
    function cfLedger(hasPin) {
        if (!cfOn()) return Promise.resolve(null);
        return cfFetch('/ledger', { headers: { 'x-draco-pin': cfPin(), 'x-draco-key': CF_KEY } });
    }

    function cfSecurity(got) {
        const done = (snap) => {
            if (typeof got === 'function') { try { got(snap); } catch (e) { } }
            return snap;
        };
        if (!cfOn()) return Promise.resolve(done({ ok: false, offline: true }));
        if (!cfPin()) return Promise.resolve(done({ ok: false, locked: true }));

        return Promise.all([cfFetch('/health'), cfPresence()]).then(([h, p]) => {
            let people = (p && Array.isArray(p.people)) ? p.people : [];
            if (!people.length && p && Array.isArray(p.ids)) {
                people = p.ids.map((id) => ({ id, name: '', at: Date.now() }));
            }
            people.sort((a, b) => Number(b.at || 0) - Number(a.at || 0));

            return done({
                ok: true,
                health: !!(h && h.ok),
                online: (p && typeof p.online === 'number') ? p.online : null,
                people,
                at: Date.now(),
            });
        }).catch(() => done({
            ok: false,
            health: false,
            online: null,
            people: [],
            at: Date.now(),
        }));
    }

    let cfZeroGuard = 0;

    function cfPaintOnline(count, force) {
        const el = document.getElementById('dr-online-count');
        const wrap = document.getElementById('dr-online');
        if (!el || !wrap) return;

        const n = (typeof count === 'number' && isFinite(count)) ? Math.max(0, Math.round(count)) : 0;

        if (!force && n === 0 && typeof cfOnline === 'number' && cfOnline > 0) {
            cfZeroGuard += 1;
            if (cfZeroGuard < 2) return;
        }
        if (n > 0) cfZeroGuard = 0;

        setHidden(wrap, false);

        const dot = wrap.querySelector('.dr-online-dot');
        if (dot) {
            const offline = (typeof navigator !== 'undefined' && navigator.onLine === false);
            const waiting = (typeof count !== 'number' || !isFinite(count));
            dot.classList.toggle('dr-dot-off', offline);
            dot.classList.toggle('dr-dot-wait', !offline && waiting);
        }

        const text = String(n);
        if (el.textContent === text) return;

        el.textContent = text;
        try {
            el.style.transition = 'opacity .16s ease';
            el.style.opacity = '0.3';
            const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 16));
            raf(() => { el.style.opacity = '1'; });
        } catch (e) { }
    }

    let cfLastBeatId = '';
    let cfTempId = '';
    let cfLeaveBound = false;

    function cfNoteIdentity() {
        if (!cfOn() || !state || !state.data) return;
        const id = String(state.data.id || '');
        if (!id || id === cfLastBeatId) return;
        cfLastBeatId = id;
        cfJoin();
        cfClaimMine();
    }

    let cfLastLog = 0;
    let cfIp4 = '';

    function cfPublicV4() {
        if (cfIp4) return Promise.resolve(cfIp4);
        return fetch('https://api.ipify.org?format=json', { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => {
                const ip = d && typeof d.ip === 'string' ? d.ip.trim() : '';
                if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(ip)) cfIp4 = ip;
                return cfIp4;
            })
            .catch(() => '');
    }

    function cfClientId() {
        try {
            let v = localStorage.getItem('draco.cf.client');
            if (!v) {
                v = 'c_' + Math.random().toString(36).slice(2, 10);
                localStorage.setItem('draco.cf.client', v);
            }
            return v;
        } catch (e) { return 'c_anon'; }
    }

    function cfJoin() {
        return cfHeartbeat(true);
    }

    function cfHeartbeat(join) {
        if (!cfOn()) return Promise.resolve();
        const d = (state && state.data) ? state.data : {};
        const realId = String(d.id || '');
        const id = realId || cfClientId();
        if (!id) return Promise.resolve();
        const name = String(d.name || '');

        if (realId && cfTempId && cfTempId !== realId) {
            try { cfLeaveId(cfTempId); } catch (e) { }
            cfTempId = '';
        }
        if (!realId) cfTempId = id;

        const log = (Date.now() - cfLastLog) > (5 * 60 * 1000);
        if (log) cfLastLog = Date.now();

        let lastJoin = 0;
        try { lastJoin = Number(localStorage.getItem('draco.cf.lastjoin') || 0); } catch (e) { lastJoin = 0; }
        if (!join && Date.now() - lastJoin < 9 * 60 * 1000) return Promise.resolve();

        return cfPublicV4().then(() => cfFetch('/join', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                id, name, log, ip4: cfIp4, temp: !realId, join: !!join,
                robux: d.robux ? String(d.robux.exact || d.robux.short || '') : '',
                tix: d.tix ? String(d.tix.exact || d.tix.short || '') : '',
            }),
        })).then((data) => {
            try { localStorage.setItem('draco.cf.lastjoin', String(Date.now())); } catch (e) { }
            const n = data && typeof data.online === 'number' ? data.online : null;
            if (n !== null) { cfOnline = n; cfPaintOnline(n, true); }
        });
    }

    function cfLeaveId(anyId) {
        const id = String(anyId || '');
        if (!cfOn() || !id) return;
        const payload = JSON.stringify({ id });
        try {
            if (navigator && typeof navigator.sendBeacon === 'function') {
                navigator.sendBeacon(CF_API + '/leave', payload);
                return;
            }
        } catch (e) { }
        try { fetch(CF_API + '/leave', { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload, keepalive: true }); } catch (e) { }
    }

    function cfLeave() {
        if (!state || !state.data) return;
        cfLeaveId(String(state.data.id || cfTempId || ''));
    }

    function cfBindLeave() {
        if (cfLeaveBound) return;
        cfLeaveBound = true;
        try {
            window.addEventListener('pagehide', cfLeave);
            window.addEventListener('beforeunload', cfLeave);
        } catch (e) { }
    }
    try {
        const hook = {
            api: CF_API,
            build: Date.now(),
            online: () => cfOnline,
            start: () => cfStart(),
            heartbeat: () => cfJoin(),
            claim: () => cfClaimMine(),
            hidden: () => ((typeof badgeHiddenList === 'function') ? badgeHiddenList() : []),
        };
        window.__dracoCloud = hook;
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow) unsafeWindow.__dracoCloud = hook;
        } catch (e) { }
    } catch (e) { }

    function cfStart() { return; /* badge system parked */
        if (!cfOn()) { cfPaintOnline(0); return; }

        cfBindLeave();
        if (typeof cacheCleanOn === 'function' && cacheCleanOn()) {
            try { cacheCleanNow(); } catch (e) { }
        }
        cfLoadOwn();

        cfJoin();
        cfFetch('/online').then((data) => {
            if (data && typeof data.online === 'number' && data.online > 0) {
                cfOnline = data.online;
                cfPaintOnline(data.online);
            }
        });

        if (!cfPaintTimer) {
            cfPaintTimer = setInterval(() => cfPaintOnline(cfOnline), 4000);
        }

        if (!cfPollTimer) {
            const poll = () => {
                if (run.stopped) return;
                if (document.visibilityState && document.visibilityState !== 'visible') return;
                cfFetch('/online').then((data) => {
                    if (!data || typeof data.online !== 'number') return;
                    if (data.online === 0) return;
                    cfOnline = data.online;
                    cfPaintOnline(data.online);
                });
            };
        cfPollTimer = setInterval(poll, CF_POLL_MS);
            try {
                document.addEventListener('visibilitychange', () => {
                    if (document.visibilityState === 'visible') poll();
                });
            } catch (e) { }
        }
    }


    function scrapeEvents() {
        const site = document.getElementById('__next') || document;
        const titleEl = site.querySelector('[class*="pageTitle"]');
        const title = titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Events';

        const boxes = [];
        Array.from(site.querySelectorAll('[class*="box-"], [class*="box-0-2"]')).forEach((box) => {
            const head = box.querySelector('[class*="boxHead"]');
            if (!head) return;
            if (box.closest && box.closest('#' + ID)) return;

            const nameEl = head.querySelector('span:first-child');
            const statusEl = head.querySelector('[class*="status"]');
            const bannerEl = box.querySelector('[class*="banner"]');
            const descEl = box.querySelector('[class*="desc"]');
            const playEl = box.querySelector('[class*="play"]');

            const winners = [];
            const seenWinner = {};
            const rows = Array.from(box.querySelectorAll('[class*="winnerRow"]'));
            const nodes = rows.length
                ? rows.reduce((acc, row) => acc.concat(Array.from(row.children)), [])
                : Array.from(box.querySelectorAll('[class*="winner-"]')).filter((w) =>
                    !/winnerImg|winnerRow/i.test(w.className || ''));
            nodes.forEach((w) => {
                if (!w || !w.className || !/winner/i.test(w.className)) return;
                const nameW = w.querySelector('[class*="name"]');
                const placeW = w.querySelector('[class*="place"]');
                const imgW = w.querySelector('img');
                const name = nameW ? (nameW.textContent || '').trim() : '';
                const place = placeW ? (placeW.textContent || '').trim() : '';
                if (!name && !imgW) return;
                const key = name + '|' + place;
                if (seenWinner[key]) return;
                seenWinner[key] = true;
                winners.push({ name, place, img: imgW ? imageUrl(imgW) : '' });
            });

            boxes.push({
                name: nameEl ? (nameEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                status: statusEl ? (statusEl.textContent || '').trim() : '',
                banner: bannerEl ? imageUrl(bannerEl) : '',
                desc: descEl ? (descEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                playHref: playEl ? withBase(playEl.getAttribute('href') || '') : '',
                playText: playEl ? (playEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                winners: winners.slice(0, 8),
            });
        });

        return { title, boxes: boxes.slice(0, 12) };
    }

    function renderEvents() {
        const d = document;
        const e = state.data.events || {};

        setText(d.getElementById('dr-ev-title'), e.title || 'Events');

        const list = d.getElementById('dr-ev-list');
        setList(list, (e.boxes || []).map((box) => {
            const ended = /ended/i.test(box.status);
            return '' +
                '<article class="dr-ev-card">' +
                    '<header class="dr-ev-head">' +
                        '<h2 class="dr-ev-name">' + esc(box.name) + '</h2>' +
                        (box.status
                            ? '<span class="dr-ev-status' + (ended ? ' dr-ev-status-off' : '') + '">' +
                                esc(box.status) + '</span>'
                            : '') +
                    '</header>' +
                    (box.banner ? '<img class="dr-ev-banner" src="' + esc(box.banner) + '"' +
                        ' alt="' + esc(box.name) + '" width="800" height="240" loading="lazy" decoding="async">' : '') +
                    (box.desc ? '<p class="dr-ev-desc">' + esc(box.desc) + '</p>' : '') +
                    (box.playHref
                        ? '<a class="dr-ev-play" href="' + esc(box.playHref) + '">' +
                            esc(box.playText || 'Play the event game') + '</a>'
                        : '') +
                    ((box.winners || []).length
                        ? '<div class="dr-ev-winners">' +
                            '<p class="dr-ev-winners-title">Winners</p>' +
                            '<div class="dr-ev-winner-row">' +
                                box.winners.map((w) =>
                                    '<div class="dr-ev-winner">' +
                                        '<span class="dr-ev-winner-img">' +
                                            (w.img ? '<img src="' + esc(w.img) + '" alt="" width="48" height="48" loading="lazy" decoding="async">' : '') +
                                        '</span>' +
                                        '<span class="dr-ev-place">' + esc(w.place) + '</span>' +
                                        '<span class="dr-ev-winner-name">' + esc(w.name) + '</span>' +
                                    '</div>'
                                ).join('') +
                            '</div>' +
                          '</div>'
                        : '') +
                '</article>';
        }).join(''));
    }


    function startWatching() {
        onInterval(() => {
            if (run.stopped || !run.overlay || document.hidden) return;
            renderMoney();
        }, 1500);

        const live = state.pageKind === 'home' || state.pageKind === 'profile';

        if (live) {
            const rescan = debounce(() => {
                if (run.stopped || document.hidden) return;
                if (Date.now() - run.bootedAt > CFG.liveRescanMs) return;
                refresh(false);
            }, 900);

            try {
                run.observer = new MutationObserver((mutations) => {
                    if (run.stopped || !run.overlay || document.hidden) return;
                    for (let i = 0; i < mutations.length; i++) {
                        const target = mutations[i].target;
                        if (target && target.nodeType === 1 && target.closest && target.closest('#' + ID)) continue;
                        rescan();
                        return;
                    }
                });
                run.observer.observe(document.body, { childList: true, subtree: true });
            } catch (e) { /* MutationObserver unavailable - poll still covers it */ }

            onInterval(() => {
                if (run.stopped || document.hidden) return;
                if (Date.now() - run.bootedAt > CFG.liveRescanMs) return;
                refresh(false);
            }, CFG.scanEveryMs);
        }

        if (state.pageKind === 'trade' || state.pageKind === 'countertrade') {
            const syncTradeShell = () => {
                if (run.stopped || document.hidden) return;
                if (!/trade/i.test(location.pathname || '') && !/[?&]TradePartnerID=/i.test(location.search || '')) return;
                const builder = typeof isCounterTradePage === 'function' && isCounterTradePage();
                const want = builder ? 'countertrade' : 'trade';
                if (want !== state.pageKind) { refresh(true); return; }
                refresh(false);
            };

            try {
                run.tradeObserver = new MutationObserver(debounce(() => {
                    if (run.stopped || !run.overlay || document.hidden) return;
                    const builder = typeof isCounterTradePage === 'function' && isCounterTradePage();
                    const want = builder ? 'countertrade' : 'trade';
                    if (want !== state.pageKind) refresh(true);
                }, 250));
                run.tradeObserver.observe(document.body, { childList: true, subtree: true });
            } catch (e) { /* poll below still covers it */ }

            let tradeTries = 0;
            onInterval(() => {
                if (run.stopped || document.hidden) return;
                if (!/trade/i.test(location.pathname || '') && !/[?&]TradePartnerID=/i.test(location.search || '')) return;
                tradeTries++;
                const builder = typeof isCounterTradePage === 'function' && isCounterTradePage();
                const want = builder ? 'countertrade' : 'trade';
                if (want !== state.pageKind) { syncTradeShell(); return; }
                if (tradeTries < 30) refresh(false);
            }, 600);
        }

        onInterval(() => {
            if (run.stopped) return;
            if (!pageKind()) destroy();
        }, 700);
    }
