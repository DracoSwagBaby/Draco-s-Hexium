/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    function cleanHandle(raw) {
        let v = String(raw || '').replace(/\s+/g, ' ').trim();
        const handles = v.match(/@([A-Za-z0-9_]{2,20})/g);
        if (handles && handles.length > 1) {
            return '';
        }
        if (handles && handles.length === 1) {
            v = handles[0];
        } else {
            v = v.replace(/^(sup|greetings|welcome back|hey there|yo|ahoy|salutations|what'?s good|hello|hi)[,\s]+/i, '');
            v = (v.split(/[,\s]+/).filter(Boolean)[0] || '');
        }
        return v.replace(/^@/, '').replace(/[^A-Za-z0-9_]/g, '').slice(0, 20);
    }
    function scrapeIdentity() {
        const nav = document.querySelector('nav');

        let id = null;
        const profileLink = (nav && nav.querySelector('a[href*="/users/"][href*="/profile"]')) ||
            document.querySelector('a[href*="/users/"][href*="/profile"]');
        if (profileLink) {
            const m = (profileLink.getAttribute('href') || '').match(/\/users\/(\d+)\//);
            if (m) id = m[1];
        }
        if (!id) {
            const scope = nav || document;
            const links = scope.querySelectorAll('a[href*="/users/"]');
            for (let i = 0; i < links.length; i++) {
                const m = (links[i].getAttribute('href') || '').match(/\/users\/(\d+)/);
                if (m) { id = m[1]; break; }
            }
        }

        let raw = '';
        const nameSelectors = [
            'nav [class*="userName"]',
            'nav [class*="username-"]',
            'nav [class*="greeting"]',
            'h3[class*="helloMessage"]',
            '[class*="helloMessage"]',
            '[class*="greeting"] h1',
            '[class*="greeting"]',
            '[class*="userName"]',
            'span[class*="username-"]',
            '.username-0-2-175',
        ];
        for (let i = 0; i < nameSelectors.length; i++) {
            const el = document.querySelector(nameSelectors[i]);
            const t = el && el.textContent ? el.textContent.trim() : '';
            const blob = (t.match(/@/g) || []).length > 1;
            if (t && t.length < 60 && !blob) { raw = t; break; }
        }

        let name = raw
            .replace(/^hello[,\s]*/i, '')
            .replace(/[!.]+$/, '')
            .replace(/^@/, '')
            .trim();

        if (!name) {
            name = (document.title || '').split(/\s[-|]\s/)[0].trim();
        }

        name = cleanHandle(name);

        let verified = false;
        const vScope = nav || document;
        const vSelectors = [
            'img[src*="verified"]',
            '[class*="verifiedIcon"]',
            '[class*="verified-icon"]',
            '[class*="verifiedBadge"]',
            '[class*="verified-badge"]',
        ];
        for (let i = 0; i < vSelectors.length && !verified; i++) {
            if (vScope.querySelector(vSelectors[i])) verified = true;
        }
        if (!verified && typeof isOwner === 'function') {
            try { verified = !!isOwner(); } catch (e) { verified = false; }
        }

        let headshot = '';
        const headSelectors = [
            'nav img[class*="headshotImg"]',
            'nav img[class*="headshot"]',
            'nav img[class*="avatar"]',
            'img[class*="headshotImg"]',
            'img[class*="headshot"]',
            'img[class*="avatar"]',
            '[class*="avatar"] img',
            'img[src*="/avatar/"]',
            'img[src*="headshot"]',
        ];
        for (let i = 0; i < headSelectors.length; i++) {
            const el = document.querySelector(headSelectors[i]);
            if (el && imageUrl(el)) { headshot = imageUrl(el); break; }
        }

        return { name, id, headshot, verified };
    }

    function scrapeMoney(iconKey, xpathFallback) {
        let anchor = null;
        const icon = document.querySelector('span[class*="icon-nav-' + iconKey + '"]');
        if (icon && icon.closest) anchor = icon.closest('a');
        if (!anchor) {
            try {
                const res = document.evaluate(
                    xpathFallback, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
                );
                anchor = res.singleNodeValue || null;
            } catch (e) { anchor = null; }
        }
        if (!anchor) return { exact: '', short: '', href: '/My/Money.aspx', found: false };

        const amountEl = anchor.querySelector('[class*="currencyAmount"], [class*="amount"]');
        const clean = (v) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
        const title = clean(anchor.getAttribute('title'));
        const amountText = clean(amountEl && amountEl.textContent);
        const anchorText = clean(anchor.textContent);

        const hasDigits = (v) => /[0-9]/.test(v);
        const exact = hasDigits(title) ? title
            : hasDigits(amountText) ? amountText
                : (hasDigits(anchorText) ? anchorText : '');
        const short = hasDigits(amountText) ? amountText
            : (hasDigits(anchorText) ? anchorText : exact);

        return {
            exact,
            short,
            href: anchor.getAttribute('href') || '/My/Money.aspx',
            found: hasDigits(exact),
        };
    }

    function scrapeCounts() {
        const text = (sel) => {
            const el = document.querySelector(sel);
            return el && el.textContent ? el.textContent.trim() : '';
        };

        const messages = text('a[href="/My/Messages"] [class*="count"]') || text('[class*="messageCount"]');
        const friendsBadge = text('a[href*="/friends"] [class*="count"]');

        let tradeBadge = text('a[href*="/My/Trades"] [class*="count"]');
        if (!tradeBadge) {
            const entry = Array.from(document.querySelectorAll('[class*="linkEntry"], a[href*="Trades"]'))
                .find((el) => /(^|\s)trade(\s|$)/i.test((el.textContent || '').replace(/\s+/g, ' ').trim()));
            const c = entry ? entry.querySelector('[class*="count"]') : null;
            tradeBadge = c ? (c.textContent || '').trim() : '';
        }

        let totalFriends = '';
        const heads = document.querySelectorAll('h1, h2, h3, h4, [class*="subHeader"], [class*="sectionHeader"]');
        for (let i = 0; i < heads.length; i++) {
            const t = heads[i].textContent || '';
            const m = t.match(/friends\s*\((\d+)\)/i);
            if (m) { totalFriends = m[1]; break; }
        }

        return { messages, friendsBadge, tradeBadge, totalFriends };
    }

    function scrapeFriends() {
        const out = [];
        const seen = {};

        let friendsRoot = document.querySelector(
            '[class*="friendsContainer"], [class*="friendsSection"], [class*="friendsCarousel"], ' +
            '[class*="friendsList"], [class*="friendsGrid"]'
        );
        if (!friendsRoot) {
            const heads = document.querySelectorAll('h1, h2, h3, h4, [class*="sectionTitle"], [class*="title"]');
            for (let i = 0; i < heads.length; i++) {
                if (!/^friends\b/i.test((heads[i].textContent || '').trim())) continue;
                const scope = heads[i].closest('section, [class*="pcard"], [class*="card"], div');
                if (scope) { friendsRoot = scope; break; }
            }
        }

        const scope = friendsRoot || document;

        const collectFriends = (root) => {
            const list = [];
            root.querySelectorAll(
                '[class*="friendEntry"], [class*="friendsList"] [class*="entry"], [class*="friendCard"]'
            ).forEach((el) => {
                if (el.closest && el.closest('#' + ID)) return;
                if (list.indexOf(el) === -1) list.push(el);
            });

            if (!list.length) {
                root.querySelectorAll('[class*="username"]').forEach((nameEl) => {
                    if (nameEl.closest && nameEl.closest('#' + ID)) return;
                    const card = nameEl.closest('[class*="card"], li, [class*="friend"]') || nameEl.parentElement;
                    if (card && list.indexOf(card) === -1) list.push(card);
                });
            }
            return list;
        };

        let entries = collectFriends(scope);
        if (!entries.length && scope !== document) entries = collectFriends(document);

        const selfId = state.data.id ? String(state.data.id) : '';
        const selfName = (state.data.name || '').replace(/^@/, '').trim().toLowerCase();

        entries.forEach((el) => {
            if (el.closest && el.closest('#' + ID)) return;
            const img = el.querySelector('img');
            const nameEl = el.querySelector('[class*="username"], [class*="name"]');
            const link = el.querySelector('a[href*="/profile"], a[href*="/users/"]') ||
                (el.closest && el.closest('a[href*="/users/"]'));
            if (!nameEl || !link) return;

            if (link.closest && link.closest('nav, header, [class*="navBar"], [class*="topBar"]')) return;

            const href = link.getAttribute('href') || '';
            if (!href || seen[href]) return;

            const idMatch = href.match(/\/users\/(\d+)/);
            if (selfId && idMatch && idMatch[1] === selfId) return;

            seen[href] = true;

            let status = 'offline';
            let statusTitle = 'Offline';
            const playing = el.querySelector('[class*="playingButton"], [class*="playing"]');
            if (playing) {
                status = 'playing';
                statusTitle = playing.getAttribute('title') || playing.textContent.trim() || 'Playing';
            } else if (el.querySelector('[class*="icon-online"], [class*="online"], [class*="statusOnline"]')) {
                status = 'online';
                statusTitle = 'Online';
            }

            const name = (nameEl.textContent || '').replace(/\s+/g, ' ').trim();
            if (selfName && name.replace(/^@/, '').trim().toLowerCase() === selfName) return;

            out.push({
                name,
                url: href,
                img: avatarFrom(el, img),
                verified: !!el.querySelector('img[src*="verified"], img[alt="Verified"]'),
                status,
                statusTitle,
            });
        });

        return out;
    }

    function nearestHeading(card) {
        let node = card;
        for (let depth = 0; depth < 5 && node; depth++) {
            const h = node.querySelector ? node.querySelector('h1, h2, h3, h4') : null;
            const t = h && h.textContent ? h.textContent.trim() : '';
            if (t) return t;
            node = node.parentElement;
        }
        return '';
    }

    function scrapeGames() {
        const cont = [];
        const pop = [];
        const seen = {};

        document.querySelectorAll('[class*="gameCard"], [class*="gameTile"]').forEach((card) => {
            const link = card.matches('a') ? card : card.querySelector('a[href]');
            if (!link) return;

            const href = link.getAttribute('href') || '';
            if (!href || seen[href]) return;

            const img = card.querySelector('img');
            const titleEl = card.querySelector('[class*="label-"], [class*="gameTitle"], [class*="gameName"], p');
            const title = titleEl && titleEl.textContent ? titleEl.textContent.trim() : '';
            if (!img || !title) return;

            seen[href] = true;

            const playingEl = card.querySelector('[class*="labelPlaying"], [class*="playing"]');
            const entry = {
                title,
                img: imageUrl(img),
                url: href,
                playing: playingEl && playingEl.textContent ? playingEl.textContent.trim() : '',
            };

            const heading = nearestHeading(card);
            if (/continue|recent|played|resume/i.test(heading)) cont.push(entry);
            else pop.push(entry);
        });

        return {
            continueGames: cont.slice(0, CFG.maxCards),
            popularGames: pop.slice(0, CFG.maxCards),
        };
    }

    function cleanNodeText(el) {
        if (!el) return '';
        const clone = el.cloneNode(true);
        clone.querySelectorAll('[class*="dropdown"], [class*="icon-obc"], img, svg').forEach((n) => n.remove());
        return (clone.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function limitedTypeOf(scope) {
        const img = scope.querySelector(
            'img[src*="CatalogOverlays"], img[class*="overlayLimited"], img[class*="overlayLimitedUnique"]'
        );
        if (!img) return '';
        const src = img.getAttribute('src') || '';
        const cls = img.getAttribute('class') || '';
        return /LimitedUnique/i.test(src) || /overlayLimitedUnique/i.test(cls) ? 'unique' : 'limited';
    }

    function pairValue(scope, label) {
        const els = scope.querySelectorAll('p, div, span, h4');
        for (let i = 0; i < els.length; i++) {
            const el = els[i];
            if (el.children.length) continue;
            if ((el.textContent || '').trim() !== label) continue;
            const next = el.nextElementSibling;
            if (next && (next.textContent || '').trim()) return next.textContent.trim();
            const parent = el.parentElement;
            if (parent) {
                const v = parent.querySelector('[class*="value"]');
                if (v) return (v.textContent || '').trim();
            }
        }
        return '';
    }

    function scrapeProfile() {
        const nameEl = document.querySelector(
            'h2[class*="username-"], h1[class*="username-"], [class*="profileHeader"] h1, [class*="profileHeader"] h2'
        );
        const name = cleanNodeText(nameEl);

        const badges = [];
        const badgeScope = nameEl ? (nameEl.parentElement || nameEl) : null;
        const seenBadge = {};
        if (badgeScope) {
            badgeScope.querySelectorAll('img[src*="verified"], img[src*="staff"], img[class*="verifiedBadge"], img[class*="adminBadge"]').forEach((img) => {
                const key = 'img:' + img.src;
                if (seenBadge[key]) return;
                seenBadge[key] = true;
                badges.push({
                    kind: 'img',
                    src: img.src,
                    alt: img.getAttribute('alt') || '',
                    title: img.getAttribute('title') || img.getAttribute('alt') || '',
                });
            });
            badgeScope.querySelectorAll('span.icon-obc, span.icon-bc, span.icon-tbc').forEach((sp) => {
                const cls = Array.from(sp.classList).find((c) => /^icon-(obc|bc|tbc)$/.test(c));
                if (!cls) return;
                const key = 'icon:' + cls;
                if (seenBadge[key]) return;
                seenBadge[key] = true;
                badges.push({ kind: 'icon', cls });
            });
        }


        const ownedKeys = [];

        const tierBadges = TIERS
            .filter((t) => ownedKeys.indexOf(t.key) !== -1)
            .map((t) => ({
                kind: 'tier',
                tier: t.key,
                label: t.label,
                amount: t.amount,
                letter: 'D',
            }));

        if (tierBadges.length) {
        if (tierBadges.length) badges.splice(0, 0, ...tierBadges);
        }

        const statusEl = document.querySelector('[class*="userStatus"]');
        let status = statusEl && statusEl.textContent ? statusEl.textContent.trim() : '';

        if (!status) {
            const statusInput = document.querySelector('input[class*="updateStatusInput"]');
            if (statusInput && statusInput.value) status = statusInput.value;
        }

        const headEl = document.querySelector('[class*="iconOuter"] img, [class*="iconWrapper"] img');
        const headshot = headEl ? imageUrl(headEl) : '';

        const statusDot = document.querySelector('[class*="avatar-status"]');
        const online = statusDot ? /icon-online/.test(statusDot.className) : false;

        const stats = [];
        document.querySelectorAll('[class*="statHeader"]').forEach((h) => {
            const label = h.textContent ? h.textContent.trim() : '';
            if (!label) return;
            const wrap = h.parentElement;
            const valEl = wrap ? wrap.querySelector('[class*="statValue"]') : null;
            const value = valEl && valEl.textContent ? valEl.textContent.trim() : '';
            if (value) stats.push({ label, value });
        });

        const aboutEl = document.querySelector('[class*="profile-card"] [class*="body-"]');
        let about = aboutEl
            ? aboutEl.textContent.replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').trim()
            : '';

        if (/^loading[.\s]*$/i.test(about)) about = '';

        const renderEl = document.querySelector('[class*="avatarImageWrapper"] img');
        const render = renderEl ? imageUrl(renderEl) : '';

        const wearing = [];
        const seenW = {};
        document.querySelectorAll('[class*="assetContainer"] a[href*="/catalog/"]').forEach((a) => {
            const img = a.querySelector('img');
            if (!img) return;
            const href = a.getAttribute('href');
            if (!href || seenW[href]) return;
            seenW[href] = true;
            wearing.push({
                title: a.getAttribute('title') || img.getAttribute('alt') || '',
                href,
                img: imageUrl(img),
                limitedType: limitedTypeOf(a),
            });
        });

        const friends = [];
        const seenF = {};

        let friendsRoot = document.querySelector(
            '[class*="friendsContainer"], [class*="friendsSection"], [class*="friendsCarousel"], ' +
            '[class*="friendsList"], [class*="friendsGrid"]'
        );
        if (!friendsRoot) {
            const firstCard = document.querySelector(
                '[class*="friendCol"], [class*="cardWrapper"] a[href*="/users/"]'
            );
            if (firstCard) {
                let node = firstCard;
                for (let depth = 0; depth < 4 && node && node.parentElement; depth++) {
                    node = node.parentElement;
                    if (node.querySelectorAll('[class*="friendCol"], [class*="cardWrapper"]').length > 1) break;
                }
                friendsRoot = node;
            }
        }
        if (!friendsRoot) {
            const heads = document.querySelectorAll('h1, h2, h3, h4, [class*="sectionTitle"]');
            for (let i = 0; i < heads.length; i++) {
                if (!/^friends\b/i.test((heads[i].textContent || '').trim())) continue;
                const sc = heads[i].closest('[class*="pcard"], section, [class*="card"], div');
                if (sc) { friendsRoot = sc; break; }
            }
        }

        const fScope = friendsRoot || document;
        const friendCards = [];
        fScope.querySelectorAll('a[href*="/users/"]').forEach((a) => {
            if (a.querySelector('img')) friendCards.push(a);
        });
        if (!friendCards.length) {
            fScope.querySelectorAll('[class*="username"]').forEach((nameEl) => {
                if (nameEl.closest && nameEl.closest('#' + ID)) return;
                const card = nameEl.closest('[class*="card"], li, [class*="friend"]') || nameEl.parentElement;
                if (!card) return;
                const link = card.querySelector ? card.querySelector('a[href*="/users/"]') : null;
                if (link && friendCards.indexOf(card) === -1) friendCards.push(card);
            });
        }

        friendCards.forEach((card) => {
            const anchor = card.tagName && card.tagName.toLowerCase() === 'a'
                ? card
                : (card.querySelector('a[href*="/users/"]') || (card.closest && card.closest('a[href*="/users/"]')));
            const img = card.querySelector('img');
            const href = anchor ? anchor.getAttribute('href') : '';
            if (!img || !href || seenF[href]) return;
            seenF[href] = true;

            let holder = card;
            for (let depth = 0; depth < 3 && holder; depth++) {
                if (holder.querySelector && holder.querySelector('[class*="username"]')) break;
                holder = holder.parentElement;
            }
            if (!holder) holder = card;

            const friendNameEl = holder.querySelector('[class*="username"]');
            const name = friendNameEl && friendNameEl.textContent
                ? friendNameEl.textContent.replace(/\s+/g, ' ').trim()
                : (img.getAttribute('alt') || '');

            friends.push({
                name,
                url: href,
                img: avatarFrom(card, img),
                verified: !!holder.querySelector('img[src*="verified"], img[alt="Verified"]'),
            });
        });

        let totalFriends = '';
        document.querySelectorAll('[class*="profile-subtitle"], [class*="header"][class*="subtitle"]').forEach((el) => {
            if (totalFriends) return;
            if (el.closest && el.closest('#' + ID)) return;
            const m = (el.textContent || '').match(/friends\s*\((\d+)\)/i);
            if (m) totalFriends = m[1];
        });

        const collections = [];
        const seenC = {};
        document.querySelectorAll('[class*="itemLabel"]').forEach((labelEl) => {
            const a = labelEl.closest('a[href*="/catalog/"]');
            if (!a) return;
            const img = a.querySelector('img');
            if (!img) return;
            const href = a.getAttribute('href');
            if (!href || seenC[href]) return;
            seenC[href] = true;
            collections.push({
                title: labelEl.textContent ? labelEl.textContent.trim() : '',
                href,
                img: imageUrl(img),
                limitedType: limitedTypeOf(a),
            });
        });

        const groupsBig = [];
        const seenG = {};
        document.querySelectorAll('[class*="groupName"]').forEach((nameEl) => {
            const name = nameEl.textContent ? nameEl.textContent.trim() : '';
            if (!name || seenG[name]) return;

            let scope = nameEl;
            for (let depth = 0; depth < 5 && scope; depth++) {
                if (scope.querySelector && scope.querySelector('a[href*="/groups/"] img')) break;
                scope = scope.parentElement;
            }
            if (!scope) scope = nameEl;

            const link = scope.querySelector('a[href*="/groups/"]');
            const img = scope.querySelector('a[href*="/groups/"] img');
            const descEl = scope.querySelector('[class*="description"]');

            seenG[name] = true;
            groupsBig.push({
                name,
                href: link ? link.getAttribute('href') : '',
                img: img ? imageUrl(img) : '',
                description: descEl ? descEl.textContent.trim() : '',
                members: pairValue(scope, 'Members'),
                rank: pairValue(scope, 'Rank'),
            });
        });

        const groupsGrid = [];
        const seenGg = {};
        document.querySelectorAll('[class*="groupImage"]').forEach((imgEl) => {
            if (imgEl.closest && imgEl.closest('#' + ID)) return;
            const card = imgEl.closest('a[href*="/groups/"]') ||
                (imgEl.parentElement && imgEl.parentElement.closest('a[href*="/groups/"]')) ||
                imgEl.closest('[class*="card"]');
            if (!card) return;

            const link = card.closest('a[href*="/groups/"]') || card.querySelector('a[href*="/groups/"]');
            const href = link ? link.getAttribute('href') : '';
            const nameEl = card.querySelector('[class*="name-"], [class*="Name"], [class*="title"]');
            let name = nameEl ? nameEl.textContent.trim() : '';
            if (!name && imgEl) name = (imgEl.getAttribute('alt') || '').trim();
            if (!name) return;

            const key = href + '|' + name;
            if (seenGg[key]) return;
            seenGg[key] = true;

            const counts = Array.from(card.querySelectorAll('[class*="memberCount"]'))
                .map((e) => (e.textContent || '').trim())
                .filter(Boolean);
            const hasVerified = !!card.querySelector('img[alt="Verified"], img[src*="verified"]');

            groupsGrid.push({
                name,
                href,
                img: imageUrl(imgEl),
                memberText: counts[0] || '',
                roleText: counts[1] || '',
                verified: hasVerified,
            });
        });

        const groupsMode = groupsGrid.length ? 'grid' : 'card';
        const hasGroupToggle = !!(document.querySelector('span[class*="icon-slideshow"]') ||
            document.querySelector('span[class*="icon-grid"]'));
        const groups = {
            mode: groupsMode,
            items: groupsMode === 'grid' ? groupsGrid : groupsBig,
            hasToggle: hasGroupToggle,
        };

        const siteBadges = [];
        const seenB = {};
        document.querySelectorAll('a[href]').forEach((a) => {
            if (!/badges/i.test(a.getAttribute('href') || '')) return;
            if (a.closest && a.closest('#' + ID)) return;
            const icon = a.querySelector('span[class*="icon-"]');
            if (!icon) return;
            const cls = Array.from(icon.classList).find((c) => /^icon-/.test(c));
            if (!cls) return;
            const labelEl = a.querySelector('[class*="label"]');
            const label = labelEl ? labelEl.textContent.trim() : '';
            const key = cls + '|' + label;
            if (seenB[key]) return;
            seenB[key] = true;
            siteBadges.push({ cls, label });
        });

        const statsExtra = [];
        const seenS = {};
        document.querySelectorAll('[class*="label-"], [class*="header-"]').forEach((el) => {
            if (el.children.length) return;
            const label = el.textContent ? el.textContent.trim() : '';
            if (['Join Date', 'Place Visits', 'Forum Posts'].indexOf(label) === -1) return;
            if (seenS[label]) return;
            const next = el.nextElementSibling;
            const value = next ? next.textContent.trim() : '';
            if (!value) return;
            seenS[label] = true;
            statsExtra.push({ label, value });
        });

        const pagEl = document.querySelector('[class*="pagination"]');
        const pagDots = pagEl ? Array.from(pagEl.querySelectorAll('span')) : [];
        const pages = {
            count: Math.max(1, pagDots.length),
            index: Math.max(0, pagDots.findIndex((s) => /disabledPagination/i.test(s.className))),
        };

        const creations = scrapeCreations();
        const hasCreations = !!findSiteTab('Creations');

        const dropdown = [];
        const seenDd = {};
        document.querySelectorAll('[class*="dropdownEntry"]').forEach((entry) => {
            if (entry.closest && entry.closest('#' + ID)) return;
            const link = entry.closest('a') || entry.querySelector('a');
            const textEl = entry.querySelector('[class*="dropdownText"]');
            const label = textEl ? textEl.textContent.trim() : (entry.textContent || '').trim();
            if (!label || seenDd[label]) return;
            seenDd[label] = true;
            dropdown.push({ label, href: link ? (link.getAttribute('href') || '#') : '#' });
        });

        const actions = [];
        document.querySelectorAll('button[class*="profile-btn"], a[class*="profile-btn"], button[class*="profileBtn"]').forEach((btn) => {
            if (btn.closest && btn.closest('#' + ID)) return;
            const label = (btn.textContent || '').trim();
            if (!label) return;
            if (actions.some((a) => a.label === label)) return;
            actions.push({ label });
        });

        const meId = state.data.id ? String(state.data.id) : '';
        const meName = (state.data.name || '').trim().toLowerCase();
        let isOwn = false;
        if (meId && state.viewedId) isOwn = meId === String(state.viewedId);
        if (!isOwn && meName && name) isOwn = meName === name.trim().toLowerCase();

        const actionText = actions.map((a) => a.label).join(' | ');
        if (/edit profile|update status|edit avatar/i.test(actionText)) isOwn = true;
        else if (/message|pending|add friend|unfriend|follow|request sent/i.test(actionText)) isOwn = false;

        const socials = [];
        document.querySelectorAll('[class*="socialsContainer"] a, a[class*="connectionLink"]').forEach((a) => {
            const icon = a.querySelector('[class*="social-link-icon"]');
            let platform = '';
            if (icon) {
                Array.from(icon.classList).forEach((c) => {
                    if (c !== 'social-link-icon' && !/^connection/i.test(c)) platform = c;
                });
            }
            const href = a.getAttribute('href') || '';
            if (!href) return;
            socials.push({
                href,
                platform,
                title: a.getAttribute('title') || platform || 'Link',
            });
        });

        let profileVerified = false;
        const pRoot = document.querySelector(
            '[class*="profileHeader"], [class*="profile-header"], [class*="profileContainer"], [class*="profileCard"]'
        );
        const pScope = pRoot || document;
        const pvSelectors = ['img[src*="verified"]', '[class*="verifiedIcon"]', '[class*="verified-badge"]'];
        for (let i = 0; i < pvSelectors.length && !profileVerified; i++) {
            const el = pScope.querySelector(pvSelectors[i]);
            if (el && !(el.closest && el.closest('nav'))) profileVerified = true;
        }
        if (!profileVerified) {
            profileVerified = (badges || []).some((b) =>
                /verified/i.test(String(b.title || '') + ' ' + String(b.alt || '') + ' ' + String(b.src || ''))
            );
        }

        return {
            name, status, headshot, online, stats, badges, about, render, socials,
            wearing, friends, totalFriends, collections, groups, siteBadges, statsExtra, pages,
            creations, hasCreations, dropdown, actions, isOwn, verified: profileVerified,
        };
    }

    function findSiteTab(label) {
        const entries = document.querySelectorAll('[class*="entry"]');
        for (let i = 0; i < entries.length; i++) {
            const el = entries[i];
            if ((el.textContent || '').trim().toLowerCase() !== label.toLowerCase()) continue;
            return el;
        }
        return null;
    }

    function clickSiteTab(label) {
        const el = findSiteTab(label);
        if (!el) return false;
        try { el.click(); } catch (e) { return false; }
        return true;
    }

    function scrapeCreations() {
        const out = [];
        const seen = {};
        document.querySelectorAll('a[href*="/games/"]').forEach((a) => {
            if (a.closest && a.closest('#' + ID)) return;

            const card = (a.closest('[class*="card"]') || a.parentElement || a);
            const img = a.querySelector('img') || card.querySelector('img');
            if (!img) return;
            const href = a.getAttribute('href') || '';
            if (!href || seen[href]) return;
            seen[href] = true;

            const nameEl = card.querySelector('[class*="label-"]:not([class*="labelPlaying"])') ||
                card.querySelector('[class*="gameTitle"], [class*="gameName"], p');
            const playingEl = card.querySelector('[class*="labelPlaying"]');
            const likeEl = card.querySelector('[class*="thumbsUp"], [class*="icon-thumbs-up"]');

            out.push({
                name: nameEl ? nameEl.textContent.trim() : (img.getAttribute('alt') || ''),
                href,
                img: imageUrl(img),
                playing: playingEl ? playingEl.textContent.trim() : '',
                liked: !!likeEl,
            });
        });
        return out;
    }

    function siteRapLink() {
        let link = null;
        document.querySelectorAll('[class*="statHeader"]').forEach((h) => {
            if (!/^\s*RAP\s*$/i.test(h.textContent || '')) return;
            const wrap = h.parentElement;
            const a = wrap && (wrap.querySelector('[class*="statValue"] a') || wrap.querySelector('[class*="statValue"]'));
            if (a) link = a;
        });
        return link;
    }

    function scrapeLimiteds() {
        const out = [];
        const seen = {};
        document.querySelectorAll('[class*="itemCard"]').forEach((card) => {
            const img = card.querySelector('img');
            if (!img) return;
            const link = card.matches('a') ? card : card.querySelector('a[href*="/catalog/"]');
            const href = (link && link.getAttribute('href')) || card.getAttribute('href') || '';
            const nameEl = card.querySelector('[class*="itemName"]');
            const serialEl = card.querySelector('[class*="serialBadge"]');
            const rapEl = card.querySelector('[class*="rapValue"]');
            const name = nameEl ? nameEl.textContent.trim() : (img.getAttribute('alt') || '');
            const serial = serialEl ? (serialEl.textContent || '').replace('#', '').trim() : '';
            const rap = rapEl ? (parseInt((rapEl.textContent || '').replace(/[^\d]/g, ''), 10) || 0) : 0;
            const key = href + '|' + serial + '|' + name;
            if (seen[key]) return;
            seen[key] = true;
            out.push({ href, name, img: imageUrl(img), serial, rap, limitedType: limitedTypeOf(card) });
        });
        return out;
    }


    function catalogLinkLabel(el) {
        if (!el) return '';
        const span = el.querySelector('span:not([class*="toggleIcon"]):not([class*="icon-"])');
        const raw = span ? span.textContent : el.textContent;
        return (raw || '').replace(/[\u2212+\-\s]+$/, '').replace(/\s+/g, ' ').trim();
    }

    function scrapeCatalog() {
        const items = [];
        const seen = {};

        document.querySelectorAll('[class*="cardWrapper"]').forEach((wrap) => {
            if (wrap.closest && wrap.closest('#' + ID)) return;
            const link = wrap.querySelector('a[href*="/catalog/"]');
            if (!link) return;
            const href = link.getAttribute('href');
            const img = wrap.querySelector('img');
            if (!href || !img || seen[href]) return;
            seen[href] = true;

            const nameEl = wrap.querySelector('[class*="text-overflow"], [class*="cardItemLink"] span');
            const priceEl = wrap.querySelector('[class*="currencyText"]:not([class*="Was"])') ||
                wrap.querySelector('[class*="text-free"]') ||
                wrap.querySelector('[class*="text-robux"]:not([class*="Was"]), [class*="text-tix"]:not([class*="Was"])');
            const wasEl = wrap.querySelector('[class*="currencyTextWas"]');
            const salesEl = wrap.querySelector('[class*="salesCounterValue"]');
            const remainEl = wrap.querySelector('[class*="remainingContainer"]');
            const limitEl = wrap.querySelector('[class*="restrictionsContainer"] span');

            let limitedType = '';
            if (limitEl) {
                const cls = limitEl.className || '';
                const txt = limitEl.textContent || '';
                if (/LimitedUnique/i.test(cls) || /Limited Unique/i.test(txt)) limitedType = 'unique';
                else if (/Limited/i.test(cls) || /Limited/i.test(txt)) limitedType = 'limited';
            }

            items.push({
                href,
                name: nameEl ? nameEl.textContent.trim() : (img.getAttribute('alt') || ''),
                img: img.src,
                price: priceEl ? priceEl.textContent.trim() : '',
                free: !!(priceEl && /text-free/.test(priceEl.className || '')),
                wasPrice: wasEl ? wasEl.textContent.trim() : '',
                sales: salesEl ? salesEl.textContent.trim() : '',
                remaining: remainEl ? remainEl.textContent.trim() : '',
                isNew: !!wrap.querySelector('[class*="itemStatusNew"]'),
                equipped: !!wrap.querySelector('[class*="cardEquipped"]'),
                limitedType,
            });
        });

        const categories = [];
        document.querySelectorAll('[class*="categoryContainer"]').forEach((group) => {
            if (group.closest && group.closest('#' + ID)) return;
            const link = group.querySelector('a[class*="categoryLink"]');
            if (!link) return;

            const label = catalogLinkLabel(link);
            if (!label) return;

            const subWrap = group.querySelector('[class*="subCategoryContainer"]');
            const open = subWrap ? /(^|\s)in(\s|$)/.test(subWrap.className || '') : false;

            const subs = [];
            group.querySelectorAll('a[class*="subCategoryLink"]').forEach((sub) => {
                const subLabel = (sub.textContent || '').replace(/\s+/g, ' ').trim();
                if (!subLabel) return;
                subs.push({
                    label: subLabel,
                    href: sub.getAttribute('href') || '/catalog',
                    active: /Active/.test(sub.className || ''),
                });
            });

            categories.push({
                label,
                href: link.getAttribute('href') || '/catalog',
                active: /Active/.test(link.className || ''),
                open,
                subs,
            });
        });

        if (!categories.length) {
            document.querySelectorAll('a[class*="categoryLink"], a[class*="subCategoryLink"]').forEach((a) => {
                if (a.closest && a.closest('#' + ID)) return;
                const label = catalogLinkLabel(a);
                if (!label) return;
                categories.push({
                    label,
                    href: a.getAttribute('href') || '/catalog',
                    active: /Active/.test(a.className || ''),
                    open: true,
                    subs: [],
                });
            });
        }

        const genres = [];
        document.querySelectorAll('[class*="genreCheckbox"]').forEach((row) => {
            const input = row.querySelector('input[type="checkbox"]');
            const label = row.querySelector('label');
            if (!input || !label || !/^genre-\d+$/.test(input.id || '')) return;
            genres.push({ id: input.id, label: label.textContent.trim(), checked: !!input.checked });
        });

        const price = { any: false, free: false, min: '', max: '', custom: false };
        const anyEl = document.getElementById('priceOption-0');
        const customEl = document.getElementById('priceOption-1');
        const freeEl = document.getElementById('priceOption-2');
        price.any = !!(anyEl && anyEl.checked);
        price.custom = !!(customEl && customEl.checked);
        price.free = !!(freeEl && freeEl.checked);
        const minInput = document.querySelector('input[name="minPrice"]');
        const maxInput = document.querySelector('input[name="maxPrice"]');
        price.min = minInput ? (minInput.value || '') : '';
        price.max = maxInput ? (maxInput.value || '') : '';
        price.goDisabled = !!(document.querySelector('[class*="goButton"]') &&
            /disabled/.test(document.querySelector('[class*="goButton"]').className || ''));

        const hideEl = document.getElementById('unavailable-items-false');
        const showEl = document.getElementById('unavailable-items-true');
        const unavailable = hideEl && hideEl.checked ? 'hide' : (showEl && showEl.checked ? 'show' : '');

        let current = 1;
        let total = 1;
        const pagesEl = document.querySelector('[class*="pages"]');
        if (pagesEl) {
            const m = (pagesEl.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
            if (m) {
                current = parseInt(m[1], 10) || 1;
                total = parseInt(m[2], 10) || 1;
            }
        }

        const headingEl = document.querySelector('[class*="resultsHeading"]');
        const heading = headingEl ? headingEl.textContent.replace(/\s+/g, ' ').trim() : '';

        const buyRobuxEl = document.querySelector('a[class*="buyRobux"]');
        const buyRobuxHref = buyRobuxEl ? (buyRobuxEl.getAttribute('href') || '') : '';

        const titleEl = document.querySelector('[class*="catalogHeader"] h1');
        const title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Catalog';

        let count = '';
        const crumbsEl = document.querySelector('[class*="breadcrumbsContainer"]');
        if (crumbsEl) {
            const m = (crumbsEl.textContent || '').match(/[\d,]+\s*-\s*[\d,]+\s*of\s*[\d,]+\s*Results/i);
            if (m) count = m[0];
        }

        return {
            title,
            heading,
            buyRobuxHref,
            items, categories, genres,
            price, unavailable,
            page: { current, total },
            count,
        };
    }
    function refresh(force) {
        if (run.stopped || !run.overlay) return;

        try { if (typeof bgSyncLook === 'function') bgSyncLook(); } catch (e) { }

        if (state.shopView) {
            try {
                if (typeof shopPreviewName === 'function') {
                    const nm = shopPreviewName();
                    document.querySelectorAll('#' + ID + ' .dr-shop-name').forEach((el) => setText(el, nm));
                }
            } catch (e) { }
            return;
        }

        if (typeof markActiveNav === 'function') markActiveNav();
        if (typeof cfNoteIdentity === 'function') { try { cfNoteIdentity(); } catch (e) { } }
        if (typeof cfPaintOnline === 'function' && typeof cfOnline === 'number') cfPaintOnline(cfOnline);

        const onTradeUrl = /trade/i.test(location.pathname || '') ||
            /[?&]TradePartnerID=/i.test(location.search || '');
        if ((state.pageKind === 'trade' || state.pageKind === 'countertrade') &&
            onTradeUrl && typeof isCounterTradePage === 'function') {
            const builder = isCounterTradePage();
            if (builder && state.pageKind === 'trade') {
                state.pageKind = 'countertrade';
                buildOverlay();
                refresh(true);
                return;
            }
            if (!builder && state.pageKind === 'countertrade') {
                state.pageKind = 'trade';
                buildOverlay();
                refresh(true);
                return;
            }
        }

        const ident = scrapeIdentity();
        const identKey = JSON.stringify(ident);
        if (force || identKey !== state.keys.identity) {
            state.keys.identity = identKey;
            state.data.name = ident.name;
            state.data.id = ident.id;
            state.data.headshot = ident.headshot;
            state.data.verified = !!ident.verified;
            renderIdentity();
        }

        const counts = scrapeCounts();
        const countsKey = JSON.stringify(counts);
        if (force || countsKey !== state.keys.counts) {
            state.keys.counts = countsKey;
            state.data.messages = counts.messages;
            state.data.friendsBadge = counts.friendsBadge;
            state.data.tradeBadge = counts.tradeBadge;
            state.data.totalFriends = counts.totalFriends;
            renderCounts();
        }

        if (state.pageKind === 'home') {
            const friends = scrapeFriends();
            const friendsKey = JSON.stringify(friends);
            if (force || friendsKey !== state.keys.friends) {
                state.keys.friends = friendsKey;
                state.data.friends = friends;
                renderFriends();
            }

            const games = scrapeGames();
            const gamesKey = JSON.stringify(games);
            if (force || gamesKey !== state.keys.games) {
                state.keys.games = gamesKey;
                state.data.continueGames = games.continueGames;
                state.data.popularGames = games.popularGames;
                renderGames();
            }
        }

        if (state.pageKind === 'profile') {
            const profile = scrapeProfile();

            const g = profile.groups || {};
            if (g.mode === 'card' && g.hasToggle && !state.groupsForcedGrid) {
                state.groupsForcedGrid = true;
                if (clickSiteGroupView('grid')) {
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 1600);
                }
            }

            const profileKey = JSON.stringify(profile);
            if (force || profileKey !== state.keys.profile) {
                state.keys.profile = profileKey;
                state.data.profile = profile;
                renderProfile();
            }
        }

        if (state.pageKind === 'catalog') {
            const catalog = scrapeCatalog();
            const catalogKey = JSON.stringify(catalog);
            if (force || catalogKey !== state.keys.catalog) {
                state.keys.catalog = catalogKey;
                state.data.catalog = catalog;
                renderCatalog();
            }
        }

        if (state.pageKind === 'games') {
            const gamesPage = scrapeGamesPage();
            const gamesKey = JSON.stringify(gamesPage);
            if (force || gamesKey !== state.keys.gamesPage) {
                state.keys.gamesPage = gamesKey;
                state.data.gamesPage = gamesPage;
                renderGamesPage();
            }
        }

        if (state.pageKind === 'inventory') {
            const inventory = scrapeInventory();
            const invKey = JSON.stringify(inventory);
            if (force || invKey !== state.keys.inventory) {
                state.keys.inventory = invKey;
                state.data.inventory = inventory;
                renderInventory();
            }

            if (inventory.items && inventory.items.length) {
                if (typeof checkTierItems === 'function') checkTierItems(inventory);
            } else if (typeof scheduleInventoryRetry === 'function') {
                scheduleInventoryRetry();
            }
        }

        if (state.pageKind === 'countertrade') {
            try {
                const counter = scrapeCounterTrade();
                const counterKey = JSON.stringify(counter);
                if (force || counterKey !== state.keys.counter) {
                    state.keys.counter = counterKey;
                    state.data.counter = counter;
                    renderCounterTrade();
                }
            } catch (err) {
                dbg('countertrade error: ' + (err && err.message));
            }
        }

        if (state.pageKind === 'avatar') {
            try {
                const av = scrapeAvatarPage();
                const avKey = JSON.stringify(av);
                if (force || avKey !== state.keys.avatar) {
                    state.keys.avatar = avKey;
                    state.data.avatar = av;
                    renderAvatarPage();
                }
            } catch (err) {
                if (typeof scheduleAvatarRetry === 'function') scheduleAvatarRetry();
            }
        }

        if (state.pageKind === 'friends') {
            const fr = scrapeFriendsPage();
            const frKey = JSON.stringify(fr);
            if (force || frKey !== state.keys.friendsPage) {
                state.keys.friendsPage = frKey;
                state.data.friendsPage = fr;
                renderFriendsPage();
            }
        }

        if (state.pageKind === 'group') {
            try {
                const grp = scrapeGroup();
                const grpKey = JSON.stringify(grp);
                if (force || grpKey !== state.keys.group) {
                    state.keys.group = grpKey;
                    state.data.group = grp;
                    renderGroup();
                }
            } catch (err) {
                if (typeof scheduleGroupRetry === 'function') scheduleGroupRetry();
            }
        }

        if (state.pageKind === 'messages') {
            const msgs = scrapeMessages();
            const msgsKey = JSON.stringify(msgs);
            if (force || msgsKey !== state.keys.messagesPage) {
                state.keys.messagesPage = msgsKey;
                state.data.messagesPage = msgs;
                renderMessages();
            }
        }

        if (state.pageKind === 'money' && typeof scrapeMoney === 'function') {
            const money = scrapeMoneyPage();
            const moneyKey = JSON.stringify(money);
            if (force || moneyKey !== state.keys.money) {
                state.keys.money = moneyKey;
                state.data.money = money;
                renderMoneyPage();
            }
        }

        if (state.pageKind === 'report' && typeof scrapeReport === 'function') {
            const rep = scrapeReport();
            const repKey = JSON.stringify(rep);
            if (force || repKey !== state.keys.report) {
                state.keys.report = repKey;
                state.data.report = rep;
                renderReport();
            }
        }

        if (state.pageKind === 'events' && typeof scrapeEvents === 'function') {
            const ev = scrapeEvents();
            const evKey = JSON.stringify(ev);
            if (force || evKey !== state.keys.events) {
                state.keys.events = evKey;
                state.data.events = ev;
                renderEvents();
            }
        }

        if (state.pageKind === 'payment' && typeof scrapePayment === 'function') {
            const pay = scrapePayment();
            const payKey = JSON.stringify(pay);
            if (force || payKey !== state.keys.payment) {
                state.keys.payment = payKey;
                state.data.payment = pay;
                renderPayment();
            }
        }

        if (state.pageKind === 'donations' && typeof scrapeDonations === 'function') {
            const don = scrapeDonations();
            const donKey = JSON.stringify(don);
            if (force || donKey !== state.keys.donations) {
                state.keys.donations = donKey;
                state.data.donations = don;
                renderDonations();
            }
        }

        if (state.pageKind === 'premium' && typeof scrapePremium === 'function') {
            const prem = scrapePremium();
            const premKey = JSON.stringify(prem);
            if (force || premKey !== state.keys.premium) {
                state.keys.premium = premKey;
                state.data.premium = prem;
                renderPremium();
            }
        }

        if (state.pageKind === 'tos' && typeof scrapeTos === 'function') {
            const tos = scrapeTos();
            const tosKey = JSON.stringify(tos);
            if (force || tosKey !== state.keys.tos) {
                state.keys.tos = tosKey;
                state.data.tos = tos;
                renderTos();
            }
        }

        if (state.pageKind === 'promocodes' && typeof scrapePromo === 'function') {
            const promo = scrapePromo();
            const promoKey = JSON.stringify(promo);
            if (force || promoKey !== state.keys.promo) {
                state.keys.promo = promoKey;
                state.data.promo = promo;
                renderPromo();
            }
        }

        if (state.pageKind === 'trade') {

            const trade = scrapeTradePage();
            const tradeKey = JSON.stringify(trade);
            if (force || tradeKey !== state.keys.trade) {
                state.keys.trade = tradeKey;
                state.data.trade = trade;
                renderTradePage();
            }
        }

        if (state.pageKind === 'settings' && typeof scrapeSettings === 'function') {
            const settings = scrapeSettings();
            const settingsKey = JSON.stringify(settings);
            if (force || settingsKey !== state.keys.settings) {
                state.keys.settings = settingsKey;
                state.data.settings = settings;
                renderSettings();
            }
            if (!(settings.blocks || []).length && typeof settingsAutoOpen === 'function') {
                settingsAutoOpen();
            }
        }

        if (state.pageKind === 'gamedetail') {
            const game = scrapeGameDetail();
            const gameKey = JSON.stringify(game);
            if (force || gameKey !== state.keys.game) {
                state.keys.game = gameKey;
                state.data.game = game;
                renderGameDetail();
            }
        }

        if (state.pageKind === 'item') {
            let item = null;
            try {
                item = scrapeItemPage();
            } catch (e) {
                if (typeof dbg === 'function') dbg('item scrape failed: ' + (e && e.message));
                item = null;
            }
            if (!item) item = {};
            if (!item.name || !(item.recommendations || []).length || !item.hasChart) {
                state.itemTries = (state.itemTries || 0) + 1;
                if (state.itemTries <= 10 && !run.stopped) {
                    setTimeout(() => { if (!run.stopped) refresh(true); }, 350);
                }
            } else {
                state.itemTries = 0;
            }
            const itemKey = JSON.stringify(item);
            if (force || itemKey !== state.keys.item) {
                state.keys.item = itemKey;
                state.data.item = item;
                renderItemPage();
            }
        }

        renderMoney();

        if (typeof helperRender === 'function') helperRender();
    }

    function refreshTop() {
        if (run.stopped || !run.overlay) return;

        const ident = scrapeIdentity();
        if (ident.name || ident.id || ident.headshot) {
            state.data.name = ident.name || state.data.name;
            state.data.id = ident.id || state.data.id;
            state.data.headshot = ident.headshot || state.data.headshot;
            state.data.verified = !!ident.verified;
            renderIdentity();
        }

        const counts = scrapeCounts();
        if (counts.messages || counts.friendsBadge || counts.totalFriends) {
            state.data.messages = counts.messages || state.data.messages;
            state.data.friendsBadge = counts.friendsBadge || state.data.friendsBadge;
            state.data.totalFriends = counts.totalFriends || state.data.totalFriends;
            renderCounts();
        }

        renderMoney();

        if (state.pageKind === 'home') {
            const missing = !state.data.friends.length || state.data.friends.some((f) => !f.img);
            if (!missing) return;

            const friends = scrapeFriends();
            if (friends.length) {
                const key = JSON.stringify(friends);
                if (key !== state.keys.friends) {
                    state.keys.friends = key;
                    state.data.friends = friends;
                    renderFriends();
                }
            }
        }
    }

    function renderIdentity() {
        const d = state.data;
        try {
            if (d && d.id && state.pageKind !== 'profile') localStorage.setItem('draco.self.id', String(d.id));
        } catch (e) { }
        const label = d.name ? '@' + d.name : '';
        const initial = (d.name || '?').trim().charAt(0).toUpperCase() || '?';

        const greetingText = document.getElementById('dr-greeting-text');
        if (greetingText) {
            setHidden(greetingText, typeof greetOn === 'function' && !greetOn());
        }
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            setText(greetingText, 'No connection - check your Wi-Fi');
        } else if (!d.name) {
            setText(greetingText, 'Loading...');
        } else {
            setText(greetingText, (run.greeting || 'Hello') + ', ' + label);
        }

        const big = document.getElementById('dr-avatar-lg');
        const bigFb = document.getElementById('dr-avatar-lg-fb');
        if (big && bigFb) {
            if (d.headshot) {
                if (big.getAttribute('src') !== d.headshot) big.setAttribute('src', d.headshot);
                setHidden(big, false);
                setHidden(bigFb, true);
            } else {
                setHidden(big, true);
                setText(bigFb, initial);
                setHidden(bigFb, false);
            }
        }

        const small = document.getElementById('dr-avatar-sm');
        const smallFb = document.getElementById('dr-avatar-sm-fb');
        if (small && smallFb) {
            if (d.headshot) {
                if (small.getAttribute('src') !== d.headshot) small.setAttribute('src', d.headshot);
                setHidden(small, false);
                setHidden(smallFb, true);
            } else {
                setHidden(small, true);
                setText(smallFb, initial);
                setHidden(smallFb, false);
            }
        }

        setText(document.getElementById('dr-user-name'), label);
        const vTick = document.getElementById('dr-user-verified');
        if (vTick) setHidden(vTick, !d.verified);
        const gTick = document.getElementById('dr-greeting-verified');
        if (gTick) setHidden(gTick, !d.verified);
        renderLinks();
    }

    function renderLinks() {
        const id = state.pageKind === 'profile' && state.viewedId
            ? state.viewedId
            : state.data.id;
        const set = (elId, href) => {
            const el = document.getElementById(elId);
            if (el) el.setAttribute('href', href);
        };
        const account = BASE + '/My/Account';

        set('dr-nav-profile', id ? BASE + '/users/' + id + '/profile' : account);
        set('dr-nav-friends', id ? BASE + '/users/' + id + '/friends' : account);
        set('dr-nav-inventory', id ? BASE + '/users/' + id + '/inventory' : account);
    }

    function renderCounts() {
        const d = state.data;

        const msg = document.getElementById('dr-badge-msg');
        if (msg) {
            setText(msg, d.messages);
            setHidden(msg, !d.messages);
        }

        const fr = document.getElementById('dr-badge-friends');
        if (fr) {
            setText(fr, d.friendsBadge);
            setHidden(fr, !d.friendsBadge);
        }

        const tr = document.getElementById('dr-badge-trade');
        if (tr) {
            setText(tr, d.tradeBadge);
            setHidden(tr, !d.tradeBadge);
        }
    }

    function renderMoney() {
        const pairs = [
            ['robux', scrapeMoney('robux', ROBUX_XPATH), 'dr-robux'],
            ['tix', scrapeMoney('tix', TIX_XPATH), 'dr-tix'],
        ];

        pairs.forEach(([key, money, elId]) => {
            state.data[key] = money;

            const anchor = document.getElementById(elId);
            const amountEl = document.getElementById(elId + '-amount');
            if (!anchor || !amountEl) return;

            const showExact = state.showExact[key];
            const shown = String((showExact ? money.exact : money.short) || '').trim();
            const found = !!money.found && /[0-9]/.test(shown);

            const foundFlag = found ? '1' : '0';
            if (anchor.getAttribute('data-found') !== foundFlag) {
                anchor.setAttribute('data-found', foundFlag);
            }

            setText(amountEl, found ? shown : 'N/A');

            const href = withBase(money.href);
            if (anchor.getAttribute('href') !== href) anchor.setAttribute('href', href);

            const label = key === 'robux' ? 'Robux' : 'Tickets';
            const tip = found
                ? (money.exact || money.short) + ' ' + label +
                    '  (click to toggle - shift-click to open page)'
                : label + ' not found on this page';
            if (anchor.getAttribute('title') !== tip) anchor.setAttribute('title', tip);
        });
    }

    function friendCard(f) {
        const initial = ((f.name || '?').charAt(0) || '?').toUpperCase();

        return '' +
            '<a href="' + esc(withBase(f.url)) + '" class="dr-friend-card" title="' + esc(f.statusTitle) + '">' +
                '<div class="dr-friend-head-wrapper">' +
                    (f.img
                        ? '<img src="' + esc(f.img) + '" alt="' + esc(f.name) + '" class="dr-friend-headshot" loading="lazy">'
                        : '<div class="dr-friend-headshot dr-friend-initial">' + esc(initial) + '</div>') +
                    '<div class="dr-status-indicator dr-status-' + esc(f.status) + '"></div>' +
                '</div>' +
                '<p class="dr-friend-name">' +
                    esc(f.name) +
                    (f.verified ? '<img src="' + BASE + '/verified.svg" alt="Verified" class="dr-verified" loading="lazy">' : '') +
                '</p>' +
            '</a>';
    }

    function gameCard(g) {
        return '' +
            '<a href="' + esc(withBase(g.url)) + '" class="dr-game-card" title="' + esc(g.title) + '">' +
                '<img src="' + esc(g.img) + '" alt="' + esc(g.title) + '" loading="lazy">' +
                '<div class="dr-game-info">' +
                    '<p class="dr-game-title">' + esc(g.title) + '</p>' +
                    (g.playing ? '<p class="dr-game-playing"><span class="icon-nav-game"></span>' + esc(g.playing) + '</p>' : '') +
                '</div>' +
            '</a>';
    }

    function reveal(el) {
        if (!el || !el.hidden) return;
        el.hidden = false;
        el.style.opacity = '0';
        el.style.transform = 'translateY(16px)';
        requestAnimationFrame(() => {
            el.style.transition = 'opacity .55s ease, transform .65s cubic-bezier(.2,.7,.2,1)';
            el.style.opacity = '';
            el.style.transform = '';
            setTimeout(() => {
                el.style.transition = '';
                el.style.opacity = '';
                el.style.transform = '';
            }, 700);
        });
    }

    function siteHasNoFriends() {
        if (String(state.data.totalFriends || '') === '0') return true;

        const own = (el) => !!(el && el.closest && el.closest('#' + ID));
        const roots = document.querySelectorAll(
            '[class*="friendsContainer"], [class*="friendsSection"], [class*="friendsCarousel"], ' +
            '[class*="friendsList"], [class*="friendsGrid"], [class*="friendCol"]'
        );
        for (let i = 0; i < roots.length; i++) {
            if (own(roots[i])) continue;
            const text = (roots[i].textContent || '').replace(/\s+/g, ' ').trim();
            if (!text) continue;
            if (/no friends|don'?t have any friends|do not have any friends|you have no friends|0 friends/i.test(text)) {
                return true;
            }
        }
        return false;
    }

    function renderFriends() {
        const section = document.getElementById('dr-sec-friends');
        const list = document.getElementById('dr-friends-list');
        if (!section || !list) return;

        const friends = state.data.friends;
        const total = state.data.totalFriends || (friends.length ? String(friends.length) : '');
        const noFriends = !friends.length && siteHasNoFriends();

        if (!friends.length) {
            setHidden(section, true);

            if (noFriends) {
                state.homeFriendsDone = true;
                state.homeFriendsTries = 0;
            } else {
                const tries = state.homeFriendsTries || 0;
                if (tries < 12 && !state.homeFriendsTimer) {
                    state.homeFriendsTries = tries + 1;
                    state.homeFriendsTimer = setTimeout(() => {
                        state.homeFriendsTimer = null;
                        if (!run.stopped && state.pageKind === 'home') refresh(true);
                    }, 700);
                } else if (tries >= 12) {
                    state.homeFriendsDone = true;
                }
            }
            return;
        }

        setText(
            document.getElementById('dr-friends-total'),
            total ? '(' + total + ' FRIENDS TOTAL)' : 'FRIENDS'
        );

        const html = friends.map(friendCard).join('');
        if (list.getAttribute('data-hash') !== html) {
            list.innerHTML = html;
            list.setAttribute('data-hash', html);
        }

        state.homeFriendsTries = 0;
        state.homeFriendsDone = false;

        const seeAll = document.getElementById('dr-friends-seeall');
        if (seeAll) {
            const uid = state.data.id;
            seeAll.setAttribute('href', BASE + (uid ? '/users/' + uid + '/friends' : '/friends'));
            setHidden(seeAll, false);
        }

        reveal(section);
    }

    function renderGames() {
        const rows = [
            ['dr-sec-continue', 'dr-continue-list', state.data.continueGames],
            ['dr-sec-popular', 'dr-popular-list', state.data.popularGames],
        ];

        rows.forEach(([sectionId, listId, items]) => {
            const section = document.getElementById(sectionId);
            const list = document.getElementById(listId);
            if (!section || !list) return;

            if (!items.length) {
                if (section.getAttribute('data-empty') === '1') return;
                section.setAttribute('data-empty', '1');
                setHidden(section, true);
                return;
            }

            const html = items.map(gameCard).join('');
            if (list.getAttribute('data-hash') !== html) {
                list.innerHTML = html;
                list.setAttribute('data-hash', html);
            }
            section.setAttribute('data-empty', '0');
            reveal(section);
        });
    }

    function limitedOverlay(type) {
        if (type === 'unique') return { src: '/img/CatalogOverlays/LimitedUnique.png?v=2020', alt: 'Limited Unique' };
        if (type === 'limited') return { src: '/img/CatalogOverlays/Limited.png?v=2020', alt: 'Limited' };
        return null;
    }

    function itemCard(item, withLabel) {
        const overlay = limitedOverlay(item.limitedType);

        return '' +
            '<a class="dr-item" href="' + esc(withBase(item.href)) + '" title="' + esc(item.title) + '">' +
                '<div class="dr-item-img">' +
                    '<img src="' + esc(item.img) + '" alt="' + esc(item.title) + '" loading="lazy">' +
                    (overlay
                        ? '<img class="dr-limited-img" src="' + esc(withBase(overlay.src)) + '" alt="' + overlay.alt + '" title="' + overlay.alt + '" loading="lazy">'
                        : '') +
                '</div>' +
                (withLabel && item.title ? '<p class="dr-item-label">' + esc(item.title) + '</p>' : '') +
            '</a>';
    }

    function profileFriendCard(f) {
        const initial = ((f.name || '?').charAt(0) || '?').toUpperCase();

        return '' +
            '<a class="dr-pfriend" href="' + esc(withBase(f.url)) + '" title="' + esc(f.name) + '">' +
                (f.img
                    ? '<img src="' + esc(f.img) + '" alt="' + esc(f.name) + '" loading="lazy">'
                    : '<div class="dr-pfriend-initial">' + esc(initial) + '</div>') +
                '<span class="dr-pfriend-name">' + esc(f.name) +
                    (f.verified
                        ? '<img class="dr-verified-mini dr-pfriend-verified" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">'
                        : '') +
                '</span>' +
            '</a>';
    }

    function setList(listEl, html) {
        if (!listEl) return;
        if (listEl.getAttribute('data-hash') === html) return;
        listEl.innerHTML = html;
        listEl.setAttribute('data-hash', html);
    }

    const PREV_CACHE = {};

    function prevNamesHas(id) {
        const list = PREV_CACHE[String(id || '')];
        return !!(list && list.length);
    }
    function prevNamesFill(id) {
        const wrap = document.getElementById('dr-prevwrap');
        const pop = document.getElementById('dr-prevpop');
        if (!wrap || !pop) return;
        const who = String(id || '');
        if (!who) {
            wrap.hidden = true;
            return;
        }
        if (wrap && !wrap.getAttribute('data-bound')) {
            wrap.setAttribute('data-bound', '1');
            wrap.addEventListener('mouseleave', () => { wrap.classList.remove('dr-prev-closed'); });
        }
        const cached = PREV_CACHE[who];
        if (cached === undefined) {
            PREV_CACHE[who] = null;
            fetch(BASE + '/apisite/users/v1/users/' + encodeURIComponent(who) + '/username-history', {
                cache: 'no-store',
                credentials: 'include',
            })
                .then((r) => (r.ok ? r.json() : null))
                .then((d) => {
                    const list = (d && Array.isArray(d.data) ? d.data : [])
                        .map((x) => String((x && (x.name || x.username)) || '').trim())
                        .filter(Boolean);
                    PREV_CACHE[who] = list;
                    if (String(state.viewedId || state.data.id || '') === who) prevNamesFill(who);
                })
                .catch(() => { PREV_CACHE[who] = []; });
            wrap.hidden = true;
            return;
        }
        const names = cached || [];
        if (!names.length) {
            wrap.hidden = true;
            return;
        }
        wrap.hidden = false;
        const html = names.map((n) => '<span class="dr-prevname">' + esc(n) + '</span>').join('');
        if (pop.getAttribute('data-hash') !== html) {
            pop.innerHTML = html;
            pop.setAttribute('data-hash', html);
        }
    }
    function renderProfile() {
        const p = state.data.profile;
        if (!p) return;

        setText(document.getElementById('dr-pname-text') ||
            document.getElementById('dr-pname'), p.name || 'Loading...');

        try {
            const nameEl = document.getElementById('dr-pname-text') || document.getElementById('dr-pname');
            const feed = window.__dracoBadges;
            if (nameEl && feed && typeof feed.tiers === 'function') {
                const viewed = String(state.viewedId || state.data.id || '');
                const tiers = feed.tiers(viewed);
                const order = ['bronze', 'iron', 'gold', 'diamond', 'ruby', 'emerald', 'sapphire'];
                let pick = '';
                order.forEach((k) => { if (tiers.indexOf(k) !== -1) pick = k; });

                const wantsRainbow = tiers.indexOf('founder') !== -1;
                if (wantsRainbow) {
                    if (!nameEl.classList.contains('dr-name-rainbow')) {
                        nameEl.classList.add('dr-name-feed', 'dr-name-rainbow');
                        nameEl.style.backgroundImage = '';
                        nameEl.style.color = '';
                        nameEl.style.webkitTextFillColor = '';
                    }
                } else if (pick && typeof BADGE_COLORS !== 'undefined' && BADGE_COLORS[pick]) {
                    const look = BADGE_COLORS[pick];
                    const grad = 'linear-gradient(92deg,' + look.a + ',' + look.b + ')';
                    nameEl.classList.remove('dr-name-rainbow');
                    nameEl.classList.add('dr-name-feed');
                    if (nameEl.style.backgroundImage !== grad) {
                        nameEl.style.backgroundImage = grad;
                        nameEl.style.webkitBackgroundClip = 'text';
                        nameEl.style.backgroundClip = 'text';
                        nameEl.style.color = 'transparent';
                        nameEl.style.webkitTextFillColor = 'transparent';
                    }
                } else {
                    nameEl.classList.remove('dr-name-feed', 'dr-name-rainbow');
                    nameEl.style.backgroundImage = '';
                    nameEl.style.color = '';
                    nameEl.style.webkitTextFillColor = '';
                }
            }
        } catch (e) { }
        try { prevNamesFill(state.viewedId || state.data.id); } catch (e) { }
        try {
            const rapId = String(state.viewedId || state.data.id || '');
            if (rapId && typeof rapLoad === 'function') {
                (window.requestIdleCallback || ((fn) => setTimeout(fn, 400)))(() => rapLoad(rapId));
            }
        } catch (e) { }
        setText(document.getElementById('dr-pbio'), p.status || '');
        try {
            const selfId = String((state.data && state.data.id) || '');
            const seenId = String((p && p.id) || state.viewedId || '');
            if (selfId && seenId === selfId) {
                if (p.status) localStorage.setItem('draco.self.status', String(p.status));
                const seen = {};
                const site = (Array.isArray(p.badges) ? p.badges : [])
                    .filter((b) => {
                        if (!b) return false;
                        const tag = String(b.src || '') + ' ' + String(b.cls || '') + ' ' +
                            String(b.alt || '') + ' ' + String(b.title || '');
                        if (!/verified|tbc|builders|obc|staff|admin|premium|icon-bc/i.test(tag)) return false;
                        const key = String(b.src || b.cls || '');
                        if (!key || seen[key]) return false;
                        seen[key] = true;
                        return true;
                    })
                    .slice(0, 6)
                    .map((b) => ({
                        src: String(b.src || ''),
                        cls: String(b.cls || ''),
                        alt: String(b.alt || ''),
                        title: String(b.title || ''),
                    }));
                localStorage.setItem('draco.self.badges', JSON.stringify(site));
            }
        } catch (e) { }

        const socialsEl = document.getElementById('dr-psocials');
        if (socialsEl) {
            const html = (p.socials || []).map((s) =>
                '<a class="dr-psocial" href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer" title="' + esc(s.title) + '">' +
                    '<span class="social-link-icon ' + esc(s.platform) + '"></span>' +
                '</a>'
            ).join('');
            if (socialsEl.getAttribute('data-hash') !== html) {
                socialsEl.innerHTML = html;
                socialsEl.setAttribute('data-hash', html);
            }
            setHidden(socialsEl, !html);
        }

        const avatar = document.getElementById('dr-pavatar');
        const avatarFb = document.getElementById('dr-pavatar-fb');
        if (avatar && avatarFb) {
            if (p.headshot) {
                if (avatar.getAttribute('src') !== p.headshot) avatar.setAttribute('src', p.headshot);
                setHidden(avatar, false);
                setHidden(avatarFb, true);
            } else {
                setHidden(avatar, true);
                setText(avatarFb, (p.name || '?').trim().charAt(0).toUpperCase() || '?');
                setHidden(avatarFb, false);
            }
        }

        const dot = document.getElementById('dr-pstatus-dot');
        if (dot) dot.classList.toggle('dr-online', !!p.online);

        const statsEl = document.getElementById('dr-pstats');
        if (statsEl) {
            const isRap = (label) => /^\s*rap\s*$/i.test(label || '');
            const viewed = state.viewedId || state.data.id;
            const statHref = (label) => {
                const l = String(label || '').trim().toLowerCase();
                if (!viewed) return '';
                if (/^friends?$/.test(l)) return '/users/' + viewed + '/friends';
                if (/^followers?$/.test(l)) return '/users/' + viewed + '/friends#!followers';
                if (/^following$/.test(l)) return '/users/' + viewed + '/friends#!followings';
                return '';
            };
            const html = p.stats.map((s) => {
                const href = statHref(s.label);
                return '<div class="dr-stat">' +
                    '<p class="dr-stat-label">' + esc(s.label) + '</p>' +
                    (href
                        ? '<a class="dr-stat-value dr-stat-link" href="' + esc(withBase(href)) + '" data-tip="Open ' +
                            esc(String(s.label || '').toLowerCase()) + '">' + esc(s.value) + '</a>'
                        : '<p class="dr-stat-value' + (isRap(s.label) ? ' dr-rap-value' : '') + '"' +
                            (isRap(s.label)
                                ? ' data-rap-open="1" data-tip="Click to view Limiteds" role="button" tabindex="0"'
                                : '') + '>' +
                            esc(s.value) +
                          '</p>') +
                '</div>';
            }).join('');
            if (statsEl.getAttribute('data-hash') !== html) {
                statsEl.innerHTML = html;
                statsEl.setAttribute('data-hash', html);
            }
        }

        const actionsEl = document.getElementById('dr-pactions');
        if (actionsEl) {
            const list = p.actions || [];
            const html = list.map((a) => {
                const danger = /unfriend|remove friend/i.test(a.label);
                return '<button type="button" class="dr-action-btn' + (danger ? ' dr-action-danger' : '') + '"' +
                    ' data-paction="' + esc(a.label) + '">' + esc(a.label) + '</button>';
            }).join('');

            if (actionsEl.getAttribute('data-hash') !== html) {
                actionsEl.innerHTML = html;
                actionsEl.setAttribute('data-hash', html);
            }
            setHidden(actionsEl, !html);
        }

        const reportEl = document.getElementById('dr-report-abuse');
        if (reportEl) {
            const viewed = state.viewedId ? String(state.viewedId) : '';
            if (!p.isOwn && viewed) {
                const redirect = encodeURIComponent(BASE + '/users/' + viewed + '/profile');
                reportEl.setAttribute('href', BASE + '/abusereport/UserProfile?id=' + viewed + '&RedirectUrl=' + redirect);
                setHidden(reportEl, false);
            } else {
                setHidden(reportEl, true);
            }
        }

        const badgesEl = document.getElementById('dr-pbadges');
        if (badgesEl) {
            let cfAllowed = null;
            if (typeof cfSyncTiers === 'function') {
                const cfView = String(state.viewedId || state.data.id || '');
                cfAllowed = cfSyncTiers(cfView);
            }
            const ordered = (p.badges || []).slice().sort((a, b) => {
                const rank = (x) => ((x && (x.founder || x.kind === 'tier')) ? 0 : 1);
                return rank(a) - rank(b);
            });
            const html = ordered.map((b) => {
                const bkey = b.founder ? 'founder' : (b.kind === 'tier' ? b.tier : '');
                if (bkey && typeof badgeIsHidden === 'function' && badgeIsHidden(bkey)) return '';
                if (b.kind === 'tier') return '';
                const tip = b.kind === 'img'
                    ? (b.title || b.alt || (/verified/i.test(b.src || '') ? 'Verified' : 'Badge'))
                    : (BADGE_TIPS[b.cls] || b.cls);
                if (b.founder) {
                    return '<span class="dr-badge-wrap dr-founder-wrap" data-tip="Founder of Draco\'s Hexium">' +
                        '<span class="dr-founder-d"><span class="dr-founder-letter">D</span></span>' +
                    '</span>';
                }

                if (b.kind === 'tier') return '';

                return b.kind === 'img'
                    ? '<span class="dr-badge-wrap" data-tip="' + esc(tip) + '">' +
                        '<img class="dr-badge-img" src="' + esc(b.src) + '" alt="' + esc(b.alt) + '">' +
                      '</span>'
                    : '<span class="' + esc(b.cls) + '" data-tip="' + esc(tip) + '"></span>';
            }).join('');

            let feedHtml = '';
            try {
                const feed = window.__dracoBadges;
                if (feed && typeof feed.tiers === 'function') {
                    const viewed = String(state.viewedId || state.data.id || '');
                    const have = {};
                    (p.badges || []).forEach((b) => { if (b && b.kind === 'tier') have[b.tier] = true; });
                    feed.tiers(viewed).forEach((key) => {
                        if (key === 'founder') {
                            if (!ordered.some((b) => b && b.founder)) {
                                feedHtml += '<span class="dr-badge-wrap dr-founder-wrap" data-tip="Founder of Draco\'s Hexium">' +
                                    '<span class="dr-founder-d"><span class="dr-founder-letter">D</span></span>' +
                                '</span>';
                            }
                            return;
                        }
                        if (have[key] || typeof TIERS === 'undefined') return;
                        const tier = TIERS.find((t) => t.key === key);
                        if (!tier) return;
                        feedHtml += '<span class="dr-badge-wrap dr-tier-wrap" data-tip="' +
                            esc(tier.label + ' tier - ' + tier.amount + ' R$') + '">' +
                            '<span class="dr-tier dr-tier-' + esc(tier.key) + '">' +
                                '<span class="dr-tier-letter">D</span>' +
                            '</span>' +
                        '</span>';
                    });
                }
            } catch (e) { feedHtml = ''; }

            const fullHtml = feedHtml + html;
            if (badgesEl.getAttribute('data-hash') !== fullHtml) {
                badgesEl.innerHTML = fullHtml;
                badgesEl.setAttribute('data-hash', fullHtml);
            }
        }

        const dotsMenu = document.getElementById('dr-profile-dots-menu');
        if (dotsMenu) {
            const viewed = state.viewedId || state.data.id;
            const invHref = viewed ? '/users/' + viewed + '/inventory' : '/My/Account';

            const siteBtnLabels = Array.from(document.querySelectorAll(
                'button[class*="profile-btn"], a[class*="profile-btn"], button[class*="profileBtn"]'
            )).map((b) => (b.textContent || '').trim());
            const followLabel = siteBtnLabels.some((l) => /unfollow|following/i.test(l)) ? 'Unfollow' : 'Follow';

            const entries = (p.dropdown && p.dropdown.length)
                ? p.dropdown
                : (p.isOwn
                    ? [
                        { label: 'Update Status', href: '#' },
                        { label: 'Inventory', href: invHref },
                        { label: 'Collectibles', href: invHref },
                    ]
                    : [
                        { label: followLabel, href: '#' },
                        { label: 'Inventory', href: invHref },
                        { label: 'Collectibles', href: invHref },
                        { label: 'Trade', href: viewed ? '/Trade/TradeWindow.aspx?TradePartnerID=' + viewed : '/My/Account' },
                    ]);

            const finalEntries = p.isOwn
                ? entries.filter((e) => !/^(follow|unfollow|block|unblock|report)$/i.test(String(e.label || '').trim()))
                : entries.slice();
            if (!p.isOwn) {
                const hasLabel = (re) => finalEntries.some((x) => re.test(String(x.label || '')));
                if (!hasLabel(/^block$/i) && !hasLabel(/^unblock$/i)) {
                    finalEntries.push({ label: 'Block', href: '#' });
                }

            }

            const html = finalEntries.map((e) => {
                const isAction = !e.href || e.href === '#';
                return '<a class="dr-dots-entry" href="' + (isAction ? '#' : esc(withBase(e.href))) + '"' +
                    ' data-pd-entry="' + esc(e.label) + '"' + (isAction ? ' data-pd-action="1"' : '') + '>' +
                    esc(e.label) + '</a>';
            }).join('');

            if (dotsMenu.getAttribute('data-hash') !== html) {
                dotsMenu.innerHTML = html;
                dotsMenu.setAttribute('data-hash', html);
            }
            dotsMenu.setAttribute('data-own', p.isOwn ? '1' : '0');
        }

        const aboutCard = document.getElementById('dr-section-about');
        const creationsTab = document.getElementById('dr-tab-creations');
        const profKey = String(p.id || state.viewedId || '');
        if (state.creationsFor !== profKey) { state.creationsFor = profKey; state.creationsSeen = false; }
        const liveHas = !!(p.hasCreations || (p.creations && p.creations.length));
        if (liveHas) state.creationsSeen = true;
        const hasCreations = liveHas || !!state.creationsSeen;

        if (creationsTab) setHidden(creationsTab, !hasCreations);

        const aboutText = document.getElementById('dr-about-text');
        const creationsList = document.getElementById('dr-creations-list');
        const creationsNote = document.getElementById('dr-creations-note');

        if (aboutText) setText(aboutText, p.about || '');

        const aboutSpinner = document.getElementById('dr-about-spinner');
        const loadingAbout = !p.about && !hasCreations && Date.now() - (run.bootedAt || Date.now()) < 9000;
        if (aboutSpinner) aboutSpinner.hidden = !loadingAbout;

        if (creationsList) {
            const html = (p.creations || []).length
                ? (p.creations || []).map((g) => '' +
                    '<a class="dr-creation" href="' + esc(withBase(g.href)) + '" title="' + esc(g.name) + '">' +
                        '<img src="' + esc(g.img) + '" alt="' + esc(g.name) + '" loading="lazy">' +
                        '<div class="dr-creation-body">' +
                            '<p class="dr-creation-name">' + esc(g.name) + '</p>' +
                            '<p class="dr-creation-playing">' +
                                (g.liked ? '<span class="dr-creation-like icon-thumbs-up"></span>' : '') +
                                esc(g.playing || '') +
                            '</p>' +
                        '</div>' +
                    '</a>'
                ).join('')
                : (creationsList.getAttribute('data-hash') || '');
            if (creationsList.getAttribute('data-hash') !== html) {
                creationsList.innerHTML = html;
                creationsList.setAttribute('data-hash', html);
            }
        }

        const showingCreations = state.ptab === 'creations' && hasCreations;
        if (aboutText) setHidden(aboutText, showingCreations || (state.ptab === 'creations' && hasCreations));
        if (creationsList) setHidden(creationsList, !showingCreations || !(p.creations || []).length);
        if (creationsNote) setHidden(creationsNote, !showingCreations || !!(p.creations || []).length);
        const prevWrap = document.getElementById('dr-prevwrap');
        if (prevWrap) {
            const closed = state.ptab === 'creations';
            prevWrap.classList.toggle('dr-prev-closed', closed);
            if (closed) prevWrap.hidden = true;
            else if (prevNamesHas(state.viewedId || state.data.id)) prevWrap.hidden = false;
        }
        document.querySelectorAll('#' + ID + ' [data-ptab]').forEach((t) => {
            t.classList.toggle('dr-tab-on', t.getAttribute('data-ptab') === state.ptab);
        });

        reveal(aboutCard);

        const wearingCard = document.getElementById('dr-section-wearing');
        const renderImg = document.getElementById('dr-render');
        if (renderImg) {
            if (p.render) {
                if (renderImg.getAttribute('src') !== p.render) renderImg.setAttribute('src', p.render);
                setHidden(renderImg, false);
            } else {
                setHidden(renderImg, true);
            }
        }
        const pagerEl = document.getElementById('dr-wearing-pager');
        setList(document.getElementById('dr-wearing-list'), p.wearing.map((i) => itemCard(i, false)).join(''));
        if (pagerEl) {
            const pages = p.pages || { count: 1, index: 0 };
            const dots = [];
            for (let i = 0; i < pages.count; i += 1) {
                dots.push('<span class="dr-pdot' + (i === pages.index ? ' dr-pdot-on' : '') + '"' +
                    ' data-wpage="' + i + '" role="button" tabindex="0"' +
                    ' aria-label="Wearing page ' + (i + 1) + '"></span>');
            }
            const html = pages.count > 1 ? dots.join('') : '';
            if (pagerEl.getAttribute('data-hash') !== html) {
                pagerEl.innerHTML = html;
                pagerEl.setAttribute('data-hash', html);
            }
        }

        if (p.wearing.length || p.render) reveal(wearingCard);
        else setHidden(wearingCard, true);

        setList(document.getElementById('dr-pfriends-list'), p.friends.map(profileFriendCard).join(''));
        const friendsTotal = p.totalFriends || (p.friends.length ? String(p.friends.length) : '');
        setText(
            document.getElementById('dr-pfriends-count'),
            friendsTotal ? '(' + friendsTotal + ')' : ''
        );
        const friendsCard = document.getElementById('dr-section-pfriends');
        if (p.friends.length || friendsTotal) reveal(friendsCard); else setHidden(friendsCard, true);

        const pFriendsSeeAll = document.getElementById('dr-pfriends-seeall');
        if (pFriendsSeeAll) {
            const viewedNow = state.viewedId || state.data.id;
            pFriendsSeeAll.setAttribute('href', BASE + (viewedNow ? '/users/' + viewedNow + '/friends' : '/friends'));
            setHidden(pFriendsSeeAll, !p.friends.length);
        }

        if (!p.friends.length && typeof apiFriends === 'function') {
            const who = String(state.viewedId || state.data.id || '');
            apiFriends(who).then((list) => {
                if (!list.length || run.stopped || !document.getElementById('dr-pfriends-list')) return;
                setList(document.getElementById('dr-pfriends-list'), list.slice(0, 12).map((f) => profileFriendCard({
                    name: String(f.name || ''),
                    url: '/users/' + String(f.id || '') + '/profile',
                    img: 'https://www.roblox.com/headshot-thumbnail/image?userId=' + String(f.id || '') + '&width=150&height=150&format=png',
                    verified: !!f.hasVerifiedBadge,
                })).join(''));
                setText(document.getElementById('dr-pfriends-count'), '(' + list.length + ')');
                const seeAll = document.getElementById('dr-pfriends-seeall');
                if (seeAll) setHidden(seeAll, false);
                reveal(friendsCard);
            }).catch(() => { });
        }

        const collections = Array.isArray(p.collections) ? p.collections : [];
        setList(document.getElementById('dr-collections-list'), collections.map((i) => itemCard(i, true)).join(''));
        const collectionsCard = document.getElementById('dr-section-collections');
        if (collections.length) reveal(collectionsCard); else setHidden(collectionsCard, true);

        const collectionsInv = document.getElementById('dr-collections-inventory');
        if (collectionsInv && collections.length) {
            const viewed = state.viewedId || state.data.id;
            collectionsInv.setAttribute('href', BASE + (viewed ? '/users/' + viewed + '/inventory' : '/inventory'));
        }

        const groupsEl = document.getElementById('dr-groups-list');
        const groupsData = (p.groups && !Array.isArray(p.groups))
            ? p.groups
            : { mode: 'card', items: p.groups || [], hasToggle: false };
        const groupItems = groupsData.items || [];
        const showGrid = groupsData.mode === 'grid';
        const waitingForGrid = groupsData.hasToggle && !showGrid;

        if (groupsEl) {
            let html = '';

            if (showGrid) {
                const PER = 5;
                const total = groupItems.length;
                const pages = Math.max(1, Math.ceil(total / PER));
                let page = Math.min(state.groupsPage || 0, pages - 1);
                if (page < 0) page = 0;
                state.groupsPage = page;
                const slice = groupItems.slice(page * PER, page * PER + PER);

                html = '<div class="dr-groups-grid">' + slice.map((g) => '' +
                    '<a class="dr-group-grid-item" href="' + esc(withBase(g.href)) + '" title="' + esc(g.name) + '">' +
                        '<img class="dr-group-grid-img" src="' + esc(g.img) + '" alt="' + esc(g.name) + '" loading="lazy">' +
                        '<p class="dr-group-grid-name">' + esc(g.name) +
                            (g.verified ? '<img class="dr-group-verified" src="' + esc(withBase('/verified.svg')) + '" alt="Verified">' : '') +
                        '</p>' +
                        (g.memberText ? '<p class="dr-group-grid-meta">' + esc(g.memberText) + '</p>' : '') +
                        (g.roleText ? '<p class="dr-group-grid-meta">' + esc(g.roleText) + '</p>' : '') +
                    '</a>'
                ).join('') + '</div>';

                if (pages > 1) {
                    html += '<div class="dr-groups-pager">' +
                        '<button type="button" class="dr-it-pgbtn" id="dr-groups-prev" aria-label="Previous groups"' +
                            (page <= 0 ? ' disabled' : '') + '>&lsaquo;</button>' +
                        '<span class="dr-it-pginfo">' + (page + 1) + ' / ' + pages + '</span>' +
                        '<button type="button" class="dr-it-pgbtn" id="dr-groups-next" aria-label="Next groups"' +
                            (page >= pages - 1 ? ' disabled' : '') + '>&rsaquo;</button>' +
                    '</div>';
                }
            } else if (!waitingForGrid) {
                html = '<div class="dr-groups-big">' + groupItems.map((g) => '' +
                    '<div class="dr-group">' +
                        (g.img ? '<a class="dr-group-cover" href="' + esc(withBase(g.href)) + '"><img class="dr-group-img" src="' + esc(g.img) + '" alt="' + esc(g.name) + '" loading="lazy"></a>' : '') +
                        '<div class="dr-group-body">' +
                            '<p class="dr-group-name">' +
                                (g.href ? '<a href="' + esc(withBase(g.href)) + '">' + esc(g.name) + '</a>' : esc(g.name)) +
                            '</p>' +
                            (g.description ? '<p class="dr-group-desc">' + esc(g.description) + '</p>' : '') +
                            '<div class="dr-group-meta">' +
                                (g.members ? '<div><p class="dr-group-label">Members</p><p class="dr-group-value">' + esc(g.members) + '</p></div>' : '') +
                                (g.rank ? '<div><p class="dr-group-label">Rank</p><p class="dr-group-value">' + esc(g.rank) + '</p></div>' : '') +
                            '</div>' +
                        '</div>' +
                    '</div>'
                ).join('') + '</div>';
            }

            if (groupsEl.getAttribute('data-hash') !== html) {
                groupsEl.innerHTML = html;
                groupsEl.setAttribute('data-hash', html);
            }
        }
        const groupsCard = document.getElementById('dr-section-groups');
        if (!waitingForGrid && groupItems.length) reveal(groupsCard);
        else setHidden(groupsCard, true);

        const siteBadgesEl = document.getElementById('dr-sitebadges-list');
        if (siteBadgesEl) {
            const list = p.siteBadges || [];
            setText(
                document.getElementById('dr-sitebadges-title'),
                'HEXIUM BADGES' + (list.length ? ' (' + list.length + ')' : '')
            );
            const html = list.map((b) => '' +
                '<a class="dr-sitebadge" href="' + BASE + '/Badges.aspx" title="' + esc(b.label) + '">' +
                    '<div class="dr-sitebadge-icon"><span class="' + esc(b.cls) + '"></span></div>' +
                    '<p class="dr-sitebadge-label">' + esc(b.label) + '</p>' +
                '</a>'
            ).join('');
            if (siteBadgesEl.getAttribute('data-hash') !== html) {
                siteBadgesEl.innerHTML = html;
                siteBadgesEl.setAttribute('data-hash', html);
            }
        }
        const siteBadgesCard = document.getElementById('dr-section-sitebadges');
        if ((p.siteBadges || []).length) reveal(siteBadgesCard);
        else setHidden(siteBadgesCard, true);

        const statsRowEl = document.getElementById('dr-stats-row');
        if (statsRowEl) {
            const html = (p.statsExtra || []).map((s) => '' +
                '<div class="dr-stat-cell">' +
                    '<p class="dr-stat-label">' + esc(s.label) + '</p>' +
                    '<p class="dr-stat-value">' + esc(s.value) + '</p>' +
                '</div>'
            ).join('');
            if (statsRowEl.getAttribute('data-hash') !== html) {
                statsRowEl.innerHTML = html;
                statsRowEl.setAttribute('data-hash', html);
            }
        }
        const statsCard = document.getElementById('dr-section-statistics');
        reveal(statsCard);

        if (aboutCard) aboutCard.classList.toggle('dr-about-creations', showingCreations);
        if (showingCreations) {
            setHidden(friendsCard, true);
            setHidden(collectionsCard, true);
            setHidden(statsCard, true);
        }
    }

    function openStatusEditor() {
        const editor = document.getElementById('dr-status-editor');
        const input = document.getElementById('dr-status-input');
        if (!editor || !input) return;

        input.value = (state.data.profile.status || '').replace(/^"+|"+$/g, '');
        const note = document.getElementById('dr-status-note');
        if (note) note.hidden = true;
        editor.hidden = false;
        try { input.focus(); input.select(); } catch (e) { }
    }

    function closeStatusEditor() {
        const editor = document.getElementById('dr-status-editor');
        if (editor) editor.hidden = true;
    }

    function siteStatusInput() {
        return document.querySelector('input[class*="updateStatusInput"]');
    }

    function siteStatusButton() {
        return document.querySelector('[class*="updateStatusButton"]');
    }

    async function ensureSiteStatusEditor() {
        let el = siteStatusInput();
        if (el) return el;

        if (!document.querySelector('[class*="dropdownEntry"]')) {
            const siteDots = document.querySelector('[class*="dropdownDots"], [class*="dropdownButton"]');
            if (siteDots) {
                try { siteDots.click(); } catch (e) { }
                await sleep(250);
            }
        }

        const entries = document.querySelectorAll('[class*="dropdownEntry"]');
        for (let i = 0; i < entries.length; i++) {
            if ((entries[i].textContent || '').trim() !== 'Update Status') continue;
            try {
                entries[i].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
            } catch (e) {
                const link = entries[i].closest('a');
                if (link) { try { link.click(); } catch (err) { } }
            }
            break;
        }
        if (await waitFor(() => !!siteStatusInput(), 2000, 100)) return siteStatusInput();

        const statusEl = document.querySelector('[class*="userStatus"]');
        if (statusEl) {
            try { statusEl.click(); } catch (e) { }
            if (await waitFor(() => !!siteStatusInput(), 1500, 100)) return siteStatusInput();
        }

        return null;
    }

    function setNativeValue(el, value) {
        if (!el) return;
        const tag = el.tagName ? el.tagName.toLowerCase() : '';
        const proto = tag === 'textarea' ? window.HTMLTextAreaElement.prototype
            : (tag === 'select' ? window.HTMLSelectElement.prototype : window.HTMLInputElement.prototype);
        const desc = Object.getOwnPropertyDescriptor(proto, 'value');
        try {
            if (desc && desc.set) desc.set.call(el, value);
            else el.value = value;
        } catch (e) {
            try { el.value = value; } catch (e2) { }
        }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }

    async function saveStatus() {
        const box = document.getElementById('dr-status-input');
        if (!box) return;

        const value = box.value.slice(0, 255);
        box.disabled = true;

        const statusApplied = async () => waitFor(() => {
            const s = document.querySelector('[class*="userStatus"]');
            return !!s && (s.textContent || '').indexOf(value) !== -1;
        }, 2000, 150);

        const pushToSite = async (target) => {
            if (!target) return;
            setNativeValue(target, value);
            await sleep(90);

            const btn = siteStatusButton();
            if (btn) { try { btn.click(); } catch (e) { } }

            target.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true,
            }));
        };

        let siteInput = await ensureSiteStatusEditor();
        let applied = false;

        if (siteInput) {
            await pushToSite(siteInput);
            applied = await statusApplied();

            if (!applied) {
                await waitFor(() => !!siteStatusInput(), 1200, 100);
                await pushToSite(siteStatusInput());
                applied = await statusApplied();
            }
        }

        box.disabled = false;
        const note = document.getElementById('dr-status-note');

        if (!applied) {
            if (note) note.hidden = false;
            return;
        }

        if (note) note.hidden = true;

        state.data.profile.status = value;
        setText(document.getElementById('dr-pbio'), value);
        closeStatusEditor();

        await sleep(250);
        if (!run.stopped) refresh(true);
    }

    function switchProfileTab(tab) {
        state.ptab = tab === 'creations' ? 'creations' : 'about';
        renderProfile();

        if (state.ptab === 'creations') {
            clickSiteTab('Creations');
            setTimeout(() => { if (!run.stopped) refresh(true); }, 500);
            setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
        } else {
            clickSiteTab('About');
            setTimeout(() => { if (!run.stopped) refresh(true); }, 400);
        }
    }

    function formatRap(n) {
        return 'R$ ' + Number(n || 0).toLocaleString('en-US');
    }

    function rapItemCard(item) {
        const overlay = limitedOverlay(item.limitedType);
        return '' +
            '<a class="dr-rap-item" href="' + esc(withBase(item.href)) + '" title="' + esc(item.name) + '">' +
                '<div class="dr-rap-imgwrap">' +
                    '<img class="dr-rap-img" src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
                    (item.serial ? '<span class="dr-serial">#' + esc(item.serial) + '</span>' : '') +
                    (overlay ? '<img class="dr-limited-img" src="' + esc(withBase(overlay.src)) + '" alt="' + overlay.alt + '">' : '') +
                '</div>' +
                '<p class="dr-rap-name">' + esc(item.name) + '</p>' +
                '<div class="dr-rap-row"><span class="icon-robux-16x16"></span>' + esc(String(item.rap)) + '</div>' +
            '</a>';
    }

    function renderRapModal() {
        const items = state.rap.items || [];
        const total = items.reduce((sum, i) => sum + (i.rap || 0), 0);
        const avg = items.length ? Math.round(total / items.length) : 0;

        setText(document.getElementById('dr-rap-title'), (state.data.profile.name || 'Player') + "'s Limiteds");
        setText(document.getElementById('dr-rap-total'), 'RAP: ' + formatRap(total));

        const statsEl = document.getElementById('dr-rap-stats');
        if (statsEl) {
            const rows = [
                ['Total RAP', formatRap(total)],
                ['Limited Items', String(items.length)],
                ['Average RAP', formatRap(avg)],
            ];
            statsEl.innerHTML = rows.map(([label, value]) => '' +
                '<div class="dr-modal-stat">' +
                    '<p class="dr-modal-stat-label">' + esc(label) + '</p>' +
                    '<p class="dr-modal-stat-value">' + esc(value) + '</p>' +
                '</div>'
            ).join('');
        }

        const grid = document.getElementById('dr-rap-grid');
        if (!grid) return;

        const q = (state.rap.query || '').trim().toLowerCase();
        let list = items.filter((i) => !q || (i.name || '').toLowerCase().indexOf(q) !== -1);

        const sort = state.rap.sort;
        list = list.slice().sort((a, b) => {
            if (sort === 'rap-asc') return (a.rap || 0) - (b.rap || 0);
            if (sort === 'name-asc') return String(a.name).localeCompare(String(b.name));
            if (sort === 'serial-asc') {
                const sa = a.serial ? parseInt(a.serial, 10) : Infinity;
                const sb = b.serial ? parseInt(b.serial, 10) : Infinity;
                return sa - sb;
            }
            return (b.rap || 0) - (a.rap || 0);
        });

        grid.innerHTML = list.length
            ? list.map(rapItemCard).join('')
            : '<p class="dr-empty-note">No limited items found.</p>';
    }

    const RAP_CACHE = {};

    function rapLoad(id) {
        const who = String(id || '');
        if (!who) return Promise.resolve([]);
        if (RAP_CACHE[who]) return RAP_CACHE[who];

        const grab = (cursor) => fetch(BASE + '/apisite/inventory/v1/users/' + encodeURIComponent(who) +
            '/assets/collectibles' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''), {
            cache: 'no-store',
            credentials: 'include',
        })
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => {
                if (!d || !Array.isArray(d.data)) return { items: [], next: '' };
                const items = d.data.map((a) => ({
                    assetId: String(a.assetId || ''),
                    href: '/catalog/' + String(a.assetId || '') + '/',
                    name: String(a.name || 'Item'),
                    img: '',
                    rap: Number(a.recentAveragePrice) || 0,
                }));
                return { items: items, next: d.nextPageCursor || '' };
            })
            .catch(() => ({ items: [], next: '' }));

        const run = (acc, cursor, depth) => grab(cursor).then((page) => {
            const all = acc.concat(page.items);
            if (page.next && depth < 3) return run(all, page.next, depth + 1);
            return all;
        });

        const withThumbs = (items) => {
            const ids = items.map((it) => it.assetId).filter(Boolean);
            if (!ids.length) return Promise.resolve(items);
            const chunks = [];
            for (let i = 0; i < ids.length; i += 50) chunks.push(ids.slice(i, i + 50));
            return Promise.all(chunks.map((chunk) => fetch(BASE + '/apisite/thumbnails/v1/assets?assetIds=' +
                chunk.join(','), { cache: 'no-store', credentials: 'include' })
                .then((r) => (r.ok ? r.json() : null))
                .catch(() => null)))
                .then((res) => {
                    const map = {};
                    res.forEach((d) => {
                        const list = (d && Array.isArray(d.data)) ? d.data : [];
                        list.forEach((t) => {
                            if (t && t.targetId && t.imageUrl) map[String(t.targetId)] = String(t.imageUrl);
                        });
                    });
                    items.forEach((it) => { if (map[it.assetId]) it.img = map[it.assetId]; });
                    return items;
                });
        };

        RAP_CACHE[who] = run([], '', 0).then(withThumbs);
        return RAP_CACHE[who];
    }

    async function openRapModal() {
        const modal = document.getElementById('dr-rap-modal');
        if (!modal) return;

        state.rap.items = [];
        state.rap.query = '';
        state.rap.open = true;
        const searchEl = document.getElementById('dr-rap-search');
        if (searchEl) searchEl.value = '';

        modal.hidden = false;
        renderRapModal();

        const items = await rapLoad(String(state.viewedId || state.data.id || ''));
        if (!state.rap.open) return;
        state.rap.items = items;
        renderRapModal();
    }

    function closeRapModal() {
        const modal = document.getElementById('dr-rap-modal');
        if (modal) modal.hidden = true;
        state.rap.open = false;
    }

    function parsePrice(item) {
        if (item.free) return 0;
        const text = (item.price || '').toLowerCase();
        const m = text.match(/([\d.]+)\s*([km])?/);
        if (!m) return Number.POSITIVE_INFINITY;
        let n = parseFloat(m[1]);
        if (!isFinite(n)) return Number.POSITIVE_INFINITY;
        if (m[2] === 'k') n *= 1000;
        if (m[2] === 'm') n *= 1000000;
        return n;
    }

    function catalogCard(item) {
        const overlay = limitedOverlay(item.limitedType);
        const price = item.free
            ? '<span class="dr-cat-free">Free</span>'
            : '<span class="icon-robux-16x16"></span>' + esc(item.price || '-');

        return '' +
            '<a class="dr-cat-card" href="' + esc(withBase(item.href)) + '" title="' + esc(item.name) + '">' +
                '<div class="dr-cat-img">' +
                    '<img class="dr-cat-thumb" src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
                    (item.isNew ? '<span class="dr-cat-new">New</span>' : '') +
                    (item.equipped ? '<span class="dr-cat-equipped">Equipped</span>' : '') +
                    (overlay ? '<img class="dr-limited-img" src="' + esc(withBase(overlay.src)) + '" alt="' + overlay.alt + '">' : '') +
                '</div>' +
                '<div class="dr-cat-info">' +
                    '<p class="dr-cat-name">' + esc(item.name) + '</p>' +
                    '<p class="dr-cat-price">' + price + '</p>' +
                    (typeof valChip === 'function' && (typeof valBadgesOn !== 'function' || valBadgesOn())
                        ? valChip(catalogId(item.href), 'dr-cat-val') : '') +
                    (item.wasPrice ? '<p class="dr-cat-was">Was ' + esc(item.wasPrice) + ' Robux</p>' : '') +
                    (item.sales ? '<p class="dr-cat-sales">Sales ' + esc(item.sales) + '</p>' : '') +
                    (item.remaining ? '<p class="dr-cat-remaining">' + esc(item.remaining) + '</p>' : '') +
                '</div>' +
            '</a>';
    }

    function renderCatalog() {
        const c = state.data.catalog;
        if (!c) return;

        setText(document.getElementById('dr-cat-title'), c.title || 'Catalog');
        setText(document.getElementById('dr-cat-heading'), c.heading || '');

        const buyEl = document.getElementById('dr-cat-buyrobux');
        if (buyEl) {
            if (c.buyRobuxHref) buyEl.setAttribute('href', withBase(c.buyRobuxHref));
            setHidden(buyEl, !c.buyRobuxHref);
        }

        const catEl = document.getElementById('dr-cat-categories');
        if (catEl) {
            const html = (c.categories || []).map((cat) => {
                const subs = (cat.subs || []);
                const showSubs = subs.length && (cat.open || subs.some((s) => s.active));
                const subsHtml = showSubs
                    ? '<div class="dr-cat-subs">' + subs.map((s) => '' +
                        '<a class="dr-cat-cat dr-cat-sub' + (s.active ? ' dr-cat-cat-on' : '') + '"' +
                            ' href="' + esc(withBase(s.href)) + '" data-cat="' + esc(s.label) + '">' +
                            esc(s.label) +
                        '</a>'
                    ).join('') + '</div>'
                    : '';

                return '' +
                    '<div class="dr-cat-group">' +
                        '<a class="dr-cat-cat' + (cat.active ? ' dr-cat-cat-on' : '') + (showSubs ? ' dr-cat-cat-open' : '') + '"' +
                            ' href="' + esc(withBase(cat.href)) + '" data-cat="' + esc(cat.label) + '">' +
                            esc(cat.label) +
                            (subs.length ? '<span class="dr-cat-caret">' + (showSubs ? '\u2212' : '+') + '</span>' : '') +
                        '</a>' +
                        subsHtml +
                    '</div>';
            }).join('');
            setList(catEl, html);
        }

        const genreEl = document.getElementById('dr-cat-genres');
        if (genreEl) {
            const html = (c.genres || []).map((g) => '' +
                '<label class="dr-cat-check">' +
                    '<input type="checkbox" data-genre="' + esc(g.id) + '"' + (g.checked ? ' checked' : '') + '>' +
                    '<span>' + esc(g.label) + '</span>' +
                '</label>'
            ).join('');
            setList(genreEl, html);
        }

        const priceEl = document.getElementById('dr-cat-price');
        if (priceEl) {
            const p = c.price || {};
            const html = '' +
                '<label class="dr-cat-check">' +
                    '<input type="radio" name="dr-cat-price" data-price-opt="0"' + (p.any ? ' checked' : '') + '>' +
                    '<span>Any Price</span>' +
                '</label>' +
                '<label class="dr-cat-check">' +
                    '<input type="radio" name="dr-cat-price" data-price-opt="2"' + (p.free ? ' checked' : '') + '>' +
                    '<span>Free</span>' +
                '</label>' +
                '<div class="dr-cat-pricebox">' +
                    '<input type="number" class="dr-cat-num" id="dr-cat-min" placeholder="Min" value="' + esc(p.min || '') + '">' +
                    '<input type="number" class="dr-cat-num" id="dr-cat-max" placeholder="Max" value="' + esc(p.max || '') + '">' +
                    '<button type="button" class="dr-cat-go" id="dr-cat-go">Go</button>' +
                '</div>';
            setList(priceEl, html);
        }

        const unavailEl = document.getElementById('dr-cat-unavailable');
        if (unavailEl) {
            const html = '' +
                '<label class="dr-cat-check">' +
                    '<input type="radio" name="dr-cat-unavail" data-unavail="false"' + (c.unavailable === 'hide' ? ' checked' : '') + '>' +
                    '<span>Hide</span>' +
                '</label>' +
                '<label class="dr-cat-check">' +
                    '<input type="radio" name="dr-cat-unavail" data-unavail="true"' + (c.unavailable === 'show' ? ' checked' : '') + '>' +
                    '<span>Show</span>' +
                '</label>';
            setList(unavailEl, html);
        }

        let list = (c.items || []).slice();

        const sort = state.catalogSort || 'relevance';
        if (sort === 'price-asc') list = list.slice().sort((a, b) => parsePrice(a) - parsePrice(b));
        else if (sort === 'price-desc') list = list.slice().sort((a, b) => parsePrice(b) - parsePrice(a));
        else if (sort === 'name-asc') list = list.slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));

        const grid = document.getElementById('dr-cat-grid');
        if (grid) grid.innerHTML = list.map(catalogCard).join('');

        setText(document.getElementById('dr-cat-count'), c.count || '');

        const page = c.page || { current: 1, total: 1 };
        setText(document.getElementById('dr-cat-pagemid'), page.current + ' / ' + page.total);

        const prev = document.getElementById('dr-cat-prev');
        const next = document.getElementById('dr-cat-next');
        if (prev) prev.disabled = page.current <= 1;
        if (next) next.disabled = page.current >= page.total;
    }

    function clickSiteCategory(label) {
        const links = document.querySelectorAll('a[class*="categoryLink"], a[class*="subCategoryLink"]');
        for (let i = 0; i < links.length; i++) {
            const text = (links[i].textContent || '').replace(/[\u2212+\-\s]+$/, '').trim();
            if (text !== label) continue;
            try { links[i].click(); } catch (e) { }
            return true;
        }
        return false;
    }

    function catalogGoPage(dir) {
        const btns = document.querySelectorAll('[class*="paginationBtn"]');
        if (!btns.length) return;
        const btn = dir === 'prev' ? btns[0] : btns[btns.length - 1];
        if (!btn || /disabled/.test(btn.className || '')) return;
        try { btn.click(); } catch (e) { }
        setTimeout(() => { if (!run.stopped) refresh(true); }, 550);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 1400);
    }

    function siteCatalogSearch(term) {
        const header = document.querySelector('[class*="catalogHeader"]');
        const input = (header && header.querySelector('input[placeholder="Search"], input[class*="inputStyle"]')) ||
            document.querySelector('[class*="searchWrapper"] input') ||
            document.querySelector('input[placeholder="Search"]');
        if (!input) return;

        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        try {
            setter.call(input, term);
            input.dispatchEvent(new Event('input', { bubbles: true }));
        } catch (e) { input.value = term; }

        try {
            input.focus();
            input.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true,
            }));
        } catch (e) { }

        const btn = (header && header.querySelector('[class*="searchButton"]')) ||
            document.querySelector('[class*="searchButton"]');
        if (btn) { try { btn.click(); } catch (e) { } }
    }

    function runCatalogSearch(term) {
        const value = String(term || '').trim();
        if (!value) return;

        siteCatalogSearch(value);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 700);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 1700);
    }

    function gameCardEntry(card) {
        const link = card.matches && card.matches('a[href*="/games/"]')
            ? card
            : card.querySelector('a[href*="/games/"]');
        const img = card.querySelector('img');
        if (!link || !img) return null;

        const href = link.getAttribute('href') || '';
        if (!href) return null;

        const nameEl = card.querySelector('.game-card-name, [class*="label-"]:not([class*="labelPlaying"])');
        const playingEl = card.querySelector('.game-card-name-secondary, [class*="labelPlaying"]');

        let ratio = null;
        const pct = card.querySelector('.vote-percentage');
        if (pct) {
            const m = (pct.getAttribute('style') || '').match(/width:\s*([\d.]+)%/);
            if (m) ratio = Math.round(parseFloat(m[1]));
        }
        if (ratio === null) {
            let green = 0;
            let red = 0;
            card.querySelectorAll('[class*="ratioBox"], [class*="ratioBoxPart"]').forEach((box) => {
                const w = parseFloat((box.style && box.style.width) || '0') || 0;
                if (/solidGreen/.test(box.className || '')) green += w;
                else if (/solidRed/.test(box.className || '')) red += w;
            });
            if (green + red > 0) ratio = Math.round((green / (green + red)) * 100);
        }

        const upEl = card.querySelector('.vote-up-count, [class*="voteUp"]');
        const downEl = card.querySelector('.vote-down-count, [class*="voteDown"]');
        const up = upEl ? (parseInt((upEl.textContent || '').replace(/[^\d]/g, ''), 10) || 0) : null;
        const down = downEl ? (parseInt((downEl.textContent || '').replace(/[^\d]/g, ''), 10) || 0) : null;

        const creatorEl = card.querySelector('.btn-game-creator');
        const creatorHref = creatorEl ? (creatorEl.getAttribute('href') || '') : '';

        return {
            href,
            name: nameEl ? nameEl.textContent.trim() : (img.getAttribute('alt') || ''),
            img: imageUrl(img),
            playing: playingEl ? playingEl.textContent.replace(/\s+/g, ' ').trim() : '',
            liked: !!(up !== null && down !== null ? up > down : card.querySelector('[class*="thumbsUp"], [class*="icon-thumbs-up"]')),
            ratio,
            creator: creatorEl ? (creatorEl.textContent || '').trim() : '',
            creatorHref,
        };
    }

    function scrapeGamesPage() {
        const sections = [];
        const seen = {};

        const pushSection = (label, cards, scope) => {
            if (!label || seen[label]) return;

            const items = [];
            cards.forEach((card) => {
                if (card.closest && card.closest('#' + ID)) return;
                const entry = gameCardEntry(card);
                if (entry) items.push(entry);
            });
            if (!items.length) return;

            const off = (btn) => !btn || /disabled|opacity-25/.test(btn.className || '');
            const prev = scope ? (scope.querySelector('.scroller.prev') || scope.querySelector('[class*="goBack"]')) : null;
            const next = scope ? (scope.querySelector('.scroller.next') || scope.querySelector('[class*="goForward"]')) : null;

            seen[label] = true;
            sections.push({
                label,
                items,
                hasPager: !!(prev || next),
                canPrev: !off(prev),
                canNext: !off(next),
            });
        };

        document.querySelectorAll('.games-list-container, [class*="gamesListContainer"]').forEach((box) => {
            if (box.closest && box.closest('#' + ID)) return;
            const isSearch = /search-results|searchResults/.test(box.className || '');
            const head = box.querySelector('.container-header, [class*="containerHeader"]');
            const heading = head
                ? head.querySelector('h3, h2, [class*="title"]')
                : box.querySelector('h3');

            const label = heading
                ? (heading.textContent || '').replace(/\s+/g, ' ').trim()
                : (isSearch ? 'Search Results' : '');
            if (!label) return;

            let cards = Array.from(box.querySelectorAll('li.game-card, .list-item.game-card'));
            if (!cards.length) cards = Array.from(box.querySelectorAll('[class*="game-card-container"]'));
            if (!cards.length) cards = Array.from(box.querySelectorAll('[class*="gameCard"]'));

            const seeAllEl = box.querySelector('.see-all-button, [class*="seeAll"]');

            pushSection(label, cards, box);

            if (seeAllEl && sections.length && sections[sections.length - 1].label === label) {
                sections[sections.length - 1].seeAll = true;
            }
        });

        if (!sections.length) {
            const headings = document.querySelectorAll('h3[class*="title"], [class*="title-0-2-"]');
            headings.forEach((heading) => {
                if (heading.closest && heading.closest('#' + ID)) return;
                const label = (heading.textContent || '').trim();
                if (!label || seen[label]) return;

                const scope = heading.closest('.row') || heading.parentElement;
                const row = scope ? scope.querySelector('[class*="gameRow"]') : null;
                if (!row) return;
                pushSection(label, Array.from(row.querySelectorAll('[class*="gameCard"]')), scope);
            });
        }

        let sort = '';
        const sortEl = document.querySelector('[class*="selectorSort"] [class*="selectorClosed"] span') ||
            document.querySelector('[class*="selectorSort"] span');
        if (sortEl) sort = (sortEl.textContent || '').trim();

        const searchBox = document.querySelector(
            '.search-results-container, [class*="searchResultsContainer"], [class*="searchResults"]'
        );
        const queryEl = document.querySelector('.search-query-text, [class*="searchQueryText"]');
        let query = queryEl ? (queryEl.textContent || '').replace(/\s+/g, ' ').trim() : '';

        let noResults = false;
        if (searchBox) {
            const empty = searchBox.querySelector('.no-results, [class*="noResults"]');
            if (empty) noResults = true;
            if (!query) {
                const head = searchBox.querySelector('.container-header');
                const m = (head ? head.textContent : '').match(/showing results for\s+(.+)/i);
                if (m) query = m[1].replace(/\s+/g, ' ').trim();
            }
        }
        if (!noResults && searchBox) {
            noResults = /no search results|no results found/i.test(searchBox.textContent || '');
        }

        return { sections, sort, query, noResults };
    }

    function gameTile(game) {
        return '' +
            '<a class="dr-game-tile" href="' + esc(withBase(game.href)) + '" title="' + esc(game.name) + '">' +
                '<div class="dr-game-tile-thumb">' +
                    '<img src="' + esc(game.img) + '" alt="' + esc(game.name) + '" loading="lazy">' +
                    (game.ratio !== null && game.ratio !== undefined
                        ? '<span class="dr-game-tile-pct">' + esc(String(game.ratio)) + '%</span>'
                        : '') +
                '</div>' +
                '<div class="dr-game-tile-body">' +
                    '<p class="dr-game-tile-name">' + esc(game.name) + '</p>' +
                    '<p class="dr-game-tile-meta">' +
                        (game.liked ? '<span class="dr-game-tile-like icon-thumbs-up"></span>' : '') +
                        esc(game.playing || '') +
                    '</p>' +
                    (game.creator
                        ? '<p class="dr-game-tile-creator" title="' + esc(game.creator) + '">By ' + esc(game.creator) + '</p>'
                        : '') +
                    (game.ratio !== null && game.ratio !== undefined
                        ? '<div class="dr-ratio" title="' + esc(String(game.ratio)) + '% liked">' +
                            '<span class="dr-ratio-green" style="width:' + esc(String(game.ratio)) + '%"></span>' +
                          '</div>'
                        : '') +
                '</div>' +
            '</a>';
    }

    function siteGamesSectionBox(label) {
        const wanted = String(label || '').replace(/\s+/g, ' ').trim();
        if (!wanted) return null;

        const boxes = document.querySelectorAll('.games-list-container, [class*="gamesListContainer"]');
        for (let i = 0; i < boxes.length; i++) {
            if (boxes[i].closest && boxes[i].closest('#' + ID)) continue;
            const heading = boxes[i].querySelector('.container-header h3, .container-header h2, h3');
            if (!heading) continue;
            if ((heading.textContent || '').replace(/\s+/g, ' ').trim() === wanted) return boxes[i];
        }

        const headings = document.querySelectorAll('h3[class*="title"], [class*="title-0-2-"]');
        for (let i = 0; i < headings.length; i++) {
            if (headings[i].closest && headings[i].closest('#' + ID)) continue;
            if ((headings[i].textContent || '').trim() !== wanted) continue;
            return headings[i].closest('.row') || headings[i].parentElement;
        }
        return null;
    }

    function siteGamePager(label, dir) {
        const box = siteGamesSectionBox(label);
        if (!box) return false;

        const btn = dir === 'prev'
            ? (box.querySelector('.scroller.prev') || box.querySelector('[class*="goBack"]'))
            : (box.querySelector('.scroller.next') || box.querySelector('[class*="goForward"]'));
        if (!btn) return false;
        if (/disabled|opacity-25/.test(btn.className || '')) return false;

        try { btn.click(); } catch (e) { return false; }
        return true;
    }

    function siteGamesSeeAll(label) {
        const box = siteGamesSectionBox(label);
        const btn = box ? box.querySelector('.see-all-button, [class*="seeAll"]') : null;
        if (btn) {
            clickSiteElement(btn);
            return true;
        }
        return false;
    }

    function updateGameArrows(scope) {
        const root = scope || document.getElementById(ID);
        if (!root) return;

        root.querySelectorAll('.dr-games-section').forEach((section) => {
            const row = section.querySelector('.dr-games-row');
            const prev = section.querySelector('[data-gscroll="prev"]');
            const next = section.querySelector('[data-gscroll="next"]');
            if (!row || !prev || !next) return;

            const canPrevSite = section.getAttribute('data-canprev') === '1';
            const canNextSite = section.getAttribute('data-cannext') === '1';
            const max = (row.scrollWidth || 0) - (row.clientWidth || 0);
            const left = row.scrollLeft || 0;

            prev.disabled = !(left > 2 || canPrevSite);
            next.disabled = !(left < max - 2 || canNextSite);
        });
    }

    function renderGamesPage() {
        const g = state.data.gamesPage || { sections: [], sort: '' };

        setText(document.getElementById('dr-games-sort'), g.sort || 'All');

        const subEl = document.getElementById('dr-games-query');
        if (subEl) {
            const q = String(g.query || '').trim();
            const count = (g.sections || []).reduce((n, s) => n + (s.items || []).length, 0);
            if (q) {
                setText(subEl, 'Showing results for "' + q + '"' + (count ? ' - ' + count + ' game' + (count === 1 ? '' : 's') : ''));
                setHidden(subEl, false);
            } else {
                setHidden(subEl, true);
            }
        }

        const container = document.getElementById('dr-games-sections');
        if (!container) return;

        if (g.noResults) {
            const q = String(g.query || '').trim();
            const empty = '' +
                '<div class="dr-games-empty">' +
                    '<span class="dr-games-empty-icon">' +
                        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">' +
                            '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6" stroke-linecap="round"/>' +
                        '</svg>' +
                    '</span>' +
                    '<p class="dr-games-empty-title">No games found' + (q ? ' for "' + esc(q) + '"' : '') + '</p>' +
                    '<p class="dr-games-empty-sub">No Search Results Found. Try a shorter name, different spelling, ' +
                        'or browse everything below.</p>' +
                    '<button type="button" class="dr-games-empty-btn" id="dr-games-browse">Browse all games</button>' +
                '</div>';
            if (container.getAttribute('data-hash') !== empty) {
                container.innerHTML = empty;
                container.setAttribute('data-hash', empty);
            }
            return;
        }

        const html = (g.sections || []).map((sec, idx) => '' +
            '<section class="dr-games-section" data-glabel="' + esc(sec.label) + '"' +
                ' data-canprev="' + (sec.canPrev ? '1' : '0') + '" data-cannext="' + (sec.canNext ? '1' : '0') + '">' +
                '<div class="dr-games-section-head">' +
                    '<h3 class="dr-games-section-title">' + esc(sec.label) +
                        '<span class="dr-games-count">' + (sec.items || []).length + '</span>' +
                    '</h3>' +
                    '<div class="dr-games-headright">' +
                        (sec.seeAll
                            ? '<button type="button" class="dr-games-seeall" data-gseeall="' + esc(sec.label) + '">See All</button>'
                            : '') +
                        '<div class="dr-games-arrows">' +
                            '<button type="button" class="dr-games-arrow" data-gscroll="prev" data-grow="' + idx + '" aria-label="Previous games">&lsaquo;</button>' +
                            '<button type="button" class="dr-games-arrow" data-gscroll="next" data-grow="' + idx + '" aria-label="More games">&rsaquo;</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="dr-games-row" data-grow="' + idx + '">' +
                    (sec.items || []).map(gameTile).join('') +
                '</div>' +
            '</section>'
        ).join('');

        if (container.getAttribute('data-hash') !== html) {
            container.innerHTML = html;
            container.setAttribute('data-hash', html);
        }

        requestAnimationFrame(() => updateGameArrows(container));
    }


    function scrapeInventory() {
        const titleEl = document.querySelector('h1[class*="title-0-2-"], h1[class*="title"]');
        const title = titleEl ? titleEl.textContent.trim() : '';

        const categories = [];
        const catIndex = {};
        document.querySelectorAll('[class*="selectorOption"]').forEach((el) => {
            if (el.closest && el.closest('#' + ID)) return;
            const label = (el.textContent || '').trim();
            if (!label) return;

            const selected = /selectorOptionSelected/.test(el.className || '');
            if (catIndex[label] !== undefined) {
                if (selected) categories[catIndex[label]].selected = true;
                return;
            }
            catIndex[label] = categories.length;
            categories.push({ label, selected });
        });

        const categoryNameEl = document.querySelector('[class*="categoryValue"]');
        const categoryName = categoryNameEl ? categoryNameEl.textContent.trim() : '';

        let currentCategory = '';
        const mobileSel = document.querySelector('[class*="selectorClosed"] span');
        if (mobileSel) currentCategory = (mobileSel.textContent || '').trim();

        if (!currentCategory) {
            const sel = categories.find((c) => c.selected);
            if (sel) currentCategory = sel.label;
        }
        if (!currentCategory && categoryName) {
            const match = categories.find((c) => c.label.toLowerCase() === categoryName.toLowerCase());
            if (match) currentCategory = match.label;
        }

        if (currentCategory) {
            categories.forEach((c) => {
                c.selected = c.label.toLowerCase() === currentCategory.toLowerCase();
            });
        }

        const showingEl = document.querySelector('[class*="showingLabel"]');
        const showing = showingEl ? showingEl.textContent.trim() : '';

        const searchEl = document.querySelector('input[class*="searchInput"], input[placeholder^="Search in"]');
        const placeholder = searchEl ? (searchEl.getAttribute('placeholder') || 'Search...') : 'Search...';

        const items = [];
        const seen = {};
        document.querySelectorAll('[class*="itemCard"]').forEach((card) => {
            if (card.closest && card.closest('#' + ID)) return;

            const anchor = card.closest('a[href*="/catalog/"]') || card.querySelector('a[href*="/catalog/"]');
            const href = anchor ? (anchor.getAttribute('href') || '') : '';
            if (!href) return;

            const img = card.querySelector('img');
            const labelEl = card.querySelector('[class*="itemLabel"]');
            const serialEl = card.querySelector('[class*="serial"]');
            const creatorEl = card.querySelector('[class*="creatorLabel"]');
            const creatorLink = card.querySelector('[class*="creatorUrl"]');

            const serial = serialEl ? (serialEl.textContent || '').replace('#', '').trim() : '';
            const key = href + '|' + serial;
            if (seen[key]) return;
            seen[key] = true;

            let limitedType = '';
            if (card.querySelector('[class*="icon-limited-unique-label"]')) limitedType = 'unique';
            else if (card.querySelector('[class*="icon-limited-label"]')) limitedType = 'limited';
            else if (card.querySelector('[class*="fakeLimitedLabel"]')) limitedType = 'fake';

            let creator = creatorLink ? creatorLink.textContent.trim() : '';
            if (!creator && creatorEl) creator = creatorEl.textContent.replace(/^\s*By\s*/i, '').trim();

            items.push({
                href,
                img: img ? img.src : '',
                name: labelEl ? labelEl.textContent.trim() : (img ? (img.getAttribute('alt') || '') : ''),
                serial,
                limitedType,
                creator,
                creatorHref: creatorLink ? (creatorLink.getAttribute('href') || '') : '',
            });
        });

        let current = 1;
        let total = 1;
        const pageEl = document.querySelector('[class*="textCurrentPage"]');
        if (pageEl) {
            const m = (pageEl.textContent || '').match(/(\d+)\s*of\s*(\d+)/i);
            if (m) {
                current = parseInt(m[1], 10) || 1;
                total = parseInt(m[2], 10) || 1;
            }
        }

        let promo = null;
        const promoEl = document.querySelector('[class*="promo-"], [class*="promoPanel"], [class*="promoCard"]');
        if (promoEl && !(promoEl.closest && promoEl.closest('#' + ID))) {
            const textEl = promoEl.querySelector('[class*="promoText"]');
            const btnEl = promoEl.querySelector('[class*="promoButton"], a[href*="/catalog"]');
            const text = textEl
                ? textEl.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<!--[\s\S]*?-->/g, '')
                    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
                : '';
            if (text || btnEl) {
                promo = {
                    text,
                    href: btnEl ? (btnEl.getAttribute('href') || '/catalog') : '/catalog',
                    label: btnEl ? (btnEl.textContent || '').replace(/\s+/g, ' ').trim() : 'Get More',
                };
            }
        }

        return {
            title, categories, categoryName, currentCategory, showing, items, placeholder,
            promo,
            page: { current, total },
        };
    }

    function inventoryCard(item) {
        const overlay = item.limitedType === 'limited' || item.limitedType === 'unique'
            ? limitedOverlay(item.limitedType)
            : null;

        return '' +
            '<div class="dr-inv-item">' +
                '<a class="dr-inv-img" href="' + esc(withBase(item.href)) + '" title="' + esc(item.name) + '">' +
                    '<img class="dr-inv-thumb" src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
                    (item.serial ? '<span class="dr-serial">#' + esc(item.serial) + '</span>' : '') +
                    (overlay
                        ? '<img class="dr-limited-img" src="' + esc(withBase(overlay.src)) + '" alt="' + overlay.alt + '">'
                        : '') +
                '</a>' +
                '<p class="dr-inv-name"><a href="' + esc(withBase(item.href)) + '">' + esc(item.name) + '</a></p>' +
                (typeof valChip === 'function' && (typeof valBadgesOn !== 'function' || valBadgesOn()) && valOn()
                    ? valChip(catalogId(item.href) ||
                        (typeof valIdByName === 'function' ? valIdByName(item.name) : null), 'dr-inv-val')
                    : '') +
                (item.creator
                    ? '<p class="dr-inv-creator">By ' +
                        (item.creatorHref
                            ? '<a href="' + esc(withBase(item.creatorHref)) + '">' + esc(item.creator) + '</a>'
                            : esc(item.creator)) +
                      '</p>'
                    : '') +
            '</div>';
    }

    function renderInventory() {
        const inv = state.data.inventory || {};
        const q = (state.inventoryQuery || '').trim().toLowerCase();
        let items = (inv.items || []).filter((i) => !q || (i.name || '').toLowerCase().indexOf(q) !== -1);

        setText(document.getElementById('dr-inv-title'), inv.title || 'Inventory');
        setText(document.getElementById('dr-inv-cat'), inv.categoryName || 'ITEMS');
        setText(document.getElementById('dr-inv-showing'), inv.showing || '');

        const currentName = inv.currentCategory || inv.categoryName || '';
        setText(document.getElementById('dr-inv-current'), currentName ? 'Category: ' + currentName : '');

        const searchEl = document.getElementById('dr-inv-search');
        if (searchEl && inv.placeholder) searchEl.setAttribute('placeholder', inv.placeholder);

        const catsEl = document.getElementById('dr-inv-categories');
        if (catsEl) {
            const html = (inv.categories || []).map((c) => '' +
                '<a class="dr-cat-cat' + (c.selected ? ' dr-cat-cat-on' : '') + '" href="#" data-inv-cat="' + esc(c.label) + '">' +
                    esc(c.label) +
                '</a>'
            ).join('');
            if (catsEl.getAttribute('data-hash') !== html) {
                catsEl.innerHTML = html;
                catsEl.setAttribute('data-hash', html);
            }
        }

        const grid = document.getElementById('dr-inv-grid');
        if (grid) grid.innerHTML = items.length ? items.map(inventoryCard).join('') : '<p class="dr-empty-note">Nothing here.</p>';

        const promoEl = document.getElementById('dr-inv-promo');
        if (promoEl) {
            const promo = inv.promo || null;
            if (promo) {
                const html = '' +
                    '<div class="dr-inv-promo">' +
                        '<span class="dr-inv-promo-text">' + esc(promo.text || 'Explore the catalog to find more!') + '</span>' +
                        '<a class="dr-inv-promo-btn" href="' + esc(withBase(promo.href || '/catalog')) + '">' +
                            esc(promo.label || 'Get More') +
                        '</a>' +
                    '</div>';
                if (promoEl.getAttribute('data-hash') !== html) {
                    promoEl.innerHTML = html;
                    promoEl.setAttribute('data-hash', html);
                }
            }
            setHidden(promoEl, !promo);
        }

        const page = inv.page || { current: 1, total: 1 };
        setText(document.getElementById('dr-inv-page'), 'Page ' + page.current + ' of ' + page.total);
        const prev = document.getElementById('dr-inv-prev');
        const next = document.getElementById('dr-inv-next');
        if (prev) prev.disabled = page.current <= 1;
        if (next) next.disabled = page.current >= page.total;
    }

    function inventoryGoPage(dir) {
        const btns = document.querySelectorAll('[class*="buttonPaginate"]');
        if (!btns.length) return;
        const btn = dir === 'prev' ? btns[0] : btns[btns.length - 1];
        if (!btn || /buttonPaginateDisabled/.test(btn.className || '')) return;
        try { btn.click(); } catch (e) { }
        setTimeout(() => { if (!run.stopped) refresh(true); }, 600);
        setTimeout(() => { if (!run.stopped) refresh(true); }, 1500);
    }

    function siteInventoryCategory(label) {
        const options = document.querySelectorAll('[class*="selectorOption"]');
        for (let i = 0; i < options.length; i++) {
            if ((options[i].textContent || '').trim() !== label) continue;
            try { options[i].click(); } catch (e) { return false; }
            return true;
        }
        return false;
    }

    function clickSiteGroupView(mode) {
        const iconSel = mode === 'grid' ? 'span[class*="icon-grid"]' : 'span[class*="icon-slideshow"]';
        const icon = document.querySelector(iconSel);
        if (!icon) return false;

        const btn = icon.closest('[class*="buttonWrapper"]') || icon;
        try {
            btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
            return true;
        } catch (e) {
            try { btn.click(); return true; } catch (err) { return false; }
        }
    }
