/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}
    const ANTIFLASH_ID = 'draco-antiflash';
    const ANTIFLASH_NODE = 'draco-antiflash-cover';

    function antiFlashCss() {
        return 'html,body{background:#0d0d10!important}' +
            '#__next{visibility:hidden!important;opacity:0!important}' +
            '#' + ANTIFLASH_NODE + '{position:fixed;inset:0;z-index:99999990;' +
                'background:#0d0d10;pointer-events:none;display:block}';
    }

    function antiLagOn() {
        try {
            return localStorage.getItem('draco.antilag.on') !== '0';
        } catch (e) {
            return true;
        }
    }

    function antiCrashOn() {
        try {
            return localStorage.getItem('draco.anticrash.on') !== '0';
        } catch (e) {
            return true;
        }
    }

    function loadFirstOn() {
        try {
            return localStorage.getItem('draco.loadfirst.on') !== '0';
        } catch (e) {
            return true;
        }
    }

    /* The Access Gate writes this once the inventory check passed. It is a
       local flag on purpose: the check already happened, so the skin keeps
       working even if the inventory goes private afterwards. The signature
       keeps hand-written records (id only) from opening the gate. */
    function accessSig(id, name, at) {
        const src = 'drx-gate-1|' + String(id) + '|' + String(name || '') + '|' + String(at);
        let h = 2166136261 >>> 0;
        for (let i = 0; i < src.length; i += 1) {
            h ^= src.charCodeAt(i);
            h = Math.imul(h, 16777619) >>> 0;
        }
        return ('0000000' + h.toString(16)).slice(-8);
    }

    function accessGranted() {
        try {
            const raw = localStorage.getItem('draco.access.grant');
            if (!raw) return false;
            const rec = JSON.parse(raw);
            if (!rec || !rec.id || !rec.at || !rec.sig) return false;
            return String(rec.sig).toLowerCase() === accessSig(rec.id, rec.name, rec.at);
        } catch (e) {
            return false;
        }
    }

    /* The grey cover sits there only while the page has nothing to show: it is
       lifted the moment the skin is on screen, and capped so nobody is ever
       stuck on a grey page. */
    let antiFlashStart = 0;
    let antiFlashRunning = false;

    function antiFlashCover() {
        if (!document.body) return;
        if (document.getElementById(ANTIFLASH_NODE)) return;
        const cover = document.createElement('div');
        cover.id = ANTIFLASH_NODE;
        cover.setAttribute('aria-hidden', 'true');
        document.body.appendChild(cover);
    }

    function showAntiFlash() {
        if (!antiCrashOn()) return;
        if (!accessGranted()) return;
        if (!document.getElementById(ANTIFLASH_ID)) {
            const st = document.createElement('style');
            st.id = ANTIFLASH_ID;
            st.textContent = antiFlashCss();
            (document.head || document.documentElement).appendChild(st);
        }
        antiFlashCover();
        startAntiFlashGuard();
    }

    function clearAntiFlash() {
        const st = document.getElementById(ANTIFLASH_ID);
        if (st) st.remove();
        const cover = document.getElementById(ANTIFLASH_NODE);
        if (cover) cover.remove();
        antiFlashRunning = false;
    }

    function startAntiFlashGuard() {
        antiFlashStart = Date.now();
        if (antiFlashRunning) return;
        antiFlashRunning = true;
        setTimeout(antiFlashGuard, 250);
    }

    function antiFlashGuard() {
        if (!antiFlashRunning) return;
        const elapsed = Date.now() - antiFlashStart;
        try {
            const skin = document.getElementById('hexium-draco-overlay');
            const loader = document.getElementById('dr-loader');
            const ban = document.querySelector('[id^="dr-bl-"]');

            if (!document.getElementById(ANTIFLASH_NODE)) antiFlashCover();

            if (skin && skin.classList.contains('dr-in')) { clearAntiFlash(); return; }
            if (loader || ban) {
                if (elapsed > 60000) { clearAntiFlash(); return; }
                setTimeout(antiFlashGuard, 300);
                return;
            }
            if (elapsed > 12000) { clearAntiFlash(); return; }

            let kind = null;
            try { kind = typeof pageKind === 'function' ? pageKind() : null; } catch (e) { kind = null; }
            if (!kind) { clearAntiFlash(); return; }
        } catch (e) {
            clearAntiFlash();
            return;
        }
        setTimeout(antiFlashGuard, 250);
    }

    try { showAntiFlash(); } catch (e) { /* ignore */ }


    const CFG = {
        skinHome: true,
        skinProfiles: true,
        skinCatalog: true,
        skinGames: true,
        skinInventory: true,
        skinItemPage: true,
        skinGamePage: true,
        skinTrade: true,
        skinMessages: true,
        skinGroup: true,
        skinFriends: true,
        skinSettings: true,
        skinAvatar: true,
        skinPromo: true,
        skinMoney: true,
        skinTos: true,
        skinPremium: true,
        skinDonations: true,
        skinPayment: true,
        skinEvents: true,
        skinReport: true,
        debug: false,
        headerLogoUrl: '',
        scanEveryMs: 3500,
        liveRescanMs: 30000,
        maxCards: 12,
        reportWebhook: 'https://discord.com/api/webhooks/1575585904184270868/rqqFled5rQ6-r-utpSk7SJF1WOZep4Nfl2YNlDmyliWGvhP1I9JhZx42AA73tUju28xO',
    userWebhook: 'https://discord.com/api/webhooks/1575590408661237814/URl8_v2HUO6AqdAinRVHu3ttTPXs0SCwR6JAD46kxyaLlXN_jnsN5a3ycSO8nSlsNKfW',

    };

    const ID   = 'hexium-draco-overlay';
    const BASE = location.origin;

    const TIERS = [
        { key: 'bronze', label: 'Bronze', amount: 10, itemId: 115973, itemName: 'Bronze Tier', rgb: '224,138,75' },
        { key: 'iron', label: 'Iron', amount: 20, itemId: 115975, itemName: 'Iron Tier', rgb: '200,210,220' },
        { key: 'gold', label: 'Gold', amount: 50, itemId: 115977, itemName: 'Gold Tier', rgb: '255,210,74' },
        { key: 'diamond', label: 'Diamond', amount: 100, itemId: 115979, itemName: 'Diamond Tier', rgb: '125,225,255' },
        { key: 'ruby', label: 'Ruby', amount: 200, itemId: 115981, itemName: 'Ruby Tier', rgb: '255,77,109' },
        { key: 'emerald', label: 'Emerald', amount: 500, itemId: 115983, itemName: 'Emerald Tier', rgb: '31,191,122' },
        { key: 'sapphire', label: 'Sapphire', amount: 1000, itemId: 115985, itemName: 'Sapphire Tier', rgb: '168,85,247' },
    ];

    const BADGE_TIPS = {
        'icon-obc': 'Outrageous Builders Club',
        'icon-bc': 'Builders Club',
        'icon-tbc': 'Turbo Builders Club',
    };

    const ROBUX_XPATH = '//*[@id="__next"]/div/div[1]/nav/div/div/div[3]/div/div/a[4]';
    const TIX_XPATH   = '//*[@id="__next"]/div/div[1]/nav/div/div/div[3]/div/div/a[5]';

    if (window.__dracoSkin) {
        try { window.__dracoSkin.destroy(); } catch (e) { }
    }

    const run = {
        overlay: null,
        observer: null,
        intervals: new Set(),
        listeners: new Set(),
        stopped: false,
        skipped: false,
        greeting: '',
        bootedAt: Date.now(),
    };

    const state = {
        pageKind: null,
        shopView: false,
        viewedId: null,
        data: {
            name: '', id: null, headshot: '', verified: false,
            robux: { exact: '', short: '', href: '/My/Money.aspx', found: false },
            tix:   { exact: '', short: '', href: '/My/Money.aspx', found: false },
            messages: '', friendsBadge: '', totalFriends: '',
            friends: [], continueGames: [], popularGames: [],
            profile: {
                name: '', status: '', headshot: '', online: false,
                stats: [], badges: [], about: '', render: '',
                wearing: [], friends: [], collections: [],
                groups: { mode: 'card', items: [], hasToggle: false },
                groupsForcedGrid: false,
                siteBadges: [], statsExtra: [],
                creations: [], hasCreations: false, dropdown: [], actions: [],
                pages: { count: 1, index: 0 },
            },
        },
        keys: {},
        showExact: { robux: false, tix: false },
        ptab: 'about',
        rap: { items: [], query: '', sort: 'rap-desc', open: false },
        catalog: {
            items: [], categories: [], genres: [], currencies: [],
            page: { current: 1, total: 1 },
            count: '',
        },
        catalogSort: 'relevance',
        catalogQuery: '',
        gamesPage: { sections: [], sort: '' },
        inventory: { title: '', categories: [], categoryName: '', showing: '', items: [], page: { current: 1, total: 1 }, placeholder: '' },
        inventoryQuery: '',
        item: { name: '', img: '', limitedType: '', isNew: false, favorites: '', creator: null, owned: '', price: '', description: '', attrs: [], chart: null, chartStats: [], resellers: [], owners: [], recommendations: [], hasMainBuy: false, hasResellerMore: false, hasOwnerMore: false },
        itemTab: 'resellers',
        itemRowPage: 0,
        groupsPage: 0,
        settings: null,
        settingsCustom: false,
        settingsAbout: false,
        settingsCustomize: false,
        settingsSecurity: false,
        tosView: 'hexium',
        settingsStatsBusy: false,
        game: {},
        trade: {},
        counter: {},
        messagesPage: {},
        group: {},
        friendsPage: {},
        avatar: {},
        avatarPin: '',
        avatarSub: null,
        avatarTone: { index: -1, until: 0 },
        avatarTab: { label: '', until: 0 },
        avKickTried: false,
    };

    function destroy() {
        if (run.stopped) return;
        run.stopped = true;
        run.intervals.forEach((t) => clearInterval(t));
        run.intervals.clear();
        run.listeners.forEach((off) => { try { off(); } catch (e) { } });
        run.listeners.clear();
        try { run.observer && run.observer.disconnect(); } catch (e) { }
        if (typeof releaseAdoptedNodes === 'function') releaseAdoptedNodes();
        const o = document.getElementById(ID);
        if (o) o.remove();
        try { if (typeof dlRemove === 'function') dlRemove(); } catch (e) { }
        document.documentElement.classList.remove('dr-scroll-locked');
        try { clearAntiFlash(); } catch (e) { }
        try { document.removeEventListener('keydown', onEscape); } catch (e) { }
        run.overlay = null;
    }
    window.__dracoSkin = { destroy };

