/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    let lastRigApply = 0;

    function applyAvatarRig(value) {
        lastRigApply = Date.now();

        const pick = () => document.querySelector('input[name="avatarType"][value="' + value + '"]');
        const tryRig = (attempt) => {
            const input = pick();
            if (!input) return;
            if (input.checked) { if (!run.stopped) refresh(true); return; }

            const label = input.id ? document.querySelector('label[for="' + input.id + '"]') : null;
            clickSiteElement(label || input);

            setTimeout(() => {
                const now = pick();
                if (now && now.checked) {
                    if (!run.stopped) refresh(true);
                    return;
                }
                if (attempt < 2) {
                    tryRig(attempt + 1);
                    return;
                }
                try {
                    if (now) {
                        now.checked = true;
                        now.dispatchEvent(new Event('input', { bubbles: true }));
                        now.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                } catch (err) { }
                if (!run.stopped) refresh(true);
            }, 300);
        };

        tryRig(0);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 1100);
    }

    function showDonationWarn() {
        const w = document.getElementById('dr-donwarn');
        if (!w) return;
        try {
            let off = localStorage.getItem('draco.donwarn.off') === '1';
            if (off) return;
        } catch (e) { }
        w.hidden = false;
        document.documentElement.classList.add('dr-donwarn-open');
    }

    function closeDonationWarn() {
        const w = document.getElementById('dr-donwarn');
        if (!w) return;
        w.hidden = true;
        document.documentElement.classList.remove('dr-donwarn-open');
    }

    function wireOverlay(screen) {
        if (typeof guardWire === 'function') guardWire(screen);
        if (typeof moneyWireScreen === 'function') moneyWireScreen(screen);
        if (typeof tosWireScreen === 'function') tosWireScreen(screen);
        if (typeof premiumWireScreen === 'function') premiumWireScreen(screen);
        if (typeof donationsWireScreen === 'function') donationsWireScreen(screen);
        if (typeof paymentWireScreen === 'function') paymentWireScreen(screen);
        if (typeof reportWireScreen === 'function') reportWireScreen(screen);

        if (!run.donWarnBound) {
            run.donWarnBound = true;
            document.addEventListener('click', (e) => {
                const btn = e.target && e.target.closest ? e.target.closest('#dr-donwarn-agree') : null;
                if (!btn) return;
                e.preventDefault();
                const never = document.getElementById('dr-donwarn-never');
                if (never && never.checked) {
                    try { localStorage.setItem('draco.donwarn.off', '1'); } catch (err) { }
                }
                closeDonationWarn();
            });
        }
        const userChip = screen.querySelector('#dr-user');
        if (userChip) {
            const openProfile = () => {
                const id = state.data && state.data.id;
                window.location.href = id
                    ? BASE + '/users/' + id + '/profile'
                    : BASE + '/My/Profile';
            };
            userChip.addEventListener('click', openProfile);
            userChip.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProfile();
                }
            });
        }

        const accOk = screen.querySelector('#dr-accept-ok');
        if (accOk) {
            accOk.addEventListener('click', (e) => {
                e.preventDefault();
                if (typeof acceptPress === 'function') acceptPress('ok');
            });
        }
        const accCancel = screen.querySelector('#dr-accept-cancel');
        if (accCancel) {
            accCancel.addEventListener('click', (e) => {
                e.preventDefault();
                if (typeof acceptPress === 'function') acceptPress('cancel');
            });
        }
        const accBack = screen.querySelector('#dr-accept-backdrop');
        if (accBack) {
            accBack.addEventListener('click', (e) => {
                e.preventDefault();
                if (typeof acceptPress === 'function') acceptPress('cancel');
            });
        }

        if (CFG.debug) {
            document.addEventListener('click', (e) => {
                const t = e.target;
                if (!t || !t.closest) return;
                const inOv = !!t.closest('#' + ID);
                const itemBuy = t.closest('[data-item-buy]');
                const paction = t.closest('[data-paction]');
                const gmode = t.closest('[data-gmode]');
                const itab = t.closest('[data-itab]');
                dbg('CLICK ' + dbgEl(t)
                    + ' | overlay=' + inOv
                    + (itemBuy ? ' | itemBuy=' + itemBuy.getAttribute('data-item-buy') + ' idx=' + itemBuy.getAttribute('data-item-index') + ' name=' + itemBuy.getAttribute('data-item-name') : '')
                    + (paction ? ' | paction=' + paction.getAttribute('data-paction') : '')
                    + (gmode ? ' | gmode=' + gmode.getAttribute('data-gmode') : '')
                    + (itab ? ' | itab=' + itab.getAttribute('data-itab') : ''));
            }, true);
        }
        const shopBtn = screen.querySelector('#dr-nav-shop');
        if (shopBtn) {
            shopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (typeof openShop === 'function') openShop();
            });
        }
        const shopBack = screen.querySelector('#dr-shop-back');
        if (shopBack) {
            shopBack.addEventListener('click', (e) => {
                e.preventDefault();
                if (typeof closeShop === 'function') closeShop();
            });
        }

        document.addEventListener('click', (e) => {
            const prevBtn = e.target && e.target.closest ? e.target.closest('#dr-prevnames') : null;
            if (prevBtn) {
                e.preventDefault();
                e.stopPropagation();
                const wrap = document.getElementById('dr-prevwrap');
                if (wrap) {
                    if (wrap.classList.contains('dr-prev-closed')) {
                        wrap.classList.remove('dr-prev-closed');
                        wrap.classList.add('dr-prev-open');
                    } else {
                        wrap.classList.remove('dr-prev-open');
                        wrap.classList.add('dr-prev-closed');
                    }
                }
                return;
            }
            if (!e.target || !e.target.closest || !e.target.closest('#dr-prevwrap')) {
                const wrap = document.getElementById('dr-prevwrap');
                if (wrap) { wrap.classList.remove('dr-prev-open'); wrap.classList.remove('dr-prev-closed'); }
            }

            const navReport = e.target && e.target.closest ? e.target.closest('#dr-nav-report') : null;
            if (!navReport) return;
            e.preventDefault();
            if (typeof reportOpen === 'function') reportOpen();
        });

        const searchInput = screen.querySelector('#dr-search');
        const searchIcon = screen.querySelector('.dr-search-icon');
        const dropdown = screen.querySelector('#dr-search-dropdown');

        const routes = (q) => [
            ['Search "' + q + '" in Catalog', BASE + '/catalog?keyword=' + encodeURIComponent(q)],
            ['Search "' + q + '" in People', BASE + '/search/users?keyword=' + encodeURIComponent(q)],
            ['Search "' + q + '" in Games', BASE + '/games?keyword=' + encodeURIComponent(q)],
            ['Search "' + q + '" in Groups', BASE + '/search/groups?keyword=' + encodeURIComponent(q)],
        ];

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim()) dropdown.style.display = 'flex';
        });

        searchInput.addEventListener('blur', () => {
            setTimeout(() => { dropdown.style.display = 'none'; }, 150);
        });

        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim();
            if (!q) { dropdown.style.display = 'none'; return; }
            dropdown.innerHTML = routes(q)
                .map(([label, href]) => '<a href="' + esc(href) + '">' + esc(label) + '</a>')
                .join('');
            dropdown.style.display = 'flex';
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            const q = searchInput.value.trim();
            if (q) window.location.href = BASE + '/catalog?keyword=' + encodeURIComponent(q);
        });

        Object.keys(state.showExact).forEach((key) => {
            const anchor = document.getElementById(key === 'robux' ? 'dr-robux' : 'dr-tix');
            if (!anchor) return;

            anchor.addEventListener('click', (e) => {
                if (e.shiftKey || e.metaKey || e.ctrlKey) return;
                e.preventDefault();
                state.showExact[key] = !state.showExact[key];
                renderMoney();
            });
        });

        const gear = document.getElementById('dr-settings');
        const menu = document.getElementById('dr-settings-menu');
        if (gear && menu) {
            gear.addEventListener('click', (e) => {
                e.stopPropagation();
                menu.classList.toggle('open');
            });
            screen.addEventListener('click', (e) => {
                if (!menu.contains(e.target) && e.target !== gear && !gear.contains(e.target)) {
                    menu.classList.remove('open');
                }
            });
        }

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;
            if (!e.target.closest('#dr-logs-close')) return;
            e.preventDefault();
            if (typeof setLogsEnabled === 'function') setLogsEnabled(false);
        });

        document.addEventListener('click', (e) => {
            const a = e.target && e.target.closest ? e.target.closest('a.dr-nav-item') : null;
            if (!a) return;
            const map = (typeof STATIC_LINKS !== 'undefined') ? STATIC_LINKS : null;
            let ownId = '';
            try { ownId = String(localStorage.getItem('draco.self.id') || ''); } catch (e) { }
            if (!ownId) ownId = String((state.data && state.data.id) || '');
            const url = a.id === 'dr-nav-profile'
                ? (BASE + (ownId ? '/users/' + ownId + '/profile' : '/My/Profile'))
                : ((map && map[a.id]) ? map[a.id] : '');
            if (a.getAttribute('href') === '#') e.preventDefault();
            if (!url) return;
            window.location.assign(url);
        }, true);

        ['dr-avatar-lg', 'dr-avatar-sm'].forEach((imgId) => {
            const img = document.getElementById(imgId);
            const fb = document.getElementById(imgId + '-fb');
            if (!img || !fb) return;
            img.addEventListener('error', () => {
                const name = state.data.name || '?';
                fb.textContent = name.trim().charAt(0).toUpperCase() || '?';
                img.hidden = true;
                fb.hidden = false;
            });
        });

        const headerLogo = screen.querySelector('.dr-logo');
        if (headerLogo) {
            headerLogo.addEventListener('error', () => { headerLogo.style.display = 'none'; });
        }

        screen.addEventListener('click', (e) => {
            const dot = e.target && e.target.closest ? e.target.closest('[data-wpage]') : null;
            if (!dot) return;
            e.preventDefault();
            goToWearingPage(parseInt(dot.getAttribute('data-wpage'), 10));
        });

        screen.addEventListener('error', (e) => {
            const img = e.target;
            if (!img || img.tagName !== 'IMG') return;
            const card = img.closest ? img.closest('.dr-friend-card, .dr-pfriend') : null;
            if (!card) return;

            const initial = ((img.getAttribute('alt') || '?').charAt(0) || '?').toUpperCase();
            const div = document.createElement('div');
            div.className = card.classList.contains('dr-pfriend')
                ? 'dr-pfriend-initial'
                : 'dr-friend-headshot dr-friend-initial';
            div.textContent = initial;
            img.replaceWith(div);
        }, true);

        screen.addEventListener('click', (e) => {
            const tab = e.target && e.target.closest ? e.target.closest('[data-ptab]') : null;
            if (!tab) return;
            e.preventDefault();
            switchProfileTab(tab.getAttribute('data-ptab'));
        });

        const dotsBtn = document.getElementById('dr-profile-dots');
        const dotsMenu = document.getElementById('dr-profile-dots-menu');
        if (dotsBtn && dotsMenu) {
            const openSiteDots = () => {
                const siteDots = document.querySelector('[class*="dropdownDots"], [class*="dropdownButton"]');
                if (!siteDots) return;
                try { siteDots.click(); } catch (e) { }
            };

            dotsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const open = dotsMenu.hidden;
                if (open) openSiteDots();
                dotsMenu.hidden = !open;
                dotsBtn.classList.toggle('dr-dots-open', open);
            });

            screen.addEventListener('click', (e) => {
                if (dotsMenu.hidden) return;
                if (dotsMenu.contains(e.target) || e.target === dotsBtn) return;
                dotsMenu.hidden = true;
                dotsBtn.classList.remove('dr-dots-open');
            });

            screen.addEventListener('click', (e) => {
                const entry = e.target && e.target.closest ? e.target.closest('[data-pd-entry]') : null;
                if (!entry) return;

                dotsMenu.hidden = true;
                dotsBtn.classList.remove('dr-dots-open');

                if (!entry.getAttribute('data-pd-action')) return;
                e.preventDefault();

                const label = entry.getAttribute('data-pd-entry');

                if (/update status/i.test(label) && state.data.profile.isOwn) {
                    openStatusEditor();
                    return;
                }

                const findEntry = () => {
                    const entries = document.querySelectorAll('[class*="dropdownEntry"]');
                    for (let i = 0; i < entries.length; i++) {
                        const txt = (entries[i].textContent || '').replace(/\s+/g, ' ').trim();
                        if (txt === label) return entries[i];
                    }
                    for (let i = 0; i < entries.length; i++) {
                        const txt = (entries[i].textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
                        if (txt.indexOf(label.toLowerCase()) === 0) return entries[i];
                    }
                    return null;
                };

                const press = (attempt) => {
                    const hit = findEntry();
                    if (hit) {
                        try {
                            hit.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
                        } catch (err) {
                            const link = hit.closest('a');
                            if (link) { try { link.click(); } catch (e2) { } }
                        }
                        setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                        setTimeout(() => { if (!run.stopped) refresh(true); }, 1600);
                        return;
                    }
                    if (attempt >= 4) return;
                    openSiteDots();
                    setTimeout(() => { if (!run.stopped) press(attempt + 1); }, 180);
                };
                press(0);
            });

            const statusInput = document.getElementById('dr-status-input');
            const statusSave = document.getElementById('dr-status-save');
            const statusCancel = document.getElementById('dr-status-cancel');

            if (statusSave) statusSave.addEventListener('click', () => { saveStatus(); });
            if (statusCancel) statusCancel.addEventListener('click', closeStatusEditor);
            if (statusInput) {
                statusInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') { e.preventDefault(); saveStatus(); }
                    else if (e.key === 'Escape') { e.preventDefault(); closeStatusEditor(); }
                });
            }
        }

        screen.addEventListener('click', (e) => {
            const btn = e.target && e.target.closest ? e.target.closest('[data-paction]') : null;
            if (!btn) return;
            e.preventDefault();

            const label = btn.getAttribute('data-paction');
            const siteBtns = document.querySelectorAll(
                'button[class*="profile-btn"], a[class*="profile-btn"], button[class*="profileBtn"]'
            );
            for (let i = 0; i < siteBtns.length; i++) {
                if ((siteBtns[i].textContent || '').trim() !== label) continue;
                try { siteBtns[i].click(); } catch (err) { }
                break;
            }

            setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 1800);
        });

        screen.addEventListener('click', (e) => {
            const btn = e.target && e.target.closest ? e.target.closest('[data-gmode]') : null;
            if (!btn) return;
            e.preventDefault();

            clickSiteGroupView(btn.getAttribute('data-gmode'));
            setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
        });

        screen.addEventListener('click', (e) => {
            const target = e.target;
            if (!target || !target.closest) return;

            if (target.closest('[data-close]')) {
                closeRapModal();
                return;
            }
            if (target.closest('#dr-bg-back')) {
                e.preventDefault();
                if (typeof bgPreviewSet === 'function') bgPreviewSet(false);
                if (typeof renderSettings === 'function' && !run.stopped) renderSettings();
                return;
            }
            if (target.closest('[data-report-close]')) {
                if (typeof reportClose === 'function') reportClose();
                return;
            }
            if (target.closest('#dr-report-copy')) {
                e.preventDefault();
                if (typeof reportSend === 'function') reportSend();
                return;
            }
            if (target.closest('#dr-report-send')) {
                e.preventDefault();
                if (typeof reportSend === 'function') reportSend();
                return;
            }
            if (target.closest('[data-rap-open]')) {
                e.preventDefault();
                openRapModal();
            }
        });

        screen.addEventListener('keydown', (e) => {
            const target = e.target;
            if (!target || !target.closest) return;
            if (!target.closest('[data-rap-open]')) return;
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            openRapModal();
        });

        const rapSearch = document.getElementById('dr-rap-search');
        if (rapSearch) {
            rapSearch.addEventListener('input', () => {
                state.rap.query = rapSearch.value;
                renderRapModal();
            });
        }

        const rapSort = document.getElementById('dr-rap-sort');
        if (rapSort) {
            rapSort.addEventListener('change', () => {
                state.rap.sort = rapSort.value;
                renderRapModal();
            });
        }

        (() => {
            const side = document.getElementById('dr-set-side');
            const content = document.getElementById('dr-set-content');
            if (!side || !content) return;

            const siteControls = () => Array.from(
                document.querySelectorAll(
                    '[class*="modern-settings-root"] textarea, [class*="modern-settings-root"] input[type="text"], ' +
                    '[class*="modern-settings-root"] input[type="email"], [class*="modern-settings-root"] input[type="number"], ' +
                    '[class*="modern-settings-root"] select, [class*="modern-settings-root"] input[type="checkbox"]'
                )
            ).filter((el) => !(el.closest && el.closest('#' + ID)));

            const onSettingsTabClick = (e) => {
                const target = e.target && e.target.closest ? e.target.closest('[data-settab]') : null;
                if (!target) return;
                if (!target.classList || !target.classList.contains('dr-set-tab')) return;

                e.preventDefault();
                const label = target.getAttribute('data-settab');

                const sideNow = document.getElementById('dr-set-side');
                const contentNow = document.getElementById('dr-set-content');

                if (label === SETTINGS_CUSTOM_TAB) {
                    state.settingsCustom = true;
                    state.settingsAbout = false;
                    state.settingsCustomize = false;
                    state.settingsSecurity = false;
                    renderSettings();
                    if (typeof valLoadStats === 'function') {
                        valLoadStats().then(() => { if (!run.stopped) renderSettings(); });
                    }
                    return;
                }

                if (label === SETTINGS_CUSTOMIZE_TAB) {
                    state.settingsCustomize = true;
                    state.settingsCustom = false;
                    state.settingsAbout = false;
                    state.settingsSecurity = false;
                    renderSettings();
                    return;
                }

                if (label === SETTINGS_SECURITY_TAB) {
                    state.settingsSecurity = true;
                    state.settingsCustom = false;
                    state.settingsAbout = false;
                    state.settingsCustomize = false;
                    renderSettings();
                    return;
                }

                if (label === SETTINGS_ABOUT_TAB) {
                    state.settingsAbout = true;
                    state.settingsCustom = false;
                    state.settingsCustomize = false;
                    state.settingsSecurity = false;
                    renderSettings();
                    return;
                }

                state.settingsCustom = false;
                state.settingsAbout = false;
                state.settingsCustomize = false;
                state.settingsSecurity = false;

                const siteTabs = document.querySelectorAll('[class*="sidebarItem"]');
                for (let i = 0; i < siteTabs.length; i++) {
                    if ((siteTabs[i].textContent || '').replace(/\s+/g, ' ').trim() !== label) continue;
                    hoverSiteElement(siteTabs[i]);
                    clickSiteElement(siteTabs[i]);
                    break;
                }

                if (sideNow) {
                    const all = sideNow.querySelectorAll('.dr-set-tab');
                    for (let i = 0; i < all.length; i++) all[i].classList.toggle('dr-set-tab-on', all[i] === target);
                }

                if (contentNow) {
                    contentNow.innerHTML = '<div class="dr-set-loading"><span class="dr-av-spinner"></span>Loading ' +
                        esc(label) + '...</div>';
                    contentNow.removeAttribute('data-hash');
                }

                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1200);
            };

            if (!document.documentElement._drTabHook) {
                document.documentElement._drTabHook = true;
                document.addEventListener('click', onSettingsTabClick);
            }
            const onCustomizeClick = (e) => { if (true) return;
                const hit = e.target && e.target.closest ? e.target.closest('[data-badge-toggle],[data-pv-color]') : null;
                if (!hit) return;

                const badgeKey = hit.getAttribute('data-badge-toggle');
                if (badgeKey) {
                    e.preventDefault();
                    if (typeof badgeToggle === 'function') badgeToggle(badgeKey);
                    if (typeof cfClaimMine === 'function') cfClaimMine();
                    return;
                }

                const colourKey = hit.getAttribute('data-pv-color');
                if (colourKey && hit.disabled) {
                    e.preventDefault();
                    return;
                }
                if (colourKey && typeof badgeColorSet === 'function') {
                    e.preventDefault();
                    badgeColorSet(colourKey);
                    if (typeof cfClaimMine === 'function') cfClaimMine();
                    try { refresh(true); } catch (err) { }
                    try { renderSettings(); } catch (err) { }
                }
            };

            const onSecEquip = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('[data-sec-equip]') : null;
                if (!btn) return;
                e.preventDefault();
                const mode = btn.getAttribute('data-sec-equip');
                if (typeof cfEquip !== 'function') return;
                cfEquip(mode).then(() => {
                    try { refresh(true); } catch (err) { }
                    try { renderSettings(); } catch (err) { }
                });
            };

            const onSecTake = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('#dr-sec-take-btn') : null;
                if (!btn) return;
                e.preventDefault();
                if (typeof secRemove === 'function') secRemove();
            };

            const onSecGive = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('#dr-sec-give-btn') : null;
                if (!btn) return;
                e.preventDefault();
                if (typeof secGive === 'function') secGive();
            };

            const onSecFind = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('#dr-sec-find') : null;
                if (!btn) return;
                e.preventDefault();
                if (typeof secFind === 'function') secFind();
            };

            const onSecFindKey = (e) => { if (true) return;
                if (!e.target || e.target.id !== 'dr-sec-q' || e.key !== 'Enter') return;
                e.preventDefault();
                if (typeof secFind === 'function') secFind();
            };

            const onSecUnlock = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('#dr-sec-unlock') : null;
                if (!btn) return;
                e.preventDefault();
                const input = document.getElementById('dr-sec-pin');
                const note = document.getElementById('dr-sec-locknote');
                const pin = input ? input.value : '';
                if (!pin || typeof cfUnlock !== 'function') return;
                cfUnlock(pin).then((ok) => {
                    if (ok) {
                        if (input) input.value = '';
                        renderSettings();
                    } else if (note) {
                        setHidden(note, false);
                    }
                });
            };
            const onBadgeSave = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('#dr-set-badge-save') : null;
                if (!btn) return;
                e.preventDefault();
                if (typeof badgeSave === 'function') badgeSave();
            };

            const onBadgePreset = (e) => { if (true) return;
                const btn = e.target && e.target.closest ? e.target.closest('[data-badge-preset]') : null;
                if (!btn) return;
                e.preventDefault();
                if (typeof badgePreset === 'function') badgePreset(btn.getAttribute('data-badge-preset'));
            };

            const onBadgeSwitch = (e) => { if (true) return;
                const el = e.target;
                if (!el || !el.getAttribute) return;
                const key = el.getAttribute('data-badge-switch');
                if (!key) return;
                if (typeof badgeToggle === 'function') badgeToggle(key, !!el.checked);
            };

            const hideDrTip = () => {
                const tip = document.getElementById('dr-tip');
                if (tip) tip.style.opacity = '0';
            };

            const showDrTip = (el) => {
                const text = el.getAttribute('data-tip');
                if (!text) return;
                let tip = document.getElementById('dr-tip');
                if (!tip) {
                    tip = document.createElement('div');
                    tip.id = 'dr-tip';
                    tip.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483600;pointer-events:none;' +
                        'opacity:0;transition:opacity .12s ease;background:#1f2124;color:#fff;' +
                        'font:700 12px/1.35 "Segoe UI",Tahoma,sans-serif;letter-spacing:.2px;' +
                        'padding:6px 11px;border-radius:6px;box-shadow:0 10px 24px rgba(0,0,0,.8);' +
                        'max-width:260px;white-space:normal;text-align:center;';
                    document.body.appendChild(tip);
                }
                const r = el.getBoundingClientRect();
                tip.textContent = text;
                tip.style.left = (r.left + r.width / 2) + 'px';
                tip.style.top = (r.top - 10) + 'px';
                tip.style.transform = 'translate(-50%, -100%)';
                tip.style.opacity = '1';
            };

            const tipTarget = (node) => (node && node.closest
                ? node.closest('.dr-set-pvtip[data-tip], .dr-set-pvcolor[data-tip]')
                : null);

            const onDrTipOver = (e) => {
                const el = tipTarget(e.target);
                if (el) showDrTip(el);
            };
            const onDrTipOut = (e) => {
                if (tipTarget(e.target)) hideDrTip();
            };

            if (!document.documentElement._drCustHook) {
                document.documentElement._drCustHook = true;
                document.addEventListener('click', onCustomizeClick);
                document.addEventListener('click', onSecUnlock);
                document.addEventListener('click', onSecFind);
                document.addEventListener('click', onSecGive);
                document.addEventListener('click', onSecTake);
                document.addEventListener('click', onSecEquip);
                document.addEventListener('keydown', onSecFindKey);
                document.addEventListener('change', onBadgeSwitch);
                document.addEventListener('click', onBadgePreset);
                document.addEventListener('click', onBadgeSave);
                document.addEventListener('mouseover', onDrTipOver);
                document.addEventListener('mouseout', onDrTipOut);
                window.addEventListener('scroll', hideDrTip, true);
            }

            const writeField = (el) => {
                const idx = parseInt(el.getAttribute('data-setctrl'), 10);
                if (isNaN(idx)) return;
                const site = siteControls()[idx];
                if (!site) return;

                const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                try {
                    if (el.type === 'checkbox') {
                        site.checked = !!el.checked;
                        site.dispatchEvent(new Event('change', { bubbles: true }));
                        const txt = el.parentElement ? el.parentElement.querySelector('.dr-set-switch-text') : null;
                        if (txt) txt.textContent = el.checked ? 'On' : 'Off';
                        return;
                    }

                    const siteTag = site.tagName ? site.tagName.toLowerCase() : 'input';
                    const wantsTheme = siteTag === 'select' && el.hasAttribute('data-settheme');
                    const value = wantsTheme ? SETTINGS_THEME_VALUE : el.value;
                    if (wantsTheme) el.value = SETTINGS_THEME_VALUE;

                    const proto = siteTag === 'select' ? window.HTMLSelectElement.prototype
                        : (siteTag === 'textarea' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype);
                    const s2 = Object.getOwnPropertyDescriptor(proto, 'value').set;
                    s2.call(site, value);
                    site.dispatchEvent(new Event('input', { bubbles: true }));
                    site.dispatchEvent(new Event('change', { bubbles: true }));

                    const count = el.parentElement ? el.parentElement.querySelector('[data-charcount]') : null;
                    if (count) count.textContent = String(el.value || '').length + ' / ' + (el.getAttribute('maxlength') || '');
                } catch (err) { }
            };

            content.addEventListener('input', (e) => {
                const el = e.target && e.target.closest ? e.target.closest('[data-setctrl]') : null;
                if (el) writeField(el);
            });

            content.addEventListener('change', (e) => {
                const el = e.target && e.target.closest ? e.target.closest('[data-setctrl]') : null;
                if (el) writeField(el);
            });

            content.addEventListener('change', (e) => {
                if (!e.target || e.target.id !== 'dr-set-bg-file') return;
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                if (typeof bgPickFile === 'function') {
                    bgPickFile(file).then(() => {
                        if (!run.stopped && typeof renderSettings === 'function') renderSettings();
                    });
                }
            });

            content.addEventListener('click', (e) => {
                const clear = e.target && e.target.closest ? e.target.closest('#dr-set-bg-clear') : null;
                if (!clear) return;
                e.preventDefault();
                if (typeof bgRemove === 'function') {
                    bgRemove().then(() => {
                        if (!run.stopped && typeof renderSettings === 'function') renderSettings();
                    });
                }
            });

            content.addEventListener('input', (e) => {
                if (!e.target || e.target.id !== 'dr-set-search') return;
                state.settingsQuery = e.target.value;
                if (typeof filterSettings === 'function') filterSettings(e.target.value);
            });

            content.addEventListener('click', (e) => {
                const pvBtn = e.target && e.target.closest ? e.target.closest('#dr-set-bg-preview') : null;
                if (!pvBtn) return;
                e.preventDefault();
                const want = !(typeof bgPreview === 'function' && bgPreview());
                if (typeof bgPreviewSet === 'function') bgPreviewSet(want);
                if (!want && typeof renderSettings === 'function') renderSettings();
            });

            content.addEventListener('change', (e) => {
                if (!e.target || !e.target.closest) return;

                const bgOnEl = e.target.closest('#dr-set-bg-on');
                if (bgOnEl) {
                    const went = typeof bgPreviewSet === 'function' ? bgPreviewSet(!!bgOnEl.checked) : false;
                    bgOnEl.checked = !!went;
                    const txt = bgOnEl.parentElement ? bgOnEl.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = went ? 'On' : 'Off';
                    if (!went && typeof renderSettings === 'function') renderSettings();
                    return;
                }

                const cacheCleanEl = e.target.closest('#dr-set-cacheclean');
                if (cacheCleanEl) {
                    if (typeof cacheCleanSet === 'function') cacheCleanSet(!!cacheCleanEl.checked);
                    return;
                }

                const bgGlassEl = e.target.closest('#dr-set-bg-glass');
                if (bgGlassEl) {
                    if (typeof bgGlassSet === 'function') bgGlassSet(!!bgGlassEl.checked);
                    const txt = bgGlassEl.parentElement ? bgGlassEl.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = bgGlassEl.checked ? 'On' : 'Off';
                    return;
                }

                const bgMatchEl = e.target.closest('#dr-set-bg-match');
                if (bgMatchEl) {
                    if (typeof bgMatchSet === 'function') bgMatchSet(!!bgMatchEl.checked);
                    const txt = bgMatchEl.parentElement ? bgMatchEl.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = bgMatchEl.checked ? 'On' : 'Off';
                    return;
                }

                const anti = e.target.closest('#dr-set-antilag');
                if (anti) {
                    if (typeof antiLagSet === 'function') antiLagSet(!!anti.checked);
                    const txt = anti.parentElement ? anti.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = anti.checked ? 'On' : 'Off';
                    return;
                }

                const gre = e.target.closest('#dr-set-greeting');
                if (gre) {
                    if (typeof greetSet === 'function') greetSet(gre.value);
                    if (typeof pickGreeting === 'function') run.greeting = pickGreeting();
                    if (typeof refresh === 'function' && !run.stopped) refresh(true);
                    return;
                }

                const greOn = e.target.closest('#dr-set-greet-on');
                if (greOn) {
                    if (typeof greetSetOn === 'function') greetSetOn(!!greOn.checked);
                    const txt = greOn.parentElement ? greOn.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = greOn.checked ? 'On' : 'Off';
                    if (typeof refresh === 'function' && !run.stopped) refresh(true);
                    return;
                }

                const crash = e.target.closest('#dr-set-anticrash');
                if (crash) {
                    if (typeof antiCrashSet === 'function') antiCrashSet(!!crash.checked);
                    const txt = crash.parentElement ? crash.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = crash.checked ? 'On' : 'Off';
                    return;
                }

                const first = e.target.closest('#dr-set-loadfirst');
                if (first) {
                    const label = first.parentElement ? first.parentElement.querySelector('.dr-set-switch-text') : null;

                    if (first.checked) {
                        if (typeof loadFirstSet === 'function') loadFirstSet(true);
                        if (label) label.textContent = 'On';
                        return;
                    }

                    first.checked = true;
                    if (label) label.textContent = 'On';
                    if (typeof showLoadFirstConfirm === 'function') showLoadFirstConfirm();
                    return;
                }

                const logs = e.target.closest('#dr-set-logs');
                if (logs) {
                    if (typeof setLogsEnabled === 'function') setLogsEnabled(!!logs.checked);
                    const txt = logs.parentElement ? logs.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = logs.checked ? 'On' : 'Off';
                    return;
                }

                const sw = e.target.closest('#dr-set-values');
                if (sw) {
                    if (typeof valSetEnabled === 'function') valSetEnabled(!!sw.checked);
                    const txt = sw.parentElement ? sw.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = sw.checked ? 'On' : 'Off';
                    setTimeout(() => { if (!run.stopped) renderSettings(); }, 60);
                    return;
                }

                const helperSw = e.target.closest('#dr-set-helper');
                if (helperSw) {
                    if (typeof helpSet === 'function') helpSet({ on: !!helperSw.checked });
                    const txt = helperSw.parentElement ? helperSw.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = helperSw.checked ? 'On' : 'Off';
                    return;
                }

                const guard = e.target.closest('#dr-set-guard');
                if (guard) {
                    if (typeof guardSet === 'function') guardSet(!!guard.checked);
                    const txt = guard.parentElement ? guard.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = guard.checked ? 'On' : 'Off';
                    return;
                }

                const pctEl = e.target.closest('#dr-set-guardpct');
                if (pctEl) {
                    const n = typeof guardPctSet === 'function' ? guardPctSet(pctEl.value) : Number(pctEl.value);
                    const label = document.getElementById('dr-set-guardpct-val');
                    if (label) label.textContent = n + '%';
                    return;
                }
                const fastIds = ['dr-set-fast-load', 'dr-set-fast-block', 'dr-set-fast-anim', 'dr-set-fast-skip', 'dr-set-fast-buy'];
                for (let fi = 0; fi < fastIds.length; fi += 1) {
                    const el = e.target.closest('#' + fastIds[fi]);
                    if (!el) continue;
                    const kind = fastIds[fi].replace('dr-set-fast-', '');
                    if (typeof fastSet === 'function') fastSet(kind, !!el.checked);
                    const txt = el.parentElement ? el.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = el.checked ? 'On' : 'Off';
                    return;
                }

                const vbadges = e.target.closest('#dr-set-valbadges');
                if (vbadges) {
                    if (typeof valBadgesSet === 'function') valBadgesSet(!!vbadges.checked);
                    const txt = vbadges.parentElement ? vbadges.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = vbadges.checked ? 'On' : 'Off';
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 60);
                    return;
                }

                const accColor = e.target.closest('#dr-set-accent-color');
                if (accColor) {
                    if (typeof accentCustomSet === 'function') accentCustomSet(accColor.value);
                    return;
                }

                const acc = e.target.closest('#dr-set-accent');
                if (acc) {
                    if (typeof accentSet === 'function') accentSet(acc.value);
                    const picker = document.getElementById('dr-set-accent-color');
                    if (picker && typeof ACCENTS !== 'undefined' && ACCENTS[acc.value]) picker.value = ACCENTS[acc.value].a;
                    setTimeout(() => { if (!run.stopped && typeof renderSettings === 'function') renderSettings(); }, 40);
                    return;
                }

                const badgeCol = e.target.closest('#dr-set-badgecolor');
                if (badgeCol) {
                    const pick = badgeCol.value;
                    if (typeof badgeColorSet === 'function') badgeColorSet(pick);
                    if (pick && pick !== 'accent' && typeof ACCENTS !== 'undefined' && ACCENTS[pick] &&
                        typeof accentSet === 'function') {
                        accentSet(pick);
                        setTimeout(() => { if (!run.stopped) renderSettings(); }, 90);
                    }
                    return;
                }

                const badgeShop = e.target.closest('#dr-set-badgecolor-shop');
                if (badgeShop) {
                    e.preventDefault();
                    if (typeof openShop === 'function') openShop();
                    return;
                }

                const debloat = e.target.closest('#dr-set-debloat');
                if (debloat) {
                    if (typeof debloatSet === 'function') debloatSet(!!debloat.checked);
                    const txt = debloat.parentElement ? debloat.parentElement.querySelector('.dr-set-switch-text') : null;
                    if (txt) txt.textContent = debloat.checked ? 'On' : 'Off';
                    if (typeof debloatSync === 'function') debloatSync();
                    setTimeout(() => { if (!run.stopped) renderSettings(); }, 80);
                    return;
                }
            });

            content.addEventListener('click', (e) => {
                if (!e.target || !e.target.closest) return;
                if (!e.target.closest('#dr-set-stats-refresh')) return;
                e.preventDefault();
                if (state.settingsStatsBusy) return;

                state.settingsStatsBusy = true;
                renderSettings();
                const started = Date.now();

                const settle = () => {
                  const wait = Math.max(0, 1000 - (Date.now() - started));
                  setTimeout(() => {
                    state.settingsStatsBusy = false;
                    if (!run.stopped) {
                      refresh(true);
                      renderSettings();
                    }
                  }, wait);
                };

                if (typeof valLoadStats === 'function') {
                    valLoadStats(true).then(settle, settle);
                } else {
                    settle();
                }
            });

            content.addEventListener('click', (e) => {
                if (!e.target || !e.target.closest) return;

                const edit = e.target.closest('[data-setedit]');
                if (edit) {
                    e.preventDefault();
                    const title = edit.getAttribute('data-setedit');
                    const btns = document.querySelectorAll('button[title]');
                    for (let i = 0; i < btns.length; i++) {
                        if ((btns[i].getAttribute('title') || '') !== title) continue;
                        hoverSiteElement(btns[i]);
                        clickSiteElement(btns[i]);
                        break;
                    }
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                    return;
                }

                const rowBtn = e.target.closest('[data-setrowbtn]');
                if (rowBtn) {
                    e.preventDefault();
                    const label = rowBtn.getAttribute('data-setrowbtn');

                    if (/sign\s*out/i.test(label) && typeof showSettingsConfirm === 'function') {
                        showSettingsConfirm(
                            label + '?',
                            'This signs you out of every other device and browser. If you do not remember ' +
                            'your password you will stay signed out - be careful.',
                            label
                        );
                        return;
                    }

                    const btns = document.querySelectorAll(
                        '[class*="modern-settings-root"] [class*="accountRow"] button, ' +
                        '[class*="modern-settings-root"] button[class*="saveBtn"]'
                    );
                    for (let i = 0; i < btns.length; i++) {
                        if ((btns[i].textContent || '').trim() !== label) continue;
                        hoverSiteElement(btns[i]);
                        clickSiteElement(btns[i]);
                        break;
                    }
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
                    return;
                }

                const choice = e.target.closest('[data-setchoice]');
                if (choice) {
                    e.preventDefault();
                    const idx = parseInt(choice.getAttribute('data-setchoice'), 10) || 0;
                    const group = choice.parentElement ? Array.from(choice.parentElement.children) : [];
                    const real = Array.from(document.querySelectorAll('[class*="segmented-control-item"]'))
                        .filter((el) => el.tagName && el.tagName.toLowerCase() === 'button' && el.getAttribute('title'));
                    if (real[idx]) {
                        hoverSiteElement(real[idx]);
                        clickSiteElement(real[idx]);
                    }
                    group.forEach((b) => b.classList.toggle('dr-set-choice-on', b === choice));
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                    return;
                }

                const save = e.target.closest('[data-setsave]');
                if (save) {
                    e.preventDefault();
                    const idx = parseInt(save.getAttribute('data-setsave'), 10) || 0;
                    const saves = document.querySelectorAll('button[class*="saveBtn"], button[class*="modern-settings-save-button"]');
                    const target = saves[idx] || saves[0];
                    if (target) {
                        hoverSiteElement(target);
                        clickSiteElement(target);
                    }
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                    return;
                }

                const ghost = e.target.closest('[data-setghost]');
                if (ghost) {
                    e.preventDefault();
                    const label = ghost.getAttribute('data-setghost');
                    const btns = document.querySelectorAll('button');
                    for (let i = 0; i < btns.length; i++) {
                        if ((btns[i].textContent || '').trim() !== label) continue;
                        clickSiteElement(btns[i]);
                        break;
                    }
                }
            });

            screen.addEventListener('click', (e) => {
                if (!e.target || !e.target.closest) return;

                if (e.target.closest('#dr-setconfirm')) {
                    const box = document.getElementById('dr-setconfirm');

                    if (e.target.closest('#dr-setc-ok')) {
                        const label = pendingSettingsAction;
                        const btns = document.querySelectorAll(
                            '[class*="modern-settings-root"] [class*="accountRow"] button, ' +
                            '[class*="modern-settings-root"] button[class*="saveBtn"]'
                        );
                        for (let i = 0; i < btns.length; i++) {
                            if ((btns[i].textContent || '').trim() !== label) continue;
                            hoverSiteElement(btns[i]);
                            clickSiteElement(btns[i]);
                            break;
                        }
                        if (box) box.remove();
                        setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                        setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
                        return;
                    }

                    if (e.target.closest('#dr-setc-cancel') || e.target.closest('#dr-setc-x') || e.target === box) {
                        if (box) box.remove();
                    }
                    return;
                }

                if (!e.target.closest('#dr-setfa')) return;

                const setfa = document.getElementById('dr-setfa');

                if (e.target.closest('#dr-setfa-x') || e.target === setfa) {
                    const close = document.querySelector('[class*="closeBtn"]');
                    if (close) { hoverSiteElement(close); clickSiteElement(close); }
                    if (setfa) setfa.remove();
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                    return;
                }

                if (e.target.closest('#dr-setfa-verify')) {
                    const btn = document.querySelector('button[class*="verifyBtn"]');
                    if (btn && !btn.disabled) {
                        hoverSiteElement(btn);
                        clickSiteElement(btn);
                    }
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
                }
            });

            screen.addEventListener('input', (e) => {
                if (!e.target || !e.target.closest || !e.target.closest('#dr-setfa-input')) return;
                const el = e.target.closest('#dr-setfa-input');
                const input = document.querySelector('[class*="card"] input[class*="input-"]') ||
                    document.querySelector('input[placeholder="Enter Code"]');
                if (!input) return;

                const s2 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                try {
                    s2.call(input, el.value);
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                } catch (err) { input.value = el.value; }

                const verify = document.querySelector('button[class*="verifyBtn"]');
                const myVerify = document.getElementById('dr-setfa-verify');
                if (verify && myVerify) myVerify.disabled = !!verify.disabled;
            });
        })();

        const catList = document.getElementById('dr-cat-categories');
        if (catList) {
            catList.addEventListener('click', (e) => {
                const link = e.target && e.target.closest ? e.target.closest('[data-cat]') : null;
                if (!link) return;
                e.preventDefault();
                clickSiteCategory(link.getAttribute('data-cat'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1300);
            });
        }

        const genreBox = document.getElementById('dr-cat-genres');
        if (genreBox) {
            genreBox.addEventListener('change', (e) => {
                const id = e.target && e.target.getAttribute ? e.target.getAttribute('data-genre') : null;
                const site = id ? document.getElementById(id) : null;
                if (site) { try { site.click(); } catch (err) { } }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 450);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1200);
            });
        }

        const priceBox = document.getElementById('dr-cat-price');
        if (priceBox) {
            priceBox.addEventListener('change', (e) => {
                const t = e.target;
                const opt = t && t.getAttribute ? t.getAttribute('data-price-opt') : null;
                if (opt === null) return;
                const site = document.getElementById('priceOption-' + opt);
                if (site) { try { site.click(); } catch (err) { } }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
            });

            priceBox.addEventListener('click', (e) => {
                if (!e.target.closest('#dr-cat-go')) return;
                const siteMin = document.querySelector('input[name="minPrice"]');
                const siteMax = document.querySelector('input[name="maxPrice"]');
                const myMin = document.getElementById('dr-cat-min');
                const myMax = document.getElementById('dr-cat-max');
                const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;

                [ [siteMin, myMin], [siteMax, myMax] ].forEach(([site, mine]) => {
                    if (!site || !mine) return;
                    try {
                        setter.call(site, mine.value === '' ? '' : String(mine.value));
                        site.dispatchEvent(new Event('input', { bubbles: true }));
                        site.dispatchEvent(new Event('change', { bubbles: true }));
                    } catch (err) { site.value = mine.value; }
                });

                const custom = document.getElementById('priceOption-1');
                if (custom && !custom.checked) { try { custom.click(); } catch (err) { } }

                const go = document.querySelector('[class*="goButton"]');
                if (go) {
                    if (go.disabled) go.disabled = false;
                    if (go.classList && go.classList.contains('disabled')) go.classList.remove('disabled');
                    try { go.click(); } catch (err) { }
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1600);
            });
        }

        const unavailBox = document.getElementById('dr-cat-unavailable');
        if (unavailBox) {
            unavailBox.addEventListener('change', (e) => {
                const val = e.target && e.target.getAttribute ? e.target.getAttribute('data-unavail') : null;
                if (val === null) return;
                const site = document.getElementById('unavailable-items-' + val);
                if (site) { try { site.click(); } catch (err) { } }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
            });
        }

        const catSortEl = document.getElementById('dr-cat-sort');
        if (catSortEl) {
            catSortEl.addEventListener('change', () => {
                state.catalogSort = catSortEl.value;
                renderCatalog();
            });
        }

        const catSearchEl = document.getElementById('dr-cat-search');
        if (catSearchEl) {
            let searchTimer = null;
            catSearchEl.addEventListener('input', () => {
                state.catalogQuery = catSearchEl.value;
                clearTimeout(searchTimer);
                const term = catSearchEl.value.trim();
                if (term.length < 2) return;
                searchTimer = setTimeout(() => {
                    if (!run.stopped) runCatalogSearch(term);
                }, 650);
            });
            catSearchEl.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter') return;
                e.preventDefault();
                clearTimeout(searchTimer);
                runCatalogSearch(catSearchEl.value.trim());
            });
        }

        const catPrev = document.getElementById('dr-cat-prev');
        const catNext = document.getElementById('dr-cat-next');
        if (catPrev) catPrev.addEventListener('click', () => catalogGoPage('prev'));
        if (catNext) catNext.addEventListener('click', () => catalogGoPage('next'));

        const invCats = document.getElementById('dr-inv-categories');
        if (invCats) {
            invCats.addEventListener('click', (e) => {
                const link = e.target && e.target.closest ? e.target.closest('[data-inv-cat]') : null;
                if (!link) return;
                e.preventDefault();
                siteInventoryCategory(link.getAttribute('data-inv-cat'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1300);
            });
        }

        const invSearch = document.getElementById('dr-inv-search');
        if (invSearch) {
            invSearch.addEventListener('input', () => {
                state.inventoryQuery = invSearch.value;
                renderInventory();
            });
            invSearch.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter') return;
                e.preventDefault();
                const siteSearch = document.querySelector('input[class*="searchInput"], input[placeholder^="Search in"]');
                if (siteSearch) {
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    try {
                        setter.call(siteSearch, invSearch.value.trim());
                        siteSearch.dispatchEvent(new Event('input', { bubbles: true }));
                    } catch (err) { siteSearch.value = invSearch.value.trim(); }
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
            });
        }

        const invPrev = document.getElementById('dr-inv-prev');
        const invNext = document.getElementById('dr-inv-next');
        if (invPrev) invPrev.addEventListener('click', () => inventoryGoPage('prev'));
        if (invNext) invNext.addEventListener('click', () => inventoryGoPage('next'));

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;
            if (e.target.closest('.dr-av-tabwrap')) return;
            if (state.avatarPin) closeAvatarMenus();
        });

        screen.addEventListener('pointerdown', (e) => {
            const rig = e.target && e.target.closest ? e.target.closest('[data-rig]') : null;
            if (!rig) return;
            e.preventDefault();
            applyAvatarRig(rig.getAttribute('data-rig'));
        }, true);

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            if (e.target.closest('#dr-av-more')) {
                e.preventDefault();
                const navLink = document.querySelector(
                    'nav a[href*="/catalog"], header a[href*="/catalog"], a[href$="/catalog"]'
                );
                if (navLink) {
                    hoverSiteElement(navLink);
                    clickSiteElement(navLink);
                    return;
                }
                try {
                    location.assign(BASE + '/catalog');
                } catch (err) { }
                return;
            }

            const rig = e.target.closest('[data-rig]');
            if (rig) {
                if (Date.now() - lastRigApply < 900) return;
                applyAvatarRig(rig.getAttribute('data-rig'));
                return;
            }

            const avPageBtn = e.target.closest('[data-avpage]');
            if (avPageBtn) {
                e.preventDefault();
                const dir = avPageBtn.getAttribute('data-avpage');
                const av = state.data.avatar || {};
                const list = av.items || [];
                const pages = Math.max(1, Math.ceil(list.length / 25));
                const page = Math.max(0, Math.min(state.avatarPage || 0, pages - 1));

                if (dir === 'prev') {
                    state.avatarPage = Math.max(0, page - 1);
                    renderAvatarPage();
                    return;
                }
                if (page < pages - 1) {
                    state.avatarPage = page + 1;
                    renderAvatarPage();
                    return;
                }
                if (av.canLoadMore && typeof avatarLoadMore === 'function') avatarLoadMore();
                return;
            }

            if (e.target.closest('#dr-av-loadmore')) {
                e.preventDefault();
                if (typeof avatarLoadMore === 'function') avatarLoadMore();
                return;
            }

            const avatarItem = e.target.closest('[data-avitem]');
            if (avatarItem) {
                if (e.target.closest('.dr-av-item-name')) return;
                e.preventDefault();

                if (typeof setAvatarLoading === 'function') setAvatarLoading(true);
                setTimeout(() => { if (typeof setAvatarLoading === 'function') setAvatarLoading(false); }, 4000);

                const idx = parseInt(avatarItem.getAttribute('data-avitem'), 10) || 0;
                const siteCards = document.querySelectorAll('[class*="avatarCardWrapper"]');
                const siteCard = siteCards[idx];
                if (siteCard) {
                    clickSiteElement(siteCard.querySelector('[class*="avatarCardImage"]') || siteCard.querySelector('img'));
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 160);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                return;
            }

            const tone = e.target.closest('[data-tone]');
            if (tone) {
                e.preventDefault();
                const idx = parseInt(tone.getAttribute('data-tone'), 10) || 0;

                const allTones = screen.querySelectorAll('.dr-av-tone');
                for (let i = 0; i < allTones.length; i++) {
                    allTones[i].classList.toggle('dr-av-tone-on', allTones[i] === tone);
                }
                if (typeof applyAvatarTone === 'function') applyAvatarTone(idx);
                return;
            }

            if (e.target.closest('#dr-av-advanced')) {
                e.preventDefault();
                if (typeof openAdvancedSkinTone === 'function') openAdvancedSkinTone();
                return;
            }

            const sub = e.target.closest('[data-asub]');
            if (sub) {
                e.preventDefault();
                e.stopPropagation();

                const label = sub.getAttribute('data-asub');
                const tabLabel = sub.getAttribute('data-asub-tab') || state.avatarPin || '';
                state.avatarSub = { tab: tabLabel, label };

                const all = screen.querySelectorAll('.dr-av-sub-btn');
                for (let i = 0; i < all.length; i++) all[i].classList.toggle('dr-av-sub-on', all[i] === sub);

                applyAvatarSub(tabLabel, label);
                return;
            }

            if (e.target.closest('#dr-av-newoutfit')) {
                e.preventDefault();
                if (typeof openCreateOutfit === 'function') openCreateOutfit();
                return;
            }

            const outfitBtn = e.target.closest('[data-oact]');
            if (outfitBtn) {
                e.preventDefault();
                const label = outfitBtn.getAttribute('data-oact');
                const idx = parseInt(outfitBtn.getAttribute('data-ocard'), 10) || 0;
                const cards = document.querySelectorAll('[class*="outfitsContainer"] [class*="avatarCardWrapper"]');
                const card = cards[idx];
                if (card) {
                    const btns = card.querySelectorAll('[class*="settingBtnStyle"]');
                    for (let i = 0; i < btns.length; i++) {
                        if ((btns[i].textContent || '').trim() !== label) continue;
                        clickSiteElement(btns[i]);
                        break;
                    }
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 800);
                return;
            }

            const redraw = e.target.closest('[data-redraw]');
            if (redraw) {
                const label = redraw.getAttribute('data-redraw');
                const btns = document.querySelectorAll('button[class*="redrawBtn"]');
                for (let i = 0; i < btns.length; i++) {
                    if ((btns[i].textContent || '').trim() !== label) continue;
                    clickSiteElement(btns[i]);
                    break;
                }
                return;
            }

            const tab = e.target.closest('[data-atab]');
            if (tab) {
                const label = tab.getAttribute('data-atab');
                const hasMenu = tab.classList.contains('dr-av-hasmenu');

                const row = screen.querySelectorAll('.dr-av-tab');
                for (let i = 0; i < row.length; i++) {
                    row[i].classList.toggle('dr-av-tab-on', row[i] === tab);
                }

                if (hasMenu) {
                    if (state.avatarPin === label) closeAvatarMenus();
                    else openAvatarMenu(label);
                } else {
                    closeAvatarMenus();
                }

                if (typeof applyAvatarTab === 'function') applyAvatarTab(label);
                state.avatarPage = 0;
            }
        });

        screen.addEventListener('input', (e) => {
            const range = e.target && e.target.closest ? e.target.closest('.dr-av-range') : null;
            if (!range) return;

            const idx = parseInt(range.getAttribute('data-slider'), 10) || 0;
            const wanted = range.getAttribute('data-slider-label') || '';

            let siteInput = null;
            const rows = document.querySelectorAll('[class*="scalingContainer"] [class*="justify-content-between"]');
            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                if (row.closest('[class*="scalingContainerMobile"]')) continue;
                const spans = row.querySelectorAll('span');
                if (spans.length < 2) continue;
                if (spans[0].textContent.replace(/\s+/g, ' ').trim() !== wanted) continue;
                const next = row.nextElementSibling;
                if (next && /sliderInput/.test(next.className || '')) {
                    siteInput = next;
                    break;
                }
            }

            if (!siteInput) {
                let siteInputs = Array.from(document.querySelectorAll('[class*="scalingContainerDesktop"] input[class*="sliderInput"]'));
                if (!siteInputs.length) siteInputs = Array.from(document.querySelectorAll('input[class*="sliderInput"]'));
                siteInput = siteInputs[idx] || null;
            }

            const min = parseFloat(range.min);
            const max = parseFloat(range.max);
            const val = parseFloat(range.value);
            const pct = max > min ? Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)) : 0;

            range.style.setProperty('--p', pct + '%');
            const row = range.closest('.dr-av-slider');
            const valueEl = row ? row.querySelector('.dr-av-slider-value') : null;
            if (valueEl) valueEl.textContent = Math.round(pct) + '%';

            if (siteInput) {
                try {
                    if (siteInput.disabled) siteInput.disabled = false;
                    if (siteInput.classList && siteInput.classList.contains('disabled')) {
                        siteInput.classList.remove('disabled');
                    }
                    siteInput.removeAttribute('disabled');
                } catch (err) { }

                const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                try {
                    setter.call(siteInput, range.value);
                    siteInput.dispatchEvent(new Event('input', { bubbles: true }));
                    siteInput.dispatchEvent(new Event('change', { bubbles: true }));
                    siteInput.style.setProperty('--progress', pct + '%');
                } catch (err) { siteInput.value = range.value; }
            }

            setTimeout(() => { if (!run.stopped) refresh(true); }, 250);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 900);
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            const prev = e.target.closest('#dr-groups-prev');
            if (prev) {
                e.preventDefault();
                if (!prev.disabled) {
                    state.groupsPage = Math.max(0, (state.groupsPage || 0) - 1);
                    renderProfile();
                }
                return;
            }

            const next = e.target.closest('#dr-groups-next');
            if (next) {
                e.preventDefault();
                if (!next.disabled) {
                    state.groupsPage = (state.groupsPage || 0) + 1;
                    renderProfile();
                }
            }
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            const tab = e.target.closest('[data-ftab]');
            if (tab) {
                const label = tab.getAttribute('data-ftab');
                const siteTabs = document.querySelectorAll('[class*="entry"]');
                for (let i = 0; i < siteTabs.length; i++) {
                    if ((siteTabs[i].textContent || '').replace(/\s+/g, ' ').trim() !== label) continue;
                    clickSiteElement(siteTabs[i]);
                    break;
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
                return;
            }

            const action = e.target.closest('[data-fact]');
            if (action) {
                const idx = parseInt(action.getAttribute('data-fcard'), 10) || 0;
                const label = action.getAttribute('data-fact');

                const pick = (sel) => Array.from(document.querySelectorAll(sel))
                    .filter((el) => !(el.closest && el.closest('#' + ID)));
                let cards = pick('[class*="playerItem"]');
                if (!cards.length) cards = pick('[class*="friendCardWrapper"]');
                if (!cards.length) cards = pick('[class*="friendCard"]');
                if (!cards.length) cards = pick('[class*="cardContainer"]');

                const card = cards[idx];
                if (card) {
                    let btns = Array.from(card.querySelectorAll('button[class*="cardBtn"], button[class*="buttonShared"], [class*="cardBtn"] button'));
                    if (!btns.length) btns = Array.from(card.querySelectorAll('button'));
                    for (let i = 0; i < btns.length; i++) {
                        if ((btns[i].textContent || '').trim() !== label) continue;
                        hoverSiteElement(btns[i]);
                        clickSiteElement(btns[i]);
                        break;
                    }
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 800);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1700);
            }
        });

        (() => {
            const searchEl = document.getElementById('dr-fr-search');
            const searchBtn = document.getElementById('dr-fr-searchbtn');
            if (!searchEl || !searchBtn) return;

            const runSearch = (term) => {
                const siteInput = document.querySelector(
                    'input[class*="searchInput"], input[placeholder="Search Players"]'
                );
                if (!siteInput) return;

                const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                try {
                    setter.call(siteInput, term);
                    siteInput.dispatchEvent(new Event('input', { bubbles: true }));
                    siteInput.dispatchEvent(new Event('change', { bubbles: true }));
                } catch (err) { siteInput.value = term; }

                const siteBtn = document.querySelector('[class*="searchButton"]');
                if (siteBtn) {
                    hoverSiteElement(siteBtn);
                    clickSiteElement(siteBtn);
                } else {
                    try {
                        siteInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
                    } catch (e) { }
                }

                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1600);
            };

            const filterLocal = () => {
                const term = String(searchEl.value || '').trim().toLowerCase();
                const cards = document.querySelectorAll('#dr-fr-grid .dr-fr-card');
                let shown = 0;
                cards.forEach((card) => {
                    const txt = String(card.textContent || '').toLowerCase();
                    const hit = !term || txt.indexOf(term) !== -1;
                    card.style.display = hit ? '' : 'none';
                    if (hit) shown += 1;
                });
                const note = document.getElementById('dr-fr-empty');
                if (note) note.hidden = !(term && !shown);
            };

            searchEl.addEventListener('input', filterLocal);

            const grid = document.getElementById('dr-fr-grid');
            if (grid && !grid.getAttribute('data-frfilter')) {
                grid.setAttribute('data-frfilter', '1');
                new MutationObserver(() => filterLocal()).observe(grid, { childList: true });
            }

            searchEl.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter') return;
                e.preventDefault();
                filterLocal();
            });
            searchBtn.addEventListener('click', (e) => { e.preventDefault(); filterLocal(); });
        })();

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            if (!e.target.closest('#dr-grp-menu') && !e.target.closest('#dr-grp-dots')) {
                const gm = document.getElementById('dr-grp-menu');
                if (gm && !gm.hidden) gm.hidden = true;
            }

            const gdots = e.target.closest('#dr-grp-dots');
            if (gdots) {
                e.preventDefault();
                const menu = document.getElementById('dr-grp-menu');
                if (!menu) return;
                if (!menu.hidden) { menu.hidden = true; return; }

                const makeBtn = document.getElementById('dr-grp-primary');
                const leaveBtn = document.getElementById('dr-grp-leave');
                const note = document.getElementById('dr-grp-menu-note');
                menu.hidden = false;
                if (makeBtn) makeBtn.hidden = false;
                if (leaveBtn) leaveBtn.hidden = false;
                if (note) note.hidden = true;

                if (typeof groupMenuProbe === 'function') {
                    groupMenuProbe((has) => {
                        const primary = has.primary || '';
                        if (makeBtn) {
                            makeBtn.textContent = primary || 'Make Primary';
                            makeBtn.setAttribute('data-gmenu', primary || 'Make Primary');
                            makeBtn.hidden = !primary;
                        }
                        if (leaveBtn) leaveBtn.hidden = !has.leave;
                        if (note) note.hidden = !!primary || !!has.leave;
                    });
                }
                return;
            }

            const gmenu = e.target.closest('[data-gmenu]');
            if (gmenu) {
                e.preventDefault();
                const menu = document.getElementById('dr-grp-menu');
                if (menu) menu.hidden = true;
                if (typeof groupMenuAction === 'function') groupMenuAction(gmenu.getAttribute('data-gmenu'));
                return;
            }

            const tab = e.target.closest('[data-gtab]');
            if (tab) {
                const label = tab.getAttribute('data-gtab');
                const siteTabs = document.querySelectorAll('[class*="vTabLabel"]');
                for (let i = 0; i < siteTabs.length; i++) {
                    const labelEl = siteTabs[i].querySelector('span');
                    const text = labelEl ? labelEl.textContent : siteTabs[i].textContent;
                    if ((text || '').replace(/\s+/g, ' ').trim() !== label) continue;
                    clickSiteElement(siteTabs[i]);
                    break;
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
                return;
            }

            if (e.target.closest('#dr-grp-report')) {
                e.preventDefault();
                const ok = typeof groupReport === 'function' && groupReport();
                if (!ok) location.href = BASE + '/internal/report-abuse';
                return;
            }

            const joinBtn = e.target.closest('#dr-grp-join-btn');
            if (joinBtn) {
                e.preventDefault();
                if (joinBtn.disabled) return;
                const siteBtn = document.querySelector('button[class*="joinGroupBtn"]');
                if (siteBtn) {
                    hoverSiteElement(siteBtn);
                    clickSiteElement(siteBtn);
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1700);
                return;
            }

            const storePager = e.target.closest('[data-gspage]');
            if (storePager) {
                const dir = storePager.getAttribute('data-gspage');
                const storeSec = Array.from(document.querySelectorAll('[class*="sectionContainer"]'))
                    .find((sec) => {
                        const h = sec.querySelector('h3');
                        return h && h.textContent.trim().toLowerCase() === 'store';
                    });
                const box = storeSec ? storeSec.querySelector('[class*="pageControls"]') : null;
                if (box) {
                    const btns = box.querySelectorAll('button');
                    clickSiteElement(btns.length >= 2 ? (dir === 'prev' ? btns[0] : btns[1]) : btns[0]);
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            const postDots = e.target.closest('[data-gpost]');
            if (postDots) {
                const idx = parseInt(postDots.getAttribute('data-gpost'), 10) || 0;
                const wallRoot = document.querySelector('[class*="wallContainer"]');
                const posts = wallRoot
                    ? Array.from(wallRoot.querySelectorAll('[class*="postContainer"]'))
                        .filter((p) => !p.querySelector('[class*="postContainer"]'))
                    : [];
                const post = posts[idx];
                const dots = post ? post.querySelector('[class*="dropdownDots"]') : null;
                if (dots) clickSiteElement(dots);
                return;
            }

            const pager = e.target.closest('[data-gpage]');
            if (pager) {
                const which = pager.getAttribute('data-gpage');
                const isWall = which === 'wp' || which === 'wn';
                const wantPrev = which === 'mp' || which === 'wp';

                let box = null;
                if (isWall) {
                    const wallRoot = document.querySelector('[class*="wallContainer"]');
                    box = wallRoot ? wallRoot.querySelector('[class*="pageControls"]') : null;
                } else {
                    const memSec = Array.from(document.querySelectorAll('[class*="sectionContainer"]'))
                        .find((sec) => {
                            const h = sec.querySelector('h3');
                            return h && h.textContent.trim().toLowerCase() === 'members';
                        });
                    box = memSec ? memSec.querySelector('[class*="pageControls"]') : null;
                }

                if (box) {
                    const btns = box.querySelectorAll('button');
                    const target = btns.length >= 2 ? (wantPrev ? btns[0] : btns[1]) : btns[0];
                    const off = !target || /disabled/i.test(target.className || '') ||
                        target.hasAttribute('disabled');
                    if (!off) clickSiteElement(target);
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            if (e.target.closest('#dr-grp-postbtn')) {
                const mine = document.getElementById('dr-grp-post');
                const site = document.querySelector('textarea[class*="wallPostText"]');
                if (site && mine) {
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
                    try {
                        setter.call(site, mine.value);
                        site.dispatchEvent(new Event('input', { bubbles: true }));
                    } catch (err) { site.value = mine.value; }
                }
                clickSiteElement(document.querySelector('button[class*="wallPostBtn"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 900);
            }
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            const tab = e.target.closest('[data-mstab]');
            if (tab) {
                const label = tab.getAttribute('data-mstab');
                const siteTabs = document.querySelectorAll('[class*="tabEntry"]');
                for (let i = 0; i < siteTabs.length; i++) {
                    const labelEl = siteTabs[i].querySelector('span');
                    const tabText = (labelEl ? labelEl.textContent : siteTabs[i].textContent) || '';
                    if (tabText.replace(/\s+/g, ' ').trim() !== label) continue;
                    clickSiteElement(siteTabs[i]);
                    break;
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
                return;
            }

            if (e.target.closest('#dr-ms-back')) {
                clickSiteElement(document.querySelector('[class*="backBtn"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1200);
                return;
            }

            if (e.target.closest('#dr-ms-new')) {
                e.preventDefault();
                if (typeof messagesComposeOpen === 'function') messagesComposeOpen();
                return;
            }

            if (e.target.closest('#dr-ms-compose-send')) {
                e.preventDefault();
                if (typeof composeSend === 'function') composeSend();
                return;
            }

            if (e.target.closest('#dr-ms-compose-back')) {
                e.preventDefault();
                if (typeof composeBack === 'function') composeBack();
                return;
            }

            const action = e.target.closest('[data-msaction]');
            if (action) {
                const label = action.getAttribute('data-msaction');
                const buttons = document.querySelectorAll('[class*="detailActions"] button');
                for (let i = 0; i < buttons.length; i++) {
                    if ((buttons[i].textContent || '').trim() !== label) continue;
                    clickSiteElement(buttons[i]);
                    break;
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
                return;
            }

            const row = e.target.closest('[data-msrow]');
            if (row) {
                const idx = parseInt(row.getAttribute('data-msrow'), 10) || 0;
                const rows = document.querySelectorAll('[class*="messageRow"]');
                clickSiteElement(rows[idx]);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1300);
            }
        });

        screen.addEventListener('input', (e) => {
            const t = e.target;
            if (!t || !t.id) return;
            if (t.id !== 'dr-ms-compose-body' && t.id !== 'dr-ms-compose-subject') return;

            if (typeof updateComposeCount === 'function') updateComposeCount();
            if (typeof composeSiteFields !== 'function') return;

            const site = composeSiteFields();
            if (!site) return;
            if (t.id === 'dr-ms-compose-body' && site.body) setNativeValue(site.body, t.value);
            if (t.id === 'dr-ms-compose-subject' && site.subject) setNativeValue(site.subject, t.value);
        });

        screen.addEventListener('keydown', (e) => {
            const t = e.target;
            if (!t || t.id !== 'dr-ms-compose-body') return;
            if (!(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
            e.preventDefault();
            if (typeof composeSend === 'function') composeSend();
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            if (e.target.closest('#dr-ct-back')) {
                clickSiteElement(document.querySelector('[class*="backLink"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            const item = e.target.closest('[data-inv][data-item]');
            if (item) {
                const invIdx = parseInt(item.getAttribute('data-inv'), 10) || 0;
                const itemIdx = parseInt(item.getAttribute('data-item'), 10) || 0;
                const sections = siteBuilderInventories();
                const sec = sections[invIdx];
                if (sec) {
                    const tile = sec.items[itemIdx];
                    const target = tile
                        ? (tile.querySelector('[class*="itemBox"], [class*="checkboxWrap"], img') || tile)
                        : null;
                    if (tile) {
                        hoverSiteElement(target || tile);
                        clickSiteElement(target || tile);
                    }
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                return;
            }

            const pager = e.target.closest('[data-inv-page]');
            if (pager) {
                if (pager.disabled) return;
                const invIdx = parseInt(pager.getAttribute('data-inv'), 10) || 0;
                const dir = pager.getAttribute('data-inv-page');
                const sections = siteBuilderInventories();
                const sec = sections[invIdx];
                if (sec) {
                    const btns = sec.pagers;
                    const target = btns.length >= 2 ? (dir === 'prev' ? btns[0] : btns[1]) : btns[0];
                    clickSiteElement(target);
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                return;
            }

            const slot = e.target.closest('[data-slot]');
            if (slot) {
                const panelIdx = parseInt(slot.getAttribute('data-slot'), 10) || 0;
                const panels = siteBuilderPanels();
                const panel = panels[panelIdx];
                if (panel) {
                    const slotIdx = parseInt(slot.getAttribute('data-slot-index'), 10) || 0;
                    const slotEls = siteBuilderSlotElements(panel);
                    clickSiteElement(slotEls[slotIdx] || slotEls[0]);
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                return;
            }

            if (e.target.closest('#dr-ct-offer')) {
                clickSiteElement(document.querySelector('button[class*="makeOfferButton"], button[class*="btnMakeOffer"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 900);
            }
        });

        screen.addEventListener('change', (e) => {
            const sel = e.target && e.target.closest ? e.target.closest('[data-inv-cat]') : null;
            if (!sel) return;

            const invIdx = parseInt(sel.getAttribute('data-inv-cat'), 10) || 0;
            const sections = siteBuilderInventories();
            const sec = sections[invIdx];
            const siteSelect = sec ? sec.selectEl : null;
            if (!siteSelect) return;

            const idx = parseInt(sel.value, 10) || 0;
            const opt = siteSelect.options[idx];
            try {
                siteSelect.selectedIndex = idx;
                if (opt) opt.selected = true;
                siteSelect.dispatchEvent(new Event('input', { bubbles: true }));
                siteSelect.dispatchEvent(new Event('change', { bubbles: true }));
            } catch (err) { }

            setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
        });

        const syncPanelRobux = (input) => {
            const panelIdx = parseInt(input.getAttribute('data-panel'), 10) || 0;
            const panels = siteBuilderPanels();
            const panel = panels[panelIdx];
            const siteInput = panel ? panel.querySelector('input[class*="robuxInput"]') : null;
            if (!siteInput) return;

            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            try {
                setter.call(siteInput, input.value);
                siteInput.dispatchEvent(new Event('input', { bubbles: true }));
                siteInput.dispatchEvent(new Event('change', { bubbles: true }));
            } catch (err) { siteInput.value = input.value; }
        };

        screen.addEventListener('input', (e) => {
            const input = e.target && e.target.closest ? e.target.closest('input[data-panel]') : null;
            if (!input) return;

            const clean = (input.value || '').replace(/[^0-9]/g, '').slice(0, 9);
            if (clean !== input.value) input.value = clean;
            syncPanelRobux(input);
        });

        screen.addEventListener('change', (e) => {
            const input = e.target && e.target.closest ? e.target.closest('input[data-panel]') : null;
            if (!input) return;
            const panelIdx = parseInt(input.getAttribute('data-panel'), 10) || 0;
            const panels = siteBuilderPanels();
            const panel = panels[panelIdx];
            const siteInput = panel ? panel.querySelector('input[class*="robuxInput"]') : null;
            if (!siteInput) return;

            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            try {
                setter.call(siteInput, input.value);
                siteInput.dispatchEvent(new Event('input', { bubbles: true }));
                siteInput.dispatchEvent(new Event('change', { bubbles: true }));
            } catch (err) { siteInput.value = input.value; }
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            if (e.target.closest('#dr-tr-filter')) {
                e.preventDefault();
                toggleTradeFilterMenu();
                return;
            }

            const filterOpt = e.target.closest('[data-trfilter]');
            if (filterOpt) {
                e.preventDefault();
                selectTradeFilter(filterOpt.getAttribute('data-trfilter'));
                return;
            }

            const filterMenu = document.getElementById('dr-tr-filter-menu');
            if (filterMenu && !filterMenu.hidden && !e.target.closest('#dr-tr-filter-menu')) {
                closeTradeFilterMenu();
            }

            const row = e.target.closest('[data-trow]');
            if (row) {
                const idx = parseInt(row.getAttribute('data-trow'), 10) || 0;
                const siteRows = document.querySelectorAll('[class*="tradeRow"]');
                const target = siteRows[idx];
                if (target) clickSiteElement(target);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
                return;
            }

            const action = e.target.closest('[data-taction]');
            if (action) {
                const label = action.getAttribute('data-taction');
                if (typeof tradeSiteAction === 'function') tradeSiteAction(label);
                const confirm = () => {
                    if (typeof tradeConfirmModal === 'function') tradeConfirmModal(label);
                };
                setTimeout(confirm, 300);
                setTimeout(confirm, 800);
                setTimeout(confirm, 1500);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 800);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1800);
            }
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            const tab = e.target.closest('[data-gdtab]');
            if (tab) {
                e.preventDefault();
                clickSiteGameTab(tab.getAttribute('data-gdtab'));
                refresh(true);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            if (e.target.closest('#dr-gd-play')) {
                clickSiteElement(document.querySelector('button[class*="playBtn"]'));
                return;
            }

            const shot = e.target.closest('[data-gdshot]');
            if (shot) {
                e.preventDefault();
                const idx = parseInt(shot.getAttribute('data-gdshot'), 10) || 0;
                const items = document.querySelectorAll('[class*="carouselItem"]');
                const item = items[idx];
                if (item) {
                    hoverSiteElement(item);
                    clickSiteElement(item);
                    const inner = item.querySelector('img, span') || item;
                    if (inner !== item) clickSiteElement(inner);
                }
                const src = shot.querySelector('img') ? shot.querySelector('img').getAttribute('src') : '';
                const hero = document.getElementById('dr-gd-img');
                if (hero && src) hero.src = src;
                const all = document.querySelectorAll('#dr-gd-thumbs .dr-gd-thumb-btn');
                for (let i = 0; i < all.length; i++) all[i].classList.toggle('dr-gd-thumb-on', all[i] === shot);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
                return;
            }

            const up = e.target.closest('#dr-gd-up');
            if (up) {
                clickSiteElement(document.querySelector('[class*="votingContainer"] [class*="upvote"], [class*="upvote"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            const down = e.target.closest('#dr-gd-down');
            if (down) {
                clickSiteElement(document.querySelector('[class*="votingContainer"] [class*="downvote"], [class*="downvote"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            const servRefresh = e.target.closest('[data-servrefresh]');
            if (servRefresh) {
                e.preventDefault();
                const title = (servRefresh.getAttribute('data-servrefresh') || '').replace(/\s+/g, ' ').trim();
                let target = null;
                const boxes = Array.from(document.querySelectorAll('[class*="subSectionContainer"]'));
                boxes.forEach((box) => {
                    if (target) return;
                    const heads = Array.from(box.querySelectorAll('[class*="containerHeader"]'));
                    const hitBox = heads.find((h) => {
                        const h3 = h.querySelector('h3');
                        return ((h3 ? h3.textContent : '') || '').replace(/\s+/g, ' ').trim() === title;
                    });
                    const btn = hitBox ? hitBox.querySelector('[class*="refreshButton"]') : null;
                    if (btn) target = btn;
                });
                if (target) {
                    hoverSiteElement(target);
                    clickSiteElement(target);
                }
                setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
                return;
            }

            const join = e.target.closest('[data-join]');
            if (join) {
                const idx = parseInt(join.getAttribute('data-join'), 10) || 0;
                const rows = document.querySelectorAll('[class*="serverContainer"]');
                const row = rows[idx];
                if (row) clickSiteElement(row.querySelector('button[class*="joinButton"]'));
                return;
            }

            if (e.target.closest('#dr-gd-fav')) {
                clickSiteElement(document.querySelector('[class*="favoriteButton"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
                return;
            }

            if (e.target.closest('#dr-gd-follow')) {
                clickSiteElement(document.querySelector('[class*="followButton"]'));
                setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
            }
        });

        screen.addEventListener('click', (e) => {
            const tab = e.target && e.target.closest ? e.target.closest('[data-itab]') : null;
            if (!tab) return;
            e.preventDefault();
            state.itemTab = tab.getAttribute('data-itab') === 'owners' ? 'owners' : 'resellers';
            state.itemRowPage = 0;
            renderItemPage();
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            if (e.target.closest('#dr-it-range-btn')) {
                const menu = document.getElementById('dr-it-range-menu');
                if (menu) setHidden(menu, !menu.hidden);
                return;
            }

            const opt = e.target.closest('[data-chart-range]');
            if (opt) {
                const label = opt.getAttribute('data-chart-range');
                const menu = document.getElementById('dr-it-range-menu');
                if (menu) setHidden(menu, true);
                const labelEl = document.getElementById('dr-it-range-label');
                if (labelEl) setText(labelEl, label);
                if (typeof clickSiteChartRange === 'function') clickSiteChartRange(label);
                return;
            }

            const menu = document.getElementById('dr-it-range-menu');
            if (menu && !menu.hidden && !e.target.closest('.dr-it-range')) setHidden(menu, true);
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;

            const mainBuy = e.target.closest('#dr-it-buy');
            if (mainBuy) {
                const item = state.data.item || {};
                const btn = document.querySelector('#item-details button.PurchaseButton') ||
                    document.querySelector('[class*="itemDetailsContainer"] button.PurchaseButton') ||
                    document.querySelector('button[class*="buyBtn"]') ||
                    document.querySelector('button[class*="PurchaseButton"]');

                if (item.ownedItem) {
                    clickSiteElement(btn || mainBuy);
                    return;
                }

                if (item.offsale) return;

                dbg('BUY main | siteBtn=' + dbgEl(btn));

                if (typeof instantBuyOn === 'function' && instantBuyOn() && typeof purchaseFast === 'function') {
                    purchaseFast(btn || mainBuy);
                    return;
                }

                clickSiteElement(btn || mainBuy);
                openBuyModal(btn || mainBuy);
                return;
            }

            const rowBuy = e.target.closest('[data-item-buy]');
            if (rowBuy) {
                const kind = rowBuy.getAttribute('data-item-buy');
                const idx = parseInt(rowBuy.getAttribute('data-item-index'), 10) || 0;
                const name = rowBuy.getAttribute('data-item-name') || '';
                const serial = rowBuy.getAttribute('data-item-serial') || '';

                const rows = itemRows(kind);
                let siteRow = rows[idx];

                if (!siteRow || (name && (siteRow.textContent || '').indexOf(name) === -1)) {
                    const byName = rows.filter((r) => (r.textContent || '').indexOf(name) !== -1)[0];
                    if (byName) siteRow = byName;
                }
                if (siteRow && serial && (siteRow.textContent || '').indexOf(serial) === -1) {
                    const bySerial = rows.filter((r) => (r.textContent || '').indexOf(serial) !== -1)[0];
                    if (bySerial) siteRow = bySerial;
                }
                if (!siteRow) {
                    const all = document.querySelectorAll('li.list-item, [class*="resellerContainer"]');
                    for (let i = 0; i < all.length; i++) {
                        if (name && (all[i].textContent || '').indexOf(name) !== -1) { siteRow = all[i]; break; }
                    }
                }

                dbg('BUY row kind=' + kind + ' idx=' + idx + ' name="' + name + '" serial="' + serial + '"'
                    + ' | siteRows=' + rows.length
                    + ' | matched=' + dbgEl(siteRow)
                    + (siteRow ? ' text="' + (siteRow.textContent || '').trim().slice(0, 60) + '"' : ''));

                let rowBtn = null;
                if (siteRow) {
                    rowBtn = siteRow.querySelector('button[class*="PurchaseButton"], button[class*="buyBtn"]') ||
                        siteRow.querySelector('button');
                }

                if (typeof instantBuyOn === 'function' && instantBuyOn() && typeof purchaseFast === 'function') {
                    purchaseFast(rowBtn || siteRow);
                    return;
                }

                if (siteRow) {
                    dbg('BUY row button=' + dbgEl(rowBtn) + ' -> clicked=' + clickSiteElement(rowBtn || siteRow));
                }

                openBuyModal(rowBtn || siteRow);
                return;
            }

            const buyConfirm = e.target.closest('#dr-buy-confirm');
            if (buyConfirm) {
                if (buyConfirm.disabled) return;

                const oldText = buyConfirm.textContent;
                const note = document.getElementById('dr-buy-note');
                buyConfirm.disabled = true;
                buyConfirm.textContent = 'Buying\u2026';
                if (note) {
                    note.hidden = false;
                    note.className = 'dr-buy-note dr-buy-note-warn';
                    note.textContent = 'Processing your purchase\u2026';
                }

                const finish = () => {
                    buyConfirm.disabled = false;
                    buyConfirm.textContent = oldText;
                    if (note) { note.hidden = true; note.textContent = ''; }
                };

                if (typeof attemptPurchase === 'function') {
                    attemptPurchase(() => {
                        finish();
                        setHidden(document.getElementById('dr-buy-modal'), true);
                        if (!run.stopped) {
                            setTimeout(() => { if (!run.stopped) refresh(true); }, 400);
                            setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
                        }
                    });
                } else {
                    clickSiteBuyModalButton(/buy now/i);
                    finish();
                    setHidden(document.getElementById('dr-buy-modal'), true);
                }
                return;
            }

            if (e.target.closest('#dr-funds-close') || e.target.closest('#dr-funds-cancel')) {
                closeFundsModal(true);
                return;
            }

            if (e.target.closest('#dr-funds-buy')) {
                const contents = document.querySelectorAll('[class*="modalContent"]');
                let clicked = false;
                for (let i = 0; i < contents.length && !clicked; i++) {
                    const c = contents[i];
                    if (c.closest && c.closest('#' + ID)) continue;
                    if (!/insufficient funds/i.test(c.textContent || '')) continue;
                    const buy = Array.from(c.querySelectorAll('button'))
                        .find((b) => /buy/i.test((b.textContent || '').trim()));
                    if (buy) { clickSiteElement(buy); clicked = true; }
                }
                closeFundsModal(false);
                return;
            }

            if (e.target.closest('#dr-buy-cancel') || e.target.closest('#dr-buy-close')) {
                dbg('BUY cancel clicked');
                closeBuyModal(true);
                return;
            }

            const prev = e.target.closest('#dr-it-prev');
            if (prev) {
                e.preventDefault();
                if (!prev.disabled) {
                    state.itemRowPage = Math.max(0, (state.itemRowPage || 0) - 1);
                    renderItemPage();
                }
                return;
            }

            const next = e.target.closest('#dr-it-next');
            if (next) {
                e.preventDefault();
                if (next.disabled) return;

                const it = state.data.item || {};
                const tab = state.itemTab === 'owners' ? 'owners' : 'resellers';
                const listOf = (src) => (tab === 'owners' ? (src.owners || []) : (src.resellers || []));
                const total = listOf(it).length;
                const pages = Math.max(1, Math.ceil(total / 5));
                const page = state.itemRowPage || 0;

                if (page < pages - 1) {
                    state.itemRowPage = page + 1;
                    renderItemPage();
                    return;
                }

                if (typeof itemLoadMore !== 'function' || !itemLoadMore(tab)) return;

                let tries = 0;
                const step = () => {
                    if (run.stopped) return;
                    tries += 1;
                    setTimeout(() => {
                        if (run.stopped) return;
                        refresh(true);
                        const now = listOf(state.data.item || {}).length;
                        if (now > total) {
                            state.itemRowPage = page + 1;
                            renderItemPage();
                            return;
                        }
                        if (tries >= 14) return;
                        if (tries === 4 || tries === 9) {
                            if (typeof itemLoadMore === 'function') itemLoadMore(tab);
                        }
                        step();
                    }, 320);
                };
                step();
            }
        });

        screen.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;
            if (!e.target.closest('#dr-games-browse')) return;
            e.preventDefault();
            try { location.assign(BASE + '/games'); } catch (err) { }
        });

        screen.addEventListener('click', (e) => {
            const seeAll = e.target && e.target.closest ? e.target.closest('[data-gseeall]') : null;
            if (!seeAll) return;
            e.preventDefault();
            const label = seeAll.getAttribute('data-gseeall') || '';
            if (typeof siteGamesSeeAll === 'function' && siteGamesSeeAll(label)) {
                setTimeout(() => { if (!run.stopped) refresh(true); }, 800);
                return;
            }
            try { location.assign(BASE + '/games'); } catch (err) { }
        });

        screen.addEventListener('click', (e) => {
            const btn = e.target && e.target.closest ? e.target.closest('[data-gscroll]') : null;
            if (!btn) return;
            e.preventDefault();

            const section = btn.closest('.dr-games-section');
            if (!section) return;

            const row = section.querySelector('.dr-games-row');
            const dir = btn.getAttribute('data-gscroll') === 'prev' ? -1 : 1;
            const label = section.getAttribute('data-glabel') || '';

            if (row) {
                const max = (row.scrollWidth || 0) - (row.clientWidth || 0);
                const left = row.scrollLeft || 0;
                const canScroll = dir === 1 ? left < max - 2 : left > 2;

                if (canScroll) {
                    const amount = Math.max(240, Math.round((row.clientWidth || 800) * 0.8));
                    if (typeof row.scrollBy === 'function') row.scrollBy({ left: dir * amount, behavior: 'smooth' });
                    else row.scrollLeft += dir * amount;
                    updateGameArrows(section);
                    return;
                }
            }

            if (!label) return;

            if (!siteGamePager(label, dir === 1 ? 'next' : 'prev')) return;

            btn.disabled = true;
            setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 1600);
        });

        screen.addEventListener('scroll', () => updateGameArrows(screen), true);
    }

    function onEscape(e) {
        if (e.key !== 'Escape') return;
        closeRapModal();
        if (typeof reportClose === 'function') reportClose();
        closeStatusEditor();
        closeBuyModal(false);
        const dotsMenu = document.getElementById('dr-profile-dots-menu');
        if (dotsMenu) dotsMenu.hidden = true;
        if (typeof closeAvatarMenus === 'function') closeAvatarMenus();
        if (typeof closeTradeFilterMenu === 'function') closeTradeFilterMenu();
        const toneModal = document.getElementById('dr-tone-modal');
        if (toneModal) {
            const done = toneModal.querySelector('[data-tone-close]');
            if (done) done.click();
        }
        const outfitModal = document.getElementById('dr-outfit-modal');
        if (outfitModal) {
            const cancel = outfitModal.querySelector('[data-of-close]');
            if (cancel) cancel.click();
        }
        const fundsModal = document.getElementById('dr-funds-modal');
        if (fundsModal && !fundsModal.hidden) {
            if (typeof closeFundsModal === 'function') closeFundsModal(true);
        }
        const buyModal = document.getElementById('dr-buy-modal');
        if (buyModal && !buyModal.hidden) {
            if (typeof closeBuyModal === 'function') closeBuyModal(true);
        }
    }

    function goToWearingPage(index) {
        if (!Number.isFinite(index)) return;
        const pagEl = document.querySelector('[class*="pagination"]');
        if (!pagEl) return;
        const dots = pagEl.querySelectorAll('span');
        if (!dots[index]) return;
        try { dots[index].click(); } catch (e) { }
        setTimeout(() => refresh(true), 450);
        setTimeout(() => refresh(true), 1200);
    }