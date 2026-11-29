// ==UserScript==
// @name         Draco's Hexium - Access Gate
// @namespace    https://hexium.wtf/draco-access
// @version      1.0
// @description  First step: checks your own Hexium inventory for Draco's Hexium Access (T-Shirt, asset 116641). Owned -> the gate opens for good and Draco's Hexium loads. Private inventory -> it tells you to make it public.
// @author       Draco
// @match        https://hexium.wtf/*
// @match        https://www.hexium.wtf/*
// @match        https://hexium.zip/*
// @match        https://www.hexium.zip/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    /* -------------------------------------------------------------------------
       Draco's Hexium - Access Gate

       The account is detected from the site itself (authenticated-user API,
       then the page's own viewer data, then the user menu) - the gate never
       accepts an id typed by hand, so checking someone else's public
       inventory is not possible from the card.

       What it does:
         1. reads that account's inventory via the site's own list-json endpoint
         2. looks for the Access T-Shirt (asset 116641)
         3. found -> writes the signed grant once, reloads, the skin starts fresh
         4. private inventory -> IsValid:false, tells you to make it public
       ------------------------------------------------------------------------- */

    /* the skin can also pull this file from GitHub and eval it; never run twice */
    if (typeof window !== 'undefined' && window.__dracoAccess && window.__dracoAccess.version) return;

    var ASSET = '116641';
    var CATALOG = 'https://hexium.wtf/catalog/116641/Access';
    var GRANT_KEY = 'draco.access.grant';
    var SIG_SALT = 'drx-gate-1';
    var MAX_PAGES = 20;
    var PAGE_TIMEOUT = 9000;
    var API_TIMEOUT = 4000;

    var USER_APIS = [
        '/apisite/users/v1/authenticated-user',
        '/apisite/users/v1/me',
        '/apisite/users/v1/users/current',
        '/apisite/authentication/v1/authenticated-user',
    ];

    var LOGO = 'data:image/webp;base64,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';

    var state = {
        stage: 'idle',
        id: '',
        name: '',
        step: '',
        pct: 8,
        invalid: '',
        error: '',
        busy: false,
    };

    var root = null;
    var bodyEl = null;
    var titleEl = null;
    var footEl = null;

    /* ------------------------------------------------------------------ utils */

    function esc(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sleep(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    function sign(id, name, at) {
        var src = SIG_SALT + '|' + String(id) + '|' + String(name || '') + '|' + String(at);
        var h = 2166136261 >>> 0;
        for (var i = 0; i < src.length; i += 1) {
            h ^= src.charCodeAt(i);
            h = Math.imul(h, 16777619) >>> 0;
        }
        return ('0000000' + h.toString(16)).slice(-8);
    }

    /* ------------------------------------------------------------------ grant */

    function readGrant() {
        try {
            var raw = localStorage.getItem(GRANT_KEY);
            if (!raw) return null;
            var rec = JSON.parse(raw);
            if (!rec || !rec.id || !rec.at || !rec.sig) return null;
            if (String(rec.sig).toLowerCase() !== sign(rec.id, rec.name, rec.at)) return null;
            return rec;
        } catch (e) {
            return null;
        }
    }

    function writeGrant(who) {
        var at = Date.now();
        var rec = {
            id: String(who.id),
            name: String(who.name || ''),
            at: at,
            sig: sign(String(who.id), String(who.name || ''), at),
        };
        try { localStorage.setItem(GRANT_KEY, JSON.stringify(rec)); } catch (e) { }
        return rec;
    }

    /* --------------------------------------------------------------- identity */

    function isId(v) {
        return /^\d{2,}$/.test(String(v || '').trim());
    }

    function pickUser(obj, depth) {
        if (!obj || typeof obj !== 'object' || depth > 4) return null;
        var id = obj.id != null ? obj.id : (obj.userId != null ? obj.userId : obj.Id);
        var name = obj.name || obj.username || obj.displayName || obj.Name;
        if (id != null && isId(id) && name) {
            return { id: String(id).trim(), name: String(name).trim() };
        }
        var keys = Object.keys(obj);
        for (var i = 0; i < keys.length; i += 1) {
            var child = obj[keys[i]];
            if (!child || typeof child !== 'object') continue;
            var hit = pickUser(child, depth + 1);
            if (hit) return hit;
        }
        return null;
    }

    async function fetchJson(url, timeoutMs) {
        var ctrl = null;
        try { if (typeof AbortController === 'function') ctrl = new AbortController(); } catch (e) { ctrl = null; }
        var kill = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) { } }, timeoutMs || API_TIMEOUT) : null;
        try {
            var res = await fetch(url, {
                credentials: 'include',
                cache: 'no-store',
                headers: { Accept: 'application/json' },
                signal: ctrl ? ctrl.signal : undefined,
            });
            if (!res.ok) return null;
            return await res.json();
        } catch (e) {
            return null;
        } finally {
            if (kill) clearTimeout(kill);
        }
    }

    function fromApi() {
        var tries = USER_APIS.map(function (p) {
            return fetchJson(location.origin + p).then(function (json) {
                return json ? pickUser(json, 0) : null;
            }, function () { return null; });
        });

        return new Promise(function (resolve) {
            var left = tries.length;
            var done = false;
            var finish = function (v) {
                if (done) return;
                done = true;
                resolve(v || null);
            };
            tries.forEach(function (p) {
                p.then(function (hit) {
                    if (hit) { finish(hit); return; }
                    left -= 1;
                    if (!left) finish(null);
                }, function () {
                    left -= 1;
                    if (!left) finish(null);
                });
            });
            setTimeout(function () { finish(null); }, API_TIMEOUT + 500);
        });
    }

    function fromNextData() {
        try {
            var el = document.getElementById('__NEXT_DATA__');
            if (!el) return null;
            var data = JSON.parse(el.textContent || '{}');
            var props = (data && data.props && data.props.pageProps) || {};
            var direct = [
                props.user, props.currentUser, props.authenticatedUser, props.viewer, props.me,
                props.account && props.account.user,
                props.session && props.session.user,
            ];
            for (var i = 0; i < direct.length; i += 1) {
                var hit = pickUser(direct[i], 0);
                if (hit) return hit;
            }
            return null;
        } catch (e) {
            return null;
        }
    }

    /* Only the user menu, and never on a profile page (there the most common
       /users/<id> link is the profile being looked at, not the viewer). */
    function fromNav() {
        try {
            if (/^\/users\/\d+/.test(String(location.pathname || ''))) return null;

            var scope = document.querySelector(
                'nav, header, [class*="navbar"], [class*="topBar"], [class*="topbar"], ' +
                '[class*="sidebar"], [class*="userMenu"], [class*="user-menu"], [class*="navigation"]'
            );
            if (!scope) return null;

            var links = scope.querySelectorAll('a[href*="/users/"]');
            var counts = {};
            var names = {};
            for (var i = 0; i < links.length; i += 1) {
                var m = String(links[i].getAttribute('href') || '').match(/\/users\/(\d+)/);
                if (!m) continue;
                counts[m[1]] = (counts[m[1]] || 0) + 1;
                var img = links[i].querySelector('img');
                var label = (img && img.alt) || (links[i].textContent || '').trim();
                label = label.replace(/^@+/, '').trim();
                if (label && !names[m[1]]) names[m[1]] = label;
            }

            var best = '';
            var bestCount = 0;
            Object.keys(counts).forEach(function (id) {
                if (counts[id] > bestCount) { best = id; bestCount = counts[id]; }
            });
            if (!best || !names[best]) return null;
            return { id: best, name: names[best] };
        } catch (e) {
            return null;
        }
    }

    function fromSkin() {
        try {
            var sid = localStorage.getItem('draco.self.id');
            if (!isId(sid)) return null;
            return {
                id: String(sid).trim(),
                name: String(localStorage.getItem('draco.self.name') || '').trim(),
            };
        } catch (e) {
            return null;
        }
    }

    async function resolveNameFor(id, hint) {
        if (hint) return hint;
        var json = await fetchJson(location.origin + '/apisite/users/v1/users/' + encodeURIComponent(id));
        var d = (json && (json.Data || json)) || {};
        var name = String(d.name || d.username || d.displayName || '').trim();
        return name || ('user' + id);
    }

    async function detectAccount() {
        /* server says who is logged in - this is the only authoritative one */
        var hit = await fromApi();
        if (hit) return hit;

        /* the skin stores the viewer id it scraped from the site itself */
        hit = fromSkin();
        if (hit) {
            hit.name = await resolveNameFor(hit.id, hit.name);
            return hit;
        }

        /* page data is only trusted outside profile pages, where the viewer
           and the profile being viewed are different people */
        if (!/^\/users\/\d+/.test(String(location.pathname || ''))) {
            hit = fromNextData();
            if (hit) return hit;
            hit = fromNav();
            if (hit) return hit;
        }

        return { id: '', name: '' };
    }

    /* -------------------------------------------------------------- inventory */

    function containsAsset(text) {
        var re = new RegExp('"(?:asset|item)id"\\s*:\\s*"?\\s*' + ASSET + '(?![0-9])', 'i');
        return re.test(text);
    }

    function nextCursor(node, depth, current) {
        if (!node || typeof node !== 'object' || depth > 5) return '';
        var keys = Object.keys(node);
        for (var i = 0; i < keys.length; i += 1) {
            var k = keys[i];
            var v = node[k];
            if (typeof v === 'string' && v && v !== current && /cursor/i.test(k)) return v;
        }
        for (var j = 0; j < keys.length; j += 1) {
            var found = nextCursor(node[keys[j]], depth + 1, current);
            if (found) return found;
        }
        return '';
    }

    function inventoryUrl(userId, typeId, cursor) {
        var url = location.origin + '/users/inventory/list-json?userId=' + encodeURIComponent(userId) +
            '&cursor=' + encodeURIComponent(cursor || '') +
            '&itemsPerPage=24';
        if (typeId) url += '&assetTypeId=' + encodeURIComponent(typeId);
        return url;
    }

    async function fetchPage(url) {
        var ctrl = null;
        try { if (typeof AbortController === 'function') ctrl = new AbortController(); } catch (e) { ctrl = null; }
        var kill = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) { } }, PAGE_TIMEOUT) : null;
        try {
            var res = await fetch(url, {
                credentials: 'include',
                cache: 'no-store',
                headers: { Accept: 'application/json' },
                signal: ctrl ? ctrl.signal : undefined,
            });
            var text = await res.text();
            var json = null;
            try { json = JSON.parse(text); } catch (e) { json = null; }
            return { ok: res.ok, status: res.status, text: text, json: json };
        } catch (e) {
            return { ok: false, status: 0, text: '', json: null, error: (e && e.message) || 'network' };
        } finally {
            if (kill) clearTimeout(kill);
        }
    }

    async function scanInventory(userId, typeId, onPage) {
        var cursor = '';
        var seen = {};
        var pages = 0;
        var result = { found: false, private: false, error: '', pages: 0, invalid: '' };

        while (pages < MAX_PAGES) {
            pages += 1;
            if (onPage) onPage(pages, cursor);

            var page = await fetchPage(inventoryUrl(userId, typeId, cursor));
            if (page.status === 401 || page.status === 403) {
                result.error = 'You are not logged in. Log in on hexium.wtf, then press Re-check.';
                break;
            }
            if (!page.ok && !page.json) {
                result.error = page.error || ('HTTP ' + page.status);
                break;
            }

            var json = page.json;
            if (!json) {
                result.error = 'Unexpected response from the inventory endpoint.';
                break;
            }

            if (json.IsValid === false) {
                result.private = true;
                result.invalid = String(json.Data || json.Message || 'User does not exist');
                break;
            }

            if (containsAsset(page.text)) {
                result.found = true;
                break;
            }

            var next = nextCursor(json, 0, cursor);
            if (!next || seen[next]) break;
            seen[next] = true;
            cursor = next;

            if (pages % 4 === 0) await sleep(120);
        }

        result.pages = pages;
        return result;
    }

    /* --------------------------------------------------------------------- UI */

    function css() {
        var S = '#draco-access';
        return '' +
            S + '{position:fixed;inset:0;z-index:2147483647;display:none;align-items:center;justify-content:center;' +
                'padding:20px;background:rgba(5,6,8,.86);-webkit-backdrop-filter:blur(10px);' +
                'backdrop-filter:blur(10px);font-family:"Segoe UI",Tahoma,sans-serif;color:#e4e6ea;' +
                'user-select:none;color-scheme:dark}' +
            S + '.ac-open{display:flex}' +
            S + ' .ac-card{width:430px;max-width:92vw;box-sizing:border-box;padding:26px 26px 22px;' +
                'display:flex;flex-direction:column;align-items:center;gap:14px;' +
                'background:#0d0e11 !important;border:1px solid rgba(255,255,255,.10) !important;' +
                'border-radius:16px !important;box-shadow:0 30px 80px rgba(0,0,0,.80),0 0 0 1px rgba(0,0,0,.5) !important;' +
                'animation:acIn .18s ease}' +
            '@keyframes acIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
            S + ' .ac-logo{width:100%;max-width:246px;height:auto;display:block}' +
            S + ' .ac-title{font-size:11.5px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;' +
                'color:#8b97ab !important;text-align:center;margin:0}' +
            S + ' .ac-body{width:100%;display:flex;flex-direction:column;align-items:center;gap:12px}' +
            S + ' .ac-status{font-size:13px;font-weight:600;color:#c8ccd2 !important;text-align:center;' +
                'line-height:1.5;margin:0;width:100%}' +
            S + ' .ac-status b{color:#eef1f6}' +
            S + ' .ac-ok{color:#7fe3a1 !important}' +
            S + ' .ac-warn{color:#ffcf7a !important}' +
            S + ' .ac-row{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;' +
                'box-sizing:border-box;padding:10px 13px;border-radius:10px;background:rgba(255,255,255,.035) !important;' +
                'border:1px solid rgba(255,255,255,.09) !important;font-size:12.5px;color:#8b97ab}' +
            S + ' .ac-row b{color:#eef1f6;font-weight:800}' +
            S + ' .ac-hint{width:100%;margin:0;font-size:11.5px;line-height:1.6;color:#8b97ab !important;text-align:left}' +
            S + ' .ac-hint b{color:#cfd7e5 !important;font-weight:800}' +
            S + ' .ac-track{width:100%;height:6px;background:rgba(255,255,255,.09);border-radius:999px;overflow:hidden}' +
            S + ' .ac-fill{width:8%;height:100%;border-radius:999px;background:#5b8cff;' +
                'background-image:linear-gradient(90deg,#5b8cff,#3f6ae0);transition:width .35s ease}' +
            S + ' .ac-foot{display:flex;align-items:center;justify-content:flex-end;gap:10px;width:100%;flex-wrap:wrap}' +
            S + ' .ac-btn{padding:11px 22px;font-size:12.5px;font-weight:800;letter-spacing:.2px;' +
                'color:#08131a !important;border:0;border-radius:999px;cursor:pointer;text-decoration:none;' +
                'font-family:"Segoe UI",Tahoma,sans-serif !important;' +
                'background:#5b8cff;background-image:linear-gradient(115deg,#5b8cff,#3f6ae0,#5b8cff);' +
                'background-size:300% 300%;animation:acFlow 6s linear infinite}' +
            '@keyframes acFlow{from{background-position:0% 50%}to{background-position:300% 50%}}' +
            S + ' .ac-btn:hover{filter:brightness(1.08)}' +
            S + ' .ac-btn.ghost{background:transparent !important;background-image:none !important;' +
                'border:1px solid rgba(255,255,255,.16) !important;color:#c7d2e4 !important;animation:none}' +
            S + ' .ac-btn.ghost:hover{border-color:rgba(255,255,255,.3) !important}' +
            '@media (prefers-reduced-motion: reduce){' + S + ' .ac-card,' + S + ' .ac-btn{animation:none}}';
    }

    function markup() {
        return '' +
            '<div class="ac-card" role="dialog" aria-modal="true" aria-label="Draco\'s Hexium access check">' +
                (LOGO ? '<img class="ac-logo" src="' + LOGO + '" alt="Draco\'s Hexium" draggable="false">' : '') +
                '<p class="ac-title" id="ac-title">Access check</p>' +
                '<div class="ac-body" id="ac-body"></div>' +
                '<div class="ac-foot" id="ac-foot"></div>' +
            '</div>';
    }

    function mount() {
        if (root && document.body.contains(root)) return;

        if (!document.getElementById('draco-access-css')) {
            var st = document.createElement('style');
            st.id = 'draco-access-css';
            st.textContent = css();
            (document.head || document.documentElement).appendChild(st);
        }

        root = document.createElement('div');
        root.id = 'draco-access';
        root.innerHTML = markup();
        document.body.appendChild(root);

        titleEl = root.querySelector('#ac-title');
        bodyEl = root.querySelector('#ac-body');
        footEl = root.querySelector('#ac-foot');

        root.addEventListener('click', onClick);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && root && root.classList.contains('ac-open')) close();
        });
    }

    function open() {
        mount();
        root.classList.add('ac-open');
        try { document.documentElement.style.overflow = 'hidden'; } catch (e) { }
        render();
    }

    function close() {
        if (!root) return;
        root.classList.remove('ac-open');
        try { document.documentElement.style.overflow = ''; } catch (e) { }
    }

    function setBody(html) {
        if (bodyEl) bodyEl.innerHTML = html;
    }

    function setFoot(html) {
        if (footEl) footEl.innerHTML = html;
    }

    function render() {
        if (!root) return;
        if (titleEl) titleEl.textContent = state.stage === 'granted' ? 'Access confirmed' : 'Access check';

        if (state.stage === 'detect') {
            setBody('' +
                '<p class="ac-status">Detecting your account\u2026</p>' +
                '<div class="ac-track"><div class="ac-fill" style="width:34%"></div></div>' +
                '<p class="ac-hint">Reading who is logged in from the site itself.</p>');
            setFoot('');
            return;
        }

        if (state.stage === 'checking') {
            setBody('' +
                '<p class="ac-status">' + (state.name ? '@' + esc(state.name) + ' \u00b7 ' : '') +
                    'ID ' + esc(state.id) + '</p>' +
                '<div class="ac-track"><div class="ac-fill" style="width:' + (state.pct || 10) + '%"></div></div>' +
                '<p class="ac-hint" id="ac-step">' + esc(state.step || 'Reading your inventory\u2026') + '</p>');
            setFoot('');
            return;
        }

        if (state.stage === 'granted') {
            setBody('' +
                '<p class="ac-status"><span class="ac-ok"><b>You own Draco\'s Hexium Access.</b></span></p>' +
                '<div class="ac-row"><span>Account</span><b>@' + esc(state.name) + ' \u00b7 ID ' + esc(state.id) + '</b></div>' +
                '<p class="ac-hint">Reloading to open Draco\'s Hexium\u2026</p>');
            setFoot('');
            return;
        }

        if (state.stage === 'missing') {
            setBody('' +
                '<p class="ac-status">No <b>Draco\'s Hexium Access</b> in this inventory.</p>' +
                '<div class="ac-row"><span>Account</span><b>@' + esc(state.name) + ' \u00b7 ID ' + esc(state.id) + '</b></div>' +
                '<p class="ac-hint">Buy the Access T-Shirt on this account, then press Re-check. A new purchase can ' +
                    'take a minute before Hexium lists it.</p>');
            setFoot('' +
                '<button type="button" class="ac-btn ghost" data-act="close">Close</button>' +
                '<button type="button" class="ac-btn ghost" data-act="recheck">Re-check</button>' +
                '<a class="ac-btn" href="' + CATALOG + '" target="_blank" rel="noopener noreferrer">Open item</a>');
            return;
        }

        if (state.stage === 'private') {
            setBody('' +
                '<p class="ac-status"><span class="ac-warn"><b>Inventory is private.</b></span></p>' +
                '<p class="ac-hint">Hexium answers <b>' + esc(state.invalid || 'User does not exist') + '</b> until your ' +
                    'inventory is visible. Set <b>Settings \u2192 Privacy \u2192 Who can see my inventory</b> to ' +
                    '<b>Everyone</b>, save, then press Re-check.</p>' +
                '<p class="ac-hint">Nothing else is read - just the item list, through the same endpoint the site uses.</p>');
            setFoot('' +
                '<button type="button" class="ac-btn ghost" data-act="close">Close</button>' +
                '<button type="button" class="ac-btn ghost" data-act="recheck">Re-check</button>' +
                '<a class="ac-btn" href="' + location.origin + '/settings" target="_blank" rel="noopener noreferrer">Open settings</a>');
            return;
        }

        if (state.stage === 'noid') {
            setBody('' +
                '<p class="ac-status">Could not tell which account is logged in.</p>' +
                '<p class="ac-hint">Log in on <b>hexium.wtf</b>, open the home page, then reload. The check only ' +
                    'runs for the account the site is logged into.</p>');
            setFoot('<button type="button" class="ac-btn" data-act="reload">Reload</button>');
            return;
        }

        if (state.stage === 'error') {
            setBody('' +
                '<p class="ac-status">Could not read the inventory.</p>' +
                '<p class="ac-hint">' + esc(state.error || 'Unknown error.') + '</p>');
            setFoot('' +
                '<button type="button" class="ac-btn ghost" data-act="close">Close</button>' +
                '<button type="button" class="ac-btn" data-act="recheck">Try again</button>');
            return;
        }

        /* intro */
        setBody('' +
            '<p class="ac-status">Checks if this account owns <b>Draco\'s Hexium Access</b>. If it does, ' +
                'Draco\'s Hexium opens.</p>' +
            '<div class="ac-row"><span>Account</span><b>@' + esc(state.name || 'unknown') + ' \u00b7 ID ' + esc(state.id) + '</b></div>' +
            '<p class="ac-hint">Your inventory has to be <b>public</b> so the item can be seen. ' +
                'Nothing is sent anywhere - the check runs in your browser.</p>');
        setFoot('' +
            '<button type="button" class="ac-btn ghost" data-act="close">Close</button>' +
            '<button type="button" class="ac-btn" data-act="check">Check access</button>');
    }

    function setProgress(pct, step) {
        state.pct = pct;
        if (!root) return;
        var fill = root.querySelector('.ac-fill');
        var stepEl = root.querySelector('#ac-step');
        if (fill) fill.style.width = Math.max(6, Math.min(100, pct)) + '%';
        if (stepEl && step) stepEl.textContent = step;
    }

    /* ------------------------------------------------------------------ checks */

    function handOver() {
        try { window.dispatchEvent(new CustomEvent('draco:access-granted')); } catch (e) { }
        setTimeout(function () {
            try { location.reload(); } catch (e) { }
        }, 700);
    }

    async function runCheck() {
        if (state.busy) return;

        if (!state.id) {
            state.stage = 'noid';
            render();
            return;
        }

        state.busy = true;
        state.stage = 'checking';
        state.pct = 8;
        state.step = 'Reading inventory for @' + (state.name || state.id) + '\u2026';
        render();

        try {
            var scan = await scanInventory(state.id, 2, function (page) {
                setProgress(24 + Math.min(52, page * 8), 'Scanning inventory (page ' + page + ')\u2026');
            });

            if (scan.private) {
                state.stage = 'private';
                state.invalid = scan.invalid;
                state.busy = false;
                render();
                return;
            }

            if (scan.error && !scan.found) {
                state.stage = 'error';
                state.error = scan.error;
                state.busy = false;
                render();
                return;
            }

            if (!scan.found) {
                setProgress(82, 'Checking every item type\u2026');
                var full = await scanInventory(state.id, null, function (page) {
                    setProgress(82 + Math.min(14, page * 3), 'Checking every item type (page ' + page + ')\u2026');
                });
                if (full.private) {
                    state.stage = 'private';
                    state.invalid = full.invalid;
                    state.busy = false;
                    render();
                    return;
                }
                if (full.found) scan = full;
                else if (full.error && !scan.error) scan = full;
            }

            if (scan.found) {
                setProgress(100, 'Access confirmed');
                writeGrant({ id: state.id, name: state.name });
                state.stage = 'granted';
                render();
                setTimeout(function () {
                    close();
                    handOver();
                }, 900);
            } else {
                state.stage = 'missing';
            }
        } catch (e) {
            state.stage = 'error';
            state.error = (e && e.message) || String(e);
        } finally {
            state.busy = false;
            render();
        }
    }

    function onClick(e) {
        if (e.target === root) { close(); return; }
        var actEl = e.target.closest ? e.target.closest('[data-act]') : null;
        if (!actEl) return;
        var act = actEl.getAttribute('data-act');

        if (act === 'close') { close(); return; }
        if (act === 'reload') { try { location.reload(); } catch (e) { } return; }
        if (act === 'check' || act === 'recheck') runCheck();
    }

    /* ------------------------------------------------------------------- boot */

    async function boot() {
        if (!document.body) { setTimeout(boot, 200); return; }

        /* already checked once - the gate stays open, nothing to do here */
        if (readGrant()) return;

        mount();
        state.stage = 'detect';
        open();

        var who = await detectAccount();
        state.id = who.id || '';
        state.name = who.name || '';
        state.stage = state.id ? 'intro' : 'noid';
        render();

        /* the check is the whole point - run it as soon as the account is known */
        if (state.id) {
            setTimeout(function () { if (!state.busy) runCheck(); }, 350);
        }
    }

    try {
        window.__dracoAccess = {
            open: open,
            close: close,
            check: function () { return runCheck(); },
            granted: function () { return readGrant(); },
            state: function () {
                return { stage: state.stage, id: state.id, name: state.name, grant: readGrant() };
            },
            version: '1.0',
        };
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow) unsafeWindow.__dracoAccess = window.__dracoAccess;
        } catch (e) { }
    } catch (e) { }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
