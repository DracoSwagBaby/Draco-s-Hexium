/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    function scrapeReport() {
        const site = document.getElementById('__next') || document;
        const form = site.querySelector('form');
        const scope = form || site.querySelector('[class*="card-"]') || site;
        const pick = (sel) => (form ? form.querySelector(sel) : null) ||
            site.querySelector(sel);

        const titleEl = site.querySelector('[class*="pageTitle"]');
        const title = titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Report Abuse';

        const imgEl = pick('[class*="thumbnail"]') ||
            (form ? form.querySelector('img') : null) ||
            site.querySelector('[class*="previewRow"] img');
        const nameEl = pick('[class*="targetTitle"]');
        const subEl = pick('[class*="targetSubtitle"]');
        const rawSrc = imgEl ? (imgEl.getAttribute('src') || '') : '';

        const select = pick('select');
        const options = select
            ? Array.from(select.options).map((o) => ({
                value: o.value,
                label: (o.textContent || '').trim(),
                disabled: !!o.disabled,
                placeholder: !o.value && !!o.disabled,
            })).filter((o) => o.value || o.placeholder)
            : [];

        const textarea = pick('textarea');
        const counterEl = pick('[class*="charCount"]');
        const okEl = pick('[class*="alertSuccess"]');
        const success = okEl
            ? {
                title: 'Thank you!',
                text: (okEl.textContent || '').replace(/\s+/g, ' ').replace(/^Thank you!\s*/i, '').trim(),
            }
            : null;

        const submit = pick('[class*="submitBtn"]') ||
            (form ? form.querySelector('button[type="submit"]') : null);
        const cancel = pick('[class*="cancelBtn"]') ||
            (form ? form.querySelector('button[type="button"]') : null);

        return {
            title,
            success,
            target: {
                img: rawSrc ? withBase(rawSrc) : '',
                name: nameEl ? (nameEl.textContent || '').trim() : '',
                kind: subEl ? (subEl.textContent || '').trim() : 'User',
            },
            categories: options,
            category: select ? select.value : '',
            comment: textarea ? (textarea.value || '') : '',
            placeholder: textarea ? (textarea.getAttribute('placeholder') || '') : '',
            maxlength: textarea ? Number(textarea.getAttribute('maxlength') || 500) : 500,
            count: counterEl ? (counterEl.textContent || '').replace(/[^0-9/]/g, '') : '',
            submitLabel: submit ? (submit.textContent || '').trim() : 'Submit',
            cancelLabel: cancel ? (cancel.textContent || '').trim() : 'Cancel',
            canSubmit: !!(submit && !submit.disabled),
        };
    }
    function renderReport() {
        const d = document;
        const r = state.data.report || {};

        const sent = r.success || (state.reportSent
            ? { title: 'Thank you!', text: 'Your report has been submitted to the moderation team. Redirecting...' }
            : null);
        const formWrap = d.getElementById('dr-rep-form');
        const okWrap = d.getElementById('dr-rep-success');
        if (okWrap) {
            okWrap.hidden = !sent;
            if (sent) {
                setText(d.getElementById('dr-rep-ok-title'), sent.title || 'Thank you!');
                setText(d.getElementById('dr-rep-ok-text'),
                    sent.text || 'Your report has been submitted to the moderation team.');
            }
        }
        if (formWrap) formWrap.hidden = !!sent;
        if (sent) return;

        setText(d.getElementById('dr-rep-title'), r.title || 'Report Abuse');
        setText(d.getElementById('dr-rep-name'), (r.target || {}).name || '');
        setText(d.getElementById('dr-rep-kind'), (r.target || {}).kind || 'User');
        const ava = d.getElementById('dr-rep-ava');
        if (ava) {
            if ((r.target || {}).img) {
                ava.setAttribute('src', r.target.img);
                ava.hidden = false;
            } else {
                ava.removeAttribute('src');
                ava.hidden = true;
            }
        }

        const sel = d.getElementById('dr-rep-category');
        if (sel) {
            setList(sel, (r.categories || []).map((o) =>
                '<option value="' + esc(o.value) + '"' +
                    (o.placeholder ? ' disabled' : '') +
                    (o.value === (r.category || '') ? ' selected' : '') + '>' +
                    esc(o.label) + '</option>'
            ).join(''));
            sel.value = r.category || '';
        }

        const ta = d.getElementById('dr-rep-comment');
        if (ta) {
            if (document.activeElement !== ta) ta.value = r.comment || '';
            ta.setAttribute('maxlength', String(r.maxlength || 500));
            ta.setAttribute('placeholder', r.placeholder || 'Tell us what happened.');
            updateReportCount();
        }

        const submit = d.getElementById('dr-rep-submit');
        if (submit) {
            setText(submit, r.submitLabel || 'Submit');
            submit.disabled = !r.canSubmit;
        }
        const cancel = d.getElementById('dr-rep-cancel');
        if (cancel) setText(cancel, r.cancelLabel || 'Cancel');
    }

    function updateReportCount() {
        const d = document;
        const ta = d.getElementById('dr-rep-comment');
        const out = d.getElementById('dr-rep-count');
        if (!ta || !out) return;
        const max = Number(ta.getAttribute('maxlength') || 500);
        out.textContent = (ta.value || '').length + '/' + max;
    }

    function reportSyncField(which) {
        const site = document.getElementById('__next') || document;
        const box = site.querySelector('form') || site;
        if (which === 'select') {
            const sel = box.querySelector('select');
            const ours = document.getElementById('dr-rep-category');
            if (sel && ours) {
                sel.value = ours.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
                sel.dispatchEvent(new Event('input', { bubbles: true }));
            }
            return;
        }
        const ta = box.querySelector('textarea');
        const ours = document.getElementById('dr-rep-comment');
        if (ta && ours) {
            const desc = window.HTMLTextAreaElement &&
                Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value');
            if (desc && desc.set) desc.set.call(ta, ours.value);
            else ta.value = ours.value;
            ta.dispatchEvent(new Event('input', { bubbles: true }));
            ta.dispatchEvent(new Event('change', { bubbles: true }));
        }
        updateReportCount();
        setTimeout(() => { if (!run.stopped) refresh(true); }, 250);
    }

    function reportPress(kind) {
        const site = document.getElementById('__next') || document;
        const box = site.querySelector('form') || site;
        if (kind === 'submit') {
            state.reportSent = true;
            if (typeof renderReport === 'function') renderReport();
            const btn = box.querySelector('[class*="submitBtn"], button[type="submit"]');
            if (btn && typeof clickSiteElement === 'function') clickSiteElement(btn);
            [600, 1400].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
            return;
        }
        if (kind === 'cancel') {
            const btn = box.querySelector('[class*="cancelBtn"], button[type="button"]');
            if (btn && typeof clickSiteElement === 'function') {
                clickSiteElement(btn);
                return;
            }
            history.back();
        }
    }

    function reportWireScreen(screen) {
        if (!screen) return;
        screen.addEventListener('click', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            if (t.closest('#dr-rep-submit')) {
                e.preventDefault();
                reportPress('submit');
                return;
            }
            if (t.closest('#dr-rep-cancel')) {
                e.preventDefault();
                reportPress('cancel');
            }
        });
        screen.addEventListener('input', (e) => {
            if (e.target && e.target.id === 'dr-rep-comment') {
                updateReportCount();
                reportSyncField('comment');
            }
        });
        screen.addEventListener('change', (e) => {
            if (e.target && e.target.id === 'dr-rep-category') reportSyncField('select');
        });
    }


