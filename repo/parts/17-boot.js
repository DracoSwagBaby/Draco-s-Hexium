/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    let routeWatchStarted = false;

    function teardownOverlay() {
        if (typeof releaseAdoptedNodes === 'function') releaseAdoptedNodes();
        const o = document.getElementById(ID);
        if (o) o.remove();
        try { if (typeof dlRemove === 'function') dlRemove(); } catch (e) { }
        document.documentElement.classList.remove('dr-scroll-locked');
        try { run.observer && run.observer.disconnect(); } catch (e) { }
        run.overlay = null;
    }

        function ensureOverlay() {
            if (run.stopped) return;
            if (document.getElementById('dr-loader')) return;
            if (document.getElementById(ID)) return;
            const kind = pageKind();
            if (!kind) return;
            if (typeof logEvent === 'function') logEvent('overlay was removed - rebuilding for ' + kind);
            state.pageKind = kind;
            state.viewedId = viewedUserId();
            try { buildOverlay(); } catch (e) { return; }
            try { refresh(true); } catch (e) { try { logEvent('refresh failed: ' + ((e && e.message) || e)); } catch (e2) { } }
            try { startWatching(); } catch (e) { }
            try { revealScreen(); } catch (e) { }
        }

    function handleRouteChange() {
        const kind = pageKind();
        state.shopView = false;
        try {
            if (typeof bgPreview === 'function' && bgPreview() && typeof bgPreviewSet === 'function') {
                bgPreviewSet(false);
            }
        } catch (e) { }
        if (typeof debloatSync === 'function') debloatSync();
        if (kind === 'friends' && typeof applyFriendsHashTab === 'function') {
            setTimeout(() => { if (!run.stopped) applyFriendsHashTab(); }, 450);
        }
        if (kind !== 'report') state.reportSent = false;
        if (kind === 'tos') state.tosView = 'hexium';
        if (kind === 'donations') {
            setTimeout(() => {
                if (run.stopped) return;
                if (typeof showDonationWarn === 'function') showDonationWarn();
            }, 300);
        }
        [500, 1200, 2200].forEach((ms) => {
            setTimeout(() => {
                if (!run.stopped && run.overlay) refresh(true);
            }, ms);
        });
        if (typeof logEvent === 'function') logEvent('route -> ' + (kind || 'unskinned'));

        if (kind === 'avatar' && state.pageKind !== 'avatar' &&
            typeof resetAvatarVisit === 'function') {
            resetAvatarVisit();
        }

        if (kind === 'item' && (state.pageKind !== 'item' || state.viewedId !== viewedUserId())) {
            state.itemRowPage = 0;
            state.itemTab = 'resellers';
        }

        if (kind === 'profile' && (state.pageKind !== 'profile' || state.viewedId !== viewedUserId())) {
            state.groupsPage = 0;
        }

        if (!kind) {
            teardownOverlay();
            clearAntiFlash();
            return;
        }

        if (!run.overlay) {
            state.pageKind = kind;
            state.viewedId = viewedUserId();
            boot();
            return;
        }

        if (kind === state.pageKind) {
            state.viewedId = viewedUserId();
            refresh(true);
            return;
        }

        showAntiFlash();
        state.pageKind = kind;
        state.viewedId = viewedUserId();
        buildOverlay();
        refresh(true);
        startWatching();
        requestAnimationFrame(() => requestAnimationFrame(() => revealScreen()));
    }

    function startRouteWatch() {
        if (routeWatchStarted) return;
        routeWatchStarted = true;

        let lastHref = location.pathname + location.search + location.hash;

        const tick = () => {
            if (run.stopped) return;
            const href = location.pathname + location.search + location.hash;
            if (href === lastHref) return;
            lastHref = href;
            handleRouteChange();
        };

        run.intervals.add(setInterval(tick, 350));
        run.intervals.add(setInterval(ensureOverlay, 900));

        window.addEventListener('popstate', tick);
        run.listeners.add(() => window.removeEventListener('popstate', tick));
    }


    function debloatSite() {
        if (!antiLagOn()) {
            const old = document.getElementById('draco-debloat');
            if (old) old.remove();
            return;
        }
        if (document.getElementById('draco-debloat')) return;

        const st = document.createElement('style');
        st.id = 'draco-debloat';
        st.textContent =
            '#__next *, #__next *::before, #__next *::after{' +
                'animation: none !important; transition: none !important;' +
            '}' +
            '#__next video, #__next audio { display: none !important; }' +
            '[data-ad-type], [class*="adWrapper"], [class*="bannerAd"] { display: none !important; }';
        (document.head || document.documentElement).appendChild(st);
    }

    function revealScreen() {
        if (!run.overlay) return;
        run.overlay.classList.add('dr-in');
        /* Skin is on screen and opaque - lift the grey cover in the same tick so
           there is no black gap and no slow fade to sit through. */
        try { clearAntiFlash(); } catch (e) { }
        try { if (typeof bgGlossLoaderHide === 'function') bgGlossLoaderHide(); } catch (e) { }
    }

    /* ------------------------------------------------------------------------
       Access gate bootstrap.
       Without a grant the skin does nothing and pulls the gate straight from
       GitHub, so the check that runs is always the one in the repo - not a
       copy baked into this file. The gate reloads the page once it passes,
       and the next load finds the grant and starts the skin fresh.
       ------------------------------------------------------------------------ */

    const GATE_URL = 'https://raw.githubusercontent.com/DracoSwagBaby/Draco-s-Hexium/refs/heads/main/access.js';

    let gateStarted = false;

    function gateFetch(url) {
        return new Promise((resolve, reject) => {
            if (typeof GM_xmlhttpRequest === 'function') {
                try {
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url: url,
                        timeout: 15000,
                        headers: { 'Cache-Control': 'no-cache' },
                        onload: (res) => {
                            if (res.status >= 200 && res.status < 300) resolve(res.responseText);
                            else reject(new Error('HTTP ' + res.status));
                        },
                        onerror: () => reject(new Error('network')),
                        ontimeout: () => reject(new Error('timeout')),
                    });
                    return;
                } catch (e) { }
            }
            fetch(url, { cache: 'no-store' })
                .then((r) => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status))))
                .then(resolve, reject);
        });
    }

    function gateRun(code) {
        if (!code || code.length < 400 || /^\s*</.test(code)) return false;

        /* page context first: the gate then talks to the real window/document,
           which keeps its card outside Tampermonkey's sandbox */
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow && unsafeWindow.eval) {
                unsafeWindow.eval(code);
                return true;
            }
        } catch (e) {
            try { logEvent('gate: page eval blocked (' + ((e && e.message) || e) + ')'); } catch (e2) { }
        }

        try {
            const s = document.createElement('script');
            s.textContent = code;
            (document.head || document.documentElement).appendChild(s);
            s.remove();
            return true;
        } catch (e) { }

        try {
            (new Function(code))();
            return true;
        } catch (e) { }

        return false;
    }

    function gatePresent() {
        try {
            if (typeof window.__dracoAccess !== 'undefined') return true;
        } catch (e) { }
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow && unsafeWindow.__dracoAccess) return true;
        } catch (e) { }
        return false;
    }

    function startGate() {
        if (gateStarted) return;
        gateStarted = true;

        /* the gate may already be installed as its own userscript */
        if (gatePresent()) return;

        const url = GATE_URL + (GATE_URL.indexOf('?') === -1 ? '?' : '&') + 't=' + Date.now();

        const attempt = (tries) => {
            gateFetch(url).then((code) => {
                if (gateRun(code)) return;
                if (tries > 0) setTimeout(() => attempt(tries - 1), 900);
            }).catch((e) => {
                try { logEvent('gate fetch failed: ' + ((e && e.message) || e)); } catch (e2) { }
                if (tries > 0) setTimeout(() => attempt(tries - 1), 1500);
            });
        };

        attempt(1);
    }

    async function boot() {
        if (typeof startBlacklistWatch === 'function') setTimeout(startBlacklistWatch, 0);

        const kind = pageKind();
        if (!kind) { clearAntiFlash(); return; }

        state.pageKind = kind;
        state.viewedId = viewedUserId();
        if (kind === 'avatar' && typeof resetAvatarVisit === 'function') resetAvatarVisit();

        await bodyReady();
        if (run.stopped) return;

        try {
            const blocked = typeof blacklistGate === 'function' ? await blacklistGate() : false;
            if (blocked) return;
            if (typeof startBlacklistWatch === 'function') startBlacklistWatch();
        } catch (e) { }

        if (!accessGranted()) {
            startGate();
            return;
        }

        startRouteWatch();

        let screen = null;
        try {
            if (typeof dracoBootScreen === 'function') screen = await dracoBootScreen();
        } catch (e) {
            screen = null;
            try { if (typeof dlRemove === 'function') dlRemove(); } catch (e2) { }
        }

        const lateKind = pageKind();
        if (lateKind && lateKind !== state.pageKind) {
            state.pageKind = lateKind;
            state.viewedId = viewedUserId();
        }

        run.greeting = pickGreeting();

        if (screen) screen.step(22, 'Applying settings');
        debloatSite();
        if (loadFirstOn()) {
            if (typeof valLoad === 'function') valLoad();
        } else {
            setTimeout(() => {
                if (!run.stopped && typeof valLoad === 'function') valLoad();
            }, 350);
        }
        try { if (typeof bgGlossLoaderShow === 'function') bgGlossLoaderShow(); } catch (e) { }
        buildOverlay();
        if (screen) screen.step(48, 'Building interface');
        try {
            if (typeof bgRestoreReady === 'function') await bgRestoreReady(260);
        } catch (e) { }
        revealScreen();
        try { if (typeof cfStart === 'function') cfStart(); } catch (e) { }
        if (typeof debloatSync === 'function') debloatSync();
        try { refresh(true); } catch (e) {
            try { logEvent('refresh failed: ' + ((e && e.message) || e)); } catch (e2) { }
        }
        if (screen) screen.step(72, 'Reading your account');
        startWatching();
        if (screen) screen.step(86, 'Finishing up');
        if (typeof applyBadgeColor === 'function') applyBadgeColor();
        if (state.pageKind === 'friends' && typeof applyFriendsHashTab === 'function') {
            setTimeout(() => { if (!run.stopped) applyFriendsHashTab(); }, 450);
        }
        if (typeof startAcceptWatch === 'function') startAcceptWatch();
        if (state.pageKind === 'donations') {
            const warnWhenFree = () => {
                if (run.stopped) return;
                if (document.getElementById('dr-loader')) { setTimeout(warnWhenFree, 400); return; }
                if (typeof showDonationWarn === 'function') showDonationWarn();
            };
            setTimeout(warnWhenFree, 300);
        }
        if (typeof startToastWatch === 'function') startToastWatch();

        try {
            window.addEventListener('offline', () => { if (typeof renderIdentity === 'function') renderIdentity(); });
            window.addEventListener('online', () => {
                if (run.stopped) return;
                if (typeof renderIdentity === 'function') renderIdentity();
                refresh(true);
            });
        } catch (e) { }

        let fastLeft = 120;
        const fast = setInterval(() => {
            if (run.stopped || !run.overlay || fastLeft-- <= 0 || !antiLagOn()) {
                clearInterval(fast);
                run.intervals.delete(fast);
                return;
            }
            const identMissing = !state.data.id || !state.data.name;
            const moneyMissing = !(state.data.robux.found && state.data.tix.found);
            const avatarMissing = state.pageKind === 'avatar' &&
                !((state.data.avatar || {}).items || []).length &&
                !(typeof siteAvatarEmpty === 'function' && siteAvatarEmpty());
            if (state.pageKind === 'profile' || avatarMissing || identMissing || moneyMissing) refresh(true);
            else refreshTop();

            const id = state.data.id;
            const money = state.data.robux.found && state.data.tix.found;
            const friends = state.pageKind !== 'home' ||
                (state.data.friends.length > 0 && state.data.friends.every((f) => f.img));
            if (id && money && friends && !avatarMissing) {
                clearInterval(fast);
                run.intervals.delete(fast);
            }
        }, 250);
        run.intervals.add(fast);

        setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
        [900, 1500, 2400].forEach((ms) => {
            setTimeout(() => { if (!run.stopped) refresh(true); }, ms);
        });
        if (state.pageKind === 'settings') {
            [120, 500, 1100].forEach((ms) => {
                setTimeout(() => {
                    if (run.stopped) return;
                    if (typeof settingsAutoOpen === 'function') settingsAutoOpen();
                    refresh(true);
                }, ms);
            });
        }
        if (state.pageKind === 'avatar') {
            [180, 500, 1000, 1800, 3000].forEach((ms) => {
                setTimeout(() => { if (!run.stopped) refresh(true); }, ms);
            });
        }

        if (screen) {
            try {
                await waitFor(
                    () => (typeof VAL !== 'undefined' && !!VAL.map) ||
                        (typeof valOn === 'function' && !valOn()),
                    1200, 100
                );
            } catch (e) { }
            screen.step(96, 'Almost there');
            try { await screen.done('Ready'); } catch (e) { }
        }
    }

    boot().catch((err) => {
        try {
            if (typeof logEvent === 'function') {
                logEvent('boot failed: ' + ((err && err.message) || String(err)));
            }
        } catch (e) { }
        try { destroy(); } catch (e) { }
    });


