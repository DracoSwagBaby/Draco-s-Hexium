/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    function itemSections() {
        const out = {};
        const sections = document.querySelectorAll(
            '#resellers, #owners, [class*="resellersContainer"], [class*="ownersContainer"], [class*="resellersWrapper"]'
        );
        sections.forEach((sec) => {
            if (sec.closest && sec.closest('#' + ID)) return;
            const head = sec.querySelector('h3, h2');
            const text = (sec.id || '') + ' ' + (sec.className || '') + ' ' + ((head && head.textContent) || '');
            if (/owner/i.test(text) && !out.owners) out.owners = sec;
            else if (/resell/i.test(text) && !out.resellers) out.resellers = sec;
        });
        return out;
    }

    function itemRows(kind) {
        const sec = itemSections()[kind];
        if (!sec) return [];
        let rows = Array.from(sec.querySelectorAll('li.list-item'));
        if (!rows.length) rows = Array.from(sec.querySelectorAll('[class*="resellerContainer"]'));
        return rows.filter((r) => !(r.closest && r.closest('#' + ID)));
    }

    function itemPageControl(kind) {
        const sec = itemSections()[kind];
        if (!sec) return null;

        const own = (el) => !!(el.closest && el.closest('#' + ID));
        const dead = (el) => !el || own(el) || el.disabled ||
            /(^|\s)disabled(\s|$)/i.test(el.className || '');
        const deeper = (el) => el.querySelector('a, button, [role="button"]') || el;

        const nodes = Array.from(sec.querySelectorAll('button, a, [role="button"]'));
        const wanted = /^(next|next page|more|see more|show more|load more|view more|more owners|more resellers|\u203a|\u00bb|\u2192|>)$/i;
        const byText = nodes.find((el) => {
            if (dead(el)) return false;
            const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
            const aria = ((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '')).trim();
            if (wanted.test(txt)) return true;
            if (/^next\b/i.test(aria)) return true;
            return false;
        });
        if (byText) return byText;

        const more = Array.from(sec.querySelectorAll(
            '[class*="seeMore"], [class*="see-more"], [class*="showMore"], [class*="show-more"], ' +
            '[class*="loadMore"], [class*="load-more"], [class*="viewMore"], [class*="view-more"]'
        )).find((el) => !dead(el));
        if (more) return deeper(more);

        const next = Array.from(sec.querySelectorAll(
            '[class*="next"], [class*="Next"], [class*="forward"], [class*="Forward"], ' +
            '[aria-label*="next" i], [title*="next" i], [data-testid*="next" i]'
        )).find((el) => !dead(el) && !/pagination|pager/i.test((el.className || '') + ''));
        if (next) return deeper(next);

        const pager = sec.querySelector('[class*="pagination"], [class*="pager"]');
        if (pager) {
            const kids = Array.from(pager.querySelectorAll('a, button, [role="button"], span'));
            const at = kids.findIndex((el) => /(active|selected|current)/i.test(el.className || ''));
            for (let i = at + 1; at !== -1 && i < kids.length; i += 1) {
                if (!dead(kids[i]) && /\d/.test((kids[i].textContent || '').trim())) return deeper(kids[i]);
            }
        }

        return null;
    }

    function itemLoadMore(kind) {
        const btn = itemPageControl(kind);
        if (!btn) return false;
        hoverSiteElement(btn);
        clickSiteElement(btn);
        return true;
    }

    function itemSeeMoreBtn(kind) {
        return itemPageControl(kind);
    }


    function scrapeItemRows(kind) {
        return itemRows(kind).map((row) => {
            const info = row.querySelector('[class*="resale-info"], [class*="resellerInfo"]') || row;
            const link = info.querySelector('a[href*="/users/"]') || row.querySelector('a[href*="/users/"]');
            const img = row.querySelector('img');
            const serialEl = info.querySelector('[class*="serial-number"], [class*="serialText"]');
            const priceBox = info.querySelector('[class*="reseller-price-container"], [class*="priceLabel"]');
            const priceEl = priceBox
                ? priceBox.querySelector('[class*="text-robux"], [class*="text-tix"]') || priceBox.querySelector('[class*="priceLabel"]')
                : null;
            const dateEl = info.querySelector('[class*="reseller-price-container"] [class*="text-label"]');
            const actionEl = row.querySelector('button[class*="PurchaseButton"], button[class*="buyBtn"], button');

            let name = link ? (link.textContent || '').trim() : '';
            if (!name && info) name = (info.textContent || '').trim();
            name = name.replace(/\s*Serial[\s\S]*$/i, '').replace(/\s*-\s*$/, '').trim();

            return {
                name,
                href: link ? (link.getAttribute('href') || '') : '',
                img: img ? img.src : '',
                serial: serialEl ? serialEl.textContent.trim() : '',
                price: priceEl ? priceEl.textContent.trim() : '',
                date: dateEl ? dateEl.textContent.trim() : '',
                action: actionEl ? (actionEl.textContent || '').trim() : '',
                verified: !!row.querySelector('img[alt="Verified"]'),
            };
        });
    }

    function clickSiteElement(el) {
        if (!el) return false;
        let clicked = false;

        try {
            const fire = (type) => {
                let ev;
                try {
                    ev = new PointerEvent(type, { bubbles: true, cancelable: true, view: window, button: 0 });
                } catch (e) {
                    ev = new MouseEvent(type, { bubbles: true, cancelable: true, view: window, button: 0 });
                }
                el.dispatchEvent(ev);
            };
            ['pointerover', 'pointerenter', 'pointerdown', 'pointerup'].forEach(fire);
            ['mouseover', 'mousedown', 'mouseup', 'click'].forEach((type) => {
                el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window, button: 0 }));
            });
            clicked = true;
        } catch (e) {
            try { el.click(); clicked = true; } catch (err) { }
        }

        return clicked;
    }

    function reactClickSiteElement(el) {
        if (!el) return false;

        let node = el;
        for (let depth = 0; node && depth < 8; depth++, node = node.parentElement) {
            try {
                const keys = Object.keys(node).filter(
                    (k) => k.indexOf('__reactProps$') === 0 || k.indexOf('__reactEventHandlers$') === 0
                );
                for (let k = 0; k < keys.length; k++) {
                    const props = node[keys[k]];
                    if (!props) continue;

                    const names = ['onPointerDown', 'onMouseDown', 'onPointerUp', 'onMouseUp', 'onClick'];
                    for (let n = 0; n < names.length; n++) {
                        if (typeof props[names[n]] !== 'function') continue;
                        props[names[n]]({
                            type: names[n].slice(2).toLowerCase(),
                            preventDefault() {},
                            stopPropagation() {},
                            target: node,
                            currentTarget: node,
                            nativeEvent: { isTrusted: true, button: 0 },
                            button: 0,
                            bubbles: true,
                        });
                        return true;
                    }
                }
            } catch (e) { }
        }

        return false;
    }

    function clickSiteAncestors(el) {
        let node = el;
        let clicked = false;
        for (let depth = 0; node && depth < 3; depth++, node = node.parentElement) {
            if (node.tagName && node.tagName.toLowerCase() === 'button') {
                clicked = clickSiteElement(node) || clicked;
            } else {
                clicked = clickSiteElement(node) || clicked;
            }
        }
        return clicked;
    }

    function siteItemWrap(kind) {
        return itemSections()[kind] || null;
    }

    function siteChartRangeButton() {
        return document.querySelector(
            '.price-chart-range-dropdown .input-dropdown-btn, [class*="priceChart"] [class*="inputDropdown"], ' +
            '[class*="price-chart"] [class*="dropdown"] button'
        );
    }

    function siteChartRangeItems() {
        const roots = document.querySelectorAll('.price-chart-range-dropdown, [class*="priceChartRange"]');
        for (let i = 0; i < roots.length; i++) {
            const items = Array.from(roots[i].querySelectorAll('.dropdown-menu li a, li a'));
            if (items.length) return items;
        }
        return [];
    }

    function clickSiteChartRange(label) {
        const before = chartSignature();
        const btn = siteChartRangeButton();
        if (btn) {
            hoverSiteElement(btn);
            clickSiteElement(btn);
        }

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            const items = siteChartRangeItems();
            const want = String(label || '').replace(/\s+/g, ' ').trim().toLowerCase();
            const hit = items.find((a) => (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase() === want);
            if (hit) {
                hoverSiteElement(hit);
                clickSiteElement(hit);
                waitForChartChange(before);
                return;
            }
            tries++;
            if (tries >= 12) return;
            setTimeout(step, 100);
        };
        setTimeout(step, 100);
    }

    function chartSignature() {
        const svg = document.querySelector('.highcharts-root, [class*="priceChart"] svg');
        if (!svg) return '';
        const paths = svg.querySelectorAll('path');
        let sig = paths.length + '|';
        for (let i = 0; i < Math.min(paths.length, 4); i++) {
            sig += (paths[i].getAttribute('d') || '').slice(0, 60) + ';';
        }
        return sig;
    }

    function waitForChartChange(before) {
        const started = Date.now();
        const step = () => {
            if (run.stopped) return;
            const now = chartSignature();
            if (now && now !== before) {
                if (!run.stopped) refresh(true);
                return;
            }
            if (Date.now() - started > 3200) {
                if (!run.stopped) refresh(true);
                return;
            }
            setTimeout(step, 150);
        };
        setTimeout(step, 150);
    }

    function itemRowsStore() {
        const id = String(catalogId(location.pathname) || '');
        if (state.itemRowsFor !== id || !state.itemRows) {
            state.itemRowsFor = id;
            state.itemRows = { resellers: [], owners: [] };
        }
        return state.itemRows;
    }

    function mergeItemRows(prev, next) {
        if (!next.length) return prev;
        const keyOf = (r) => (r.name || '') + '|' + (r.serial || '');
        const known = {};
        prev.forEach((r) => { known[keyOf(r)] = true; });
        const fresh = next.filter((r) => !known[keyOf(r)]);
        if (fresh.length) return prev.concat(fresh);
        return next.length < prev.length ? next : prev;
    }

    function scrapeItemPage() {
        const details = document.querySelector('[class*="itemDetailsContainer"], #item-details, .item-details');
        const scope = details || document;

        const nameEl = document.querySelector('.item-name-container h2, [class*="itemNameContainer"] h2') ||
            scope.querySelector('h2');
        let name = nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : '';
        if (!name) name = (document.title || '').split(/\s+[-|]\s+/)[0].trim();

        let img = '';
        const thumbs = document.querySelectorAll(
            '#AssetThumbnail img, .thumbnail-span img, [class*="thumbnail-holder"] img, [class*="itemThumb"] img'
        );
        for (let i = 0; i < thumbs.length; i++) {
            if (thumbs[i].closest('[class*="invisible"]')) continue;
            img = thumbs[i].src;
            break;
        }
        if (!img && thumbs.length) img = thumbs[0].src;

        const restriction = document.querySelector(
            '.asset-restriction-icon [class*="icon-label"], .asset-restriction-icon .rbx-tooltip'
        );
        let limitedType = '';
        if (restriction) {
            const cls = restriction.className || '';
            const txt = restriction.getAttribute('title') || restriction.textContent || '';
            if (/limited-unique|Limited unique/i.test(cls + ' ' + txt)) limitedType = 'unique';
            else if (/limited/i.test(cls + ' ' + txt)) limitedType = 'limited';
        }
        if (!limitedType) {
            const restricted = document.querySelector('[class*="restrictionsContainer"] img, img[src*="CatalogOverlays"]');
            if (restricted) {
                limitedType = /LimitedUnique/i.test(restricted.getAttribute('src') || '') ? 'unique' : 'limited';
            }
        }

        const isNew = !!document.querySelector('[class*="itemTagNew"]');

        const favEl = document.querySelector('.favoriteCount, #toggle-favorite .favoriteCount, [class*="favoriteLabel"]');
        const favorites = favEl ? favEl.textContent.replace(/[^\d,]/g, '').trim() : '';

        const creatorLink = document.querySelector(
            '.item-name-container a.text-name, .item-name-container a[href*="/users/"], ' +
            '[class*="itemHeaderInfo"] a[href*="/users/"], [class*="itemHeaderInfo"] a'
        );
        const creator = creatorLink
            ? {
                name: (creatorLink.textContent || '').trim(),
                href: creatorLink.getAttribute('href') || '',
                verified: verifiedNear(creatorLink),
            }
            : null;

        let owned = '';
        const headerInfo = document.querySelector('[class*="itemHeaderInfo"]');
        if (headerInfo) {
            const m = (headerInfo.textContent || '').match(/Item Owned\s*\(\d+\)/i);
            if (m) owned = m[0];
        }

        const descEl = document.querySelector(
            'pre.description-content, pre[id*="description"], pre[class*="itemDescription"]'
        );
        const description = descEl ? descEl.textContent.trim() : '';

        const attrs = [];
        const seenAttr = {};
        const addAttr = (label, value) => {
            const key = String(label || '').trim().toLowerCase();
            if (!key || !value || seenAttr[key]) return;
            if (/best price|description|price chart/i.test(key)) return;
            seenAttr[key] = true;
            attrs.push({ label: String(label).trim(), value: String(value).trim() });
        };

        document.querySelectorAll('.item-field-container, .item-type-field-container').forEach((row) => {
            if (row.closest && row.closest('#' + ID)) return;
            const labelEl = row.querySelector('.field-label, [class*="attrLabel"]');
            if (!labelEl) return;
            const label = (labelEl.textContent || '').trim();
            const valEl = row.querySelector('.field-content, [class*="attrVal"]');
            let value = valEl ? (valEl.textContent || '').trim() : '';
            if (!value) {
                const clone = row.cloneNode(true);
                const l = clone.querySelector('.field-label, [class*="attrLabel"]');
                if (l) l.remove();
                value = (clone.textContent || '').trim();
            }
            addAttr(label, value.replace(/\s+/g, ' '));
        });

        document.querySelectorAll('[class*="attrContainer"]').forEach((row) => {
            const labelEl = row.querySelector('[class*="attrLabel"]');
            if (!labelEl) return;
            let value = '';
            const valEl = row.querySelector('[class*="attrVal"]');
            if (valEl) value = (valEl.textContent || '').trim();
            addAttr((labelEl.textContent || '').trim(), value);
        });

        let price = '';
        const bigPrice = scope.querySelector('.price-info .text-robux-lg, .text-robux-lg, .price-info .text-robux') ||
            document.querySelector('#item-details .text-robux-lg, .price-info .text-robux-lg, .text-robux-lg');
        if (bigPrice) price = (bigPrice.textContent || '').replace(/[^\d,.]/g, '').trim();

        const mainBuy = scope.querySelector('button.PurchaseButton[data-button-type="main"], button.PurchaseButton, button[class*="buyBtn"]');
        const mainAction = mainBuy ? (mainBuy.textContent || '').replace(/\s+/g, ' ').trim() : '';
        const priceInfoText = ((scope.querySelector('.price-info') || {}).textContent || '')
            .replace(/\s+/g, ' ').trim();
        const ownedItem = /available in your inventory/i.test(priceInfoText) ||
            /edit avatar/i.test(mainAction);
        const offsale = /not currently for sale|offsale/i.test(priceInfoText) ||
            /^offsale$/i.test(mainAction);

        const chartNode = document.querySelector('#__next [data-highcharts-chart], [data-highcharts-chart]');
        const hasChart = !!(chartNode && chartNode.querySelector('svg'));

        const chartStats = [];
        document.querySelectorAll('.price-chart-info-container, [class*="priceChartStat"]').forEach((row) => {
            if (row.closest && row.closest('#' + ID)) return;
            const labelEl = row.querySelector('.text-label, [class*="priceChartTextLabel"]');
            if (!labelEl) return;
            const label = (labelEl.textContent || '').trim();
            const valEl = row.querySelector('.info-content, .field-content');
            let value = valEl ? (valEl.textContent || '').trim() : '';
            if (!value) {
                const clone = row.cloneNode(true);
                const l2 = clone.querySelector('.text-label, [class*="priceChartTextLabel"]');
                if (l2) l2.remove();
                value = (clone.textContent || '').trim();
            }
            if (label) chartStats.push({ label, value: value.replace(/\s+/g, ' ') });
        });

        const legend = [];
        const legendEl = document.querySelector('.price-chart-legend, [class*="priceChartLegend"]');
        if (legendEl) {
            legendEl.querySelectorAll('.legend-text, [class*="legendText"], .text-pastname').forEach((el) => {
                const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
                if (label) legend.push(label);
            });
        }

        const noChart = document.querySelector('#no-price-chart-data');
        const noChartVisible = !!(noChart && !noChart.classList.contains('hide'));

        const rangeRoot = document.querySelector('.price-chart-range-dropdown');
        const rangeLabelEl = rangeRoot ? rangeRoot.querySelector('.rbx-selection-label, .selectorLabel') : null;
        const chartRange = rangeLabelEl ? rangeLabelEl.textContent.replace(/\s+/g, ' ').trim() : '';
        const chartRanges = (rangeRoot ? Array.from(rangeRoot.querySelectorAll('.dropdown-menu li a, li a')) : [])
            .map((a) => (a.textContent || '').replace(/\s+/g, ' ').trim())
            .filter(Boolean);

        const recommendations = [];
        const seenRec = {};
        try {
            document.querySelectorAll('.recommended-item, [class*="recomCardContainer"], [class*="recommended-item"]').forEach((card) => {
                const link = card.querySelector('a[href*="/catalog/"]');
                const recImg = card.querySelector('img');
                const recName = card.querySelector('[class*="recommended-name"], [class*="item-card-name"], [class*="nameContainer"]');
                const recCreator = card.querySelector('[class*="recommended-creator"] a, [class*="creatorContainer"] a');
                const recPrice = card.querySelector('[class*="item-card-price"], [class*="currencyText"]:not([class*="Was"]), [class*="text-robux"]:not([class*="Was"])');

                const href = link ? link.getAttribute('href') : '';
                if (!href || seenRec[href]) return;
                seenRec[href] = true;

                const rawPrice = recPrice ? recPrice.textContent.replace(/\s+/g, ' ').trim() : '';
                const free = /^free$/i.test(rawPrice);

                recommendations.push({
                    href,
                    img: recImg ? recImg.src : '',
                    name: recName ? recName.textContent.replace(/\s+/g, ' ').trim() : (recImg ? recImg.alt : ''),
                    creator: recCreator ? recCreator.textContent.replace(/\s+/g, ' ').trim() : '',
                    price: rawPrice,
                    free,
                });
            });
        } catch (e) { }

        const store = itemRowsStore();
        store.resellers = mergeItemRows(store.resellers, scrapeItemRows('resellers'));
        store.owners = mergeItemRows(store.owners, scrapeItemRows('owners'));
        const resellers = store.resellers;
        const owners = store.owners;

        return {
            name,
            img,
            limitedType,
            isNew,
            favorites,
            creator,
            owned,
            description,
            attrs,
            price,
            chart: '',
            hasChart: hasChart && !noChartVisible,
            chartStats,
            chartRange,
            chartRanges,
            chartLegend: legend,
            recommendations,
            resellers,
            owners,
            hasMainBuy: !!mainBuy,
            mainAction,
            ownedItem,
            offsale,
            resellerMore: !!itemSeeMoreBtn('resellers'),
            ownerMore: !!itemSeeMoreBtn('owners'),
        };
    }

    function itemRowMarkup(row, kind, index) {
        return '' +
            '<div class="dr-it-row">' +
                (row.img
                    ? '<a class="dr-it-row-img" href="' + esc(withBase(row.href || '/')) + '">' +
                        '<img src="' + esc(row.img) + '" alt="' + esc(row.name) + '" loading="lazy">' +
                      '</a>'
                    : '') +
                '<div class="dr-it-row-info">' +
                    '<p class="dr-it-row-name">' +
                        (row.href
                            ? '<a href="' + esc(withBase(row.href)) + '">' + esc(row.name) + '</a>'
                            : esc(row.name)) +
                        (row.verified ? '<img class="dr-verified-mini" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '') +
                    '</p>' +
                    '<p class="dr-it-row-meta">' +
                        (row.serial ? '<span>' + esc(row.serial) + '</span>' : '') +
                        (row.price
                            ? '<span class="dr-it-row-price"><span class="icon-robux-16x16"></span>' + esc(row.price) + '</span>'
                            : '') +
                        (row.date ? '<span class="dr-it-row-date">' + esc(row.date) + '</span>' : '') +
                    '</p>' +
                '</div>' +
                (row.action
                    ? '<button type="button" class="dr-buy dr-buy-small" data-item-buy="' + esc(kind) +
                        '" data-item-index="' + index +
                        '" data-item-name="' + esc(row.name) +
                        '" data-item-serial="' + esc(row.serial) + '">' + esc(row.action) + '</button>'
                    : '') +
            '</div>';
    }

    function readSiteBuyModal() {
        const contents = document.querySelectorAll('[class*="modalContent"]');
        for (let i = 0; i < contents.length; i++) {
            const c = contents[i];
            if (c.closest && c.closest('#' + ID)) continue;
            if (!/buy item/i.test(c.textContent || '')) continue;

            const textEl = c.querySelector('[class*="spanText"]');
            const raw = textEl ? (textEl.textContent || '') : '';
            const nameEl = textEl ? textEl.querySelector('b') : null;
            const priceEls = c.querySelectorAll('[class*="priceLabel"]');
            const img = c.querySelector('img');

            let creator = '';
            const m = raw.match(/from\s+(.+?)\s+for/i);
            if (m) creator = m[1].trim();

            return {
                name: nameEl ? nameEl.textContent.trim() : '',
                creator,
                price: priceEls[0] ? priceEls[0].textContent.trim() : '',
                balance: priceEls[1] ? priceEls[1].textContent.trim() : '',
                img: img ? img.src : '',
            };
        }
        return null;
    }

    function clickSiteBuyModalButton(re) {
        const contents = document.querySelectorAll('[class*="modalContent"]');
        for (let i = 0; i < contents.length; i++) {
            const c = contents[i];
            if (c.closest && c.closest('#' + ID)) continue;
            if (!/buy item/i.test(c.textContent || '')) continue;

            const btns = c.querySelectorAll('button');
            for (let j = 0; j < btns.length; j++) {
                if (!re.test((btns[j].textContent || '').trim())) continue;
                try { btns[j].click(); return true; } catch (e) { return false; }
            }
        }
        return false;
    }

    function pressBuyModalButton(re) {
        const contents = document.querySelectorAll('[class*="modalContent"]');
        for (let i = 0; i < contents.length; i++) {
            const c = contents[i];
            if (c.closest && c.closest('#' + ID)) continue;
            if (/insufficient funds/i.test(c.textContent || '')) continue;
            if (!/buy item/i.test(c.textContent || '')) continue;

            const btns = Array.from(c.querySelectorAll('button'));
            const btn = btns.find((b) => re.test((b.textContent || '').trim()));
            if (!btn) continue;

            hoverSiteElement(btn);
            clickSiteElement(btn);
            return btn;
        }
        return null;
    }

    function finishPurchaseBanner() {
        const text = purchaseBannerText();
        const bad = /fail|not been charged|declined|error|unable|cannot|can't/i.test(text);
        if (text) { showBanner(text, !bad); return; }
        showBanner('Purchase completed successfully!', true);
    }

    function purchaseFast(target) {
        if (!target) return;

        hoverSiteElement(target);
        clickSiteElement(target);

        const started = Date.now();
        let firstSeen = 0;
        let pressed = 0;
        let checkedAt = 0;
        let done = false;
        let obs = null;
        let timer = null;

        const stop = () => {
            done = true;
            try { if (obs) obs.disconnect(); } catch (e) { }
            if (timer) clearTimeout(timer);
            timer = null;
        };

        const finish = () => {
            if (done) return;
            stop();
            finishPurchaseBanner();
        };

        const press = () => {
            if (done) return;
            const now = Date.now();
            if (now - checkedAt < 8) return;
            checkedAt = now;

            const siteBuy = readSiteBuyModal();
            if (!siteBuy) {
                if (firstSeen || now - started > 3600) finish();
                return;
            }

            if (!firstSeen) firstSeen = now;
            if (now - firstSeen < 30) return;
            if (pressed >= 2) return;

            const btn = pressBuyModalButton(/buy now|confirm|purchase|yes/i);
            if (!btn || btn.disabled) return;
            pressed += 1;
            clickSiteElement(btn);
            if (pressed > 1) reactClickSiteElement(btn);
        };

        try {
            obs = new MutationObserver(press);
            obs.observe(document.body, { childList: true, subtree: true });
        } catch (e) { obs = null; }

        const tick = () => {
            if (done) return;
            if (Date.now() - started > 8000) { stop(); return; }

            const funds = readFundsModal();
            if (funds) { renderFundsModal(funds); stop(); return; }

            press();
            timer = setTimeout(tick, 20);
        };

        tick();
    }

    function attemptPurchase(done) {
        const started = Date.now();
        let tries = 0;

        const step = () => {
            if (run.stopped) { done(); return; }

            const funds = readFundsModal();
            if (funds) {
                renderFundsModal(funds);
                done();
                return;
            }

            const siteBuy = readSiteBuyModal();
            if (!siteBuy) {
                finishPurchaseBanner();
                done();
                return;
            }

            const age = Date.now() - started;

            if (tries === 0 || (tries === 1 && age > 900)) {
                const btn = pressBuyModalButton(/buy now/i);
                tries++;
                if (btn) {
                    if (tries === 2) reactClickSiteElement(btn);
                    clickSiteAncestors(btn.parentElement || btn);
                }
                setTimeout(step, 450);
                return;
            }

            if (age > 9000) { done(); return; }
            setTimeout(step, 300);
        };

        step();
    }

    async function openBuyModal(retryEl) {
        const modal = document.getElementById('dr-buy-modal');
        if (!modal) return;

        dbg('BUY modal scan: bg=' + document.querySelectorAll('[class*="modalBg"]').length
            + ' content=' + document.querySelectorAll('[class*="modalContent"]').length
            + ' buyBtns=' + document.querySelectorAll('button[class*="buyBtn"]').length);

        let info = null;
        let tries = 0;
        let reactTry = false;
        let ancestorTry = false;
        let reactDeepTry = false;
        const started = Date.now();

        while (!info && Date.now() - started < 6000 && !run.stopped) {
            info = readSiteBuyModal();
            tries++;

            if (!info) {
                const funds = readFundsModal();
                if (funds) {
                    dbg('BUY insufficient funds | need=' + funds.need);
                    renderFundsModal(funds);
                    return;
                }
            }

            if (!info && retryEl) {
                const age = Date.now() - started;

                if (!ancestorTry && age > 600) {
                    ancestorTry = clickSiteAncestors(retryEl.parentElement || retryEl);
                    dbg('BUY modal retry ancestors=' + ancestorTry);
                }

                if (!reactTry && age > 1400) {
                    reactTry = reactClickSiteElement(retryEl);
                    dbg('BUY modal retry react=' + reactTry);
                }

                if (!reactDeepTry && age > 2600) {
                    reactDeepTry = reactClickSiteElement(retryEl.parentElement || retryEl);
                    dbg('BUY modal retry react-parent=' + reactDeepTry);
                }
            }

            if (!info) await sleep(100);
        }
        dbg('BUY modal wait tries=' + tries + ' | info=' + (info ? JSON.stringify(info) : 'NONE'));
        if (!info) return;

        setText(document.getElementById('dr-buy-name'), info.name || '');
        setText(document.getElementById('dr-buy-creator'), info.creator || '');
        setText(document.getElementById('dr-buy-price'), info.price || '');
        setText(document.getElementById('dr-buy-balance'), info.balance || '');

        const imgEl = document.getElementById('dr-buy-img');
        if (imgEl) {
            if (info.img) { imgEl.src = info.img; setHidden(imgEl.parentElement, false); }
            else setHidden(imgEl.parentElement, true);
        }

        setHidden(modal, false);
    }

    function closeBuyModal(alsoCancelSite) {
        const modal = document.getElementById('dr-buy-modal');
        if (modal) setHidden(modal, true);
        if (alsoCancelSite) {
            const btn = pressBuyModalButton(/cancel|close/i);
            if (btn) clickSiteElement(btn);
            else clickSiteBuyModalButton(/cancel|close/i);
        }
    }

    function readFundsModal() {
        const contents = document.querySelectorAll('[class*="modalContent"]');
        for (let i = 0; i < contents.length; i++) {
            const c = contents[i];
            if (c.closest && c.closest('#' + ID)) continue;
            if (!/insufficient funds/i.test(c.textContent || '')) continue;

            const titleEl = c.querySelector('[class*="modalHeaderText"]');
            const msgEl = c.querySelector('[class*="spanText"]');
            const priceEl = c.querySelector('[class*="priceLabel"]');
            const img = c.querySelector('img');
            const btns = Array.from(c.querySelectorAll('button'));

            return {
                title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Insufficient Funds',
                need: priceEl ? (priceEl.textContent || '').replace(/[^\d,.]/g, '').trim() : '',
                message: msgEl ? (msgEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                img: img ? img.src : '',
                buyLabel: ((btns.find((b) => /buy/i.test(b.textContent || '')) || {}).textContent || 'Buy Robux').trim(),
                cancelLabel: ((btns.find((b) => /cancel|close/i.test(b.textContent || '')) || {}).textContent || 'Cancel').trim(),
            };
        }
        return null;
    }

    function closeFundsModal(cancelOnSite) {
        const modal = document.getElementById('dr-funds-modal');
        if (modal) setHidden(modal, true);

        if (cancelOnSite) {
            const contents = document.querySelectorAll('[class*="modalContent"]');
            for (let i = 0; i < contents.length; i++) {
                const c = contents[i];
                if (c.closest && c.closest('#' + ID)) continue;
                if (!/insufficient funds/i.test(c.textContent || '')) continue;
                const cancel = Array.from(c.querySelectorAll('button'))
                    .find((b) => /cancel|close/i.test((b.textContent || '').trim()));
                if (cancel) { try { cancel.click(); } catch (e) { } }
            }
        }
    }

    function renderFundsModal(info) {
        const modal = document.getElementById('dr-funds-modal');
        if (!modal) return;

        setText(document.getElementById('dr-funds-title'), info.title || 'Insufficient Funds');
        setText(document.getElementById('dr-funds-amount'), info.need || '');

        const msgEl = document.getElementById('dr-funds-msg');
        if (msgEl) {
            let msg = info.message || '';
            msg = msg.replace(/insufficient funds/gi, '');
            msg = msg.replace(/you need/gi, '');
            if (info.need) msg = msg.split(info.need).join(' ');
            msg = msg.replace(/^\s*more\s*/i, '');
            msg = msg.replace(/\s{2,}/g, ' ').trim();
            msgEl.textContent = msg || 'to purchase this item.';
        }

        const imgEl = document.getElementById('dr-funds-img');
        if (imgEl) {
            if (info.img) {
                imgEl.src = withBase(info.img);
                setHidden(imgEl, false);
            } else {
                setHidden(imgEl, true);
            }
        }

        setText(document.getElementById('dr-funds-buy'), info.buyLabel || 'Buy Robux');
        setText(document.getElementById('dr-funds-cancel'), info.cancelLabel || 'Cancel');

        setHidden(modal, false);
    }

    function watchForFundsModal(ms) {
        const started = Date.now();
        const step = () => {
            if (run.stopped) return;
            const info = readFundsModal();
            if (info) {
                renderFundsModal(info);
                return;
            }
            const modal = document.getElementById('dr-funds-modal');
            const visible = modal && !modal.hidden;
            if (visible) return;
            if (Date.now() - started > (ms || 4000)) return;
            setTimeout(step, 200);
        };
        setTimeout(step, 250);
    }

    function siteSuccessBannerText() {
        const el = document.querySelector('.banner.success, [class*="banner"][class*="success"]');
        const txt = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
        return /purchase|bought|owned/i.test(txt) ? txt : '';
    }

    function purchaseBannerText() {
        const own = (el) => !!(el.closest && el.closest('#' + ID));
        const nodes = Array.from(document.querySelectorAll('.banner, [class*="banner"], [class*="toast"]'));
        for (let i = 0; i < nodes.length; i += 1) {
            if (own(nodes[i])) continue;
            const t = (nodes[i].textContent || '').replace(/\s+/g, ' ').trim();
            if (t && t.length <= 140 && /purchase|bought|owned|fail|charged|declined|error/i.test(t)) return t;
        }
        return '';
    }

    function showBanner(text, ok) {
        const old = document.getElementById('dr-success-banner');
        if (old) old.remove();

        const el = document.createElement('div');
        el.id = 'dr-success-banner';
        el.className = 'dr-banner' + (ok ? '' : ' dr-banner-bad');
        el.innerHTML = '<span class="dr-banner-icon">' + (ok ? '&#10003;' : '&#33;') + '</span>' +
            '<span class="dr-banner-text">' + esc(text) + '</span>';
        document.body.appendChild(el);

        setTimeout(() => {
            el.classList.add('dr-banner-out');
            setTimeout(() => el.remove(), 500);
        }, 3200);
    }

    function showSuccessBanner(text) {
        showBanner(text || 'Purchase completed successfully!', true);
    }

    function showBuyToast(title, sub) {
        showSuccessBanner((title ? title + ' - ' : '') + (sub || 'Purchase completed successfully!'));
    }

    function watchBuyOutcome(done) {
        const started = Date.now();
        const step = () => {
            if (run.stopped) { done(); return; }

            const funds = readFundsModal();
            if (funds) {
                renderFundsModal(funds);
                done();
                return;
            }

            const siteBuy = readSiteBuyModal();
            if (!siteBuy && Date.now() - started > 700) {
                showSuccessBanner(siteSuccessBannerText() || 'Purchase completed successfully!');
                done();
                return;
            }

            if (Date.now() - started > 6000) { done(); return; }
            setTimeout(step, 220);
        };
        setTimeout(step, 250);
    }

    function adoptSiteChart() {
        const host = document.getElementById('dr-it-chart');
        if (!host) return false;

        const root = document.getElementById('__next') || document.body;
        let node = root.querySelector('[data-highcharts-chart]');
        if (!node || !node.querySelector('svg')) node = document.querySelector('[data-highcharts-chart]');
        if (!node || !node.querySelector('svg')) return false;

        const olds = Array.from(host.querySelectorAll('[data-highcharts-chart]'));
        for (let i = 0; i < olds.length; i++) {
            if (olds[i] === node) continue;
            try { olds[i].remove(); } catch (e) { }
        }

        if (node.parentElement !== host) {
            if (typeof adoptInto === 'function') return adoptInto(host, node);
            try { host.appendChild(node); } catch (e) { return false; }
        }
        return true;
    }

    function renderItemPage() {
        const it = state.data.item || {};
        const d = document;
        setText(d.getElementById('dr-it-name'), it.name || 'Item');
        const priceBoxEl = d.querySelector('.dr-it-main .dr-it-price');
        const priceLabelEl = d.querySelector('.dr-it-main .dr-it-price-label');
        const priceIconEl = d.querySelector('.dr-it-main .dr-it-price .icon-robux-16x16');
        const priceTextEl = d.getElementById('dr-it-price');
        const offNow = !!it.offsale && !it.ownedItem;
        if (priceBoxEl) priceBoxEl.classList.toggle('dr-it-price-off', offNow);

        if (it.ownedItem) {
            if (priceLabelEl) setText(priceLabelEl, 'You own this item');
            setText(priceTextEl, 'Available in your inventory');
            if (priceIconEl) setHidden(priceIconEl, true);
        } else if (offNow) {
            if (priceLabelEl) setText(priceLabelEl, 'Status');
            setText(priceTextEl, 'Not for sale');
            if (priceIconEl) setHidden(priceIconEl, true);
        } else {
            if (priceLabelEl) setText(priceLabelEl, 'Best Price');
            setText(priceTextEl, it.price || '-');
            if (priceIconEl) setHidden(priceIconEl, false);
        }

        const buyBtnEl = d.getElementById('dr-it-buy');
        if (buyBtnEl) {
            buyBtnEl.disabled = offNow;
            buyBtnEl.classList.toggle('dr-buy-off', offNow);
            setText(buyBtnEl, it.ownedItem ? (it.mainAction || 'Edit Avatar') : (offNow ? 'Offsale' : 'Buy'));
        }

        setText(d.getElementById('dr-it-desc'), it.description || '');
        setText(d.getElementById('dr-it-fav'), it.favorites ? 'Favorites: ' + it.favorites : '');

        const imgEl = d.getElementById('dr-it-img');
        if (imgEl) {
            if (it.img) {
                if (imgEl.getAttribute('src') !== it.img) imgEl.src = it.img;
                imgEl.hidden = false;
            } else {
                imgEl.hidden = true;
            }
        }

        const limEl = d.getElementById('dr-it-limited');
        const overlay = limitedOverlay(it.limitedType);
        if (limEl) {
            if (overlay) {
                limEl.src = withBase(overlay.src);
                limEl.setAttribute('alt', overlay.alt);
                setHidden(limEl, false);
            } else {
                setHidden(limEl, true);
            }
        }

        setHidden(d.getElementById('dr-it-new'), !it.isNew);
        setHidden(d.getElementById('dr-it-fav'), !it.favorites);

        const creatorEl = d.getElementById('dr-it-creator');
        if (creatorEl) {
            creatorEl.innerHTML = it.creator
                ? 'By <a href="' + esc(withBase(it.creator.href)) + '">' + esc(it.creator.name) + '</a>' +
                  (it.creator.verified ? '<img class="dr-verified-mini" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '')
                : '';
            setHidden(creatorEl, !it.creator);
        }

        const ownedEl = d.getElementById('dr-it-owned');
        if (ownedEl) {
            ownedEl.textContent = it.owned ? 'Item Owned (' + (it.owned.match(/\((\d+)\)/) || [])[1] + ')' : '';
            setHidden(ownedEl, !it.owned);
        }

        setHidden(d.getElementById('dr-it-buy'), !it.hasMainBuy);

        const attrsEl = d.getElementById('dr-it-attrs');
        if (attrsEl) {
            const extra = [];
            const vid = catalogId(location.pathname);
            if (typeof valChip === 'function') {
                const chip = valChip(vid, 'dr-it-valchip');
                if (chip) extra.push(chip);
            }
            attrsEl.innerHTML = extra.join('') + (it.attrs || []).map((a) => '' +
                '<div class="dr-it-attr"><span class="dr-it-attr-label">' + esc(a.label) + '</span> ' +
                '<span class="dr-it-attr-value">' + esc(a.value) + '</span></div>'
            ).join('');
        }

        const chartWrap = d.getElementById('dr-it-chart-wrap');
        const chartEl = d.getElementById('dr-it-chart');
        const statsEl = d.getElementById('dr-it-chartstats');
        if (chartWrap && chartEl && statsEl) {
            const hasChart = !!it.hasChart && adoptSiteChart();
            setHidden(chartWrap, !hasChart);
            if (hasChart) {
                statsEl.innerHTML = (it.chartStats || []).map((s) => '' +
                    '<div class="dr-it-chartstat"><span class="dr-it-chartstat-label">' + esc(s.label) + '</span> ' +
                    '<span class="dr-it-chartstat-value">' + esc(s.value) + '</span></div>'
                ).join('');
            }

            const legendEl = d.getElementById('dr-it-legend');
            if (legendEl) {
                const legend = it.chartLegend || [];
                const html = legend.map((label, i) => '' +
                    '<span class="dr-it-legend-item"><i class="dr-it-legend-dash' + (i ? ' dr-it-legend-dash-vol' : '') + '"></i>' +
                    esc(label) + '</span>'
                ).join('');
                if (legendEl.getAttribute('data-hash') !== html) {
                    legendEl.innerHTML = html;
                    legendEl.setAttribute('data-hash', html);
                }
                setHidden(legendEl, !legend.length);
            }

            const rangeLabel = d.getElementById('dr-it-range-label');
            if (rangeLabel) setText(rangeLabel, it.chartRange || 'All Time');
            const rangeBtn = d.getElementById('dr-it-range-btn');
            if (rangeBtn) {
                const ranges = (it.chartRanges || []);
                setHidden(rangeBtn, !ranges.length);
                const menu = d.getElementById('dr-it-range-menu');
                if (menu) {
                    const html = ranges.map((label) => '' +
                        '<button type="button" class="dr-it-range-opt' +
                            (label === it.chartRange ? ' dr-it-range-on' : '') + '"' +
                            ' data-chart-range="' + esc(label) + '">' + esc(label) + '</button>'
                    ).join('');
                    if (menu.getAttribute('data-hash') !== html) {
                        menu.innerHTML = html;
                        menu.setAttribute('data-hash', html);
                    }
                }
            }
        }

        const resellers = it.resellers || [];
        const owners = it.owners || [];
        let tab = state.itemTab === 'owners' ? 'owners' : 'resellers';
        if (!resellers.length && owners.length) tab = 'owners';
        else if (!owners.length && resellers.length) tab = 'resellers';
        state.itemTab = tab;
        const listsCard = d.getElementById('dr-it-lists');
        if (listsCard) setHidden(listsCard, !(resellers.length || owners.length));

        const allRows = tab === 'owners' ? owners : resellers;
        const PER_PAGE = 5;
        const pages = Math.max(1, Math.ceil(allRows.length / PER_PAGE));
        let page = Math.max(0, Math.min(state.itemRowPage || 0, pages - 1));
        state.itemRowPage = page;
        const rows = allRows.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

        setText(d.getElementById('dr-it-rcount'), '(' + resellers.length + ')');
        setText(d.getElementById('dr-it-ocount'), '(' + owners.length + ')');
        const resTab = d.querySelector('[data-itab="resellers"]');
        const ownTab = d.querySelector('[data-itab="owners"]');
        if (resTab) setHidden(resTab, !resellers.length);
        if (ownTab) setHidden(ownTab, !owners.length);
        Array.from(d.querySelectorAll('[data-itab]')).forEach((btn) => {
            btn.classList.toggle('dr-it-tab-on', btn.getAttribute('data-itab') === tab);
        });

        const rowsEl = d.getElementById('dr-it-rows');
        if (rowsEl) {
            const html = rows.length
                ? rows.map((r, i) => itemRowMarkup(r, tab, page * PER_PAGE + i)).join('')
                : '<p class="dr-empty-note">Nobody here yet.</p>';
            if (rowsEl.getAttribute('data-hash') !== html) {
                rowsEl.innerHTML = html;
                rowsEl.setAttribute('data-hash', html);
            }
        }

        const siteMore = tab === 'owners' ? it.ownerMore : it.resellerMore;
        const prevBtn = d.getElementById('dr-it-prev');
        const nextBtn = d.getElementById('dr-it-next');
        const pagerEl = d.getElementById('dr-it-pager');
        if (pagerEl) setHidden(pagerEl, !allRows.length || (pages <= 1 && !siteMore));
        if (prevBtn) prevBtn.disabled = page <= 0;
        if (nextBtn) nextBtn.disabled = page >= pages - 1 && !siteMore;
        setText(d.getElementById('dr-it-pginfo'), (page + 1) + ' / ' + pages);

        const recsEl = d.getElementById('dr-it-recs');
        if (recsEl) {
            const html = (it.recommendations || []).map((r) => {
                const price = r.free
                    ? '<p class="dr-rec-price dr-rec-free">Free</p>'
                    : (r.price
                        ? '<p class="dr-rec-price"><span class="icon-robux-16x16"></span>' + esc(r.price) + '</p>'
                        : '');
                return '<a class="dr-rec" href="' + esc(withBase(r.href)) + '" title="' + esc(r.name) + '">' +
                    '<div class="dr-rec-img"><img src="' + esc(r.img) + '" alt="' + esc(r.name) + '" loading="lazy"></div>' +
                    '<p class="dr-rec-name">' + esc(r.name) + '</p>' +
                    (r.creator ? '<p class="dr-rec-creator">By ' + esc(r.creator) + '</p>' : '') +
                    price +
                '</a>';
            }).join('');
            if (recsEl.getAttribute('data-hash') !== html) {
                recsEl.innerHTML = html;
                recsEl.setAttribute('data-hash', html);
            }
        }
        setHidden(d.getElementById('dr-it-recs-wrap'), !(it.recommendations || []).length);
    }

    const OWNER_IDS = ['13068'];
    const OWNER_NAMES = ['7k_toxicplayer', '24k_draco'];

    function ownerIds() {
        let extra = [];
        try {
            extra = String(localStorage.getItem('draco.owner.ids') || '')
                .split(',')
                .map((v) => v.trim())
                .filter(Boolean);
        } catch (e) { extra = []; }
        return OWNER_IDS.concat(extra);
    }

    function isOwner() {
        const id = String(state.data.id || '');
        const name = String(state.data.name || '').toLowerCase();
        if (id && ownerIds().indexOf(id) !== -1) return true;
        return OWNER_NAMES.indexOf(name) !== -1;
    }


    function clickSiteGameTab(label) {
        const tabs = document.querySelectorAll('[class*="vTabLabel"]');
        for (let i = 0; i < tabs.length; i++) {
            const t = (tabs[i].textContent || '').replace(/\s+/g, ' ').trim();
            if (t !== label) continue;
            try { tabs[i].click(); return true; } catch (e) { return false; }
        }
        return false;
    }

    function scrapeGameDetail() {
        const titleEl = document.querySelector('[class*="gameName"]');
        const title = titleEl ? (titleEl.textContent || '').trim() : '';

        let img = '';
        const active = document.querySelector('[class*="activeCarouselItem"] img') ||
            document.querySelector('[class*="carouselItem"] img') ||
            document.querySelector('[class*="thumbContainer"] img');
        if (active) img = imageUrl(active);

        const shots = [];
        const seenShot = {};
        let activeShot = 0;
        document.querySelectorAll('[class*="carouselItem"] img, [class*="thumbContainer"] img').forEach((el) => {
            if (el.closest && el.closest('#' + ID)) return;
            const src = imageUrl(el);
            if (!src || seenShot[src]) return;
            seenShot[src] = true;
            const item = el.closest('[class*="carouselItem"]') || el;
            if (/activeCarouselItem/.test((item.className || ''))) activeShot = shots.length;
            shots.push(src);
        });
        if (!img && shots.length) img = shots[0];

        const creatorWrap = document.querySelector('[class*="gameCreator"]');
        const creatorLink = (creatorWrap && creatorWrap.querySelector('a')) ||
            document.querySelector('[class*="gameCreator"] a');
        const creator = creatorLink ? {
            name: (creatorLink.textContent || '').trim() ||
                (creatorLink.getAttribute('title') || '').trim(),
            href: creatorLink.getAttribute('href') || '',
            verified: verifiedNear(creatorLink),
        } : null;

        const playBtn = document.querySelector('button[class*="playBtn"]');
        const favorite = document.querySelector('[class*="favoriteLabel"]');
        const follow = document.querySelector('[class*="followLabel"]');

        let votePct = '';
        const pctEl = document.querySelector('[class*="votingContainer"] [class*="votePercentage"]');
        if (pctEl) votePct = (pctEl.getAttribute('style') || '').match(/width:\s*([\d.]+%)/);
        votePct = votePct ? votePct[1] : '';

        const upEl = document.querySelector('[class*="votingContainer"] [class*="countLeft"]');
        const downEl = document.querySelector('[class*="votingContainer"] [class*="countRight"]');

        const tabs = [];
        const seenTab = {};
        document.querySelectorAll('[class*="vTabLabel"]').forEach((el) => {
            const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!label || seenTab[label]) return;
            seenTab[label] = true;
            tabs.push({
                label,
                selected: !/vTabUnselected/.test(el.className || ''),
            });
        });

        let description = '';
        const descEl = document.querySelector('pre[class*="descriptionText"]');
        if (descEl) description = descEl.textContent.trim();

        const stats = [];
        document.querySelectorAll('[class*="gameStatLabel"]').forEach((labelEl) => {
            const row = labelEl.parentElement;
            const valueEl = row ? row.querySelector('[class*="gameStatStat"]') : null;
            if (!valueEl) return;
            let value = (valueEl.textContent || '').trim();
            if (!value && valueEl.querySelector('span[class*="icon"]')) value = 'None';
            stats.push({
                label: (labelEl.textContent || '').trim(),
                value,
                title: valueEl.getAttribute('title') || '',
            });
        });

        const abuseEl = document.querySelector('a[class*="abuseLink"], [class*="reportAbuse"] a');
        const reportHref = abuseEl ? (abuseEl.getAttribute('href') || '') : '';
        const reportLabel = abuseEl ? (abuseEl.textContent || '').replace(/\s+/g, ' ').trim() : '';

        const vipEl = document.querySelector('[class*="vipServerDiv"]');
        const vipText = vipEl ? vipEl.textContent.replace(/\s+/g, ' ').trim() : '';

        const recommendations = [];
        const seenRec = {};
        document.querySelectorAll('[class*="gameCardContainer"]').forEach((card) => {
            const link = card.querySelector('a[href*="/games/"]');
            const imgEl = card.querySelector('img');
            const nameEl = card.querySelector('[class*="gameCardTitle"]');
            const playingEl = card.querySelector('[class*="playerCount"]');
            const pct = card.querySelector('[class*="votePercentage"]');
            const creatorEl = card.querySelector('[class*="gameCreator"] a');

            const href = link ? link.getAttribute('href') : '';
            if (!href || seenRec[href]) return;
            seenRec[href] = true;

            recommendations.push({
                href,
                img: imageUrl(imgEl),
                name: nameEl ? nameEl.textContent.trim() : (imgEl ? imgEl.alt : ''),
                playing: playingEl ? playingEl.textContent.trim() : '',
                votePct: pct ? ((pct.getAttribute('style') || '').match(/width:\s*([\d.]+%)/) || [])[1] || '' : '',
                creator: creatorEl ? creatorEl.textContent.trim() : '',
            });
        });

        const passes = [];
        document.querySelectorAll('[class*="gPassContainer"]').forEach((card) => {
            const link = card.querySelector('a[href*="/catalog/"]');
            const imgEl = card.querySelector('img');
            const nameEl = card.querySelector('[class*="gPassName"]');
            const priceEl = card.querySelector('[class*="gPassPriceContainer"] [class*="text"]');

            const href = link ? link.getAttribute('href') : '';
            if (!href) return;
            passes.push({
                href,
                name: nameEl ? nameEl.textContent.trim() : (imgEl ? imgEl.alt : ''),
                img: imageUrl(imgEl),
                price: priceEl ? priceEl.textContent.trim() : '',
            });
        });

        const serverSections = [];
        const servers = [];
        const seenServer = {};

        const rowEls = Array.from(document.querySelectorAll('[class*="serverContainer"]'))
            .filter((el) => !(el.closest && el.closest('#' + ID)));
        const rowDomIndex = new Map();
        rowEls.forEach((el, i) => rowDomIndex.set(el, i));

        const readServerRow = (row) => {
            const statusEl = row.querySelector('[class*="gameStatus"]');
            const players = [];
            row.querySelectorAll('[class*="playersContainer"] a[href*="/users/"]').forEach((a) => {
                const imgEl = a.querySelector('img');
                players.push({
                    href: a.getAttribute('href') || '',
                    name: imgEl ? (imgEl.alt || '') : (a.getAttribute('title') || ''),
                    img: imageUrl(imgEl),
                });
            });
            const joinEl = row.querySelector('button[class*="joinButton"]');
            return {
                dom: rowDomIndex.has(row) ? rowDomIndex.get(row) : 0,
                status: statusEl ? (statusEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                players,
                hasJoin: !!joinEl,
            };
        };

        const serverKey = (data) =>
            data.status + '|' + data.players.map((p) => p.name + '|' + p.href).join(',');

        const newSection = (title, refresh) => {
            const sec = {
                title: String(title || 'Servers').replace(/\s+/g, ' ').trim() || 'Servers',
                refresh: refresh || '',
                empty: '',
                rows: [],
            };
            serverSections.push(sec);
            return sec;
        };

        const sectionBoxes = Array.from(document.querySelectorAll('[class*="subSectionContainer"]'))
            .filter((box) => !(box.closest && box.closest('#' + ID)))
            .filter((box) => !!box.querySelector('[class*="serverContainer"]') ||
                /server/i.test(box.textContent || ''));

        if (sectionBoxes.length) {
            sectionBoxes.forEach((box) => {
                let current = null;
                Array.from(box.querySelectorAll('*')).forEach((node) => {
                    const cls = String(node.className || '');

                    if (/containerHeader/i.test(cls)) {
                        const head = node.querySelector('h3');
                        const refreshEl = node.querySelector('[class*="refreshButton"]');
                        current = newSection(
                            head ? head.textContent : 'Servers',
                            refreshEl ? refreshEl.textContent : ''
                        );
                        return;
                    }

                    if (/section-content-off/i.test(cls)) {
                        if (!current) current = newSection('Servers', '');
                        const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
                        if (text && !current.empty) current.empty = text;
                        return;
                    }

                    if (/serverContainer/i.test(cls)) {
                        const parentCls = node.parentElement ? String(node.parentElement.className || '') : '';
                        if (/serverContainer/i.test(parentCls)) return;
                        if (!current) current = newSection('Servers', '');
                        const data = readServerRow(node);
                        const key = serverKey(data);
                        if (seenServer[key]) return;
                        seenServer[key] = true;
                        current.rows.push(data);
                        servers.push({
                            heading: current.title,
                            status: data.status,
                            players: data.players,
                            hasJoin: data.hasJoin,
                            dom: data.dom,
                        });
                    }
                });
            });
        } else {
            const prevHeading = (row) => {
                let node = row;
                for (let up = 0; node && up < 4; up += 1, node = node.parentElement) {
                    let sib = node.previousElementSibling;
                    while (sib) {
                        const h = sib.querySelector ? sib.querySelector('h3') : null;
                        if (h && (h.textContent || '').trim()) return h.textContent.trim();
                        sib = sib.previousElementSibling;
                    }
                }
                return 'Server';
            };

            rowEls.forEach((row) => {
                const data = readServerRow(row);
                const key = serverKey(data);
                if (seenServer[key]) return;
                seenServer[key] = true;
                servers.push({
                    heading: prevHeading(row),
                    status: data.status,
                    players: data.players,
                    hasJoin: data.hasJoin,
                    dom: data.dom,
                });
            });
        }

        return {
            title,
            img,
            shots,
            activeShot,
            creator,
            hasPlay: !!playBtn,
            playLabel: playBtn ? (playBtn.getAttribute('title') || 'Play') : 'Play',
            favoriteLabel: favorite ? favorite.textContent.trim() : '',
            followLabel: follow ? follow.textContent.trim() : '',
            votePct,
            up: upEl ? upEl.textContent.trim() : '',
            down: downEl ? downEl.textContent.trim() : '',
            tabs,
            description,
            stats,
            reportHref,
            reportLabel,
            vipText,
            recommendations,
            passes,
            servers,
            serverSections,
        };
    }

    function renderGameDetail() {
        const g = state.data.game || {};
        const d = document;

        setText(d.getElementById('dr-gd-title'), g.title || 'Game');
        setText(d.getElementById('dr-gd-desc'), g.description || '');
        setText(d.getElementById('dr-gd-vip'), g.vipText || '');

        const imgEl = d.getElementById('dr-gd-img');
        if (imgEl) {
            if (g.img) imgEl.src = g.img;
            setHidden(imgEl.parentElement, !g.img);
        }

        const thumbsEl = d.getElementById('dr-gd-thumbs');
        if (thumbsEl) {
            const shots = g.shots || [];
            const html = shots.length > 1
                ? shots.map((src, i) => '' +
                    '<button type="button" class="dr-gd-thumb-btn' + (i === (g.activeShot || 0) ? ' dr-gd-thumb-on' : '') + '"' +
                        ' data-gdshot="' + i + '" title="Screenshot ' + (i + 1) + '">' +
                        '<img src="' + esc(src) + '" alt="" loading="lazy">' +
                    '</button>'
                ).join('')
                : '';
            if (thumbsEl.getAttribute('data-hash') !== html) {
                thumbsEl.innerHTML = html;
                thumbsEl.setAttribute('data-hash', html);
            }
            setHidden(thumbsEl, !html);
        }

        const reportWrap = d.getElementById('dr-gd-report');
        const reportLink = d.getElementById('dr-gd-report-link');
        if (reportWrap && reportLink) {
            if (g.reportHref) {
                reportLink.setAttribute('href', withBase(g.reportHref));
                if (g.reportLabel) reportLink.textContent = g.reportLabel;
                setHidden(reportWrap, false);
            } else {
                setHidden(reportWrap, true);
            }
        }

        const creatorEl = d.getElementById('dr-gd-creator');
        if (creatorEl) {
            creatorEl.innerHTML = g.creator
                ? 'By <a href="' + esc(withBase(g.creator.href)) + '">' + esc(g.creator.name) + '</a>' +
                  (g.creator.verified ? '<img class="dr-verified-mini" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '')
                : '';
            setHidden(creatorEl, !g.creator);
        }

        setText(d.getElementById('dr-gd-play'), g.playLabel || 'Play');
        setHidden(d.getElementById('dr-gd-play'), !g.hasPlay);

        const favBtn = d.getElementById('dr-gd-fav');
        if (favBtn) {
            const label = favBtn.querySelector('span');
            if (label) label.textContent = g.favoriteLabel || 'Favorite';
            setHidden(favBtn, !g.favoriteLabel);
        }

        const followBtn = d.getElementById('dr-gd-follow');
        if (followBtn) {
            const label = followBtn.querySelector('span');
            if (label) label.textContent = g.followLabel || 'Follow';
            setHidden(followBtn, !g.followLabel);
        }

        const fill = d.getElementById('dr-gd-votefill');
        if (fill) {
            fill.style.width = g.votePct || '0%';
            setHidden(fill.parentElement.parentElement, !g.votePct && !g.up && !g.down);
        }
        setText(d.getElementById('dr-gd-votecounts'),
            (g.up || g.down) ? (g.up || '0') + ' up - ' + (g.down || '0') + ' down' : '');

        const tabsEl = d.getElementById('dr-gd-tabs');
        if (tabsEl) {
            const html = (g.tabs || []).map((t) => '' +
                '<button type="button" class="dr-gd-tab' + (t.selected ? ' dr-gd-tab-on' : '') + '" data-gdtab="' + esc(t.label) + '">' +
                    esc(t.label) +
                '</button>'
            ).join('');
            if (tabsEl.getAttribute('data-hash') !== html) {
                tabsEl.innerHTML = html;
                tabsEl.setAttribute('data-hash', html);
            }
        }

        const statsEl = d.getElementById('dr-gd-stats');
        if (statsEl) {
            const html = (g.stats || []).map((s) => '' +
                '<div class="dr-gd-stat"><span class="dr-gd-stat-label">' + esc(s.label) + '</span> ' +
                '<span class="dr-gd-stat-value"' + (s.title ? ' title="' + esc(s.title) + '"' : '') + '>' +
                    esc(s.value) + '</span></div>'
            ).join('');
            if (statsEl.getAttribute('data-hash') !== html) {
                statsEl.innerHTML = html;
                statsEl.setAttribute('data-hash', html);
            }
        }

        const active = ((g.tabs || []).find((t) => t.selected) || {}).label || 'About';
        const isStore = /store/i.test(active);
        const isServers = /server/i.test(active);
        setHidden(d.getElementById('dr-gd-about'), isStore || isServers);
        setHidden(d.getElementById('dr-gd-store'), !isStore);
        setHidden(d.getElementById('dr-gd-servers'), !isServers);

        const passesEl = d.getElementById('dr-gd-passes');
        if (passesEl) {
            const html = (g.passes || []).map((p) => '' +
                '<div class="dr-gd-pass">' +
                    '<a class="dr-gd-pass-img" href="' + esc(withBase(p.href)) + '" title="' + esc(p.name) + '">' +
                        '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
                    '</a>' +
                    '<p class="dr-gd-pass-name">' + esc(p.name) + '</p>' +
                    '<p class="dr-gd-pass-price"><span class="icon-robux-16x16"></span>' + esc(p.price) + '</p>' +
                    '<a class="dr-gd-pass-buy" href="' + esc(withBase(p.href)) + '">Buy</a>' +
                '</div>'
            ).join('');
            if (passesEl.getAttribute('data-hash') !== html) {
                passesEl.innerHTML = html;
                passesEl.setAttribute('data-hash', html);
            }
        }

        const serversEl = d.getElementById('dr-gd-serverlist');
        if (serversEl) {
            const sections = ((g.serverSections && g.serverSections.length)
                ? g.serverSections
                : (g.servers || []).map((s) => ({
                    title: s.heading || 'Servers',
                    refresh: '',
                    empty: '',
                    rows: [s],
                })))
                .filter((sec) => ((sec.rows || []).length > 0) || !!sec.empty);

            const html = sections.length ? sections.map((sec) => '' +
                '<section class="dr-gd-servsec">' +
                    '<div class="dr-gd-servhead">' +
                        '<h3 class="dr-gd-servtitle">' + esc(sec.title || 'Servers') + '</h3>' +
                        (sec.refresh
                            ? '<button type="button" class="dr-gd-servrefresh" data-servrefresh="' +
                                esc(sec.title || '') + '">' + esc(sec.refresh) + '</button>'
                            : '') +
                    '</div>' +
                    (sec.empty ? '<p class="dr-gd-servempty">' + esc(sec.empty) + '</p>' : '') +
                    (sec.rows || []).map((s) => '' +
                        '<div class="dr-gd-server">' +
                            '<div class="dr-gd-server-info">' +
                                (s.status ? '<p class="dr-gd-server-status">' + esc(s.status) + '</p>' : '') +
                                '<div class="dr-gd-server-players">' +
                                    (s.players || []).map((p) => '<a href="' + esc(withBase(p.href)) + '" title="' + esc(p.name) + '">' +
                                        (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' : '') +
                                    '</a>').join('') +
                                '</div>' +
                            '</div>' +
                            (s.hasJoin
                                ? '<button type="button" class="dr-buy dr-buy-small" data-join="' +
                                    (typeof s.dom === 'number' ? s.dom : 0) + '">Join</button>'
                                : '') +
                        '</div>'
                    ).join('') +
                '</section>'
            ).join('') : '<p class="dr-gd-servempty">No servers found.</p>';

            if (serversEl.getAttribute('data-hash') !== html) {
                serversEl.innerHTML = html;
                serversEl.setAttribute('data-hash', html);
            }
        }

        const recsEl = d.getElementById('dr-gd-recs');
        if (recsEl) {
            const html = (g.recommendations || []).map((r) => '' +
                '<a class="dr-rec" href="' + esc(withBase(r.href)) + '" title="' + esc(r.name) + '">' +
                    '<div class="dr-rec-img"><img src="' + esc(r.img) + '" alt="' + esc(r.name) + '" loading="lazy"></div>' +
                    '<p class="dr-rec-name">' + esc(r.name) + '</p>' +
                    (r.playing ? '<p class="dr-rec-creator">' + esc(r.playing) + '</p>' : '') +
                    (r.creator ? '<p class="dr-rec-creator">By ' + esc(r.creator) + '</p>' : '') +
                '</a>'
            ).join('');
            if (recsEl.getAttribute('data-hash') !== html) {
                recsEl.innerHTML = html;
                recsEl.setAttribute('data-hash', html);
            }
        }
        setHidden(d.getElementById('dr-gd-recs-wrap'), !(g.recommendations || []).length);
    }


    function scrapeTradePage() {
        const rows = [];
        document.querySelectorAll('[class*="tradeRow"]').forEach((row) => {
            const imgEl = row.querySelector('img');
            const nameEl = row.querySelector('[class*="rowName"]');
            const statusEl = row.querySelector('[class*="rowStatus"]');
            const dateEl = row.querySelector('[class*="rowDate"]');
            const linkEl = row.querySelector('a[href*="/users/"]');
            const idMatch = linkEl ? String(linkEl.getAttribute('href') || '').match(/\/users\/(\d+)/) : null;
            rows.push({
                name: nameEl ? nameEl.textContent.trim() : '',
                id: idMatch ? idMatch[1] : '',
                status: statusEl ? statusEl.textContent.trim() : '',
                date: dateEl ? dateEl.textContent.trim() : '',
                img: imageUrl(imgEl),
                selected: /tradeRowSelected/.test(row.className || ''),
            });
        });

        const filterEl = document.querySelector('[class*="listHeader"] button span, [class*="listHeader"] button');
        const filter = filterEl ? filterEl.textContent.trim() : '';

        const titleEl = document.querySelector('[class*="detailTitle"]');
        const title = titleEl ? titleEl.textContent.trim() : '';
        const expiresEl = document.querySelector('[class*="expires"]');
        const expires = expiresEl ? expiresEl.textContent.trim() : '';

        const sections = [];
        document.querySelectorAll('[class*="section-"]').forEach((sec) => {
            const head = sec.querySelector('h2, [class*="sectionTitle"]');
            if (!head) return;

            const items = [];
            sec.querySelectorAll('[class*="itemCard"]').forEach((card) => {
                const link = card.getAttribute('href') || (card.querySelector('a[href]') || {}).href || '';
                const imgEl = card.querySelector('img');
                const nameEl = card.querySelector('[class*="itemName"]');
                const serialEl = card.querySelector('[class*="limitedBadge"]');
                const valueEl = card.querySelector('[class*="valueCurrencyLabel"]');

                items.push({
                    href: link,
                    img: imageUrl(imgEl),
                    name: nameEl ? nameEl.textContent.trim() : (imgEl ? imgEl.alt : ''),
                    serial: serialEl ? serialEl.textContent.trim() : '',
                    value: valueEl ? valueEl.textContent.trim() : '',
                });
            });

            const totalEl = sec.querySelector('[class*="totalCurrencyLabel"]');
            sections.push({
                title: head.textContent.trim(),
                items,
                total: totalEl ? totalEl.textContent.trim() : '',
            });
        });

        const actions = [];
        const seenAction = {};
        let scope = null;
        const scopeCandidates = document.querySelectorAll(
            '[class*="counterOffer"], [class*="tradeCounter"], [class*="tradePage"], ' +
            '[class*="tradeContainer"], [class*="tradeWindow"], main[class*="details"], .details'
        );
        for (let i = 0; i < scopeCandidates.length; i++) {
            const el = scopeCandidates[i];
            if (el.closest && el.closest('#' + ID)) continue;
            scope = el;
            break;
        }
        scope = scope || document;

        scope.querySelectorAll('[class*="actions"] button').forEach((btn) => {
            if (btn.closest && btn.closest('#' + ID)) return;
            const label = (btn.textContent || '').replace(/\s+/g, ' ').trim();
            const key = label.toLowerCase();
            if (!label || seenAction[key]) return;
            if (label.length > 24) return;
            seenAction[key] = true;
            actions.push({ label });
        });

        const rank = (label) => {
            const l = String(label).toLowerCase();
            if (/^accept|^agree/.test(l)) return 0;
            if (/^decline|^deny|^reject/.test(l)) return 1;
            if (/^counter|^send|^confirm|^submit/.test(l)) return 2;
            if (/^cancel/.test(l)) return 3;
            return 2;
        };
        actions.sort((a, b) => rank(a.label) - rank(b.label));

        return { rows, filter, title, expires, sections, actions: actions.slice(0, 5) };
    }

    function renderTradePage() {
        const t = state.data.trade || {};
        const d = document;

        const filterLabel = t.filter || 'Inbound';
        setText(d.getElementById('dr-tr-filter-label'), filterLabel);

        const filterMenu = d.getElementById('dr-tr-filter-menu');
        if (filterMenu) {
            const html = TRADE_FILTERS.map((label) =>
                '<button type="button" class="dr-tr-filter-opt' +
                    (normLabel(label) === normLabel(filterLabel) ? ' dr-tr-filter-on' : '') +
                    '" role="option" data-trfilter="' + esc(label) + '">' + esc(label) + '</button>'
            ).join('');
            if (filterMenu.getAttribute('data-hash') !== html) {
                filterMenu.innerHTML = html;
                filterMenu.setAttribute('data-hash', html);
            }
        }

        const titleEl = d.getElementById('dr-tr-title');
        if (titleEl) {
            const sel = (t.rows || []).find((r) => r && r.selected) || null;
            const partner = sel && sel.name ? sel : null;
            const own = String((state.data && state.data.name) || '');
            let html;
            if (partner && partner.name !== own) {
                const pid = String(partner.id || '') ||
                    (typeof valUserIdFor === 'function' ? valUserIdFor(partner.name) : '');
                if (!pid && typeof valLoadTrades === 'function') valLoadTrades();
                const label = 'Trade with <a class="dr-tr-title-link" href="' +
                    esc(withBase(pid ? '/users/' + pid + '/profile' : '/users')) + '">' +
                    esc(partner.name) + '</a>';
                html = label;
            } else {
                html = esc(t.title || 'Trades');
            }
            if (titleEl.getAttribute('data-hash') !== html) {
                titleEl.innerHTML = html;
                titleEl.setAttribute('data-hash', html);
            }
        }
        setText(d.getElementById('dr-tr-expires'), t.expires || '');
        setHidden(d.getElementById('dr-tr-expires'), !t.expires);

        const rowsEl = d.getElementById('dr-tr-rows');
        if (rowsEl) {
            const html = (t.rows || []).length
                ? (t.rows || []).map((r, i) => '' +
                    '<button type="button" class="dr-tr-row' + (r.selected ? ' dr-tr-row-on' : '') + '" data-trow="' + i + '">' +
                        (r.img
                            ? '<img class="dr-tr-avatar" src="' + esc(r.img) + '" alt="' + esc(r.name) + '" loading="lazy">'
                            : '<span class="dr-tr-avatar dr-tr-avatar-fb">' + esc(((r.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                        '<span class="dr-tr-rowinfo">' +
                            '<span class="dr-tr-name">' + esc(r.name) + '</span>' +
                            (r.status ? '<span class="dr-tr-status">' + esc(r.status) + '</span>' : '') +
                        '</span>' +
                        (r.date ? '<span class="dr-tr-date">' + esc(r.date) + '</span>' : '') +
                        ((typeof valTradeFor === 'function')
                            ? (function () {
                                const d = valTradeFor(r.name);
                                if (!d) return '';
                                const cls = d.get > d.give ? 'dr-tr-vals-win'
                                    : d.get < d.give ? 'dr-tr-vals-lose' : 'dr-tr-vals-even';
                                return '<span class="dr-tr-vals ' + cls + '" title="Value you give / receive">' +
                                    '<span class="dr-tr-vals-bar"></span>' +
                                    '<span class="dr-tr-vals-num">' + valFmt(d.give) + ' &rarr; ' + valFmt(d.get) + '</span>' +
                                '</span>';
                            })()
                            : '') +
                    '</button>'
                ).join('')
                : '<p class="dr-empty-note">No trades right now.</p>';

            if (rowsEl.getAttribute('data-hash') !== html) {
                rowsEl.innerHTML = html;
                rowsEl.setAttribute('data-hash', html);
            }
        }

        const detailEl = d.getElementById('dr-tr-detail');
        if (detailEl) {
            const sections = t.sections || [];
            const sums = [];

            const html = sections.length
                ? sections.map((s) => {
                    let rap = 0;
                    let value = 0;
                    const haveValues = typeof valOf === 'function' && !!VAL.map;

                    const itemsHtml = (s.items || []).map((item) => {
                        const id = haveValues
                            ? (catalogId(item.href) || (typeof valIdByName === 'function' ? valIdByName(item.name) : null))
                            : null;
                        const vd = id ? valOf(id) : null;
                        if (vd) {
                            rap += vd.rap || 0;
                            value += (vd.value != null ? vd.value : vd.rap) || 0;
                        }
                        return '' +
                            '<a class="dr-tr-item" href="' + esc(withBase(item.href || '/catalog')) + '" title="' + esc(item.name) + '">' +
                                '<span class="dr-tr-thumb">' +
                                    '<img src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
                                    (item.serial ? '<span class="dr-tr-serial">' + esc(item.serial) + '</span>' : '') +
                                '</span>' +
                                '<span class="dr-tr-item-name">' + esc(item.name) + '</span>' +
                                (item.value ? '<span class="dr-tr-item-value"><span class="icon-robux-16x16"></span>' + esc(item.value) + '</span>' : '') +
                                (vd ? valChip(id, 'dr-tr-item-val dr-val-blue dr-val-slim') : '') +
                            '</a>';
                    }).join('');

                    sums.push({ rap: rap, value: value });

                    return '' +
                        '<div class="dr-tr-section">' +
                            '<h3 class="dr-tr-sec-title">' + esc(s.title) + '</h3>' +
                            '<div class="dr-tr-grid">' + itemsHtml + '</div>' +
                            (s.total ? '<div class="dr-tr-total"><span>Total Value</span><span class="dr-tr-total-value"><span class="icon-robux-16x16"></span>' + esc(s.total) + '</span></div>' : '') +
                            ((rap || value)
                                ? '<div class="dr-tr-totals">' +
                                    '<span class="dr-val dr-val-blue">' + valMark('rap') +
                                        '<span class="dr-val-num">' + valFmt(rap) + '</span></span>' +
                                    '<span class="dr-val dr-val-blue">' + valMark('value') +
                                        '<span class="dr-val-num">' + valFmt(value) + '</span></span>' +
                                  '</div>'
                                : '') +
                        '</div>';
                }).join('')
                : '<p class="dr-empty-note">Select a trade to see its items.</p>';

            let diffHtml = '';
            if (sections.length >= 2 && (sums[0].value || sums[1].value)) {
                const diff = sums[1].value - sums[0].value;
                const pct = sums[0].value > 0 ? Math.round((diff / sums[0].value) * 100) : null;
                const cls = diff > 0 ? 'dr-ct-diff-win' : diff < 0 ? 'dr-ct-diff-lose' : 'dr-ct-diff-even';
                const label = diff > 0 ? 'You win' : diff < 0 ? 'You lose' : 'Even';
                diffHtml = '' +
                    '<div class="dr-ct-diff dr-tr-diff">' +
                        '<div class="dr-ct-diff-inner ' + cls + '">' +
                            '<span class="dr-ct-diff-tag">' + label + '</span>' +
                            '<span class="dr-ct-diff-num">' + (diff > 0 ? '+' : '') + valFmt(diff) + '</span>' +
                            (pct != null ? '<span class="dr-ct-diff-pct">(' + (pct > 0 ? '+' : '') + pct + '%)</span>' : '') +
                            '<span class="dr-ct-diff-split">' +
                                '<span class="dr-val dr-val-blue">' + valMark('value') +
                                    valFmt(sums[0].value) + ' &rarr; ' + valFmt(sums[1].value) + '</span>' +
                                '<span class="dr-val dr-val-blue">' + valMark('rap') +
                                    valFmt(sums[0].rap) + ' &rarr; ' + valFmt(sums[1].rap) + '</span>' +
                            '</span>' +
                        '</div>' +
                    '</div>';
            }

            const full = html + diffHtml;
            if (detailEl.getAttribute('data-hash') !== full) {
                detailEl.innerHTML = full;
                detailEl.setAttribute('data-hash', full);
            }
        }

        const actionsEl = d.getElementById('dr-tr-actions');
        if (actionsEl) {
            const html = (t.actions || []).map((a) => {
                const danger = /decline|cancel/i.test(a.label);
                const good = /accept/i.test(a.label);
                return '<button type="button" class="dr-tr-action' +
                    (danger ? ' dr-tr-action-danger' : (good ? ' dr-tr-action-good' : '')) +
                    '" data-taction="' + esc(a.label) + '">' + esc(a.label) + '</button>';
            }).join('');
            if (actionsEl.getAttribute('data-hash') !== html) {
                actionsEl.innerHTML = html;
                actionsEl.setAttribute('data-hash', html);
            }
            setHidden(actionsEl, !html);
        }

        if (typeof valLoadTrades === 'function' && typeof VAL !== 'undefined' && VAL.map) {
            valLoadTrades();
        }
        if (typeof helperRender === 'function') helperRender();
    }

    function tradeActionLabel(btn) {
        return (btn.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function tradeSiteAction(label) {
        const want = String(label || '').trim().toLowerCase();
        if (!want) return false;
        const scope = document;
        const all = Array.from(scope.querySelectorAll('button'));
        const target = all.find((b) => {
            if (b.closest && b.closest('#' + ID)) return false;
            return tradeActionLabel(b).toLowerCase() === want;
        });
        if (!target) return false;
        if (typeof clickSiteElement === 'function') clickSiteElement(target);
        else target.click();
        return true;
    }

    function tradeConfirmModal(label) {
        const want = String(label || '').trim().toLowerCase();
        const modals = Array.from(document.querySelectorAll('[class*="modalContent"], [role="dialog"]'));
        for (let i = 0; i < modals.length; i += 1) {
            const m = modals[i];
            if (m.closest && m.closest('#' + ID)) continue;
            const btns = Array.from(m.querySelectorAll('button'));
            const hit = btns.find((b) => {
                const t = tradeActionLabel(b).toLowerCase();
                return t === want && !/cancel|close|back/i.test(t);
            }) || btns.find((b) => {
                const t = tradeActionLabel(b).toLowerCase();
                return (want === 'decline' || want === 'deny') && /^decline$/.test(t);
            });
            if (!hit) continue;
            if (typeof clickSiteElement === 'function') clickSiteElement(hit);
            else hit.click();
            return true;
        }
        return false;
    }
    const TRADE_FILTERS = ['Inbound', 'Outbound', 'Completed', 'Inactive'];

    function closeTradeFilterMenu() {
        const menu = document.getElementById('dr-tr-filter-menu');
        const chip = document.getElementById('dr-tr-filter');
        if (menu) menu.hidden = true;
        if (chip) {
            chip.classList.remove('dr-tr-chip-on');
            chip.setAttribute('aria-expanded', 'false');
        }
    }

    function toggleTradeFilterMenu() {
        const menu = document.getElementById('dr-tr-filter-menu');
        const chip = document.getElementById('dr-tr-filter');
        if (!menu || !chip) return;
        const open = menu.hidden;
        menu.hidden = !open;
        chip.classList.toggle('dr-tr-chip-on', open);
        chip.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function siteTradeFilterButton() {
        const header = document.querySelector('[class*="listHeader"]');
        const scope = header && header.parentElement ? header.parentElement : document;
        const btns = Array.from(scope.querySelectorAll('button')).filter((b) => !(b.closest && b.closest('#' + ID)));
        for (let i = 0; i < btns.length; i++) {
            if (btns[i].querySelector('svg')) return btns[i];
        }
        return btns.length ? btns[0] : null;
    }

    function findSiteTradeFilterOption(label) {
        const want = normLabel(label);
        if (!want) return null;

        const nodes = document.querySelectorAll('div, button, li, span, a');
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (n.closest && n.closest('#' + ID)) continue;
            if (n.children.length) continue;
            if (normLabel(n.textContent) !== want) continue;

            const box = n.parentElement;
            if (!box) continue;
            const style = box.getAttribute('style') || '';
            if (/position:\s*absolute/i.test(style) || /box-shadow/i.test(style) || /z-index/i.test(style)) {
                return n;
            }
        }
        return null;
    }

    function selectTradeFilter(label) {
        const btn = siteTradeFilterButton();
        if (btn) {
            hoverSiteElement(btn);
            clickSiteElement(btn);
        }
        closeTradeFilterMenu();

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            tries++;

            const opt = findSiteTradeFilterOption(label);
            if (opt) {
                hoverSiteElement(opt);
                clickSiteElement(opt);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 320);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1000);
                return;
            }

            if (tries >= 16) {
                if (!run.stopped) refresh(true);
                return;
            }
            setTimeout(step, 80);
        };
        setTimeout(step, 60);
    }

    function isCounterTradePage() {
        if (/[?&]TradePartnerID=/i.test(location.search || '')) return true;
        return !!document.querySelector(
            '[class*="inventoryColumn"], [class*="offerPanel"], [class*="gridTwoCol"], [class*="offerContainer"]'
        ) || /counter trade|trade with/i.test(document.title || '');
    }

    function siteBuilderInventories() {
        const out = [];

        document.querySelectorAll('[class*="inventorySection"]').forEach((sec) => {
            const body = sec.querySelector('[class*="itemGrid"]');
            if (!body) return;
            out.push({
                el: sec,
                headingEl: sec.querySelector('[class*="sectionHeading"], [class*="sectionTitle"]'),
                selectEl: sec.querySelector('select'),
                items: Array.from(body.querySelectorAll('[class*="itemButton"], [class*="itemTile"]')),
                pagers: Array.from(sec.querySelectorAll('[class*="pageButton"], [class*="pageBtn"]')),
            });
        });

        if (!out.length) {
            const headers = document.querySelectorAll('[class*="gridTwoCol"] [class*="sectionHeader"]');
            headers.forEach((head) => {
                const grid = head.nextElementSibling;
                if (!grid) return;
                const pager = grid.nextElementSibling && /pagination/i.test(grid.nextElementSibling.className || '')
                    ? grid.nextElementSibling : null;
                out.push({
                    el: head,
                    headingEl: head.querySelector('[class*="sectionHeading"], [class*="sectionTitle"]'),
                    selectEl: head.querySelector('select'),
                    items: Array.from(grid.querySelectorAll('[class*="itemTile"]')),
                    pagers: pager ? Array.from(pager.querySelectorAll('[class*="pageBtn"]')) : [],
                });
            });
        }

        return out;
    }

    function siteBuilderPanels() {
        let panels = Array.from(document.querySelectorAll('[class*="offerPanel"]'));
        if (panels.length) return panels;
        return Array.from(document.querySelectorAll('[class*="offerContainer"]'));
    }

    function siteBuilderSlotElements(panel) {
        const list = panel.querySelector('[class*="selectedList"], [class*="slotStack"]');
        if (list) {
            return Array.from(list.children).filter((slot) =>
                slot.querySelector && (slot.querySelector('img') || slot.querySelector('[class*="slotName"]')));
        }
        return Array.from(panel.querySelectorAll('[class*="slotContent"]'));
    }

    function readBuilderItem(btn) {
        const img = btn.querySelector('img');
        const nameEl = btn.querySelector('[class*="itemName"], [class*="tileName"]');
        const serialEl = btn.querySelector('[class*="serialBadge"], [class*="badgeSerial"]');
        const valueEl = btn.querySelector('[class*="itemValue"], [class*="tilePrice"]');
        const box = btn.querySelector('[class*="itemBox"]') || btn;
        const check = btn.querySelector('[class*="checkboxWrap"]');

        const link = btn.closest('a[href*="/catalog/"]') || (btn.querySelector && btn.querySelector('a[href*="/catalog/"]'));
        const href = link ? (link.getAttribute('href') || '') : '';
        const id = href.match(/\/catalog\/(\d+)/) ? href.match(/\/catalog\/(\d+)/)[1] : null;

        const picking = !!(
            (check && /checked|selected|active|on\b/i.test(check.className || '')) ||
            (box && /selected|picked|chosen|active/i.test(box.className || '')) ||
            btn.querySelector('[class*="itemThumbSelected"], [class*="selectedCheck"], [class*="checkboxWrap"] [class*="check"]')
        );

        return {
            id,
            img: imageUrl(img),
            name: nameEl ? nameEl.textContent.trim() : (img ? img.alt : ''),
            serial: serialEl ? serialEl.textContent.trim() : '',
            value: valueEl ? valueEl.textContent.replace(/\s+/g, ' ').trim() : '',
            selected: picking,
        };
    }

    function scrapeCounterTrade() {
        const titleEl = document.querySelector('h1');
        const title = titleEl ? titleEl.textContent.trim() : '';

        const backEl = document.querySelector('[class*="backLink"]');
        const back = backEl ? backEl.textContent.replace(/\s+/g, ' ').trim() : 'Back to Trades List';

        const inventories = siteBuilderInventories().map((group) => {
            const head = group.headingEl || null;
            const select = group.selectEl || null;
            const pager = group.pagers.length ? group.pagers[0].parentElement : null;
            const pageText = pager ? (pager.querySelector('span') || {}).textContent : '';

            const prevBtn = group.pagers[0] || null;
            const nextBtn = group.pagers.length > 1 ? group.pagers[group.pagers.length - 1] : null;
            const isOff = (btn) => !!btn && (btn.disabled || /disabled/.test(btn.className || ''));

            return {
                heading: head ? head.textContent.trim() : '',
                categories: select ? Array.from(select.options).map((o) => o.textContent.trim()) : [],
                categoryIndex: select ? select.selectedIndex : 0,
                items: group.items.map(readBuilderItem),
                page: pageText ? pageText.trim() : '',
                hasPager: !!pager,
                prevDisabled: isOff(prevBtn),
                nextDisabled: isOff(nextBtn),
            };
        }).map((inv) => {
            let rap = 0;
            let value = 0;
            (inv.items || []).forEach((it) => {
                if (typeof valOf !== 'function') return;
                const id = it.id || (typeof valIdByName === 'function' ? valIdByName(it.name) : null);
                if (!id) return;
                const d = valOf(id);
                if (!d) return;
                rap += d.rap || 0;
                value += (d.value != null ? d.value : d.rap) || 0;
            });
            inv.rap = rap;
            inv.value = value;
            return inv;
        });

        const panels = siteBuilderPanels().map((panel) => {
            const head = panel.querySelector('[class*="sectionTitle"], [class*="rightSectionTitle"]');
            const slots = [];

            const list = panel.querySelector('[class*="selectedList"], [class*="slotStack"]');
            if (list) {
                Array.from(list.children).forEach((slot) => {
                    const filled = slot.querySelector
                        ? (slot.querySelector('img') || slot.querySelector('[class*="slotName"]'))
                        : null;
                    if (!filled) return;
                    const img = slot.querySelector('img');
                    const name = slot.querySelector('[class*="slotName"]');
                    const value = slot.querySelector('[class*="slotValue"], [class*="tilePrice"]');
                    slots.push({
                        img: imageUrl(img),
                        name: name ? name.textContent.trim() : (img ? img.alt : ''),
                        value: value ? value.textContent.replace(/\s+/g, ' ').trim() : '',
                    });
                });
            } else {
                panel.querySelectorAll('[class*="slotContent"]').forEach((btn) => {
                    const img = btn.querySelector('img');
                    const name = btn.querySelector('[class*="slotName"]');
                    const value = btn.querySelector('[class*="slotValue"]');
                    slots.push({
                        img: imageUrl(img),
                        name: name ? name.textContent.trim() : (img ? img.alt : ''),
                        value: value ? value.textContent.replace(/\s+/g, ' ').trim() : '',
                    });
                });
            }

            const input = panel.querySelector('input[class*="robuxInput"]');

            let total = panel.querySelector('[class*="totalValueRight"]');
            if (!total) {
                const cands = panel.querySelectorAll('[class*="totalValue"]');
                for (let i = 0; i < cands.length; i++) {
                    if (/total value/i.test(cands[i].textContent || '')) continue;
                    total = cands[i];
                    break;
                }
            }

            return {
                heading: head ? head.textContent.trim() : '',
                slots,
                robux: input ? input.value : '',
                placeholder: input ? (input.getAttribute('placeholder') || '') : '',
                total: total ? total.textContent.replace(/\s+/g, ' ').trim() : '',
            };
        });

        const offerBtn = document.querySelector('button[class*="makeOfferButton"], button[class*="btnMakeOffer"]');

        return { title, back, inventories, panels, makeOfferLabel: offerBtn ? offerBtn.textContent.trim() : '' };
    }

    function renderCounterTrade() {
        const c = state.data.counter || {};
        const d = document;

        setText(d.getElementById('dr-ct-title'), c.title || 'Trade');
        setText(d.getElementById('dr-ct-back'), c.back || 'Back to Trades List');

        const invsEl = d.getElementById('dr-ct-inventories');
        if (invsEl) {
            const html = (c.inventories || []).map((inv, invIdx) => '' +
                '<div class="dr-ct-inv dr-pcard">' +
                    '<div class="dr-ct-inv-head">' +
                        '<h3 class="dr-ct-inv-title">' + esc(inv.heading) + '</h3>' +
                        '<div class="dr-ct-inv-tools">' +
                            ((typeof valOf === 'function' && inv.value && valOn())
                                ? '<span class="dr-ct-inv-total" title="Total value of this page">' +
                                    '<span class="dr-val-mark">V</span>' + valFmt(inv.value) +
                                  '</span>'
                                : (typeof valLoadingChip === 'function' ? valLoadingChip() : '')) +
                            ((inv.categories || []).length
                                ? '<select class="dr-ct-select" data-inv-cat="' + invIdx + '">' +
                                    (inv.categories || []).map((label, ci) =>
                                        '<option value="' + ci + '"' + (ci === (inv.categoryIndex || 0) ? ' selected' : '') + '>' +
                                        esc(label) + '</option>'
                                    ).join('') +
                                  '</select>'
                                : '') +
                        '</div>' +
                    '</div>' +
                    '<div class="dr-ct-inv-grid">' +
                        (inv.items || []).map((item, itemIdx) => '' +
                            '<button type="button" class="dr-ct-item' + (item.selected ? ' dr-ct-item-on' : '') + '"' +
                                ' data-inv="' + invIdx + '" data-item="' + itemIdx + '" title="' + esc(item.name) + '">' +
                                '<span class="dr-ct-thumb">' +
                                    '<img src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
                                    (item.serial ? '<span class="dr-ct-serial">' + esc(item.serial) + '</span>' : '') +
                                    '<span class="dr-ct-check">' + (item.selected ? '&#10003;' : '') + '</span>' +
                                '</span>' +
                                '<span class="dr-ct-item-name">' + esc(item.name) + '</span>' +
                                (item.value ? '<span class="dr-ct-item-value"><span class="icon-robux-16x16"></span>' + esc(item.value) + '</span>' : '') +
                                ((typeof valChip === 'function' && item.id) ? valChip(item.id, 'dr-ct-item-val')
                                    : (typeof valIdByName === 'function' && typeof valChip === 'function'
                                        ? valChip(valIdByName(item.name), 'dr-ct-item-val')
                                        : '')) +
                            '</button>'
                        ).join('') +
                        Array.from({ length: ((6 - ((inv.items || []).length % 6)) % 6) }, () =>
                            '<span class="dr-ct-item dr-ct-item-ghost" aria-hidden="true"></span>'
                        ).join('') +
                    '</div>' +
                    (inv.hasPager
                        ? '<div class="dr-ct-pager">' +
                            '<button type="button" class="dr-ct-pgbtn" data-inv-page="prev" data-inv="' + invIdx + '"' +
                                (inv.prevDisabled ? ' disabled' : '') + '>&lsaquo;</button>' +
                            '<span>' + esc(inv.page || 'Page 1') + '</span>' +
                            '<button type="button" class="dr-ct-pgbtn" data-inv-page="next" data-inv="' + invIdx + '"' +
                                (inv.nextDisabled ? ' disabled' : '') + '>&rsaquo;</button>' +
                          '</div>'
                        : '') +
                '</div>'
            ).join('');
            if (invsEl.getAttribute('data-hash') !== html) {
                invsEl.innerHTML = html;
                invsEl.setAttribute('data-hash', html);
            }
        }

        const panelsEl = d.getElementById('dr-ct-panels');
        if (panelsEl) {
            const SLOTS = 4;

            const html = (c.panels || []).map((panel, pIdx) => {
                const filled = (panel.slots || []).map((slot, sIdx) => '' +
                    '<button type="button" class="dr-ct-slot dr-ct-slot-filled" data-slot="' + pIdx + '" data-slot-index="' + sIdx + '" title="' + esc(slot.name) + ' - click to remove">' +
                        '<span class="dr-ct-slot-thumb"><img src="' + esc(slot.img) + '" alt="' + esc(slot.name) + '" loading="lazy"></span>' +
                        '<span class="dr-ct-slot-info">' +
                            '<span class="dr-ct-slot-name">' + esc(slot.name) + '</span>' +
                            (slot.value ? '<span class="dr-ct-slot-value"><span class="icon-robux-16x16"></span>' + esc(slot.value) + '</span>' : '') +
                        '</span>' +
                    '</button>'
                ).join('');

                const empty = Array.from({ length: Math.max(0, SLOTS - (panel.slots || []).length) }, () =>
                    '<div class="dr-ct-slot dr-ct-slot-empty"><span>Empty</span></div>'
                ).join('');

                return '' +
                    '<div class="dr-ct-panel dr-pcard">' +
                        '<div class="dr-ct-panel-head">' +
                            '<h3 class="dr-ct-panel-title">' + esc(panel.heading) + '</h3>' +
                            '<span class="dr-ct-panel-count">' + (panel.slots || []).length + '/' + SLOTS + '</span>' +
                        '</div>' +
                        '<div class="dr-ct-slots">' + filled + empty + '</div>' +
                        '<label class="dr-ct-robux">' +
                            '<span class="icon-robux-16x16"></span>' +
                            '<input type="text" inputmode="numeric" autocomplete="off" spellcheck="false" data-panel="' + pIdx + '" placeholder="' + esc(panel.placeholder || 'Plus Robux amount') + '" value="' + esc(panel.robux) + '">' +
                            '<span class="dr-ct-robux-tag">R$</span>' +
                        '</label>' +
                        '<div class="dr-ct-total"><span>Total Value</span><span class="dr-ct-total-value"><span class="icon-robux-16x16"></span>' + esc(panel.total) + '</span></div>' +
                        ((typeof valPanelTotals === 'function')
                            ? (function () {
                                const t = valPanelTotals(panel);
                                if (!t.value && !t.rap) return '';
                                return '<div class="dr-ct-vals">' +
                                    '<span class="dr-val" title="RAP total"><span class="dr-val-mark">R</span>' +
                                        '<span class="dr-val-num">' + valFmt(t.rap) + '</span></span>' +
                                    '<span class="dr-val" title="Value total"><span class="dr-val-mark">V</span>' +
                                        '<span class="dr-val-num">' + valFmt(t.value) + '</span></span>' +
                                '</div>';
                            })()
                            : '') +
                    '</div>';
            }).join('');
            if (panelsEl.getAttribute('data-hash') !== html) {
                panelsEl.innerHTML = html;
                panelsEl.setAttribute('data-hash', html);
            }
        }

        const offerEl = d.getElementById('dr-ct-offer');
        if (offerEl) {
            offerEl.textContent = c.makeOfferLabel || 'Make Offer';
            setHidden(offerEl, !c.makeOfferLabel);
        }

        const diffEl = d.getElementById('dr-ct-diff');
        if (diffEl && typeof valPanelTotals === 'function' && (c.panels || []).length >= 2) {
            const give = valPanelTotals(c.panels[0]);
            const get = valPanelTotals(c.panels[1]);

            if (!give.value && !get.value) {
                setHidden(diffEl, true);
            } else {
                const diff = get.value - give.value;
                const pct = give.value > 0 ? Math.round((diff / give.value) * 100) : null;
                const cls = diff > 0 ? 'dr-ct-diff-win' : diff < 0 ? 'dr-ct-diff-lose' : 'dr-ct-diff-even';
                const label = diff > 0 ? 'You win' : diff < 0 ? 'You lose' : 'Even';

                const html = '' +
                    '<div class="dr-ct-diff-inner ' + cls + '">' +
                        '<span class="dr-ct-diff-tag">' + label + '</span>' +
                        '<span class="dr-ct-diff-num">' + (diff > 0 ? '+' : '') + valFmt(diff) + '</span>' +
                        (pct != null ? '<span class="dr-ct-diff-pct">(' + (pct > 0 ? '+' : '') + pct + '%)</span>' : '') +
                        '<span class="dr-ct-diff-split">' +
                            '<span class="dr-val"><span class="dr-val-mark">V</span>' + valFmt(give.value) +
                                ' &rarr; ' + valFmt(get.value) + '</span>' +
                            '<span class="dr-val"><span class="dr-val-mark">R</span>' + valFmt(give.rap) +
                                ' &rarr; ' + valFmt(get.rap) + '</span>' +
                        '</span>' +
                    '</div>';

                if (diffEl.getAttribute('data-hash') !== html) {
                    diffEl.innerHTML = html;
                    diffEl.setAttribute('data-hash', html);
                }
                setHidden(diffEl, false);
            }
        }

        if (typeof helperRender === 'function') helperRender();
    }


    function scrapeMessages() {
        const titleEl = document.querySelector('[class*="pageTitle"]');
        const title = titleEl ? titleEl.textContent.trim() : 'Messages';

        const tabs = [];
        document.querySelectorAll('[class*="tabEntry"]').forEach((tab) => {
            const labelEl = tab.querySelector('span');
            const badgeEl = tab.querySelector('[class*="countBadge"]');
            const label = labelEl ? labelEl.textContent.trim() : (tab.textContent || '').trim();
            if (!label) return;
            tabs.push({
                label,
                active: /tabEntryActive/.test(tab.className || ''),
                badge: badgeEl ? badgeEl.textContent.trim() : '',
            });
        });

        const rows = [];
        document.querySelectorAll('[class*="messageRow"]').forEach((row) => {
            const img = row.querySelector('img');
            const nameEl = row.querySelector('[class*="senderName"]');
            const handleEl = row.querySelector('[class*="senderHandle"]');
            const subjectEl = row.querySelector('[class*="subjectText"]');
            const dateEl = row.querySelector('[class*="dateText"]');

            let name = nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : '';
            const handle = handleEl ? handleEl.textContent.trim() : '';
            if (handle && name.endsWith(handle)) name = name.slice(0, -handle.length).trim();

            rows.push({
                name,
                handle,
                subject: subjectEl ? subjectEl.textContent.trim() : '',
                date: dateEl ? dateEl.textContent.trim() : '',
                unread: /messageRowUnread|subjectUnread/.test((row.className || '') + ' ' +
                    (subjectEl ? subjectEl.className : '')),
                img: imageUrl(img),
            });
        });

        let detail = null;
        const card = document.querySelector('[class*="detailCard"]');
        if (card) {
            const subjectEl = card.querySelector('[class*="detailSubject"]');
            const backEl = card.querySelector('[class*="backBtn"]');
            const nameEl = card.querySelector('[class*="senderName"]');
            const handleEl = card.querySelector('[class*="senderHandle"]');
            const dateEl = card.querySelector('[class*="dateText"]');
            const bodyEl = card.querySelector('[class*="detailBody"]');
            const img = card.querySelector('img');

            let sender = nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : '';
            const handle = handleEl ? handleEl.textContent.trim() : '';
            if (handle && sender.endsWith(handle)) sender = sender.slice(0, -handle.length).trim();

            const actions = [];
            card.querySelectorAll('[class*="detailActions"] button').forEach((b) => {
                const label = (b.textContent || '').trim();
                if (label) actions.push(label);
            });

            detail = {
                subject: subjectEl ? subjectEl.textContent.trim() : '',
                back: backEl ? backEl.textContent.trim() : 'Back to Messages',
                sender,
                handle,
                date: dateEl ? dateEl.textContent.trim() : '',
                body: bodyEl ? bodyEl.textContent.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim() : '',
                img: imageUrl(img),
                actions,
            };
        }

        let compose = null;
        const composeTitleEl = Array.from(document.querySelectorAll('h1')).find((h) =>
            !(h.closest && h.closest('#' + ID)) &&
            /^new message$/i.test((h.textContent || '').replace(/\s+/g, ' ').trim()));
        if (composeTitleEl) {
            const box = composeTitleEl.closest('[class*="messagesContainer"]') ||
                composeTitleEl.parentElement || document;
            const inputs = Array.from(box.querySelectorAll('input'));
            const toEl = box.querySelector('input[readonly][value^="To:"]') ||
                inputs.find((el) => /^to\s*:/i.test(el.value || ''));
            const subjectEl = box.querySelector('input[placeholder="Subject:"]') ||
                inputs.find((el) => el !== toEl && !el.readOnly);
            const bodyEl = box.querySelector('textarea');
            const sendEl = box.querySelector('button[class*="continueButton"]') || box.querySelector('button');
            const backEl = box.querySelector('a');

            compose = {
                to: toEl ? String(toEl.value || '').replace(/^to\s*:\s*/i, '').trim() : '',
                subject: subjectEl ? String(subjectEl.value || '') : '',
                body: bodyEl ? String(bodyEl.value || '') : '',
                subjectMax: subjectEl ? Number(subjectEl.getAttribute('maxlength') || 256) : 256,
                bodyMax: bodyEl ? Number(bodyEl.getAttribute('maxlength') || 1000) : 1000,
                sendLabel: sendEl ? ((sendEl.textContent || '').trim() || 'Send') : 'Send',
                backLabel: backEl ? ((backEl.textContent || '').trim() || 'Back') : 'Back',
                error: (function () {
                    const errEl = Array.from(box.querySelectorAll(
                        '[class*="error"], [class*="alert"], [class*="danger"], [class*="warning"]'
                    )).find((el) => !(el.closest && el.closest('#' + ID)) &&
                        (el.textContent || '').replace(/\s+/g, ' ').trim());
                    return errEl ? (errEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
                })(),
            };
        }

        return { title, tabs, rows, detail, compose, canCompose: !!siteComposeTrigger() };
    }

    function siteComposeTrigger() {
        const label = /^(new message|compose|compose message|write message|write a message)$/i;
        return Array.from(document.querySelectorAll('button, a')).find((el) =>
            !(el.closest && el.closest('#' + ID)) &&
            label.test((el.textContent || '').replace(/\s+/g, ' ').trim()));
    }

    function messagesComposeOpen() {
        const hit = siteComposeTrigger();
        if (hit) {
            hoverSiteElement(hit);
            clickSiteElement(hit);
        }
        [400, 900, 1600, 2400].forEach((ms) => {
            setTimeout(() => { if (!run.stopped) refresh(true); }, ms);
        });
        return !!hit;
    }

    function composeSiteFields() {
        const titleEl = Array.from(document.querySelectorAll('h1')).find((h) =>
            !(h.closest && h.closest('#' + ID)) &&
            /^new message$/i.test((h.textContent || '').replace(/\s+/g, ' ').trim()));
        if (!titleEl) return null;
        const box = titleEl.closest('[class*="messagesContainer"]') ||
            titleEl.parentElement || document;
        const inputs = Array.from(box.querySelectorAll('input'));
        const toEl = box.querySelector('input[readonly][value^="To:"]') ||
            inputs.find((el) => /^to\s*:/i.test(el.value || ''));
        return {
            box,
            to: toEl || null,
            subject: box.querySelector('input[placeholder="Subject:"]') ||
                inputs.find((el) => el !== toEl && !el.readOnly) || null,
            body: box.querySelector('textarea'),
            send: box.querySelector('button[class*="continueButton"]') || box.querySelector('button'),
            back: box.querySelector('a'),
        };
    }

    function updateComposeCount() {
        const bodyEl = document.getElementById('dr-ms-compose-body');
        const out = document.getElementById('dr-ms-compose-count');
        if (!bodyEl || !out) return;
        const max = Number(bodyEl.getAttribute('maxlength') || 1000);
        out.textContent = (bodyEl.value || '').length + ' / ' + max;
    }

    function composeNote(text, bad) {
        const el = document.getElementById('dr-ms-compose-note');
        if (!el) return;
        setText(el, text || '');
        el.classList.toggle('dr-ms-compose-note-bad', !!bad);
        setHidden(el, !text);
    }

    function composeSend() {
        const subjectEl = document.getElementById('dr-ms-compose-subject');
        const bodyEl = document.getElementById('dr-ms-compose-body');
        const site = composeSiteFields();
        if (!site || !site.body) {
            composeNote('The message form is not ready yet - try again.', true);
            return;
        }

        const subject = subjectEl ? subjectEl.value : '';
        const body = bodyEl ? bodyEl.value : '';
        if (!String(body).trim()) {
            composeNote('Write a message first.', true);
            return;
        }

        if (site.subject) setNativeValue(site.subject, subject);
        setNativeValue(site.body, body);

        const btn = site.send;
        if (!btn) {
            composeNote('Send is not available right now.', true);
            return;
        }
        if (btn.disabled) {
            composeNote('Send is disabled - fill the subject first.', true);
            return;
        }

        if (state.composeSending) return;
        state.composeSending = true;
        composeNote('Sending\u2026', false);

        setTimeout(() => {
            state.composeSending = false;
            if (run.stopped) return;
            const live = composeSiteFields();
            const send = live && live.send;
            if (!send) {
                composeNote('Send went away - try again.', true);
                return;
            }
            hoverSiteElement(send);
            clickSiteElement(send);
        }, 90);

        setTimeout(() => { if (!run.stopped) refresh(true); }, 900);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 1800);
    }

    function composeBack() {
        const site = composeSiteFields();
        if (site && site.back) {
            hoverSiteElement(site.back);
            clickSiteElement(site.back);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 1200);
            return;
        }
        try { history.back(); } catch (e) { }
    }

    let messagesRetryTimer = null;
    let messagesRetryAttempts = 0;

    function scheduleMessagesRetry() {
        if (messagesRetryTimer) return;
        if (messagesRetryAttempts >= 15) return;
        messagesRetryAttempts++;
        messagesRetryTimer = setTimeout(() => {
            messagesRetryTimer = null;
            if (state.pageKind === 'messages' && !run.stopped) refresh(true);
        }, 700);
    }

    function renderMessages() {
        const m = state.data.messagesPage || {};
        const d = document;

        setText(d.getElementById('dr-ms-title'), m.title || 'Messages');

        const composeEl = d.getElementById('dr-ms-compose');
        const compose = m.compose || null;
        setHidden(composeEl, !compose);
        setHidden(d.getElementById('dr-ms-tabs'), !!compose);
        if (compose) {
            setText(d.getElementById('dr-ms-title'), 'New Message');

            const who = (compose.to || '') + '|' + (compose.sendLabel || '');
            if (state.composeFor !== who) {
                state.composeFor = who;
                state.composeError = '';
                composeNote('', false);
            }

            const toEl = d.getElementById('dr-ms-compose-to');
            if (toEl) toEl.textContent = compose.to ? 'To: ' + compose.to : 'To:';

            const sIn = d.getElementById('dr-ms-compose-subject');
            if (sIn) {
                sIn.setAttribute('maxlength', String(compose.subjectMax || 256));
                if (d.activeElement !== sIn) sIn.value = compose.subject || '';
            }

            const bIn = d.getElementById('dr-ms-compose-body');
            if (bIn) {
                bIn.setAttribute('maxlength', String(compose.bodyMax || 1000));
                if (d.activeElement !== bIn) bIn.value = compose.body || '';
            }

            updateComposeCount();
            const sendEl = d.getElementById('dr-ms-compose-send');
            if (sendEl) setText(sendEl, compose.sendLabel || 'Send');
            const backBtn = d.getElementById('dr-ms-compose-back');
            if (backBtn) setText(backBtn, '\u2039 ' + (compose.backLabel || 'Back'));

            setHidden(d.getElementById('dr-ms-list'), true);
            setHidden(d.getElementById('dr-ms-detail'), true);
            setHidden(d.getElementById('dr-ms-new'), true);

            if (compose.error && state.composeError !== compose.error) {
                state.composeError = compose.error;
                composeNote(compose.error, true);
            }
            return;
        }

        setHidden(d.getElementById('dr-ms-new'), !m.canCompose);

        const tabsEl = d.getElementById('dr-ms-tabs');
        if (tabsEl) {
            const html = (m.tabs || []).map((t) => '' +
                '<button type="button" class="dr-ms-tab' + (t.active ? ' dr-ms-tab-on' : '') + '" data-mstab="' + esc(t.label) + '">' +
                    '<span>' + esc(t.label) + '</span>' +
                    (t.badge ? '<span class="dr-ms-badge">' + esc(t.badge) + '</span>' : '') +
                '</button>'
            ).join('');
            if (tabsEl.getAttribute('data-hash') !== html) {
                tabsEl.innerHTML = html;
                tabsEl.setAttribute('data-hash', html);
            }
        }

        const detailEl = d.getElementById('dr-ms-detail');
        const detail = m.detail || null;
        setHidden(detailEl, !detail);

        if (detail) {
            setHidden(d.getElementById('dr-ms-list'), true);
            setText(d.getElementById('dr-ms-detail-subject'), detail.subject || '(no subject)');
            setText(d.getElementById('dr-ms-detail-date'), detail.date || '');
            setText(d.getElementById('dr-ms-detail-body'), detail.body || '');
            setText(d.getElementById('dr-ms-back'), '\u2039 ' + (detail.back || 'Back to Messages'));

            const senderEl = d.getElementById('dr-ms-detail-sender');
            if (senderEl) {
                senderEl.innerHTML = esc(detail.sender || '') +
                    (detail.handle ? '<span class="dr-ms-handle">' + esc(detail.handle) + '</span>' : '');
            }

            const avatarEl = d.getElementById('dr-ms-detail-avatar');
            if (avatarEl) {
                avatarEl.innerHTML = detail.img
                    ? '<img src="' + esc(detail.img) + '" alt="' + esc(detail.sender) + '">'
                    : '<span class="dr-ms-avatar-fb">' + esc(((detail.sender || '?').charAt(0) || '?').toUpperCase()) + '</span>';
            }

            const actionsEl = d.getElementById('dr-ms-actions');
            if (actionsEl) {
                const html = (detail.actions || []).map((label) =>
                    '<button type="button" class="dr-ms-action' + (/reply/i.test(label) ? ' dr-ms-action-primary' : '') +
                    '" data-msaction="' + esc(label) + '">' + esc(label) + '</button>'
                ).join('');
                if (actionsEl.getAttribute('data-hash') !== html) {
                    actionsEl.innerHTML = html;
                    actionsEl.setAttribute('data-hash', html);
                }
            }
        } else {
            setHidden(d.getElementById('dr-ms-list'), false);
        }

        const listEl = d.getElementById('dr-ms-list');
        if (listEl) {
            const html = (m.rows || []).length
                ? (m.rows || []).map((row, i) => '' +
                    '<button type="button" class="dr-ms-row' + (row.unread ? ' dr-ms-row-unread' : '') + '" data-msrow="' + i + '">' +
                        '<span class="dr-ms-avatar">' +
                            (row.img
                                ? '<img src="' + esc(row.img) + '" alt="' + esc(row.name) + '" loading="lazy">'
                                : '<span class="dr-ms-avatar-fb">' + esc(((row.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                        '</span>' +
                        '<span class="dr-ms-body">' +
                            '<span class="dr-ms-sender">' + esc(row.name) +
                                (row.handle ? '<span class="dr-ms-handle">' + esc(row.handle) + '</span>' : '') +
                            '</span>' +
                            '<span class="dr-ms-subject">' + esc(row.subject) + '</span>' +
                        '</span>' +
                        (row.date ? '<span class="dr-ms-date">' + esc(row.date) + '</span>' : '') +
                    '</button>'
                ).join('')
                : '<p class="dr-empty-note">Loading messages...</p>';

            if (!(m.rows || []).length) scheduleMessagesRetry();
            else messagesRetryAttempts = 0;

            if (listEl.getAttribute('data-hash') !== html) {
                listEl.innerHTML = html;
                listEl.setAttribute('data-hash', html);
            }
        }
    }


    function scrapeGroup() {
        const header = document.querySelector('[class*="groupHeaderContainer"]') ||
            document.querySelector('[class*="groupDetailWrapper"]');
        const nameEl = (header && header.querySelector('[class*="groupName"] h1')) ||
            (header && header.querySelector('[class*="groupName"]')) ||
            document.querySelector('[class*="groupName"] h1');
        const name = nameEl ? nameEl.textContent.trim() : '';

        const imgEl = (header && header.querySelector('[class*="groupImage"] img')) ||
            document.querySelector('[class*="groupImage"] img');
        const ownerEl = (header && header.querySelector('[class*="groupOwner"] a')) ||
            document.querySelector('[class*="groupOwner"] a');
        const owner = ownerEl ? {
            name: ownerEl.textContent.trim(),
            href: ownerEl.getAttribute('href') || '',
            verified: verifiedNear(ownerEl),
        } : null;

        const groupVerified = !!((header && header.querySelector('img[class*="groupVerified"]')) ||
            document.querySelector('img[class*="groupVerified"]'));

        const stats = [];
        document.querySelectorAll('[class*="groupStat-"]').forEach((stat) => {
            if (/groupStatsContainer/i.test(stat.className || '')) return;
            const labelEl = stat.querySelector('span');
            const valueEl = stat.querySelector('h3');
            if (!labelEl || !valueEl) return;
            stats.push({
                label: labelEl.textContent.trim(),
                value: valueEl.textContent.trim(),
                title: valueEl.getAttribute('title') || '',
            });
        });

        const myGroups = [];
        document.querySelectorAll('[class*="userGroupsContainer"] [class*="groupContainer"]').forEach((a) => {
            const img = a.querySelector('img');
            const labelEl = a.querySelector('[class*="groupNameContainer"] span') || a.querySelector('[class*="groupNameContainer"]');
            myGroups.push({
                href: a.getAttribute('href') || '',
                name: labelEl ? labelEl.textContent.trim() : '',
                img: imageUrl(img),
                current: /current/.test(a.className || ''),
                verified: !!(labelEl && labelEl.querySelector('img[src*="verified"]')),
            });
        });

        const tabs = [];
        const seen = {};
        document.querySelectorAll('[class*="vTabLabel"]').forEach((el) => {
            const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!label || seen[label]) return;
            seen[label] = true;
            tabs.push({ label, selected: !/vTabUnselected/.test(el.className || '') });
        });

        let description = '';
        const descEl = document.querySelector('pre[class*="description"], [class*="description"] pre');
        if (descEl) description = descEl.textContent.trim();

        const members = [];
        document.querySelectorAll('[class*="memberWrapper"]').forEach((li) => {
            const link = li.querySelector('a[href*="/users/"]');
            const img = li.querySelector('img');
            const nameEl2 = li.querySelector('[class*="userName"]');
            members.push({
                href: link ? link.getAttribute('href') : '',
                img: imageUrl(img),
                name: nameEl2 ? nameEl2.textContent.replace(/\s+/g, ' ').trim() : (img ? img.alt : ''),
                verified: !!(nameEl2 && nameEl2.querySelector('img[src*="verified"]')) ||
                    !!(li.querySelector('img[class*="member-verified"]')),
            });
        });

        const findSection = (title) => {
            let found = null;
            document.querySelectorAll('[class*="sectionContainer"]').forEach((sec) => {
                const h = sec.querySelector('h3');
                if (h && h.textContent.trim().toLowerCase() === title) found = sec;
            });
            return found;
        };

        const wallBoxEl = document.querySelector('[class*="wallContainer"]');
        const memberSec = findSection('members');

        const pagerState = (box) => {
            const out = { text: '', canPrev: false, canNext: false };
            if (!box) return out;
            const pageEl = box.querySelector('[class*="pages"]');
            out.text = pageEl ? (pageEl.textContent || '').trim() : '';
            const btns = Array.from(box.querySelectorAll('button'));
            const off = (b) => !!b && (/disabled/i.test(b.className || '') ||
                b.hasAttribute('disabled') || b.getAttribute('aria-disabled') === 'true');
            if (btns.length) {
                out.canPrev = !off(btns[0]);
                out.canNext = btns.length > 1 ? !off(btns[btns.length - 1]) : false;
            }
            return out;
        };

        const memberPager = memberSec ? memberSec.querySelector('[class*="pageControls"]') : null;
        const wallPager = wallBoxEl ? wallBoxEl.querySelector('[class*="pageControls"]') : null;
        const memberPageState = pagerState(memberPager);
        const wallPageState = pagerState(wallPager);

        const roleEl = document.querySelector('[class*="roleName"]');
        const roleCountEl = document.querySelector('[class*="roleCount"]');

        const wallText = document.querySelector('textarea[class*="wallPostText"]');
        const wallBox = document.querySelector('[class*="wallContainer"]');
        const wallEmptyEl = wallBox
            ? wallBox.querySelector('[class*="section-content-off"]')
            : document.querySelector('[class*="section-content-off"]');
        const wallPosts = [];
        const wallRoot = document.querySelector('[class*="wallContainer"]');
        if (wallRoot) {
            wallRoot.querySelectorAll('[class*="postContainer"]').forEach((post) => {
                if (post.querySelector('[class*="postContainer"]')) return;
                const headImg = post.querySelector('[class*="postHeadshotContainer"] img, img');
                const authorEl = post.querySelector('[class*="postInfo"] a');
                const bodyEl = post.querySelector('[class*="postBody"]');
                const metaEl = post.querySelector('[class*="postInfo"] div');
                const body = bodyEl ? bodyEl.textContent.replace(/\s+/g, ' ').trim() : '';
                if (!body) return;
                wallPosts.push({
                    name: authorEl ? authorEl.textContent.trim() : '',
                    href: authorEl ? (authorEl.getAttribute('href') || '') : '',
                    verified: !!(authorEl && authorEl.querySelector('img[src*="verified"], img[class*="verified"]')),
                    img: imageUrl(headImg),
                    body,
                    meta: metaEl ? metaEl.textContent.replace(/\s+/g, ' ').trim() : '',
                });
            });
        }

        let shout = null;
        const shoutSec = findSection('shout');
        if (shoutSec) {
            const box = shoutSec.querySelector('[class*="shoutContainer"]');
            if (box) {
                let link = null;
                box.querySelectorAll('a[href*="/users/"]').forEach((a) => {
                    if (!link && (a.textContent || '').trim()) link = a;
                });
                const img = box.querySelector('[class*="shoutHeadshotContainer"] img, img');
                const body = box.querySelector('[class*="shoutBody"]');
                const meta = box.querySelector('[class*="shoutInfo"] div');
                if (body) {
                    shout = {
                        name: link ? link.textContent.trim() : '',
                        href: link ? (link.getAttribute('href') || '') : '',
                        img: imageUrl(img),
                        body: body.textContent.replace(/\s+/g, ' ').trim(),
                        date: meta ? meta.textContent.replace(/\s+/g, ' ').trim() : '',
                    };
                }
            }
        }

        const gamesItems = [];
        let gamesEmpty = '';
        const gamesSec = findSection('games');
        if (gamesSec) {
            const off = gamesSec.querySelector('[class*="disabled"]');
            if (off) gamesEmpty = off.textContent.replace(/\s+/g, ' ').trim();
            gamesSec.querySelectorAll('a[href*="/games/"]').forEach((a) => {
                const img = a.querySelector('img');
                const nameEl = a.querySelector('[class*="gameName"]');
                const visitsEl = a.querySelector('[class*="gameVisits"]');
                gamesItems.push({
                    href: a.getAttribute('href') || '',
                    img: imageUrl(img),
                    name: nameEl ? nameEl.textContent.trim() : (img ? img.alt : ''),
                    meta: visitsEl ? visitsEl.textContent.trim() : '',
                });
            });
        }

        const storeItems = [];
        let storeSeeAll = '';
        let storePage = '';
        let storeHasPager = false;
        const storeSec = findSection('store');
        if (storeSec) {
            storeSec.querySelectorAll('a').forEach((a) => {
                if (/see all/i.test(a.textContent || '')) storeSeeAll = a.getAttribute('href') || '';
            });

            let cards = Array.from(storeSec.querySelectorAll('[class*="cardWrapper"]'));
            if (!cards.length) cards = Array.from(storeSec.querySelectorAll('[class*="cardContainer"]'));

            cards.forEach((card) => {
                const link = card.querySelector('a[href*="/catalog/"]');
                if (!link) return;
                const img = card.querySelector('img');
                const nameEl = card.querySelector('[class*="cardItemLink"] span') || card.querySelector('[class*="cardItemLink"]');
        const priceEl = card.querySelector('[class*="currencyText"]:not([class*="Was"]), [class*="text-robux"]:not([class*="Was"])');
                const salesEl = card.querySelector('[class*="salesCounterValue"]');
                storeItems.push({
                    href: link.getAttribute('href') || '',
                    img: imageUrl(img),
                    name: nameEl ? nameEl.textContent.trim() : (img ? img.alt : ''),
                    price: priceEl ? priceEl.textContent.trim() : '',
                    sales: salesEl ? salesEl.textContent.trim() : '',
                });
            });

            const pager = storeSec.querySelector('[class*="pageControls"]');
            if (pager) {
                const pageEl = pager.querySelector('[class*="pages"]');
                storePage = pageEl ? pageEl.textContent.trim() : '';
                storeHasPager = !!pageEl;
            }
        }

        const joinEl = groupJoinBtn();
        const joinLabel = joinEl ? (joinEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
        const joinOff = !!joinEl && (joinEl.disabled || /disabled|Disabled/.test(joinEl.className || ''));

        return {
            name, img: imageUrl(imgEl), owner, stats, myGroups, tabs,
            joinLabel,
            joinOff,
            hasJoin: !!joinEl,
            description, members,
            memberPage: memberPageState.text,
            memberHasPrev: memberPageState.canPrev,
            memberHasNext: memberPageState.canNext,
            wallPage: wallPageState.text,
            wallHasPrev: wallPageState.canPrev,
            wallHasNext: wallPageState.canNext,
            role: roleEl ? roleEl.textContent.trim() : '',
            roleCount: roleCountEl ? roleCountEl.textContent.trim() : '',
            groupVerified,
            hasWallComposer: !!wallText,
            wallPlaceholder: wallText ? (wallText.getAttribute('placeholder') || 'Say something...') : '',
            wallEmpty: wallEmptyEl ? wallEmptyEl.textContent.replace(/\s+/g, ' ').trim() : '',
            wallPosts,
            shout,
            gamesItems,
            gamesEmpty,
            storeItems,
            storeSeeAll,
            storePage,
            storeHasPager,
        };
    }

    let groupRetryTimer = null;
    let groupRetryAttempts = 0;

    function scheduleGroupRetry() {
        if (groupRetryTimer) return;
        if (state.pageKind !== 'group' || run.stopped) return;
        if (groupRetryAttempts >= 90) return;

        groupRetryAttempts++;
        const delay = groupRetryAttempts < 20 ? 500 : 1200;
        groupRetryTimer = setTimeout(() => {
            groupRetryTimer = null;
            if (state.pageKind === 'group' && !run.stopped) refresh(true);
        }, delay);
    }

    function groupJoinBtn() {
        return document.querySelector('button[class*="joinGroupBtn"]');
    }

    function groupSiteItem(label) {
        const want = String(label || '').trim().toLowerCase();
        if (!want) return null;
        const own = (el) => !!(el.closest && el.closest('#' + ID));
        const nodes = Array.from(document.querySelectorAll(
            'a, button, li, [role="menuitem"], p, span'
        ));
        let loose = null;
        for (let i = 0; i < nodes.length; i += 1) {
            const el = nodes[i];
            if (own(el)) continue;
            const text = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
            if (!text || text.length > 28) continue;
            if (text === want) return el;
            if (!loose && text.indexOf(want) !== -1) loose = el;
        }
        return loose;
    }

    function groupMenuProbe(done) {
        const dots = document.querySelector('[class*="dropdownDots"]');
        if (!dots) { if (done) done({ primary: '', leave: false }); return; }

        hoverSiteElement(dots);
        clickSiteElement(dots);

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            const make = !!groupSiteItem('Make Primary');
            const remove = !!groupSiteItem('Remove Primary');
            const leave = !!groupSiteItem('Leave Group');
            const primary = remove ? 'Remove Primary' : (make ? 'Make Primary' : '');
            if ((primary && leave) || tries >= 8) {
                if (done) done({ primary, leave });
                return;
            }
            tries += 1;
            setTimeout(step, 95);
        };
        setTimeout(step, 70);
    }

    function groupLeaveFinish() {
        const started = Date.now();
        const step = () => {
            if (run.stopped) return;

            const modal = document.querySelector(
                '[class*="modalContent"], [class*="modalContainer"], [class*="confirmation"]'
            );
            if (modal && !(modal.closest && modal.closest('#' + ID))) {
                const btn = Array.from(modal.querySelectorAll('button')).find((b) =>
                    /^(leave|leave group|confirm|yes|ok)$/i.test((b.textContent || '').replace(/\s+/g, ' ').trim()));
                if (btn) {
                    hoverSiteElement(btn);
                    clickSiteElement(btn);
                }
            }

            if (Date.now() - started > 2600) {
                location.reload();
                return;
            }
            setTimeout(step, 260);
        };
        setTimeout(step, 260);
    }

    function groupMenuAction(label) {
        const dots = document.querySelector('[class*="dropdownDots"]');
        if (dots && !groupSiteItem(label)) {
            hoverSiteElement(dots);
            clickSiteElement(dots);
        }

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            const hit = groupSiteItem(label);
            if (hit) {
                hoverSiteElement(hit);
                clickSiteElement(hit);
                if (/leave/i.test(label)) {
                    groupLeaveFinish();
                } else {
                    const primaryBtn = document.getElementById('dr-grp-primary');
                    if (primaryBtn) {
                        const next = /remove/i.test(label) ? 'Make Primary' : 'Remove Primary';
                        primaryBtn.textContent = next;
                        primaryBtn.setAttribute('data-gmenu', next);
                    }
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 220);
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 620);
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 1300);
                }
                return;
            }
            tries += 1;
            if (tries < 12) setTimeout(step, 95);
        };
        setTimeout(step, 70);
    }

    function groupReport() {
        if (groupIsMine(state.data && state.data.group)) return true;

        const own = (el) => !!(el.closest && el.closest('#' + ID));
        const findItem = () => Array.from(document.querySelectorAll('a, button, li'))
            .find((el) => !own(el) && /^report( group| this group)?$/i.test(
                (el.textContent || '').replace(/\s+/g, ' ').trim()));

        const direct = findItem();
        if (direct) {
            hoverSiteElement(direct);
            clickSiteElement(direct);
            return true;
        }

        const dots = document.querySelector('[class*="dropdownDots"]');
        if (!dots) return false;

        hoverSiteElement(dots);
        clickSiteElement(dots);

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            const item = findItem();
            if (item) {
                hoverSiteElement(item);
                clickSiteElement(item);
                return;
            }
            tries += 1;
            if (tries < 10) setTimeout(step, 120);
        };
        setTimeout(step, 140);
        return true;
    }

    function groupIsMine(g) {
        try {
            const selfId = typeof selfIdAny === 'function' ? String(selfIdAny() || '') : '';
            const ownerHref = (g && g.owner && g.owner.href) || '';
            const ownerId = (ownerHref.match(/\/users\/(\d+)/) || [])[1] || '';
            if (selfId && ownerId && selfId === ownerId) return true;

            const bits = [String((g && g.role) || ''), String((g && g.roleCount) || '')];
            ((g && g.stats) || []).forEach((s) => bits.push(String(s.label || '') + ' ' + String(s.value || '')));
            const blob = bits.join(' ');
            return /\bowner\b|\bcreator\b|\bgroup owner\b/i.test(blob);
        } catch (e) { return false; }
    }

    function renderGroup() {
        const g = state.data.group || {};
        const d = document;

        const hasBody = !!g.name;
        if (!hasBody) scheduleGroupRetry();
        else groupRetryAttempts = 0;

        const hasRail = (g.myGroups || []).length > 0;
        const pageEl = d.querySelector('#' + ID + ' .dr-grouppage');
        if (pageEl) pageEl.classList.toggle('dr-grouppage-norail', !hasRail);
        const sideEl = d.querySelector('#' + ID + ' .dr-grp-side');
        if (sideEl) setHidden(sideEl, !hasRail);

        const listEl = d.getElementById('dr-grp-list');
        if (listEl) {
            const html = (g.myGroups || []).map((grp, i) => '' +
                '<a class="dr-grp-item' + (grp.current ? ' dr-grp-item-on' : '') + '" href="' + esc(withBase(grp.href)) + '" title="' + esc(grp.name) + '">' +
                    (grp.img
                        ? '<img src="' + esc(grp.img) + '" alt="' + esc(grp.name) + '" loading="lazy">'
                        : '<span class="dr-grp-fb">' + esc(((grp.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                    '<span class="dr-grp-name">' + esc(grp.name) +
                        (grp.verified ? '<img class="dr-verified-mini" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '') +
                    '</span>' +
                '</a>'
            ).join('');
            if (listEl.getAttribute('data-hash') !== html) {
                listEl.innerHTML = html;
                listEl.setAttribute('data-hash', html);
            }
        }

        const titleEl = d.getElementById('dr-grp-title');
        if (titleEl) {
            titleEl.innerHTML = esc(g.name || 'Loading group...') +
                (g.groupVerified
                    ? '<img class="dr-grp-verified" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">'
                    : '');
            titleEl.classList.toggle('dr-grp-loading', !g.name);
        }
        const imgEl = d.getElementById('dr-grp-img');
        if (imgEl) {
            if (g.img) imgEl.src = g.img;
            setHidden(imgEl.parentElement, !g.img);
        }

        const ownerEl = d.getElementById('dr-grp-owner');
        if (ownerEl) {
            ownerEl.innerHTML = g.owner
                ? 'By <a href="' + esc(withBase(g.owner.href)) + '">' + esc(g.owner.name) +
                  (g.owner.verified ? '<img class="dr-verified-mini" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '') +
                  '</a>'
                : '';
            setHidden(ownerEl, !g.owner);
        }

        const statsEl = d.getElementById('dr-grp-stats');
        if (statsEl) {
            const html = (g.stats || []).map((s) => '' +
                '<div class="dr-grp-stat">' +
                    '<span class="dr-grp-stat-label">' + esc(s.label) + '</span>' +
                    '<span class="dr-grp-stat-value" title="' + esc(s.title) + '">' + esc(s.value) + '</span>' +
                '</div>'
            ).join('');
            if (statsEl.getAttribute('data-hash') !== html) {
                statsEl.innerHTML = html;
                statsEl.setAttribute('data-hash', html);
            }
        }

        const joinEl = d.getElementById('dr-grp-join');
        const joinBtnEl = d.getElementById('dr-grp-join-btn');
        if (joinBtnEl) {
            const label = String(g.joinLabel || '');
            const show = !!(g.hasJoin && label);
            setHidden(joinBtnEl, !show);
            if (show) {
                if (joinBtnEl.textContent !== label) joinBtnEl.textContent = label;
                joinBtnEl.disabled = !!g.joinOff;
            }
        }
        const mine = groupIsMine(g);
        const reportEl = d.getElementById('dr-grp-report');
        if (reportEl) setHidden(reportEl, mine);

        const tabsEl = d.getElementById('dr-grp-tabs');
        if (tabsEl) {
            const html = (g.tabs || []).map((t) =>
                '<button type="button" class="dr-grp-tab' + (t.selected ? ' dr-grp-tab-on' : '') + '" data-gtab="' + esc(t.label) + '">' +
                    esc(t.label) +
                '</button>'
            ).join('');
            if (tabsEl.getAttribute('data-hash') !== html) {
                tabsEl.innerHTML = html;
                tabsEl.setAttribute('data-hash', html);
            }
        }

        const active = ((g.tabs || []).find((t) => t.selected) || {}).label || 'About';
        const isAbout = /about/i.test(active);
        const isGames = /games/i.test(active);
        const isStore = /store/i.test(active);
        setHidden(d.getElementById('dr-grp-about'), !isAbout);
        setHidden(d.getElementById('dr-grp-games-wrap'), !isGames);
        setHidden(d.getElementById('dr-grp-store-wrap'), !isStore);

        if (!g.name) {
            setHidden(d.getElementById('dr-grp-tabs'), true);
            setHidden(d.getElementById('dr-grp-about'), true);
            setHidden(d.getElementById('dr-grp-games-wrap'), true);
            setHidden(d.getElementById('dr-grp-store-wrap'), true);
        } else {
            setHidden(d.getElementById('dr-grp-tabs'), false);
        }

        const shoutWrap = d.getElementById('dr-grp-shout-wrap');
        setHidden(shoutWrap, !g.shout);
        if (g.shout && shoutWrap) {
            shoutWrap.innerHTML = '' +
                '<div class="dr-pcard-title">SHOUT</div>' +
                '<div class="dr-grp-shout">' +
                    '<a class="dr-grp-shout-av" href="' + esc(withBase(g.shout.href || '/users')) + '" title="' + esc(g.shout.name) + '">' +
                        (g.shout.img
                            ? '<img src="' + esc(g.shout.img) + '" alt="' + esc(g.shout.name) + '" loading="lazy">'
                            : '<span class="dr-grp-member-fb">' + esc(((g.shout.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                    '</a>' +
                    '<div class="dr-grp-shout-main">' +
                        '<div class="dr-grp-shout-top">' +
                            '<a class="dr-grp-shout-name" href="' + esc(withBase(g.shout.href || '/users')) + '">' + esc(g.shout.name) + '</a>' +
                            (g.shout.date ? '<span class="dr-grp-shout-date">' + esc(g.shout.date) + '</span>' : '') +
                        '</div>' +
                        '<p class="dr-grp-shout-body">' + esc(g.shout.body) + '</p>' +
                    '</div>' +
                '</div>';
        }

        setText(d.getElementById('dr-grp-desc'), g.description || '');
        setHidden(d.getElementById('dr-grp-desc-wrap'), !g.description);

        const membersEl = d.getElementById('dr-grp-members');
        if (membersEl) {
            const html = (g.members || []).slice(0, 9).map((m) => '' +
                '<a class="dr-grp-member" href="' + esc(withBase(m.href || '/users')) + '" title="' + esc(m.name) + '">' +
                    (m.img
                        ? '<img src="' + esc(m.img) + '" alt="' + esc(m.name) + '" loading="lazy">'
                        : '<span class="dr-grp-member-fb">' + esc(((m.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                    '<span class="dr-grp-member-name">' + esc(m.name) +
                        (m.verified ? '<img class="dr-grp-member-verified" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '') +
                    '</span>' +
                '</a>'
            ).join('');
            if (membersEl.getAttribute('data-hash') !== html) {
                membersEl.innerHTML = html;
                membersEl.setAttribute('data-hash', html);
            }
        }
        setHidden(d.getElementById('dr-grp-members-wrap'), !(g.members || []).length);

        setText(d.getElementById('dr-grp-role'), g.role ? g.role + ' ' + (g.roleCount || '') : '');
        setHidden(d.getElementById('dr-grp-role'), !g.role);

        setText(d.getElementById('dr-grp-mpage'), g.memberPage || '');
        setHidden(d.getElementById('dr-grp-members-pager'), !g.memberPage);
        const mPrev = d.querySelector('#' + ID + ' [data-gpage="mp"]');
        const mNext = d.querySelector('#' + ID + ' [data-gpage="mn"]');
        if (mPrev) mPrev.disabled = !g.memberHasPrev;
        if (mNext) mNext.disabled = !g.memberHasNext;

        const postEl = d.getElementById('dr-grp-post');
        if (postEl) postEl.setAttribute('placeholder', g.wallPlaceholder || 'Say something...');
        const composerEl = d.querySelector('#' + ID + ' .dr-grp-wallbox');
        setHidden(composerEl, !g.hasWallComposer);
        const postsEl = d.getElementById('dr-grp-posts');
        if (postsEl) {
            const html = (g.wallPosts || []).map((p, i) => '' +
                '<div class="dr-grp-post">' +
                    '<a class="dr-grp-post-av" href="' + esc(withBase(p.href || '/users')) + '" title="' + esc(p.name) + '">' +
                        (p.img
                            ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">'
                            : '<span class="dr-grp-member-fb">' + esc(((p.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                    '</a>' +
                    '<div class="dr-grp-post-main">' +
                        '<div class="dr-grp-post-top">' +
                            '<a class="dr-grp-post-name" href="' + esc(withBase(p.href || '/users')) + '">' + esc(p.name) +
                                (p.verified ? '<img class="dr-grp-member-verified" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '') +
                            '</a>' +
                            (p.meta ? '<span class="dr-grp-post-meta">' + esc(p.meta) + '</span>' : '') +
                            '<button type="button" class="dr-grp-post-dots" data-gpost="' + i + '" title="Post options">&hellip;</button>' +
                        '</div>' +
                        '<p class="dr-grp-post-body">' + esc(p.body) + '</p>' +
                    '</div>' +
                '</div>'
            ).join('');
            if (postsEl.getAttribute('data-hash') !== html) {
                postsEl.innerHTML = html;
                postsEl.setAttribute('data-hash', html);
            }
        }

        setText(d.getElementById('dr-grp-wall-empty'),
            (g.wallPosts || []).length || !g.name
                ? ''
                : (g.wallEmpty || ' Nobody has said anything yet...'));
        setText(d.getElementById('dr-grp-wpage'), g.wallPage || '');
        setHidden(d.getElementById('dr-grp-wall-pager'), !g.wallPage);
        const wPrev = d.querySelector('#' + ID + ' [data-gpage="wp"]');
        const wNext = d.querySelector('#' + ID + ' [data-gpage="wn"]');
        if (wPrev) wPrev.disabled = !g.wallHasPrev;
        if (wNext) wNext.disabled = !g.wallHasNext;

        const gamesEl = d.getElementById('dr-grp-games');
        if (gamesEl) {
            const html = (g.gamesItems || []).length
                ? '<div class="dr-grp-games">' + (g.gamesItems || []).map((item) => '' +
                    '<a class="dr-grp-game" href="' + esc(withBase(item.href)) + '" title="' + esc(item.name) + '">' +
                        '<span class="dr-grp-game-img"><img src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy"></span>' +
                        '<span class="dr-grp-game-name">' + esc(item.name) + '</span>' +
                        (item.meta ? '<span class="dr-grp-game-visits">' + esc(item.meta) + '</span>' : '') +
                    '</a>'
                ).join('') + '</div>'
                : '<p class="dr-empty-note">' + esc(g.gamesEmpty || 'This group has not created any games yet.') + '</p>';
            if (gamesEl.getAttribute('data-hash') !== html) {
                gamesEl.innerHTML = html;
                gamesEl.setAttribute('data-hash', html);
            }
        }

        setText(d.getElementById('dr-grp-store-page'), g.storePage || '');
        setHidden(d.getElementById('dr-grp-store-pager'), !g.storeHasPager);

        const seeAllEl = d.getElementById('dr-grp-seeall');
        if (seeAllEl) {
            if (g.storeSeeAll) seeAllEl.href = withBase(g.storeSeeAll);
            setHidden(seeAllEl, !g.storeSeeAll);
        }

        const storeEl = d.getElementById('dr-grp-store');
        if (storeEl) {
            const html = (g.storeItems || []).length
                ? (g.storeItems || []).map((item) => '' +
                    '<a class="dr-grp-storecard" href="' + esc(withBase(item.href)) + '" title="' + esc(item.name) + '">' +
                        '<span class="dr-grp-store-img"><img src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy"></span>' +
                        '<span class="dr-grp-store-name">' + esc(item.name) + '</span>' +
                        (item.price ? '<span class="dr-grp-store-price"><span class="icon-robux-16x16"></span>' + esc(item.price) + '</span>' : '') +
                        (item.sales ? '<span class="dr-grp-store-sales">' + esc(item.sales) + ' sales</span>' : '') +
                    '</a>'
                ).join('')
                : '<p class="dr-empty-note">Nothing in the store yet.</p>';
            if (storeEl.getAttribute('data-hash') !== html) {
                storeEl.innerHTML = html;
                storeEl.setAttribute('data-hash', html);
            }
        }
    }

    let friendsHashDone = '';

    function friendsHashTab() {
        const h = String(location.hash || '').toLowerCase();
        if (h.indexOf('!followers') !== -1) return 'Followers';
        if (h.indexOf('!followings') !== -1) return 'Followings';
        if (h.indexOf('!friends') !== -1) return 'Friends';
        return '';
    }

    function applyFriendsHashTab() {
        const want = friendsHashTab();
        if (!want) return;
        const key = want + '|' + location.pathname;
        if (friendsHashDone === key) return;
        const tabs = Array.from(document.querySelectorAll('[class*="entry"]')).filter((el) =>
            !el.querySelector('[class*="entry"]') &&
            (el.textContent || '').replace(/\s+/g, ' ').trim() === want);
        const tab = tabs[0];
        if (!tab) return;
        if (/entryActive/.test(tab.className || '')) { friendsHashDone = key; return; }
        friendsHashDone = key;
        if (typeof clickSiteElement === 'function') clickSiteElement(tab);
        [250, 700, 1400].forEach((ms) => setTimeout(() => { if (!run.stopped) refresh(true); }, ms));
    }

    function scrapeFriendsPage() {
        const tabs = [];
        const seen = {};
        document.querySelectorAll('[class*="entry"]').forEach((el) => {
            const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!label || seen[label] || el.querySelector('[class*="entry"]')) return;
            seen[label] = true;
            tabs.push({ label, active: /entryActive/.test(el.className || '') });
        });

        const headingEl = document.querySelector('h2');
        let heading = headingEl ? headingEl.textContent.replace(/\s+/g, ' ').trim() : '';

        const resultsTextEl = document.querySelector('[class*="resultsText"]');
        const resultsText = resultsTextEl ? resultsTextEl.textContent.replace(/\s+/g, ' ').trim() : '';
        const keywordEl = document.querySelector('[class*="keyword"]');
        const keyword = keywordEl ? keywordEl.textContent.replace(/\s+/g, ' ').trim() : '';

        const countEl = document.querySelector('[class*="resultsCount"]');
        let count = countEl ? countEl.textContent.replace(/\s+/g, ' ').trim() : '';
        if (!count && headingEl) {
            const span = headingEl.querySelector('span');
            if (span) {
                count = span.textContent.trim();
                heading = heading.replace(count, '').replace(/\s+/g, ' ').trim();
            }
        }
        if (!heading && resultsText) heading = resultsText;

        const searchEl = document.querySelector('input[class*="searchInput"], input[placeholder="Search Players"]');
        let searchValue = searchEl ? (searchEl.value || '') : '';
        if (!searchValue) {
            const m = (location.search || '').match(/[?&]keyword=([^&]*)/i);
            if (m) {
                try { searchValue = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { searchValue = m[1]; }
            }
        }

        const noResults = /^0\s*[-\u2013]\s*0/i.test(count) ||
            /no results|no players|nothing found/i.test(resultsText);

        const pageText = (document.body && (document.body.innerText || document.body.textContent)) || '';
        const noFriends = /don'?t have any friends|do not have any friends|you have no friends|no friends yet|no followers|no followings|not following anyone|no users found|nobody here|nothing here|no one to show/i.test(pageText);

        const cards = [];
        const seenHref = {};
        const pushCard = (data) => {
            if (!data.href || seenHref[data.href]) return;
            if (!/\/users\/\d+/.test(data.href)) return;
            seenHref[data.href] = true;
            cards.push(data);
        };

        document.querySelectorAll('[class*="playerItem"], [class*="cardContainer"]').forEach((card) => {
            if (card.closest && card.closest('#' + ID)) return;
            const link = card.querySelector('a[class*="cardContent"], a[href*="/users/"]');
            if (!link) return;
            const img = card.querySelector('[class*="headshot"] img, img');
            const nameEl = card.querySelector('[class*="avatarName"]');
            const statusEl = card.querySelector('[class*="cardLabel"]');
            const actions = [];
            const seenAction = {};
            card.querySelectorAll('button[class*="cardBtn"], button[class*="buttonShared"], [class*="cardBtn"] button').forEach((btn) => {
                const label = (btn.textContent || '').replace(/\s+/g, ' ').trim();
                if (!label || seenAction[label.toLowerCase()]) return;
                seenAction[label.toLowerCase()] = true;
                actions.push(label);
            });

            pushCard({
                href: link.getAttribute('href') || '',
                img: imageUrl(img),
                name: nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : (img ? img.alt : ''),
                status: statusEl ? statusEl.textContent.replace(/\s+/g, ' ').trim() : '',
                online: !!card.querySelector('[class*="statusOnline"]') || /online/i.test(statusEl ? statusEl.textContent : ''),
                verified: !!card.querySelector('img[alt="Verified"]'),
                actions,
            });
        });

        let nodes = Array.from(document.querySelectorAll('[class*="friendCardWrapper"]'));
        if (!nodes.length) nodes = Array.from(document.querySelectorAll('[class*="friendCard"]'));
        nodes.forEach((card) => {
            if (card.closest && card.closest('#' + ID)) return;
            const link = card.querySelector('a[href*="/users/"]');
            const img = card.querySelector('img');
            const nameEl = card.querySelector('[class*="username"]');
            const actions = [];
            card.querySelectorAll('[class*="buttonShared"]').forEach((btn) => {
                const label = (btn.textContent || '').trim();
                if (label) actions.push(label);
            });

            pushCard({
                href: link ? link.getAttribute('href') : '',
                img: imageUrl(img),
                name: nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : (img ? img.alt : ''),
                status: '',
                online: false,
                verified: !!card.querySelector('img[alt="Verified"], img[src*="verified" i], img[src*="Verified"]'),
                actions,
            });
        });

        if (!cards.length) {
            document.querySelectorAll('a[href*="/users/"]').forEach((a) => {
                const href = a.getAttribute('href') || '';
                if (!/\/users\/\d+/.test(href)) return;
                if (!a.querySelector('img')) return;
                if (a.closest('nav, header, [class*="navBar"], [class*="navbar"], [class*="topBar"], [class*="topbar"]')) return;
                if (!a.closest('main, [class*="container"], [class*="content"]')) return;

                const img = a.querySelector('img');
                const nameEl = a.querySelector('[class*="userName"], [class*="username"], [class*="name"]');
                const text = (nameEl ? nameEl.textContent : a.textContent) || '';
                pushCard({
                    href,
                    img: imageUrl(img),
                    name: text.replace(/\s+/g, ' ').trim() || (img ? img.alt : ''),
                    status: '',
                    online: false,
                    verified: false,
                    actions: [],
                });
            });
        }

        const activeLabel = (tabs.find((t) => t.active) || {}).label || '';
        const normLabel = activeLabel.toLowerCase();
        let finalCards = cards;
        if (cards.length && tabs.length > 1) {
            if (/^friend requests?$/.test(normLabel)) {
                const req = cards.filter((c) => (c.actions || []).length > 0);
                if (req.length) finalCards = req;
            } else if (/^friends?$/.test(normLabel)) {
                const plain = cards.filter((c) => !(c.actions || []).length);
                if (plain.length) finalCards = plain;
            }
        }
        if (activeLabel && tabs.length > 1 && !keyword) {
            heading = activeLabel.toUpperCase();
            if (finalCards.length) count = '(' + finalCards.length + ')';
        }

        return { tabs, heading, count, cards: finalCards, resultsText, keyword, searchValue, noResults, noFriends };
    }

    let friendsRetryTimer = null;
    let friendsRetryAttempts = 0;

    function scheduleFriendsRetry() {
        if (friendsRetryTimer) return;
        if (friendsRetryAttempts >= 15) return;
        friendsRetryAttempts++;
        friendsRetryTimer = setTimeout(() => {
            friendsRetryTimer = null;
            if (state.pageKind === 'friends' && !run.stopped) refresh(true);
        }, 700);
    }

    function emptyTextFor(f) {
        const label = String((f && f.tabs || []).find((t) => t && t.active) || '').trim();
        const tab = (f && f.tabs || []).find((t) => t && t.active);
        const name = tab ? String(tab.label || '') : '';
        if (/request/i.test(name)) return 'No friend requests right now.';
        if (/follower/i.test(name) && !/following/i.test(name)) return 'No followers yet.';
        if (/following/i.test(name)) return 'Not following anyone yet.';
        if (/friend/i.test(name)) return "You don't have any friends yet - search a player above to add one.";
        return 'Nothing to show here yet.';
    }
    function renderFriendsPage() {
        const f = state.data.friendsPage || {};
        const d = document;

        setText(d.getElementById('dr-fr-heading'), f.heading || 'FRIEND REQUESTS');
        const countText = (f.count || '').trim();
        setText(d.getElementById('dr-fr-count'), /\d/.test(countText) ? countText : '');
        setHidden(d.getElementById('dr-fr-count'), !/\d/.test(countText));

        const searchEl = d.getElementById('dr-fr-search');
        if (searchEl && !searchEl.matches(':focus')) {
            const wanted = f.searchValue || '';
            if (searchEl.value !== wanted) searchEl.value = wanted;
        }

        const tabsEl = d.getElementById('dr-fr-tabs');
        if (tabsEl) {
            const html = (f.tabs || []).map((t) =>
                '<button type="button" class="dr-fr-tab' + (t.active ? ' dr-fr-tab-on' : '') + '" data-ftab="' + esc(t.label) + '">' +
                    esc(t.label) +
                '</button>'
            ).join('');
            if (tabsEl.getAttribute('data-hash') !== html) {
                tabsEl.innerHTML = html;
                tabsEl.setAttribute('data-hash', html);
            }
        }

        const gridEl = d.getElementById('dr-fr-grid');
        if (gridEl) {
            const html = (f.cards || []).length
                ? (f.cards || []).map((card, i) => '' +
                    '<div class="dr-fr-card">' +
                        '<a class="dr-fr-avatar' + (card.online ? ' dr-fr-avatar-on' : '') + '"' +
                            ' href="' + esc(withBase(card.href || '/users')) + '" title="' + esc(card.name) + '">' +
                            (card.img
                                ? '<img src="' + esc(card.img) + '" alt="' + esc(card.name) + '" loading="lazy">'
                                : '<span class="dr-fr-fb">' + esc(((card.name || '?').charAt(0) || '?').toUpperCase()) + '</span>') +
                            (card.online ? '<span class="dr-fr-dot"></span>' : '') +
                        '</a>' +
                        '<a class="dr-fr-name" href="' + esc(withBase(card.href || '/users')) + '">' + esc(card.name) +
                            (card.verified
                                ? '<img class="dr-verified-mini" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">'
                                : '') +
                        '</a>' +
                        (card.status ? '<span class="dr-fr-status' + (card.online ? ' dr-fr-status-on' : '') + '">' +
                            esc(card.status) + '</span>' : '') +
                        ((card.actions || []).length
                            ? '<div class="dr-fr-actions">' + (card.actions || []).map((label) =>
                                '<button type="button" class="dr-fr-action' + (/accept|add/i.test(label) ? ' dr-fr-action-good' : '') +
                                (/ignore|decline|remove|unfriend|cancel/i.test(label) ? ' dr-fr-action-bad' : '') +
                                '" data-fact="' + esc(label) + '" data-fcard="' + i + '">' + esc(label) + '</button>'
                            ).join('') + '</div>'
                            : '') +
                    '</div>'
                ).join('')
                : (f.noResults
                    ? '<p class="dr-empty-note">No players found for "' + esc(f.searchValue || '') + '".</p>'
                    : (f.noFriends || friendsRetryAttempts > 3
                        ? '<p class="dr-empty-note">' + esc(emptyTextFor(f)) + '</p>'
                        : '<p class="dr-empty-note"><span class="dr-av-spinner"></span> Loading...</p>'));

            if (!(f.cards || []).length && !f.noResults && !f.noFriends && friendsRetryAttempts <= 3) scheduleFriendsRetry();
            else friendsRetryAttempts = 0;
            if (gridEl.getAttribute('data-hash') !== html) {
                gridEl.innerHTML = html;
                gridEl.setAttribute('data-hash', html);
            }
        }
    }