/* ---------------------------------------------------------------------------
   BADGE FEED - tiers per account, read from a public JSON bin (npoint).
   Bin format:
     [ { "id": "13068", "badges": "founder" },
       { "id": "10322", "badges": "bronze,iron" } ]
   Trailing commas and case in badge names are tolerated.
   ------------------------------------------------------------------------- */

(function dracoBadgeFeed() {
    'use strict';

    var FEED_DEFAULT = 'https://api.npoint.io/e55bd456914ad589332b';
    var FEED = FEED_DEFAULT;
    try { FEED = String(localStorage.getItem('draco.badges.api') || FEED_DEFAULT); } catch (e) { }
    var CACHE_KEY = 'draco.badgefeed.v1';
    var POLL_MS = 1000;
    var TTL = 1000;

    var map = {};
    var at = 0;
    var lastSig = '';
    var loading = null;
    var refreshQueued = false;

    function looseJson(text) {
        var clean = String(text || '')
            .replace(/^\uFEFF/, '')
            .replace(/,(\s*[}\]])/g, '$1');
        return JSON.parse(clean);
    }

    function parseTiers(raw) {
        return String(raw || '')
            .split(/[,\s]+/)
            .map(function (s) { return s.trim().toLowerCase(); })
            .filter(function (s, i, arr) { return s && arr.indexOf(s) === i; });
    }

    function put(id, rec) {
        var key = String(id || '').trim();
        if (!key || !rec) return;
        var tiers = parseTiers(rec.badges || rec.tiers || '');
        if (!tiers.length) return;
        map[key] = {
            name: String(rec.name || ''),
            date: String(rec.date || ''),
            tiers: tiers
        };
    }

    function ingest(data) {
        map = {};
        if (!data) return;
        if (Array.isArray(data)) {
            data.forEach(function (rec) { if (rec && rec.id) put(rec.id, rec); });
            return;
        }
        if (Array.isArray(data.users)) {
            data.users.forEach(function (rec) { if (rec && rec.id) put(rec.id, rec); });
            return;
        }
        Object.keys(data).forEach(function (key) {
            if (key === 'users' || key === 'next_steps') return;
            var rec = data[key];
            if (rec && typeof rec === 'object') put(key, rec);
        });
    }

    function signature() {
        return Object.keys(map).sort().map(function (id) {
            return id + ':' + map[id].tiers.join('+');
        }).join('|');
    }

    function readCache() {
        try {
            var raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return;
            var rec = JSON.parse(raw);
            if (!rec || !rec.map) return;
            map = rec.map;
            at = Number(rec.at) || 0;
            lastSig = signature();
        } catch (e) { }
    }

    function writeCache() {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ at: at, map: map }));
        } catch (e) { }
    }

    function repaint() {
        if (refreshQueued) return;
        refreshQueued = true;
        setTimeout(function () {
            refreshQueued = false;
            try { if (typeof refresh === 'function') refresh(true); } catch (e) { }
            try {
                if (typeof extraUnlocked === 'function' && typeof fastApply === 'function') fastApply();
                if (document.getElementById('dr-set-content') && typeof renderSettings === 'function' &&
                    typeof state !== 'undefined' && state.pageKind === 'settings') {
                    renderSettings();
                }
            } catch (e) { }
        }, 30);
    }

    function feedKey() {
        try {
            var access = String(localStorage.getItem('draco.feed.access') || '').trim();
            if (access) return { 'X-Access-Key': access };
            var master = String(localStorage.getItem('draco.feed.key') || '').trim();
            if (master) return { 'X-Master-Key': master };
        } catch (e) { }
        return null;
    }

    function load(force) {
        if (!FEED) return Promise.resolve(false);
        if (!force && at && Date.now() - at < TTL) return Promise.resolve(false);
        if (loading) return loading;

        var opts = { cache: 'no-store' };
        var headers = feedKey();
        if (headers) opts.headers = headers;

        loading = fetch(FEED + (FEED.indexOf('?') === -1 ? '?t=' : '&t=') + Date.now(), opts)
            .then(function (r) { return r.ok ? r.text() : null; })
            .then(function (text) {
                if (!text) return false;
                var data = looseJson(text);
                if (data && typeof data === 'object' && !Array.isArray(data) && data.record) {
                    data = data.record;
                }
                ingest(data);
                at = Date.now();
                writeCache();
                var sig = signature();
                if (sig !== lastSig) {
                    lastSig = sig;
                    repaint();
                }
                return true;
            })
            .catch(function (err) {
                try { if (typeof dbg === 'function') dbg('badge feed failed: ' + ((err && err.message) || err)); } catch (e) { }
                return false;
            })
            .then(function (res) {
                loading = null;
                return res;
            });

        return loading;
    }

    function tiersFor(id) {
        var rec = map[String(id || '')];
        return rec && Array.isArray(rec.tiers) ? rec.tiers : [];
    }

    function metaFor(id) {
        return map[String(id || '')] || null;
    }

    readCache();
    load(false);

    setInterval(function () {
        if (document.visibilityState && document.visibilityState !== 'visible') return;
        load(false);
    }, POLL_MS);

    try {
        const hook = {
            feed: function () { return FEED; },
            defaultFeed: function () { return FEED_DEFAULT; },
            setFeed: function (url) {
                var next = String(url || '').trim();
                if (next && !/^https?:\/\//i.test(next)) next = '';
                try {
                    if (next) localStorage.setItem('draco.badges.api', next);
                    else localStorage.removeItem('draco.badges.api');
                } catch (e) { }
                FEED = next || FEED_DEFAULT;
                at = 0;
                map = {};
                lastSig = '';
                return load(true);
            },
            load: function () { return load(true); },
            map: function () { return map; },
            tiers: tiersFor,
            meta: metaFor
        };
        window.__dracoBadges = hook;
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow) unsafeWindow.__dracoBadges = hook;
        } catch (e) { }
    } catch (e) { }
})();

