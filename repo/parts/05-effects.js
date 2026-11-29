/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    const ANTILAG_KEY = 'draco.antilag.on';
    const ANTICRASH_KEY = 'draco.anticrash.on';
    const LOADFIRST_KEY = 'draco.loadfirst.on';

    function antiLagSet(on) {
        try { localStorage.setItem(ANTILAG_KEY, on ? '1' : '0'); } catch (e) { }
        if (on) {
            try { debloatSite(); } catch (e) { }
            logEvent('Anti-Lag on');
        } else {
            const st = document.getElementById('draco-debloat');
            if (st) st.remove();
            logEvent('Anti-Lag off - ads and animations are back');
        }
        if (typeof refresh === 'function' && !run.stopped) refresh(true);
    }

    function antiCrashSet(on) {
        try { localStorage.setItem(ANTICRASH_KEY, on ? '1' : '0'); } catch (e) { }
        if (on) {
            try { showAntiFlash(); } catch (e) { }
            logEvent('Anti-Crash on - load shield active');
        } else {
            try { clearAntiFlash(); } catch (e) { }
            logEvent('Anti-Crash off - the raw page can flash');
        }
        if (typeof refresh === 'function' && !run.stopped) refresh(true);
    }

    function loadFirstSet(on) {
        try { localStorage.setItem(LOADFIRST_KEY, on ? '1' : '0'); } catch (e) { }
        logEvent(on ? 'Always Load First on - values paint from cache' : 'Always Load First off');
        if (on && typeof valLoad === 'function' && typeof VAL !== 'undefined' && !VAL.map) {
            try { valLoad(); } catch (e) { }
        }
        if (typeof renderSettings === 'function' && !run.stopped) renderSettings();
    }

    function closeLoadFirstDialog() {
        const el = document.getElementById('dr-loadfirst');
        if (el) el.remove();
    }

    function showLoadFirstConfirm() {
        closeLoadFirstDialog();

        const overlay = document.getElementById(ID) || document.body;
        const wrap = document.createElement('div');
        wrap.id = 'dr-loadfirst';
        wrap.className = 'dr-setfa';
        wrap.innerHTML = '' +
            '<div class="dr-lfc" role="alertdialog" aria-modal="true" ' +
                'aria-label="Turn off Always Load First?">' +
                '<h3 class="dr-lfc-title">Turn it off anyway?</h3>' +
                '<p class="dr-lfc-desc">Always Load First is what lets Draco\'s Hexium Extension load before the ' +
                    'website does. With it off the extension loads late, can look broken while it catches ' +
                    'up, and you lose the head start it gives you - Draco\'s Hexium Extension will not ' +
                    'work properly while it is off.</p>' +
                '<div class="dr-lfc-actions">' +
                    '<button type="button" class="dr-lfc-cancel" id="dr-lf-cancel">Cancel</button>' +
                    '<button type="button" class="dr-lfc-ok" id="dr-lf-ok">OK</button>' +
                '</div>' +
            '</div>';

        overlay.appendChild(wrap);

        const keep = () => {
            closeLoadFirstDialog();
            if (typeof renderSettings === 'function' && !run.stopped) renderSettings();
        };

        const ok = wrap.querySelector('#dr-lf-ok');
        const cancel = wrap.querySelector('#dr-lf-cancel');
        const x = wrap.querySelector('#dr-lf-x');

        if (ok) ok.addEventListener('click', () => {
            closeLoadFirstDialog();
            loadFirstSet(false);
        });
        if (cancel) cancel.addEventListener('click', keep);
        if (x) x.addEventListener('click', keep);
        wrap.addEventListener('click', (e) => {
            if (e.target === wrap) keep();
        });

        if (cancel) { try { cancel.focus(); } catch (e) { } }
    }

    function promoSiteRoot() {
        return document.getElementById('__next') || document;
    }

    function promoCleanHtml(el) {
        if (!el) return '';
        const clone = el.cloneNode(true);
        const strip = (node) => {
            if (!node.getAttribute) return;
            ['class', 'style', 'id', 'role', 'tabindex', 'aria-hidden', 'data-testid']
                .forEach((a) => node.removeAttribute(a));
            if (node.tagName === 'A') {
                node.removeAttribute('target');
                node.removeAttribute('rel');
            }
        };
        strip(clone);
        clone.querySelectorAll('*').forEach(strip);
        return clone.innerHTML.trim();
    }

    function scrapePromo() {
        const site = promoSiteRoot();
        const titleEl = site.querySelector('h1, [class*="title-"]');
        const subEl = site.querySelector('p[class*="subtitle"], [class*="subtitle-"]');
        const labelEl = site.querySelector('label[class*="label-"]');
        const input = site.querySelector('#promo-code-input, input[class*="input-"]');
        const check = site.querySelector('#promo-terms, input[type="checkbox"]');
        const termsEl = site.querySelector('label[class*="termsText"], [class*="termsText"]');
        const redeem = site.querySelector('button[class*="redeemButton"], form button[type="submit"]');
        const asideTitleEl = site.querySelector('aside h2');
        const img = site.querySelector('aside img, [class*="graphicImage"]');

        const helps = [];
        site.querySelectorAll('aside li a, [class*="helpList"] a').forEach((a) => {
            const text = (a.textContent || '').replace(/\s+/g, ' ').trim();
            if (text) helps.push({ text, href: withBase(a.getAttribute('href') || '') });
        });

        let message = '';
        const msgEl = document.querySelector('[class*="toast"], [class*="Toast"], [class*="notice"]');
        if (msgEl) message = (msgEl.textContent || '').replace(/\s+/g, ' ').trim();

        return {
            title: titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Redeem Hexium Codes',
            subtitle: subEl ? (subEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
            label: labelEl ? (labelEl.textContent || '').trim() : 'Code',
            placeholder: input ? (input.getAttribute('placeholder') || '') : '',
            value: input ? input.value : '',
            terms: promoCleanHtml(termsEl),
            checked: check ? !!check.checked : true,
            redeemLabel: redeem ? (redeem.textContent || '').trim() : 'Redeem',
            redeemDisabled: redeem ? !!redeem.disabled : true,
            asideTitle: asideTitleEl ? (asideTitleEl.textContent || '').trim() : 'Additional Information',
            img: img ? imageUrl(img) : '',
            message,
            helps,
        };
    }

    function promoRealInput() {
        return promoSiteRoot().querySelector('#promo-code-input, input[class*="input-"]');
    }

    function promoRealCheck() {
        return promoSiteRoot().querySelector('#promo-terms, input[type="checkbox"]');
    }

    function promoRealRedeem() {
        return promoSiteRoot().querySelector('button[class*="redeemButton"], form button[type="submit"]');
    }

    function promoSetRealInput(value) {
        const el = promoRealInput();
        if (!el) return;
        const desc = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
        if (desc && desc.set) desc.set.call(el, value);
        else el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function promoUpdateButton() {
        const input = document.getElementById('dr-promo-input');
        const check = document.getElementById('dr-promo-check');
        const btn = document.getElementById('dr-promo-redeem');
        if (!input || !check || !btn) return;
        const ready = input.value.trim().length > 0 && check.checked;
        if (btn.disabled === ready) btn.disabled = !ready;
    }

    let promoWired = false;

    function promoStatus(text, ok) {
        const el = document.getElementById('dr-promo-status');
        if (!el) return;
        if (!text) {
            setText(el, '');
            setHidden(el, true);
            return;
        }
        setText(el, text);
        el.classList.toggle('dr-promo-bad', ok === false);
        setHidden(el, false);
    }

    function promoRedeem() {
        const input = document.getElementById('dr-promo-input');
        const check = document.getElementById('dr-promo-check');
        const btn = document.getElementById('dr-promo-redeem');
        if (!input || !btn || btn.disabled) return;

        const code = input.value.trim();
        if (!code) return;

        const realCheck = promoRealCheck();
        if (realCheck && check && realCheck.checked !== check.checked) {
            if (typeof clickSiteElement === 'function') clickSiteElement(realCheck);
            else realCheck.click();
        }

        promoSetRealInput(code);

        const realBtn = promoRealRedeem();
        if (realBtn && !realBtn.disabled) {
            const clicked = (typeof clickSiteElement === 'function' && clickSiteElement(realBtn)) ||
                (typeof reactClickSiteElement === 'function' && reactClickSiteElement(realBtn));
            if (!clicked) {
                promoStatus('Could not reach the Redeem button - try again.', false);
                return;
            }
            promoStatus('Redeeming ' + code + '\u2026', true);
            setTimeout(() => {
                if (run.stopped) return;
                refresh(true);
                if (state.pageKind === 'promocodes') promoStatus('', true);
            }, 1400);
        } else {
            promoStatus('The Redeem button is not ready yet - try again in a second.', false);
        }
    }

    function bindPromoOnce() {
        if (promoWired) return;
        const form = document.getElementById('dr-promo-form');
        const input = document.getElementById('dr-promo-input');
        const check = document.getElementById('dr-promo-check');
        if (!form || !input || !check) return;
        promoWired = true;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            promoRedeem();
        });

        input.addEventListener('input', () => {
            promoUpdateButton();
            promoSetRealInput(input.value);
        });

        check.addEventListener('change', () => {
            promoUpdateButton();
            const real = promoRealCheck();
            if (real && real.checked !== check.checked) {
                if (typeof clickSiteElement === 'function') clickSiteElement(real);
                else real.click();
            }
        });

        promoUpdateButton();
    }

    function renderPromo() {
        const d = document;
        const p = state.data.promo || {};

        setText(d.getElementById('dr-promo-title'), p.title || 'Redeem Hexium Codes');
        setText(d.getElementById('dr-promo-sub'), p.subtitle || '');
        setText(d.getElementById('dr-promo-label'), p.label || 'Code');
        setText(d.getElementById('dr-promo-aside-title'), p.asideTitle || 'Additional Information');

        const input = d.getElementById('dr-promo-input');
        if (input) {
            if (p.placeholder && input.getAttribute('placeholder') !== p.placeholder) {
                input.setAttribute('placeholder', p.placeholder);
            }
            if (d.activeElement !== input && p.value && input.value !== p.value) input.value = p.value;
        }

        const termsEl = d.getElementById('dr-promo-terms');
        if (termsEl) setList(termsEl, p.terms || '');

        const check = d.getElementById('dr-promo-check');
        if (check && p.checked && !check.checked) check.checked = true;

        const help = d.getElementById('dr-promo-help');
        setList(help, (p.helps || []).map((h) =>
            '<li><a href="' + esc(h.href) + '">' + esc(h.text) + '</a></li>'
        ).join(''));

        const img = d.getElementById('dr-promo-img');
        if (img) {
            if (p.img) {
                if (img.getAttribute('src') !== p.img) img.setAttribute('src', p.img);
                setHidden(img, false);
            } else {
                setHidden(img, true);
            }
        }

        const btn = d.getElementById('dr-promo-redeem');
        if (btn && p.redeemLabel && btn.textContent !== p.redeemLabel) btn.textContent = p.redeemLabel;

        if (p.message) promoStatus(p.message, true);

        bindPromoOnce();
        promoUpdateButton();
    }


    const SHOP_LOOK = {
        bronze: { c2: '#ffd7b0', glow: 'rgba(255,176,102,.55)', fx: 'Soft glow' },
        iron: { c2: '#ffffff', glow: 'rgba(200,210,220,.55)', fx: 'Steady glow' },
        gold: { c2: '#fff3c4', glow: 'rgba(255,210,74,.60)', fx: 'Slow pulse' },
        diamond: { c2: '#e8fbff', glow: 'rgba(125,225,255,.60)', fx: 'Shimmer' },
        ruby: { c2: '#ffb3c1', glow: 'rgba(255,77,109,.60)', fx: 'Breathing pulse' },
        emerald: { c2: '#a8ffd8', glow: 'rgba(31,191,122,.60)', fx: 'Gradient flow' },
        sapphire: { c2: '#d8b4fe', glow: 'rgba(168,85,247,.65)', fx: 'Brightest glow' },
    };

    const SHOP_PERKS = {
        bronze: [
            'Bronze badge next to your name',
            'Bronze colour on your name and profile',
        ],
        iron: [
            'Everything in Bronze',
            'Iron badge + Iron colour',
        ],
        gold: [
            'Everything in Iron',
            'Gold badge + Gold colour',
        ],
        diamond: [
            'Everything in Gold',
            'Diamond badge + Diamond colour',
        ],
        ruby: [
            'Everything in Diamond',
            'Ruby badge + Ruby colour',
        ],
        emerald: [
            'Everything in Ruby',
            'Emerald badge + Emerald colour',
        ],
        sapphire: [
            'Everything in Emerald',
            'Sapphire badge + Sapphire colour',
        ],
    };
    const SHOP_RIBBON = {
        gold: 'Best value',
        sapphire: 'Top tier',
    };

    const SHOP_DISCORD = 'https://discord.gg/bqxNsegDPE';
    const SHOP_DISCORD_LABEL = "Draco's Hexium [EXTENSION]";
    const SHOP_DISCORD_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAclBMVEVYZfL///9WY/JQXvJSYPJLWvFJWPFAUPFcafKtsvi0ufhDU/GWnfb29v6TmvZOXPJyfPP6+//o6f3e4PyaofbM0Prj5fx8hfSfpfaIkPVsd/PR1PvX2ftmcfO5vfmlq/fu7/3FyfqNlfU2SPC9wvmCi/Vr1f2SAAAGXElEQVR4nO1c65qCOAzF9MLdgtxRBB15/1dc0HEEbB0GinR3Pd/8GrA9pGmapmm0DRdusLecpDC0hWAUiWNGgcvvXeP983D2gBKEAZYiBRpGjIJ3PowjFZtMR8vR6VEDpDMz/pWUnxr0LYR+iFEjHY5in5R/ZOStlK60CLV8MakqYW+ndAVJdiJSJ4pWodQA0ROflLmSmK4AZPFIpfp6lFro6TOplK7LSdNoOiRlriynFrrVJ3ViazNqgU5dUrv3GkwRgO4epPxkNVvQB0r8H1IWWZvNHcS6k3LVGLwrqPtNKlVGUI2owhup2FBHUBoY8ZWUubrZ7IKaV1JrLnnPANaSOihgy7vQDw2pM16bRh/ovNFcT6nRa8bPc7XgPXuE8QAItEipudeCRpqphH/QBTO1rSJr8QNoqyWKqVSjVIlWqEeq0FRa+L6xWFjlgw8++H8BAJB4FwQUwbvdD0AECi+0NEG/oFmhV2gEvYsXANEN53hoN2hbgYvBtu128nB0DJ28QWCYgFfu7iHKii8KwNX3C/6u9DSyqMMNTM+tXuQ7ZVftwgix6x++ahJLu+8ER09fbMeEWe704qUNYoSL3EvqzHHC0HGyOvHyAqNhaHwX5ouIC3Tvwjm1iPZx1Ys3+1W8j57fcy+eLl1aoO2fe/obIukqb5dzOW02oeQ9Cs7nc9r4uVy9Qhw1+TsiqZsU5sjgtNk4EvdzgKrfOxyDSqKo0FEOp83GkiYqKPzfuxsHX9rmyZai5TdEthxOOJEmqEZUnhyzIMcc3BFJ0SopdrODXIZWydSoFjK0CnuCjIapcCVoFZNmo+44ztYqAMmCakQ124VhoWxOElZA+pz0MRvxTL8K1xIN5x1+PU/VmfV7H3/HzGWZSfJZ+qhmkcLJEpw2m1mmyr4sQ+o4Q9UBhpvPDnz35Rx4+TieEfnAidBy7sM6yUqhvYjTrM5Cbm5bCzeZPn5ItNnb5RRhjBE9cydCdf5+XIgknU531onAQQi0e5vU47CqvLvKICPgt3CafMAPhK8WVScqwPKnd9z8MeNB59sUd7Kmg8H/zKyrEPaTebW6DhM689uYvIHoh5l+sO+JHoyBLKp+f4gfGBHFAH+FfeK2F/bbI4O3BupC+F92mTp+hK+lg+jrUJ4DzgIdCCaSAsGE/uq/hrL+43ow23VuI1NzWUSm82v4Wv/x0C5+cRuZmnmABRNnKKl6iqT8bJpNF0y+J50amP10oFMFv5Vwmk0XOXjO69l3GTwWfFo5zSZQwSJz6DUHxZOd6rWCBAvNZdpCQwWLvN/TmjbfaSCD7mxnGa+JBhMzR2zREt9NwGTe8/Pu2kdE/vREQ2ULnakI7rJiOafTXXFnhcTR92paSMEWtdd8pme353nM3nIF4Z5t1p7Y2LlAodp3ppHiG5gb/KjOi3wr7DPYNo/r6IVH7MsnJQHTsu5eDN9/ltR/aPg+pMbCXiAK9MBEk2AvEnG5Y6pFfxFImI/dNFICLyFKXhnqIfzI4y9/h2kL8tB7u+HyRWlijaTlWwmlX9x2pm7cacnrO0gIonod/Tq48SnRCSMJLzTjl1P3fUBrXs/+obARo0VmveAVm5lBUeMn7HkfVtUzomZI5w9UcDawhqlOk/J0iLvhMd+ND6fSs3WCARsZN4DlW/qsY1tgXOm3Eaqr94kZRYWX1GcnTNMw3GaJV2DaEGp/m/MlGSezLzZiPeS13c33vybgIMYQ6t991XnuVuXoMo4hmcHZa42JD+L66We+acg62qZwHPjrx1ETmgyCy+4FJGaWAMl7tPxxB1GgdaeJeywkp1EBxeVDRbYjLR95ZH4EJSxwuwqYln0bnf1oVcW3NcbfZ9pCyWaA9KJsFkQXj24fsN8Y29LQl8xjBAJFmf1hAqGsLJYS0gPNFvRP5hgx1e7AfPDBB/82KHmZR8lrTwpeEPPUvEpnKnRd+wZmqnk9MxjvHL0H7UVWJa/8blTTdHxW9Rq5khfu1SxNoGQRB7XKXbSnu7fCIGtT+QH8FAZRsoSKmsVmlCzLo0oBI3badEmpUerpnk2gUFEs8lQUS83yYc0Ivu0uLAfAOpkgvZJ0ZL2SdL2DoF7xvl2ykhV9UbyvPaCw1yhzaL8qc9jAVa8gZAsFS2decTh7eOEio4ARoXh0kdHbKAZ7c7tsOdatuReVY/0H/DVXxhlJEngAAAAASUVORK5CYII=';

    function shopTierHref(t) {
        if (t && t.itemId) {
            const slug = String(t.itemName || (t.label + ' Tier')).trim().replace(/\s+/g, '-');
            return BASE + '/catalog/' + t.itemId + '/' + slug;
        }
        const q = t.itemName || (t.label + ' Tier');
        return BASE + '/catalog?keyword=' + encodeURIComponent(q);
    }

    function shopTierStyle(t) {
        const look = SHOP_LOOK[t.key] || {};
        return '--tier: rgb(' + t.rgb + '); --tier2: ' + (look.c2 || '#ffffff') + ';' +
            ' --glow: ' + (look.glow || 'rgba(91,192,222,.55)') + ';';
    }

    function shopPreviewName() {
        const name = (state && state.data && state.data.name) ? String(state.data.name).trim() : '';
        return name ? '@' + name : '@you';
    }

    function shopCard(t) {
        const look = SHOP_LOOK[t.key] || {};
        const perks = SHOP_PERKS[t.key] || [];
        const ribbon = SHOP_RIBBON[t.key];
        return '' +
            '<article class="dr-shop-card' + (ribbon ? ' dr-shop-card-hot' : '') + '" data-tier="' + esc(t.key) + '" style="' + shopTierStyle(t) + '">' +
                (ribbon ? '<span class="dr-shop-ribbon">' + esc(ribbon) + '</span>' : '') +
                '<div class="dr-shop-card-top">' +
                    '<span class="dr-shop-tier">' + esc(t.label) + '</span>' +
                    '<span class="dr-shop-price">R$ ' + esc(t.amount) + '</span>' +
                '</div>' +
                '<div class="dr-shop-preview">' +
                    '<span class="dr-shop-name">' + esc(shopPreviewName()) + '</span>' +
                    '<span class="dr-badge-wrap dr-tier-wrap" data-tip="' +
                        esc(t.label + ' tier - ' + t.amount + ' R$') + '">' +
                        '<span class="dr-tier dr-tier-' + esc(t.key) + '">' +
                            '<span class="dr-tier-letter">D</span>' +
                        '</span>' +
                    '</span>' +
                '</div>' +
                '<ul class="dr-shop-perks">' +
                    perks.map((p) => '<li>' + esc(p) + '</li>').join('') +
                '</ul>' +
                '<a class="dr-shop-get" href="' + esc(shopTierHref(t)) + '">Get ' + esc(t.label) + '</a>' +
            '</article>';
    }

    function shopMarkup() {
        const cheap = TIERS.reduce((a, t) => (!a || t.amount < a.amount ? t : a), null);
        return '' +
            '<div class="dr-center-wrapper dr-wide dr-shop">' +
                '<div class="dr-shop-head">' +
                    '<h1 class="dr-shop-title" id="dr-shop-title">Draco\'s Shop</h1>' +
                    '<p class="dr-shop-sub">Every tier is a real catalog item, paid in Robux. You get ' +
                        'two things: the badge, and its colour on your name and profile - visible only ' +
                        'to people using Draco\'s Hexium.</p>' +
                    '<div class="dr-shop-chips">' +
                        '<span class="dr-shop-chip-soft">' + TIERS.length + ' tiers</span>' +
                        '<span class="dr-shop-chip-soft">from R$ ' + (cheap ? cheap.amount : 10) + '</span>' +
                        '<span class="dr-shop-chip-soft">claim by ticket</span>' +
                    '</div>' +
                '</div>' +
                '<div class="dr-shop-grid">' + TIERS.map(shopCard).join('') + '</div>' +
                '<div class="dr-shop-panels">' +
                    '<div class="dr-shop-note">' +
                        '<div class="dr-shop-note-main">' +
                            '<p class="dr-shop-note-tag">How to claim</p>' +
                            '<ul class="dr-shop-steps">' +
                                '<li>Buy the tier gamepass you want.</li>' +
                                '<li>Go to Connections below and press Discord.</li>' +
                                '<li>Open a ticket in ' + esc(SHOP_DISCORD_LABEL) + '.</li>' +
                                '<li>Show proof of purchase to claim your belongings.</li>' +
                            '</ul>' +
                        '</div>' +
                    '</div>' +
                    '<div class="dr-shop-conn">' +
                        '<p class="dr-shop-note-tag">Connections</p>' +
                        '<a class="dr-shop-conn-link" href="' + SHOP_DISCORD + '" target="_blank" rel="noopener noreferrer">' +
                            '<img class="dr-shop-conn-icon" src="' + SHOP_DISCORD_ICON + '" alt="Discord" width="28" height="28">' +
                            '<span class="dr-shop-conn-name">Discord</span>' +
                            '<span class="dr-shop-conn-sub">' + esc(SHOP_DISCORD_LABEL) + '</span>' +
                            '<span class="dr-shop-conn-arrow">&rsaquo;</span>' +
                        '</a>' +
                    '</div>' +
                '</div>' +
                '<button type="button" class="dr-shop-back" id="dr-shop-back">&lsaquo; Back</button>' +
            '</div>';
    }

    function openShop() {
        if (run.stopped) return;
        state.shopView = true;
        buildOverlay();
        refresh(true);
        requestAnimationFrame(() => requestAnimationFrame(() => revealScreen()));
    }

    function closeShop() {
        if (run.stopped) return;
        state.shopView = false;
        buildOverlay();
        refresh(true);
        requestAnimationFrame(() => requestAnimationFrame(() => revealScreen()));
    }


    let acceptWatchTimer = null;
    let acceptOpen = false;
    let acceptCooldownUntil = 0;

    function acceptRealBody() {
        return document.querySelector('[class*="acceptModalBody"], [class*="acceptQuestion"]');
    }

    function acceptRealButtons() {
        const body = acceptRealBody();
        if (!body) return { ok: null, cancel: null };
        const node = body.closest('[class*="modalContent"]') || body;
        const btns = Array.from(node.querySelectorAll('button'));
        let ok = null;
        let cancel = null;
        btns.forEach((b) => {
            const t = (b.textContent || '').trim().toLowerCase();
            const cls = (b.className || '').toString();
            if (!ok && (/accept|confirm|yes|ok/.test(t) || /newBuyButton/.test(cls))) ok = b;
            else if (!cancel && (/cancel|no|back/.test(t) || /newCancelButton/.test(cls))) cancel = b;
        });
        if (!ok && btns.length) ok = btns[0];
        if (!cancel && btns.length > 1) cancel = btns[btns.length - 1];
        return { ok, cancel };
    }

    function acceptShow() {
        const real = acceptRealBody();
        const modal = document.getElementById('dr-accept-modal');
        if (!real || !modal) return;

        const node = real.closest('[class*="modalContent"]') || document;
        const title = node.querySelector('[class*="modalHeaderText"], [class*="modalHeader"] h5');
        const q = node.querySelector('[class*="acceptQuestion"]');
        const b = acceptRealButtons();

        setText(document.getElementById('dr-accept-title'),
            title ? (title.textContent || '').trim() : 'Accept Request');
        setText(document.getElementById('dr-accept-q'),
            q ? (q.textContent || '').trim() : 'Are you sure you want to accept this trade?');
        const ok = document.getElementById('dr-accept-ok');
        if (ok) setText(ok, b.ok ? ((b.ok.textContent || '').trim() || 'Accept') : 'Accept');
        const cancel = document.getElementById('dr-accept-cancel');
        if (cancel) setText(cancel, b.cancel ? ((b.cancel.textContent || '').trim() || 'Cancel') : 'Cancel');

        setHidden(modal, false);
        document.documentElement.classList.add('dr-accept-open');
        acceptOpen = true;
    }

    function acceptHide() {
        const modal = document.getElementById('dr-accept-modal');
        if (modal) setHidden(modal, true);
        document.documentElement.classList.remove('dr-accept-open');
        acceptOpen = false;
    }

    function acceptTick() {
        if (run.stopped) return;
        const real = acceptRealBody();
        if (Date.now() < acceptCooldownUntil) {
            if (acceptOpen) acceptHide();
            return;
        }
        if (real && !acceptOpen) acceptShow();
        else if (!real && acceptOpen) acceptHide();
    }

    function acceptPress(kind) {
        if (kind === 'ok' && typeof guardTradeBlock === 'function' && guardTradeBlock()) return;

        const b = acceptRealButtons();
        const btn = kind === 'ok' ? b.ok : b.cancel;
        if (btn) {
            if (typeof clickSiteElement === 'function') clickSiteElement(btn);
            else btn.click();
        }
        acceptCooldownUntil = Date.now() + 1600;
        acceptHide();
        setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
    }

    function acceptForceOk() {
        const b = acceptRealButtons();
        if (b.ok) {
            if (typeof clickSiteElement === 'function') clickSiteElement(b.ok);
            else b.ok.click();
        }
        acceptCooldownUntil = Date.now() + 1600;
        acceptHide();
        setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
    }

    function startAcceptWatch() {
        if (acceptWatchTimer) return;
        acceptWatchTimer = setInterval(acceptTick, 200);
        if (run.intervals) run.intervals.add(acceptWatchTimer);
        const onKey = (e) => {
            if (!acceptOpen) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                acceptPress('cancel');
            } else if (e.key === 'Enter') {
                e.preventDefault();
                acceptPress('ok');
            }
        };
        document.addEventListener('keydown', onKey, true);
        if (run.listeners) {
            run.listeners.add(() => {
                document.removeEventListener('keydown', onKey, true);
                document.documentElement.classList.remove('dr-accept-open');
                if (acceptWatchTimer) {
                    clearInterval(acceptWatchTimer);
                    acceptWatchTimer = null;
                }
            });
        }
    }


    let toastWatchTimer = null;
    let toastShownText = '';
    let toastOpen = false;

    function bannerReal() {
        const nodes = document.querySelectorAll(
            '[class*="banner-"], [class*="Banner"], [class*="toast-"], [class*="Toast"]'
        );
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (n.closest('#' + ID)) continue;
            const cls = (n.className || '').toString();
            const text = (n.textContent || '').replace(/\s+/g, ' ').trim();
            if (!text || text.length > 260) continue;
            if (!/visible|shown|show|open|active/i.test(cls)) continue;
            return n;
        }
        return null;
    }

    function bannerKind(node) {
        const cls = (node.className || '').toString().toLowerCase();
        if (/success|accepted|complete|done|redeem/.test(cls)) return 'success';
        if (/error|fail|denied|invalid|wrong/.test(cls)) return 'error';
        return 'info';
    }

    function toastShow(node) {
        const el = document.getElementById('dr-toast');
        if (!el) return;
        const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
        const kind = bannerKind(node);
        setText(document.getElementById('dr-toast-text'), text);
        el.className = 'dr-toast dr-toast-' + kind;
        setHidden(el, false);
        document.documentElement.classList.add('dr-banner-open');
        toastShownText = text;
        toastOpen = true;
    }

    function toastHide() {
        const el = document.getElementById('dr-toast');
        if (el) setHidden(el, true);
        document.documentElement.classList.remove('dr-banner-open');
        toastShownText = '';
        toastOpen = false;
    }

    function toastTick() {
        if (run.stopped) return;
        const real = bannerReal();
        if (real) {
            const text = (real.textContent || '').replace(/\s+/g, ' ').trim();
            if (!toastOpen || text !== toastShownText) toastShow(real);
        } else if (toastOpen) {
            toastHide();
        }
    }

    function startToastWatch() {
        if (toastWatchTimer) return;
        toastWatchTimer = setInterval(toastTick, 200);
        if (run.intervals) run.intervals.add(toastWatchTimer);
        if (run.listeners) {
            run.listeners.add(() => {
                document.documentElement.classList.remove('dr-banner-open');
                if (toastWatchTimer) {
                    clearInterval(toastWatchTimer);
                    toastWatchTimer = null;
                }
            });
        }
    }


    let moneyRealTab = null;
    let moneyRealType = null;
    let moneyRealPeriod = null;
    let moneyRealMore = null;
    let moneyRealGive = null;
    let moneyRealUnit = null;
    let moneyRealConvert = null;
    let moneyRealCancel = null;
    let moneyRealPositions = [];
    let moneyRealPager = [];

    function moneyBoxes() {
        const site = document.getElementById('__next') || document;
        return Array.from(site.querySelectorAll('[class*="moneyContainer"]'));
    }

    function moneyVisibleBox() {
        const boxes = moneyBoxes();
        const visible = boxes.filter((b) => {
            const r = b.getBoundingClientRect ? b.getBoundingClientRect() : null;
            return (r && (r.width > 0 || r.height > 0)) || b.offsetParent !== null;
        });
        return (visible.length ? visible[0] : boxes[0]) || null;
    }

    function moneyCells(row) {
        return Array.from(row.children || []).map((c) => c);
    }

    function scrapeMoneyPage() {
        const site = document.getElementById('__next') || document;
        const box = moneyVisibleBox() || site;

        const tabs = [];
        Array.from(box.querySelectorAll('[class*="vTab-"]')).forEach((t) => {
            const p = t.querySelector('[class*="vTabLabel"]');
            const label = (p ? p.textContent : t.textContent || '').replace(/\s+/g, ' ').trim();
            if (!label) return;
            const cls = ((p && p.className) || '') + ' ' + (t.className || '');
            tabs.push({ label, selected: /vTagSelected/.test(cls) });
        });

        const table = box.querySelector('[class*="table-0-2-87"]') || box.querySelector('table');
        const headCells = table
            ? Array.from(table.querySelectorAll('thead th')).map((th) => (th.textContent || '').trim())
            : [];
        const summary = headCells[0] === 'Categories' || /credit/i.test(headCells[1] || '');

        const head = headCells.length ? headCells : (summary ? ['Categories', 'Credit'] : ['Date', 'Member', 'Description', 'Amount']);
        const rows = [];
        if (table) {
            Array.from(table.querySelectorAll('tbody tr')).forEach((tr) => {
                const cells = moneyCells(tr);
                if (!cells.length) return;
                const row = { cells: cells.map((c) => (c.textContent || '').replace(/\s+/g, ' ').trim()) };

                if (summary) {
                    rows.push(row);
                    return;
                }

                const memberCell = cells[1];
                if (memberCell) {
                    const a = memberCell.querySelector('a[href*="/users/"]');
                    const img = memberCell.querySelector('img');
                    const nameEl = memberCell.querySelector('[class*="sellerName"]');
                    row.member = {
                        name: (nameEl ? nameEl.textContent : memberCell.textContent || '').replace(/\s+/g, ' ').trim(),
                        href: a ? withBase(a.getAttribute('href') || '') : '',
                        img: img ? imageUrl(img) : '',
                    };
                    if (!row.member.name) row.member.name = row.cells[1];
                }

                const descCell = cells[2];
                if (descCell) {
                    const a = descCell.querySelector('a[href]');
                    row.desc = {
                        html: typeof promoCleanHtml === 'function' ? promoCleanHtml(descCell) : (descCell.textContent || '').trim(),
                        href: a ? withBase(a.getAttribute('href') || '') : '',
                        label: a ? (a.textContent || '').trim() : '',
                    };
                }

                const amountCell = cells[3];
                if (amountCell) {
                    const amountEl = amountCell.querySelector('[class*="amount"]');
                    row.amount = (amountEl ? amountEl.textContent : amountCell.textContent || '').replace(/\s+/g, ' ').trim();
                }

                rows.push(row);
            });
        }

        moneyRealType = box.querySelector('select[class*="select-0-2-84"]') ||
            (tabs.some((t) => /transaction/i.test(t.label)) ? box.querySelector('select') : null);
        moneyRealPeriod = box.querySelector('select[class*="select-0-2-139"]') || null;
        if (!moneyRealPeriod && summary) moneyRealPeriod = box.querySelector('select') || null;
        moneyRealMore = box.querySelector('[class*="more-0-2-85"], [class*="more-"]') || null;

        const filter = moneyRealType || moneyRealPeriod;
        const options = filter
            ? Array.from(filter.options).map((o) => ({ value: o.value, label: (o.textContent || '').trim() }))
            : [];
        const filterLabel = filter
            ? (((filter.closest('[class*="mb-3"]') || filter.parentElement) || {}).textContent || '')
                .replace(/\s+/g, ' ').split(':')[0].trim()
            : '';

        const totalEl = box.querySelector('[class*="robuxTotal"]');
        let total = '';
        if (totalEl) {
            const amt = totalEl.querySelector('[class*="amount"]');
            total = (amt ? amt.textContent : totalEl.textContent || '').replace(/\s+/g, ' ').replace(/total:?/i, '').trim();
        }

        const realTabLabel = (tabs.find((t) => t.selected) || {}).label || '';

        moneyRealGive = null;
        moneyRealUnit = null;
        moneyRealConvert = null;
        moneyRealCancel = null;
        moneyRealPositions = [];
        moneyRealPager = [];

        const conv = site.querySelector('[class*="innerSection"]');
        let convert = null;
        if (conv) {
            const input = conv.querySelector('input[type="text"]');
            const unit = conv.querySelector('select');
            const buttons = Array.from(conv.querySelectorAll('button'))
                .filter((b) => (b.textContent || '').trim());
            moneyRealGive = input || null;
            moneyRealUnit = unit || null;
            buttons.forEach((b) => {
                const t = (b.textContent || '').trim().toLowerCase();
                if (/convert|trade/.test(t)) moneyRealConvert = moneyRealConvert || b;
                else if (/cancel/.test(t)) moneyRealCancel = moneyRealCancel || b;
            });
            const outEl = conv.querySelector('[class*="container-0-2-155"] [class*="text-"], span[class*="text-0-2-156"]');
            const noteEl = Array.from(conv.querySelectorAll('p')).find((p) => /safe-keeping/i.test(p.textContent || ''));
            const radio = conv.querySelector('input[type="radio"]');
            const radioLabel = radio && radio.parentElement && radio.parentElement.nextElementSibling;
            convert = {
                give: input ? input.value : '',
                unit: unit ? unit.value : '',
                units: unit ? Array.from(unit.options).map((o) => ({ value: o.value, label: (o.textContent || '').trim() })) : [],
                get: outEl ? (outEl.textContent || '').trim() : '-',
                note: noteEl ? (noteEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                kind: radioLabel ? (radioLabel.textContent || '').trim() : 'Convert',
                hasConvert: !!moneyRealConvert,
                hasCancel: !!moneyRealCancel,
                canConvert: !!(moneyRealConvert && !moneyRealConvert.disabled),
                convertLabel: moneyRealConvert ? (moneyRealConvert.textContent || '').trim() : 'Convert',
                cancelLabel: moneyRealCancel ? (moneyRealCancel.textContent || '').trim() : 'Cancel',
            };
        }

        const market = [];
        const pairs = site.querySelectorAll('p.fw-bolder, p[class*="fw-bolder"]');
        Array.from(pairs).forEach((p) => {
            const label = (p.textContent || '').trim();
            const valueEl = p.nextElementSibling;
            if (!label || !valueEl) return;
            const value = (valueEl.textContent || '').replace(/\s+/g, ' ').trim();
            if (!value) return;
            if (/available tickets/i.test(label)) {
                const holder = valueEl.closest('.w-100') || valueEl.parentElement || valueEl;
                const rows = Array.from(holder.querySelectorAll('p'))
                    .map((n) => (n.textContent || '').trim())
                    .filter((t) => t && !/available tickets/i.test(t))
                    .slice(-18);
                market.push({ label: 'Available Tickets', value: rows.length + ' offers', list: rows });
            } else if (/available robux/i.test(label)) {
                market.push({ label, value, list: [] });
            } else {
                market.push({ label, value, list: [] });
            }
        });

        const openTradesEl = site.querySelector('[class*="main-0-2-"] p');
        const openTrades = openTradesEl ? (openTradesEl.textContent || '').replace(/\s+/g, ' ').trim() : '';

        moneyRealPositions = Array.from(site.querySelectorAll('[class*="wrapper-0-2-142"], a[class*="wrapper-"]'))
            .filter((a) => /positions/i.test(a.textContent || ''));
        moneyRealPager = Array.from(site.querySelectorAll('p.cursor-pointer span, p[class*="cursor-pointer"] span'))
            .filter((s) => /first|previous|next/i.test(s.textContent || ''));

        return {
            summary,
            head: head.slice(0, 4),
            rows: rows.slice(0, 200),
            tabs: tabs.slice(0, 6),
            activeTab: realTabLabel,
            filter: {
                label: filterLabel || (summary ? 'Time Period' : 'Transaction Type'),
                value: filter ? filter.value : '',
                options,
            },
            total,
            canMore: !!moneyRealMore,
            convert,
            market: market.slice(0, 8),
            openTrades,
            canPager: moneyRealPager.length > 0,
        };
    }

    function renderMoneyPage() {
        const d = document;
        const m = state.data.money || {};
        const headEl = d.getElementById('dr-money-head');
        const bodyEl = d.getElementById('dr-money-body');

        setText(d.getElementById('dr-money-title'), 'Transactions');
        setText(d.getElementById('dr-money-sub'),
            m.summary
                ? 'What your places, sales and stipends brought in.'
                : 'Everything you bought, sold and traded, newest first.');

        const tabsEl = d.getElementById('dr-money-tabs');
        const tabHtml = (m.tabs || []).map((t) =>
            '<button type="button" class="dr-money-tab' + (t.selected ? ' dr-money-tab-on' : '') + '"' +
            ' data-moneytab="' + esc(t.label) + '">' + esc(t.label.replace(/\s+$/, '')) + '</button>'
        ).join('');
        setList(tabsEl, tabHtml);

        const filtersEl = d.getElementById('dr-money-filters');
        const f = m.filter || {};
        if (f.options && f.options.length) {
            setList(filtersEl,
                '<label class="dr-money-flabel">' + esc(f.label || 'Filter') + '</label>' +
                '<select class="dr-money-select" id="dr-money-select">' +
                    f.options.map((o) =>
                        '<option value="' + esc(o.value) + '"' + (o.value === f.value ? ' selected' : '') + '>' +
                        esc(o.label) + '</option>').join('') +
                '</select>');
        } else {
            setList(filtersEl, '');
        }

        if (headEl) {
            headEl.innerHTML = '<tr>' + (m.head || []).map((h) =>
                '<th class="dr-money-th">' + esc(h) + '</th>').join('') + '</tr>';
        }

        if (bodyEl) {
            const rows = m.rows || [];
            const html = rows.map((row) => {
                if (m.summary) {
                    const cat = row.cells[0] || '';
                    const val = row.cells[1] || '';
                    return '<tr class="dr-money-tr">' +
                        '<td class="dr-money-td">' + esc(cat) + '</td>' +
                        '<td class="dr-money-td dr-money-num">' + (val ? esc(val) : '—') + '</td>' +
                    '</tr>';
                }
                const member = row.member || {};
                const desc = row.desc || {};
                const when = row.cells[0] || '';
                return '<tr class="dr-money-tr">' +
                    '<td class="dr-money-td dr-money-date">' + esc(when) + '</td>' +
                    '<td class="dr-money-td">' +
                        '<span class="dr-money-member">' +
                            (member.img ? '<img class="dr-money-av" src="' + esc(member.img) + '" alt="">' : '') +
                            (member.href
                                ? '<a href="' + esc(member.href) + '">' + esc(member.name || '') + '</a>'
                                : '<span>' + esc(member.name || '—') + '</span>') +
                        '</span>' +
                    '</td>' +
                    '<td class="dr-money-td">' + (desc.html || esc(row.cells[2] || '')) + '</td>' +
                    '<td class="dr-money-td dr-money-num">' +
                        '<span class="dr-money-amount"><span class="icon-nav-robux"></span>' +
                        esc(row.amount || row.cells[3] || '0') + '</span>' +
                    '</td>' +
                '</tr>';
            }).join('');
            setList(bodyEl, html);
            setHidden(d.getElementById('dr-money-empty'), rows.length > 0);
        }

        const totalEl = d.getElementById('dr-money-total');
        if (totalEl) {
            if (m.total) {
                setText(totalEl, 'TOTAL  R$ ' + m.total);
                setHidden(totalEl, false);
            } else {
                setHidden(totalEl, true);
            }
        }

        setHidden(d.getElementById('dr-money-more'), !m.canMore);

        const convEl = d.getElementById('dr-money-convert');
        const cv = m.convert;
        setHidden(convEl, !cv);
        if (cv) {
            setText(d.getElementById('dr-money-kind'), cv.kind || 'Convert');
            const give = d.getElementById('dr-money-give');
            if (give && d.activeElement !== give && give.value !== (cv.give || '')) give.value = cv.give || '';
            const unit = d.getElementById('dr-money-unit');
            if (unit) {
                setList(unit, (cv.units || []).map((u) =>
                    '<option value="' + esc(u.value) + '"' + (u.value === cv.unit ? ' selected' : '') + '>' +
                    esc(u.label) + '</option>').join(''));
            }
            setText(d.getElementById('dr-money-get'), cv.get || '-');
            setText(d.getElementById('dr-money-note'), cv.note ||
                'Your money will be held for safe-keeping until the conversion executes or you cancel your position.');
            setHidden(d.getElementById('dr-money-convert-btn'), !cv.hasConvert);
            setHidden(d.getElementById('dr-money-cancel-btn'), !cv.hasCancel);
            const cbtn = d.getElementById('dr-money-convert-btn');
            if (cbtn && cv.convertLabel) setText(cbtn, cv.convertLabel);
            const xbtn = d.getElementById('dr-money-cancel-btn');
            if (xbtn && cv.cancelLabel) setText(xbtn, cv.cancelLabel);

            const mkt = d.getElementById('dr-money-mkt');
            setList(mkt, (m.market || []).map((x) => {
                const value = x.value || (x.list && x.list[0]) || '\u2014';
                return '<div class="dr-money-mkt-row">' +
                    '<span class="dr-money-mkt-k">' + esc(x.label) + '</span>' +
                    '<span class="dr-money-mkt-v">' + esc(value) + '</span>' +
                '</div>';
            }).join(''));

            const tickets = (m.market || []).find((x) => /available tickets/i.test(x.label));
            setList(d.getElementById('dr-money-tickets'),
                tickets && tickets.list
                    ? tickets.list.map((v) => '<span class="dr-money-ticket">' + esc(v) + '</span>').join('')
                    : '');
        }

        setText(d.getElementById('dr-money-open'), m.openTrades || '');
        setHidden(d.getElementById('dr-money-pager'), !m.canPager);

        const onConverterTab = /convert.*currency|trade currency/i.test(m.activeTab || '');
        if (onConverterTab && !m.convert && !state.moneyAutoOpen) {
            state.moneyAutoOpen = true;
            moneyOpenPanel('convert');
        }
        if (!onConverterTab) state.moneyAutoOpen = false;
    }

    function moneyWireScreen(screen) {
        screen.addEventListener('click', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            const tab = t.closest('[data-moneytab]');
            if (tab) {
                e.preventDefault();
                moneyPickTab(tab.getAttribute('data-moneytab'));
                return;
            }
            if (t.closest('#dr-money-more')) {
                e.preventDefault();
                moneyLoadMore();
                return;
            }
            const openCv = t.closest('#dr-money-open-convert');
            if (openCv) {
                e.preventDefault();
                moneyOpenPanel('convert');
                return;
            }
            const openTr = t.closest('#dr-money-open-trade');
            if (openTr) {
                e.preventDefault();
                moneyOpenPanel('trade');
                return;
            }
            const conv = t.closest('#dr-money-convert-btn');
            if (conv) {
                e.preventDefault();
                moneyConvertPress(false);
                return;
            }
            const cancel = t.closest('#dr-money-cancel-btn');
            if (cancel) {
                e.preventDefault();
                moneyConvertPress(true);
                return;
            }
            const page = t.closest('[data-mpage]');
            if (page) {
                e.preventDefault();
                moneyPagePress(page.getAttribute('data-mpage'));
            }
        });
        screen.addEventListener('change', (e) => {
            if (e.target && e.target.id === 'dr-money-select') moneySetFilter(e.target.value);
            if (e.target && e.target.id === 'dr-money-unit') moneySetUnit(e.target.value);
        });
        screen.addEventListener('input', (e) => {
            if (e.target && e.target.id === 'dr-money-give') {
                const clean = e.target.value.replace(/[^0-9.]/g, '');
                if (clean !== e.target.value) e.target.value = clean;
                moneySetGive(clean);
            }
        });
    }

    function moneySetGive(value) {
        if (!moneyRealGive) return;
        const desc = window.HTMLInputElement && Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
        if (desc && desc.set) desc.set.call(moneyRealGive, value);
        else moneyRealGive.value = value;
        moneyRealGive.dispatchEvent(new Event('input', { bubbles: true }));
        moneyRealGive.dispatchEvent(new Event('change', { bubbles: true }));
        try { moneyRealGive.dispatchEvent(new Event('focusout', { bubbles: true })); } catch (e) { }
        [400, 900].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }

    function moneySetUnit(value) {
        if (!moneyRealUnit) return;
        moneyRealUnit.value = value;
        moneyRealUnit.dispatchEvent(new Event('change', { bubbles: true }));
        moneyRealUnit.dispatchEvent(new Event('input', { bubbles: true }));
        [400, 900].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }

    function moneyOpenPanel(kind) {
        const site = document.getElementById('__next') || document;
        const wanted = kind === 'trade' ? /^trade$/i : /^convert$/i;
        let target = null;
        Array.from(site.querySelectorAll('button, [role="button"]')).forEach((b) => {
            if (target) return;
            if (b.closest && b.closest('#' + ID)) return;
            const label = (b.textContent || '').replace(/\s+/g, ' ').trim();
            if (wanted.test(label)) target = b;
        });
        if (target && typeof clickSiteElement === 'function') clickSiteElement(target);
        const say = (txt) => {
            const el = document.getElementById('dr-money-status');
            if (el) setText(el, txt || '');
        };
        say(target ? (kind === 'trade' ? 'Opening trade panel...' : 'Opening converter...') :
            'Could not find the site button - reload the page and try again.');
        [250, 600, 1100].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
        setTimeout(() => say(''), 2600);
    }

    function moneyConvertPress(cancel) {
        const say = (txt) => {
            const el = document.getElementById('dr-money-status');
            if (el) setText(el, txt || '');
        };

        if (cancel) {
            if (moneyRealCancel && typeof clickSiteElement === 'function') clickSiteElement(moneyRealCancel);
            say('Position cancelled.');
            setTimeout(() => say(''), 1800);
            [400, 900].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
            return;
        }

        const giveEl = document.getElementById('dr-money-give');
        const value = giveEl ? String(giveEl.value || '').trim() : '';
        if (!value || !/^[0-9]+(\.[0-9]+)?$/.test(value)) {
            say('Enter how much you want to give first.');
            return;
        }

        moneySetGive(value);
        const unitEl = document.getElementById('dr-money-unit');
        if (unitEl) moneySetUnit(unitEl.value);

        say('Converting\u2026');
        const attempt = (left) => {
            if (run.stopped) return;
            if (!moneyRealConvert) {
                say('Could not reach the Convert button - reload the page.');
                return;
            }
            if (moneyRealConvert.disabled) {
                if (left > 0) {
                    setTimeout(() => attempt(left - 1), 300);
                    return;
                }
                say('That amount is not valid for this conversion.');
                return;
            }
            if (typeof clickSiteElement === 'function') clickSiteElement(moneyRealConvert);
            [500, 1000, 1600].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
            setTimeout(() => { if (!run.stopped) say(''); }, 2600);
        };
        setTimeout(() => attempt(3), 150);
    }

    function moneyPagePress(label) {
        const want = String(label || '').toLowerCase();
        const target = moneyRealPager.find((s) => (s.textContent || '').trim().toLowerCase() === want);
        if (target && typeof clickSiteElement === 'function') clickSiteElement(target);
        [400, 900].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }

    function moneyPickTab(label) {
        const box = moneyVisibleBox();
        if (!box) return;
        const want = String(label || '').replace(/\s+/g, ' ').trim().toLowerCase();
        let target = null;
        Array.from(box.querySelectorAll('[class*="vTab-"]')).forEach((t) => {
            const p = t.querySelector('[class*="vTabLabel"]');
            const text = (p ? p.textContent : t.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
            if (!target && text === want) target = p || t;
        });
        if (target && typeof clickSiteElement === 'function') clickSiteElement(target);
        [250, 700, 1400].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }

    function moneySetFilter(value) {
        const real = moneyRealType || moneyRealPeriod;
        if (!real) return;
        real.value = value;
        real.dispatchEvent(new Event('change', { bubbles: true }));
        real.dispatchEvent(new Event('input', { bubbles: true }));
        [250, 800].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }

    function moneyLoadMore() {
        if (!moneyRealMore) return;
        if (typeof clickSiteElement === 'function') clickSiteElement(moneyRealMore);
        [400, 1000].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }


    const ACCENT_ORDER = ['blue', 'teal', 'cyan', 'violet', 'pink', 'lime', 'amber', 'red'];
    const ACCENTS = {
        blue:     { label: 'Blue (default)', a: '#5b8cff', b: '#3f6ae0', rgb: '91,140,255',  logo: 'blue' },
        teal:     { label: 'Teal',           a: '#5bc0de', b: '#2f9fbe', rgb: '91,192,222',  logo: 'teal' },
        cyan:     { label: 'Cyan',           a: '#22d3ee', b: '#0e9cb4', rgb: '34,211,238',  logo: 'teal' },
        violet:   { label: 'Violet',         a: '#8b5cf6', b: '#6d28d9', rgb: '139,92,246',  logo: 'violet' },
        pink:     { label: 'Pink',           a: '#ff5fa2', b: '#e0438a', rgb: '255,95,162',  logo: 'pink' },
        lime:     { label: 'Lime',           a: '#a3e635', b: '#6ea316', rgb: '163,230,53',  logo: 'lime' },
        amber:    { label: 'Amber',          a: '#ffb020', b: '#c98600', rgb: '255,176,32',  logo: 'gold' },
        red:      { label: 'Red',            a: '#ff4747', b: '#c02727', rgb: '255,71,71',   logo: 'ruby' },
        bronze:   { label: 'Bronze',   a: '#ff9a52', b: '#c4652c', rgb: '255,154,82',  logo: 'bronze' },
        iron:     { label: 'Iron',     a: '#c8d2dc', b: '#8b98a6', rgb: '200,210,220', logo: 'iron' },
        gold:     { label: 'Gold',     a: '#ffd24a', b: '#c79a1e', rgb: '255,210,74',  logo: 'gold' },
        diamond:  { label: 'Diamond',  a: '#7de1ff', b: '#3aa9cc', rgb: '125,225,255', logo: 'diamond' },
        ruby:     { label: 'Ruby',     a: '#ff4d6d', b: '#b81f3c', rgb: '255,77,109',  logo: 'ruby' },
        emerald:  { label: 'Emerald',  a: '#1fbf7a', b: '#0d7a4c', rgb: '31,191,122',  logo: 'emerald' },
        sapphire: { label: 'Sapphire', a: '#a855f7', b: '#6d28d9', rgb: '168,85,247',  logo: 'sapphire' },
    };
    const ACCENT_DEFAULT = 'blue';

    const ACCENT_CUSTOM_KEY = 'draco.accent.custom';

    function hexToRgb(hex) {
        let h = String(hex || '').replace('#', '').trim();
        if (h.length === 3) h = h.split('').map((c) => c + c).join('');
        if (!/^[0-9a-f]{6}$/i.test(h)) return null;
        return {
            r: parseInt(h.slice(0, 2), 16),
            g: parseInt(h.slice(2, 4), 16),
            b: parseInt(h.slice(4, 6), 16),
        };
    }

    function shadeHex(hex, amount) {
        const rgb = hexToRgb(hex);
        if (!rgb) return hex;
        const mix = (v) => Math.max(0, Math.min(255, Math.round(v * amount)));
        return '#' + [mix(rgb.r), mix(rgb.g), mix(rgb.b)].map((v) => v.toString(16).padStart(2, '0')).join('');
    }

    function accentCustom() {
        try {
            const v = localStorage.getItem(ACCENT_CUSTOM_KEY);
            return hexToRgb(v) ? v : '';
        } catch (e) { return ''; }
    }

    function accentCustomSet(hex) {
        const clean = hexToRgb(hex) ? String(hex).toLowerCase() : '';
        try {
            if (clean) localStorage.setItem(ACCENT_CUSTOM_KEY, clean);
            else localStorage.removeItem(ACCENT_CUSTOM_KEY);
        } catch (e) { }
        applyAccent();
    }

    function hueOf(hex) {
        const rgb = hexToRgb(hex);
        if (!rgb) return null;
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const d = max - min;
        if (!d) return 0;
        let h;
        if (max === r) h = ((g - b) / d) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
        return h < 0 ? h + 360 : h;
    }

    function accentLogoKey() {
        const custom = accentCustom();
        if (!custom) {
            const key = accentName();
            return (ACCENTS[key] && ACCENTS[key].logo) || key;
        }
        const target = hueOf(custom);
        if (target === null) return ACCENT_DEFAULT;
        let best = ACCENT_DEFAULT;
        let bestGap = 999;
        ACCENT_ORDER.forEach((k) => {
            const h = hueOf(ACCENTS[k].a);
            if (h === null) return;
            let gap = Math.abs(h - target);
            if (gap > 180) gap = 360 - gap;
            if (gap < bestGap) { bestGap = gap; best = k; }
        });
        return (ACCENTS[best] && ACCENTS[best].logo) || best;
    }
    function accentLook() {
        const custom = accentCustom();
        if (custom) {
            const rgb = hexToRgb(custom);
            return {
                label: 'Custom',
                a: custom,
                b: shadeHex(custom, 0.74),
                rgb: rgb.r + ',' + rgb.g + ',' + rgb.b,
                logo: 'blue',
            };
        }
        return ACCENTS[accentName()] || ACCENTS[ACCENT_DEFAULT];
    }

    function accentName() {
        try {
            const v = localStorage.getItem('draco.accent');
            return ACCENTS[v] ? v : ACCENT_DEFAULT;
        } catch (e) { return ACCENT_DEFAULT; }
    }


    function accentSet(name) {
        try { localStorage.removeItem(ACCENT_CUSTOM_KEY); } catch (e) { }
        try { localStorage.setItem('draco.accent', ACCENTS[name] ? name : ACCENT_DEFAULT); } catch (e) { }
        applyAccent();
    }

    function accentParam() {
        const a = typeof accentLook === 'function' ? accentLook() : null;
        if (!a || !a.a) return '';
        const hex = String(a.a).replace('#', '').trim();
        return /^[0-9a-f]{6}$/i.test(hex) ? hex.toLowerCase() : '';
    }

    function accentCookieSeed() {
        try {
            const hex = accentParam();
            if (!hex) return;
            const host = String(location.hostname || '');
            const dom = /(^|\.)hexium\.wtf$/i.test(host) ? ';domain=.hexium.wtf'
                : (/(^|\.)hexium\.zip$/i.test(host) ? ';domain=.hexium.zip' : '');
            document.cookie = 'dr_accent=' + hex + ';path=/' + dom + ';max-age=31536000;SameSite=Lax';
        } catch (e) { }
    }

    function applyAccent() {
        const root = document.getElementById(ID);
        if (!root) return;
        const a = accentLook();
        root.style.setProperty('--dr-accent', a.a);
        root.style.setProperty('--dr-accent-2', a.b);
        root.style.setProperty('--dr-accent-rgb', a.rgb);
        root.style.setProperty('--dr-accent-glow', 'rgba(' + a.rgb + ', .45)');
        try {
            const doc = document.documentElement;
            if (doc) {
                doc.style.setProperty('--dr-accent', a.a);
                doc.style.setProperty('--dr-accent-2', a.b);
                doc.style.setProperty('--dr-accent-rgb', a.rgb);
                doc.style.setProperty('--dr-accent-glow', 'rgba(' + a.rgb + ', .45)');
            }
        } catch (e) { }
        root.style.setProperty('--dr-accent-grad',
            'linear-gradient(115deg, ' + a.a + ', ' + a.b + ', ' + a.a + ', ' + a.b + ', ' + a.a + ')');

        try {
            if (typeof logoSource === 'function') {
                const src = logoSource();
                document.querySelectorAll('#' + ID + ' img.dr-logo').forEach((img) => {
                    if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
                });
            }
        } catch (e) { }

        try { if (typeof applyBadgeColor === 'function') applyBadgeColor(); } catch (e2) { }
        try { accentCookieSeed(); } catch (e3) { }
    }

    const BADGE_COLORS = {
        accent:   { label: 'Accent Color', accent: true },
        bronze:   { label: 'Bronze',   a: '#ffc79a', b: '#ff9a52', c: '#c4652c', glow: 'rgba(255,154,82,.55)' },
        iron:     { label: 'Iron',     a: '#f4f7fb', b: '#c8d2dc', c: '#8b98a6', glow: 'rgba(200,210,220,.55)' },
        gold:     { label: 'Gold',     a: '#fff3c4', b: '#ffd24a', c: '#c79a1e', glow: 'rgba(255,210,74,.60)' },
        diamond:  { label: 'Diamond',  a: '#e8fbff', b: '#7de1ff', c: '#3aa9cc', glow: 'rgba(125,225,255,.60)' },
        ruby:     { label: 'Ruby',     a: '#ffb3c1', b: '#ff4d6d', c: '#b81f3c', glow: 'rgba(255,77,109,.60)' },
        emerald:  { label: 'Emerald',  a: '#a8ffd8', b: '#1fbf7a', c: '#0d7a4c', glow: 'rgba(31,191,122,.60)' },
        sapphire: { label: 'Sapphire', a: '#e2ccff', b: '#a855f7', c: '#6d28d9', glow: 'rgba(168,85,247,.65)' },
        rainbow:  { label: 'Rainbow',  a: '#ff4d6d', b: '#7de1ff', c: '#a855f7', glow: 'rgba(168,85,247,.60)', rainbow: true },
    };
    const BADGE_ORDER = ['bronze', 'iron', 'gold', 'diamond', 'ruby', 'emerald', 'sapphire'];

    const FAST_KEY = 'draco.fast.v1';

    function fastState() {
        try {
            const raw = localStorage.getItem(FAST_KEY);
            const v = raw ? JSON.parse(raw) : null;
            return v && typeof v === 'object' ? v : {};
        } catch (e) { return {}; }
    }

    function fastOn(kind) {
        return fastState()[kind] === true;
    }

    function fastSet(kind, on) {
        try {
            const next = Object.assign({}, fastState());
            if (on) next[kind] = true;
            else delete next[kind];
            localStorage.setItem(FAST_KEY, JSON.stringify(next));
        } catch (e) { }
        if (typeof fastApply === 'function') fastApply();
    }

    function feedTiersOf(id) {
        try {
            const feed = window.__dracoBadges;
            if (!feed || typeof feed.tiers !== 'function') return [];
            return feed.tiers(String(id || '')) || [];
        } catch (e) { return []; }
    }

    function selfIdAny() {
        try {
            const v = localStorage.getItem('draco.self.id');
            if (v) return String(v);
        } catch (e) { }

        const direct = (state && state.data && state.data.id) || '';
        if (direct) return String(direct);

        const name = String((state && state.data && state.data.name) || '')
            .replace(/^@/, '').trim().toLowerCase();
        if (!name) return '';

        try {
            const feed = window.__dracoBadges;
            const map = feed && typeof feed.map === 'function' ? feed.map() : null;
            if (!map) return '';
            const keys = Object.keys(map);
            for (let i = 0; i < keys.length; i += 1) {
                const rec = map[keys[i]];
                if (rec && String(rec.name || '').trim().toLowerCase() === name) return String(keys[i]);
            }
        } catch (e) { }
        return '';
    }

    function badgeColorOwned() {
        try {
            const id = selfIdAny();
            if (!id) return [];
            const tiers = feedTiersOf(id);
            if (!tiers.length) return [];
            return BADGE_ORDER.filter((k) => tiers.indexOf(k) !== -1);
        } catch (e) { return []; }
    }
    function extraUnlocked() {
        try {
            const id = selfIdAny();
            if (!id) return false;
            const feed = window.__dracoBadges;
            if (!feed || typeof feed.tiers !== 'function') return false;
            const tiers = feed.tiers(id) || [];
            return tiers.indexOf('sapphire') !== -1;
        } catch (e) { return false; }
    }
    function badgeColorName() {
        try {
            const v = localStorage.getItem('draco.badge.color');
            return BADGE_COLORS[v] ? v : '';
        } catch (e) { return ''; }
    }

    function badgeColorSet(name) {
        const pick = BADGE_COLORS[name] ? name : '';
        try { localStorage.setItem('draco.badge.color', pick); } catch (e) { }
        applyBadgeColor();
    }

    function applyBadgeColor() {
        const ID = 'hexium-draco-overlay';
        const key = badgeColorName();
        const bc = key ? BADGE_COLORS[key] : null;

        let st = document.getElementById('dr-name-color');
        const clear = () => {
            if (st && st.remove) st.remove();
            else if (st && st.parentNode) st.parentNode.removeChild(st);
        };

        if (!bc || bc.accent) { clear(); return; }

        const ownedAll = () => {
            let local = [];
            try {
                const id = (state && state.data) ? (state.data.id || state.viewedId || '') : '';
                local = (typeof ownedTiers === 'function') ? ownedTiers(id) : [];
            } catch (e) { local = []; }

            let feed = [];
            try {
                const sid = selfIdAny();
                feed = sid ? feedTiersOf(sid) : [];
            } catch (e) { feed = []; }

            const out = local.slice();
            feed.forEach((t) => { if (out.indexOf(t) === -1) out.push(t); });
            return out;
        };

        const ownsAll = () => {
            try {
                if (typeof isOwner === 'function' && isOwner()) return true;
                const list = ownedAll();
                return (typeof TIERS !== 'undefined') && TIERS.length > 0 &&
                    TIERS.every((t) => list.indexOf(t.key) !== -1);
            } catch (e) { return false; }
        };

        if (bc.rainbow) {
            if (!ownsAll()) { clear(); return; }
        } else if (ownedAll().indexOf(key) === -1) {
            clear();
            return;
        }

        const a = bc.a;
        const b = bc.rainbow ? '#7de1ff' : bc.b;
        const glow = bc.glow || 'rgba(255,255,255,.35)';

        const paint = '#' + ID + ' .dr-pname-text, #' + ID + ' #dr-user-name {' +
            'background-image: linear-gradient(90deg, ' + a + ', ' + b + ');' +
            'background-size: 200% 100%;' +
            '-webkit-background-clip: text; background-clip: text;' +
            '-webkit-text-fill-color: transparent; color: transparent;' +
            'filter: drop-shadow(0 0 10px ' + glow + ');' +
        '}';

        const rainbow = bc.rainbow
            ? '#' + ID + ' .dr-pname-text, #' + ID + ' #dr-user-name {' +
                'background-image: linear-gradient(90deg, #ff4d6d, #ffd24a, #1fbf7a, #7de1ff, #a855f7, #ff4d6d);' +
                'background-size: 300% 100%; animation: drNameRainbow 6s linear infinite;' +
              '}' +
              '@keyframes drNameRainbow {' +
                '0% { background-position: 0% 50%; }' +
                '100% { background-position: 300% 50%; }' +
              '}'
            : '';

        if (!st) {
            st = document.createElement('style');
            st.id = 'dr-name-color';
            document.head.appendChild(st);
        }
        st.textContent = paint + rainbow;
    }
    const GREETINGS = ['Sup', 'Greetings', 'Welcome back', 'Hey there', 'Yo', 'Ahoy', 'Salutations', "What's good"];

    function greetPref() {
        try {
            const v = localStorage.getItem('draco.greeting.v1');
            return v && v !== 'random' ? v : 'random';
        } catch (e) {
            return 'random';
        }
    }

    function greetOn() {
        try { return localStorage.getItem('draco.greet.on') !== '0'; } catch (e) { return true; }
    }

    function greetSetOn(on) {
        try { localStorage.setItem('draco.greet.on', on ? '1' : '0'); } catch (e) { }
    }

    function greetSet(v) {
        const val = v && v !== 'random' && GREETINGS.indexOf(v) !== -1 ? v : 'random';
        try { localStorage.setItem('draco.greeting.v1', val); } catch (e) { }
        return val;
    }

    function cacheCleanOn() {
        try { return localStorage.getItem('draco.cache.clean') === '1'; } catch (e) { return false; }
    }

    function cacheCleanSet(on) {
        try {
            if (on) localStorage.setItem('draco.cache.clean', '1');
            else localStorage.removeItem('draco.cache.clean');
        } catch (e) { }
        if (on) cacheCleanNow();
        return !!on;
    }

    function cacheCleanNow() {
        try {
            Object.keys(localStorage)
                .filter((k) => k.startsWith('draco.cf.badges'))
                .forEach((k) => localStorage.removeItem(k));
        } catch (e) { }

        try {
            if (typeof caches !== 'undefined' && caches.keys) {
                caches.keys().then((keys) => keys.forEach((k) => caches.delete(k))).catch(() => {});
            }
        } catch (e) { }

        try { if (typeof cfFreshReset === 'function') cfFreshReset(); } catch (e) { }
        return true;
    }
    function valBadgesOn() {
        try { return localStorage.getItem('draco.valbadges.on') !== '0'; } catch (e) { return true; }
    }

    function valBadgesSet(on) {
        try { localStorage.setItem('draco.valbadges.on', on ? '1' : '0'); } catch (e) { }
    }

    function guardOn() {
        try { return localStorage.getItem('draco.guard.on') !== '0'; } catch (e) { return true; }
    }

    function guardSet(on) {
        try { localStorage.setItem('draco.guard.on', on ? '1' : '0'); } catch (e) { }
    }

    function guardPct() {
        try {
            const v = Number(localStorage.getItem('draco.guard.pct'));
            return isFinite(v) && v > 0 ? Math.min(90, Math.round(v)) : 15;
        } catch (e) { return 15; }
    }

    function guardPctSet(v) {
        const n = Math.max(5, Math.min(60, Math.round(Number(v) || 15)));
        try { localStorage.setItem('draco.guard.pct', String(n)); } catch (e) { }
        return n;
    }

    function guardTradeSides() {
        if (typeof valOf !== 'function' || typeof VAL === 'undefined' || !VAL.map) return null;
        const t = state.data && state.data.trade;
        if (!t || !t.sections || t.sections.length < 2) return null;

        const sideVal = (items) => (items || []).reduce((sum, item) => {
            const id = (typeof catalogId === 'function' ? catalogId(item.href) : null) ||
                (typeof valIdByName === 'function' ? valIdByName(item.name) : null);
            const vd = id ? valOf(id) : null;
            if (!vd) return sum;
            return sum + ((vd.value != null ? vd.value : vd.rap) || 0);
        }, 0);

        const give = sideVal(t.sections[0].items);
        const get = sideVal(t.sections[1].items);
        if (!give && !get) return null;
        const diff = get - give;
        return { give, get, diff, pct: give > 0 ? Math.round((diff / give) * 100) : null };
    }

    function guardTradeBlock() {
        if (!guardOn()) return false;
        const sides = guardTradeSides();
        if (!sides || sides.diff >= 0) return false;
        const loss = Math.abs(sides.diff);
        const pct = sides.pct == null ? null : Math.abs(sides.pct);
        if (pct == null || pct < guardPct()) return false;

        guardShow(sides);
        return true;
    }

    function guardShow(sides) {
        const modal = document.getElementById('dr-guard-modal');
        if (!modal) return;
        const loss = Math.abs(sides.diff);
        const pct = sides.pct == null ? null : Math.abs(sides.pct);
        setText(document.getElementById('dr-guard-head'),
            'Hold up - this trade loses you R$ ' + (typeof valFmt === 'function' ? valFmt(loss) : loss));
        setText(document.getElementById('dr-guard-body'),
            'You give R$ ' + (typeof valFmt === 'function' ? valFmt(sides.give) : sides.give) +
            ' and get R$ ' + (typeof valFmt === 'function' ? valFmt(sides.get) : sides.get) +
            (pct != null ? ' (' + pct + '% down)' : '') +
            '. Your guard is set to warn at ' + guardPct() + '% or worse.');
        setHidden(modal, false);
        document.documentElement.classList.add('dr-guard-open');
    }

    function guardHide() {
        const modal = document.getElementById('dr-guard-modal');
        if (modal) setHidden(modal, true);
        document.documentElement.classList.remove('dr-guard-open');
    }

    function guardWire(screen) {
        const modal = screen.querySelector('#dr-guard-modal');
        if (!modal) return;
        const anyway = screen.querySelector('#dr-guard-anyway');
        if (anyway) {
            anyway.addEventListener('click', (e) => {
                e.preventDefault();
                guardHide();
                if (typeof acceptForceOk === 'function') acceptForceOk();
            });
        }
        const cancel = screen.querySelector('#dr-guard-cancel');
        if (cancel) {
            cancel.addEventListener('click', (e) => {
                e.preventDefault();
                guardHide();
            });
        }
        const back = screen.querySelector('#dr-guard-backdrop');
        if (back) {
            back.addEventListener('click', (e) => {
                e.preventDefault();
                guardHide();
            });
        }
    }


    const DEBLOAT_STYLE_ID = 'draco-debloat-pro';

    const DEBLOAT_SELECTORS = [
        '[data-ad-type]',
        '[class*="adWrapper"]',
        '[class*="adImage"]',
        '[class*="adAnnotations"]',
        '[class*="adIdentification"]',
        '[class*="adReport"]',
        '[class*="bannerAd"]',
        '[class*="adSlot"]',
        '[id*="google_ads"]',
        'iframe[src*="doubleclick"]',
        'iframe[src*="googlesyndication"]',
        'iframe[src*="adservice"]',
    ];

    let debloatObserver = null;
    let debloatTimer = null;
    let debloatCount = 0;

    function debloatOn() {
        try { return localStorage.getItem('draco.debloat.on') === '1'; } catch (e) { return false; }
    }

    function debloatSet(on) {
        try { localStorage.setItem('draco.debloat.on', on ? '1' : '0'); } catch (e) { }
        if (!on) debloatCount = 0;
    }

    function debloatSweep() {
        if (!debloatOn()) return 0;
        let n = 0;
        DEBLOAT_SELECTORS.forEach((sel) => {
            let nodes;
            try { nodes = document.querySelectorAll(sel); } catch (e) { return; }
            nodes.forEach((el) => {
                if (el.closest && el.closest('#' + ID)) return;
                el.querySelectorAll('img, iframe, video, source').forEach((m) => {
                    try {
                        m.removeAttribute('src');
                        m.removeAttribute('srcset');
                    } catch (e) { }
                });
                el.style.setProperty('display', 'none', 'important');
                n++;
            });
        });
        if (n) {
            debloatCount += n;
            try { if (typeof logEvent === 'function') logEvent('debloat hid ' + n + ' box(es)'); } catch (e) { }
        }
        return n;
    }

    function debloatApply() {
        if (!debloatOn()) {
            debloatStop();
            return;
        }
        if (!document.getElementById(DEBLOAT_STYLE_ID)) {
            const st = document.createElement('style');
            st.id = DEBLOAT_STYLE_ID;
            st.textContent =
                '[data-ad-type], [class*="adWrapper"], [class*="adImage"], [class*="bannerAd"] {' +
                    'display: none !important;' +
                '}' +
                'video[autoplay], video:not([controls]), iframe[src*="youtube"], iframe[src*="vimeo"] {' +
                    'display: none !important;' +
                '}' +
                '#__next *, #__next *::before, #__next *::after {' +
                    'animation-duration: 0s !important; animation-delay: 0s !important;' +
                    'transition-duration: 0s !important;' +
                '}' +
                '#__next img { content-visibility: auto; }';
            (document.head || document.documentElement).appendChild(st);
        }

        document.querySelectorAll('link[rel="prefetch"], link[rel="preload"][as="image"]').forEach((l) => {
            try { l.remove(); } catch (e) { }
        });
        document.querySelectorAll('#__next img:not([loading])').forEach((img) => {
            try { img.setAttribute('loading', 'lazy'); } catch (e) { }
        });

        document.querySelectorAll('video').forEach((v) => {
            if (v.closest && v.closest('#' + ID)) return;
            const auto = v.hasAttribute('autoplay') || !v.hasAttribute('controls');
            if (!auto) return;
            try { v.pause(); } catch (e) { }
            v.removeAttribute('src');
            v.querySelectorAll('source').forEach((s) => s.removeAttribute('src'));
            try { v.load(); } catch (e) { }
        });

        debloatSweep();

        if (!debloatObserver) {
            debloatObserver = new MutationObserver(() => {
                if (!debloatOn()) return;
                if (debloatTimer) return;
                debloatTimer = setTimeout(() => {
                    debloatTimer = null;
                    if (!run.stopped) debloatSweep();
                }, 200);
            });
            try {
                debloatObserver.observe(document.documentElement, { childList: true, subtree: true });
            } catch (e) { debloatObserver = null; }
            if (run.listeners) {
                run.listeners.add(() => {
                    if (debloatTimer) { clearTimeout(debloatTimer); debloatTimer = null; }
                    if (debloatObserver) {
                        try { debloatObserver.disconnect(); } catch (e) { }
                        debloatObserver = null;
                    }
                });
            }
        }
    }

    function debloatStop() {
        const st = document.getElementById(DEBLOAT_STYLE_ID);
        if (st) st.remove();
        if (debloatTimer) { clearTimeout(debloatTimer); debloatTimer = null; }
        if (debloatObserver) {
            try { debloatObserver.disconnect(); } catch (e) { }
            debloatObserver = null;
        }
    }

    function debloatSync() {
        if (debloatOn()) debloatApply();
        else debloatStop();
    }


    const TOS_FALLBACK = {
        title: 'Hexium Terms of Service',
        intro: 'By creating an account or using Hexium, you agree to follow these Terms of Service. ' +
            'Failure to comply with these rules may result in account suspension or permanent termination. ' +
            'These rules are designed to keep Hexium safe, fair, and enjoyable for all users.',
        sections: [
            { num: '1', title: 'Alternate Accounts (Alts)', html: 'Creating or using alternate accounts (&ldquo;alts&rdquo;) is strictly prohibited. If a user is found operating multiple accounts, <strong>all accounts involved will be permanently banned</strong>.' },
            { num: '2', title: 'Account Sharing', html: 'Accounts are personal and must not be shared between users. Sharing login information, passwords, or access will result in a <strong>permanent ban for all parties involved</strong>.' },
            { num: '3', title: 'Crosstrading &amp; Scamming', html: 'Trading Hexium items or currency for offsite goods, services, or other platform currencies is forbidden. Any form of scamming is also prohibited. <strong>Violations result in permanent account termination</strong>.' },
            { num: '4', title: 'Item Sniping', html: 'The use of bots, scripts, or automation tools to snipe items is strictly forbidden and will result in a <strong>ban</strong>. Notifier tools that only provide alerts are allowed. Any automation that purchases or interacts with the marketplace is prohibited.' },
            { num: '5', title: 'LPPing (Lowball Selling)', html: 'Undercutting the established market value of items (lowball selling or &ldquo;LPPing&rdquo;) disrupts the economy and is not permitted. <strong>Accounts caught doing this will be terminated</strong>.' },
            { num: '6', title: 'Exploiting', html: 'Exploiting bugs, vulnerabilities, or using cheat tools is forbidden under all circumstances. <strong>Any form of exploiting results in a permanent ban</strong>.' },
            { num: '7', title: 'Gambling', html: 'Gambling with Hexium items or currency, in any form, is not permitted. <strong>Both parties involved in gambling will be penalized</strong>.' },
            { num: '8', title: 'Plugins &amp; Mods', html: 'Only plugins or modifications explicitly approved by the Hexium owners are permitted. Self-made, unapproved, or third-party mods are strictly prohibited.' },
            { num: '9', title: 'Blocking Staff', html: 'Hexium staff must have access to games and evidence when investigating reports. <strong>Blocking staff, banning them from your games, or refusing to provide requested evidence will result in disciplinary action, including bans</strong>.' },
            { num: '10', title: 'Donations &amp; Payments', html: 'All donations and payments made to Hexium are <strong>final and non-refundable</strong>. Chargebacks will result in a permanent ban.' },
            { num: '11', title: 'Age Requirement', html: 'Users must be at least <strong>13 years old</strong> to create an account and use Hexium. If a user cannot verify their age when required, their account will be banned.' },
            { num: '12', title: 'Asset Uploads', html: 'Uploaded content must not contain flashing, epilepsy-inducing visuals, or otherwise harmful effects. Content violating this rule will be removed and <strong>upload privileges may be revoked</strong>.' },
        ],
        closing: 'By continuing to use Hexium, you acknowledge and agree to these Terms of Service. Hexium ' +
            'reserves the right to update these rules at any time. It is the user&rsquo;s responsibility to stay ' +
            'informed of any changes.',
    };

    const DRACO_TOS = {
        title: "Draco's Hexium Terms of Service",
        intro: 'These are the rules for the Draco\'s Hexium Extension itself. The Hexium rules still ' +
            'apply on top of them - accepting one set means you accept both.',
        about: {
            title: "About Draco's Hexium",
            html: '<p>Draco\'s Hexium is a fan-made interface for hexium.wtf and hexium.zip. It draws its own ' +
                'dark UI over the page while every button still drives the real site control underneath, so ' +
                'buying, trading, equipping and messaging behave exactly as they do without it.</p>' +
                '<p>It also makes the site way faster and steadier: ads, autoplay video and background ' +
                'animations are blocked behind the skin, so pages load quicker and scrolling stays smooth.</p>' +
                '<p>It is free, it never asks for your login, and it keeps your settings, caches and logs in ' +
                'your browser. These rules cover the extension itself; the site\'s own Terms &amp; Services ' +
                'still apply on top of them.</p>',
        },
        sections: [
            { num: '1', title: 'Free forever', html: 'The extension is free. Do not sell it, resell it or put it behind a paywall.' },
            { num: '2', title: 'Use at your own risk', html: 'Draco\'s Hexium is a fan build, not an official site feature. You use it as it is.' },
            { num: '3', title: 'Never asks for your login', html: 'The extension never asks for your password, your session or your Roblox/Hexium credentials.' },
            { num: '4', title: 'Your data stays local', html: 'Settings, accent colour, the guard and the caches live in your browser. No account data is uploaded.' },
            { num: '5', title: 'Item values are a guide', html: 'RAP and value numbers come from heximons.lol. They are an estimate, not a promise.' },
            { num: '6', title: 'The guard is advice', html: 'Trade values and the Anti-Loss Guard only warn you. You still confirm every single trade yourself.' },
            { num: '7', title: 'Extension-only cosmetics', html: 'Tier badges, name effects and shop perks come from Draco\'s Hexium\'s own cosmetic layer (a custom API inside the extension), not from hexium.wtf. They are drawn locally, so only people running Draco\'s Hexium ever see them - anyone without the extension just sees a normal name.' },
            { num: '8', title: 'No tracking, no hidden upload', html: 'The extension never reads your cookies and never uploads your items, trades or messages. Outside requests: heximons.lol for item values (cached 30 minutes), and the Discord ticket only when a webhook is configured and you press Send in the Report panel.' },
            { num: '9', title: 'Open to debugging', html: 'You can inspect and debug the extension at any time. There is no hidden uploader, no tracker and no obfuscated payload to find - only the code that draws the UI.' },
            { num: '10', title: 'Do not redistribute', html: 'Do not edit, repackage, leak or share the extension files. The build is locked to its official release.' },
            { num: '11', title: 'Site rules still apply', html: 'Using Draco\'s Hexium does not exempt you from Hexium\'s own terms, or from bans on the site.' },
            { num: '12', title: 'No liability', html: 'No liability for lost items, bad trades, account action or site downtime. You trade and buy at your own risk.' },
            { num: '13', title: 'What it changes on the page', html: 'Draco\'s Hexium reads what the site already loaded and draws its own interface over it. It never injects ads, never redirects you and never changes account settings on its own - every action comes from a button you press, and the real site control still does the work.' },
            { num: '14', title: 'Cosmetics are extension-only', html: 'Tier badges, name effects and shop perks come from Draco\'s Hexium\'s own cosmetic layer, not from hexium.wtf. They are drawn locally, so only people running the extension see them.' },
            { num: '15', title: 'Bug reports and proof', html: 'The Report panel builds the log in your browser and copies it to your clipboard. Send it in the Discord ticket when staff asks for proof. That log is your evidence - it is not posted anywhere automatically.' },
        ],
        closing: '',
    };

    function tosRoot() {
        return document.getElementById('Body') ||
            document.getElementById('BodyWrapper') ||
            document.getElementById('__next') ||
            document.body;
    }

    function tosClean(el) {
        if (!el) return '';
        if (typeof promoCleanHtml === 'function') return promoCleanHtml(el);
        return (el.innerHTML || '').trim();
    }

    function tosText(el) {
        return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
    }

    function tosLooksLikeName(txt) {
        const t = (txt || '').trim();
        if (!t || t.length > 48) return false;
        if (/[.!?]\s/.test(t)) return false;
        return t.split(' ').length <= 3;
    }

    function tosBodyOf(heading) {
        const parts = [];
        let node = heading.nextElementSibling;
        const stop = (el) => el && /^(H1|H2|H3)$/i.test(el.tagName);
        while (node && !stop(node)) {
            if (node.tagName === 'P' || node.tagName === 'DIV' || node.tagName === 'UL') {
                if (node.tagName === 'DIV' && node.querySelector('h1, h2, h3')) break;
                parts.push(tosClean(node));
            }
            node = node.nextElementSibling;
        }
        if (!parts.length) {
            const wrap = heading.parentElement;
            const after = wrap && wrap.nextElementSibling;
            if (after && !/^(H1|H2|H3)$/i.test(after.tagName)) parts.push(tosClean(after));
        }
        return parts.join('');
    }

    function scrapeTos() {
        const root = tosRoot();

        const headings = Array.from(root.querySelectorAll('h1, h2, h3')).filter((h) =>
            !(h.closest && h.closest('#' + ID)) && !(h.closest && h.closest('nav'))
        );

        let titleEl = headings.find((h) => /terms/i.test(tosText(h))) || headings[0];
        let title = titleEl ? tosText(titleEl) : 'Terms of Service';

        const sections = [];
        headings.forEach((h) => {
            if (h === titleEl) return;
            const full = tosText(h);
            if (!full) return;
            const m = full.match(/^(\d+)\s*[.)-]?\s*(.*)$/);
            const body = tosBodyOf(h);
            if (!body) return;
            sections.push({
                num: m ? m[1] : String(sections.length + 1),
                title: (m ? m[2] : full).replace(/^[-–—:]\s*/, '').trim(),
                html: body,
            });
        });

        const firstRule = headings.find((h) => /^h3$/i.test(h.tagName) && tosBodyOf(h));
        let intro = '';
        const before = [];
        Array.from(root.querySelectorAll('p')).forEach((p) => {
            if (p.closest && p.closest('#' + ID)) return;
            if (!firstRule) return;
            if (firstRule.compareDocumentPosition(p) & 2) before.push(p);
        });
        for (let i = 0; i < before.length; i++) {
            const txt = tosText(before[i]);
            if (!txt || tosLooksLikeName(txt) || txt.length < 60) continue;
            intro = tosClean(before[i]);
            break;
        }

        let closing = '';
        const allP = Array.from(root.querySelectorAll('p')).filter((p) =>
            !(p.closest && p.closest('#' + ID))
        );
        for (let i = allP.length - 1; i >= 0; i--) {
            const txt = tosText(allP[i]);
            if (!txt || tosLooksLikeName(txt) || txt.length < 40) continue;
            closing = tosClean(allP[i]);
            break;
        }

        if (sections.length < 3) return TOS_FALLBACK;

        return {
            title: /terms/i.test(title) ? title : 'Hexium Terms of Service',
            intro,
            closing,
            sections: sections.slice(0, 40),
        };
    }

    function renderTos() {
        const d = document;
        const view = state.tosView === 'draco' ? DRACO_TOS : (state.data.tos || {});
        const isDraco = state.tosView === 'draco';

        d.querySelectorAll('.dr-tos-tab').forEach((tab) => {
            const mine = (tab.getAttribute('data-tostab') === 'draco') === isDraco;
            tab.classList.toggle('dr-tos-tab-on', mine);
        });

        setText(d.getElementById('dr-tos-title'), view.title || 'Terms of Service');
        setList(d.getElementById('dr-tos-intro'), view.intro || '');

        const list = d.getElementById('dr-tos-list');
        setList(list, (view.sections || []).map((s) => '' +
            '<article class="dr-tos-card">' +
                '<h2 class="dr-tos-h">' +
                    '<span class="dr-tos-num">' + esc(s.num) + '</span>' +
                    '<span class="dr-tos-h-text">' + esc(s.title) + '</span>' +
                '</h2>' +
                '<div class="dr-tos-body">' + (s.html || '') + '</div>' +
            '</article>'
        ).join(''));
    }

    function tosWireScreen(screen) {
        if (!screen) return;
        screen.addEventListener('click', (e) => {
            const tab = e.target && e.target.closest ? e.target.closest('[data-tostab]') : null;
            if (!tab) return;
            const view = tab.getAttribute('data-tostab') === 'draco' ? 'draco' : 'hexium';
            if (state.tosView === view) return;
            state.tosView = view;
            renderTos();
        });
    }


    function scrapePremium() {
        const site = document.getElementById('__next') || document;

        const titleEl = site.querySelector('[class*="premium-tagline"], .font-title.premium-tagline');
        const title = titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Hexium Premium';

        const plans = [];
        Array.from(site.querySelectorAll('[class*="subscription-card"]')).forEach((card) => {
            if (card.closest && card.closest('#' + ID)) return;
            const nameEl = card.querySelector('[class*="plan-name"]');
            const priceEl = card.querySelector('[class*="subscription-price"] [class*="font-title"]');
            const reqEl = card.querySelector('[class*="font-annotation"]');
            const btn = card.querySelector('button');
            const dailyMatch = (card.textContent || '').match(/Get\s*([0-9,]+)\s*each day/i);
            const state = /purchased/.test(card.className || '') ? 'current'
                : /disabled/.test(card.className || '') ? 'locked' : 'open';
            plans.push({
                name: nameEl ? (nameEl.textContent || '').trim() : '',
                price: priceEl ? (priceEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Free',
                requirement: reqEl ? (reqEl.textContent || '').trim() : '',
                daily: dailyMatch ? dailyMatch[1] : '',
                state,
                buttonLabel: btn ? (btn.textContent || '').replace(/\s+/g, ' ').trim() : 'Subscribe Now',
            });
        });

        const billing = Array.from(site.querySelectorAll('[class*="p21-billing"] label'))
            .map((l) => (l.textContent || '').replace(/\s+/g, ' ').trim());
        const membership = (billing.find((t) => /^membership:/i.test(t)) || '').replace(/^membership:\s*/i, '');
        const requirements = (billing.find((t) => /^requirements:/i.test(t)) || '').replace(/^requirements:\s*/i, '');

        const noteEl = site.querySelector('[class*="subscription-note"] [class*="font-header-2"]');

        const perks = [];
        Array.from(site.querySelectorAll('[class*="perk-desc"]')).forEach((p) => {
            const txt = (p.textContent || '').replace(/\s+/g, ' ').trim();
            if (txt) perks.push(txt);
        });

        const legalEl = site.querySelector('[class*="legal-text-holder"]');
        const legal = legalEl
            ? (typeof promoCleanHtml === 'function' ? promoCleanHtml(legalEl) : (legalEl.textContent || '').trim())
            : '';

        return {
            title,
            plans: plans.slice(0, 4),
            membership,
            requirements,
            note: noteEl ? (noteEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
            perks: perks.slice(0, 12),
            legal,
        };
    }

    function renderPremium() {
        const d = document;
        const p = state.data.premium || {};

        setText(d.getElementById('dr-prem-title'), p.title && /premium/i.test(p.title) ? p.title : 'Hexium Premium');
        setText(d.getElementById('dr-prem-sub'),
            p.membership ? 'Your current plan: ' + p.membership : 'Support Hexium and unlock perks on every page.');
        setText(d.getElementById('dr-prem-req'),
            p.requirements ? 'Requirements: ' + p.requirements : '');

        const plansEl = d.getElementById('dr-prem-plans');
        setList(plansEl, (p.plans || []).map((plan, i) => '' +
            '<article class="dr-prem-plan dr-prem-plan-' + esc(plan.state) + '">' +
                '<div class="dr-prem-plan-top">' +
                    '<span class="dr-prem-plan-name">' + esc(plan.name) + '</span>' +
                    '<span class="dr-prem-plan-price">' +
                    esc(/outrageous/i.test(plan.name) ? 'Paid' : plan.price) + '</span>' +
                '</div>' +
                (plan.daily
                    ? '<p class="dr-prem-plan-daily"><span class="icon-robux-16x16"></span>' +
                        esc(plan.daily) + ' each day</p>'
                    : '') +
                (plan.requirement
                    ? '<span class="dr-prem-plan-req">' + esc(plan.requirement) + '</span>'
                    : '') +
                '<button type="button" class="dr-prem-plan-btn' +
                    (plan.state === 'open' ? '' : ' dr-prem-plan-btn-locked') + '"' +
                    ' data-premplan="' + i + '"' +
                    (plan.state === 'open' ? '' : ' disabled') + '>' +
                    esc(plan.buttonLabel) +
                '</button>' +
            '</article>'
        ).join(''));

        const perksEl = d.getElementById('dr-prem-perks');
        setList(perksEl, (p.perks || []).map((txt) =>
            '<div class="dr-prem-perk"><span class="dr-prem-perk-dot"></span><span>' + esc(txt) + '</span></div>'
        ).join(''));

    }

    function premiumSubscribe(index) {
        const site = document.getElementById('__next') || document;
        const cards = Array.from(site.querySelectorAll('[class*="subscription-card"]'));
        const card = cards[Number(index)];
        if (!card) return;
        const btn = card.querySelector('button');
        if (btn && !btn.disabled && typeof clickSiteElement === 'function') clickSiteElement(btn);
        const say = (txt) => {
            const el = document.getElementById('dr-prem-status');
            if (el) setText(el, txt || '');
        };
        say(btn && !btn.disabled ? 'Opening ' + ((card.querySelector('[class*="plan-name"]') || {}).textContent || 'plan').trim() + '...'
            : 'That plan is not available on your account.');
        setTimeout(() => say(''), 2600);
    }

    function premiumWireScreen(screen) {
        if (!screen) return;
        screen.addEventListener('click', (e) => {
            const btn = e.target && e.target.closest ? e.target.closest('[data-premplan]') : null;
            if (!btn) return;
            e.preventDefault();
            premiumSubscribe(btn.getAttribute('data-premplan'));
        });
    }


    function scrapeChatEntries() {
        const site = document.getElementById('__next') || document;
        const out = [];
        Array.from(site.querySelectorAll('[class*="chatEntry_chatEntry"], [class*="chatEntry"]')).forEach((row) => {
            if (row.closest && row.closest('#' + ID)) return;
            const nameEl = row.querySelector('[class*="chatUsername"]');
            const msgEl = row.querySelector('[class*="chatMessage"]');
            const imgEl = row.querySelector('img');
            const name = nameEl ? (nameEl.textContent || '').trim() : '';
            if (!name) return;
            out.push({
                name,
                msg: msgEl ? (msgEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                img: imgEl ? imageUrl(imgEl) : '',
            });
        });
        return out.slice(0, 40);
    }

    function scrapeDonations() {
        const site = document.getElementById('__next') || document;

        const titleEl = site.querySelector('[class*="robuxHeaderTitle"]');
        const captionEl = site.querySelector('[class*="captionMobile"], [class*="robuxText"]');

        const plans = [];
        Array.from(site.querySelectorAll('[class*="product-item"], li.product-item')).forEach((item) => {
            if (item.closest && item.closest('#' + ID)) return;
            const nameEl = item.querySelector('[class*="planTitle"], h2');
            const bonusEl = item.querySelector('[class*="robuxReward"]');
            const imgEl = item.querySelector('[class*="planPreviewImg"], img');
            const btn = item.querySelector('a[href*="paymentmethods"]') ||
                item.querySelector('a[class*="robuxBuy"], a[class*="robux-product-price"]') ||
                item.querySelector('button');
            const priceEl = item.querySelector('[class*="robuxBuyText"]');
            const footEl = item.querySelector('[class*="robuxBonusNbc"], [class*="robuxBonusFooter"]');
            const tagEl = item.querySelector('[class*="robuxValue"]');
            const href = btn && btn.getAttribute ? btn.getAttribute('href') : '';
            plans.push({
                name: nameEl ? (nameEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                bonus: bonusEl ? (bonusEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                img: imgEl ? imageUrl(imgEl) : '',
                price: priceEl ? (priceEl.textContent || '').replace(/\s+/g, ' ').trim()
                    : (btn ? (btn.textContent || '').replace(/\s+/g, ' ').trim() : ''),
                href: href ? withBase(href) : '',
                footer: footEl ? (footEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                tag: tagEl ? (tagEl.textContent || '').trim() : '',
            });
        });

        const steps = [];
        Array.from(site.querySelectorAll('[class*="showcaseSteps"] li')).forEach((li) => {
            const html = typeof promoCleanHtml === 'function' ? promoCleanHtml(li) : (li.textContent || '').trim();
            if (html) steps.push(html);
        });

        const showcaseTitleEl = site.querySelector('[class*="showcaseTitle"]');
        const showcaseImgEl = site.querySelector('[class*="showcaseImgBig"], [class*="showcase"] img');

        const chat = scrapeChatEntries();

        const chatTitleEl = site.querySelector('[class*="chatMenu_chatLabel"]');

        return {
            title: titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Buy HEXBUX',
            caption: captionEl ? (captionEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
            plans: plans.slice(0, 6),
            steps: steps.slice(0, 6),
            showcaseTitle: showcaseTitleEl ? (showcaseTitleEl.textContent || '').trim() : 'Showcase & How It Works',
            showcaseImg: showcaseImgEl ? imageUrl(showcaseImgEl) : '',
            chat: chat.slice(0, 40),
            chatTitle: chatTitleEl ? (chatTitleEl.textContent || '').trim() : 'Chat',
        };
    }

    function renderDonations() {
        const d = document;
        const n = state.data.donations || {};

        setText(d.getElementById('dr-don-title'), n.title || 'Buy HEXBUX');
        setText(d.getElementById('dr-don-sub'), n.caption || '');

        const plansEl = d.getElementById('dr-don-plans');
        setList(plansEl, (n.plans || []).map((plan, i) => '' +
            '<article class="dr-don-plan">' +
                (plan.tag ? '<span class="dr-don-plan-tag">' + esc(plan.tag) + '</span>' : '') +
                '<div class="dr-don-plan-preview">' +
                    (plan.img ? '<img src="' + esc(plan.img) + '" alt="' + esc(plan.name) + '"' +
                        ' width="160" height="92" loading="lazy" decoding="async">' : '') +
                '</div>' +
                '<h3 class="dr-don-plan-name">' + esc(plan.name) + '</h3>' +
                (plan.bonus ? '<p class="dr-don-plan-bonus"><span class="icon-robux-16x16"></span>' +
                    esc(plan.bonus) + '</p>' : '') +
                (plan.href
                    ? '<a class="dr-don-plan-btn" href="' + esc(plan.href) + '">' + esc(plan.price || 'Buy') + '</a>'
                    : '<button type="button" class="dr-don-plan-btn" data-donplan="' + i + '">' +
                        esc(plan.price || 'Buy') + '</button>') +
                (plan.footer ? '<p class="dr-don-plan-foot">' + esc(plan.footer) + '</p>' : '') +
            '</article>'
        ).join(''));

        setText(d.getElementById('dr-don-how-title'), n.showcaseTitle || 'Showcase & How It Works');
        setList(d.getElementById('dr-don-steps'), (n.steps || []).map((html) =>
            '<li class="dr-don-step">' + html + '</li>'
        ).join(''));
        const shot = d.getElementById('dr-don-showcase');
        if (shot) {
            if (n.showcaseImg) {
                shot.setAttribute('src', n.showcaseImg);
                shot.setAttribute('width', '800');
                shot.setAttribute('height', '350');
                shot.setAttribute('decoding', 'async');
                shot.setAttribute('fetchpriority', 'high');
            } else {
                shot.removeAttribute('src');
            }
            shot.hidden = !n.showcaseImg;
        }

    }

    function donationsPress(kind, index) {
        const site = document.getElementById('__next') || document;
        if (kind === 'chat') {
            const rows = Array.from(site.querySelectorAll('[class*="chatEntry_chatEntry"], [class*="chatEntry"]'));
            const row = rows[Number(index)];
            if (row && typeof clickSiteElement === 'function') clickSiteElement(row);
            return;
        }
        const buy = Array.from(site.querySelectorAll('[class*="robuxBuy"], a[href*="paymentmethods"]'))[Number(index)];
        if (buy && typeof clickSiteElement === 'function') clickSiteElement(buy);
    }

    function donationsWireScreen(screen) {
        if (!screen) return;
        screen.addEventListener('click', (e) => {
            const chat = e.target && e.target.closest ? e.target.closest('[data-donchat]') : null;
            if (chat) {
                e.preventDefault();
                donationsPress('chat', chat.getAttribute('data-donchat'));
                return;
            }
            const plan = e.target && e.target.closest ? e.target.closest('[data-donplan]') : null;
            if (plan) {
                e.preventDefault();
                donationsPress('plan', plan.getAttribute('data-donplan'));
            }
        });
    }


    function scrapePayment() {
        const site = document.getElementById('__next') || document;
        const box = site.querySelector('[class*="paymentContainer"]') || site;

        const titleEl = box.querySelector('[class*="paymentHeaderTitle"]');
        const title = titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Secure Payment';

        const steps = [];
        Array.from(box.querySelectorAll('[class*="paymentStep-"]')).forEach((s) => {
            const label = (s.textContent || '').trim();
            if (!label || s.className === undefined) return;
            if (label.length > 2) return;
            steps.push({ label, active: /paymentStepActive/.test(s.className || '') });
        });

        const itemEl = box.querySelector('[class*="paymentItem-"]');
        const item = {
            name: itemEl && itemEl.querySelector('[class*="paymentItemName"]')
                ? (itemEl.querySelector('[class*="paymentItemName"]').textContent || '').trim() : '',
            price: itemEl && itemEl.querySelector('[class*="paymentItemPrice"]')
                ? (itemEl.querySelector('[class*="paymentItemPrice"]').textContent || '').trim() : '',
            note: itemEl && itemEl.querySelector('[class*="paymentItemNote"]')
                ? (typeof promoCleanHtml === 'function'
                    ? promoCleanHtml(itemEl.querySelector('[class*="paymentItemNote"]'))
                    : (itemEl.querySelector('[class*="paymentItemNote"]').textContent || '').trim()) : '',
            icon: itemEl && itemEl.querySelector('[class*="paymentItemIcon"]')
                ? (itemEl.querySelector('[class*="paymentItemIcon"]').textContent || '').trim() : 'R$',
        };

        const upsell = [];
        Array.from(box.querySelectorAll('[class*="paymentUpsellOption"]')).forEach((label) => {
            const input = label.querySelector('input');
            const text = (label.textContent || '').replace(/\s+/g, ' ').trim();
            if (!text) return;
            upsell.push({ text, checked: !!(input && input.checked) });
        });

        const totals = [];
        Array.from(box.querySelectorAll('[class*="paymentTotal"] tbody tr')).forEach((tr) => {
            const cells = Array.from(tr.children);
            if (cells.length < 2) return;
            totals.push({
                label: (cells[0].textContent || '').replace(/\s+/g, ' ').trim(),
                amount: (cells[1].textContent || '').replace(/\s+/g, ' ').trim(),
                due: /total-due/.test(tr.className || ''),
            });
        });

        const types = [];
        Array.from(box.querySelectorAll('[class*="paymentType-"]')).forEach((label) => {
            if (!label.querySelector || !label.querySelector('input[type="radio"]')) return;
            const input = label.querySelector('input[type="radio"]');
            const textEl = label.lastElementChild;
            types.push({
                text: textEl ? (textEl.textContent || '').replace(/\s+/g, ' ').trim()
                    : (label.textContent || '').replace(/\s+/g, ' ').trim(),
                tag: (label.querySelector('[class*="paymentTypeIcon"]') || {}).textContent || '',
                selected: !!(input && input.checked),
            });
        });

        const cryptoBox = box.querySelector('[class*="cryptoBox"]');
        let crypto = null;
        if (cryptoBox) {
            const tabs = [];
            Array.from(cryptoBox.querySelectorAll('[class*="cryptoNetTab-"]')).forEach((t) => {
                tabs.push({ label: (t.textContent || '').trim(), active: /cryptoNetTabActive/.test(t.className || '') });
            });
            const qrEl = cryptoBox.querySelector('svg');
            const amountEl = cryptoBox.querySelector('[class*="fieldValue"]');
            const fields = Array.from(cryptoBox.querySelectorAll('[class*="fieldGroup"]')).map((g) => ({
                label: (g.querySelector('[class*="fieldLabel"]') || {}).textContent || '',
                value: (g.querySelector('[class*="fieldValue"]') || {}).textContent || '',
            }));
            const networkEl = cryptoBox.querySelector('[class*="networkHeader"]');
            const helpEl = cryptoBox.querySelector('[class*="networkHelp"]');
            const statusEl = cryptoBox.querySelector('[class*="statusRow"]');
            const expiresEl = cryptoBox.querySelector('[class*="expiresText"]');
            const disclaimerEl = cryptoBox.querySelector('[class*="disclaimerText"]');
            crypto = {
                tabs,
                qr: qrEl ? qrEl.outerHTML : '',
                fields: fields.filter((f) => f.label || f.value),
                amount: amountEl ? (amountEl.textContent || '').trim() : '',
                network: networkEl ? (networkEl.textContent || '').trim() : '',
                help: helpEl ? (helpEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                status: statusEl ? (statusEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                expires: expiresEl ? (expiresEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                expiresSec: (function () {
                    const txt = expiresEl ? (expiresEl.textContent || '') : '';
                    const m = txt.match(/(\d{1,2}):(\d{2})/);
                    return m ? (Number(m[1]) * 60 + Number(m[2])) : 0;
                })(),
                disclaimer: disclaimerEl ? (disclaimerEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
            };
        }

        let submitted = null;
        const rightCol = box.querySelector('[class*="paymentRight"]');
        if (rightCol && /payment submitted/i.test(rightCol.textContent || '')) {
            const headingEl = Array.from(rightCol.querySelectorAll('h2'))
                .find((h) => !(h.closest && h.closest('.dr-pay-success')));
            const warnCandidates = Array.from(rightCol.querySelectorAll('div, p')).filter((d) =>
                /next step/i.test(d.textContent || '') &&
                (d.textContent || '').length > 30);
            warnCandidates.sort((a, b) => (a.textContent || '').length - (b.textContent || '').length);
            const warnEl = warnCandidates[0] || null;
            const paras = Array.from(rightCol.querySelectorAll('p')).map((p) =>
                (p.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
            const links = Array.from(rightCol.querySelectorAll('a[href]')).map((a) => ({
                text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
                href: withBase(a.getAttribute('href') || ''),
            })).filter((l) => l.text);
            submitted = {
                title: headingEl
                    ? (headingEl.textContent || '').replace(/[\u2713\u2714\u2705]/g, '').replace(/\s+/g, ' ').trim()
                    : 'Payment Submitted',
                text: paras.join(' '),
                warn: warnEl ? (typeof promoCleanHtml === 'function' ? promoCleanHtml(warnEl) : (warnEl.textContent || '').trim()) : '',
                links: links.slice(0, 3),
            };
        }

        return {
            title,
            submitted,
            steps: steps.slice(0, 4),
            item,
            upsell: upsell.slice(0, 4),
            totals: totals.slice(0, 6),
            types: types.slice(0, 4),
            crypto,
        };
    }

    let payCountdownTimer = null;

    function startPayCountdown(seconds) {
        if (payCountdownTimer) {
            try { clearInterval(payCountdownTimer); } catch (e) { }
            payCountdownTimer = null;
        }
        let left = Math.max(0, Number(seconds) || 0);
        const el = document.getElementById('dr-pay-countdown');
        const paint = () => {
            const node = document.getElementById('dr-pay-countdown');
            if (!node) return;
            const mm = Math.floor(left / 60);
            const ss = left % 60;
            node.textContent = mm + ':' + (ss < 10 ? '0' + ss : ss);
            node.classList.toggle('dr-pay-countdown-soon', left <= 60);
        };
        paint();
        if (!el || left <= 0) return;
        payCountdownTimer = setInterval(() => {
            if (run.stopped) { clearInterval(payCountdownTimer); payCountdownTimer = null; return; }
            left -= 1;
            paint();
            if (left <= 0) { clearInterval(payCountdownTimer); payCountdownTimer = null; }
        }, 1000);
        run.intervals.add(payCountdownTimer);
    }

    function renderPayment() {
        const d = document;
        const p = state.data.payment || {};

        setText(d.getElementById('dr-pay-title'), p.title || 'Secure Payment');

        setList(d.getElementById('dr-pay-steps'), (p.steps || []).map((s) =>
            '<span class="dr-pay-step' + (s.active ? ' dr-pay-step-on' : '') + '">' + esc(s.label) + '</span>'
        ).join('<span class="dr-pay-step-line"></span>'));

        const item = p.item || {};
        setText(d.getElementById('dr-pay-item-name'), item.name || '');
        setText(d.getElementById('dr-pay-item-price'), item.price || '');
        setList(d.getElementById('dr-pay-item-note'), item.note || '');
        setText(d.getElementById('dr-pay-item-icon'), item.icon || 'R$');

        setList(d.getElementById('dr-pay-upsell'), (p.upsell || []).map((up, i) =>
            '<label class="dr-pay-upsell-row">' +
                '<input type="checkbox" data-payupsell="' + i + '"' + (up.checked ? ' checked' : '') + '>' +
                '<span>' + esc(up.text) + '</span>' +
            '</label>'
        ).join(''));
        setHidden(d.getElementById('dr-pay-upsell-wrap'), !(p.upsell || []).length);

        setList(d.getElementById('dr-pay-totals'), (p.totals || []).map((t) =>
            '<div class="dr-pay-total-row' + (t.due ? ' dr-pay-total-due' : '') + '">' +
                '<span>' + esc(t.label) + '</span><span>' + esc(t.amount) + '</span>' +
            '</div>'
        ).join(''));

        const right = d.getElementById('dr-pay-right');
        if (!right) return;

        if (p.submitted) {
            const sub = p.submitted;
            setList(right, '' +
                '<div class="dr-pay-success">' +
                    '<h2 class="dr-pay-success-title"><span class="dr-pay-success-tick">&#10003;</span>' +
                        esc(sub.title || 'Payment Submitted') + '</h2>' +
                    '<p class="dr-pay-success-text">' + esc(sub.text || '') + '</p>' +
                    (sub.warn ? '<div class="dr-pay-success-warn">' + sub.warn + '</div>' : '') +
                    '<div class="dr-pay-success-actions">' +
                        (sub.links || []).map((l) =>
                            '<a class="dr-pay-success-btn" href="' + esc(l.href) + '">' + esc(l.text) + '</a>'
                        ).join('') +
                    '</div>' +
                '</div>'
            );
            return;
        }

        if (p.crypto) {
            const c = p.crypto;
            setList(right, '' +
                '<div class="dr-pay-tabs">' + (c.tabs || []).map((t, i) =>
                    '<button type="button" class="dr-pay-tab' + (t.active ? ' dr-pay-tab-on' : '') + '"' +
                        ' data-paynet="' + i + '">' + esc(t.label) + '</button>'
                ).join('') + '</div>' +
                (c.qr ? '<div class="dr-pay-qr">' + c.qr + '</div>' : '') +
                (c.fields || []).map((f, i) =>
                    '<div class="dr-pay-field">' +
                        '<span class="dr-pay-field-label">' + esc(f.label) + '</span>' +
                        '<span class="dr-pay-field-card">' +
                            '<span class="dr-pay-field-value">' + esc(f.value) + '</span>' +
                            '<button type="button" class="dr-pay-copy" data-paycopy="' + i + '">Copy</button>' +
                        '</span>' +
                    '</div>'
                ).join('') +
                (c.network ? '<div class="dr-pay-network">' + esc(c.network) + '</div>' : '') +
                (c.help ? '<p class="dr-pay-help">' + esc(c.help) + '</p>' : '') +
                '<div class="dr-pay-wait">' +
                    '<span class="dr-pay-dot"></span><span>' + esc(c.status || 'Waiting for payment') + '</span>' +
                '</div>' +
                (c.expires
                    ? '<p class="dr-pay-expires">Expires in <span class="dr-pay-countdown"' +
                        ' id="dr-pay-countdown">--:--</span></p>'
                    : '') +
                '<div class="dr-pay-actions">' +
                    '<button type="button" class="dr-pay-sent" data-paysent="1">I have sent payment</button>' +
                    '<button type="button" class="dr-pay-back" data-payback="1">Back</button>' +
                '</div>' +
                (c.disclaimer ? '<p class="dr-pay-disclaimer">' + esc(c.disclaimer) + '</p>' : '')
            );
            startPayCountdown(c.expiresSec || 0);
        } else {
            setList(right, '' +
                '<p class="dr-pay-types-title">Select payment type:</p>' +
                '<div class="dr-pay-types">' + (p.types || []).map((t, i) =>
                    '<button type="button" class="dr-pay-type' + (t.selected ? ' dr-pay-type-on' : '') + '"' +
                        ' data-paytype="' + i + '">' +
                        (t.tag ? '<span class="dr-pay-type-tag">' + esc(t.tag) + '</span>' : '') +
                        '<span>' + esc(t.text) + '</span>' +
                    '</button>'
                ).join('') + '</div>' +
                '<button type="button" class="dr-pay-continue" data-paycontinue="1">Continue</button>'
            );
        }
    }

    function paymentPress(kind, index) {
        const site = document.getElementById('__next') || document;
        const box = site.querySelector('[class*="paymentContainer"]') || site;
        const click = (el) => { if (el && typeof clickSiteElement === 'function') clickSiteElement(el); };
        const say = (txt) => {
            const el = document.getElementById('dr-pay-status');
            if (el) setText(el, txt || '');
            if (txt) setTimeout(() => { if (!run.stopped) setText(el, ''); }, 2600);
        };

        if (kind === 'continue') {
            click(box.querySelector('[class*="paymentContinue"]'));
            say('Opening next step...');
            return;
        }
        if (kind === 'type') {
            const labels = Array.from(box.querySelectorAll('label[class*="paymentType-"]'))
                .filter((l) => l.querySelector && l.querySelector('input[type="radio"]'));
            const label = labels[Number(index)];
            if (label) {
                const input = label.querySelector('input');
                click(input || label);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 300);
            }
            return;
        }
        if (kind === 'upsell') {
            const inputs = Array.from(box.querySelectorAll('[class*="paymentUpsellOption"] input'));
            const input = inputs[Number(index)];
            if (input) click(input);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 350);
            return;
        }
        if (kind === 'net') {
            const tabs = Array.from(box.querySelectorAll('[class*="cryptoNetTab-"]'));
            click(tabs[Number(index)]);
            [250, 600, 1200].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
            return;
        }
        if (kind === 'sent') {
            click(box.querySelector('[class*="paymentSentButton"]'));
            say('Checking payment...');
            return;
        }
        if (kind === 'back') {
            click(box.querySelector('[class*="paymentBackButton"]'));
            return;
        }
        if (kind === 'copy') {
            const values = Array.from(box.querySelectorAll('[class*="fieldValue"]'));
            const el = values[Number(index)];
            const text = el ? (el.textContent || '').trim() : '';
            if (text && navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
            say(text ? 'Copied: ' + text : 'Nothing to copy');
        }
    }

    function paymentWireScreen(screen) {
        if (!screen) return;
        screen.addEventListener('click', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            const pick = (attr, kind) => {
                const el = t.closest('[' + attr + ']');
                if (!el) return false;
                e.preventDefault();
                paymentPress(kind, el.getAttribute(attr));
                return true;
            };
            if (pick('data-paycontinue', 'continue')) return;
            if (pick('data-paysent', 'sent')) return;
            if (pick('data-payback', 'back')) return;
            if (pick('data-paycopy', 'copy')) return;
            if (pick('data-paytype', 'type')) return;
            if (pick('data-paynet', 'net')) return;
        });
        screen.addEventListener('change', (e) => {
            const up = e.target && e.target.closest ? e.target.closest('[data-payupsell]') : null;
            if (!up) return;
            paymentPress('upsell', up.getAttribute('data-payupsell'));
        });
    }


    const DL_ID = 'dr-loader';
    const DL_CSS_ID = 'dr-loader-css';
    const DL_KEY = 'draco.setup.v1';

    let dlShownThisPage = false;
    let dlConfig = 'legacy';

    function dlRecord() {
        const blank = { done: false, tosHexium: false, tosDraco: false, ts: 0 };
        try {
            const raw = localStorage.getItem(DL_KEY);
            const rec = raw ? JSON.parse(raw) : null;
            if (!rec || typeof rec !== 'object') return blank;
            return {
                done: !!rec.done,
                tosHexium: !!rec.tosHexium,
                tosDraco: !!rec.tosDraco,
                config: rec.config || 'legacy',
                ts: Number(rec.ts) || 0,
            };
        } catch (e) {
            return blank;
        }
    }

    function dlSave(patch) {
        const next = Object.assign(dlRecord(), patch, { ts: Date.now() });
        try { localStorage.setItem(DL_KEY, JSON.stringify(next)); } catch (e) { }
        return next;
    }

    function dlColors() {
        let name = 'blue';
        try {
            name = typeof accentName === 'function'
                ? accentName()
                : (localStorage.getItem('draco.accent') || 'blue');
        } catch (e) {
            name = 'blue';
        }
        const table = typeof ACCENTS !== 'undefined' ? ACCENTS : null;
        const acc = table ? (table[name] || table.blue) : null;
        return {
            a: (acc && acc.a) || '#5b8cff',
            b: (acc && acc.b) || '#3f6ae0',
            rgb: (acc && acc.rgb) || '91,140,255',
        };
    }

    function dlLogo() {
        try {
            if (typeof logoSource === 'function') return logoSource();
        } catch (e) { }
        try {
            if (typeof EMBEDDED_LOGO !== 'undefined' && EMBEDDED_LOGO.art) return EMBEDDED_LOGO.art;
        } catch (e) { }
        return '';
    }

    function dlCssText(a, b, rgb) {
        const S = '#' + DL_ID;
        return '' +
        S + '{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;' +
            'justify-content:center;padding:20px;background:#0a0b0d;' +
            '-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);' +
            'font-family:"Segoe UI",Tahoma,sans-serif;user-select:none;color-scheme:dark;' +
            'opacity:0;transition:opacity .4s ease}' +
        S + '.dl-show{opacity:1}' +
        S + '.dl-hide{opacity:0;pointer-events:none}' +
        S + ' .dl-card{width:430px;max-width:92vw;box-sizing:border-box;padding:26px 26px 22px;' +
            'display:flex;flex-direction:column;align-items:center;gap:14px;' +
            'background:#0d0e11 !important;' +
            'border:1px solid rgba(255,255,255,.10) !important;border-radius:16px !important;' +
            'box-shadow:0 30px 80px rgba(0,0,0,.80),0 0 0 1px rgba(0,0,0,.5) !important}' +
        S + ' .dl-logo{width:100%;max-width:246px;height:auto;display:block}' +
        S + ' .dl-logo[hidden]{display:none}' +
        S + ' .dl-stage{width:100%;display:flex;flex-direction:column;align-items:center;gap:12px}' +
        S + ' .dl-stage.dl-off{display:none}' +
        S + ' .dl-title{font-size:11.5px;font-weight:800;letter-spacing:1.4px;' +
            'text-transform:uppercase;color:#8b97ab !important;text-align:center;margin:0}' +
        S + ' .dl-options{width:100%;display:flex;flex-direction:column;gap:8px}' +
        S + ' .dl-option{display:flex;align-items:center;justify-content:space-between;gap:12px;' +
            'padding:11px 14px;border-radius:10px;background:rgba(255,255,255,.035);' +
            'border:1px solid rgba(255,255,255,.09);color:#e4e6ea;font-size:13.5px;' +
            'cursor:pointer;text-align:left;transition:background .15s ease,border-color .15s ease}' +
        S + ' .dl-option:hover:not(.dl-disabled){background:rgba(255,255,255,.07)}' +
        S + ' .dl-option.dl-selected{border-color:' + a + ';box-shadow:0 0 0 1px rgba(' + rgb + ',.3) inset}' +
        S + ' .dl-option.dl-disabled{opacity:.42;cursor:not-allowed}' +
        S + ' .dl-left{display:flex;align-items:center;gap:10px;min-width:0}' +
        S + ' .dl-radio{width:14px;height:14px;border-radius:50%;border:1.5px solid #6b727c;' +
            'flex:0 0 auto;display:flex;align-items:center;justify-content:center}' +
        S + ' .dl-option.dl-selected .dl-radio{border-color:' + a + '}' +
        S + ' .dl-option.dl-selected .dl-radio::after{content:"";width:6px;height:6px;' +
            'border-radius:50%;background:' + a + '}' +
        S + ' .dl-note{font-size:11px;font-weight:700;color:#8a919b;flex:0 0 auto}' +
        S + ' .dl-terms{width:100%;display:flex;flex-direction:column;gap:9px}' +
        S + ' .dl-term{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;' +
            'border-radius:10px;background:rgba(255,255,255,.035) !important;' +
            'border:1px solid rgba(255,255,255,.09) !important;' +
            'font-size:12.5px;line-height:1.5;color:#c7d2e4 !important;cursor:pointer}' +
        S + ' .dl-term input{margin:2px 0 0;width:15px;height:15px;accent-color:' + a + ';' +
            'cursor:pointer;flex:0 0 auto}' +
        S + ' .dl-term a{color:' + a + ';text-decoration:none;font-weight:700}' +
        S + ' .dl-term a:hover{text-decoration:underline}' +
        S + ' .dl-switchrow{display:flex;align-items:center;justify-content:space-between;gap:14px;' +
            'padding:10px 13px;border-radius:10px;background:rgba(255,255,255,.035) !important;' +
            'border:1px solid rgba(255,255,255,.09) !important;cursor:pointer;box-sizing:border-box;' +
            'width:100%}' +
        S + ' .dl-switchinfo{display:flex;flex-direction:column;gap:2px;min-width:0;text-align:left;' +
            'flex:1 1 auto}' +
        S + ' .dl-switchlabel{font-size:13px;font-weight:700;color:#e4e6ea !important;' +
            'font-family:"Segoe UI",Tahoma,sans-serif !important}' +
        S + ' .dl-switchdesc{font-size:11px;line-height:1.4;color:#8b97ab !important;font-weight:500}' +
        S + ' input.dl-switch-input{position:absolute;width:1px;height:1px;margin:-1px;padding:0;' +
            'border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
        S + ' .dl-switch{position:relative;flex:0 0 auto;display:block;width:40px !important;' +
            'height:22px !important;box-sizing:border-box;border-radius:999px;' +
            'background:#2a2d31 !important;border:1px solid #33383e' +
            '}' +
        S + ' .dl-knob{position:absolute;top:2px;left:2px;width:16px !important;height:16px !important;' +
            'border-radius:50%;background:#9aa4ad !important;display:block}' +
        S + ' input.dl-switch-input:checked + .dl-switch{background:' + a + ' !important;' +
            'border-color:' + a + ' !important}' +
        S + ' input.dl-switch-input:checked + .dl-switch .dl-knob{transform:translateX(18px);' +
            'background:#0d0d10 !important}' +
        S + ' input.dl-switch-input:focus-visible + .dl-switch{box-shadow:0 0 0 2px rgba(' + rgb + ',.45)}' +
        S + ' .dl-switchstate{flex:0 0 auto;min-width:20px;text-align:right;font-size:10px;' +
            'font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#6f7b8f !important}' +
        S + ' .dl-switchstate.dl-on{color:' + a + '}' +
        S + ' .dl-select{flex:0 0 auto;max-width:150px;padding:8px 10px;border-radius:9px;' +
            'background:#16181d;border:1px solid rgba(255,255,255,.12);color:#e4e6ea;' +
            'font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;outline:none}' +
        S + ' .dl-select:focus{border-color:' + a + '}' +
        S + ' .dl-hint{width:100%;margin:0;font-size:11.5px;line-height:1.6;color:#8b97ab !important;text-align:left}' +
        S + ' .dl-hint b{color:#cfd7e5 !important;font-weight:800}' +
        S + ' .dl-foot{display:flex;align-items:center;justify-content:flex-end;gap:10px;' +
            'width:100%;margin-top:2px}' +
        S + ' .dl-btn{padding:11px 26px;font-size:12.5px;font-weight:800;letter-spacing:.2px;' +
            'color:#08131a !important;border:0;border-radius:999px;cursor:pointer;' +
            'font-family:"Segoe UI",Tahoma,sans-serif !important;' +
            'background:' + a + ';background-image:linear-gradient(115deg,' + a + ',' + b + ',' + a + ');' +
            'background-size:300% 300%;animation:dlFlow 6s linear infinite}' +
        S + ' .dl-btn:hover:not(:disabled){filter:brightness(1.08)}' +
        S + ' .dl-btn:disabled{background:rgba(255,255,255,.07);background-image:none;color:#6f7b8f !important;' +
            'cursor:not-allowed;animation:none}' +
        S + ' .dl-btn.dl-hidden{display:none}' +
        S + ' .dl-status{font-size:13px;font-weight:600;color:#c8ccd2 !important;min-height:18px;text-align:center}' +
        S + ' .dl-track{width:100%;height:6px;background:rgba(255,255,255,.09);border-radius:999px;overflow:hidden}' +
        S + ' .dl-fill{width:0%;height:100%;border-radius:999px;background:' + a + ';' +
            'background-image:linear-gradient(90deg,' + a + ',' + b + ');transition:width .35s ease}' +
        S + ' .dl-percent{font-size:19px;font-weight:800;color:#f0f1f3;' +
            'font-variant-numeric:tabular-nums;letter-spacing:.5px}' +
        '@keyframes dlFlow{from{background-position:0% 50%}to{background-position:300% 50%}}' +
        '@media (prefers-reduced-motion: reduce){' + S + ' .dl-btn{animation:none}}';
    }

    function dlMarkup() {
        const logoSrc = dlLogo();
        const tos = BASE + '/info/terms-of-service';

        return '' +
        '<div class="dl-card">' +
            (logoSrc
                ? '<img class="dl-logo" src="' + esc(logoSrc) + '" alt="Draco\'s Hexium" draggable="false">'
                : '') +

            '<div class="dl-stage" id="dl-stage-config">' +
                '<div class="dl-title">Choose a config</div>' +
                '<div class="dl-options">' +
                    '<div class="dl-option dl-selected" id="dl-opt-legacy" role="radio" aria-checked="true">' +
                        '<div class="dl-left"><div class="dl-radio"></div><span>Legacy (2016+)</span></div>' +
                        '<span class="dl-note">default</span>' +
                    '</div>' +
                    '<div class="dl-option dl-disabled" id="dl-opt-2021" role="radio" aria-checked="false"' +
                        ' aria-disabled="true" title="Not available yet">' +
                        '<div class="dl-left"><div class="dl-radio"></div><span>2021</span></div>' +
                        '<span class="dl-note">coming soon</span>' +
                    '</div>' +
                '</div>' +
                '<div class="dl-foot"><button type="button" class="dl-btn" id="dl-config-next">Continue</button></div>' +
            '</div>' +

            '<div class="dl-stage dl-off" id="dl-stage-terms">' +
                '<div class="dl-title">Terms &amp; Services</div>' +
                '<div class="dl-terms">' +
                    '<label class="dl-term">' +
                        '<input type="checkbox" id="dl-tos-hexium">' +
                        '<span>I have read and accept the <a href="' + esc(tos) + '" target="_blank"' +
                            ' rel="noopener noreferrer">Hexium Terms &amp; Services</a>.</span>' +
                    '</label>' +
                    '<label class="dl-term">' +
                        '<input type="checkbox" id="dl-tos-draco">' +
                        '<span>I have read and accept ' +
                            '<a href="' + esc(tos) + '" target="_blank" rel="noopener noreferrer">' +
                            'Draco\'s Hexium Terms &amp; Services</a>.</span>' +
                    '</label>' +
                '</div>' +
                '<p class="dl-hint">Both have to be ticked before the skin loads. ' +
                    'The rules page stays readable at any time from the sidebar.</p>' +
                '<div class="dl-foot">' +
                    '<button type="button" class="dl-btn" id="dl-terms-next" disabled>Continue</button>' +
                '</div>' +
            '</div>' +

            '<div class="dl-stage dl-off" id="dl-stage-setup">' +
                '<div class="dl-title">Quick setup</div>' +
                '<div class="dl-options">' +
                    '<label class="dl-switchrow">' +
                        '<span class="dl-switchinfo">' +
                            '<span class="dl-switchlabel">Value Badges</span>' +
                            '<span class="dl-switchdesc">RAP/value chip on catalog and inventory tiles.</span>' +
                        '</span>' +
                        '<span class="dl-switchstate dl-on" id="dl-state-valbadges">On</span>' +
                        '<input type="checkbox" class="dl-switch-input" id="dl-opt-valbadges" checked>' +
                        '<span class="dl-switch" aria-hidden="true"><span class="dl-knob"></span></span>' +
                    '</label>' +
                    '<label class="dl-switchrow">' +
                        '<span class="dl-switchinfo">' +
                            '<span class="dl-switchlabel">Anti-Crash</span>' +
                            '<span class="dl-switchdesc">Hides the site until the skin is ready, so nothing flashes.</span>' +
                        '</span>' +
                        '<span class="dl-switchstate" id="dl-state-anticrash">Off</span>' +
                        '<input type="checkbox" class="dl-switch-input" id="dl-opt-anticrash">' +
                        '<span class="dl-switch" aria-hidden="true"><span class="dl-knob"></span></span>' +
                    '</label>' +
                    '<label class="dl-switchrow">' +
                        '<span class="dl-switchinfo">' +
                            '<span class="dl-switchlabel">Debloat</span>' +
                            '<span class="dl-switchdesc">Stops ads, videos and looping animations behind the skin.</span>' +
                        '</span>' +
                        '<span class="dl-switchstate" id="dl-state-debloat">Off</span>' +
                        '<input type="checkbox" class="dl-switch-input" id="dl-opt-debloat">' +
                        '<span class="dl-switch" aria-hidden="true"><span class="dl-knob"></span></span>' +
                    '</label>' +
                    '<label class="dl-switchrow">' +
                        '<span class="dl-switchinfo">' +
                            '<span class="dl-switchlabel">Greeting</span>' +
                            '<span class="dl-switchdesc">The line above your name on Home.</span>' +
                        '</span>' +
                        '<span class="dl-switchstate dl-on" id="dl-state-greet">On</span>' +
                        '<input type="checkbox" class="dl-switch-input" id="dl-opt-greet" checked>' +
                        '<span class="dl-switch" aria-hidden="true"><span class="dl-knob"></span></span>' +
                    '</label>' +
                '</div>' +
                '<p class="dl-hint">The rest lives in <b>Settings &rarr; Draco\'s Hexium</b>: accent colour, ' +
                    'badge colour, Logs-Output, Always Load First, Item Values and trade history. ' +
                    'Nothing here is final - you can flip it all later.</p>' +
                '<p class="dl-hint">Something broken? <b>Left sidebar &rarr; Report</b> writes it up with ' +
                    'the log attached - send that in the Discord ticket when staff asks for proof.</p>' +
                '<div class="dl-foot"><button type="button" class="dl-btn" id="dl-setup-next">Continue</button></div>' +
            '</div>' +

            '<div class="dl-stage dl-off" id="dl-stage-load">' +
                '<div class="dl-status" id="dl-status" aria-live="polite">Preparing</div>' +
                '<div class="dl-track"><div class="dl-fill" id="dl-fill"></div></div>' +
                '<div class="dl-percent" id="dl-percent">0%</div>' +
            '</div>' +
        '</div>';
    }

    function dlMount() {
        if (!document.body) return null;

        const existing = document.getElementById(DL_ID);
        if (existing) return existing;

        const colors = dlColors();
        const root = document.createElement('div');
        root.id = DL_ID;
        root.setAttribute('role', 'dialog');
        root.setAttribute('aria-modal', 'true');
        root.setAttribute('aria-label', "Draco's Hexium");
        root.style.setProperty('--dl-a', colors.a);
        root.style.setProperty('--dl-b', colors.b);

        const style = document.createElement('style');
        style.id = DL_CSS_ID;
        style.textContent = dlCssText(colors.a, colors.b, colors.rgb);
        (document.head || document.documentElement).appendChild(style);

        root.innerHTML = dlMarkup();
        document.body.appendChild(root);

        const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 16));
        raf(() => raf(() => root.classList.add('dl-show')));
        return root;
    }

    function dlRemove() {
        const root = document.getElementById(DL_ID);
        if (root) root.remove();
        const style = document.getElementById(DL_CSS_ID);
        if (style) style.remove();
    }

    function dlStage(root, name) {
        ['config', 'terms', 'setup', 'load'].forEach((stage) => {
            const el = root.querySelector('#dl-stage-' + stage);
            if (el) el.classList.toggle('dl-off', stage !== name);
        });
    }

    function dlClick(el) {
        return new Promise((resolve) => {
            if (!el) { resolve(); return; }
            el.addEventListener('click', () => resolve(), { once: true });
        });
    }

    async function dlStageConfig(root) {
        dlStage(root, 'config');
        dlConfig = 'legacy';

        const legacy = root.querySelector('#dl-opt-legacy');
        const other = root.querySelector('#dl-opt-2021');
        if (other) {
            other.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
        }
        if (legacy) {
            legacy.addEventListener('click', () => {
                dlConfig = 'legacy';
                legacy.classList.add('dl-selected');
                legacy.setAttribute('aria-checked', 'true');
            });
        }

        await dlClick(root.querySelector('#dl-config-next'));
    }

    function dlStageTerms(root) {
        dlStage(root, 'terms');

        const hex = root.querySelector('#dl-tos-hexium');
        const draco = root.querySelector('#dl-tos-draco');
        const next = root.querySelector('#dl-terms-next');

        const sync = () => {
            if (!next) return;
            next.disabled = !(hex && hex.checked && draco && draco.checked);
        };
        if (hex) hex.addEventListener('change', sync);
        if (draco) draco.addEventListener('change', sync);
        sync();

        return new Promise((resolve) => {
            const onNext = () => {
                if (!next || next.disabled) return;
                next.removeEventListener('click', onNext);
                resolve(true);
            };
            if (next) next.addEventListener('click', onNext);
        });
    }

    function dlValBadgesDefault() {
        try {
            const raw = localStorage.getItem('draco.valbadges.on');
            return raw === null ? true : raw === '1';
        } catch (e) {
            return true;
        }
    }

    async function dlStageSetup(root) {
        dlStage(root, 'setup');

        const badges = root.querySelector('#dl-opt-valbadges');
        const crash = root.querySelector('#dl-opt-anticrash');
        const debloat = root.querySelector('#dl-opt-debloat');
        const greet = root.querySelector('#dl-opt-greet');

        if (badges) badges.checked = dlValBadgesDefault();
        if (crash) crash.checked = typeof antiCrashOn === 'function' ? antiCrashOn() : false;
        if (debloat) debloat.checked = typeof antiLagOn === 'function' ? antiLagOn() : false;
        if (greet) greet.checked = typeof greetOn === 'function' ? greetOn() : true;

        const rows = [
            {
                box: badges,
                word: root.querySelector('#dl-state-valbadges'),
                apply: (on) => { if (typeof valBadgesSet === 'function') valBadgesSet(on); },
            },
            {
                box: crash,
                word: root.querySelector('#dl-state-anticrash'),
                apply: (on) => { if (typeof antiCrashSet === 'function') antiCrashSet(on); },
            },
            {
                box: debloat,
                word: root.querySelector('#dl-state-debloat'),
                apply: (on) => { if (typeof antiLagSet === 'function') antiLagSet(on); },
            },
            {
                box: greet,
                word: root.querySelector('#dl-state-greet'),
                apply: (on) => { if (typeof greetSetOn === 'function') greetSetOn(on); },
            },
        ];

        const syncWords = () => {
            rows.forEach((row) => {
                if (!row.box || !row.word) return;
                row.word.textContent = row.box.checked ? 'On' : 'Off';
                row.word.classList.toggle('dl-on', row.box.checked);
            });
        };

        rows.forEach((row) => {
            if (!row.box) return;
            row.box.addEventListener('change', () => {
                syncWords();
                try { row.apply(!!row.box.checked); } catch (e) { }
            });
        });
        syncWords();

        await dlClick(root.querySelector('#dl-setup-next'));

        const picked = {
            valBadges: !!(badges && badges.checked),
            antiCrash: !!(crash && crash.checked),
            debloat: !!(debloat && debloat.checked),
            greeting: !!(greet && greet.checked),
        };

        try { if (typeof valBadgesSet === 'function') valBadgesSet(picked.valBadges); } catch (e) { }
        try { if (typeof antiCrashSet === 'function') antiCrashSet(picked.antiCrash); } catch (e) { }
        try { if (typeof antiLagSet === 'function') antiLagSet(picked.debloat); } catch (e) { }
        try { if (typeof greetSetOn === 'function') greetSetOn(picked.greeting); } catch (e) { }
        try { if (typeof pickGreeting === 'function') run.greeting = pickGreeting(); } catch (e) { }

        return picked;
    }

    function dlHandle(root) {
        const status = root.querySelector('#dl-status');
        const fill = root.querySelector('#dl-fill');
        const percent = root.querySelector('#dl-percent');
        const startedAt = Date.now();
        let pct = 0;
        let closed = false;

        const paint = () => {
            if (fill) fill.style.width = pct + '%';
            if (percent) percent.textContent = Math.floor(pct) + '%';
        };

        return {
            step(next, label) {
                if (closed) return;
                const want = Number(next);
                if (Number.isFinite(want)) pct = Math.max(pct, Math.max(0, Math.min(100, want)));
                if (label && status) status.textContent = label;
                paint();
            },

            async done(label) {
                if (closed) return;
                if (label && status) status.textContent = label;
                pct = 100;
                paint();
                closed = true;

                const wait = 560 - (Date.now() - startedAt);
                if (wait > 0) await sleep(wait);

                root.classList.add('dl-hide');
                await sleep(430);
                dlRemove();
            },
        };
    }

    async function dracoBootScreen() {
        if (dlShownThisPage) return null;
        if (!document.body) return null;

        if (state && state.pageKind === 'tos') return null;

        dlShownThisPage = true;

        const rec = dlRecord();
        const needsWizard = !rec.done || !rec.tosHexium || !rec.tosDraco;

        if (!needsWizard) {
            dlConfig = rec.config || 'legacy';
            return null;
        }

        const root = dlMount();
        if (!root) return null;

        const handle = dlHandle(root);

        handle.step(0, 'Preparing');

        await dlStageConfig(root);

        await dlStageTerms(root);

        const picked = await dlStageSetup(root);
        dlSave({ done: true, tosHexium: true, tosDraco: true, config: dlConfig, setup: picked });
        if (typeof logEvent === 'function') {
            logEvent('first run setup saved (badges=' + (picked.valBadges ? 'on' : 'off') +
                ', anticrash=' + (picked.antiCrash ? 'on' : 'off') +
                ', debloat=' + (picked.debloat ? 'on' : 'off') +
                ', greeting=' + (picked.greeting ? 'on' : 'off') + ')');
        }

        dlStage(root, 'load');
        handle.step(10, "Loading Draco's Hexium");
        return handle;
    }
