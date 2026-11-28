/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    const AV_SUBMENUS = {
        Clothing: [
            { label: 'Accessories', items: ['Hat', 'Hair', 'Face', 'Neck', 'Shoulders', 'Front', 'Back', 'Waist'] },
            { label: 'Clothes', items: ['Shirts', 'Pants', 'T-Shirts'] },
            { label: 'Gear', items: ['Gear'] },
        ],
        Body: [
            { label: '', items: ['Skin Tone', 'Packages', 'Face', 'Head', 'Torso', 'Left Arms', 'Right Arms', 'Left Legs', 'Right Legs'] },
        ],
        Animations: [
            { label: '', items: ['Walk', 'Run', 'Fall', 'Jump', 'Swim', 'Climb', 'Idle', 'Emotes'] },
        ],
    };

    function siteAvatarTabs() {
        return Array.from(document.querySelectorAll('[class*="vTabLabel"]'));
    }

    function avatarTabText(el) {
        if (!el) return '';
        const inner = el.querySelector('[class*="tabTitleText"]');
        return ((inner ? inner.textContent : el.textContent) || '').replace(/\s+/g, ' ').trim();
    }

    function findSiteAvatarTab(label) {
        const want = String(label || '').trim();
        if (!want) return null;
        const tabs = siteAvatarTabs();
        for (let i = 0; i < tabs.length; i++) if (avatarTabText(tabs[i]) === want) return tabs[i];
        return null;
    }

    function normLabel(v) {
        return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function findSiteAvatarSub(label, loose) {
        const want = normLabel(label);
        if (!want) return null;

        const own = (n) => !!(n.closest && n.closest('#' + ID));

        let nodes = Array.from(document.querySelectorAll(
            '[class*="submenuButton"], [class*="subMenuItem"], ' +
            '[class*="submenu"] button, [class*="submenu"] a'
        )).filter((n) => !own(n));
        if (loose) {
            nodes = nodes.concat(Array.from(document.querySelectorAll(
                '[class*="categoryButton"], [class*="categoryItem"], ' +
                '[class*="category"] button, [class*="category"] span'
            )).filter((n) => !own(n)));
        }

        for (let i = 0; i < nodes.length; i++) {
            if (normLabel(nodes[i].textContent) === want) return nodes[i];
        }
        if (loose) {
            for (let i = 0; i < nodes.length; i++) {
                const t = normLabel(nodes[i].textContent);
                if (t && t.indexOf(want) !== -1) return nodes[i];
            }
        }
        return null;
    }

    function closeAvatarMenus() {
        state.avatarPin = '';
        const wraps = document.querySelectorAll('.dr-av-tabwrap.dr-av-open');
        for (let i = 0; i < wraps.length; i++) wraps[i].classList.remove('dr-av-open');
    }

    function openAvatarMenu(label) {
        state.avatarPin = label || '';
        const wraps = document.querySelectorAll('.dr-av-tabwrap');
        for (let i = 0; i < wraps.length; i++) {
            const btn = wraps[i].querySelector('[data-atab]');
            const on = !!btn && btn.getAttribute('data-atab') === label;
            wraps[i].classList.toggle('dr-av-open', on);
        }
        positionAvatarMenu(label);
    }

    function positionAvatarMenu(label) {
        if (!label) return;
        const wraps = document.querySelectorAll('.dr-av-tabwrap');
        for (let i = 0; i < wraps.length; i++) {
            const btn = wraps[i].querySelector('[data-atab]');
            if (!btn || btn.getAttribute('data-atab') !== label) continue;

            const panel = wraps[i].querySelector('.dr-av-submenu');
            if (!panel) return;

            panel.classList.remove('dr-av-submenu-right');
            let rect = null;
            try { rect = panel.getBoundingClientRect(); } catch (e) { rect = null; }
            if (rect && rect.right > (window.innerWidth || 0) - 16) {
                panel.classList.add('dr-av-submenu-right');
            }
            return;
        }
    }

    function setAvatarMenusBusy(on) {
        const menus = document.querySelectorAll('.dr-av-submenu');
        for (let i = 0; i < menus.length; i++) menus[i].classList.toggle('dr-av-busy', !!on);
    }

    function applyAvatarSub(tabLabel, label) {
        const tabEl = findSiteAvatarTab(tabLabel);
        if (tabEl) {
            hoverSiteElement(tabEl);
            if (/vTabUnselected/.test(tabEl.className || '')) clickSiteElement(tabEl);
        }
        setAvatarMenusBusy(true);

        let tries = 0;
        const step = () => {
            if (run.stopped) { setAvatarMenusBusy(false); return; }
            tries++;

            let hit = findSiteAvatarSub(label, false);
            if (!hit && tries > 3) hit = findSiteAvatarSub(label, true);

            if (hit) {
                hoverSiteElement(hit);
                clickSiteElement(hit);
                setAvatarMenusBusy(false);
                closeAvatarMenus();
                setTimeout(() => { if (!run.stopped) refresh(true); }, 220);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 900);
                return;
            }

            if (tries >= 20) {
                setAvatarMenusBusy(false);
                if (!run.stopped) refresh(true);
                return;
            }
            setTimeout(step, 80);
        };
        step();
    }

    function siteAdvancedLink() {
        return document.querySelector(
            'a[class*="advancedLink"], button[class*="advancedLink"], [class*="advancedLink"]'
        );
    }

    function siteSkinToneModal() {
        const nodes = document.querySelectorAll('[class*="modalContent"]');
        for (let i = 0; i < nodes.length; i++) {
            if (nodes[i].closest && nodes[i].closest('#' + ID)) continue;
            if (/skin tone/i.test(nodes[i].textContent || '')) return nodes[i];
        }
        return null;
    }

    function openAdvancedSkinTone() {
        const link = siteAdvancedLink();
        if (!link) return false;

        hoverSiteElement(link);
        clickSiteElement(link);

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            const modal = siteSkinToneModal();
            if (modal) {
                renderToneModal(modal);
                return;
            }
            tries++;
            if (tries === 4 && link.parentElement) clickSiteElement(link.parentElement);
            if (tries === 8) clickSiteAncestors(link);
            if (tries >= 16) return;
            setTimeout(step, 90);
        };
        setTimeout(step, 90);
        return true;
    }

    function scrapeToneModal(modal) {
        const titleEl = modal.querySelector('[class*="modalHeaderText"], h5, h3');
        const parts = [];
        modal.querySelectorAll('[class*="optionContainer"]').forEach((row) => {
            const input = row.querySelector('input[type="radio"]');
            const label = row.querySelector('label');
            if (!input || !label) return;
            parts.push({
                id: input.id || '',
                label: (label.textContent || '').trim(),
                checked: !!input.checked,
            });
        });

        const colors = [];
        modal.querySelectorAll('[class*="bodyColor"]').forEach((span) => {
            const m = (span.getAttribute('style') || '').match(/background(?:-color)?:\s*([^;]+)/i);
            colors.push({
                color: m ? m[1].trim() : '',
                selected: /(^|\s)selected(\s|$)/.test(span.className || ''),
            });
        });

        const doneBtn = modal.querySelector('[class*="modalFooter"] button');
        return {
            title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Skin Tone by Body Parts',
            parts, colors,
            done: doneBtn ? doneBtn.textContent.trim() : 'Done',
        };
    }

    function tonePartsMarkup(parts) {
        return parts.map((p, i) =>
            '<button type="button" class="dr-tone-part' + (p.checked ? ' dr-tone-part-on' : '') + '"' +
                ' data-tone-part="' + i + '">' + esc(p.label) + '</button>'
        ).join('');
    }

    function toneColorsMarkup(colors) {
        return colors.map((c, i) =>
            '<button type="button" class="dr-tone-color' + (c.selected ? ' dr-tone-color-on' : '') + '"' +
                ' data-body-color="' + i + '" style="background:' + esc(c.color) + '"' +
                ' title="Colour ' + (i + 1) + '"></button>'
        ).join('');
    }

    function clickSiteTonePart(id) {
        if (!id) return;
        const input = document.getElementById(id);
        const label = input ? document.querySelector('label[for="' + id + '"]') : null;
        if (label) {
            hoverSiteElement(label);
            clickSiteElement(label);
        }
        if (input) {
            try { input.click(); } catch (e) { }
        }
    }

    function clickSiteToneColor(index) {
        const modal = siteSkinToneModal();
        if (!modal) return;
        const colors = modal.querySelectorAll('[class*="bodyColor"]');
        const target = colors[index];
        if (target) {
            hoverSiteElement(target);
            clickSiteElement(target);
        }
    }

    function closeToneModal(commit, modal) {
        const el = document.getElementById('dr-tone-modal');
        if (el) el.remove();

        if (commit && modal && document.body.contains(modal)) {
            const done = Array.from(modal.querySelectorAll('button'))
                .find((b) => /done|save|close/i.test((b.textContent || '').trim()));
            if (done) { try { done.click(); } catch (e) { } }
        }
        if (!run.stopped) {
            setTimeout(() => { if (!run.stopped) refresh(true); }, 150);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
        }
    }

    function renderToneModal(modal) {
        const overlay = document.getElementById(ID);
        if (!overlay) return;

        let data = scrapeToneModal(modal);
        if (!data.colors.length) {
            enterNativeToneMode(modal);
            return;
        }

        const old = document.getElementById('dr-tone-modal');
        if (old) old.remove();

        const el = document.createElement('div');
        el.id = 'dr-tone-modal';
        el.className = 'dr-tone-modal';
        el.innerHTML = '' +
            '<div class="dr-tone-dialog" role="dialog" aria-modal="true" aria-label="' + esc(data.title) + '">' +
                '<div class="dr-tone-head">' +
                    '<h3 class="dr-tone-title">' + esc(data.title) + '</h3>' +
                    '<button type="button" class="dr-tone-x" data-tone-close="1" aria-label="Close">&times;</button>' +
                '</div>' +
                '<div class="dr-tone-body">' +
                    '<div class="dr-tone-parts">' + tonePartsMarkup(data.parts) + '</div>' +
                    '<div class="dr-tone-colors">' + toneColorsMarkup(data.colors) + '</div>' +
                '</div>' +
                '<div class="dr-tone-foot">' +
                    '<button type="button" class="dr-buy dr-tone-done" data-tone-close="1">' + esc(data.done) + '</button>' +
                '</div>' +
            '</div>';
        overlay.appendChild(el);

        const sync = () => {
            if (!document.body.contains(modal)) { closeToneModal(false, null); return; }
            const next = scrapeToneModal(modal);
            data = next;
            const partsEl = el.querySelector('.dr-tone-parts');
            const colorsEl = el.querySelector('.dr-tone-colors');
            if (partsEl) partsEl.innerHTML = tonePartsMarkup(next.parts);
            if (colorsEl) colorsEl.innerHTML = toneColorsMarkup(next.colors);
            const titleEl = el.querySelector('.dr-tone-title');
            if (titleEl) titleEl.textContent = next.title;
        };

        el.addEventListener('click', (e) => {
            if (e.target === el) { closeToneModal(true, modal); return; }

            if (e.target.closest('[data-tone-close]')) {
                closeToneModal(true, modal);
                return;
            }

            const partBtn = e.target.closest('[data-tone-part]');
            if (partBtn) {
                const idx = parseInt(partBtn.getAttribute('data-tone-part'), 10) || 0;
                const part = data.parts[idx];
                el.querySelectorAll('.dr-tone-part').forEach((b) => {
                    b.classList.toggle('dr-tone-part-on', b === partBtn);
                });
                if (part) clickSiteTonePart(part.id);
                setTimeout(sync, 180);
                return;
            }

            const colorBtn = e.target.closest('[data-body-color]');
            if (colorBtn) {
                const idx = parseInt(colorBtn.getAttribute('data-body-color'), 10) || 0;
                el.querySelectorAll('.dr-tone-color').forEach((b) => {
                    b.classList.toggle('dr-tone-color-on', b === colorBtn);
                });
                clickSiteToneColor(idx);
                setTimeout(sync, 320);
            }
        });

        const timer = setInterval(() => {
            if (run.stopped) { clearInterval(timer); return; }
            if (!document.body.contains(modal) || !document.getElementById('dr-tone-modal')) {
                clearInterval(timer);
                return;
            }
            sync();
        }, 600);
    }

    function siteOutfitButton() {
        const btns = document.querySelectorAll('button');
        for (let i = 0; i < btns.length; i++) {
            if (btns[i].closest && btns[i].closest('#' + ID)) continue;
            if (!/create new outfit/i.test(btns[i].textContent || '')) continue;
            return btns[i];
        }
        return null;
    }

    function siteOutfitModal() {
        const nodes = document.querySelectorAll('[class*="modalContent"]');
        for (let i = 0; i < nodes.length; i++) {
            if (nodes[i].closest && nodes[i].closest('#' + ID)) continue;
            if (!/create new outfit/i.test(nodes[i].textContent || '')) continue;
            if (!nodes[i].querySelector('input')) continue;
            return nodes[i];
        }
        return null;
    }

    function closeOutfitModal(commit, modal) {
        const el = document.getElementById('dr-outfit-modal');
        const input = el ? el.querySelector('#dr-outfit-input') : null;
        const name = input ? String(input.value || '').slice(0, 25) : '';

        if (modal && document.body.contains(modal)) {
            if (commit) {
                const siteInput = modal.querySelector(
                    'input[class*="inputTextStyle"], input[class*="inputStyle"], input[type="text"], input'
                );
                if (siteInput) {
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    try {
                        setter.call(siteInput, name);
                        siteInput.dispatchEvent(new Event('input', { bubbles: true }));
                        siteInput.dispatchEvent(new Event('change', { bubbles: true }));
                    } catch (e) { siteInput.value = name; }
                }
                const create = Array.from(modal.querySelectorAll('button'))
                    .find((b) => /create|done|save/i.test((b.textContent || '').trim()));
                if (create) { try { create.click(); } catch (e) { } }
            } else {
                const cancel = Array.from(modal.querySelectorAll('button'))
                    .find((b) => /cancel|close/i.test((b.textContent || '').trim()));
                if (cancel) { try { cancel.click(); } catch (e) { } }
            }
        }

        if (el) el.remove();
        if (!run.stopped) {
            setTimeout(() => { if (!run.stopped) refresh(true); }, 220);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 900);
        }
    }

    function renderOutfitModal(modal) {
        const overlay = document.getElementById(ID);
        if (!overlay) return;

        const titleEl = modal.querySelector('[class*="modalHeaderText"], h5, h3');
        const msgEl = modal.querySelector('[class*="modalBody"] p');
        const inputEl = modal.querySelector('input');
        const footerBtns = Array.from(modal.querySelectorAll('[class*="modalFooter"] button'));

        const title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Create New Outfit';
        const message = msgEl
            ? msgEl.textContent.replace(/\s+/g, ' ').trim()
            : "An outfit will be created from your avatar's current appearance";
        const placeholder = (inputEl && inputEl.getAttribute('placeholder')) || 'Name your outfit';
        const maxlength = (inputEl && inputEl.getAttribute('maxlength')) || '25';
        const createLabel = ((footerBtns.find((b) => /create|done|save/i.test(b.textContent || '')) || {})
            .textContent || 'Create').trim();
        const cancelLabel = ((footerBtns.find((b) => /cancel|close/i.test(b.textContent || '')) || {})
            .textContent || 'Cancel').trim();

        const old = document.getElementById('dr-outfit-modal');
        if (old) old.remove();

        const el = document.createElement('div');
        el.id = 'dr-outfit-modal';
        el.className = 'dr-tone-modal';
        el.innerHTML = '' +
            '<div class="dr-tone-dialog" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
                '<div class="dr-tone-head">' +
                    '<h3 class="dr-tone-title">' + esc(title) + '</h3>' +
                    '<button type="button" class="dr-tone-x" data-of-close="1" aria-label="Close">&times;</button>' +
                '</div>' +
                '<div class="dr-outfit-body">' +
                    '<p class="dr-outfit-msg">' + esc(message) + '</p>' +
                    '<input id="dr-outfit-input" class="dr-outfit-input" type="text"' +
                        ' maxlength="' + esc(maxlength) + '" placeholder="' + esc(placeholder) + '"' +
                        ' autocomplete="off" spellcheck="false">' +
                '</div>' +
                '<div class="dr-tone-foot">' +
                    '<button type="button" class="dr-ghost dr-outfit-cancel" data-of-close="1">' + esc(cancelLabel) + '</button>' +
                    '<button type="button" class="dr-buy dr-outfit-create" data-of-create="1">' + esc(createLabel) + '</button>' +
                '</div>' +
            '</div>';
        overlay.appendChild(el);

        const input = el.querySelector('#dr-outfit-input');
        if (input) {
            try { input.focus(); } catch (e) { }
            input.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter') { ev.preventDefault(); closeOutfitModal(true, modal); }
                else if (ev.key === 'Escape') { ev.preventDefault(); closeOutfitModal(false, modal); }
            });
        }

        el.addEventListener('click', (ev) => {
            if (ev.target === el) { closeOutfitModal(false, modal); return; }
            if (ev.target.closest('[data-of-create]')) { closeOutfitModal(true, modal); return; }
            if (ev.target.closest('[data-of-close]')) { closeOutfitModal(false, modal); }
        });

        const timer = setInterval(() => {
            if (run.stopped) { clearInterval(timer); return; }
            if (!document.body.contains(modal)) {
                clearInterval(timer);
                const mine = document.getElementById('dr-outfit-modal');
                if (mine) mine.remove();
                if (!run.stopped) refresh(true);
            }
        }, 500);
    }

    function openCreateOutfit() {
        const btn = siteOutfitButton();
        if (btn) {
            hoverSiteElement(btn);
            clickSiteElement(btn);
        }

        let tries = 0;
        const step = () => {
            if (run.stopped) return;
            const modal = siteOutfitModal();
            if (modal) { renderOutfitModal(modal); return; }
            tries++;
            if (tries >= 18) return;
            setTimeout(step, 90);
        };
        setTimeout(step, 90);
    }

    function enterNativeToneMode(modal) {
        const overlay = document.getElementById(ID);
        if (!overlay) return;

        if (!document.getElementById('dr-tone-style')) {
            const st = document.createElement('style');
            st.id = 'dr-tone-style';
            st.textContent = '.dr-native-hint{position:fixed;top:18px;left:50%;transform:translateX(-50%);'
                + 'z-index:2147483647;background:#0f1013;border:1px solid rgba(255,255,255,.12);'
                + 'border-radius:12px;color:#e7ecf5;font:13px/1.4 "Segoe UI",sans-serif;'
                + 'padding:12px 16px;display:flex;gap:10px;align-items:center;'
                + 'box-shadow:0 12px 30px rgba(0,0,0,.7);max-width:96vw}'
                + '.dr-native-hint b{color:var(--dr-accent, #5bc0de)}'
                + '.dr-native-hint span{max-width:440px;color:#a9b3c2}'
                + '.dr-native-hint button{background:var(--dr-accent, #5bc0de);border:0;color:#08131a;'
                + 'border-radius:8px;padding:7px 14px;font-weight:800;cursor:pointer;font-family:inherit}';
            document.head.appendChild(st);
        }

        const prevDisplay = overlay.style.display;
        overlay.style.display = 'none';

        const old = document.getElementById('dr-tone-hint');
        if (old) old.remove();

        const hint = document.createElement('div');
        hint.id = 'dr-tone-hint';
        hint.className = 'dr-native-hint';
        hint.innerHTML = '<b>Skin tone</b>' +
            '<span>Pick the body parts and colours on the real page, then press Done.</span>' +
            '<button type="button">Close</button>';
        document.body.appendChild(hint);

        let finished = false;
        const timer = setInterval(() => {
            if (run.stopped) { restore(); return; }
            if (!document.body.contains(modal)) {
                setTimeout(restore, 250);
            }
        }, 250);

        function restore() {
            if (finished) return;
            finished = true;
            clearInterval(timer);
            const h = document.getElementById('dr-tone-hint');
            if (h) h.remove();
            overlay.style.display = prevDisplay || '';
            if (!run.stopped) {
                setTimeout(() => { if (!run.stopped) refresh(true); }, 120);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
            }
        }

        hint.querySelector('button').addEventListener('click', () => {
            const done = Array.from(modal.querySelectorAll('button'))
                .find((b) => /done|save|close/i.test((b.textContent || '').trim()));
            if (done) { try { done.click(); } catch (e) { } }
            setTimeout(restore, 200);
        });
    }

    function siteAvatarEmpty() {
        const own = (el) => !!(el && el.closest && el.closest('#' + ID));

        const markers = document.querySelectorAll(
            '[class*="emptyState"], [class*="emptyContainer"], [class*="noItems"], ' +
            '[class*="itemGrid"] [class*="empty"], [class*="itemsContainer"] [class*="empty"], ' +
            '[class*="avatarListContainer"] [class*="section-content-off"]'
        );
        for (let i = 0; i < markers.length; i++) {
            if (own(markers[i])) continue;
            if ((markers[i].textContent || '').trim()) return true;
        }

        const grids = document.querySelectorAll(
            '[class*="itemGrid"], [class*="avatarItemGrid"], [class*="itemsGrid"], [class*="avatarListContainer"]'
        );
        for (let i = 0; i < grids.length; i++) {
            if (own(grids[i])) continue;
            if (/no items|nothing here|don't own|do not own|no results|is empty/i.test(grids[i].textContent || '')) {
                return true;
            }
        }
        return false;
    }

    function siteAvatarEmptyText() {
        const el = document.querySelector(
            '[class*="avatarListContainer"] [class*="section-content-off"], [class*="section-content-off"]'
        );
        if (!el || (el.closest && el.closest('#' + ID))) return '';
        const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
        return text.length && text.length < 120 ? text : '';
    }

    let avatarRetryTimer = null;
    let avatarRetryAttempts = 0;

    function scheduleAvatarRetry() {
        if (avatarRetryTimer) return;
        if (state.pageKind !== 'avatar' || run.stopped) return;
        if (siteAvatarEmpty()) { avatarRetryAttempts = 0; return; }
        if (avatarRetryAttempts >= 1200) return;

        avatarRetryAttempts++;
        const delay = avatarRetryAttempts < 20 ? 550 : 1600;
        avatarRetryTimer = setTimeout(() => {
            avatarRetryTimer = null;
            if (state.pageKind === 'avatar' && !run.stopped) refresh(true);
        }, delay);
    }

    function applyAvatarTone(index) {
        state.avatarTone = { index: index, until: Date.now() + 4000 };

        const pills = () => document.querySelectorAll('[class*="skinTonePill"]');
        const activeIndex = () => {
            const nodes = pills();
            for (let i = 0; i < nodes.length; i++) {
                if (/(^|\s)active(\s|$)/.test(nodes[i].className || '')) return i;
            }
            return -1;
        };
        const thumb = () => {
            const el = document.querySelector('[class*="avatarThumbContainer"] img');
            return el ? (el.currentSrc || el.src || '') : '';
        };

        const target = pills()[index];
        const startThumb = thumb();
        if (target) {
            hoverSiteElement(target);
            clickSiteElement(target);
        } else {
            state.avatarTone = { index: -1, until: 0 };
            return;
        }

        const started = Date.now();
        const step = () => {
            if (run.stopped) return;
            const thumbNow = thumb();
            const applied = activeIndex() === index ||
                (!!startThumb && !!thumbNow && thumbNow !== startThumb);

            if (applied || Date.now() - started > 2600) {
                state.avatarTone = { index: -1, until: 0 };
                if (!run.stopped) refresh(true);
                return;
            }
            setTimeout(step, 110);
        };
        setTimeout(step, 110);
    }

    function applyAvatarTab(label) {
        state.avatarTab = { label: label, until: Date.now() + 3500 };

        const siteTab = findSiteAvatarTab(label);
        if (siteTab) {
            hoverSiteElement(siteTab);
            clickSiteElement(siteTab);
        }

        const cardsNow = () => document.querySelectorAll('[class*="avatarCardWrapper"]').length;
        const crumbNow = () => {
            const el = document.querySelector('[class*="skinTonesHeader"] span');
            if (el) return (el.textContent || '').trim();
            const spans = document.querySelectorAll('span');
            for (let i = 0; i < spans.length; i++) {
                const t = (spans[i].textContent || '').replace(/\s+/g, ' ').trim();
                if (t && t.indexOf('>') !== -1 && t.length < 40) return t;
            }
            return '';
        };

        const startCards = cardsNow();
        const startCrumb = crumbNow();
        const started = Date.now();

        const step = () => {
            if (run.stopped) return;

            const tab = findSiteAvatarTab(label);
            const selected = !!tab && !/vTabUnselected/.test(tab.className || '');
            const changed = cardsNow() !== startCards || crumbNow() !== startCrumb;

            if (selected || changed || Date.now() - started > 2400) {
                state.avatarTab = { label: '', until: 0 };
                if (!run.stopped) refresh(true);
                return;
            }
            setTimeout(step, 110);
        };
        setTimeout(step, 110);
    }

    function resetAvatarVisit() {
        state.avatarPin = '';
        state.avatarSub = null;
        state.avKickTried = false;
        state.avatarTone = { index: -1, until: 0 };
        state.avatarTab = { label: '', until: 0 };
        avatarRetryAttempts = 0;
        if (avatarRetryTimer) {
            clearTimeout(avatarRetryTimer);
            avatarRetryTimer = null;
        }
    }

    function scrapeAvatarPage() {
        const titleEl = document.querySelector('[class*="avatarHeaderText"]');
        const title = titleEl ? titleEl.textContent.trim() : 'Avatar Editor';

        const noteEl = document.querySelector('[class*="avatarHeader"] span');
        const note = noteEl ? noteEl.textContent.replace(/\s+/g, ' ').trim() : '';
        const moreEl = document.querySelector('button[class*="moreBut"]');

        const previewEl = document.querySelector('[class*="avatarThumbContainer"] img');
        const threeDEl = document.querySelector('button[class*="thumbnail3DButton"]');

        const rigs = [];
        document.querySelectorAll('input[name="avatarType"]').forEach((input) => {
            const label = document.querySelector('label[for="' + input.id + '"]');
            rigs.push({
                value: input.value,
                label: label ? label.textContent.trim() : input.value,
                checked: !!input.checked,
            });
        });

        const activeRig = ((rigs.find ? rigs.find((r) => r.checked) : null) || {}).value || '';

        const sliders = [];
        const seenSlider = {};
        document.querySelectorAll('[class*="scalingContainer"] [class*="justify-content-between"]').forEach((row) => {
            const spans = row.querySelectorAll('span');
            if (spans.length < 2) return;
            const label = spans[0].textContent.trim();
            if (!label || seenSlider[label]) return;
            seenSlider[label] = true;

            const next = row.nextElementSibling;
            const input = next && /sliderInput/.test(next.className || '') ? next : null;
            sliders.push({
                label,
                value: spans[1].textContent.trim(),
                min: input ? (input.getAttribute('min') || '0') : '0',
                max: input ? (input.getAttribute('max') || '1') : '1',
                step: input ? (input.getAttribute('step') || '0.05') : '0.05',
                val: input ? (input.value || '0') : '0',
                pct: input && input.style ? (input.style.getPropertyValue('--progress') || '0%') : '0%',
                disabled: !!input && (input.disabled || /(^|\s)disabled(\s|$)/.test(input.className || '')),
            });
        });

        const redraws = [];
        document.querySelectorAll('button[class*="redrawBtn"]').forEach((btn) => {
            const label = (btn.textContent || '').trim();
            if (label) redraws.push(label);
        });

        const tabs = [];
        const seenTab = {};
        document.querySelectorAll('[class*="vTabLabel"]').forEach((el) => {
            const titleSpan = el.querySelector('[class*="tabTitleText"]');
            const label = (titleSpan ? titleSpan.textContent : el.textContent) || '';
            const clean = label.replace(/\s+/g, ' ').trim();
            if (!clean || seenTab[clean]) return;
            seenTab[clean] = true;
            tabs.push({ label: clean, active: !/vTabUnselected/.test(el.className || '') });
        });

        let crumb = '';
        document.querySelectorAll('span').forEach((s) => {
            const text = (s.textContent || '').replace(/\s+/g, ' ').trim();
            if (!crumb && text.indexOf('>') !== -1 && text.length < 40) crumb = text;
        });

        const submenu = [];
        const seenSub = {};
        document.querySelectorAll('[class*="submenuButton"], [class*="subMenuItem"]').forEach((el) => {
            const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!label || seenSub[label]) return;
            seenSub[label] = true;
            submenu.push({ label, active: /active|selected/i.test(el.className || '') });
        });

        const outfits = [];
        document.querySelectorAll('[class*="outfitsContainer"] [class*="avatarCardWrapper"]').forEach((card) => {
            const img = card.querySelector('img');
            const nameEl = card.querySelector('[class*="avatarCardItemLink"] span') || card.querySelector('[class*="avatarCardItemLink"]');
            const buttons = [];
            card.querySelectorAll('[class*="settingBtnStyle"]').forEach((b) => {
                const t = (b.textContent || '').trim();
                if (t) buttons.push(t);
            });
            const dateEl = card.querySelector('[class*="settingsContainer"] span');
            outfits.push({
                img: imageUrl(img),
                name: nameEl ? nameEl.textContent.trim() : (img ? img.alt : ''),
                date: dateEl ? dateEl.textContent.trim() : '',
                buttons,
            });
        });

        const newOutfitEl = document.querySelector('button[class*="newContinueButton"]');
        const newOutfit = newOutfitEl && /outfit/i.test(newOutfitEl.textContent || '') ? newOutfitEl.textContent.trim() : 'Create New Outfit';

        const skinTones = [];
        document.querySelectorAll('[class*="skinTonePill"]').forEach((pill) => {
            if (pill.closest && pill.closest('#' + ID)) return;
            const color = (pill.getAttribute('style') || '').match(/background(?:-color)?:\s*([^;]+)/i);
            if (!color) return;
            skinTones.push({
                color: color[1].trim(),
                active: /(^|\s)active(\s|$)/.test(pill.className || ''),
            });
        });

        const advancedEl = document.querySelector('a[class*="advancedLink"], button[class*="advancedLink"]');
        const hasAdvanced = !!advancedEl;

        const TONES_LABEL = document.querySelector('[class*="skinTonesHeader"] span');

        const items = [];
        const seenItem = {};

        let itemCards = Array.from(document.querySelectorAll('[class*="avatarCardWrapper"]'));
        if (!itemCards.length) itemCards = Array.from(document.querySelectorAll('[class*="avatarCard"]'));
        if (!itemCards.length) {
            itemCards = Array.from(document.querySelectorAll('a[href*="/catalog/"]'))
                .filter((a) => !(a.closest && a.closest('#' + ID)) &&
                    !(a.closest && a.closest('nav, header')) &&
                    !!a.querySelector('img'))
                .map((a) => (a.parentElement && a.parentElement.querySelectorAll('a[href*="/catalog/"]').length === 1
                    ? a.parentElement : a));
        }

        itemCards.forEach((card) => {
            if (card.closest && card.closest('#' + ID)) return;

            const link = card.matches && card.matches('a[href*="/catalog/"]')
                ? card
                : card.querySelector('a[href*="/catalog/"]');
            const img = card.querySelector('img');
            if (!img) return;

            const href = link ? (link.getAttribute('href') || '') : '';
            const nameEl = card.querySelector('[class*="avatarCardItemLink"] span') || card.querySelector('[class*="avatarCardItemLink"]');
            const name = nameEl ? nameEl.textContent.trim() : (img.getAttribute('alt') || '');

            const key = (href || img.src) + '|' + name;
            if (seenItem[key]) return;
            seenItem[key] = true;

            const badgeEl = card.querySelector('[class*="icon-labels"]');
            let badge = '';
            if (badgeEl) badge = /LimitedUnique/i.test(badgeEl.className || '') ? 'LimitedUnique' : 'Limited';

            const equipped = !!card.querySelector('[class*="avatarCardEquipped"]');

            items.push({
                href,
                img: imageUrl(img),
                name,
                badge,
                equipped,
            });
        });

        const subGroups = [];
        const readGroups = (root) => {
            const groups = [];
            let current = null;
            Array.from(root.children).forEach((node) => {
                const cls = node.className || '';
                if (/submenuNestLabel/i.test(cls)) {
                    const label = (node.textContent || '').replace(/\s+/g, ' ').trim();
                    current = label ? { label, items: [] } : null;
                    if (current) groups.push(current);
                } else if (/submenuNestButtons/i.test(cls) && current) {
                    node.querySelectorAll('[class*="submenuButton"], [class*="submenuItem"]').forEach((b) => {
                        const text = (b.textContent || '').replace(/\s+/g, ' ').trim();
                        if (text && current.items.indexOf(text) === -1) current.items.push(text);
                    });
                }
            });
            return groups.filter((g) => g.items.length);
        };

        document.querySelectorAll('[class*="submenuNestedGrid"]').forEach((grid) => {
            if (grid.closest && grid.closest('#' + ID)) return;
            readGroups(grid).forEach((g) => subGroups.push(g));
        });

        const loadMoreEl = document.querySelector('button[class*="loadMoreBtn"]');
        const loadMore = loadMoreEl ? (loadMoreEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
        const canLoadMore = !!loadMoreEl && !loadMoreEl.disabled &&
            !/disabled/i.test(loadMoreEl.className || '');

        return {
            title, note, activeRig,
            getMore: moreEl ? moreEl.textContent.trim() : 'Get More',
            preview: imageUrl(previewEl),
            threeD: threeDEl ? threeDEl.textContent.trim() : '3D',
            rigs, sliders,
            redraws,
            tabs, submenu, subGroups, crumb, items, outfits, newOutfit,
            skinTones, hasAdvanced,
            loadMore, canLoadMore,
            tonesLabel: TONES_LABEL ? TONES_LABEL.textContent.replace(/\s+/g, ' ').trim() : '',
        };
    }

    function avatarLoadMore() {
        const btn = document.querySelector('button[class*="loadMoreBtn"]');

        const list = (state.data && state.data.avatar && state.data.avatar.items) || [];
        state.avatarPage = Math.max(0, Math.ceil(list.length / 25));

        if (!btn) {
            if (!run.stopped) refresh(true);
            return false;
        }

        hoverSiteElement(btn);
        clickSiteElement(btn);

        setTimeout(() => { if (!run.stopped) refresh(true); }, 450);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 1100);
        return true;
    }

    function renderAvatarPage() {
        const a = state.data.avatar || {};
        const d = document;

        setText(d.getElementById('dr-av-title'), a.title || 'Avatar Editor');
        setText(d.getElementById('dr-av-note'), a.note || 'Explore the catalog to find more clothes!');
        setText(d.getElementById('dr-av-more'), a.getMore || 'Get More');
        setHidden(d.getElementById('dr-av-more'), !a.getMore);

        setText(d.getElementById('dr-av-3d'), a.threeD || '3D');
        setHidden(d.getElementById('dr-av-3d'), !a.threeD);

        const previewEl = d.getElementById('dr-av-img');
        if (previewEl) {
            if (a.preview) previewEl.src = a.preview;
            setHidden(previewEl.parentElement, !a.preview);
        }

        const rigsEl = d.getElementById('dr-av-rigs');
        if (rigsEl) {
            const html = (a.rigs || []).map((r) =>
                '<button type="button" class="dr-av-rig' + (r.checked ? ' dr-av-rig-on' : '') + '" data-rig="' + esc(r.value) + '">' +
                    esc(r.label) +
                '</button>'
            ).join('');
            if (rigsEl.getAttribute('data-hash') !== html) {
                rigsEl.innerHTML = html;
                rigsEl.setAttribute('data-hash', html);
            }
            setHidden(rigsEl, !html);
        }

        const slidersEl = d.getElementById('dr-av-sliders');
        if (slidersEl) {
            const html = (a.sliders || []).map((s, i) => '' +
                '<div class="dr-av-slider">' +
                    '<div class="dr-av-slider-top">' +
                        '<span class="dr-av-slider-label">' + esc(s.label) + '</span>' +
                        '<span class="dr-av-slider-value">' + esc(s.value) + '</span>' +
                    '</div>' +
                    '<input type="range" class="dr-av-range" data-slider="' + i + '" data-slider-label="' + esc(s.label) + '"' +
                        ' min="' + esc(s.min) + '" max="' + esc(s.max) + '" step="' + esc(s.step) + '"' +
                        ' value="' + esc(s.val) + '" style="--p: ' + esc(s.pct) + '">' +
                '</div>'
            ).join('');
            if (slidersEl.getAttribute('data-hash') !== html) {
                slidersEl.innerHTML = html;
                slidersEl.setAttribute('data-hash', html);
            }
            const rigAllowsScaling = !a.activeRig || /r15/i.test(a.activeRig);
            const card = d.getElementById('dr-av-scale');
            if (card) {
                card.classList.remove('dr-av-native');
                setHidden(card, !html || !rigAllowsScaling);
            }
        }

        const redrawEl = d.getElementById('dr-av-redraws');
        if (redrawEl) {
            const html = (a.redraws || []).map((label) =>
                '<button type="button" class="dr-av-ghost" data-redraw="' + esc(label) + '">' + esc(label) + '</button>'
            ).join('');
            if (redrawEl.getAttribute('data-hash') !== html) {
                redrawEl.innerHTML = html;
                redrawEl.setAttribute('data-hash', html);
            }
            setHidden(redrawEl, !html);
        }

        const tabsEl = d.getElementById('dr-av-tabs');
        if (tabsEl) {
            const liveGroups = (a.subGroups || []);
            const liveFlat = (a.submenu || []);
            const pendingTab = state.avatarTab && state.avatarTab.until > Date.now()
                ? state.avatarTab.label
                : '';
            const html = (a.tabs || []).map((t) => {
                const isOn = pendingTab ? t.label === pendingTab : t.active;
                const groups = AV_SUBMENUS[t.label] || null;
                let entries = [];

                if (liveGroups.length && isOn) {
                    entries = liveGroups.map((g) => ({ group: g.label, items: g.items }));
                } else if (liveFlat.length && isOn) {
                    entries = [{ group: '', items: liveFlat.map((s) => s.label) }];
                } else if (groups) {
                    entries = groups.map((g) => ({ group: g.label, items: g.items }));
                }

                const hasMenu = entries.length > 0;
                const submenu = hasMenu
                    ? '<div class="dr-av-submenu">' + entries.map((grp) => '' +
                        '<div class="dr-av-sub-row' + (grp.group ? '' : ' dr-av-sub-row-plain') + '">' +
                            (grp.group ? '<span class="dr-av-sub-label">' + esc(grp.group) + '</span>' : '') +
                            '<div class="dr-av-sub-buttons">' + grp.items.map((label) => {
                                const on = !!state.avatarSub &&
                                    state.avatarSub.tab === t.label &&
                                    normLabel(state.avatarSub.label) === normLabel(label);
                                return '<button type="button" class="dr-av-sub-btn' + (on ? ' dr-av-sub-on' : '') + '"' +
                                    ' data-asub="' + esc(label) + '" data-asub-tab="' + esc(t.label) + '">' + esc(label) + '</button>';
                            }).join('') + '</div>' +
                        '</div>'
                      ).join('') + '</div>'
                    : '';

                const pinned = !!state.avatarPin && state.avatarPin === t.label;
                return '<span class="dr-av-tabwrap' + (pinned ? ' dr-av-open' : '') + '">' +
                    '<button type="button" class="dr-av-tab' + (isOn ? ' dr-av-tab-on' : '') +
                        (hasMenu ? ' dr-av-hasmenu' : '') + '" data-atab="' + esc(t.label) + '">' +
                        esc(t.label) +
                    '</button>' +
                    submenu +
                '</span>';
            }).join('');
            if (tabsEl.getAttribute('data-hash') !== html) {
                tabsEl.innerHTML = html;
                tabsEl.setAttribute('data-hash', html);
            }
            if (state.avatarPin) positionAvatarMenu(state.avatarPin);
        }

        setText(d.getElementById('dr-av-crumb'), a.crumb || '');

        if (typeof watchAvatarThumb === 'function') watchAvatarThumb();

        const activeTab = ((a.tabs || []).find((t) => t.active) || {}).label || '';
        const isOutfits = /outfit/i.test(activeTab);
        setHidden(d.getElementById('dr-av-items'), isOutfits);
        setHidden(d.getElementById('dr-av-outfits-wrap'), !isOutfits);

        const outfitsEl = d.getElementById('dr-av-outfits');
        if (outfitsEl) {
            const html = (a.outfits || []).length
                ? (a.outfits || []).map((o, i) => '' +
                    '<div class="dr-av-outfit">' +
                        '<span class="dr-av-outfit-img"><img src="' + esc(o.img) + '" alt="' + esc(o.name) + '" loading="lazy"></span>' +
                        '<a class="dr-av-outfit-name" href="#">' + esc(o.name) + '</a>' +
                        (o.date ? '<span class="dr-av-outfit-date">' + esc(o.date) + '</span>' : '') +
                        ((o.buttons || []).length
                            ? '<div class="dr-av-outfit-actions">' + (o.buttons || []).map((label) =>
                                '<button type="button" class="dr-av-ghost" data-oact="' + esc(label) + '" data-ocard="' + i + '">' + esc(label) + '</button>'
                              ).join('') + '</div>'
                            : '') +
                    '</div>'
                ).join('')
                : '<p class="dr-empty-note">No outfits yet.</p>';
            if (outfitsEl.getAttribute('data-hash') !== html) {
                outfitsEl.innerHTML = html;
                outfitsEl.setAttribute('data-hash', html);
            }
        }

        const newOutfitEl = d.getElementById('dr-av-newoutfit');
        if (newOutfitEl) setText(newOutfitEl, a.newOutfit || 'Create New Outfit');

        const tonesEl = d.getElementById('dr-av-tones');
        const tones = a.skinTones || [];
        const showTones = tones.length > 0;
        const pendingTone = state.avatarTone && state.avatarTone.until > Date.now()
            ? state.avatarTone.index
            : -1;
        if (tonesEl) {
            const html = showTones
                ? '<div class="dr-av-tones-grid">' + tones.map((t, i) => {
                    const on = pendingTone >= 0 ? i === pendingTone : !!t.active;
                    return '<button type="button" class="dr-av-tone' + (on ? ' dr-av-tone-on' : '') + '"' +
                        ' data-tone="' + i + '" style="background:' + esc(t.color) + '"' +
                        ' title="Skin tone ' + (i + 1) + '"></button>';
                  }).join('') + '</div>' +
                  (a.hasAdvanced
                    ? '<div class="dr-av-tones-foot">' +
                        '<button type="button" class="dr-av-ghost dr-av-advanced" id="dr-av-advanced">Advanced</button>' +
                      '</div>'
                    : '')
                : '';
            if (tonesEl.getAttribute('data-hash') !== html) {
                tonesEl.innerHTML = html;
                tonesEl.setAttribute('data-hash', html);
            }
            setHidden(tonesEl, !showTones);
        }

        const itemsEl = d.getElementById('dr-av-items');
        if (itemsEl) {
            setHidden(itemsEl, showTones || isOutfits);
            const list = a.items || [];
            if (list.length) avatarRetryAttempts = 0;

            const siteEmpty = !list.length && siteAvatarEmpty();
            const loading = !list.length && !siteEmpty;

            const crumbText = String(a.crumb || '').replace(/\s*>\s*/g, ' \u203A ');
            const siteMsg = siteEmpty ? siteAvatarEmptyText() : '';
            const emptySub = siteMsg ||
                ('You do not have any ' + (crumbText ? crumbText + ' items.' : 'items in this category.'));
            const emptyHtml = '' +
                '<div class="dr-av-empty">' +
                    '<span class="dr-av-empty-icon">' +
                        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">' +
                            '<path stroke-linecap="round" stroke-linejoin="round" d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z"/>' +
                            '<path stroke-linecap="round" stroke-linejoin="round" d="M3 7.5V16.5L12 21l9-4.5V7.5"/>' +
                            '<path stroke-linecap="round" stroke-linejoin="round" d="M12 12v9"/>' +
                        '</svg>' +
                    '</span>' +
                    '<p class="dr-av-empty-title">Nothing here yet</p>' +
                    '<p class="dr-av-empty-sub">' + esc(emptySub) + '</p>' +
                    '<a class="dr-av-empty-btn" href="' + esc(withBase('/catalog')) + '">Browse the catalog</a>' +
                '</div>';

            const PER = 25;
            const pages = Math.max(1, Math.ceil(list.length / PER));
            let page = Math.max(0, Math.min(state.avatarPage || 0, pages - 1));
            state.avatarPage = page;
            const shown = list.slice(page * PER, page * PER + PER);

            const gridHtml = shown.map((item, i) => '' +
                '<div class="dr-av-item' + (item.equipped ? ' dr-av-equipped-item' : '') + '" data-avitem="' + (page * PER + i) + '" title="' + esc(item.name) + '">' +
                    '<span class="dr-av-thumb">' +
                        '<span class="dr-av-imgbox">' +
                            '<img src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
                        '</span>' +
                        (item.badge
                            ? '<span class="dr-av-limitwrap"><span class="icon-labels-18 ' + esc(item.badge) + '"></span></span>'
                            : '') +
                    '</span>' +
                    '<a class="dr-av-item-name" href="' + esc(withBase(item.href || '/catalog')) + '">' + esc(item.name) + '</a>' +
                '</div>'
            ).join('');

            const pagerHtml = list.length
                ? '<div class="dr-av-pager">' +
                    '<button type="button" class="dr-av-pgbtn" data-avpage="prev"' +
                        (page <= 0 ? ' disabled' : '') + ' aria-label="Previous page">&lsaquo;</button>' +
                    '<span class="dr-av-pginfo">' + (page + 1) + ' / ' + pages + '</span>' +
                    '<button type="button" class="dr-av-pgbtn" data-avpage="next"' +
                        ((page < pages - 1 || a.canLoadMore) ? '' : ' disabled') + ' aria-label="Next page">&rsaquo;</button>' +
                    '<button type="button" class="dr-av-loadmore' + (a.canLoadMore ? '' : ' dr-av-loadmore-off') +
                        '" id="dr-av-loadmore">' + esc(a.loadMore || 'Load More') + '</button>' +
                  '</div>'
                : '';

            const html = list.length
                ? gridHtml + pagerHtml
                : (loading
                    ? '<p class="dr-empty-note"><span class="dr-av-spinner"></span>Loading items...</p>'
                    : emptyHtml);
            if (itemsEl.getAttribute('data-hash') !== html) {
                itemsEl.innerHTML = html;
                itemsEl.setAttribute('data-hash', html);
            }

            if (!list.length && !isOutfits && !showTones) {
                scheduleAvatarRetry();

                if (!siteEmpty && !state.avKickTried && avatarRetryAttempts >= 3) {
                    state.avKickTried = true;
                    const first = findSiteAvatarTab('Recent') || siteAvatarTabs()[0];
                    if (first) {
                        clickSiteElement(first);
                        setTimeout(() => { if (!run.stopped) refresh(true); }, 400);
                    }
                }
            }
        }
    }


    const TIER_STORE_KEY = 'draco.tiers.v1';
    const TIER_TOAST_MS = 5000;

    function tierStorage() {
        try {
            const raw = window.localStorage.getItem(TIER_STORE_KEY);
            const data = raw ? JSON.parse(raw) : {};
            return data && typeof data === 'object' ? data : {};
        } catch (e) {
            return {};
        }
    }

    function tierAccountId() {
        return String(state.data.id || state.viewedId || 'local');
    }

    function ownedTiers(accountId) {
        const store = tierStorage();
        const list = store[String(accountId || tierAccountId())];
        if (!Array.isArray(list)) return [];
        return TIERS.filter((t) => list.indexOf(t.key) !== -1).map((t) => t.key);
    }

    function saveOwnedTiers(accountId, keys) {
        const store = tierStorage();
        store[String(accountId || tierAccountId())] = keys.slice();
        try {
            window.localStorage.setItem(TIER_STORE_KEY, JSON.stringify(store));
        } catch (e) { /* private mode - badges just won't persist */ }
    }

    function tierByKey(key) {
        for (let i = 0; i < TIERS.length; i++) if (TIERS[i].key === key) return TIERS[i];
        return null;
    }

    function tierFromItem(item) {
        if (!item) return null;
        const id = String(item.href || '').match(/\/catalog\/(\d+)/);
        const catalogId = id ? id[1] : '';

        for (let i = 0; i < TIERS.length; i++) {
            const t = TIERS[i];
            if (t.itemId && catalogId && String(t.itemId) === catalogId) return t;
        }

        const name = String(item.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
        if (!name) return null;

        for (let i = 0; i < TIERS.length; i++) {
            const t = TIERS[i];
            const want = String(t.itemName || (t.label + ' Tier')).toLowerCase().replace(/\s+/g, ' ').trim();
            if (name === want) return t;
            if (name.indexOf(t.label.toLowerCase()) === -1) continue;
            if (/tier|badge|draco/.test(name)) return t;
        }
        return null;
    }

    function grantTier(key, accountId, silent) {
        const tier = tierByKey(key);
        if (!tier) return false;

        const account = String(accountId || tierAccountId());
        const list = ownedTiers(account);
        if (list.indexOf(key) !== -1) return false;

        list.push(key);
        saveOwnedTiers(account, list);
        if (!silent) showTierToast(tier);
        return true;
    }

    function revokeTier(key, accountId) {
        const account = String(accountId || tierAccountId());
        const list = ownedTiers(account).filter((k) => k !== key);
        saveOwnedTiers(account, list);
    }

    function checkTierItems(inventory) {
        if (!inventory || state.pageKind !== 'inventory') return [];

        const me = String(state.data.id || '');
        const viewed = String(state.viewedId || '');
        if (!me || (viewed && viewed !== me)) return [];

        const granted = [];
        (inventory.items || []).forEach((item) => {
            const tier = tierFromItem(item);
            if (!tier) return;
            if (grantTier(tier.key, me, true)) granted.push(tier.key);
        });

        if (granted.length) {
            const best = TIERS.filter((t) => granted.indexOf(t.key) !== -1).pop();
            showTierToast(best);
            if (!run.stopped) refresh(true);
        }
        return granted;
    }

    let tierToastTimer = null;
    let tierToastOutTimer = null;

    function showTierToast(tier) {
        if (!tier || run.stopped || !run.overlay) return;

        const old = document.getElementById('dr-tier-toast');
        if (old) old.remove();
        if (tierToastTimer) { clearTimeout(tierToastTimer); tierToastTimer = null; }
        if (tierToastOutTimer) { clearTimeout(tierToastOutTimer); tierToastOutTimer = null; }

        const el = document.createElement('div');
        el.id = 'dr-tier-toast';
        el.className = 'dr-toast';
        el.style.setProperty('--toast-rgb', tier.rgb || '91,192,222');
        el.innerHTML = '' +
            '<span class="dr-toast-mark">' +
                '<span class="dr-toast-check">&#10003;</span>' +
            '</span>' +
            '<span class="dr-toast-text">' +
                '<span class="dr-toast-title">BADGE APPROVED</span>' +
                '<span class="dr-toast-sub">' + esc(String(tier.label).toUpperCase()) + ' TIER &middot; CHECK YOUR PROFILE!</span>' +
            '</span>';

        run.overlay.appendChild(el);

        tierToastOutTimer = setTimeout(() => {
            tierToastOutTimer = null;
            el.classList.add('dr-toast-out');
        }, TIER_TOAST_MS - 550);

        tierToastTimer = setTimeout(() => {
            tierToastTimer = null;
            if (el.parentNode) el.remove();
        }, TIER_TOAST_MS);
    }

    let inventoryRetryTimer = null;
    let inventoryRetryAttempts = 0;

    function scheduleInventoryRetry() {
        if (inventoryRetryTimer) return;
        if (inventoryRetryAttempts >= 12) return;
        inventoryRetryAttempts++;
        inventoryRetryTimer = setTimeout(() => {
            inventoryRetryTimer = null;
            if (state.pageKind === 'inventory' && !run.stopped) refresh(true);
        }, 700);
    }

    window.__dracoTiers = {
        list: () => ownedTiers(tierAccountId()),
        grant: (key) => grantTier(key, tierAccountId(), false),
        revoke: (key) => revokeTier(key, tierAccountId()),
        reset: () => saveOwnedTiers(tierAccountId(), []),
        preview: () => showTierToast(TIERS[TIERS.length - 1]),
        scan: () => checkTierItems(state.data.inventory || {}),
    };


    const SETTINGS_THEME_VALUE = 'dark';

    const SETTINGS_CUSTOM_TAB = "Draco's Hexium";
    const SETTINGS_ABOUT_TAB = "Draco's Hexium About";
    const SETTINGS_CUSTOMIZE_TAB = "Draco's Hexium Customize";
    const SETTINGS_SECURITY_TAB = "Draco's Hexium Security";

    function settingsLabelFor(el) {
        let node = el;
        for (let depth = 0; depth < 4 && node; depth++) {
            const prev = node.previousElementSibling;
            if (prev) {
                const label = prev.querySelector && prev.querySelector(
                    '.settings-item-desc, .formRowLabel, .segmented-control-label, .text-label, label'
                );
                const text = label
                    ? (label.textContent || '').trim()
                    : ((prev.className || '').indexOf('settings-item-desc') !== -1 ||
                       (prev.className || '').indexOf('formRowLabel') !== -1 ||
                       (prev.className || '').indexOf('segmented-control-label') !== -1
                        ? (prev.textContent || '').trim() : '');
                if (text) return text.replace(/\s*:\s*$/, '');
            }
            const wrap = node.parentElement;
            if (!wrap) break;
            const direct = wrap.querySelector(':scope > .segmented-control-label, :scope > .formRowLabel');
            if (direct) return (direct.textContent || '').trim().replace(/\s*:\s*$/, '');
            node = wrap;
        }
        return (el.getAttribute('placeholder') || '').replace(/^e\.g\.\s*/i, '').trim();
    }

    function scrapeSettingsModal() {
        const verifyBtn = document.querySelector('button[class*="verifyBtn"]');
        const promptEl = document.querySelector('[class*="promptText"]');
        if (!verifyBtn && !promptEl) return null;

        const card = (verifyBtn && verifyBtn.closest('[class*="card"]')) ||
            (promptEl && promptEl.closest('[class*="card"]')) ||
            (promptEl && promptEl.parentElement);
        if (!card || (card.closest && card.closest('#' + ID))) return null;

        const titleEl = card.querySelector('[class*="title"]');
        const inputEl = card.querySelector('input[type="text"], input');
        const closeEl = card.querySelector('[class*="closeBtn"]');

        return {
            title: titleEl ? (titleEl.textContent || '').trim() : '2-Step Verification',
            prompt: promptEl ? (promptEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
            inputPlaceholder: inputEl ? (inputEl.getAttribute('placeholder') || 'Enter Code') : 'Enter Code',
            maxlength: inputEl ? (inputEl.getAttribute('maxlength') || '8') : '8',
            value: inputEl ? (inputEl.value || '') : '',
            verifyLabel: (verifyBtn.textContent || '').trim() || 'Disable 2FA',
            verifyDisabled: !!verifyBtn && !!verifyBtn.disabled,
            hasClose: !!closeEl,
        };
    }

    function renderSettingsModal(m) {
        const old = document.getElementById('dr-setfa');
        if (!m) {
            if (old) old.remove();
            return;
        }

        const html = '' +
            '<div class="dr-setfa-dialog" role="dialog" aria-modal="true" aria-label="' + esc(m.title) + '">' +
                '<button type="button" class="dr-setfa-x" id="dr-setfa-x" title="Close" aria-label="Close">&times;</button>' +
                '<div class="dr-setfa-title">' + esc(m.title) + '</div>' +
                '<div class="dr-setfa-shield">' +
                    '<svg viewBox="0 0 96 112" fill="none">' +
                        '<path d="M48 4L12 18V52C12 78.4 27.6 102.8 48 108C68.4 102.8 84 78.4 84 52V18L48 4Z" ' +
                            'stroke="#02b757" stroke-width="6" stroke-linejoin="round" fill="rgba(2,183,87,.12)"/>' +
                        '<path d="M35 56L43 64L61 46" stroke="#02b757" stroke-width="6" ' +
                            'stroke-linecap="round" stroke-linejoin="round"/>' +
                    '</svg>' +
                '</div>' +
                '<p class="dr-setfa-prompt">' + esc(m.prompt) + '</p>' +
                '<input id="dr-setfa-input" class="dr-setfa-input" type="text" data-setfa="1"' +
                    ' placeholder="' + esc(m.inputPlaceholder) + '"' +
                    ' maxlength="' + esc(m.maxlength) + '" value="' + esc(m.value) + '"' +
                    ' autocomplete="one-time-code" inputmode="numeric">' +
                '<button type="button" class="dr-setfa-verify" id="dr-setfa-verify"' +
                    (m.verifyDisabled ? ' disabled' : '') + '>' + esc(m.verifyLabel) + '</button>' +
            '</div>';

        if (!old) {
            const wrap = document.createElement('div');
            wrap.id = 'dr-setfa';
            wrap.className = 'dr-setfa';
            wrap.innerHTML = html;
            const overlay = document.getElementById(ID);
            (overlay || document.body).appendChild(wrap);
            return;
        }

        if (old.getAttribute('data-hash') !== html) {
            old.innerHTML = html;
            old.setAttribute('data-hash', html);
        }
    }

    let pendingSettingsAction = '';

    function showSettingsConfirm(title, message, actionLabel) {
        pendingSettingsAction = actionLabel || title;

        const old = document.getElementById('dr-setconfirm');
        if (old) old.remove();

        const wrap = document.createElement('div');
        wrap.id = 'dr-setconfirm';
        wrap.className = 'dr-setfa';
        wrap.innerHTML = '' +
            '<div class="dr-setfa-dialog dr-setc-dialog" role="alertdialog" aria-modal="true" ' +
                'aria-label="' + esc(title) + '">' +
                '<button type="button" class="dr-setfa-x" id="dr-setc-x" aria-label="Close">&times;</button>' +
                '<div class="dr-setc-icon">!</div>' +
                '<div class="dr-setfa-title">' + esc(title) + '</div>' +
                '<p class="dr-setc-text">' + esc(message) + '</p>' +
                '<div class="dr-setc-foot">' +
                    '<button type="button" class="dr-setc-cancel" id="dr-setc-cancel">Cancel</button>' +
                    '<button type="button" class="dr-setc-ok" id="dr-setc-ok">Confirm</button>' +
                '</div>' +
            '</div>';
        (document.getElementById(ID) || document.body).appendChild(wrap);
    }

    let settingsAutoTried = false;

    function settingsAutoOpen() {
        if (settingsAutoTried || run.stopped) return;
        const root = document.querySelector('[class*="modern-settings-root"]');
        if (!root) return;

        const content = root.querySelector('[class*="content-"]') || root;
        const hasContent = content.querySelector(
            'input, select, textarea, [class*="accountRow"], [class*="card"], [class*="settingRow"]'
        );
        if (hasContent) return;

        settingsAutoTried = true;
        const tabs = Array.from(root.querySelectorAll('[class*="sidebarItem"]'));
        const target = tabs.find((t) => /sidebarItemActive/.test(t.className || '')) || tabs[0];
        if (target) {
            if (typeof clickSiteElement === 'function') clickSiteElement(target);
            else { try { target.click(); } catch (e) { } }
        }
        [120, 400, 900, 1500].forEach((ms) => {
            setTimeout(() => {
                if (!run.stopped && state.pageKind === 'settings') refresh(true);
            }, ms);
        });
    }

    function scrapeSettings() {
        const root = document.querySelector('[class*="modern-settings-root"], .container-0-2-105') || document;
        const titleEl = root.querySelector('[class*="pageTitle"]') || document.querySelector('[class*="pageTitle"]');
        const title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'My Settings';

        const tabs = [];
        root.querySelectorAll('[class*="sidebarItem"]').forEach((btn) => {
            if (btn.closest && btn.closest('#' + ID)) return;
            const label = (btn.textContent || '').replace(/\s+/g, ' ').trim();
            if (!label) return;
            tabs.push({ label, active: /sidebarItemActive/.test(btn.className || '') });
        });

        tabs.push({ label: SETTINGS_CUSTOM_TAB, active: !!state.settingsCustom, custom: true });
        tabs.push({ label: SETTINGS_ABOUT_TAB, active: !!state.settingsAbout, about: true });

        const contentEl = root.querySelector('[class*="content-"]') || root;

        const controls = Array.from(contentEl.querySelectorAll(
            'textarea, input[type="text"], input[type="email"], input[type="number"], select, input[type="checkbox"]'
        )).filter((el) => !(el.closest && el.closest('#' + ID)));

        const blocks = [];
        let block = null;
        const startBlock = (heading) => {
            block = { heading, cards: [] };
            blocks.push(block);
            return block;
        };

        const readCard = (card) => {
            const fields = [];
            const buttons = [];

            card.querySelectorAll('[class*="accountRow"]').forEach((row) => {
                if (row.closest && row.closest('#' + ID)) return;
                if (row.querySelector('button[class*="verifyBtn"]')) return;

                const titleEl = row.querySelector('[class*="settings-item-title"]');
                const descEl = row.querySelector('[class*="settings-item-desc"]');
                const labelEl = row.querySelector('[class*="accountLabel"]');
                const valueEl = row.querySelector('[class*="accountValue"]');
                const editBtn = row.querySelector('button[title]');

                const rowBtns = Array.from(row.querySelectorAll('button'))
                    .filter((b) => !b.getAttribute('title') || /^(configure|sign out|disable|enable)/i.test((b.textContent || '').trim()));

                if (titleEl || descEl) {
                    const title = titleEl ? (titleEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
                    const desc = descEl ? (descEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
                    const actionBtn = rowBtns.find((b) => (b.textContent || '').trim());
                    let status = '';
                    if (!actionBtn) {
                        const clone = row.cloneNode(true);
                        clone.querySelectorAll('[class*="settings-item-title"], [class*="settings-item-desc"]')
                            .forEach((n) => n.remove());
                        status = (clone.textContent || '').replace(/\s+/g, ' ').trim();
                    }
                    fields.push({
                        kind: 'info',
                        title,
                        desc,
                        status,
                        action: actionBtn ? (actionBtn.textContent || '').trim() : '',
                    });
                    return;
                }

                if (!labelEl) return;
                fields.push({
                    kind: 'row',
                    label: (labelEl.textContent || '').replace(/\s*:\s*$/, '').trim(),
                    value: valueEl ? (valueEl.textContent || '').replace(/\s+/g, ' ').trim() : '',
                    edit: editBtn ? (editBtn.getAttribute('title') || 'Edit') : '',
                    editIndex: editBtn ? buttons.length : -1,
                    note: /verified/i.test(row.textContent || '') ? 'Verified' : '',
                });
            });

            card.querySelectorAll('textarea').forEach((el) => {
                fields.push({
                    kind: 'text',
                    label: settingsLabelFor(el) || 'About me',
                    value: el.value || '',
                    placeholder: el.getAttribute('placeholder') || '',
                    maxlength: el.getAttribute('maxlength') || '',
                    multiline: true,
                    ctrl: controls.indexOf(el),
                });
            });

            card.querySelectorAll('select').forEach((el) => {
                const options = Array.from(el.options).map((o) => ({
                    label: (o.textContent || '').trim(),
                    value: o.value,
                    disabled: !!o.disabled,
                }));
                const isTheme = /light|dark|obc/i.test(options.map((o) => o.value).join(' '));
                fields.push({
                    kind: 'select',
                    label: settingsLabelFor(el) || (isTheme ? 'Website Theme' : 'Option'),
                    options,
                    value: el.value,
                    ctrl: controls.indexOf(el),
                    theme: isTheme,
                });
            });

            card.querySelectorAll('input[type="text"], input[type="email"], input[type="number"]').forEach((el) => {
                fields.push({
                    kind: 'text',
                    label: settingsLabelFor(el) || el.getAttribute('placeholder') || 'Field',
                    value: el.value || '',
                    placeholder: el.getAttribute('placeholder') || '',
                    maxlength: el.getAttribute('maxlength') || '',
                    multiline: false,
                    ctrl: controls.indexOf(el),
                });
            });

            card.querySelectorAll('input[type="checkbox"]').forEach((el) => {
                const wrap = el.closest('label') || el.parentElement;
                const wrapText = ((wrap && wrap.textContent) || '').replace(/\s+/g, ' ').trim();
                if (/advanced options/i.test(wrapText)) return;
                const labelEl = wrap && wrap.querySelector('span:last-child');
                fields.push({
                    kind: 'switch',
                    label: settingsLabelFor(el) || 'Toggle',
                    checked: !!el.checked,
                    stateText: labelEl ? (labelEl.textContent || '').trim() : '',
                    ctrl: controls.indexOf(el),
                });
            });

            const genderBtns = Array.from(card.querySelectorAll('[class*="segmented-control-item"]'))
                .filter((b) => b.tagName && b.tagName.toLowerCase() === 'button' && b.getAttribute('title'));
            if (genderBtns.length) {
                fields.push({
                    kind: 'choice',
                    label: settingsLabelFor(genderBtns[0]) || 'Gender',
                    options: genderBtns.map((b, i) => ({ label: b.getAttribute('title') || ('Option ' + (i + 1)) })),
                });
            }

            const saveBtns = Array.from(card.querySelectorAll('button[class*="saveBtn"], button[class*="modern-settings-save-button"]'))
                .filter((b) => !(b.closest && b.closest('#' + ID)))
                .filter((b) => !(b.closest && b.closest('[class*="accountRow"]')));
            saveBtns.forEach((b) => buttons.push(b));

            const noteEl = card.querySelector('[class*="subtext"]');
            const note = noteEl ? (noteEl.textContent || '').replace(/\s+/g, ' ').trim() : '';

            return { fields, buttonLabels: buttons.map((b) => (b.textContent || '').trim() || b.getAttribute('title') || 'Save'), note };
        };

        Array.from(contentEl.children).forEach((node) => {
            if (node.closest && node.closest('#' + ID)) return;
            const isHeading = node.tagName && /^H[12]$/i.test(node.tagName);
            if (isHeading) {
                startBlock((node.textContent || '').replace(/\s+/g, ' ').trim());
                return;
            }
            if (!block) startBlock(title);
            if ((node.className || '').indexOf('card') !== -1) {
                block.cards.push(readCard(node));
            }
        });

        return {
            title, tabs, blocks,
            modal: scrapeSettingsModal(),
            hasTheme: blocks.some((b) => b.cards.some((c) => c.fields.some((f) => f.theme))),
        };
    }

    function settingsAboutMarkup() {
        const about = (typeof DRACO_TOS !== 'undefined' && DRACO_TOS.about)
            ? DRACO_TOS.about
            : {
                title: "About Draco's Hexium",
                html: '<p>Draco\'s Hexium is a fan-made interface for hexium.wtf and hexium.zip. It draws its ' +
                    'own dark UI over the page while every button still drives the real site control underneath.</p>',
            };

        return '' +
            '<section class="dr-set-block dr-about">' +
                '<h2 class="dr-set-heading">' + esc(SETTINGS_ABOUT_TAB) + '</h2>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-info-title">' + esc(about.title) + '</p>' +
                    '<div class="dr-about-prose">' + about.html + '</div>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-info-title">Terms &amp; Services</p>' +
                    '<p class="dr-set-info-desc">By using Draco\'s Hexium you accept the Terms &amp; Services. ' +
                        'The site rules and all of the Draco\'s Hexium rules are on the rules page inside the ' +
                        'extension.</p>' +
                    '<div class="dr-about-btns">' +
                        '<a class="dr-about-btn dr-about-btn-accent" href="' + BASE + '/info/terms-of-service">' +
                            'Terms &amp; Services</a>' +
                    '</div>' +
                '</div>' +
            '</section>';
    }

    const BADGE_HIDE_KEY = 'draco.badges.hidden.v1';

    function badgeHiddenList() {
        try {
            const raw = localStorage.getItem(BADGE_HIDE_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (e) { return []; }
    }

    function badgeHiddenSet(list) {
        try { localStorage.setItem(BADGE_HIDE_KEY, JSON.stringify(list)); } catch (e) { }
    }

    function badgeIsHidden(key) {
        return badgeHiddenList().indexOf(key) !== -1;
    }

    function badgeSave() {
        const btn = document.getElementById('dr-set-badge-save');
        const note = document.getElementById('dr-set-badge-note');
        if (typeof cfClaimMine !== 'function') return;
        if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
        cfClaimMine(true).then((res) => {
            const ok = !!(res && res.ok);
            if (btn) {
                btn.disabled = false;
                btn.textContent = ok ? 'Saved' : 'Retry';
                setTimeout(() => { btn.textContent = 'Save Settings'; }, 1800);
            }
            if (note) {
                setHidden(note, false);
                if (ok) {
                    const shown = Array.isArray(res.effective) ? res.effective : (res.tiers || []);
                    note.textContent = 'Saved. On your profile: ' + (shown.join(', ') || 'no badges') +
                        (res.pinned ? ' (pinned)' : '');
                } else {
                    note.textContent = 'Not saved: ' + ((res && res.error) || 'no answer from Cloudflare');
                }
            }
            try { if (typeof cfLoadOwn === 'function') cfLoadOwn(); } catch (e) { }
            try { if (typeof refresh === 'function') refresh(true); } catch (e) { }
            try { renderSettings(); } catch (e) { }
        });
    }
    function badgePreset(kind) {
        const all = (typeof TIERS !== 'undefined' ? TIERS : []).map((t) => ({ key: t.key }));
        let hidden = [];
        if (kind === 'none') {
            hidden = ['founder'].concat(all.map((r) => r.key));
        }

        badgeHiddenSet(hidden);
        try { if (typeof cfClaimMine === 'function') cfClaimMine(); } catch (e) { }
        try { if (typeof refresh === 'function') refresh(true); } catch (e) { }
        try { renderSettings(); } catch (e) { }
    }
    function badgeToggle(key, on) {
        if (!key) return;
        const list = badgeHiddenList();
        const at = list.indexOf(key);
        const show = (typeof on === 'boolean') ? !!on : (at !== -1);
        if (show) { if (at !== -1) list.splice(at, 1); }
        else if (at === -1) list.push(key);
        badgeHiddenSet(list);
        try { if (typeof refresh === 'function') refresh(true); } catch (e) { }
        try { renderSettings(); } catch (e) { }
    }

    function previewHasBadge(key) {
        if (key === 'founder') {
            try { return typeof isOwner === 'function' && isOwner(); } catch (e) { return false; }
        }
        try { if (typeof isOwner === 'function' && isOwner()) return true; } catch (e) { }

        try {
            if (typeof cfOwnTiers === 'function' && cfOwnTiers().indexOf(key) !== -1) return true;
        } catch (e) { }

        try {
            const id = state.data.id || state.viewedId;
            const owned = (typeof ownedTiers === 'function') ? ownedTiers(id) : [];
            return owned.indexOf(key) !== -1;
        } catch (e) { return false; }
    }

    function customizeBadgeTop() {
        return '<div class="dr-set-pvpresets dr-set-pvtop">' +
            '<button type="button" class="dr-set-pvbtn" data-badge-preset="all">Equip All</button>' +
            '<button type="button" class="dr-set-pvbtn" data-badge-preset="none">Unequip All</button>' +
        '</div>';
    }

    function customizeBadgeSave() {
        return '<div class="dr-set-pvpresets dr-set-pvbottom">' +
            '<button type="button" class="dr-set-pvbtn dr-set-pvsave" id="dr-set-badge-save">Save Settings</button>' +
        '</div>' +
        '<p class="dr-set-note" id="dr-set-badge-note" hidden></p>';
    }

    function customizeBadgeRows() {
        let all = (typeof TIERS !== 'undefined' ? TIERS : []).map((t) => ({
            key: t.key, label: t.label, sub: t.amount + ' R$ tier',
        }));

        const ownedRows = all.filter((r) => previewHasBadge(r.key));
        const lockedRows = all.filter((r) => !previewHasBadge(r.key));

        let founderRow = '';
        try {
            if (typeof isOwner === 'function' && isOwner()) {
                const foundOn = !badgeIsHidden('founder');
                founderRow = '<div class="dr-set-row dr-set-row-info dr-set-pvbadge-row dr-set-foundrow">' +
                    '<span class="dr-set-pvdot dr-set-pvdot-rainbow"></span>' +
                    '<div class="dr-set-info-main">' +
                        '<p class="dr-set-info-title">Founder</p>' +
                        '<p class="dr-set-info-desc">' + (foundOn ? 'Showing on your profile' : 'Hidden from your profile') + '</p>' +
                    '</div>' +
                    '<label class="dr-set-toggle">' +
                        '<input type="checkbox" class="dr-set-switch" data-badge-switch="founder"' +
                            (foundOn ? ' checked' : '') + '>' +
                        '<span class="dr-set-track" aria-hidden="true"><span class="dr-set-knob"></span></span>' +
                        '<span class="dr-set-switch-text">' + (foundOn ? 'On' : 'Off') + '</span>' +
                    '</label>' +
                '</div>';
            }
        } catch (e) { founderRow = ''; }

        const rows = founderRow + ownedRows.map((r) => {
            const on = !badgeIsHidden(r.key);
            return '<div class="dr-set-row dr-set-row-info dr-set-pvbadge-row">' +
                '<span class="dr-set-pvdot dr-set-pvtip dr-set-pvdot-' + esc(r.key) + '"' +
                    ' data-tip="' + esc(r.label + (r.sub ? ' - ' + r.sub : '')) + '"></span>' +
                '<div class="dr-set-info-main">' +
                    '<p class="dr-set-info-title">' + esc(r.label) + '</p>' +
                    '<p class="dr-set-info-desc">' + esc(on ? 'Showing on your profile' : 'Hidden from your profile') + '</p>' +
                '</div>' +
                '<label class="dr-set-toggle">' +
                    '<input type="checkbox" class="dr-set-switch" data-badge-switch="' + esc(r.key) + '"' +
                        (on ? ' checked' : '') + '>' +
                    '<span class="dr-set-track" aria-hidden="true"><span class="dr-set-knob"></span></span>' +
                    '<span class="dr-set-switch-text">' + (on ? 'On' : 'Off') + '</span>' +
                '</label>' +
            '</div>';
        }).join('');

        const locked = lockedRows.map((r) => {
            const why = 'Locked - buy the ' + r.label + ' tier first';
            return '<div class="dr-set-row dr-set-row-info dr-set-pvbadge-row dr-set-pvbadge-locked">' +
                '<span class="dr-set-pvdot dr-set-pvtip dr-set-pvdot-locked dr-set-pvdot-' + esc(r.key) + '"' +
                    ' data-tip="' + esc(why) + '"></span>' +
                '<div class="dr-set-info-main">' +
                    '<p class="dr-set-info-title">' + esc(r.label) + '</p>' +
                    '<p class="dr-set-info-desc">' + esc(why) + '</p>' +
                '</div>' +
                '<label class="dr-set-toggle">' +
                    '<input type="checkbox" class="dr-set-switch" disabled>' +
                    '<span class="dr-set-track" aria-hidden="true"><span class="dr-set-knob"></span></span>' +
                    '<span class="dr-set-switch-text">Locked</span>' +
                '</label>' +
            '</div>';
        }).join('');

        const head = ownedRows.length
            ? '<p class="dr-set-note">' + ownedRows.filter((r) => !badgeIsHidden(r.key)).length +
                ' of ' + ownedRows.length + ' showing.</p>'
            : '<p class="dr-set-note">No Hexium badges yet - the locked rows unlock once their tier ' +
                'item is in your inventory.</p>';

        return head + rows + locked;
    }
    function previewOwnsAllTiers() {
        try { if (typeof isOwner === 'function' && isOwner()) return true; } catch (e) { }
        if (typeof TIERS === 'undefined' || !TIERS.length) return false;
        let list = [];
        try { list = (typeof ownedTiers === 'function') ? ownedTiers(state.data.id || state.viewedId) : []; } catch (e) { list = []; }
        try {
            const server = (typeof cfOwnTiers === 'function') ? cfOwnTiers() : [];
            server.forEach((k) => { if (list.indexOf(k) === -1) list.push(k); });
        } catch (e) { }
        return TIERS.every((t) => list.indexOf(t.key) !== -1);
    }

    function customizeColourRows() {
        let cur = '';
        try { cur = typeof badgeColorName === 'function' ? badgeColorName() : ''; } catch (e) { cur = ''; }
        const opts = (typeof TIERS !== 'undefined' ? TIERS : []).map((t) => ({ key: t.key, label: t.label }));

        const rainbowLocked = !previewOwnsAllTiers();

        const swatches = opts.map((o) => {
            const locked = !previewHasBadge(o.key);
            const on = !locked && cur === o.key;
            const tip = locked ? 'Locked - buy the ' + o.label + ' tier first' : '';
            return '<button type="button" class="dr-set-pvcolor' + (on ? ' dr-set-pvcolor-on' : '') +
                (locked ? ' dr-set-pvcolor-locked' : '') + '"' +
                ' data-pv-color="' + esc(o.key) + '"' +
                (tip ? ' data-tip="' + esc(tip) + '"' : '') +
                (locked ? ' disabled aria-disabled="true"' : '') + '>' +
                '<span class="dr-set-pvdot dr-set-pvdot-' + esc(o.key) + '"></span>' + esc(o.label) +
            '</button>';
        }).join('');

        const rainbow = '<button type="button" class="dr-set-pvcolor dr-set-pvcolor-rainbow' +
            (cur === 'rainbow' ? ' dr-set-pvcolor-on' : '') +
            (rainbowLocked ? ' dr-set-pvcolor-locked' : '') + '"' +
            ' data-pv-color="rainbow"' +
            (rainbowLocked
                ? ' data-tip="' + esc('Locked - available if you own all the Tiers') + '" disabled aria-disabled="true"'
                : '') + '>' +
            '<span class="dr-set-pvdot dr-set-pvdot-rainbow"></span>Rainbow' +
        '</button>';
        return '<div class="dr-set-pvcolors">' + swatches + rainbow + '</div>';
    }

    function profilePreviewName() {
        const nm = (state && state.data && state.data.name) ? String(state.data.name).trim() : '';
        return nm || 'yourname';
    }

    function profilePreviewVars() {
        let key = '';
        try { key = typeof badgeColorName === 'function' ? badgeColorName() : ''; } catch (e) { key = ''; }
        const bc = (key && typeof BADGE_COLORS !== 'undefined') ? BADGE_COLORS[key] : null;
        const acc = (typeof ACCENTS !== 'undefined' && typeof accentName === 'function') ? ACCENTS[accentName()] : null;

        const a = (bc && !bc.accent && bc.a) ? bc.a : (acc ? acc.a : '#5b8cff');
        const b = (bc && !bc.accent && bc.b) ? bc.b : (acc ? acc.b : '#3f6ae0');
        const glow = (bc && !bc.accent && bc.glow) ? bc.glow : ('rgba(' + (acc ? acc.rgb : '91,140,255') + ',.55)');
        const tierKey = (bc && !bc.accent) ? key : (bc && bc.accent ? 'accent' : '');

        return {
            style: '--tier:' + a + '; --tier2:' + b + '; --glow:' + glow + ';' +
                '--fx1:' + a + '; --fx2:' + b + ';',
            tier: tierKey,
            rainbow: !!(bc && bc.rainbow),
            label: (bc && bc.label) ? bc.label : 'Your badge',
        };
    }

    function secAgo(at) {
        const s = Math.max(0, Math.round((Date.now() - Number(at || 0)) / 1000));
        if (!at) return 'never';
        if (s < 60) return s + 's ago';
        const m = Math.round(s / 60);
        return m + 'm ago';
    }

    function secPersonRow(p) {
        const mine = String(p.id) === String((state && state.data) ? state.data.id : '');
        return '<div class="dr-sec-row">' +
            '<span class="dr-sec-dot"></span>' +
            '<div class="dr-sec-main">' +
                '<b>' + esc(p.name ? '@' + p.name : '#' + p.id) + (mine ? ' <i class="dr-sec-you">you</i>' : '') + '</b>' +
                '<span>id ' + esc(String(p.id)) + ' - online</span>' +
            '</div>' +
        '</div>';
    }

    function secTick() { }

    function settingsSecurityMarkup() {
        return '' +
            '<section class="dr-set-block dr-about">' +
                '<h2 class="dr-set-heading">' + esc(SETTINGS_SECURITY_TAB) + '</h2>' +
                '<div class="dr-set-card" id="dr-sec-lock" hidden>' +
                    '<p class="dr-set-group-title">Locked</p>' +
                    '<p class="dr-set-note">Owner PIN required. It never leaves the worker.</p>' +
                    '<div class="dr-sec-lockrow">' +
                        '<input class="dr-set-input dr-sec-pin" id="dr-sec-pin" type="password" maxlength="64"' +
                            ' placeholder="Owner PIN" autocomplete="off" spellcheck="false">' +
                        '<button type="button" class="dr-about-btn" id="dr-sec-unlock">Unlock</button>' +
                    '</div>' +
                    '<p class="dr-set-note" id="dr-sec-locknote" hidden>Wrong PIN.</p>' +
                '</div>' +
                '<div id="dr-sec-body" hidden>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Connections</p>' +
                    '<div class="dr-sec-big" id="dr-sec-online">?</div>' +
                    '<div class="dr-sec-people" id="dr-sec-people"><p class="dr-set-note">Reading the backend?</p></div>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Other connections</p>' +
                    '<div id="dr-sec-other"><p class="dr-set-note">Nobody offline right now.</p></div>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Profile badges</p>' +
                    '<div class="dr-sec-lockrow">' +
                        '<button type="button" class="dr-about-btn" data-sec-equip="all">All tiers</button>' +
                        '<button type="button" class="dr-about-btn" data-sec-equip="none">None</button>' +
                        '<button type="button" class="dr-about-btn" data-sec-equip="clear">Reset</button>' +
                    '</div>' +
                    '<p class="dr-set-note">Pins exactly what your profile shows. Claims from the skin cannot change it afterwards.</p>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Badge giver</p>' +
                    '<div class="dr-sec-lockrow">' +
                        '<input class="dr-set-input dr-sec-pin dr-sec-give" id="dr-sec-give" maxlength="40"' +
                            ' placeholder="id or name" autocomplete="off" spellcheck="false">' +
                        '<select class="dr-sec-tier" id="dr-sec-give-tier">' +
                            '<option value="all">All tiers</option>' +
                            '<option value="bronze">Bronze</option>' +
                            '<option value="iron">Iron</option>' +
                            '<option value="gold">Gold</option>' +
                            '<option value="diamond">Diamond</option>' +
                            '<option value="ruby">Ruby</option>' +
                            '<option value="emerald">Emerald</option>' +
                            '<option value="sapphire">Sapphire</option>' +
                            '<option value="clear">Remove all</option>' +
                        '</select>' +
                        '<button type="button" class="dr-about-btn" id="dr-sec-give-btn">Send</button>' +
                    '</div>' +
                    '<div class="dr-sec-progress" id="dr-sec-give-progress" hidden><span></span></div>' +
                    '<p class="dr-set-note" id="dr-sec-give-note" hidden></p>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Badge remover</p>' +
                    '<div class="dr-sec-lockrow">' +
                        '<input class="dr-set-input dr-sec-pin dr-sec-take" id="dr-sec-take" maxlength="40"' +
                            ' placeholder="id or name" autocomplete="off" spellcheck="false">' +
                        '<select class="dr-sec-tier" id="dr-sec-take-tier">' +
                            '<option value="all">All badges</option>' +
                            '<option value="bronze">Bronze</option>' +
                            '<option value="iron">Iron</option>' +
                            '<option value="gold">Gold</option>' +
                            '<option value="diamond">Diamond</option>' +
                            '<option value="ruby">Ruby</option>' +
                            '<option value="emerald">Emerald</option>' +
                            '<option value="sapphire">Sapphire</option>' +
                        '</select>' +
                        '<button type="button" class="dr-about-btn" id="dr-sec-take-btn">Remove</button>' +
                    '</div>' +
                    '<label class="dr-sec-check">' +
                        '<input type="checkbox" id="dr-sec-take-claimed">' +
                        '<span>Also remove what they claimed themselves</span>' +
                    '</label>' +
                    '<div class="dr-sec-progress" id="dr-sec-take-progress" hidden><span></span></div>' +
                    '<p class="dr-set-note" id="dr-sec-take-note" hidden></p>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Info loader</p>' +
                    '<div class="dr-sec-lockrow">' +
                        '<input class="dr-set-input dr-sec-pin dr-sec-q" id="dr-sec-q" maxlength="40"' +
                            ' placeholder="name or id" autocomplete="off" spellcheck="false">' +
                        '<button type="button" class="dr-about-btn" id="dr-sec-find">Search</button>' +
                    '</div>' +
                    '<div id="dr-sec-found"></div>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Backend</p>' +
                    '<div class="dr-sec-row">' +
                        '<span class="dr-sec-dot dr-sec-dot-wait" id="dr-sec-state"></span>' +
                        '<div class="dr-sec-main"><b id="dr-sec-health">checking...</b>' +
                        '<span id="dr-sec-api" class="dr-sec-blur">...</span></div>' +
                    '</div>' +
                '</div>' +
                '</div>' +
            '</section>';
    }

    let secTimer = 0;
    let secTickTimer = 0;

    function secPaint(snap) {
        const big = document.getElementById('dr-sec-online');
        const people = document.getElementById('dr-sec-people');
        const health = document.getElementById('dr-sec-health');
        const api = document.getElementById('dr-sec-api');

        const lock = document.getElementById('dr-sec-lock');
        const body = document.getElementById('dr-sec-body');
        if (lock) setHidden(lock, !snap.locked);
        if (body) setHidden(body, !!snap.locked);

        if (snap.offline) {
            if (big) big.textContent = '--';
            if (people) people.innerHTML = '<p class="dr-set-note">No backend configured.</p>';
            if (health) health.textContent = 'Offline';
            if (api) api.textContent = '';
            return;
        }

        if (snap.locked) {
            if (big) big.textContent = '--';
            if (people) people.innerHTML = '<p class="dr-set-note">Enter the PIN to see connections.</p>';
            if (health) health.textContent = 'Locked';
            if (api) api.textContent = '';
            return;
        }
        const stateDot = document.getElementById('dr-sec-state');
        if (stateDot) {
            stateDot.classList.toggle('dr-sec-dot-off', !snap.ok);
            stateDot.classList.remove('dr-sec-dot-wait');
        }
        if (api) api.textContent = (typeof CF_API === 'string' && CF_API) ? CF_API : 'no backend configured';
        if (health) health.textContent = snap.ok ? 'Worker reachable' : 'Worker unreachable';

        if (big && typeof snap.online === 'number') {
            const text = String(snap.online);
            if (big.textContent !== text) big.textContent = text;
        }

        if (people) {
            secLiveIds = {};
            snap.people.forEach((p) => { secLiveIds[String(p.id)] = true; });
            people.innerHTML = snap.people.length
                ? snap.people.map(secPersonRow).join('')
                : '<p class="dr-set-note">Nobody connected right now.</p>';
            if (secLastRecent) secPaintRecent(secLastRecent);
        }
    }

    function secOtherRow(r) {
        return '<div class="dr-sec-row">' +
            '<span class="dr-sec-dot dr-sec-dot-off"></span>' +
            '<div class="dr-sec-main">' +
                '<b>' + esc(r.name ? '@' + r.name : '#' + r.id) + '</b>' +
            '</div>' +
        '</div>';
    }

    let secLiveIds = {};
    let secLastRecent = null;

    function secPaintRecent(res) {
        const box = document.getElementById('dr-sec-other');
        if (!box) return;
        const rows = (res && Array.isArray(res.rows))
            ? res.rows.filter((r) => !r.online && !secLiveIds[String(r.id)] && String(r.id).indexOf('c_') !== 0)
            : [];
        box.innerHTML = rows.length
            ? rows.slice(0, 12).map(secOtherRow).join('')
            : '<p class="dr-set-note">Nobody offline right now.</p>';
    }

    const SEC_COUNTRIES = {
        DE: 'Germany', RO: 'Romania', US: 'United States', GB: 'United Kingdom',
        UK: 'United Kingdom', CA: 'Canada', FR: 'France', NL: 'Netherlands',
        PL: 'Poland', ES: 'Spain', IT: 'Italy', SE: 'Sweden', NO: 'Norway',
        FI: 'Finland', DK: 'Denmark', TR: 'Turkey', RU: 'Russia', UA: 'Ukraine',
        BR: 'Brazil', AR: 'Argentina', MX: 'Mexico', AU: 'Australia', NZ: 'New Zealand',
        JP: 'Japan', KR: 'South Korea', CN: 'China', IN: 'India', ID: 'Indonesia',
        PH: 'Philippines', TH: 'Thailand', VN: 'Vietnam', SG: 'Singapore',
        AE: 'UAE', SA: 'Saudi Arabia', IL: 'Israel', EG: 'Egypt', ZA: 'South Africa',
        NG: 'Nigeria', PT: 'Portugal', IE: 'Ireland', BE: 'Belgium', AT: 'Austria',
        CH: 'Switzerland', CZ: 'Czechia', HU: 'Hungary', GR: 'Greece', BG: 'Bulgaria',
    };

    function secPlace(r) {
        if (!r || (!r.ip && !r.ipv6)) return 'not logged';
        const addr = r.ip || r.ipv6;
        const code = String(r.country || '').toUpperCase();
        if (!code) return addr;
        const name = SEC_COUNTRIES[code] || code;
        return addr + ' (' + name + ' - ' + code + ')';
    }
    function secFoundCard(r) {
        const bits = [
            ['id', r.id],
            ['last online', secAgo(r.at)],
            ['first seen', secAgo(r.first)],
            ['robux', r.robux || 'n/a'],
            ['tix', r.tix || 'n/a'],
            ['badges', (r.tiers || []).join(', ') || 'none'],
            ['ip', secPlace(r)],
        ];
        return '<div class="dr-sec-row">' +
            '<span class="dr-sec-dot' + (r.online ? '' : ' dr-sec-dot-off') + '"></span>' +
            '<div class="dr-sec-main">' +
                '<b>' + esc(r.name ? '@' + r.name : '#' + r.id) + '</b>' +
                bits.map((pair) => '<span>' + esc(pair[0] + ': ' + pair[1]) + '</span>').join('') +
            '</div>' +
        '</div>';
    }

    function secRemove() {
        const input = document.getElementById('dr-sec-take');
        const tierSel = document.getElementById('dr-sec-take-tier');
        const chk = document.getElementById('dr-sec-take-claimed');
        const btn = document.getElementById('dr-sec-take-btn');
        const bar = document.getElementById('dr-sec-take-progress');
        const note = document.getElementById('dr-sec-take-note');
        if (!input || !btn || typeof cfRevoke !== 'function') return;

        const who = String(input.value || '').trim();
        if (!who) return;
        const tier = tierSel ? tierSel.value : 'all';
        const claimed = !!(chk && chk.checked);

        btn.disabled = true;
        if (note) setHidden(note, true);
        if (bar) {
            setHidden(bar, false);
            const fill = bar.querySelector('span');
            if (fill) { fill.style.transition = 'none'; fill.style.width = '0%'; }
        }

        const started = Date.now();
        const tick = setInterval(() => {
            const pct = Math.min(100, Math.round(((Date.now() - started) / 5000) * 100));
            const fill = bar && bar.querySelector('span');
            if (fill) { fill.style.transition = 'width .2s linear'; fill.style.width = pct + '%'; }
        }, 100);

        Promise.all([cfRevoke(who, tier, claimed), new Promise((r) => setTimeout(r, 5000))]).then((res) => {
            const out = res && res[0];
            clearInterval(tick);
            const fill = bar && bar.querySelector('span');
            if (fill) fill.style.width = '100%';
            setTimeout(() => { if (bar) setHidden(bar, true); }, 300);

            btn.disabled = false;
            if (!note) return;
            setHidden(note, false);
            if (out && out.ok) {
                note.textContent = 'Removed from ' + who + ' - left: ' + ((out.tiers || []).join(', ') || 'none');
                input.value = '';
            } else if (out && out.error === 'not found') {
                note.textContent = 'That id or name was never seen on the backend.';
            } else if (out && out.error === 'locked') {
                note.textContent = 'PIN rejected by the worker.';
            } else {
                note.textContent = 'Remove failed - check the worker deploy.';
            }
        });
    }
    function secGive() {
        const input = document.getElementById('dr-sec-give');
        const tierSel = document.getElementById('dr-sec-give-tier');
        const btn = document.getElementById('dr-sec-give-btn');
        const bar = document.getElementById('dr-sec-give-progress');
        const note = document.getElementById('dr-sec-give-note');
        if (!input || !btn || typeof cfGrant !== 'function') return;

        const who = String(input.value || '').trim();
        const tier = tierSel ? tierSel.value : 'all';
        if (!who) return;

        btn.disabled = true;
        if (note) setHidden(note, true);
        if (bar) {
            setHidden(bar, false);
            const fill = bar.querySelector('span');
            if (fill) { fill.style.transition = 'none'; fill.style.width = '0%'; }
        }

        const started = Date.now();
        const tick = setInterval(() => {
            const pct = Math.min(100, Math.round(((Date.now() - started) / 5000) * 100));
            const fill = bar && bar.querySelector('span');
            if (fill) { fill.style.transition = 'width .2s linear'; fill.style.width = pct + '%'; }
        }, 100);

        Promise.all([cfGrant(who, tier), new Promise((r) => setTimeout(r, 5000))]).then((res) => {
            const out = res && res[0];
            clearInterval(tick);
            const fill = bar && bar.querySelector('span');
            if (fill) fill.style.width = '100%';
            setTimeout(() => { if (bar) setHidden(bar, true); }, 300);

            btn.disabled = false;
            if (!note) return;
            setHidden(note, false);
            if (out && out.ok) {
                note.textContent = 'Given to ' + who + ' -> ' + ((out.tiers || []).join(', ') || 'none');
                input.value = '';
            } else if (out && out.error === 'not found') {
                note.textContent = 'That id or name was never seen on the backend.';
            } else if (out && out.error === 'locked') {
                note.textContent = 'PIN rejected by the worker.';
            } else {
                note.textContent = 'Send failed - check the worker deploy.';
            }
        });
    }
    function secFind() {
        const input = document.getElementById('dr-sec-q');
        const box = document.getElementById('dr-sec-found');
        if (!input || !box || typeof cfLookup !== 'function') return;
        const q = String(input.value || '').trim();
        if (!q) return;
        box.innerHTML = '<p class="dr-set-note">Searching...</p>';
        cfLookup(q).then((res) => {
            const rows = (res && Array.isArray(res.rows)) ? res.rows : [];
            box.innerHTML = rows.length
                ? rows.map(secFoundCard).join('')
                : '<p class="dr-set-note">Nobody with that name or id was logged.</p>';
        });
    }

    function secRefresh() {
        if (typeof cfSecurity !== 'function') return;
        cfSecurity((snap) => {
            if (!state.settingsSecurity) return;
            secPaint(snap);
        });
        if (typeof cfRecent === 'function') {
            cfRecent().then((res) => {
                if (!state.settingsSecurity) return;
                secLastRecent = res;
                secPaintRecent(res);
            });
        }
    }
    function settingsCustomizeMarkup() {
        const pv = profilePreviewVars();
        const name = profilePreviewName();
        const head = (state && state.data && state.data.headshot) ? String(state.data.headshot) : '';
        const initial = (name.charAt(0) || 'D').toUpperCase();
        const prof = (state && state.data && state.data.profile) ? state.data.profile : {};

        const avatar = head
            ? '<img class="dr-pavatar" alt="Profile" src="' + esc(head) + '">'
            : '<div class="dr-pavatar dr-head-fb">' + esc(initial) + '</div>';

        let status = '';
        try {
            const selfId = String((state.data && state.data.id) || '');
            const seenId = String((prof && prof.id) || '');
            if (prof && prof.status && (!seenId || seenId === selfId)) status = String(prof.status).trim();
            if (!status) status = String(localStorage.getItem('draco.self.status') || '').trim();
        } catch (e) { status = ''; }

        let serverTiers = null;
        try {
            if (typeof cfSyncTiers === 'function') {
                serverTiers = cfSyncTiers(String((state.data && state.data.id) || ''));
            }
        } catch (e) { serverTiers = null; }
        const showsTier = (key) => {
            if (badgeIsHidden(key)) return false;
            if (Array.isArray(serverTiers)) return serverTiers.indexOf(key) !== -1;
            return previewHasBadge(key);
        };

        const tiles = (typeof TIERS !== 'undefined' ? TIERS : [])
            .filter((t) => showsTier(t.key))
            .map((t) => '<span class="dr-badge-wrap dr-tier-wrap" data-tip="' +
                esc(t.label + ' tier - ' + t.amount + ' R$') + '">' +
                '<span class="dr-tier dr-tier-' + esc(t.key) + '">' +
                    '<span class="dr-tier-letter">D</span>' +
                '</span>' +
            '</span>').join('');

        const founder = (typeof isOwner === 'function' && isOwner() && !badgeIsHidden('founder'))
            ? '<span class="dr-badge-wrap dr-founder-wrap" data-tip="Founder of Draco\'s Hexium">' +
                '<span class="dr-founder-d"><span class="dr-founder-letter">D</span></span>' +
              '</span>'
            : '';
        let siteBadges = [];
        try {
            const rawBadges = localStorage.getItem('draco.self.badges');
            if (rawBadges) siteBadges = JSON.parse(rawBadges) || [];
        } catch (e) { siteBadges = []; }
        const siteHtml = (Array.isArray(siteBadges) ? siteBadges : []).slice(0, 8).map((b) => {
            const tip = esc(b.title || b.alt || 'Badge');
            return b.src
                ? '<span class="dr-badge-wrap" data-tip="' + tip + '">' +
                    '<img class="dr-badge-img" src="' + esc(b.src) + '" alt="' + esc(b.alt || '') + '">' +
                  '</span>'
                : '<span class="' + esc(b.cls || 'dr-badge-img') + '" data-tip="' + tip + '"></span>';
        }).join('');

        const stats = (prof && Array.isArray(prof.stats)) ? prof.stats.filter((s) => s && s.label && s.value) : [];
        const statsHtml = stats.length
            ? '<div class="dr-set-pvstats">' + stats.map((s) =>
                  '<div class="dr-set-pvstat"><span>' + esc(s.label) + '</span><b>' + esc(s.value) + '</b></div>'
              ).join('') + '</div>'
            : '';

        return '' +
            '<section class="dr-set-block dr-about">' +
                '<h2 class="dr-set-heading">' + esc(SETTINGS_CUSTOMIZE_TAB) + '</h2>' +
                '<div class="dr-set-card">' +
                    '<p class="dr-set-group-title">Your profile, as others see it</p>' +
                    '<div class="dr-phead dr-set-pvhead">' +
                        '<div class="dr-pavatar-wrap">' + avatar + '</div>' +
                        '<div class="dr-phead-right">' +
                            '<div class="dr-name-row">' +
                                '<h2 class="dr-pname">' +
                                    '<span class="dr-pname-text dr-set-pvname' +
                                        (pv.rainbow ? ' dr-set-pvname-rainbow' : '') + '" style="' +
                                        pv.style + '">' + esc(name) + '</span>' +
                                '</h2>' +
                                '<span class="dr-badges">' + founder + tiles + siteHtml + '</span>' +
                            '</div>' +
                            (status ? '<p class="dr-pbio">' + esc(status) + '</p>' : '') +
                            statsHtml +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="dr-set-card">' +
                    customizeBadgeTop() +
                    '<p class="dr-set-group-title">Badges on your profile</p>' +
                    customizeBadgeRows() +
                    '<p class="dr-set-group-title dr-set-gap">Name color</p>' +
                    customizeColourRows() +
                    customizeBadgeSave() +
                '</div>' +
            '</section>';
    }
    function filterSettings(q) {
        const wrap = document.getElementById('dr-set-content');
        if (!wrap) return;
        const needle = String(q || '').trim().toLowerCase();
        wrap.querySelectorAll('.dr-set-card').forEach((card) => {
            const text = (card.textContent || '').toLowerCase();
            card.hidden = !!needle && text.indexOf(needle) === -1;
        });
    }

    function renderSettings() {
        const s = state.data.settings || {};
        const d = document;

        setText(d.getElementById('dr-set-title'), s.title || 'My Settings');

        const sideEl = d.getElementById('dr-set-side');
        if (sideEl) {
            const html = (s.tabs || []).map((t) => {
                const ours = t.custom || t.about || t.customize || t.security;
                const on = t.security ? !!state.settingsSecurity
                    : (t.customize ? !!state.settingsCustomize
                    : (t.custom ? !!state.settingsCustom
                    : (t.about ? !!state.settingsAbout
                    : (!state.settingsCustom && !state.settingsAbout && !state.settingsCustomize &&
                       !state.settingsSecurity && !!t.active))));
                return '<button type="button" class="dr-set-tab' + (ours ? ' dr-set-tab-ours' : '') +
                    (on ? ' dr-set-tab-on' : '') + '" data-settab="' + esc(t.label) + '">' +
                    esc(t.label) +
                '</button>';
            }).join('');
            if (sideEl.getAttribute('data-hash') !== html) {
                sideEl.innerHTML = html;
                sideEl.setAttribute('data-hash', html);
            }
        }

        const contentEl = d.getElementById('dr-set-content');
        if (!contentEl) return;

        if (state.settingsSecurity) {
            contentEl.innerHTML = settingsSecurityMarkup();
            contentEl.setAttribute('data-hash', 'security');
            try { if (typeof bgSyncLook === 'function') bgSyncLook(); } catch (e) { }
            try { secPaint({ ok: false, locked: !(typeof cfPin === 'function' && cfPin()) }); } catch (e) { }
            secRefresh();
            if (secTimer) clearInterval(secTimer);
            secTimer = setInterval(() => {
                if (!state.settingsSecurity || run.stopped) { clearInterval(secTimer); secTimer = 0; return; }
                secRefresh();
            }, 5000);
            if (secTickTimer) clearInterval(secTickTimer);
            secTickTimer = setInterval(() => {
                if (!state.settingsSecurity || run.stopped) { clearInterval(secTickTimer); secTickTimer = 0; return; }
                secTick();
            }, 1000);
            return;
        }

        if (state.settingsAbout) {
            contentEl.innerHTML = settingsAboutMarkup();
            contentEl.setAttribute('data-hash', 'about');
            try { if (typeof bgSyncLook === 'function') bgSyncLook(); } catch (e) { }
            return;
        }

        if (state.settingsCustom) {
            const stats = (typeof VAL !== 'undefined' && VAL.stats) ? VAL.stats : null;
            const on = typeof valOn === 'function' ? valOn() : true;
            const busy = !!state.settingsStatsBusy;

            const statRow = (label, value, cls) => '' +
                '<div class="dr-set-stat"><span class="dr-set-stat-label">' + esc(label) + '</span>' +
                '<span class="dr-set-stat-value ' + (cls || '') + '">' + esc(value) + '</span></div>';

            const busyRow = (label) => '' +
                '<div class="dr-set-stat dr-set-stat-busy"><span class="dr-set-stat-label">' + esc(label) + '</span>' +
                '<span class="dr-set-stat-value"><span class="dr-av-spinner"></span></span></div>';

            const logs = typeof logsOn === 'function' ? logsOn() : false;
            const antiLag = typeof antiLagOn === 'function' ? antiLagOn() : true;
            const antiCrash = typeof antiCrashOn === 'function' ? antiCrashOn() : true;
            const loadFirst = typeof loadFirstOn === 'function' ? loadFirstOn() : false;

            const setSwitch = (id, checked) => '' +
                '<input type="checkbox" class="dr-set-switch" id="' + id + '"' + (checked ? ' checked' : '') + '>' +
                '<span class="dr-set-track" aria-hidden="true"><span class="dr-set-knob"></span></span>';

            const fastRow = (id, title, desc, kind, tag) => {
                const unlocked = typeof extraUnlocked === 'function' && extraUnlocked();
                const on = unlocked && typeof fastOn === 'function' && fastOn(kind);
                if (!unlocked) {
                    return '<div class="dr-set-row dr-set-row-info dr-set-row-locked">' +
                        '<div class="dr-set-info-main">' +
                            '<p class="dr-set-info-title">' + esc(title) +
                                (tag ? '<span class="dr-set-tagline">' + esc(tag) + '</span>' : '') +
                            '</p>' +
                            '<p class="dr-set-info-desc">' + esc(desc) + '</p>' +
                        '</div>' +
                        '<label class="dr-set-toggle dr-set-toggle-locked">' +
                            '<input type="checkbox" class="dr-set-switch" disabled>' +
                            '<span class="dr-set-track" aria-hidden="true"><span class="dr-set-knob"></span></span>' +
                            '<span class="dr-set-switch-text">Off</span>' +
                        '</label>' +
                    '</div>';
                }
                return perfRow(id, title, desc, on, '', tag);
            };

            const perfRow = (id, title, desc, checked, extraCls, tag) => '' +
                '<div class="dr-set-row dr-set-row-info' + (extraCls ? ' ' + extraCls : '') + '">' +
                    '<div class="dr-set-info-main">' +
                        '<p class="dr-set-info-title">' + esc(title) +
                            (tag ? '<span class="dr-set-tagline">' + esc(tag) + '</span>' : '') +
                        '</p>' +
                        '<p class="dr-set-info-desc">' + esc(desc) + '</p>' +
                    '</div>' +
                    '<label class="dr-set-toggle">' +
                        setSwitch(id, checked) +
                        '<span class="dr-set-switch-text">' + (checked ? 'On' : 'Off') + '</span>' +
                    '</label>' +
                '</div>';

            const custom = '' +
                '<section class="dr-set-block">' +
                    '<h2 class="dr-set-heading">' + esc(SETTINGS_CUSTOM_TAB) + '</h2>' +
                    '<div class="dr-set-searchbox">' +
                        '<svg class="dr-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
                            ' stroke-width="2" aria-hidden="true" focusable="false">' +
                            '<path stroke-linecap="round" stroke-linejoin="round"' +
                                ' d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>' +
                        '</svg>' +
                        '<input id="dr-set-search" class="dr-search-input" type="search"' +
                            ' placeholder="Search" maxlength="120" autocomplete="off"' +
                            ' autocorrect="off" autocapitalize="off" spellcheck="false">' +
                    '</div>' +
                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Trading</p>' +
                        '<div class="dr-set-row dr-set-row-info dr-set-row-locked">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Trading Helper' +
                                    '<span class="dr-set-tagline">Dropping on next update</span>' +
                                '</p>' +
                                '<p class="dr-set-info-desc">Reads the trade and points at the right button. ' +
                                    'Off for now - it is dropping on next update.</p>' +
                            '</div>' +
                            '<label class="dr-set-toggle dr-set-toggle-locked">' +
                                '<input type="checkbox" class="dr-set-switch" disabled>' +
                                '<span class="dr-set-track" aria-hidden="true"><span class="dr-set-knob"></span></span>' +
                                '<span class="dr-set-switch-text">Off</span>' +
                            '</label>' +
                        '</div>' +
                        perfRow('dr-set-guard', 'Anti-Loss Guard',
                            'Warns you before a losing trade is accepted.', guardOn(), '', '') +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Warn me below</p>' +
                                '<p class="dr-set-info-desc">Loss % that triggers the warning.</p>' +
                            '</div>' +
                            '<label class="dr-set-slider">' +
                                '<input type="range" id="dr-set-guardpct" min="5" max="60" step="5" value="' + guardPct() + '">' +
                                '<span class="dr-set-slider-val" id="dr-set-guardpct-val">' + guardPct() + '%</span>' +
                            '</label>' +
                        '</div>' +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Trade history</p>' +
                                '<p class="dr-set-info-desc">Won and lost across your completed trades.</p>' +
                            '</div>' +
                            '<button type="button" class="dr-set-rowbtn" id="dr-set-stats-refresh">Recalculate</button>' +
                        '</div>' +
                        (busy
                            ? '<div class="dr-set-stats">' +
                                busyRow('Won') + busyRow('Lost') + busyRow('Net') +
                              '</div>' +
                              '<p class="dr-set-note">Recalculating...</p>'
                            : (stats
                                ? '<div class="dr-set-stats">' +
                                    statRow('Won', '+' + valFmt(stats.won), 'dr-set-stat-win') +
                                    statRow('Lost', '-' + valFmt(stats.lost), 'dr-set-stat-lose') +
                                    statRow('Net', (stats.net > 0 ? '+' : '') + valFmt(stats.net),
                                        stats.net > 0 ? 'dr-set-stat-win' : stats.net < 0 ? 'dr-set-stat-lose' : '') +
                                  '</div>' +
                                  '<p class="dr-set-note">' + stats.wins + ' won, ' + stats.losses +
                                    ' lost of ' + stats.counted + ' trades.</p>'
                                : '<p class="dr-set-note">' +
                                    (on ? 'Loading...' : 'Needs Item Values on.') +
                                  '</p>')) +
                        '<p class="dr-set-note">Fires only when both sides have a price.</p>' +
                    '</div>' +

                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Items &amp; values</p>' +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Item Values</p>' +
                                '<p class="dr-set-info-desc">RAP and values from heximons.lol, cached 30 min.</p>' +
                            '</div>' +
                            '<label class="dr-set-toggle">' +
                                setSwitch('dr-set-values', on) +
                                '<span class="dr-set-switch-text">' + (on ? 'On' : 'Off') + '</span>' +
                            '</label>' +
                        '</div>' +
                        perfRow('dr-set-valbadges', 'Value Badges',
                            'RAP value on item tiles.', valBadgesOn(), '', '') +
                        '<p class="dr-set-note">' + (VAL.map ? VAL.map.size + ' items loaded' : 'Loading...') + '</p>' +
                    '</div>' +

                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Performance' +
                            (extraUnlocked()
                                ? ' <span class="dr-set-ranktag">SAPPHIRE RANK ONLY</span>'
                                : ' <span class="dr-set-locktag">Sapphire only</span>') +
                        '</p>' +
                        fastRow('dr-set-fast-load', 'Instant Pages',
                            'Loads the page you are about to open ahead of time, so it appears at once.', 'load', '') +
                        fastRow('dr-set-fast-block', 'Clean Connections',
                            'Stops advertising and tracking services from loading in the background.', 'block', '') +
                        fastRow('dr-set-fast-anim', 'Steady Motion',
                            'Stops endless looping animations. Everything else keeps its normal speed.', 'anim', '') +
                        fastRow('dr-set-fast-skip', 'Skip Loading',
                            'Removes the boot screen and intro fades so pages appear immediately.', 'skip', '') +
                        fastRow('dr-set-fast-buy', 'Instant Buy',
                            'Skips the confirm step and sends the purchase the moment you press Buy.', 'buy', '') +
                        '</div>' +

                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Appearance</p>' +
                        perfRow('dr-set-greet-on', 'Greeting',
                            'Shows the line above your name on Home.', greetOn(), '', '') +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Greeting line</p>' +
                                '<p class="dr-set-info-desc">What it says when it is shown.</p>' +
                            '</div>' +
                            '<select class="dr-set-input dr-set-select" id="dr-set-greeting">' +
                                '<option value="random"' + (greetPref() === 'random' ? ' selected' : '') + '>Random</option>' +
                                GREETINGS.map((g) => '<option value="' + esc(g) + '"' +
                                    (greetPref() === g ? ' selected' : '') + '>' + esc(g) + '</option>').join('') +
                            '</select>' +
                        '</div>' +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Accent Color</p>' +
                                '<p class="dr-set-info-desc">Theme color for buttons and highlights.</p>' +
                            '</div>' +
                            '<div class="dr-accent-pick">' +
                            '<select class="dr-set-input dr-set-select" id="dr-set-accent">' +
                                ACCENT_ORDER.map((k) =>
                                    '<option value="' + k + '"' + (accentName() === k ? ' selected' : '') + '>' +
                                    esc(ACCENTS[k].label) + '</option>').join('') +
                                (ACCENT_ORDER.indexOf(accentName()) === -1 && ACCENTS[accentName()]
                                    ? '<option value="' + accentName() + '" selected>Badge Color (selected)</option>'
                                    : '') +
                            '</select>' +
                            '<input type="color" class="dr-accent-color" id="dr-set-accent-color"' +
                                ' value="' + esc((typeof accentCustom === 'function' && accentCustom()) ||
                                    (ACCENTS[accentName()] || {}).a || '#5b8cff') + '"' +
                                ' title="Pick any accent color">' +
                            '</div>' +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Badge Accent Color</p>' +
                                '<p class="dr-set-info-desc">Color of the badge next to your name.</p>' +
                            '</div>' +
                            (typeof badgeColorOwned === 'function' && badgeColorOwned().length
                                ? '<select class="dr-set-input dr-set-select" id="dr-set-badgecolor">' +
                                    '<option value="accent"' + ((!badgeColorName() || badgeColorName() === 'accent') ? ' selected' : '') +
                                        '>Accent Color (default)</option>' +
                                    badgeColorOwned().map((k) =>
                                        '<option value="' + k + '"' +
                                        (badgeColorName() === k ? ' selected' : '') + '>' +
                                        esc(BADGE_COLORS[k].label) + '</option>').join('') +
                                  '</select>'
                                : '<button type="button" class="dr-set-locked dr-set-locked-btn" id="dr-set-badgecolor-shop"' +
                                    ' title="Open Draco\'s Shop">Locked &middot; Draco\'s Shop</button>') +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Website</p>' +
                        '<div class="dr-set-row dr-set-row-info dr-set-pvbadge-row dr-set-preview-row">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Preview</p>' +
                                '<p class="dr-set-info-desc">Shows only the background, with a way back.</p>' +
                            '</div>' +
                            '<button type="button" class="dr-nav-preview-btn' +
                                (bgPreview() ? ' dr-nav-preview-on' : '') + '" id="dr-set-bg-preview">' +
                                (bgPreview() ? 'Back to Settings' : 'Preview') +
                            '</button>' +
                        '</div>' +
                        perfRow('dr-set-bg-match', 'Match Colors',
                            'Theme accent follows the background.', bgMatchOn(), '', '') +
                        perfRow('dr-set-bg-glass', 'Gloss Theme',
                            'Panels and buttons go see-through - background or not.', bgGlassOn(), '', '') +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Website Background</p>' +
                                '<p class="dr-set-info-desc">Image, GIF or MP4 behind the skin. ' +
                                    esc(typeof bgStatusText === 'function' ? bgStatusText() : 'None set.') + '</p>' +
                            '</div>' +
                            '<div class="dr-set-bg-actions">' +
                                '<label class="dr-set-rowbtn dr-set-bg-pick">Upload' +
                                    '<input type="file" id="dr-set-bg-file" hidden' +
                                        ' accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm">' +
                                '</label>' +
                                ((typeof bgHas === 'function' && bgHas())
                                    ? '<button type="button" class="dr-set-rowbtn" id="dr-set-bg-clear">Remove</button>'
                                    : '') +
                            '</div>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Performance</p>' +
                        perfRow('dr-set-antilag', 'Anti-Lag',
                            'Blocks ads, video and animations behind the skin.', antiLag, '', '') +
                        perfRow('dr-set-anticrash', 'Anti-Crash',
                            'Hides the raw site until the skin is ready.', antiCrash, '', '') +
                        perfRow('dr-set-loadfirst', 'Always Load First',
                            'Loads the skin from cache before the site finishes.', loadFirst, 'dr-set-row-dim', '') +
                        perfRow('dr-set-debloat', 'Debloat',
                            'Blocks ads, autoplay and prefetch, lazy-loads images.',
                            (typeof debloatOn === 'function' ? debloatOn() : false), '', 'Beta') +
                        perfRow('dr-set-cacheclean', 'Cache Cleaner',
                            'Drops cached site files and API answers on load. Off by default.',
                            (typeof cacheCleanOn === 'function' ? cacheCleanOn() : false), '', '') +
                        '<p class="dr-set-note">Debloat: beta, off by default. Removed boxes need a reload to return. ' +
                            ((typeof debloatOn === 'function' && debloatOn())
                                ? (typeof debloatCount === 'number' ? debloatCount : 0) + ' cleaned this session.'
                                : 'Traffic stays normal while off.') + '</p>' +
                        '<p class="dr-set-note">Anti-Lag, Anti-Crash and Load First ship on; Load First asks first.</p>' +
                    '</div>' +

                    '<div class="dr-set-card">' +
                        '<p class="dr-set-group-title">Advanced</p>' +
                        '<div class="dr-set-row dr-set-row-info">' +
                            '<div class="dr-set-info-main">' +
                                '<p class="dr-set-info-title">Logs-Output</p>' +
                                '<p class="dr-set-info-desc">Self-checks and recent events, for bug testing.</p>' +
                            '</div>' +
                            '<label class="dr-set-toggle">' +
                                setSwitch('dr-set-logs', logs) +
                                '<span class="dr-set-switch-text">' + (logs ? 'On' : 'Off') + '</span>' +
                            '</label>' +
                        '</div>' +
                        '<p class="dr-set-note">Panel on the right edge: green works, red missing.</p>' +
                    '</div>' +
                    '</div>' +
                '</section>';

            if (contentEl.getAttribute('data-hash') !== custom) {
                contentEl.innerHTML = custom;
                contentEl.setAttribute('data-hash', custom);
                const q = state.settingsQuery || '';
                const inp = document.getElementById('dr-set-search');
                if (inp) inp.value = q;
                if (q && typeof filterSettings === 'function') filterSettings(q);
                try { if (typeof bgSyncLook === 'function') bgSyncLook(); } catch (e) { }
            }
            return;
        }
        let saveIndex = 0;

        const html = (s.blocks || []).map((block) => {
            const cards = (block.cards || []).map((card) => {
                const fields = (card.fields || []).map((f) => {
                    if (f.kind === 'row') {
                        return '' +
                            '<div class="dr-set-row">' +
                                '<div class="dr-set-row-main">' +
                                    '<span class="dr-set-row-label">' + esc(f.label) + ':</span> ' +
                                    '<span class="dr-set-row-value">' + esc(f.value) + '</span>' +
                                    (f.note ? '<span class="dr-set-row-ok">&#10003; ' + esc(f.note) + '</span>' : '') +
                                '</div>' +
                                (f.edit
                                    ? '<button type="button" class="dr-set-edit" data-setedit="' + esc(f.edit) +
                                        '" title="' + esc(f.edit) + '" aria-label="' + esc(f.edit) + '">' +
                                        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
                                        '<path d="M4 20h4l10-10-4-4L4 16v4Z" stroke-linejoin="round"/></svg>' +
                                      '</button>'
                                    : '') +
                            '</div>';
                    }

                    if (f.kind === 'info') {
                        return '' +
                            '<div class="dr-set-row dr-set-row-info">' +
                                '<div class="dr-set-info-main">' +
                                    (f.title ? '<p class="dr-set-info-title">' + esc(f.title) + '</p>' : '') +
                                    (f.desc ? '<p class="dr-set-info-desc">' + esc(f.desc) + '</p>' : '') +
                                '</div>' +
                                (f.status
                                    ? '<span class="dr-set-info-status">' + esc(f.status) + '</span>'
                                    : '') +
                                (f.action
                                    ? '<button type="button" class="dr-set-rowbtn" data-setrowbtn="' + esc(f.action) + '">' +
                                        esc(f.action) + '</button>'
                                    : '') +
                            '</div>';
                    }

                    if (f.kind === 'text') {
                        const id = 'dr-set-f' + (f.ctrl >= 0 ? f.ctrl : Math.random().toString(36).slice(2));
                        return '' +
                            '<label class="dr-set-field">' +
                                '<span class="dr-set-label">' + esc(f.label) + '</span>' +
                                (f.multiline
                                    ? '<textarea class="dr-set-input dr-set-area" data-setctrl="' + f.ctrl + '"' +
                                        ' placeholder="' + esc(f.placeholder) + '"' +
                                        (f.maxlength ? ' maxlength="' + esc(f.maxlength) + '"' : '') + '>' +
                                        esc(f.value) + '</textarea>'
                                    : '<input type="text" class="dr-set-input" data-setctrl="' + f.ctrl + '"' +
                                        ' value="' + esc(f.value) + '" placeholder="' + esc(f.placeholder) + '"' +
                                        (f.maxlength ? ' maxlength="' + esc(f.maxlength) + '"' : '') + ' autocomplete="off">') +
                                (f.multiline && f.maxlength
                                    ? '<span class="dr-set-charcount" data-charcount="' + f.ctrl + '">' +
                                        esc(String(f.value || '').length + ' / ' + f.maxlength) + '</span>'
                                    : '') +
                            '</label>' +
                            (id ? '' : '');
                    }

                    if (f.kind === 'select') {
                        const opts = (f.options || []).map((o) => {
                            const locked = f.theme && o.value !== SETTINGS_THEME_VALUE;
                            return '<option value="' + esc(o.value) + '"' +
                                (locked || o.disabled ? ' disabled' : '') +
                                ((f.theme ? SETTINGS_THEME_VALUE : f.value) === o.value ? ' selected' : '') + '>' +
                                esc(o.label) + (locked ? ' (locked)' : '') + '</option>';
                        }).join('');
                        return '' +
                            '<label class="dr-set-field">' +
                                '<span class="dr-set-label">' + esc(f.label) + '</span>' +
                                '<select class="dr-set-input dr-set-select" data-setctrl="' + f.ctrl + '"' +
                                    (f.theme ? ' data-settheme="1"' : '') + '>' + opts + '</select>' +
                            '</label>';
                    }

                    if (f.kind === 'switch') {
                        if (/^advanced options$/i.test(String(f.label || '').trim())) return '';
                        return '' +
                            '<label class="dr-set-field dr-set-switchrow">' +
                                '<span class="dr-set-label">' + esc(f.label) + '</span>' +
                                '<input type="checkbox" class="dr-set-switch" data-setctrl="' + f.ctrl + '"' +
                                    (f.checked ? ' checked' : '') + '>' +
                                '<span class="dr-set-switch-text">' + esc(f.stateText || (f.checked ? 'On' : 'Off')) + '</span>' +
                            '</label>';
                    }

                    if (f.kind === 'choice') {
                        return '' +
                            '<div class="dr-set-field">' +
                                '<span class="dr-set-label">' + esc(f.label) + '</span>' +
                                '<div class="dr-set-choice">' + (f.options || []).map((o, i) =>
                                    '<button type="button" class="dr-set-choice-btn" data-setchoice="' + i + '">' +
                                        esc(o.label) + '</button>'
                                ).join('') + '</div>' +
                            '</div>';
                    }

                    return '';
                }).join('');

                const buttons = (card.buttonLabels || []).map((label, i) => {
                    if (label === 'Save') {
                        const idx = saveIndex++;
                        return '<button type="button" class="dr-set-save" data-setsave="' + idx + '">' + esc(label) + '</button>';
                    }
                    return '<button type="button" class="dr-set-ghost" data-setghost="' + esc(label) + '">' + esc(label) + '</button>';
                }).join('');

                return '' +
                    '<div class="dr-set-card">' +
                        fields +
                        (card.note ? '<p class="dr-set-note">' + esc(card.note) + '</p>' : '') +
                        (buttons ? '<div class="dr-set-cardfoot">' + buttons + '</div>' : '') +
                    '</div>';
            }).join('');

            return '' +
                '<section class="dr-set-block">' +
                    (block.heading ? '<h2 class="dr-set-heading">' + esc(block.heading) + '</h2>' : '') +
                    cards +
                '</section>';
        }).join('');

        if (contentEl.getAttribute('data-hash') !== html) {
            contentEl.innerHTML = html;
            contentEl.setAttribute('data-hash', html);
            state.settingsTries = 0;
            try { if (typeof bgSyncLook === 'function') bgSyncLook(); } catch (e) { }
        }

        if (!(s.blocks || []).length) {
            contentEl.innerHTML = '<div class="dr-set-loading"><span class="dr-av-spinner"></span>Loading settings...</div>';
            contentEl.removeAttribute('data-hash');
            const tries = state.settingsTries || 0;
            if (tries < 12 && !state.settingsTimer) {
                state.settingsTries = tries + 1;
                state.settingsTimer = setTimeout(() => {
                    state.settingsTimer = null;
                    if (!run.stopped && state.pageKind === 'settings') refresh(true);
                }, 700);
            }
        }

        renderSettingsModal(s.modal);
    }

    const VAL = {
        API: 'https://heximons.lol/api/items/v3/itemdetails',
        ITEM_URL: (id) => 'https://heximons.lol/item/' + id,
        CACHE_KEY: 'draco.values.v2',
        TTL: 30 * 60 * 1000,
        TRADES: '/apisite/trades/v1/trades/',
        map: null,
        loading: false,
        lastFetch: 0,
        trades: {},
        tradeList: null,
        stats: null,
        enabled: true,
        enabledLoaded: false,
    };

    const VAL_ENABLED_KEY = 'draco.values.enabled';

    function valLoadEnabled() {
        if (VAL.enabledLoaded) return VAL.enabled;
        try {
            const raw = localStorage.getItem(VAL_ENABLED_KEY);
            VAL.enabled = raw === null ? true : raw === '1';
        } catch (e) { VAL.enabled = true; }
        VAL.enabledLoaded = true;
        return VAL.enabled;
    }

    function valSetEnabled(on) {
        VAL.enabled = !!on;
        VAL.enabledLoaded = true;
        try { localStorage.setItem(VAL_ENABLED_KEY, on ? '1' : '0'); } catch (e) { }
        if (on && !VAL.map && typeof valLoad === 'function') valLoad();
        if (typeof refresh === 'function' && !run.stopped) refresh(true);
    }

    function valOn() {
        return valLoadEnabled();
    }

    const VAL_PROXIES = [
        (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
        (u) => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u),
        (u) => 'https://corsproxy.io/?' + encodeURIComponent(u),
    ];

    function valFetchText(url) {
        return fetch(url, { credentials: 'omit', headers: { Accept: 'application/json' } })
            .then((r) => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status))));
    }

    async function valGetJson(url) {
        if (typeof GM_xmlhttpRequest === 'function') {
            try {
                return await new Promise((resolve, reject) => {
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url: url,
                        headers: { Accept: 'application/json' },
                        timeout: 15000,
                        onload: (res) => {
                            if (res.status < 200 || res.status >= 300) return reject(new Error('HTTP ' + res.status));
                            try { resolve(JSON.parse(res.responseText)); } catch (e) { reject(e); }
                        },
                        onerror: () => reject(new Error('network')),
                        ontimeout: () => reject(new Error('timeout')),
                    });
                });
            } catch (e) {
                dbg('values GM failed: ' + (e && e.message));
            }
        }

        try {
            return JSON.parse(await valFetchText(url));
        } catch (e) {
            dbg('values direct failed: ' + (e && e.message));
        }

        for (let i = 0; i < VAL_PROXIES.length; i++) {
            try {
                const text = await valFetchText(VAL_PROXIES[i](url));
                return JSON.parse(text);
            } catch (e) {
                dbg('values proxy ' + i + ' failed: ' + (e && e.message));
            }
        }
        throw new Error('all value endpoints failed');
    }

    function valNormalize(json) {
        const map = new Map();
        const items = (json && json.items) || {};
        Object.keys(items).forEach((id) => {
            const arr = items[id];
            if (!Array.isArray(arr)) return;
            const name = arr[0];
            const rap = typeof arr[2] === 'number' ? arr[2] : null;
            const value = typeof arr[3] === 'number' && arr[3] > 0 ? arr[3] : null;
            const demand = typeof arr[4] === 'number' ? arr[4] : null;
            const trend = typeof arr[5] === 'number' ? arr[5] : null;
            const projected = arr[8] === 1 || arr[8] === true;
            const rare = arr[9] === 1 || arr[9] === true;
            if (!name) return;
            map.set(String(id), { name, rap, value, demand, trend, projected, rare });
        });
        return map;
    }

    function valSaveCache(map) {
        try {
            const rows = [];
            map.forEach((v, k) => rows.push([k, v]));
            localStorage.setItem(VAL.CACHE_KEY, JSON.stringify({ ts: Date.now(), rows }));
        } catch (e) { }
    }

    function valLoadCache() {
        try {
            const raw = localStorage.getItem(VAL.CACHE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.rows || Date.now() - parsed.ts > VAL.TTL) return null;
            const map = new Map();
            parsed.rows.forEach(([k, v]) => map.set(String(k), v));
            return map.size ? map : null;
        } catch (e) { return null; }
    }

    async function valLoad(force) {
        if (!valOn()) return;
        if (VAL.loading) return;
        if (VAL.map && !force && Date.now() - VAL.lastFetch < VAL.TTL) return;

        const cached = !force && valLoadCache();
        if (cached) {
            VAL.map = cached;
            VAL.lastFetch = Date.now();
            if (typeof refresh === 'function' && !run.stopped) refresh(true);
            return;
        }

        VAL.loading = true;
        try {
            const json = await valGetJson(VAL.API);
            const map = valNormalize(json);
            if (map.size) {
                VAL.map = map;
                VAL.lastFetch = Date.now();
                if (VAL.retryTimer) { clearTimeout(VAL.retryTimer); VAL.retryTimer = null; }
                valSaveCache(map);
                if (typeof logEvent === 'function') logEvent('values loaded: ' + map.size + ' items');
                if (typeof refresh === 'function' && !run.stopped) refresh(true);
            }
        } catch (e) {
            dbg('values fetch failed: ' + (e && e.message));
            if (typeof logEvent === 'function') logEvent('values failed: ' + (e && e.message));
        }
        VAL.loading = false;

        if (!VAL.map && !VAL.retryTimer) {
            const delay = VAL.lastTryQuick ? 60000 : 8000;
            VAL.lastTryQuick = true;
            VAL.retryTimer = setTimeout(() => {
                VAL.retryTimer = null;
                if (!run.stopped && !VAL.map) valLoad(true);
            }, delay);
        }
    }

    function valLoadingChip() {
        if (!valOn() || VAL.map) return '';
        return '<span class="dr-val-loading"><span class="dr-av-spinner"></span>values...</span>';
    }

    const VAL_STATS_KEY = 'draco.values.stats.v1';

    function valStatsCache() {
        try {
            const raw = localStorage.getItem(VAL_STATS_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || Date.now() - parsed.ts > 10 * 60 * 1000) return null;
            VAL.stats = parsed;
            return parsed;
        } catch (e) { return null; }
    }

    async function valLoadStats(force) {
        if (!valOn()) return null;
        if (!force) {
            const cached = VAL.stats || valStatsCache();
            if (cached) return cached;
        }

        try {
            const json = await valGetJson(location.origin + VAL.TRADES + 'Completed?sortOrder=Desc&limit=50');
            const rows = (json && json.data) || [];
            const me = valMyId();
            let won = 0, lost = 0, wins = 0, losses = 0, counted = 0;

            for (let i = 0; i < Math.min(rows.length, 30); i++) {
                const t = rows[i];
                try {
                    const detail = await valGetJson(location.origin + VAL.TRADES + t.id);
                    const offers = (detail && detail.offers) || [];
                    let mine = offers.findIndex((o) => me && String(o.user && o.user.id) === me);
                    if (mine === -1) mine = 0;
                    const give = valOfferValue(offers[mine], me);
                    const get = valOfferValue(offers[1 - mine], me);
                    if (!give && !get) continue;
                    counted++;
                    const d = get - give;
                    if (d > 0) { won += d; wins++; }
                    else if (d < 0) { lost += -d; losses++; }
                } catch (e) { /* skip this trade */ }
            }

            VAL.stats = { ts: Date.now(), won, lost, wins, losses, counted, net: won - lost };
            try { localStorage.setItem(VAL_STATS_KEY, JSON.stringify(VAL.stats)); } catch (e) { }
            if (!run.stopped) renderSettings();
            if (typeof logEvent === 'function') logEvent('trade history: ' + (VAL.stats.net > 0 ? '+' : '') + VAL.stats.net + ' net');
            return VAL.stats;
        } catch (e) {
            dbg('trade stats failed: ' + (e && e.message));
            return null;
        }
    }

    function valOf(id) {
        if (!VAL.map || id == null) return null;
        return VAL.map.get(String(id)) || null;
    }

    function valNum(id) {
        const d = valOf(id);
        if (!d) return null;
        return d.value != null ? d.value : d.rap;
    }

    function valFmt(n) {
        return typeof n === 'number' ? n.toLocaleString('en-US') : '';
    }

    function catalogId(href) {
        const m = String(href || '').match(/\/catalog\/(\d+)/);
        return m ? m[1] : null;
    }

    let VAL_BY_NAME = null;
    function valNameIndex() {
        if (!VAL.map) return null;
        if (!VAL_BY_NAME) {
            VAL_BY_NAME = new Map();
            VAL.map.forEach((v, id) => {
                if (v && v.name) VAL_BY_NAME.set(v.name.trim().toLowerCase(), id);
            });
        }
        return VAL_BY_NAME;
    }

    function valByName(name) {
        const id = valIdByName(name);
        return id ? valOf(id) : null;
    }

    function valIdByName(name) {
        const idx = valNameIndex();
        if (!idx) return null;
        const key = String(name || '').trim().toLowerCase();
        if (!key) return null;
        if (idx.has(key)) return idx.get(key);
        let found = null;
        idx.forEach((id, n) => {
            if (found) return;
            if (key.indexOf(n) !== -1 || n.indexOf(key) !== -1) found = id;
        });
        return found;
    }

    function valPanelTotals(panel) {
        let rap = 0;
        let value = 0;
        ((panel && panel.slots) || []).forEach((slot) => {
            const d = valByName(slot.name);
            if (!d) return;
            rap += d.rap || 0;
            value += (d.value != null ? d.value : d.rap) || 0;
        });
        const robux = Number(String((panel && panel.robux) || '').replace(/[^\d]/g, '')) || 0;
        return { rap: rap + robux, value: value + robux, robux: robux };
    }

    const VAL_ICON_RAP = '<span class="dr-val-robux"><span class="icon-robux-16x16"></span></span>';
    const VAL_ICON_VALUE = '<svg class="dr-vi dr-vi-val" viewBox="0 0 1094 1467" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><path fill="#0084dd" d="M1094 521.6 0 0v469.5l141-67.4 250 119.2L0 707.8v369.7l815.6 388.7L315 893l779-371.4z"/></svg>';

    function valMark(kind) {
        return '<span class="dr-val-mark dr-val-mark-' + kind + '">' +
            (kind === 'rap' ? VAL_ICON_RAP : VAL_ICON_VALUE) + '</span>';
    }

    function valChip(id, extraCls) {
        if (!valOn()) return '';
        const d = valOf(id);
        if (!d) return '';
        const v = valNum(id);
        if (v == null) return '';
        /* One number only: the heximons.lol value, falling back to their RAP
           when the value field is empty. No second RAP span. */
        return '' +
            '<span class="dr-val' + (extraCls ? ' ' + extraCls : '') + '" title="' + esc(d.name) + ' value">' +
                valMark('value') +
                '<span class="dr-val-num">' + valFmt(v) + '</span>' +
            '</span>';
    }

    function valMyId() {
        return state.data.id ? String(state.data.id) : '';
    }

    function valOfferValue(offer, meId) {
        const assets = (offer && offer.userAssets) || [];
        let total = 0;
        assets.forEach((a) => {
            const v = valNum(a.assetId);
            total += (v != null ? v : (a.recentAveragePrice || 0));
        });
        return total;
    }

    function valTradeKind() {
        const label = (state.data.trade && state.data.trade.filter) || 'Inbound';
        const known = ['Inbound', 'Outbound', 'Completed', 'Inactive'];
        const hit = known.find((k) => k.toLowerCase() === String(label).toLowerCase());
        return hit || 'Inbound';
    }

    function valTradeFor(name) {
        if (!VAL.tradeList || !VAL.tradeList.rows) return null;
        const key = String(name || '').trim().toLowerCase();
        if (!key) return null;
        const rows = VAL.tradeList.rows;
        const nameOf = (t) => String((t.user && (t.user.name || t.user.username)) || '').trim().toLowerCase();

        const row = rows.find((t) => nameOf(t) === key) ||
            rows.find((t) => { const n = nameOf(t); return n && (key.indexOf(n) !== -1 || n.indexOf(key) !== -1); });

        return row && VAL.trades[row.id] ? VAL.trades[row.id] : null;
    }

    function valUserIdFor(name) {
        const list = VAL.tradeList;
        if (!list || !list.rows) return '';
        const key = String(name || '').trim().toLowerCase();
        if (!key) return '';
        const nameOf = (t) => String((t.user && (t.user.name || t.user.username)) || '').trim().toLowerCase();
        const row = list.rows.find((t) => nameOf(t) === key) ||
            list.rows.find((t) => { const n = nameOf(t); return n && (key.indexOf(n) !== -1 || n.indexOf(key) !== -1); });
        return row && row.user ? String(row.user.id || '') : '';
    }
    async function valLoadTrades() {
        const kind = valTradeKind();
        const cached = VAL.tradeList;
        if (cached && cached.kind === kind && Date.now() - cached.ts < 60000) return;

        try {
            const list = await valGetJson(location.origin + VAL.TRADES + kind + '?sortOrder=Desc&limit=50');
            const rows = (list && list.data) || [];
            VAL.tradeList = { kind: kind, ts: Date.now(), rows: rows };

            const me = valMyId();
            const targets = rows.slice(0, 14);
            for (let i = 0; i < targets.length; i++) {
                const t = targets[i];
                if (!t || VAL.trades[t.id]) continue;
                try {
                    const detail = await valGetJson(location.origin + VAL.TRADES + t.id);
                    const offers = (detail && detail.offers) || [];
                    let mine = offers.findIndex((o) => me && String(o.user && o.user.id) === me);
                    if (mine === -1) mine = 0;
                    const give = valOfferValue(offers[mine], me);
                    const get = valOfferValue(offers[1 - mine], me);
                    VAL.trades[t.id] = { give, get, name: ((t.user && (t.user.name || t.user.username)) || '') };
                } catch (e) { }
            }
            if (!run.stopped) refresh(true);
        } catch (e) {
            dbg('trade values failed: ' + (e && e.message));
            if (typeof logEvent === 'function') logEvent('trade values failed');
        }
    }

    const LOGS = {
        enabled: false,
        loaded: false,
        lines: [],
        max: 40,
        el: null,
        timer: null,
        key: 'draco.logs.on',
    };

    function logsLoadEnabled() {
        if (LOGS.loaded) return LOGS.enabled;
        try {
            LOGS.enabled = localStorage.getItem(LOGS.key) === '1';
        } catch (e) { LOGS.enabled = false; }
        LOGS.loaded = true;
        return LOGS.enabled;
    }

    function logsOn() {
        return logsLoadEnabled();
    }

    function logEvent(msg) {
        if (!msg) return;
        const stamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
        LOGS.lines.push(stamp + '  ' + String(msg));
        if (LOGS.lines.length > LOGS.max) LOGS.lines.shift();
        if (LOGS.enabled) renderLogs();
    }

    function logsEscape(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function logsCheck(label, ok, detail) {
        return '' +
            '<div class="dr-log-row">' +
                '<span class="dr-log-dot ' + (ok ? 'dr-log-ok' : 'dr-log-bad') + '"></span>' +
                '<span class="dr-log-label">' + logsEscape(label) + '</span>' +
                '<span class="dr-log-detail">' + logsEscape(detail || '') + '</span>' +
            '</div>';
    }

    function logsMarkup() {
        const overlay = document.getElementById(ID);
        const kind = state.pageKind || 'none';
        const name = state.data && state.data.name ? state.data.name : '';
        const id = state.data && state.data.id ? state.data.id : '';
        const valuesOn = typeof valOn === 'function' ? valOn() : true;
        const itemCount = (typeof VAL !== 'undefined' && VAL.map) ? VAL.map.size : 0;
        const tradeCount = (typeof VAL !== 'undefined' && VAL.trades) ? Object.keys(VAL.trades).length : 0;
        const statNet = (typeof VAL !== 'undefined' && VAL.stats) ? VAL.stats.net : null;
        const nodes = overlay ? overlay.querySelectorAll('*').length : 0;

        let valuesDetail = 'off';
        if (valuesOn) valuesDetail = itemCount ? itemCount + ' items' : (VAL && VAL.loading ? 'loading...' : 'waiting');
        else valuesDetail = 'switched off';

        const rows = '' +
            logsCheck('Skin mounted', !!overlay, overlay ? 'ok' : 'missing') +
            logsCheck('Page', !!kind && kind !== 'none', kind) +
            logsCheck('Signed in as', !!(name || id), name ? '@' + name : (id || 'unknown')) +
            logsCheck('Item values', !valuesOn || itemCount > 0, valuesDetail) +
            logsCheck('Trade values', tradeCount > 0 || !valuesOn, tradeCount + ' cached') +
            logsCheck('Trade history', statNet != null || !valuesOn,
                statNet == null ? 'not scanned' : (statNet > 0 ? '+' : '') + statNet.toLocaleString('en-US')) +
            logsCheck('Anti-Lag', typeof antiLagOn === 'function' ? antiLagOn() : true,
                (typeof antiLagOn === 'function' && antiLagOn()) ? 'on' : 'off') +
            logsCheck('Anti-Crash', typeof antiCrashOn === 'function' ? antiCrashOn() : true,
                (typeof antiCrashOn === 'function' && antiCrashOn()) ? 'on' : 'off') +
            logsCheck('Load First', typeof loadFirstOn === 'function' ? loadFirstOn() : false,
                (typeof loadFirstOn === 'function' && loadFirstOn()) ? 'on' : 'idle') +
            logsCheck('Rendered nodes', nodes > 30, String(nodes));

        const lines = LOGS.lines.length
            ? LOGS.lines.slice(-12).map((l) => '<div class="dr-log-line">' + logsEscape(l) + '</div>').join('')
            : '<div class="dr-log-line dr-log-muted">no events yet</div>';

        return '' +
            '<div class="dr-logs-head">' +
                '<span class="dr-logs-title">LOGS &middot; OUTPUT</span>' +
                '<button type="button" class="dr-logs-x" id="dr-logs-close" aria-label="Close">&times;</button>' +
            '</div>' +
            '<div class="dr-logs-checks">' + rows + '</div>' +
            '<div class="dr-logs-sub">LAST EVENTS</div>' +
            '<div class="dr-logs-body" id="dr-logs-body">' + lines + '</div>';
    }

    function renderLogs() {
        if (!LOGS.enabled) return;
        const overlay = document.getElementById(ID);
        if (!overlay) return;

        if (!LOGS.el || !overlay.contains(LOGS.el)) {
            LOGS.el = document.createElement('aside');
            LOGS.el.id = 'dr-logs';
            LOGS.el.className = 'dr-logs';
            overlay.appendChild(LOGS.el);
        }

        const html = logsMarkup();
        if (LOGS.el.getAttribute('data-hash') !== html) {
            LOGS.el.innerHTML = html;
            LOGS.el.setAttribute('data-hash', html);
        }
    }

    function stopLogsTimer() {
        if (LOGS.timer) {
            clearInterval(LOGS.timer);
            LOGS.timer = null;
        }
    }

    function mountLogs() {
        if (!LOGS.enabled) return;
        renderLogs();
        if (!LOGS.timer) {
            LOGS.timer = setInterval(() => {
                if (run.stopped || !LOGS.enabled) { stopLogsTimer(); return; }
                renderLogs();
            }, 900);
        }
    }

    function unmountLogs() {
        stopLogsTimer();
        if (LOGS.el) {
            try { LOGS.el.remove(); } catch (e) { }
            LOGS.el = null;
        }
    }

    function setLogsEnabled(on) {
        LOGS.enabled = !!on;
        LOGS.loaded = true;
        try { localStorage.setItem(LOGS.key, on ? '1' : '0'); } catch (e) { }
        if (LOGS.enabled) {
            logEvent('Logs-Output on (page: ' + (state.pageKind || 'none') + ')');
            mountLogs();
        } else {
            unmountLogs();
        }
        if (typeof renderSettings === 'function' && !run.stopped) renderSettings();
    }