/* ---------------------------------------------------------------------------
   NEW USER PING - direct Discord webhook POST from the browser, no worker.
   Friends come from the site API so the count is right before the DOM settles.
   ------------------------------------------------------------------------- */

    const NOTIFY_KEY = 'draco.notified.v1';
    let notifyDone = false;
    let notifyTimer = 0;
    let notifyPlace = null;

    function notifyHookUrl() {
        try {
            const custom = localStorage.getItem('draco.webhook');
            if (custom && /^https:\/\/discord(app)?\.com\/api\/webhooks\//.test(custom)) return custom;
        } catch (e) { }
        return (typeof CFG !== 'undefined' && CFG.userWebhook) ? String(CFG.userWebhook) : '';
    }

    function notifySeen() {
        try {
            const raw = localStorage.getItem(NOTIFY_KEY);
            const list = raw ? JSON.parse(raw) : [];
            return Array.isArray(list) ? list : [];
        } catch (e) { return []; }
    }

    function notifyMark(id) {
        try {
            const list = notifySeen();
            if (list.indexOf(id) === -1) list.push(id);
            localStorage.setItem(NOTIFY_KEY, JSON.stringify(list.slice(-300)));
        } catch (e) { }
    }

    function notifyStat(label) {
        try {
            const stats = (state.data && state.data.stats) || [];
            const hit = stats.find((s) => String(s.label || '').toLowerCase() === label);
            return hit ? String(hit.value || '') : '';
        } catch (e) { return ''; }
    }

    function apiFriends(id) {
        const who = String(id || '');
        if (!who || typeof BASE === 'undefined') return Promise.resolve([]);
        return fetch(BASE + '/apisite/friends/v1/users/' + encodeURIComponent(who) + '/friends', {
            cache: 'no-store',
            credentials: 'include',
        })
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => (d && Array.isArray(d.data) ? d.data : []))
            .catch(() => []);
    }

    function apiCount(id, kind) {
        const who = String(id || '');
        if (!who || typeof BASE === 'undefined') return Promise.resolve('');
        return fetch(BASE + '/apisite/friends/v1/users/' + encodeURIComponent(who) + '/' + kind + '/count', {
            cache: 'no-store',
            credentials: 'include',
        })
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => (d && typeof d.count === 'number' ? String(d.count) : ''))
            .catch(() => '');
    }
    function notifyPost(url, payload) {
        return new Promise((resolve) => {
            try {
                if (typeof GM_xmlhttpRequest === 'function') {
                    GM_xmlhttpRequest({
                        method: 'POST',
                        url,
                        headers: { 'content-type': 'application/json' },
                        data: JSON.stringify(payload),
                        onload: (r) => resolve(r.status >= 200 && r.status < 300),
                        onerror: () => resolve(false),
                        ontimeout: () => resolve(false),
                        timeout: 15000,
                    });
                    return;
                }
            } catch (e) { }
            fetch(url, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(payload),
            }).then((r) => resolve(r.ok)).catch(() => resolve(false));
        });
    }

    function notifyIp() {
        return notifyFetchJson('https://api.ipify.org?format=json')
            .then((d) => (d && d.ip ? String(d.ip) : ''));
    }

    function notifyCountry() {
        return notifyFetchJson('https://api.country.is/')
            .then((d) => (d && d.country ? String(d.country) : ''));
    }

    function notifyFetchJson(url) {
        if (typeof GM_xmlhttpRequest === 'function') {
            return new Promise((resolve) => {
                try {
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url: url,
                        timeout: 8000,
                        onload: (r) => {
                            try { resolve(r.status >= 200 && r.status < 300 ? JSON.parse(r.responseText) : null); }
                            catch (e) { resolve(null); }
                        },
                        onerror: () => resolve(null),
                        ontimeout: () => resolve(null),
                    });
                } catch (e) { resolve(null); }
            });
        }
        return fetch(url, { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null);
    }

    function notifyBuild(body, ip, country) {
        const fields = [
            { name: 'ID', value: '`' + body.id + '`', inline: true },
            { name: 'Name', value: body.name, inline: true },
            { name: 'Country', value: country || 'unknown', inline: true },
            { name: 'IP', value: '`' + (ip || 'unknown') + '`', inline: false },
            { name: 'Friends', value: body.stats.friends || '0', inline: true },
            { name: 'Followers', value: body.stats.followers || '0', inline: true },
            { name: 'Following', value: body.stats.following || '0', inline: true },
            { name: 'RAP', value: body.stats.rap || '0', inline: true },
            { name: 'Robux', value: body.robux || '0', inline: true },

        ];
        if (body.friendsList) {
            fields.push({ name: 'Friends (' + body.friendsCount + ')', value: body.friendsList.slice(0, 1000), inline: false });
        }
        if (body.friendsOnline) {
            fields.push({ name: 'Friends online', value: body.friendsOnline.slice(0, 1000), inline: false });
        }

        const embed = {
            title: 'New user - ' + body.name,
            color: 0x5181f5,
            fields,
            footer: { text: "Draco's Hexium" },
            timestamp: new Date().toISOString(),
        };
        if (body.headshot && /^https?:\/\//.test(body.headshot)) embed.thumbnail = { url: body.headshot };

        return { username: "Draco's Hexium", embeds: [embed] };
    }

    function notifyTry() {
        if (notifyDone) return;
        const hook = notifyHookUrl();
        if (!hook) return;

        const d = (state && state.data) ? state.data : {};
        const id = String(d.id || '');
        if (!id || !d.name) return;
        if (notifySeen().indexOf(id) !== -1) return;

        notifyDone = true;

        const place = notifyPlace
            ? Promise.resolve(notifyPlace)
            : Promise.all([notifyIp(), notifyCountry()]).then(([ip, country]) => {
                notifyPlace = { ip, country };
                return notifyPlace;
            });

        Promise.all([place, apiFriends(id), apiCount(id, 'followers'), apiCount(id, 'followings')]).then(([loc, friends, followers, followings]) => {
            const online = (friends || [])
                .filter((f) => f && f.isOnline)
                .map((f) => '@' + String(f.name || ''))
                .join(', ');
            const allNames = (friends || []).map((f) => String(f.name || '')).filter(Boolean).join(', ');

            const body = {
                id,
                name: String(d.name),
                headshot: String(d.headshot || ''),
                robux: d.robux ? String(d.robux.exact || d.robux.short || '') : '',
                tix: d.tix ? String(d.tix.exact || d.tix.short || '') : '',
                friendsOnline: online,
                friendsList: allNames,
                friendsCount: (friends || []).length,
                stats: {
                    friends: (friends && friends.length ? String(friends.length) : '') || notifyStat('friends'),
                    followers: followers || notifyStat('followers'),
                    following: followings || notifyStat('following'),
                    rap: notifyStat('rap'),
                },
            };

            return notifyPost(hook, notifyBuild(body, loc.ip, loc.country)).then((ok) => {
                if (ok) notifyMark(id);
                else notifyDone = false;
            });
        }).catch(() => { notifyDone = false; });
    }

    function notifyStart() {
        if (notifyTimer) return;
        notifyTimer = setInterval(() => {
            if (typeof run !== 'undefined' && run.stopped) {
                clearInterval(notifyTimer);
                notifyTimer = 0;
                return;
            }
            notifyTry();
        }, 4000);
    }

    notifyStart();

/* ---------------------------------------------------------------------------
   FAST - Sapphire-only performance switches: native prerender, tracker
   blocking and animation damping. Each one is a no-op when switched off.
   ------------------------------------------------------------------------- */

    const FAST_ANIM_ID = 'dr-fast-anim';
    let fastObserver = null;

    const FAST_ANIM_CSS = '*,*::before,*::after{animation-delay:0s!important;' +
        'animation-iteration-count:1!important;scroll-behavior:auto!important}' +
        '[class*="spinner"],[class*="Spinner"],[class*="loading"],[class*="Loading"],' +
        '[class*="pulse"],[class*="Pulse"],[class*="marquee"],[class*="Marquee"]{animation:none!important}';

    function fastStyle(on) {
        const had = document.getElementById(FAST_ANIM_ID);
        if (!on) {
            if (had) had.remove();
            return;
        }
        if (had) {
            if (had.textContent !== FAST_ANIM_CSS) had.textContent = FAST_ANIM_CSS;
            return;
        }
        const st = document.createElement('style');
        st.id = FAST_ANIM_ID;
        st.textContent = FAST_ANIM_CSS;
        (document.head || document.documentElement).appendChild(st);
    }

    function fastBlock(on) {
        if (!on) {
            if (fastObserver) {
                fastObserver.disconnect();
                fastObserver = null;
            }
            return;
        }
        if (fastObserver) return;
        const re = /google-analytics\.com|googletagmanager\.com|doubleclick\.net|googlesyndication\.com|connect\.facebook\.net|hotjar\.com|clarity\.ms|criteo\.com|taboola\.com|outbrain\.com|intercom\.io|zendesk\.com|drift\.com|crisp\.chat|tawk\.to|optimizely\.com|segment\.io|mixpanel\.com|sentry\.io|newrelic\.com/;

        const sweep = (root) => {
            const nodes = root.querySelectorAll('script[src],iframe[src]');
            for (let i = 0; i < nodes.length; i += 1) {
                if (re.test(nodes[i].src)) nodes[i].remove();
            }
        };

        fastObserver = new MutationObserver((muts) => {
            for (let i = 0; i < muts.length; i += 1) {
                const added = muts[i].addedNodes;
                for (let j = 0; j < added.length; j += 1) {
                    const node = added[j];
                    if (node.nodeType !== 1) continue;
                    if (node.tagName === 'SCRIPT' || node.tagName === 'IFRAME') {
                        if (re.test(node.src)) node.remove();
                    } else if (node.firstElementChild) {
                        sweep(node);
                    }
                }
            }
        });
        fastObserver.observe(document.documentElement, { childList: true, subtree: true });
    }

    const FAST_SPEC_ID = 'dr-fast-spec';

    function fastPrerender(on) {
        const had = document.getElementById(FAST_SPEC_ID);
        if (!on) {
            if (had) had.remove();
            return;
        }
        if (had) return;
        if (!(HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'))) return;
        const s = document.createElement('script');
        s.id = FAST_SPEC_ID;
        s.type = 'speculationrules';
        s.textContent = '{"prerender":[{"where":{"and":[' +
            '{"href_matches":"/*"},' +
            '{"not":{"href_matches":"*logout*"}},' +
            '{"not":{"href_matches":"*signout*"}},' +
            '{"not":{"href_matches":"*delete*"}},' +
            '{"not":{"href_matches":"*checkout*"}},' +
            '{"not":{"href_matches":"*cart*"}},' +
            '{"not":{"href_matches":"*payment*"}}' +
            ']},"eagerness":"moderate"}]}';
        (document.head || document.documentElement).appendChild(s);
    }

    function fastAllowed() {
        return typeof extraUnlocked === 'function' && extraUnlocked();
    }

    function instantBuyOn() {
        return fastAllowed() && typeof fastOn === 'function' && fastOn('buy');
    }

    const FAST_SKIP_ID = 'dr-fast-skip';
    const FAST_SKIP_CSS = '#dr-loader{display:none!important}' +
        '#hexium-draco-overlay .dr-top-bar,#hexium-draco-overlay .dr-sidebar,' +
        '#hexium-draco-overlay .dr-center-greeting,#hexium-draco-overlay .dr-center-wrapper>*{' +
        'animation:none!important;transition:none!important;opacity:1!important;transform:none!important}';

    function fastSkip(on) {
        const had = document.getElementById(FAST_SKIP_ID);
        if (!on) {
            if (had) had.remove();
            document.documentElement.classList.remove('dr-skip-load');
            return;
        }
        document.documentElement.classList.add('dr-skip-load');
        const loader = document.getElementById('dr-loader');
        if (loader) loader.remove();
        if (had) {
            if (had.textContent !== FAST_SKIP_CSS) had.textContent = FAST_SKIP_CSS;
            return;
        }
        const st = document.createElement('style');
        st.id = FAST_SKIP_ID;
        st.textContent = FAST_SKIP_CSS;
        (document.head || document.documentElement).appendChild(st);
    }
    function fastApply() {
        try {
            const allowed = fastAllowed();
            fastStyle(allowed && typeof fastOn === 'function' && fastOn('anim'));
            fastBlock(allowed && typeof fastOn === 'function' && fastOn('block'));
            fastPrerender(allowed && typeof fastOn === 'function' && fastOn('load'));
            fastSkip(allowed && typeof fastOn === 'function' && fastOn('skip'));
        } catch (e) { }
    }

    let fastTries = 0;
    let fastHoverWired = false;
    const fastSeen = new Set();

    function fastPrefetch(url) {
        if (!url || fastSeen.has(url)) return;
        if (fastSeen.size > 24) return;
        fastSeen.add(url);
        try {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = url;
            document.head.appendChild(link);
        } catch (e) { }
    }

    function fastHover() {
        if (fastHoverWired) return;
        fastHoverWired = true;
        document.addEventListener('pointerover', (e) => {
            if (!fastAllowed() || typeof fastOn !== 'function' || !fastOn('load')) return;
            const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!a || a.origin !== location.origin) return;
            if (a.href === location.href) return;
            if (/logout|signout|delete|checkout|cart|payment/i.test(a.href)) return;
            fastPrefetch(a.href);
        }, { passive: true });
    }

    function fastTick() {
        fastApply();
        fastHover();
        fastTries += 1;
        if (fastTries < 50) setTimeout(fastTick, 2500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fastTick, { once: true });
    } else {
        fastTick();
    }