/* ---------------------------------------------------------------------------
   UPDATE WATCHER - npoint feed, loader-styled card, refresh when done.
   Self contained: runs after the skin boots, touches nothing else.
   ------------------------------------------------------------------------- */

(function dracoUpdateWatcher() {
    'use strict';

    var VERSION = '0.263.1';
    var FEED = 'https://api.npoint.io/b8a4bb5f58683f51fc35';
    var INSTALLED_KEY = 'draco.up.installed';
    var SEEN_KEY = 'draco.up.seen';
    var POLL_MS = 10000;
    var STEPS = ['Downloading update', 'Verifying files', 'Applying changes', 'Finishing up'];

    var shown = false;
    var running = false;

    function parts(v) {
        return String(v || '0').split(/[.v-]/).filter(Boolean).slice(0, 3).map(function (n) {
            return parseInt(n, 10) || 0;
        });
    }

    function older(a, b) {
        var A = parts(a);
        var B = parts(b);
        for (var i = 0; i < 3; i += 1) {
            if ((A[i] || 0) < (B[i] || 0)) return true;
            if ((A[i] || 0) > (B[i] || 0)) return false;
        }
        return false;
    }

    function read(key) {
        try { return localStorage.getItem(key) || ''; } catch (e) { return ''; }
    }

    function write(key, value) {
        try { localStorage.setItem(key, String(value)); } catch (e) { }
    }

    function signature(info) {
        return String(info.version) + '|' + (info.notes || []).join('|');
    }

    function currentLogo() {
        var img = document.querySelector('#hexium-draco-overlay img.dr-logo') ||
            document.querySelector('img.dr-logo');
        return img && img.src ? img.src : '';
    }

    function setupDone() {
        try {
            var raw = localStorage.getItem('draco.setup.v1');
            if (!raw) return false;
            var rec = JSON.parse(raw);
            return !!(rec && rec.done);
        } catch (e) {
            return false;
        }
    }

    function waitingOnSetup() {
        var el = document.getElementById('dr-loader');
        if (el && !el.classList.contains('dl-hide')) return true;
        return !setupDone();
    }

    function build(info) {
        if (document.getElementById('dr-up')) return;

        var root = document.createElement('div');
        root.id = 'dr-up';

        var notes = (info.notes || []).map(function (n) {
            return '<li>' + String(n) + '</li>';
        }).join('');

        var src = currentLogo();
        var logo = src
            ? '<img class="up-logo" src="' + src + '" alt="Logo">'
            : '<div class="up-word">Draco\u2019s Hexium</div>';

        root.innerHTML = [
            '<style>',
            '#dr-up{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;',
            'padding:20px;background:rgba(9,10,12,.94);',
            '-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);',
            "font-family:'Segoe UI',Tahoma,sans-serif;user-select:none;opacity:0;transition:opacity .4s ease}",
            '#dr-up.up-show{opacity:1}',
            '#dr-up.up-hide{opacity:0;pointer-events:none}',
            '#dr-up .up-card{width:430px;max-width:92vw;box-sizing:border-box;padding:26px 26px 22px;',
            'display:flex;flex-direction:column;align-items:center;gap:15px;background:#0d0e11;',
            'border:1px solid rgba(255,255,255,.09);border-radius:16px;',
            'box-shadow:0 30px 80px rgba(0,0,0,.78),0 0 0 1px rgba(0,0,0,.5)}',
            '#dr-up .up-logo{width:100%;max-width:246px;height:auto;display:block}',
            '#dr-up .up-word{font-size:24px;font-weight:800;letter-spacing:.3px;color:#e4e6ea}',
            '#dr-up .up-head{font-size:15px;font-weight:800;letter-spacing:.4px;color:#eef1f6;text-align:center}',
            '#dr-up .up-ver{font-size:11.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#8b97ab}',
            '#dr-up .up-notes{width:100%;margin:0;padding:11px 14px;list-style:none;box-sizing:border-box;',
            'background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);border-radius:10px;',
            'font-size:12.5px;line-height:1.5;color:#c7d2e4}',
            '#dr-up .up-notes li{display:flex;gap:8px}',
            "#dr-up .up-notes li::before{content:'\\2022';color:var(--dr-accent,#5bc0de);font-weight:800}",
            '#dr-up .up-foot{display:flex;align-items:center;justify-content:flex-end;gap:10px;width:100%;margin-top:2px}',
            '#dr-up .up-btn{padding:11px 26px;font-family:inherit;font-size:12.5px;font-weight:800;letter-spacing:.2px;',
            'color:#08131a;border:0;border-radius:999px;cursor:pointer;',
            'background:var(--dr-accent,#5bc0de);',
            'background-image:linear-gradient(115deg,var(--dr-accent,#5bc0de),var(--dr-accent-2,#7de1ff),var(--dr-accent,#5bc0de));',
            'background-size:300% 300%;animation:drUpFlow 6s linear infinite}',
            '#dr-up .up-btn:hover{filter:brightness(1.08)}',
            '#dr-up .up-status{font-size:13px;font-weight:600;color:#c8ccd2;min-height:18px;text-align:center}',
            '#dr-up .up-track{width:100%;height:6px;background:rgba(255,255,255,.09);border-radius:999px;overflow:hidden}',
            '#dr-up .up-fill{width:0%;height:100%;border-radius:999px;background:var(--dr-accent,#5bc0de);',
            'background-image:linear-gradient(90deg,var(--dr-accent,#5bc0de),var(--dr-accent-2,#7de1ff));transition:width .35s ease}',
            '#dr-up .up-percent{font-size:19px;font-weight:800;color:#f0f1f3;',
            'font-variant-numeric:tabular-nums;letter-spacing:.5px}',
            '@keyframes drUpFlow{from{background-position:0% 50%}to{background-position:300% 50%}}',
            '.dr-up-off{display:none !important}',
            '</style>',
            '<div class="up-card">',
                logo,
                '<div class="up-head">There is a New Update</div>',
                '<div class="up-ver">v' + info.version + ' is ready</div>',
                '<ul class="up-notes">' + notes + '</ul>',
                '<div class="up-foot"><button class="up-btn" id="dr-up-agree">Agree &amp; Update</button></div>',
                '<div class="up-status dr-up-off" id="dr-up-status">Preparing</div>',
                '<div class="up-track dr-up-off" id="dr-up-track"><div class="up-fill" id="dr-up-fill"></div></div>',
                '<div class="up-percent dr-up-off" id="dr-up-pct">0%</div>',
            '</div>'
        ].join('');

        root.querySelector('#dr-up-agree').addEventListener('click', function () {
            if (running) return;
            running = true;
            root.querySelector('#dr-up-agree').parentElement.classList.add('dr-up-off');
            document.getElementById('dr-up-status').classList.remove('dr-up-off');
            document.getElementById('dr-up-track').classList.remove('dr-up-off');
            document.getElementById('dr-up-pct').classList.remove('dr-up-off');
            play(root, info);
        });

        document.body.appendChild(root);
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { root.classList.add('up-show'); });
        });
        shown = true;
    }

    function play(root, info) {
        var status = document.getElementById('dr-up-status');
        var fill = document.getElementById('dr-up-fill');
        var pct = document.getElementById('dr-up-pct');
        var value = 0;

        function render() {
            fill.style.width = value + '%';
            pct.textContent = Math.floor(value) + '%';
        }

        function animateTo(target, duration) {
            return new Promise(function (resolve) {
                var start = value;
                var t0 = performance.now();
                function frame(now) {
                    var p = Math.min(1, (now - t0) / duration);
                    value = start + (target - start) * (1 - Math.pow(1 - p, 3));
                    render();
                    if (p < 1) requestAnimationFrame(frame);
                    else { value = target; render(); resolve(); }
                }
                requestAnimationFrame(frame);
            });
        }

        function sleep(ms) {
            return new Promise(function (r) { setTimeout(r, ms); });
        }

        (async function () {
            render();
            for (var i = 0; i < STEPS.length; i += 1) {
                status.textContent = STEPS[i];
                await sleep(150);
                await animateTo(((i + 1) / STEPS.length) * 100, 2300);
                await sleep(200);
            }
            status.textContent = 'Updated - refreshing';
            write(INSTALLED_KEY, info.version);
            write(SEEN_KEY, signature(info));
            await sleep(700);
            root.classList.add('up-hide');
            await sleep(450);
            location.reload();
        })();
    }

    function feedOpts() {
        var opts = { cache: 'no-store' };
        try {
            var access = String(localStorage.getItem('draco.feed.access') || '').trim();
            if (access) {
                opts.headers = { 'X-Access-Key': access };
                return opts;
            }
            var master = String(localStorage.getItem('draco.feed.key') || '').trim();
            if (master) opts.headers = { 'X-Master-Key': master };
        } catch (e) { }
        return opts;
    }

    function binRecord(data) {
        if (data && typeof data === 'object' && !Array.isArray(data) && data.record) return data.record;
        return data;
    }

    function check() {
        if (waitingOnSetup()) return;
        if (shown || running || document.getElementById('dr-up')) return;

        fetch(FEED, feedOpts())
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (info) {
                info = binRecord(info);
                if (!info || !info.version) return;
                if (read(INSTALLED_KEY) === info.version) return;
                if (older(VERSION, info.version)) { build(info); return; }
                if (signature(info) !== read(SEEN_KEY)) build(info);
            })
            .catch(function (err) {
                try {
                    if (typeof dbg === 'function') dbg('update feed failed: ' + ((err && err.message) || err));
                    if (typeof logEvent === 'function') logEvent('update feed failed');
                } catch (e) { }
            });
    }

    var sawLoader = false;
    var bootTicks = 0;

    function markFresh() {
        return fetch(FEED, feedOpts())
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (info) {
                info = binRecord(info);
                var v = (info && info.version) ? info.version : VERSION;
                write(INSTALLED_KEY, v);
                write(SEEN_KEY, signature(info && info.version ? info : { version: v, notes: [] }));
            })
            .catch(function () {
                write(INSTALLED_KEY, VERSION);
            });
    }

    function start() {
        var boot = setInterval(function () {
            bootTicks += 1;
            if (document.getElementById('dr-loader')) sawLoader = true;
            if (waitingOnSetup() && bootTicks < 25) return;
            clearInterval(boot);

            if (sawLoader && !read(INSTALLED_KEY)) {
                markFresh().then(function () {
                    check();
                    setInterval(check, POLL_MS);
                });
                return;
            }

            check();
            setInterval(check, POLL_MS);
        }, 1000);
    }

    if (document.readyState === 'complete') setTimeout(start, 1500);
    else window.addEventListener('load', function () { setTimeout(start, 1500); }, { once: true });
})();


    /* ---------------------------------------------------------------------------
       BLACKLIST - one JSON list, checked before the skin mounts.
       Record shape: { "id": "13068", "name": "someone", "for": "1w",
                       "at": "2026-11-27T20:00:00Z", "reason": "free text" }
       "for" accepts 1d / 1w / 1m / 1y / inf (also 2d, 3w...).
       Empty list or unreachable feed = nobody blocked.
       ------------------------------------------------------------------------- */

    const BL_FEED = 'https://api.npoint.io/da55502591da7596934e';
    const BL_KEY = 'draco.blacklist.v1';
    const BL_TTL = 5000;
    const BL_POLL = 5000;
    const BL_DISCORD = 'https://discord.gg/bqxNsegDPE';
    const BL_DISCORD_LABEL = "Draco's Hexium [EXTENSION]";

    let blCard = null;
    let blGuardTimer = null;
    let blSig = '';
    let blFeedOk = false;
    let blBusy = false;
    let blBusyAt = 0;

    function blEsc(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function blSpanMs(span) {
        const m = String(span || '').trim().toLowerCase();
        if (!m) return 0;
        if (m === 'inf' || m === 'perma' || m === 'permanent') return Infinity;
        const n = parseInt(m, 10);
        if (!n || !isFinite(n)) return 0;
        if (m.indexOf('d') !== -1) return n * 86400000;
        if (m.indexOf('w') !== -1) return n * 7 * 86400000;
        if (m.indexOf('m') !== -1) return n * 30 * 86400000;
        if (m.indexOf('y') !== -1) return n * 365 * 86400000;
        return 0;
    }

    function blSpanOf(rec) {
        if (!rec) return '';
        if (rec.time && typeof rec.time === 'object') {
            const inner = rec.time.banned || rec.time.ban || rec.time.duration || rec.time.for;
            if (inner) return String(inner);
        }
        return String(rec.for || rec.duration || rec.time || '');
    }

    function blExpiry(rec) {
        const ms = blSpanMs(blSpanOf(rec));
        if (!ms) return Infinity;
        if (ms === Infinity) return Infinity;
        const start = Date.parse((rec && (rec.date || rec.at || rec.since)) || '') || 0;
        return start ? start + ms : Infinity;
    }

    function blAppeal(rec) {
        const v = rec ? rec.appeal : false;
        return v === true || v === 1 || String(v).toLowerCase() === 'true' || String(v) === '1';
    }

    function blIsActive(rec) {
        const at = blExpiry(rec);
        return at === Infinity || Date.now() < at;
    }

    function blCacheRead(any) {
        try {
            const raw = localStorage.getItem(BL_KEY);
            if (!raw) return null;
            const rec = JSON.parse(raw);
            if (!rec || !Array.isArray(rec.list)) return null;
            if (!any && Date.now() - rec.ts > BL_TTL) return null;
            if (any && Date.now() - rec.ts > 6 * 60 * 60 * 1000) return null;
            return rec.list;
        } catch (e) { return null; }
    }

    function blCacheWrite(list) {
        try { localStorage.setItem(BL_KEY, JSON.stringify({ ts: Date.now(), list: list })); } catch (e) { }
    }

    function blParse(text) {
        const clean = String(text || '')
            .replace(/^\uFEFF/, '')
            .replace(/,\s*([}\]])/g, '$1');
        return JSON.parse(clean);
    }

    function blFetch(force) {
        if (!BL_FEED) return Promise.resolve([]);

        if (!force) {
            const cached = blCacheRead();
            if (cached) return Promise.resolve(cached);
        }

        let ctrl = null;
        try { if (typeof AbortController === 'function') ctrl = new AbortController(); } catch (e) { ctrl = null; }
        const kill = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) { } }, 4000) : null;

        return fetch(BL_FEED + (BL_FEED.indexOf('?') === -1 ? '?t=' : '&t=') + Date.now(),
            ctrl ? { cache: 'no-store', signal: ctrl.signal } : { cache: 'no-store' })
            .then((r) => (r.ok ? r.text() : null))
            .then((text) => {
                if (!text) return [];
                const data = blParse(text);
                let list = [];
                if (Array.isArray(data)) list = data;
                else if (data && Array.isArray(data.record)) list = data.record;
                else if (data && Array.isArray(data.list)) list = data.list;
                else if (data && Array.isArray(data.blacklist)) list = data.blacklist;
                list = list.filter((r) => r && (r.id || r.name));
                blFeedOk = true;
                blCacheWrite(list);
                return list;
            })
            .catch(() => {
                blFeedOk = false;
                return [];
            })
            .then((list) => {
                if (kill) clearTimeout(kill);
                return list;
            });
    }

    function blFind(list, ids, name) {
        const want = String(name || '').trim().replace(/^@+/, '').toLowerCase();
        for (let i = 0; i < list.length; i += 1) {
            const rec = list[i];
            if (!blIsActive(rec)) continue;
            if (rec.id && ids.has(String(rec.id).trim())) return rec;
            if (want && rec.name && String(rec.name).trim().replace(/^@+/, '').toLowerCase() === want) return rec;
        }
        return null;
    }

    function blIdentity() {
        const ids = new Set();
        try {
            const v = localStorage.getItem('draco.self.id');
            if (v) ids.add(String(v).trim());
        } catch (e) { }
        if (typeof state !== 'undefined' && state && state.data && state.data.id) {
            ids.add(String(state.data.id).trim());
        }

        let name = '';
        try {
            const ident = typeof scrapeIdentity === 'function' ? scrapeIdentity() : null;
            if (ident) {
                if (ident.id) ids.add(String(ident.id).trim());
                name = String(ident.name || '').trim();
            }
        } catch (e) { }
        if (!name && typeof state !== 'undefined' && state && state.data && state.data.name) {
            name = String(state.data.name);
        }

        const m = String(location.pathname || '').match(/\/users\/(\d+)/);
        if (m) ids.add(m[1]);

        try {
            const navEl = document.getElementById('dr-user-name');
            if (!name && navEl) name = String(navEl.textContent || '').replace(/^@+/, '').trim();
        } catch (e) { }

        return { ids: ids, name: name };
    }

    async function blacklistHit() {
        const who = blIdentity();
        if (!who.ids.size && !who.name) return null;

        const list = await blFetch();
        if (!list.length) return null;

        return blFind(list, who.ids, who.name);
    }

    let blTimer = null;

    function blacklistStop() {
        if (blTimer) clearTimeout(blTimer);
        blTimer = null;
    }

    function blacklistCheckNow() {
        return blacklistTick(true);
    }

    /* Boot gate: local cache only, so the skin never waits on the network.
       The live check keeps running in the background and puts the ban card on
       screen the moment it finds a record. */
    function blacklistGate() {
        try {
            const who = blIdentity();
            if (!who.ids.size && !who.name) return Promise.resolve(false);
            const cached = blCacheRead(true);
            if (!cached || !cached.length) return Promise.resolve(false);
            const hit = blFind(cached, who.ids, who.name);
            if (!hit) return Promise.resolve(false);
            showBlacklistCard(hit);
            return Promise.resolve(true);
        } catch (e) {
            return Promise.resolve(false);
        }
    }

    let blHist = { id: '', at: 0, names: [] };

    async function blHistoryNames(id) {
        const key = String(id || '').trim();
        if (!key) return [];
        if (blHist.id === key && Date.now() - blHist.at < 60000) return blHist.names;

        try {
            const r = await fetch(location.origin + '/apisite/users/v1/users/' +
                encodeURIComponent(key) + '/username-history?limit=100&cursor=',
                { cache: 'no-store', credentials: 'include' });
            const d = r.ok ? await r.json() : null;
            const rows = (d && (d.data || d.history || d.names)) || [];
            const names = [];
            rows.forEach((x) => {
                const n = typeof x === 'string' ? x : (x && (x.name || x.username)) || '';
                if (n) names.push(String(n).trim().replace(/^@+/, '').toLowerCase());
            });
            blHist = { id: key, at: Date.now(), names: names };
            return names;
        } catch (e) {
            blHist = { id: key, at: Date.now(), names: [] };
            return [];
        }
    }

    async function blHistoryMatch(list, who) {
        const ids = Array.from(who.ids);
        for (let i = 0; i < ids.length; i += 1) {
            const names = await blHistoryNames(ids[i]);
            if (!names.length) continue;
            for (let j = 0; j < list.length; j += 1) {
                const rec = list[j];
                if (!blIsActive(rec) || !rec.name) continue;
                const n = String(rec.name).trim().replace(/^@+/, '').toLowerCase();
                if (names.indexOf(n) !== -1) return rec;
            }
        }
        return null;
    }

    function blacklistFinish(hit) {
        if (hit) {
            showBlacklistCard(hit);
            return true;
        }
        if (blCard && blFeedOk) {
            removeBlacklistCard();
            location.reload();
        }
        return false;
    }

    function blacklistTick(force) {
        if (blBusy) {
            if (Date.now() - blBusyAt < 8000) return Promise.resolve(false);
            blBusy = false;
        }

        const who = blIdentity();
        if (!who.ids.size && !who.name) return Promise.resolve(false);

        const cached = blCacheRead();
        if (cached && cached.length) {
            const quick = blFind(cached, who.ids, who.name);
            if (quick) showBlacklistCard(quick);
        }

        blBusy = true;
        blBusyAt = Date.now();
        return blFetch(!!force).then((list) => {
            blBusy = false;
            const hit = blFind(list, who.ids, who.name);
            if (hit) return blacklistFinish(hit);
            if (!who.ids.size) return blacklistFinish(null);
            return blHistoryMatch(list, who).then((alt) => blacklistFinish(alt || null));
        }).catch(() => {
            blBusy = false;
            return false;
        });
    }

    function startBlacklistWatch() {
        if (blTimer) return;

        const loop = () => {
            blTimer = setTimeout(loop, BL_POLL);
            if (typeof run !== 'undefined' && run && run.stopped) return;
            blacklistTick(true);
        };

        loop();
    }

    function blLogo() {
        try {
            if (typeof LOGO_VARIANTS !== 'undefined' && LOGO_VARIANTS && LOGO_VARIANTS.blue) {
                return String(LOGO_VARIANTS.blue);
            }
        } catch (e) { }

        try {
            const saved = localStorage.getItem('draco.logo.blue');
            if (saved) return saved;
        } catch (e) { }

        try {
            if (typeof EMBEDDED_LOGO !== 'undefined' && EMBEDDED_LOGO && EMBEDDED_LOGO.art) {
                return String(EMBEDDED_LOGO.art);
            }
        } catch (e) { }

        return '';
    }

    function blLockScroll(on) {
        try {
            document.documentElement.style.overflow = on ? 'hidden' : '';
            document.body.style.overflow = on ? 'hidden' : '';
        } catch (e) { }
    }

    /* --- tamper shield -------------------------------------------------------
       Every render picks a fresh random token, so the root id and all inner
       class names change on every load/rebuild. A script that grabbed
       "#dr-bl" or ".bl-reason" once has nothing to grab next time. On top of
       that the card re-derives its text from the record it was built from and
       repairs itself every 400ms (+ on any mutation), so editing the visible
       name/ID/reason, hiding it or replacing it just gets overwritten. -------- */

    let blToken = '';
    let blRootId = '';
    let blRecord = null;
    let blExpect = null;
    let blRendering = false;
    let blLastRenderAt = 0;
    let blStrictFails = 0;
    let blObserver = null;
    let blDeepObserver = null;

    function blNewToken() {
        try {
            const c = (typeof crypto !== 'undefined' && crypto && crypto.getRandomValues) ? crypto : null;
            if (c) {
                const bytes = new Uint8Array(8);
                c.getRandomValues(bytes);
                let t = '';
                for (let i = 0; i < bytes.length; i += 1) t += (bytes[i] % 36).toString(36);
                if (t.length >= 4) return t;
            }
        } catch (e) { }
        return Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
    }

    function blK(suffix) {
        return 'bl' + blToken + '-' + suffix;
    }

    const blNorm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

    function blRender() {
        const rec = blRecord;
        if (!rec || !document.body) return;

        blRendering = true;
        try {
            blToken = blNewToken();
            if (!blToken || blToken.length < 3) blToken = 'x' + Date.now().toString(36);
            blRootId = 'dr-bl-' + blToken;

            const S = '#' + blRootId;
            const K = blK;

            let logo = '';
            try { logo = blLogo(); } catch (e) { logo = ''; }

            const canAppeal = blAppeal(rec);
            const meta = [
                rec.id ? 'ID: ' + rec.id : '',
                rec.name ? 'USER: ' + rec.name : ''
            ].filter(Boolean).join('  |  ');
            const icon = typeof SHOP_DISCORD_ICON === 'string' ? SHOP_DISCORD_ICON : '';
            const reason = rec.reason ? String(rec.reason) : '';
            const headText = 'You have been blacklisted from this project';
            const appealHtml = canAppeal
                ? '<span class="' + K('ok') + '">You have permission to appeal.</span> Make a ticket and staff will look at it.'
                : '<span class="' + K('no') + '">You have no permission to appeal.</span> This decision is final.';

            const css = '' +
                S + '{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;' +
                    'justify-content:center;padding:20px;background:#0a0b0d;' +
                    'font-family:"Segoe UI",Tahoma,sans-serif;opacity:1;visibility:visible;' +
                    'cursor:default;pointer-events:auto}' +
                S + ' .' + K('card') + '{width:430px;max-width:92vw;box-sizing:border-box;' +
                    'padding:26px 26px 22px;display:flex;flex-direction:column;align-items:center;' +
                    'gap:13px;background:#0d0e11;border:1px solid rgba(255,255,255,.09);' +
                    'border-radius:16px;box-shadow:0 30px 80px rgba(0,0,0,.8),0 0 0 1px rgba(0,0,0,.5)}' +
                S + ' .' + K('logo') + '{width:100%;max-width:224px;height:auto;display:block}' +
                S + ' .' + K('word') + '{font-size:23px;font-weight:800;letter-spacing:.3px;color:#e4e6ea}' +
                S + ' .' + K('head') + '{font-size:15px;font-weight:800;line-height:1.35;color:#eef1f6;' +
                    'text-align:center;margin:0}' +
                S + ' .' + K('meta') + '{font-size:11.5px;font-weight:700;color:#8b97ab;margin:0;text-align:center}' +
                S + ' .' + K('reason') + '{width:100%;box-sizing:border-box;margin:0;padding:10px 12px;' +
                    'border-radius:10px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);' +
                    'font-size:12px;line-height:1.5;color:#c7d2e4;text-align:center}' +
                S + ' .' + K('reason') + ' b{color:#eef1f6}' +
                S + ' .' + K('text') + '{font-size:12.5px;line-height:1.55;color:#c7d2e4;margin:0;text-align:center}' +
                S + ' .' + K('ok') + '{color:#7fe3a1;font-weight:800}' +
                S + ' .' + K('no') + '{color:#ff8a8a;font-weight:800}' +
                S + ' .' + K('bigicon') + '{width:84px;height:auto;display:block;margin:2px auto 0;' +
                    'filter:drop-shadow(0 10px 24px rgba(88,101,242,.35))}' +
                S + ' .' + K('link') + '{display:flex;align-items:center;gap:10px;width:100%;' +
                    'box-sizing:border-box;padding:10px 12px;border-radius:10px;background:rgba(0,0,0,.25);' +
                    'border:1px solid rgba(255,255,255,.07);text-decoration:none;' +
                    'transition:border-color .15s ease,background .15s ease}' +
                S + ' .' + K('link') + ':hover{border-color:rgba(var(--dr-accent-rgb,91,140,255),.5);' +
                    'background:rgba(var(--dr-accent-rgb,91,140,255),.08)}' +
                S + ' .' + K('icon') + '{width:28px;height:28px;border-radius:8px;flex:0 0 auto;display:block}' +
                S + ' .' + K('name') + '{color:#fff;font-weight:800;font-size:13px;letter-spacing:.2px}' +
                S + ' .' + K('sub') + '{flex:1;min-width:0;font-size:12px;font-weight:600;color:#8b97ab;' +
                    'overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
                S + ' .' + K('arrow') + '{color:#8b97ab;font-size:16px;font-weight:800;line-height:1}';

            const html = '' +
                '<div class="' + K('card') + '">' +
                    (logo ? '<img class="' + K('logo') + '" src="' + blEsc(logo) + '" alt="Draco\'s Hexium">'
                          : '<div class="' + K('word') + '">Draco\u2019s Hexium</div>') +
                    '<p class="' + K('head') + '">' + headText + '</p>' +
                    (meta ? '<p class="' + K('meta') + '">' + meta + '</p>' : '') +
                    (reason ? '<p class="' + K('reason') + '"><b>Reason:</b> ' + blEsc(reason) + '</p>' : '') +
                    '<p class="' + K('text') + '">' + appealHtml + '</p>' +
                    (canAppeal && icon ? '<img class="' + K('bigicon') + '" src="' + blEsc(icon) + '" alt="Discord">' : '') +
                    (canAppeal
                        ? '<a class="dr-shop-conn-link ' + K('link') + '" href="' + BL_DISCORD + '" target="_blank" ' +
                            'rel="noopener noreferrer">' +
                            (icon ? '<img class="dr-shop-conn-icon ' + K('icon') + '" src="' + blEsc(icon) + '" alt="Discord" width="28" height="28">' : '') +
                            '<span class="dr-shop-conn-name ' + K('name') + '">Discord</span>' +
                            '<span class="dr-shop-conn-sub ' + K('sub') + '">' + blEsc(BL_DISCORD_LABEL) + '</span>' +
                            '<span class="dr-shop-conn-arrow ' + K('arrow') + '">\u203a</span></a>'
                        : '') +
                '</div>';

            const old = document.querySelectorAll('[id^="dr-bl-"]');
            for (let i = 0; i < old.length; i += 1) {
                try { old[i].remove(); } catch (e) { }
            }

            const root = document.createElement('div');
            root.id = blRootId;
            root.setAttribute('data-dr', blToken);
            root.setAttribute('role', 'dialog');
            root.setAttribute('aria-modal', 'true');
            root.setAttribute('aria-label', "Draco's Hexium");
            root.innerHTML = '<style>' + css + '</style>' + html;
            document.body.appendChild(root);

            blCard = root;
            blExpect = {
                head: blNorm(headText),
                meta: blNorm(meta),
                reason: blNorm(reason ? 'Reason: ' + reason : ''),
                appeal: blNorm(canAppeal
                    ? 'You have permission to appeal. Make a ticket and staff will look at it.'
                    : 'You have no permission to appeal. This decision is final.'),
                canAppeal: canAppeal,
                logo: logo,
                word: blNorm('Draco\u2019s Hexium'),
            };
            blLockScroll(true);
            blLastRenderAt = Date.now();
            blStrictFails = 0;
        } finally {
            blRendering = false;
        }
    }

    function blIntact(useStyle) {
        const root = blCard;
        if (!root || !document.body.contains(root)) return false;
        if (!blExpect) return false;
        if (root.id !== blRootId) return false;
        if (root.getAttribute('data-dr') !== blToken) return false;
        if (!root.querySelector('style')) return false;

        const q = (s) => root.querySelector('.' + blK(s));
        const card = q('card');
        if (!card) return false;

        const head = q('head');
        if (!head || blNorm(head.textContent) !== blExpect.head) return false;

        const metaEl = q('meta');
        if (blExpect.meta) {
            if (!metaEl || blNorm(metaEl.textContent) !== blExpect.meta) return false;
        } else if (metaEl) return false;

        const reasonEl = q('reason');
        if (blExpect.reason) {
            if (!reasonEl || blNorm(reasonEl.textContent) !== blExpect.reason) return false;
        } else if (reasonEl) return false;

        const textEl = q('text');
        if (!textEl || blNorm(textEl.textContent) !== blExpect.appeal) return false;

        if (blExpect.logo) {
            const logoEl = q('logo');
            if (!logoEl) return false;
            if (logoEl.getAttribute('src') !== blExpect.logo) return false;
        } else {
            const wordEl = q('word');
            if (!wordEl || blNorm(wordEl.textContent) !== blExpect.word) return false;
        }

        if (blExpect.canAppeal) {
            const link = q('link');
            if (!link) return false;
            if (link.getAttribute('href') !== BL_DISCORD) return false;
            if (link.getAttribute('target') !== '_blank') return false;
        }

        if (useStyle !== false) {
            try {
                const cs = getComputedStyle(root);
                if (cs.display === 'none' || cs.visibility === 'hidden') return false;
                if (Number(cs.opacity) < 0.9) return false;
                if (cs.position !== 'fixed') return false;
            } catch (e) { }
        }

        return true;
    }

    function blRepair() {
        if (!blRecord || blRendering) return;
        const justRendered = Date.now() - blLastRenderAt < 600;
        if (justRendered) blStrictFails += 1;
        else blStrictFails = 0;
        const useStyle = blStrictFails < 4;
        if (blIntact(useStyle)) {
            try {
                if (blCard.getAttribute('style')) blCard.removeAttribute('style');
                if (blCard.hasAttribute('hidden')) blCard.removeAttribute('hidden');
                const card = blCard.querySelector('.' + blK('card'));
                if (card && card.getAttribute('style')) card.removeAttribute('style');
                if (document.body.lastElementChild !== blCard) document.body.appendChild(blCard);
                if (document.documentElement.style.overflow !== 'hidden') blLockScroll(true);
            } catch (e) { }
            return;
        }
        try {
            if (typeof logEvent === 'function') logEvent('blacklist card restored (DOM did not match the record)');
        } catch (e) { }
        blRender();
        blWatchDeep();
    }

    function blWatchDeep() {
        if (blDeepObserver) {
            try { blDeepObserver.disconnect(); } catch (e) { }
            blDeepObserver = null;
        }
        if (!blCard) return;
        try {
            blDeepObserver = new MutationObserver(() => {
                if (blRendering) return;
                try { blRepair(); } catch (e) { }
            });
            blDeepObserver.observe(blCard, {
                childList: true, subtree: true, characterData: true, attributes: true,
            });
        } catch (e) {
            blDeepObserver = null;
        }
    }

    function blGuardStart() {
        if (!blGuardTimer) {
            blGuardTimer = setInterval(() => {
                try { blRepair(); } catch (e) { }
            }, 400);
        }
        if (!blObserver) {
            try {
                blObserver = new MutationObserver(() => {
                    if (blRendering) return;
                    try { blRepair(); } catch (e) { }
                });
                blObserver.observe(document.body, { childList: true });
            } catch (e) {
                blObserver = null;
            }
        }
        blWatchDeep();
    }

    function blGuardStop() {
        if (blGuardTimer) clearInterval(blGuardTimer);
        blGuardTimer = null;
        if (blObserver) {
            try { blObserver.disconnect(); } catch (e) { }
            blObserver = null;
        }
        if (blDeepObserver) {
            try { blDeepObserver.disconnect(); } catch (e) { }
            blDeepObserver = null;
        }
    }

    function removeBlacklistCard() {
        blGuardStop();
        const roots = document.querySelectorAll('[id^="dr-bl-"]');
        for (let i = 0; i < roots.length; i += 1) {
            try { roots[i].remove(); } catch (e) { }
        }
        blCard = null;
        blRecord = null;
        blExpect = null;
        blToken = '';
        blRootId = '';
        blSig = '';
        blLockScroll(false);
    }

    function showBlacklistCard(rec) {
        if (!document.body) {
            setTimeout(() => { showBlacklistCard(rec); }, 120);
            return;
        }

        const sig = JSON.stringify(rec || {});
        blRecord = rec || null;
        if (blCard && document.body.contains(blCard) && sig === blSig && blIntact()) return;

        try { if (typeof clearAntiFlash === 'function') clearAntiFlash(); } catch (e) { }
        try {
            const loader = document.getElementById('dr-loader');
            if (loader) loader.remove();
        } catch (e) { }
        try { if (typeof logEvent === 'function') logEvent('blacklisted: ' + ((rec && (rec.id || rec.name)) || '')); } catch (e) { }

        blSig = sig;
        blRender();
        blGuardStart();
        if (!blIntact()) {
            /* one retry with a fresh token if the DOM was fought over mid-render */
            try { blRender(); } catch (e) { }
        }
    }

    try {
        const hook = {
            feed: function () { return BL_FEED; },
            list: function (force) { return blFetch(!!force); },
            hit: blacklistHit,
            check: function () {
                blBusy = false;
                const w = blIdentity();
                console.log('[blacklist] who', Array.from(w.ids), '| name', w.name || '(none)');
                return blacklistTick(true).then(function (r) {
                    console.log('[blacklist] result', r, '| feedOk', blFeedOk,
                        '| card', !!blCard, '| cached', (blCacheRead() || []).length);
                    return r;
                });
            },
            who: function () {
                const w = blIdentity();
                return { ids: Array.from(w.ids), name: w.name };
            },
            cached: function () { return blCacheRead() || []; },
            card: function () { return blCard; },
            shown: function () { return !!(blCard && document.body.contains(blCard)); },
            stop: function () { blacklistStop(); removeBlacklistCard(); },
        };
        window.__dracoBlacklist = hook;
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow) unsafeWindow.__dracoBlacklist = hook;
        } catch (e) { }
    } catch (e) { }