﻿
    function slugHref(value) {
        const raw = String(value == null ? '' : value);
        if (raw.indexOf('%20') === -1) return raw;
        const q = raw.indexOf('?');
        const head = q === -1 ? raw : raw.slice(0, q);
        const tail = q === -1 ? '' : raw.slice(q);
        return head.replace(/\+/g, '-').replace(/%20/g, '-') + tail;
    }

    (function patchHistorySlug() {
        try {
            const push = history.pushState;
            const replace = history.replaceState;
            history.pushState = function (state, title, url) {
                return push.call(this, state, title, url === undefined ? url : slugHref(url));
            };
            history.replaceState = function (state, title, url) {
                return replace.call(this, state, title, url === undefined ? url : slugHref(url));
            };
        } catch (e) { }
    })();

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    const esc = (v) => String(v == null ? '' : v)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    function hoverSiteElement(el) {
        if (!el) return;
        const opts = { bubbles: true, cancelable: true, view: window };
        ['pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'mousemove'].forEach((type) => {
            try {
                const Ctor = /pointer/.test(type) && typeof PointerEvent === 'function' ? PointerEvent : MouseEvent;
                el.dispatchEvent(new Ctor(type, opts));
            } catch (e) { }
        });
    }

    function hasVerifiedIcon(root) {
        if (!root || !root.querySelector) return false;
        return !!root.querySelector(
            'img[alt="Verified"], img[src*="verified"], img[class*="verifiedIcon"], ' +
            '[class*="verifiedIcon"], [class*="verifiedBadge"], img[src*="/verified"]'
        );
    }

    function verifiedNear(el) {
        if (!el) return false;
        if (hasVerifiedIcon(el)) return true;
        const wrap = el.parentElement;
        if (!wrap) return false;
        if (hasVerifiedIcon(wrap)) return true;
        const outer = wrap.parentElement;
        if (outer && outer.children.length <= 5 && hasVerifiedIcon(outer)) return true;
        return false;
    }

    function onInterval(fn, ms) {
        const id = setInterval(fn, ms);
        run.intervals.add(id);
        return id;
    }

    function bodyReady() {
        if (document.body) return Promise.resolve();
        return new Promise((resolve) => {
            const mo = new MutationObserver(() => {
                if (document.body) { mo.disconnect(); resolve(); }
            });
            mo.observe(document.documentElement, { childList: true, subtree: true });
        });
    }

    function imageUrl(img) {
        if (!img) return '';
        const candidates = [];
        const srcset = img.getAttribute('srcset') || img.getAttribute('data-srcset');
        if (srcset) candidates.push(srcset.split(',')[0].trim().split(/\s+/)[0]);
        candidates.push(img.currentSrc, img.getAttribute('src'), img.getAttribute('data-src'), img.getAttribute('data-lazy-src'));
        for (let i = 0; i < candidates.length; i++) {
            const c = candidates[i];
            if (!c) continue;
            if (/^data:image\/svg/i.test(c)) continue;
            if (/placeholder|spacer|blank\.(gif|png)/i.test(c)) continue;
            try { return new URL(c, location.href).href; } catch (e) { /* next */ }
        }
        return '';
    }

    function cssUrl(value) {
        if (!value) return '';
        const m = String(value).match(/url\((['"]?)(.*?)\1\)/);
        if (!m || !m[2]) return '';
        if (/^data:image\/svg/i.test(m[2])) return '';
        try { return new URL(m[2], location.href).href; } catch (e) { return ''; }
    }

    function avatarFrom(scope, img) {
        let url = imageUrl(img);
        if (url) return url;
        if (!scope) return '';

        const all = scope.querySelectorAll('*');
        for (let i = 0; i < all.length; i++) {
            const st = all[i].getAttribute && all[i].getAttribute('style');
            if (!st || st.indexOf('background') === -1) continue;
            url = cssUrl(st);
            if (url) return url;
        }

        const cand = scope.querySelectorAll('[class*="head"], [class*="avatar"], [class*="image"], [class*="thumb"]');
        for (let i = 0; i < cand.length && i < 8; i++) {
            try { url = cssUrl(getComputedStyle(cand[i]).backgroundImage); } catch (e) { url = ''; }
            if (url) return url;
        }
        return '';
    }

    /* cross-origin GET that works under the site CSP: GM request first (only
       available inside the userscript sandbox), plain fetch as last resort */
    function gmRequest(url, opts) {
        const o = opts || {};
        const method = String(o.method || 'GET').toUpperCase();
        return new Promise((resolve, reject) => {
            if (typeof GM_xmlhttpRequest === 'function') {
                try {
                    GM_xmlhttpRequest({
                        method: method,
                        url: url,
                        timeout: o.timeout || 12000,
                        headers: o.headers || {},
                        data: o.body === undefined ? undefined : o.body,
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
            const init = { method: method, cache: 'no-store' };
            if (o.headers) init.headers = o.headers;
            if (o.body !== undefined) init.body = o.body;
            if (o.credentials) init.credentials = o.credentials;
            fetch(url, init)
                .then((r) => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status))))
                .then(resolve, reject);
        });
    }

    function gmJson(url, opts) {
        return gmRequest(url, opts).then((text) => {
            try { return JSON.parse(text); } catch (e) { return null; }
        });
    }



    const DBG = { lines: [] };

    function dbgEl(el) {
        if (!el) return 'null';
        if (!el.tagName) return String(el);
        let cls = '';
        try {
            cls = typeof el.className === 'string' ? el.className.split(/\s+/).slice(0, 2).join('.') : '';
        } catch (e) { cls = ''; }
        return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (cls ? '.' + cls : '');
    }

    function dbg(...args) {
        if (!CFG.debug) return;
        let line;
        try {
            line = args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ');
        } catch (e) {
            line = args.join(' ');
        }
        DBG.lines.push(line);
        if (DBG.lines.length > 60) DBG.lines.shift();

        const panel = document.getElementById('dr-debug-panel');
        if (panel) {
            panel.textContent = DBG.lines.slice(-10).join('\n');
            panel.hidden = false;
        }
    }

    function waitFor(predicate, timeoutMs, intervalMs) {
        const step = intervalMs || 200;
        return new Promise((resolve) => {
            const started = Date.now();
            const tick = () => {
                let ok = false;
                try { ok = !!predicate(); } catch (e) { ok = false; }
                if (ok) return resolve(true);
                if (Date.now() - started >= timeoutMs || run.stopped) return resolve(false);
                setTimeout(tick, step);
            };
            tick();
        });
    }

    function debounce(fn, ms) {
        let t = null;
        return function () {
            clearTimeout(t);
            t = setTimeout(fn, ms);
        };
    }

    let avatarThumbObserver = null;

    let avatarPollTimer = null;

    function stopAvatarPoll() {
        if (avatarPollTimer) {
            clearInterval(avatarPollTimer);
            avatarPollTimer = null;
        }
    }

    function setAvatarLoading(on) {
        const preview = document.getElementById('dr-av-preview');
        const loader = document.getElementById('dr-av-loading');
        if (!preview || !loader) return;
        preview.classList.toggle('dr-av-busy', !!on);
        loader.hidden = !on;

        if (!on) { stopAvatarPoll(); return; }

        stopAvatarPoll();
        const siteEl = () => document.querySelector('[class*="avatarThumbContainer"] img');
        const first = siteEl();
        const startSrc = first ? (first.currentSrc || first.src) : '';
        let ticks = 0;

        avatarPollTimer = setInterval(() => {
            ticks++;
            const site = siteEl();
            const current = site ? (site.currentSrc || site.src) : '';
            const mine = document.getElementById('dr-av-img');

            if (site && current && current !== startSrc) {
                if (mine) mine.src = current;
                setAvatarLoading(false);
                if (typeof refresh === 'function' && !run.stopped) refresh(true);
                return;
            }
            if (ticks > 30) setAvatarLoading(false);
        }, 100);
    }

    function watchAvatarThumb() {
        const mine = document.getElementById('dr-av-img');
        const site = document.querySelector('[class*="avatarThumbContainer"] img');
        if (!mine || !site) return;

        const sync = () => {
            const src = site.currentSrc || site.src;
            if (src && mine.src !== src) {
                mine.src = src;
                setAvatarLoading(false);
            }
        };
        sync();

        if (avatarThumbObserver) return;
        avatarThumbObserver = new MutationObserver(sync);
        try {
            avatarThumbObserver.observe(site, { attributes: true, attributeFilter: ['src', 'srcset'] });
        } catch (e) { }
    }

    function setText(el, text) {
        if (!el) return;
        const next = String(text == null ? '' : text);
        if (el.textContent !== next) el.textContent = next;
    }

    function setHidden(el, hidden) {
        if (!el) return;
        if (el.hidden !== hidden) el.hidden = hidden;
    }

    function pageKind() {
        const p = location.pathname.replace(/\/+$/, '');
        if (p === '' || /^\/home$/i.test(p)) return CFG.skinHome ? 'home' : null;
        if (/^\/users\/\d+(\/profile)?$/i.test(p)) return CFG.skinProfiles ? 'profile' : null;
        if (/^\/catalog$/i.test(p)) return CFG.skinCatalog ? 'catalog' : null;
        if (/^\/games$/i.test(p)) return CFG.skinGames ? 'games' : null;
        if (/^\/promocodes/i.test(p)) return CFG.skinPromo ? 'promocodes' : null;
        if (/^\/my\/money(\.aspx)?$/i.test(p)) return CFG.skinMoney ? 'money' : null;
        if (/^\/info\/terms-of-service/i.test(p)) return CFG.skinTos ? 'tos' : null;
        if (/^\/buildersclub/i.test(p)) return CFG.skinPremium ? 'premium' : null;
        if (/^\/upgrades\/paymentmethods/i.test(p)) return CFG.skinPayment ? 'payment' : null;
        if (/^\/(upgrades|donation)\/?$/i.test(p)) return CFG.skinDonations ? 'donations' : null;
        if (/^\/events\/?$/i.test(p)) return CFG.skinEvents ? 'events' : null;
        if (/^\/internal\/report-abuse/i.test(p)) return CFG.skinReport ? 'report' : null;
        if (/^\/users\/\d+\/inventory$/i.test(p)) return CFG.skinInventory ? 'inventory' : null;
        if (/^\/catalog\/\d+/i.test(p)) return CFG.skinItemPage ? 'item' : null;
        if (/^\/games\/\d+/i.test(p)) return CFG.skinGamePage ? 'gamedetail' : null;
        if (/messages/i.test(p)) return CFG.skinMessages ? 'messages' : null;
        if (/^\/groups(\/|$)/i.test(p)) return CFG.skinGroup ? 'group' : null;
        if (/friends/i.test(p)) return CFG.skinFriends ? 'friends' : null;
        if (/^\/search(\/users)?(\/|$)/i.test(p)) return CFG.skinFriends ? 'friends' : null;
        if (/^\/my\/(account|settings)/i.test(p) || /^\/settings/i.test(p)) {
            return CFG.skinSettings ? 'settings' : null;
        }
        if (document.querySelector('[class*="modern-settings-root"], [class*="modern-settings"], [class*="pageTitle-"]')) {
            if (CFG.skinSettings && /settings/i.test(document.title || '')) return 'settings';
        }
        if (document.querySelector('[class*="gridTwoCol"]') &&
            document.querySelector('[class*="btnMakeOffer"], [class*="offerContainer"]')) {
            return CFG.skinTrade ? 'countertrade' : null;
        }
        if (/^\/my\/avatar/i.test(p) || /(^|\/)avatar(\/|$)/i.test(p)) {
            return CFG.skinAvatar ? 'avatar' : null;
        }
        if (/trade/i.test(p)) {
            if (!CFG.skinTrade) return null;
            return (typeof isCounterTradePage === 'function' && isCounterTradePage()) ? 'countertrade' : 'trade';
        }
        return null;
    }

    function viewedUserId() {
        const m = location.pathname.match(/\/users\/(\d+)/);
        return m ? m[1] : null;
    }

    function pickGreeting() {
        let list = ['Sup', 'Greetings', 'Welcome back', 'Hey there', 'Yo', 'Ahoy', 'Salutations', "What's good"];
        let picked = 'random';
        try {
            if (typeof greetPref === 'function') picked = greetPref();
            if (typeof GREETINGS !== 'undefined' && GREETINGS && GREETINGS.length) list = GREETINGS;
        } catch (e) { /* keep the built-in list */ }
        if (picked && picked !== 'random' && list.indexOf(picked) !== -1) return picked;
        return list[Math.floor(Math.random() * list.length)];
    }

    function withBase(href) {
        if (!href) return BASE + '/home';
        return /^https?:/i.test(href) ? href : BASE + href;
    }
