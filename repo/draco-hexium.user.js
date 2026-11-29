// ==UserScript==
// @name         Draco's Hexium
// @namespace    https://hexium.wtf/draco-skin
// @version      2.1
// @description  Draco's Hexium loader: access gate first, then the split parts from the repo.
// @author       Draco
// @match        https://hexium.wtf/*
// @match        https://www.hexium.wtf/*
// @match        https://hexium.zip/*
// @match        https://www.hexium.zip/*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @connect      raw.githubusercontent.com
// @connect      heximons.lol
// @connect      discord.com
// @connect      cdn.jsdelivr.net
// @connect      api.npoint.io
// @connect      api.ipify.org
// @connect      api.country.is
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    var BASES = [
        'https://raw.githubusercontent.com/DracoSwagBaby/Draco-s-Hexium/refs/heads/main/',
        'https://raw.githubusercontent.com/DracoSwagBaby/Draco-s-Hexium/refs/heads/main/repo/',
        'https://cdn.jsdelivr.net/gh/DracoSwagBaby/Draco-s-Hexium@main/repo/',
        'https://cdn.jsdelivr.net/gh/DracoSwagBaby/Draco-s-Hexium@main/',
    ];
    var base = null;
    var lastBase = '';
    var GRANT_KEY = 'draco.access.grant';

    var PARTS = [
        'parts/01-core.js',
        'parts/02-scrapers.js',
        'parts/03-items.js',
        'parts/04-profile.js',
        'parts/05-effects.js',
        'parts/06-background.js',
        'parts/07-logo.js',
        'parts/08-social.js',
        'parts/09-shell-logo.js',
        'parts/10-shell-css-a.js',
        'parts/11-shell-css-b.js',
        'parts/12-shell-css-c.js',
        'parts/13-shell-css-d.js',
        'parts/14-shell-css-e.js',
        'parts/15-shell-ui.js',
        'parts/16-wiring.js',
        'parts/17-boot.js',
    ];

    var gateStarted = false;


    function resolveBase() {
        if (base) return Promise.resolve(base);
        var i = 0;
        var next = function () {
            if (i >= BASES.length) { lastBase = BASES[0]; return Promise.resolve(BASES[0]); }
            var b = BASES[i];
            i += 1;
            return fetchText(b + 'access.js?probe=' + Date.now(), 8000).then(function (t) {
                if (t && t.length > 400 && !/^\s*</.test(t)) {
                    base = b;
                    lastBase = b;
                    return b;
                }
                return next();
            }).catch(function () { return next(); });
        };
        return next();
    }


    function accessSig(id, name, at) {
        var src = 'drx-gate-1|' + String(id) + '|' + String(name || '') + '|' + String(at);
        var h = 2166136261 >>> 0;
        for (var i = 0; i < src.length; i += 1) {
            h ^= src.charCodeAt(i);
            h = Math.imul(h, 16777619) >>> 0;
        }
        return ('0000000' + h.toString(16)).slice(-8);
    }

    function accessGranted() {
        try {
            var raw = localStorage.getItem(GRANT_KEY);
            if (!raw) return false;
            var rec = JSON.parse(raw);
            if (!rec || !rec.id || !rec.at || !rec.sig) return false;
            return String(rec.sig).toLowerCase() === accessSig(rec.id, rec.name, rec.at);
        } catch (e) {
            return false;
        }
    }


    function fetchText(url, timeout) {
        return new Promise(function (resolve, reject) {
            if (typeof GM_xmlhttpRequest === 'function') {
                try {
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url: url,
                        timeout: timeout || 20000,
                        onload: function (res) {
                            if (res.status >= 200 && res.status < 300) resolve(res.responseText);
                            else reject(new Error('HTTP ' + res.status));
                        },
                        onerror: function () { reject(new Error('network')); },
                        ontimeout: function () { reject(new Error('timeout')); },
                    });
                    return;
                } catch (e) { }
            }
            fetch(url, { cache: 'no-store' })
                .then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)); })
                .then(resolve, reject);
        });
    }

    function pageEval(code) {
        try {
            if (typeof unsafeWindow !== 'undefined' && unsafeWindow && unsafeWindow.eval) {
                unsafeWindow.eval(code);
                return true;
            }
        } catch (e) { }
        try {
            var s = document.createElement('script');
            s.textContent = code;
            (document.head || document.documentElement).appendChild(s);
            s.remove();
            return true;
        } catch (e) { }
        return false;
    }


    function coverOn() {
        if (!accessGranted()) return;
        try {
            if (!document.getElementById('draco-antiflash')) {
                var st = document.createElement('style');
                st.id = 'draco-antiflash';
                st.textContent = 'html,body{background:#0d0d10!important}' +
                    '#__next{visibility:hidden!important;opacity:0!important}' +
                    '#draco-antiflash-cover{position:fixed;inset:0;z-index:99999990;' +
                    'background:#0d0d10;pointer-events:none;display:block}';
                (document.head || document.documentElement).appendChild(st);
            }
            var add = function () {
                if (!document.body) return;
                if (document.getElementById('draco-antiflash-cover')) return;
                var d = document.createElement('div');
                d.id = 'draco-antiflash-cover';
                d.setAttribute('aria-hidden', 'true');
                document.body.appendChild(d);
            };
            add();
            if (!document.body) document.addEventListener('DOMContentLoaded', add);
        } catch (e) { }
    }

    function coverOff() {
        try {
            var st = document.getElementById('draco-antiflash');
            if (st) st.remove();
            var d = document.getElementById('draco-antiflash-cover');
            if (d) d.remove();
        } catch (e) { }
    }

    function showBootError(title, detail) {
        var tries = 0;
        var paint = function () {
            if (!document.body) {
                tries += 1;
                if (tries < 40) setTimeout(paint, 150);
                return;
            }
            if (document.getElementById('draco-boot-error')) return;

            var box = document.createElement('div');
            box.id = 'draco-boot-error';
            box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;' +
                'justify-content:center;padding:20px;background:rgba(5,6,8,.92);' +
                'font-family:"Segoe UI",Tahoma,sans-serif;color:#e4e6ea';

            var card = document.createElement('div');
            card.style.cssText = 'width:540px;max-width:94vw;box-sizing:border-box;padding:22px;' +
                'background:#0d0e11;border:1px solid rgba(255,255,255,.12);border-radius:14px;' +
                'box-shadow:0 30px 80px rgba(0,0,0,.8)';

            var h = document.createElement('p');
            h.textContent = title;
            h.style.cssText = 'margin:0 0 10px;font-size:14px;font-weight:800;color:#ff8a8a';

            var d = document.createElement('p');
            d.textContent = String(detail || '');
            d.style.cssText = 'margin:0 0 16px;font-size:12px;line-height:1.7;color:#9aa5b8;' +
                'font-family:Consolas,"Courier New",monospace;word-break:break-all;white-space:pre-wrap';

            var btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = 'Retry';
            btn.style.cssText = 'padding:9px 20px;border-radius:999px;border:0;cursor:pointer;' +
                'font-family:inherit;font-size:12px;font-weight:800;color:#08131a;background:#5b8cff';
            btn.addEventListener('click', function () {
                box.remove();
                try { location.reload(); } catch (e) { }
            });

            card.appendChild(h);
            card.appendChild(d);
            card.appendChild(btn);
            box.appendChild(card);
            document.body.appendChild(box);
        };
        paint();
    }


    function gatePresent() {
        try { if (window.__dracoAccess) return true; } catch (e) { }
        try { if (typeof unsafeWindow !== 'undefined' && unsafeWindow && unsafeWindow.__dracoAccess) return true; } catch (e) { }
        return false;
    }

    function startGate() {
        if (gateStarted) return;
        gateStarted = true;
        if (gatePresent()) return;

        var attempt = function (left) {
            resolveBase().then(function (b) {
                return fetchText(b + 'access.js?v=' + Date.now(), 15000);
            }).then(function (code) {
                if (!code || code.length < 400 || /^\s*</.test(code)) throw new Error('bad gate payload');
                if (!pageEval(code)) throw new Error('gate could not run');
            }).catch(function (e) {
                if (left > 0) {
                    setTimeout(function () { attempt(left - 1); }, 1500);
                    return;
                }
                try { console.error("[Draco's Hexium] access gate could not be loaded:", e); } catch (e2) { }
                showBootError('Access gate could not be loaded',
                    (lastBase || BASES[0]) + 'access.js\n' + ((e && e.message) || e) +
                    '\n\nIf that says 404: the repo is private, or access.js is not in that folder.');
            });
        };

        attempt(1);
    }


    function loadParts() {
        var stamp = Date.now();
        return resolveBase().then(function (b) {
            return Promise.all(PARTS.map(function (p) {
                return fetchText(b + p + '?v=' + stamp, 25000);
            }));
        }).then(function (rows) {
            return rows.join('\n');
        });
    }

    function loadBundle() {
        return resolveBase().then(function (b) {
            return fetchText(b + 'bundle.js?v=' + Date.now(), 30000).then(function (code) {
                if (!code || code.length < 1000 || /^\s*</.test(code)) return null;
                return code;
            }, function () {
                return null;
            });
        });
    }

    function loadAll() {
        return loadBundle().then(function (code) {
            if (code) return { code: code, sig: 'bundle' };
            return loadParts().then(function (partsCode) {
                return { code: partsCode, sig: PARTS_SIG };
            });
        });
    }

    function runParts(code, sig) {
        var check = sig === 'bundle' ? '' :
            '\ntry{if(typeof GREETINGS==="undefined"||typeof bgMatchOn==="undefined"||typeof accentName==="undefined"){console.error("[Draco] parts mismatch: a part was obfuscated with renamed globals - ship bundle.js, or re-obfuscate parts with rename globals OFF.")}}catch(e){}';
        var src = '(function(){"use strict";\n' + code + check + '\n})();';
        window.__dracoUnlocked = true;
        try {
            eval(src);
            return true;
        } catch (e) {
            try { console.error("[Draco's Hexium] parts failed to run:", e); } catch (e2) { }
            return false;
        } finally {
            window.__dracoUnlocked = false;
        }
    }


    var CACHE_CODE = 'draco.parts.v2.code';
    var CACHE_META = 'draco.parts.v2.meta';
    var PARTS_SIG = PARTS.join(',');
    var CACHE_TTL = 10 * 60 * 1000;

    function cacheRead() {
        try {
            var code = localStorage.getItem(CACHE_CODE);
            var meta = JSON.parse(localStorage.getItem(CACHE_META) || 'null');
            if (!code || !meta || !meta.sig) return null;
            if (meta.sig !== 'bundle' && meta.sig !== PARTS_SIG) return null;
            return { code: code, at: Number(meta.at) || 0 };
        } catch (e) {
            return null;
        }
    }

    function cacheWrite(code, sig) {
        try {
            localStorage.setItem(CACHE_CODE, code);
            localStorage.setItem(CACHE_META, JSON.stringify({ sig: sig, at: Date.now() }));
        } catch (e) { }
    }

    function cacheDrop() {
        try {
            localStorage.removeItem(CACHE_CODE);
            localStorage.removeItem(CACHE_META);
        } catch (e) { }
    }

    function refreshParts() {
        loadAll().then(function (r) {
            if (r && r.code && r.code.length > 1000) {
                cacheWrite(r.code, r.sig);
                idbWrite(r);
            }
        }).catch(function () { });
    }

    var IDB_NAME = 'draco-boot';
    var IDB_STORE = 'kv';

    function idbOpen() {
        return new Promise(function (resolve) {
            try {
                if (typeof indexedDB === 'undefined') { resolve(null); return; }
                var req = indexedDB.open(IDB_NAME, 1);
                req.onupgradeneeded = function () {
                    try { req.result.createObjectStore(IDB_STORE); } catch (e) { }
                };
                req.onsuccess = function () { resolve(req.result); };
                req.onerror = function () { resolve(null); };
                setTimeout(function () { resolve(null); }, 1200);
            } catch (e) {
                resolve(null);
            }
        });
    }

    function idbRead() {
        return idbOpen().then(function (db) {
            if (!db) return null;
            return new Promise(function (resolve) {
                try {
                    var tx = db.transaction(IDB_STORE, 'readonly');
                    var req = tx.objectStore(IDB_STORE).get('code');
                    req.onsuccess = function () {
                        var rec = req.result;
                        try { db.close(); } catch (e2) { }
                        if (!rec || !rec.code || !rec.sig) { resolve(null); return; }
                        resolve({ code: String(rec.code), sig: String(rec.sig), at: Number(rec.at) || 0 });
                    };
                    req.onerror = function () {
                        try { db.close(); } catch (e2) { }
                        resolve(null);
                    };
                } catch (e) {
                    try { db.close(); } catch (e2) { }
                    resolve(null);
                }
            });
        });
    }

    function idbWrite(r) {
        if (!r || !r.code) return;
        idbOpen().then(function (db) {
            if (!db) return;
            try {
                var tx = db.transaction(IDB_STORE, 'readwrite');
                tx.oncomplete = function () { try { db.close(); } catch (e) { } };
                tx.onerror = function () { try { db.close(); } catch (e) { } };
                tx.objectStore(IDB_STORE).put({ code: r.code, sig: r.sig, at: Date.now() }, 'code');
            } catch (e) {
                try { db.close(); } catch (e2) { }
            }
        });
    }

    function boot() {
        if (!accessGranted()) {
            startGate();
            return;
        }

        coverOn();

        var cached = cacheRead();
        if (cached && runParts(cached.code, cached.sig)) {
            if (Date.now() - cached.at > CACHE_TTL) setTimeout(refreshParts, 4000);
            return;
        }

        idbRead().then(function (rec) {
            if (rec && runParts(rec.code, rec.sig)) {
                cacheWrite(rec.code, rec.sig);
                if (Date.now() - rec.at > CACHE_TTL) setTimeout(refreshParts, 4000);
                return true;
            }
            return false;
        }).then(function (done) {
            if (done) return;
            loadAll().then(function (r) {
                if (!runParts(r.code, r.sig)) { coverOff(); return; }
                cacheWrite(r.code, r.sig);
                idbWrite(r);
            }).catch(function (e) {
                try { console.error("[Draco's Hexium] bundle/parts could not be loaded:", e); } catch (e2) { }
                coverOff();
                setTimeout(function () {
                    loadAll().then(function (r) {
                        if (!runParts(r.code, r.sig)) coverOff();
                        else { cacheWrite(r.code, r.sig); idbWrite(r); }
                    }).catch(function (e2) {
                        coverOff();
                        showBootError("Draco's Hexium could not load its code",
                            (lastBase || BASES[0]) + 'bundle.js\n' +
                            (lastBase || BASES[0]) + 'parts/01-core.js\n' +
                            ((e2 && e2.message) || e2) +
                            '\n\nIf those say 404: the repo is private, or bundle.js / parts are not in that folder.');
                    });
                }, 2000);
            });
        });
    }

    boot();
})();
