/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}

    function navButtons() {
        const p = (location.pathname || '').toLowerCase();
        const items = [
            ['Games', BASE + '/games', /^\/games/.test(p)],
            ['Catalog', BASE + '/catalog', /^\/catalog/.test(p)],
            ['Create', 'https://create.hexium.wtf/', false],
            ['Download', BASE + '/download', /^\/download/.test(p)],
            ['Donate', BASE + '/donation', /^\/donation/.test(p)],
        ];
        return items.map(([label, href, on]) =>
            '<a href="' + href + '"' + (on ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>'
        ).join('');
    }

    function activeNavId(kind) {
        if (state.shopView) return 'dr-nav-shop';
        if (kind === 'home') return 'dr-nav-home';
        if (kind === 'profile') return 'dr-nav-profile';
        if (kind === 'inventory') return 'dr-nav-inventory';
        if (kind === 'messages') return 'dr-nav-messages';
        if (kind === 'friends') return 'dr-nav-friends';
        if (kind === 'trade' || kind === 'countertrade') return 'dr-nav-trade';
        if (kind === 'premium') return 'dr-nav-plus';
        if (kind === 'donations') return 'dr-nav-donations';
        if (kind === 'events') return 'dr-nav-events';
        if (kind === 'report') return 'dr-nav-profile';

        const p = (location.pathname || '').toLowerCase();
        if (/messages/.test(p)) return 'dr-nav-messages';
        if (/trade/.test(p)) return 'dr-nav-trade';
        if (/inventory/.test(p)) return 'dr-nav-inventory';
        if (/groups/.test(p)) return 'dr-nav-groups';
        if (/forum/.test(p)) return 'dr-nav-forum';
        if (/events/.test(p)) return 'dr-nav-events';
        if (/promo/.test(p)) return 'dr-nav-promo';
        if (/avatar/.test(p)) return 'dr-nav-avatar';
        if (/^\/users\/\d+/.test(p)) return 'dr-nav-profile';
        if (p === '' || p === '/home' || /catalog|games/.test(p)) return 'dr-nav-home';
        return '';
    }

    function markActiveNav() {
        const id = activeNavId(state.pageKind);
        const links = document.querySelectorAll('#' + ID + ' .dr-nav-item');
        for (let i = 0; i < links.length; i++) {
            if (links[i].id === id) links[i].classList.add('active');
            else links[i].classList.remove('active');
        }
    }

    const REPORT_ICON = '' +
        '<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.2"' +
            ' stroke-linecap="round" aria-hidden="true" focusable="false">' +
            '<circle cx="11" cy="11" r="9.2"></circle>' +
            '<path d="M11 6.6v6"></path>' +
            '<path d="M11 15.6h.01"></path>' +
        '</svg>';

    function sidebarMarkup(kind) {
        const activeId = activeNavId(kind);
        const item = (id, icon, label, badgeId, tag) => '' + 
            '<a id="' + id + '" href="#" class="dr-nav-item' + (id === activeId ? ' active' : '') + '">' +
                '<span class="dr-nav-icon"><span class="' + icon + ' icon-0-2-166"></span></span>' +
                '<span class="dr-nav-label">' + label + '</span>' +
                (tag ? '<span class="dr-nav-tag">' + tag + '</span>' : '') +
                (badgeId ? '<span class="dr-badge" id="' + badgeId + '" hidden></span>' : '') +
            '</a>';

        const itemSvg = (id, svg, label) => '' +
            '<a id="' + id + '" href="#" class="dr-nav-item' + (id === activeId ? ' active' : '') + '">' +
                '<span class="dr-nav-icon"><span class="dr-nav-glyph">' + svg + '</span></span>' +
                '<span class="dr-nav-label">' + label + '</span>' +
            '</a>';

        return '' +
            '<div class="dr-rail-sep" aria-hidden="true"></div>' +
            item('dr-nav-home', 'icon-nav-home', 'Home') +
            item('dr-nav-profile', 'icon-nav-profile', 'Profile') +
            item('dr-nav-plus', 'icon-nav-robux', 'Hexium Premium') +
            item('dr-nav-messages', 'icon-nav-message', 'Messages', 'dr-badge-msg') +
            item('dr-nav-friends', 'icon-nav-friends', 'Friends', 'dr-badge-friends') +
            item('dr-nav-avatar', 'icon-nav-charactercustomizer', 'Avatar') +
            item('dr-nav-inventory', 'icon-nav-inventory', 'Inventory') +
            item('dr-nav-trade', 'icon-nav-trade', 'Trade', 'dr-badge-trade') +
            item('dr-nav-groups', 'icon-nav-group', 'Communities') +
            item('dr-nav-shop', 'icon-nav-shop', "Draco's Shop", '', 'New') +
            item('dr-nav-events', 'icon-nav-blog', 'Newsroom') +
            item('dr-nav-donations', 'icon-nav-robux', 'Hexium Donations') +
            item('dr-nav-promo', 'icon-nav-shop', 'Promo Codes') +
            itemSvg('dr-nav-report', REPORT_ICON, 'Report') +
            '';
    }

    const STATIC_LINKS = {
        'dr-nav-home': BASE + '/home',
        'dr-nav-messages': BASE + '/My/Messages',
        'dr-nav-avatar': BASE + '/My/Avatar',
        'dr-nav-plus': BASE + '/buildersclub',
        'dr-nav-trade': BASE + '/My/Trades.aspx',
        'dr-nav-inventory': BASE + '/My/Inventory',
        'dr-nav-groups': BASE + '/groups',
        'dr-nav-friends': BASE + '/My/Friends',
        'dr-nav-events': BASE + '/events',
        'dr-nav-promocodes': BASE + '/promocodes',
        'dr-nav-promo': BASE + '/promocodes',
        'dr-nav-donations': BASE + '/donation',
        'dr-nav-forum': BASE + '/Forum/Default.aspx',
    };
    function contentMarkup() {
        if (state.shopView && typeof shopMarkup === 'function') return shopMarkup();

        if (state.pageKind === 'profile') {
            return '' +
                '<div class="dr-center-wrapper dr-wide">' +
                    '<div class="dr-pcard dr-phead">' +
                        '<div class="dr-pavatar-wrap">' +
                            '<img id="dr-pavatar" class="dr-pavatar" alt="Profile" hidden>' +
                            '<div id="dr-pavatar-fb" class="dr-pavatar dr-head-fb" hidden>?</div>' +
                            '<span class="dr-pstatus" id="dr-pstatus-dot"></span>' +
                        '</div>' +
                        '<div class="dr-phead-right">' +
                            '<div class="dr-name-row">' +
                                '<h2 class="dr-pname" id="dr-pname"><span class="dr-pname-text" id="dr-pname-text">Player</span></h2>' +
                                '<span class="dr-badges" id="dr-pbadges"></span>' +
                            '</div>' +
                            '<div class="dr-dots-wrap">' +
                                '<button type="button" class="dr-dots" id="dr-profile-dots" aria-label="More options" title="More">&hellip;</button>' +
                                '<div class="dr-dots-menu" id="dr-profile-dots-menu" hidden></div>' +
                            '</div>' +
                            '<div class="dr-psocials" id="dr-psocials" hidden></div>' +
                            '<div class="dr-status-editor" id="dr-status-editor" hidden>' +
                                '<input type="text" class="dr-status-input" id="dr-status-input" maxlength="255" placeholder="What are you doing?">' +
                                '<button type="button" class="dr-status-save" id="dr-status-save">Update Status</button>' +
                                '<button type="button" class="dr-status-cancel" id="dr-status-cancel">Cancel</button>' +
                                '<span class="dr-status-note" id="dr-status-note" hidden>Could not update - try again.</span>' +
                            '</div>' +
                            '<div class="dr-statline">' +
                                '<div class="dr-stats" id="dr-pstats"></div>' +
                                '<div class="dr-actions" id="dr-pactions" hidden></div>' +
                                '<a class="dr-report-abuse" id="dr-report-abuse" href="#" hidden>Report Abuse</a>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-about">' +
                        '<div class="dr-pcard-title">' +
                            '<div class="dr-tabs">' +
                                '<button type="button" class="dr-tab dr-tab-on" data-ptab="about">ABOUT</button>' +
                                '<button type="button" class="dr-tab" data-ptab="creations" id="dr-tab-creations" hidden>CREATIONS</button>' +
                            '</div>' +
                        '</div>' +
                        '<p class="dr-pre" id="dr-about-text"></p>' +
                        '<span class="dr-prevwrap" id="dr-prevwrap" hidden>' +
                            '<button type="button" class="dr-prevnames" id="dr-prevnames" aria-haspopup="true">Previous Names</button>' +
                            '<span class="dr-prevpop" id="dr-prevpop" role="tooltip"></span>' +
                        '</span>' +
                        '<span class="dr-about-spinner" id="dr-about-spinner" hidden><span class="dr-av-spinner"></span></span>' +
                        '<div class="dr-creations" id="dr-creations-list" hidden></div>' +
                        '<p class="dr-empty-note" id="dr-creations-note" hidden>No creations yet.</p>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-wearing" hidden>' +
                        '<div class="dr-pcard-title">CURRENTLY WEARING <span class="dr-pager" id="dr-wearing-pager"></span></div>' +
                        '<div class="dr-wearing">' +
                            '<div class="dr-render-wrap">' +
                                '<img id="dr-render" class="dr-render" alt="Currently wearing" loading="lazy">' +
                            '</div>' +
                            '<div class="dr-items" id="dr-wearing-list"></div>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-groups" hidden>' +
                        '<div class="dr-pcard-head">' +
                            '<div class="dr-pcard-title">GROUPS</div>' +
                        '</div>' +
                        '<div id="dr-groups-list"></div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-pfriends">' +
                        '<div class="dr-pcard-head">' +
                            '<div class="dr-pcard-title">FRIENDS <span class="dr-count" id="dr-pfriends-count"></span></div>' +
                            '<a class="dr-see-more" id="dr-pfriends-seeall" href="' + esc(BASE + '/friends') + '">See All</a>' +
                        '</div>' +
                        '<div class="dr-friends-row" id="dr-pfriends-list"></div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-collections">' +
                        '<div class="dr-pcard-head">' +
                            '<div class="dr-pcard-title">COLLECTIONS</div>' +
                            '<a class="dr-see-more" id="dr-collections-inventory" href="' + esc(BASE + '/inventory') + '">Inventory</a>' +
                        '</div>' +
                        '<div class="dr-items dr-items-6" id="dr-collections-list"></div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-sitebadges" hidden>' +
                        '<div class="dr-pcard-head">' +
                            '<div class="dr-pcard-title" id="dr-sitebadges-title">HEXIUM BADGES</div>' +
                            '<a class="dr-see-more" href="' + esc(BASE + '/Badges.aspx') + '">See More</a>' +
                        '</div>' +
                        '<div class="dr-sitebadges" id="dr-sitebadges-list"></div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-section-statistics">' +
                        '<div class="dr-pcard-title">STATISTICS</div>' +
                        '<div class="dr-statsrow" id="dr-stats-row"></div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'catalog') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-catalog">' +
                    '<div class="dr-cat-head">' +
                        '<h1 class="dr-cat-title" id="dr-cat-title">CATALOG</h1>' +
                        '<div class="dr-cat-tools">' +
                            '<input id="dr-cat-search" class="dr-cat-search" type="text" placeholder="Search the catalog..." autocomplete="off">' +
                            '<select id="dr-cat-sort" class="dr-modal-sort">' +
                                '<option value="relevance">Relevance</option>' +
                                '<option value="price-asc">Price: Low to High</option>' +
                                '<option value="price-desc">Price: High to Low</option>' +
                                '<option value="name-asc">Name: A to Z</option>' +
                            '</select>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-cat-body">' +
                        '<aside class="dr-cat-side">' +
                            '<div class="dr-cat-panel">' +
                                '<div class="dr-cat-panel-title">CATEGORY</div>' +
                                '<div class="dr-cat-cats" id="dr-cat-categories"></div>' +
                            '</div>' +
                            '<div class="dr-cat-panel">' +
                                '<div class="dr-cat-panel-title">GENRE</div>' +
                                '<div class="dr-cat-checks" id="dr-cat-genres"></div>' +
                            '</div>' +
                            '<div class="dr-cat-panel">' +
                                '<div class="dr-cat-panel-title">PRICE</div>' +
                                '<div class="dr-cat-checks" id="dr-cat-price"></div>' +
                            '</div>' +
                            '<div class="dr-cat-panel">' +
                                '<div class="dr-cat-panel-title">UNAVAILABLE ITEMS</div>' +
                                '<div class="dr-cat-checks" id="dr-cat-unavailable"></div>' +
                            '</div>' +
                        '</aside>' +

                        '<div class="dr-cat-results">' +
                            '<div class="dr-cat-resbar">' +
                                '<h2 class="dr-cat-heading" id="dr-cat-heading"></h2>' +
                                '<a class="dr-cat-buyrobux" id="dr-cat-buyrobux" href="#" hidden>Buy Robux</a>' +
                            '</div>' +
                            '<div class="dr-cat-meta">' +
                                '<span class="dr-cat-count" id="dr-cat-count"></span>' +
                                '<span class="dr-cat-pageinfo" id="dr-cat-page"></span>' +
                            '</div>' +
                            '<div class="dr-cat-grid" id="dr-cat-grid"></div>' +
                            '<div class="dr-cat-pager">' +
                                '<button type="button" id="dr-cat-prev">&lsaquo; Prev</button>' +
                                '<span class="dr-cat-pageinfo" id="dr-cat-pagemid">1 / 1</span>' +
                                '<button type="button" id="dr-cat-next">Next &rsaquo;</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'games') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-games">' +
                    '<div class="dr-games-head">' +
                        '<h1 class="dr-games-title" id="dr-games-title">GAMES</h1>' +
                        '<span class="dr-games-sort" id="dr-games-sort">All</span>' +
                    '</div>' +
                    '<p class="dr-games-sub" id="dr-games-query" hidden></p>' +
                    '<div id="dr-games-sections"></div>' +
                '</div>';
        }

        if (state.pageKind === 'settings') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-settings">' +
                    '<h1 class="dr-set-title" id="dr-set-title">My Settings</h1>' +
                    '<div class="dr-set-body">' +
                        '<aside class="dr-set-side" id="dr-set-side"></aside>' +
                        '<div class="dr-set-content" id="dr-set-content"></div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'inventory') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-inventory">' +
                    '<div class="dr-inv-head">' +
                        '<div class="dr-inv-headleft">' +
                            '<h1 class="dr-inv-title" id="dr-inv-title">Inventory</h1>' +
                            '<p class="dr-inv-current" id="dr-inv-current"></p>' +
                        '</div>' +
                        '<div class="dr-inv-promo-wrap" id="dr-inv-promo" hidden></div>' +
                    '</div>' +
                    '<div class="dr-cat-body">' +
                        '<aside class="dr-cat-side">' +
                            '<div class="dr-cat-panel">' +
                                '<div class="dr-cat-panel-title">CATEGORY</div>' +
                                '<div class="dr-inv-cats" id="dr-inv-categories"></div>' +
                            '</div>' +
                        '</aside>' +
                        '<div class="dr-cat-results">' +
                            '<div class="dr-inv-header">' +
                                '<div>' +
                                    '<h2 class="dr-inv-cat" id="dr-inv-cat">ITEMS</h2>' +
                                    '<p class="dr-inv-showing" id="dr-inv-showing"></p>' +
                                '</div>' +
                                '<input type="text" class="dr-cat-search" id="dr-inv-search" placeholder="Search..." autocomplete="off">' +
                            '</div>' +
                            '<div class="dr-cat-grid dr-inv-grid" id="dr-inv-grid"></div>' +
                            '<div class="dr-cat-pager">' +
                                '<button type="button" id="dr-inv-prev">&lsaquo;</button>' +
                                '<span class="dr-cat-pageinfo" id="dr-inv-page">Page 1 of 1</span>' +
                                '<button type="button" id="dr-inv-next">&rsaquo;</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'item') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-itempage">' +
                    '<div class="dr-it-main">' +
                        '<div class="dr-it-thumb" id="dr-it-thumb">' +
                            '<img id="dr-it-img" src="" alt="">' +
                            '<img class="dr-limited-img dr-it-limited" id="dr-it-limited" src="" alt="" hidden>' +
                            '<span class="dr-it-new" id="dr-it-new" hidden>New</span>' +
                        '</div>' +
                        '<div class="dr-it-right">' +
                            '<h1 class="dr-it-name" id="dr-it-name">Item</h1>' +
                            '<p class="dr-it-creator" id="dr-it-creator"></p>' +
                            '<p class="dr-it-owned" id="dr-it-owned" hidden></p>' +
                            '<div class="dr-it-buyrow">' +
                                '<div class="dr-it-pricebox">' +
                                    '<span class="dr-it-price-label">Best Price</span>' +
                                    '<div class="dr-it-price"><span class="icon-robux-16x16"></span><span id="dr-it-price">-</span></div>' +
                                '</div>' +
                                '<button type="button" class="dr-buy" id="dr-it-buy">Buy</button>' +
                            '</div>' +
                            '<p class="dr-it-desc" id="dr-it-desc"></p>' +
                            '<div class="dr-it-attrs" id="dr-it-attrs"></div>' +
                            '<p class="dr-it-fav" id="dr-it-fav" hidden></p>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-pcard dr-it-chartwrap" id="dr-it-chart-wrap" hidden>' +
                        '<div class="dr-pcard-title dr-it-charthead">' +
                            '<span>PRICE CHART</span>' +
                            '<div class="dr-it-range">' +
                                '<button type="button" class="dr-it-range-btn" id="dr-it-range-btn">' +
                                    '<span id="dr-it-range-label">All Time</span>' +
                                    '<span class="dr-it-range-caret">&#9662;</span>' +
                                '</button>' +
                                '<div class="dr-it-range-menu" id="dr-it-range-menu" hidden></div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="dr-it-legend" id="dr-it-legend" hidden></div>' +
                        '<div class="dr-it-chartbox" id="dr-it-chart"></div>' +
                        '<div class="dr-it-chartstats" id="dr-it-chartstats"></div>' +
                    '</div>' +

                    '<div class="dr-pcard dr-it-lists" id="dr-it-lists">' +
                        '<div class="dr-it-tabs">' +
                            '<button type="button" class="dr-it-tab" data-itab="resellers">Resellers <span id="dr-it-rcount"></span></button>' +
                            '<button type="button" class="dr-it-tab" data-itab="owners">Owners <span id="dr-it-ocount"></span></button>' +
                        '</div>' +
                        '<div class="dr-it-rows" id="dr-it-rows"></div>' +
                        '<div class="dr-it-pager" id="dr-it-pager">' +
                            '<button type="button" class="dr-it-pgbtn" id="dr-it-prev" aria-label="Previous page">&lsaquo;</button>' +
                            '<span class="dr-it-pginfo" id="dr-it-pginfo">1 / 1</span>' +
                            '<button type="button" class="dr-it-pgbtn" id="dr-it-next" aria-label="Next page">&rsaquo;</button>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-it-recs-wrap" hidden>' +
                        '<div class="dr-pcard-title">RECOMMENDED ITEMS</div>' +
                        '<div class="dr-it-recs" id="dr-it-recs"></div>' +
                    '</div>' +

                    '<div class="dr-buy-modal" id="dr-buy-modal" hidden>' +
                        '<div class="dr-buy-dialog">' +
                            '<div class="dr-buy-head">' +
                                '<h3 class="dr-buy-title">Buy Item</h3>' +
                                '<button type="button" class="dr-buy-x" id="dr-buy-close" aria-label="Close">&times;</button>' +
                            '</div>' +
                            '<div class="dr-buy-body">' +
                                '<p class="dr-buy-text">Would you like to buy <b id="dr-buy-name"></b> from <span id="dr-buy-creator"></span> for ' +
                                    '<span class="dr-buy-price"><span class="icon-robux-16x16"></span><b id="dr-buy-price"></b></span>?</p>' +
                                '<div class="dr-buy-imgwrap"><img id="dr-buy-img" src="" alt="" loading="lazy"></div>' +
                                '<p class="dr-buy-balance">Your balance after this transaction will be ' +
                                    '<span class="dr-buy-balchip"><span class="icon-robux-gray-16x16"></span>' +
                                    '<span id="dr-buy-balance"></span></span></p>' +
                                '<p class="dr-buy-note" id="dr-buy-note" hidden></p>' +
                            '</div>' +
                            '<div class="dr-buy-foot">' +
                                '<button type="button" class="dr-buy" id="dr-buy-confirm">Buy Now</button>' +
                                '<button type="button" class="dr-buy-cancel" id="dr-buy-cancel">Cancel</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-buy-modal" id="dr-funds-modal" hidden>' +
                        '<div class="dr-buy-dialog dr-funds-dialog">' +
                            '<div class="dr-buy-head">' +
                                '<h3 class="dr-buy-title" id="dr-funds-title">Insufficient Funds</h3>' +
                                '<button type="button" class="dr-buy-x" id="dr-funds-close" aria-label="Close">&times;</button>' +
                            '</div>' +
                            '<div class="dr-buy-body dr-funds-body">' +
                                '<div class="dr-funds-need">' +
                                    '<span class="dr-funds-need-label">You need</span>' +
                                    '<span class="dr-funds-chip"><span class="icon-robux-16x16"></span>' +
                                        '<b id="dr-funds-amount"></b>' +
                                    '</span>' +
                                    '<span class="dr-funds-need-label">more</span>' +
                                '</div>' +
                                '<p class="dr-funds-msg" id="dr-funds-msg">to purchase this item.</p>' +
                                '<img class="dr-funds-img" id="dr-funds-img" src="" alt="ROBUX" loading="lazy" hidden>' +
                            '</div>' +
                            '<div class="dr-buy-foot dr-funds-foot">' +
                                '<button type="button" class="dr-ghost" id="dr-funds-cancel">Cancel</button>' +
                                '<button type="button" class="dr-buy" id="dr-funds-buy">Buy Robux</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'avatar') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-avatarpage">' +
                    '<div class="dr-pcard dr-av-head">' +
                        '<h1 class="dr-av-title" id="dr-av-title">Avatar Editor</h1>' +
                        '<div class="dr-av-headright">' +
                            '<span class="dr-av-note" id="dr-av-note"></span>' +
                            '<button type="button" class="dr-av-blue" id="dr-av-more">Get More</button>' +
                        '</div>' +
                    '</div>' +
                    '<div class="dr-av-body">' +
                        '<div class="dr-pcard dr-av-left">' +
                            '<div class="dr-av-preview" id="dr-av-preview">' +
                                '<img id="dr-av-img" src="" alt="">' +
                                '<div class="dr-av-rigs" id="dr-av-rigs"></div>' +
                                '<div class="dr-av-loading" id="dr-av-loading" hidden><span class="dr-av-spinner"></span></div>' +
                            '</div>' +
                            '<div class="dr-av-scale" id="dr-av-scale">' +
                                '<div class="dr-pcard-title">SCALING</div>' +
                                '<div id="dr-av-sliders"></div>' +
                            '</div>' +
                            '<div class="dr-av-redraws" id="dr-av-redraws"></div>' +
                        '</div>' +
                        '<div class="dr-pcard dr-av-right">' +
                            '<div class="dr-av-tabs" id="dr-av-tabs"></div>' +
                            '<div class="dr-av-crumb" id="dr-av-crumb"></div>' +
                            '<div class="dr-av-tones" id="dr-av-tones" hidden></div>' +
                            '<div class="dr-av-items" id="dr-av-items"></div>' +
                            '<div class="dr-av-outfits-wrap" id="dr-av-outfits-wrap" hidden>' +
                                '<div class="dr-av-outfits-head">' +
                                    '<span class="dr-pcard-title">OUTFITS</span>' +
                                    '<button type="button" class="dr-av-blue" id="dr-av-newoutfit">Create New Outfit</button>' +
                                '</div>' +
                                '<div class="dr-av-outfits" id="dr-av-outfits"></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'friends') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-friendspage">' +
                    '<div class="dr-pcard dr-fr-main">' +
                        '<div class="dr-fr-head">' +
                            '<h1 class="dr-fr-title" id="dr-fr-heading">FRIEND REQUESTS</h1>' +
                            '<span class="dr-fr-count" id="dr-fr-count"></span>' +
                        '</div>' +
                        '<div class="dr-fr-searchbar">' +
                            '<div class="dr-fr-searchwrap">' +
                                '<input id="dr-fr-search" class="dr-fr-search" type="text" placeholder="Search Players" autocomplete="off" spellcheck="false">' +
                                '<button type="button" class="dr-fr-searchbtn" id="dr-fr-searchbtn" aria-label="Search">' +
                                    '<span class="icon-search iconSearch-0-2-91"></span>' +
                                '</button>' +
                            '</div>' +
                        '</div>' +
                        '<div class="dr-fr-tabs" id="dr-fr-tabs"></div>' +
                        '<div class="dr-fr-grid" id="dr-fr-grid"></div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'group') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-grouppage">' +
                    '<aside class="dr-pcard dr-grp-side">' +
                        '<div class="dr-grp-sidehead">' +
                            '<span class="dr-grp-side-title">YOUR GROUPS</span>' +
                            '<a class="dr-grp-more" href="' + BASE + '/search/groups">More Groups</a>' +
                        '</div>' +
                        '<div class="dr-grp-list" id="dr-grp-list"></div>' +
                        '<a class="dr-buy dr-grp-create" href="' + BASE + '/My/CreateGroup.aspx">Create Group</a>' +
                    '</aside>' +
                    '<div class="dr-grp-main">' +
                        '<div class="dr-pcard dr-grp-header">' +
                            '<div class="dr-grp-imgwrap" id="dr-grp-imgwrap"><img id="dr-grp-img" src="" alt=""></div>' +
                            '<div class="dr-grp-headinfo">' +
                                '<h1 class="dr-grp-title" id="dr-grp-title">Group</h1>' +
                                '<p class="dr-grp-owner" id="dr-grp-owner"></p>' +
                                '<div class="dr-grp-stats" id="dr-grp-stats"></div>' +
                            '</div>' +
                            '<div class="dr-grp-join" id="dr-grp-join">' +
                                '<button type="button" class="dr-grp-report" id="dr-grp-report">Report Abuse</button>' +
                                '<button type="button" class="dr-grp-join-btn" id="dr-grp-join-btn" hidden></button>' +
                            '</div>' +
                            '<button type="button" class="dr-grp-dots" id="dr-grp-dots" title="Group options" aria-label="Group options">&#8943;</button>' +
                            '<div class="dr-grp-menu" id="dr-grp-menu" hidden>' +
                                '<button type="button" data-gmenu="Make Primary" id="dr-grp-primary">Make Primary</button>' +
                                '<button type="button" data-gmenu="Leave Group" id="dr-grp-leave">Leave Group</button>' +
                                '<p class="dr-grp-menu-note" id="dr-grp-menu-note" hidden>Nothing to manage here.</p>' +
                            '</div>' +
                        '</div>' +

                        '<div class="dr-grp-tabs" id="dr-grp-tabs"></div>' +

                        '<div class="dr-pcard dr-grp-about" id="dr-grp-about">' +
                            '<div class="dr-grp-shout-wrap" id="dr-grp-shout-wrap" hidden></div>' +
                            '<div id="dr-grp-desc-wrap">' +
                                '<div class="dr-pcard-title">DESCRIPTION</div>' +
                                '<pre class="dr-grp-desc" id="dr-grp-desc"></pre>' +
                            '</div>' +
                            '<div class="dr-grp-section" id="dr-grp-members-wrap">' +
                                '<div class="dr-grp-section-head">' +
                                    '<span class="dr-pcard-title">MEMBERS</span>' +
                                    '<span class="dr-grp-role" id="dr-grp-role"></span>' +
                                '</div>' +
                                '<div class="dr-grp-members" id="dr-grp-members"></div>' +
                                '<div class="dr-grp-pager" id="dr-grp-members-pager">' +
                                    '<button type="button" data-gpage="mp">&lsaquo;</button>' +
                                    '<span id="dr-grp-mpage"></span>' +
                                    '<button type="button" data-gpage="mn">&rsaquo;</button>' +
                                '</div>' +
                            '</div>' +
                            '<div class="dr-grp-section dr-grp-wall">' +
                                '<div class="dr-pcard-title">WALL</div>' +
                                '<div class="dr-grp-wallbox">' +
                                    '<textarea id="dr-grp-post" maxlength="1000"></textarea>' +
                                    '<button type="button" class="dr-buy dr-buy-small" id="dr-grp-postbtn">Post</button>' +
                                '</div>' +
                                '<div class="dr-grp-posts" id="dr-grp-posts"></div>' +
                                '<p class="dr-grp-wall-empty" id="dr-grp-wall-empty"></p>' +
                                '<div class="dr-grp-pager" id="dr-grp-wall-pager">' +
                                    '<button type="button" data-gpage="wp">&lsaquo;</button>' +
                                    '<span id="dr-grp-wpage"></span>' +
                                    '<button type="button" data-gpage="wn">&rsaquo;</button>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +

                        '<div class="dr-pcard dr-grp-panel" id="dr-grp-games-wrap" hidden>' +
                            '<div class="dr-pcard-title">GAMES</div>' +
                            '<div id="dr-grp-games"></div>' +
                        '</div>' +

                        '<div class="dr-pcard dr-grp-panel" id="dr-grp-store-wrap" hidden>' +
                            '<div class="dr-grp-section-head">' +
                                '<span class="dr-pcard-title">STORE</span>' +
                                '<a class="dr-grp-seeall" id="dr-grp-seeall" href="#">See All</a>' +
                            '</div>' +
                            '<div class="dr-grp-store" id="dr-grp-store"></div>' +
                            '<div class="dr-grp-pager" id="dr-grp-store-pager">' +
                                '<button type="button" data-gspage="prev">&lsaquo;</button>' +
                                '<span id="dr-grp-store-page"></span>' +
                                '<button type="button" data-gspage="next">&rsaquo;</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'messages') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-messages">' +
                    '<div class="dr-ms-head">' +
                        '<h1 class="dr-ms-title" id="dr-ms-title">Messages</h1>' +
                        '<button type="button" class="dr-ms-new" id="dr-ms-new" hidden>New Message</button>' +
                    '</div>' +
                    '<div class="dr-ms-tabs" id="dr-ms-tabs"></div>' +
                    '<div class="dr-ms-list" id="dr-ms-list"></div>' +
                    '<div class="dr-ms-detail" id="dr-ms-detail" hidden>' +
                        '<div class="dr-ms-detail-head">' +
                            '<button type="button" class="dr-ms-back" id="dr-ms-back">&lsaquo; Back to Messages</button>' +
                            '<div class="dr-ms-actions" id="dr-ms-actions"></div>' +
                        '</div>' +
                        '<h2 class="dr-ms-detail-subject" id="dr-ms-detail-subject"></h2>' +
                        '<div class="dr-ms-sender-row">' +
                            '<span class="dr-ms-avatar" id="dr-ms-detail-avatar"></span>' +
                            '<span class="dr-ms-body">' +
                                '<span class="dr-ms-sender" id="dr-ms-detail-sender"></span>' +
                                '<span class="dr-ms-date" id="dr-ms-detail-date"></span>' +
                            '</span>' +
                        '</div>' +
                        '<div class="dr-ms-detail-body" id="dr-ms-detail-body"></div>' +
                    '</div>' +
                    '<div class="dr-ms-compose" id="dr-ms-compose" hidden>' +
                        '<div class="dr-ms-compose-head">' +
                            '<button type="button" class="dr-ms-back" id="dr-ms-compose-back">&lsaquo; Back</button>' +
                            '<span class="dr-ms-compose-to" id="dr-ms-compose-to"></span>' +
                        '</div>' +
                        '<label class="dr-ms-compose-field">' +
                            '<span class="dr-ms-compose-label">Subject</span>' +
                            '<input type="text" class="dr-ms-compose-input" id="dr-ms-compose-subject"' +
                                ' maxlength="256" autocomplete="off" spellcheck="false" placeholder="Subject:">' +
                        '</label>' +
                        '<label class="dr-ms-compose-field">' +
                            '<span class="dr-ms-compose-label">Message</span>' +
                            '<textarea class="dr-ms-compose-input dr-ms-compose-text" id="dr-ms-compose-body"' +
                                ' maxlength="1000" rows="7" spellcheck="false" placeholder="Write your message..."></textarea>' +
                        '</label>' +
                        '<div class="dr-ms-compose-foot">' +
                            '<span class="dr-ms-compose-count" id="dr-ms-compose-count">0 / 1000</span>' +
                            '<button type="button" class="dr-ms-compose-send" id="dr-ms-compose-send">Send</button>' +
                        '</div>' +
                        '<p class="dr-ms-compose-note" id="dr-ms-compose-note" hidden></p>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'money') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-money">' +
                    '<div class="dr-money-head">' +
                        '<div class="dr-money-head-text">' +
                            '<h1 class="dr-money-title" id="dr-money-title">Transactions</h1>' +
                            '<p class="dr-money-sub" id="dr-money-sub"></p>' +
                        '</div>' +
                        '<div class="dr-money-open">' +
                            '<button type="button" class="dr-money-open-btn" id="dr-money-open-convert">Convert</button>' +
                            '<button type="button" class="dr-money-open-btn" id="dr-money-open-trade">Trade</button>' +
                        '</div>' +
                    '</div>' +
                    '<div class="dr-money-tabs" id="dr-money-tabs"></div>' +
                    '<div class="dr-money-filters" id="dr-money-filters"></div>' +
                    '<div class="dr-money-convert" id="dr-money-convert" hidden>' +
                        '<div class="dr-money-conv-card">' +
                            '<div class="dr-money-conv-head">' +
                                '<h2 class="dr-money-conv-title">Convert</h2>' +
                                '<span class="dr-money-conv-kind" id="dr-money-kind">Convert</span>' +
                            '</div>' +
                            '<label class="dr-money-conv-label">What I\'ll give</label>' +
                            '<div class="dr-money-give">' +
                                '<input type="text" class="dr-money-input" id="dr-money-give" inputmode="decimal"' +
                                ' placeholder="0" autocomplete="off" spellcheck="false">' +
                                '<select class="dr-money-select" id="dr-money-unit"></select>' +
                            '</div>' +
                            '<label class="dr-money-conv-label">What I\'ll get</label>' +
                            '<div class="dr-money-get">' +
                                '<span class="icon-nav-robux"></span><span id="dr-money-get">-</span>' +
                            '</div>' +
                            '<p class="dr-money-note" id="dr-money-note"></p>' +
                            '<div class="dr-money-conv-actions">' +
                                '<button type="button" class="dr-money-conv-btn" id="dr-money-convert-btn">Convert</button>' +
                                '<button type="button" class="dr-money-cancel-btn" id="dr-money-cancel-btn">Cancel</button>' +
                            '</div>' +
                            '<p class="dr-money-status" id="dr-money-status"></p>' +
                        '</div>' +
                        '<div class="dr-money-market">' +
                            '<h3 class="dr-money-mkt-title">Market</h3>' +
                            '<div class="dr-money-mkt" id="dr-money-mkt"></div>' +
                            '<div class="dr-money-tickets" id="dr-money-tickets"></div>' +
                            '<div class="dr-money-open-wrap">' +
                                '<p class="dr-money-open" id="dr-money-open"></p>' +
                                '<div class="dr-money-pager" id="dr-money-pager" hidden>' +
                                    '<button type="button" data-mpage="First">First</button>' +
                                    '<button type="button" data-mpage="Previous">Previous</button>' +
                                    '<button type="button" data-mpage="Next">Next</button>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="dr-money-card">' +
                        '<div class="dr-money-scroll">' +
                            '<table class="dr-money-table">' +
                                '<thead id="dr-money-head"></thead>' +
                                '<tbody id="dr-money-body"></tbody>' +
                            '</table>' +
                        '</div>' +
                        '<p class="dr-money-empty" id="dr-money-empty" hidden>No transactions here yet.</p>' +
                        '<div class="dr-money-foot">' +
                            '<span class="dr-money-total" id="dr-money-total" hidden></span>' +
                            '<button type="button" class="dr-money-more" id="dr-money-more" hidden>Load More</button>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'report') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-rep">' +
                    '<h1 class="dr-rep-title" id="dr-rep-title">Report Abuse</h1>' +
                    '<div class="dr-rep-card">' +
                        '<div id="dr-rep-form">' +
                        '<div class="dr-rep-target">' +
                            '<img class="dr-rep-ava" id="dr-rep-ava" alt="" width="56" height="56" hidden>' +
                            '<div class="dr-rep-target-text">' +
                                '<h2 class="dr-rep-name" id="dr-rep-name"></h2>' +
                                '<p class="dr-rep-kind" id="dr-rep-kind"></p>' +
                            '</div>' +
                        '</div>' +
                        '<label class="dr-rep-label">Category</label>' +
                        '<select class="dr-rep-select" id="dr-rep-category"></select>' +
                        '<label class="dr-rep-label">Comment</label>' +
                        '<textarea class="dr-rep-textarea" id="dr-rep-comment" maxlength="500"' +
                            ' placeholder="Tell us what happened."></textarea>' +
                        '<p class="dr-rep-count" id="dr-rep-count">0/500</p>' +
                        '<div class="dr-rep-actions">' +
                            '<button type="button" class="dr-rep-cancel" id="dr-rep-cancel">Cancel</button>' +
                            '<button type="button" class="dr-rep-submit" id="dr-rep-submit" disabled>Submit</button>' +
                        '</div>' +
                        '</div>' +
                        '<div class="dr-rep-success" id="dr-rep-success" hidden>' +
                            '<span class="dr-rep-ok-icon">&#10003;</span>' +
                            '<h2 class="dr-rep-ok-title" id="dr-rep-ok-title">Thank you!</h2>' +
                            '<p class="dr-rep-ok-text" id="dr-rep-ok-text"></p>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'events') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-ev">' +
                    '<h1 class="dr-ev-title" id="dr-ev-title">Events</h1>' +
                    '<div class="dr-ev-list" id="dr-ev-list"></div>' +
                '</div>';
        }

        if (state.pageKind === 'payment') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-pay">' +
                    '<div class="dr-pay-head">' +
                        '<h1 class="dr-pay-title" id="dr-pay-title">Secure Payment</h1>' +

                    '</div>' +
                    '<div class="dr-pay-steps" id="dr-pay-steps"></div>' +
                    '<div class="dr-pay-grid">' +
                        '<section class="dr-pay-left">' +
                            '<div class="dr-pay-item">' +
                                '<span class="dr-pay-item-icon" id="dr-pay-item-icon">R$</span>' +
                                '<div class="dr-pay-item-text">' +
                                    '<div class="dr-pay-item-name" id="dr-pay-item-name"></div>' +
                                    '<div class="dr-pay-item-price" id="dr-pay-item-price"></div>' +
                                    '<div class="dr-pay-item-note" id="dr-pay-item-note"></div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="dr-pay-upsell" id="dr-pay-upsell-wrap" hidden>' +
                                '<p class="dr-pay-upsell-title">Add additional donation items to your purchase:</p>' +
                                '<div id="dr-pay-upsell"></div>' +
                            '</div>' +
                            '<div class="dr-pay-totals" id="dr-pay-totals"></div>' +
                        '</section>' +
                        '<aside class="dr-pay-right" id="dr-pay-right"></aside>' +
                    '</div>' +
                    '<p class="dr-pay-status" id="dr-pay-status"></p>' +
                '</div>';
        }

        if (state.pageKind === 'donations') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-don">' +
                    '<div class="dr-don-grid">' +
                        '<div class="dr-don-main">' +
                            '<section class="dr-don-hero">' +
                                '<h1 class="dr-don-title" id="dr-don-title">Buy HEXBUX</h1>' +
                                '<p class="dr-don-sub" id="dr-don-sub"></p>' +
                            '</section>' +
                            '<div class="dr-don-plans" id="dr-don-plans"></div>' +
                            '<section class="dr-don-how">' +
                                '<h2 class="dr-don-how-title" id="dr-don-how-title">Showcase &amp; How It Works</h2>' +
                                '<ol class="dr-don-steps" id="dr-don-steps"></ol>' +
                                '<img class="dr-don-showcase" id="dr-don-showcase" alt="Hexium reward showcase" hidden>' +
                            '</section>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'premium') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-premium">' +
                    '<section class="dr-prem-hero">' +
                        '<span class="dr-prem-badge">Hexium Premium</span>' +
                        '<h1 class="dr-prem-title" id="dr-prem-title">Hexium Premium</h1>' +
                        '<p class="dr-prem-sub" id="dr-prem-sub"></p>' +
                        '<p class="dr-prem-req" id="dr-prem-req"></p>' +
                        '<p class="dr-prem-status" id="dr-prem-status"></p>' +
                    '</section>' +
                    '<div class="dr-prem-plans" id="dr-prem-plans"></div>' +
                    '<section class="dr-prem-perks-card">' +
                        '<h2 class="dr-prem-perks-title">Perks</h2>' +
                        '<div class="dr-prem-perks" id="dr-prem-perks"></div>' +
                    '</section>' +
                '</div>';
        }

        if (state.pageKind === 'tos') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-tos">' +
                    '<div class="dr-tos-tabs">' +
                        '<button type="button" class="dr-tos-tab" data-tostab="hexium">' +
                            'Hexium Terms &amp; Services</button>' +
                        '<button type="button" class="dr-tos-tab" data-tostab="draco">' +
                            'Draco\'s Hexium Terms &amp; Services</button>' +
                    '</div>' +
                    '<h1 class="dr-tos-title" id="dr-tos-title">Terms of Service</h1>' +
                    '<p class="dr-tos-intro" id="dr-tos-intro"></p>' +
                    '<div class="dr-tos-list" id="dr-tos-list"></div>' +
                '</div>';
        }

        if (state.pageKind === 'promocodes') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-promo">' +
                    '<div class="dr-promo-grid">' +
                        '<div class="dr-promo-card">' +
                            '<h1 class="dr-promo-title" id="dr-promo-title">Redeem Hexium Codes</h1>' +
                            '<p class="dr-promo-sub" id="dr-promo-sub"></p>' +
                            '<form class="dr-promo-form" id="dr-promo-form" novalidate>' +
                                '<label class="dr-promo-label" id="dr-promo-label" for="dr-promo-input">Code</label>' +
                                '<input id="dr-promo-input" class="dr-promo-input" type="text" placeholder="FREENGNGON"' +
                                    ' maxlength="64" autocomplete="off" spellcheck="false">' +
                                '<div class="dr-promo-terms-row">' +
                                    '<input type="checkbox" id="dr-promo-check" class="dr-promo-check" checked>' +
                                    '<label class="dr-promo-terms" id="dr-promo-terms" for="dr-promo-check"></label>' +
                                '</div>' +
                                '<button type="submit" id="dr-promo-redeem" class="dr-promo-btn" disabled>Redeem</button>' +
                                '<p class="dr-promo-status" id="dr-promo-status" hidden></p>' +
                            '</form>' +
                        '</div>' +
                        '<aside class="dr-promo-aside">' +
                            '<h2 class="dr-promo-aside-title" id="dr-promo-aside-title">Additional Information</h2>' +
                            '<ul class="dr-promo-help" id="dr-promo-help"></ul>' +
                            '<img class="dr-promo-img" id="dr-promo-img" alt="Hexium Gamecards" hidden>' +
                        '</aside>' +
                    '</div>' +
                '</div>';
        }

        if (state.pageKind === 'countertrade') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-counterpage">' +
                    '<div class="dr-ct-head">' +
                        '<button type="button" class="dr-ct-back" id="dr-ct-back">&lsaquo; Back to Trades List</button>' +
                        '<h1 class="dr-ct-title" id="dr-ct-title">Counter Trade</h1>' +
                    '</div>' +
                    '<div class="dr-ct-body">' +
                        '<div class="dr-ct-inventories" id="dr-ct-inventories"></div>' +
                        '<aside class="dr-ct-panels" id="dr-ct-panels"></aside>' +
                    '</div>' +
                    '<div class="dr-ct-diff" id="dr-ct-diff" hidden></div>' +
                    '<button type="button" class="dr-buy dr-ct-offerbtn" id="dr-ct-offer">Make Offer</button>' +
                '</div>';
        }

        if (state.pageKind === 'trade') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-tradepage">' +
                    '<aside class="dr-pcard dr-tr-side">' +
                        '<div class="dr-tr-sidehead">' +
                            '<span class="dr-tr-side-title">TRADES</span>' +
                            '<button type="button" class="dr-tr-chip" id="dr-tr-filter"' +
                                ' aria-haspopup="listbox" aria-expanded="false">' +
                                '<span id="dr-tr-filter-label">Inbound</span>' +
                                '<span class="dr-tr-caret" aria-hidden="true"></span>' +
                            '</button>' +
                            '<div class="dr-tr-filter-menu" id="dr-tr-filter-menu" hidden></div>' +
                        '</div>' +
                        '<a class="dr-tr-help" href="/help">How do I trade?</a>' +
                        '<div class="dr-tr-rows" id="dr-tr-rows"></div>' +
                    '</aside>' +
                    '<main class="dr-pcard dr-tr-main">' +
                        '<h1 class="dr-tr-title" id="dr-tr-title">Trades</h1>' +
                        '<p class="dr-tr-expires" id="dr-tr-expires"></p>' +
                        '<div id="dr-tr-detail"></div>' +
                        '<div class="dr-tr-actions" id="dr-tr-actions"></div>' +
                    '</main>' +
                '</div>';
        }

        if (state.pageKind === 'gamedetail') {
            return '' +
                '<div class="dr-center-wrapper dr-wide dr-gamepage">' +
                    '<div class="dr-gd-hero">' +
                        '<div class="dr-gd-thumb">' +
                            '<img id="dr-gd-img" src="" alt="">' +
                            '<div class="dr-gd-thumbs" id="dr-gd-thumbs" hidden></div>' +
                        '</div>' +
                        '<div class="dr-gd-info">' +
                            '<h1 class="dr-gd-title" id="dr-gd-title">Game</h1>' +
                            '<p class="dr-gd-creator" id="dr-gd-creator"></p>' +
                            '<div class="dr-gd-actions">' +
                                '<button type="button" class="dr-buy dr-gd-playbtn" id="dr-gd-play">' +
                                    '<svg class="dr-gd-playicon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' +
                                    '<span>Play</span>' +
                                '</button>' +
                            '</div>' +
                            '<div class="dr-gd-meta">' +
                                '<button type="button" class="dr-gd-ghost" id="dr-gd-fav" hidden>' +
                                    '<svg class="dr-gd-ghost-icon" viewBox="0 0 24 24"><path d="M12 17.3l-6.2 3.7 1.7-7L2 9.2l7.2-.6L12 2l2.8 6.6 7.2.6-5.5 4.8 1.7 7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
                                    '<span>Favorite</span>' +
                                '</button>' +
                                '<button type="button" class="dr-gd-ghost" id="dr-gd-follow" hidden>' +
                                    '<svg class="dr-gd-ghost-icon" viewBox="0 0 24 24"><path d="M12 3a5 5 0 0 1 5 5v4l2 3H5l2-3V8a5 5 0 0 1 5-5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 18a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
                                    '<span>Follow</span>' +
                                '</button>' +
                                '<div class="dr-gd-votes">' +
                                '<button type="button" class="dr-gd-vote" id="dr-gd-up" title="Like">' +
                                    '<svg viewBox="0 0 24 24"><path d="M2 21h3V9H2v12zm20-10a2 2 0 0 0-2-2h-5.3l.9-4.4.1-.7a1.5 1.5 0 0 0-.4-1L14 2 8.6 8.6A2 2 0 0 0 8 10v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2l1-7v-1z" fill="currentColor"/></svg>' +
                                '</button>' +
                                '<div class="dr-gd-votebar"><div class="dr-gd-votefill" id="dr-gd-votefill"></div></div>' +
                                '<button type="button" class="dr-gd-vote" id="dr-gd-down" title="Dislike">' +
                                    '<svg viewBox="0 0 24 24"><path d="M22 3h-3v12h3V3zM2 13a2 2 0 0 0 2 2h5.3l-.9 4.4-.1.7a1.5 1.5 0 0 0 .4 1L10 22l5.4-6.6A2 2 0 0 0 16 14V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2l-1 7v1z" fill="currentColor"/></svg>' +
                                '</button>' +
                                '<span class="dr-gd-votecounts" id="dr-gd-votecounts"></span>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-gd-tabs" id="dr-gd-tabs"></div>' +

                    '<div class="dr-pcard dr-gd-about" id="dr-gd-about">' +
                        '<pre class="dr-gd-desc" id="dr-gd-desc"></pre>' +
                        '<div class="dr-gd-stats" id="dr-gd-stats"></div>' +
                        '<p class="dr-gd-vip" id="dr-gd-vip"></p>' +
                        '<div class="dr-gd-report" id="dr-gd-report" hidden>' +
                            '<a class="dr-gd-report-link" id="dr-gd-report-link" href="#">Report Abuse</a>' +
                        '</div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-gd-store" hidden>' +
                        '<div class="dr-pcard-title">PASSES FOR THIS GAME</div>' +
                        '<div class="dr-gd-passes" id="dr-gd-passes"></div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-gd-servers" hidden>' +
                        '<div class="dr-pcard-title">SERVERS</div>' +
                        '<div class="dr-gd-serverlist" id="dr-gd-serverlist"></div>' +
                    '</div>' +

                    '<div class="dr-pcard" id="dr-gd-recs-wrap" hidden>' +
                        '<div class="dr-pcard-title">RECOMMENDED GAMES</div>' +
                        '<div class="dr-it-recs" id="dr-gd-recs"></div>' +
                    '</div>' +
                '</div>';
        }

        return '' +
            '<div class="dr-center-wrapper">' +
                '<div class="dr-center-greeting" id="dr-greeting">' +
                    '<img id="dr-avatar-lg" class="dr-avatar-lg" alt="Profile" hidden>' +
                    '<div id="dr-avatar-lg-fb" class="dr-avatar-lg dr-head-fb" hidden>?</div>' +
                    '<h1 id="dr-greeting-text">Hello</h1>' +
                    '<img id="dr-greeting-verified" class="dr-verified-tick dr-verified-big" src="/verified.svg" alt="Verified" hidden>' +
                '</div>' +

                '<div class="dr-section-container" id="dr-sec-friends" hidden>' +
                    '<div class="dr-section-head">' +
                        '<div class="dr-section-header" id="dr-friends-total">FRIENDS</div>' +
                        '<a class="dr-see-more" id="dr-friends-seeall" href="' + esc(BASE + '/friends') + '">See All</a>' +
                    '</div>' +
                    '<div class="dr-horizontal-scroll" id="dr-friends-list"></div>' +
                '</div>' +

                '<div class="dr-section-container" id="dr-sec-continue" hidden>' +
                    '<div class="dr-section-header">CONTINUE PLAYING</div>' +
                    '<div class="dr-horizontal-scroll" id="dr-continue-list"></div>' +
                '</div>' +

                '<div class="dr-section-container" id="dr-sec-popular" hidden>' +
                    '<div class="dr-section-header">POPULAR GAMES</div>' +
                    '<div class="dr-horizontal-scroll" id="dr-popular-list"></div>' +
                '</div>' +
            '</div>';
    }

    function adoptInto(host, node) {
        if (!host || !node || node.nodeType !== 1) return false;
        if (node.parentElement === host) return true;
        if (!node.__drHome) {
            node.__drHome = { parent: node.parentElement, next: node.nextSibling };
            node.setAttribute('data-dr-adopted', '1');
        }
        try { host.appendChild(node); } catch (e) { return false; }
        return true;
    }

    function releaseAdoptedNodes() {
        const nodes = document.querySelectorAll('[data-dr-adopted]');
        for (let i = 0; i < nodes.length; i += 1) {
            const node = nodes[i];
            const home = node.__drHome;
            node.removeAttribute('data-dr-adopted');
            if (!home || !home.parent || !home.parent.isConnected) {
                try { node.remove(); } catch (e) { }
                continue;
            }
            try {
                const next = home.next && home.next.parentNode === home.parent ? home.next : null;
                home.parent.insertBefore(node, next);
            } catch (e) { }
        }
    }

    function buildOverlay() {
        releaseAdoptedNodes();
        document.querySelectorAll('#' + ID).forEach((old) => {
            try { old.remove(); } catch (e) { }
        });
        document.querySelectorAll('img.dr-logo, .dr-sidebar, .dr-top-bar').forEach((stray) => {
            if (!stray.closest('#' + ID)) { try { stray.remove(); } catch (e) { } }
        });

        const screen = document.createElement('div');
        screen.id = ID;
        screen.innerHTML = overlayCss() + contentMarkup() + '' +

            '<div style="position:absolute;inset:0;pointer-events:none;font-family:\'Segoe UI\',Tahoma,sans-serif;">' +
                '<div class="dr-top-bar">' +
                    '<div class="dr-left-section">' +
                        headerLogoMarkup() +
                        '<div class="dr-nav-buttons">' + navButtons() + '</div>' +
                        '<div class="dr-search-container">' +
                            '<div style="position:relative;display:flex;align-items:center;">' +
                                '<svg class="dr-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                                    '<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>' +
                                '</svg>' +
                                '<input id="dr-search" class="dr-search-input" type="search" name="search-bar" placeholder="Search" maxlength="120" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' +
                            '</div>' +
                            '<div id="dr-search-dropdown" class="dr-search-dropdown"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="dr-right-section">' +
                        '<div class="dr-top-right-box">' +
                            '<div class="dr-user" id="dr-user" role="link" tabindex="0" aria-label="Open your profile">' +
                                '<img id="dr-avatar-sm" class="dr-avatar-sm" alt="Profile" hidden>' +
                                '<span id="dr-avatar-sm-fb" class="dr-avatar-sm dr-head-fb" hidden>?</span>' +
                                '<span id="dr-user-name">@friend</span>' +
                                '<img id="dr-user-verified" class="dr-verified-tick" src="/verified.svg" alt="Verified" hidden>' +
                            '</div>' +
                            '<a id="dr-robux" class="dr-money" href="' + BASE + '/My/Money.aspx" data-found="0" title="Robux">' +
                                '<span class="icon-nav-robux"></span>' +
                                '<span class="dr-money-amount" id="dr-robux-amount">-</span>' +
                            '</a>' +
                            '<a id="dr-tix" class="dr-money" href="' + BASE + '/My/Money.aspx" data-found="0" title="Tickets">' +
                                '<span class="icon-nav-tix"></span>' +
                                '<span class="dr-money-amount" id="dr-tix-amount">-</span>' +
                            '</a>' +
                            '<div class="dr-gear" id="dr-settings">' +
                                '<span class="icon-nav-settings"></span>' +
                                '<div class="dr-settings-menu" id="dr-settings-menu">' +
                                    '<a href="' + BASE + '/My/Account">Settings</a>' +
                                    '<a href="' + BASE + '/My/Money.aspx" id="dr-transactions">Transactions</a>' +
                                    '<a href="/authentication/logout">Logout</a>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +

                '<div class="dr-top-shade"></div>' +
                '<div class="dr-sidebar">' + sidebarMarkup(state.pageKind) + '</div>' +

                '<div class="dr-toast" id="dr-toast" hidden role="status">' +
                    '<span class="dr-toast-dot"></span>' +
                    '<span class="dr-toast-text" id="dr-toast-text"></span>' +
                '</div>' +

                '<div class="dr-donwarn" id="dr-donwarn" hidden>' +
                    '<div class="dr-donwarn-backdrop" id="dr-donwarn-backdrop"></div>' +
                    '<div class="dr-donwarn-card" role="alertdialog" aria-modal="true" aria-labelledby="dr-donwarn-title">' +
                        '<h3 class="dr-donwarn-title" id="dr-donwarn-title">Before you pay</h3>' +
                        '<p class="dr-donwarn-text">All purchases on this page are processed directly by Hexium. ' +
                            'Draco\'s Hexium Extension does not process, log or store donations, payment details ' +
                            'or transaction IDs. Always verify the payment address on the official Hexium ' +
                            'checkout: if funds are sent to an incorrect Bitcoin or crypto address, they are ' +
                            'lost and Draco\'s Hexium cannot recover them. The extension will never change or ' +
                            'replace a payment address. Please double-check every detail before confirming ' +
                            'a purchase.</p>' +
                        '<label class="dr-donwarn-never">' +
                            '<input type="checkbox" id="dr-donwarn-never">' +
                            '<span>Don\'t show this again</span>' +
                        '</label>' +
                        '<div class="dr-donwarn-actions">' +
                            '<button type="button" class="dr-donwarn-ok" id="dr-donwarn-agree">Agreed</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +

                '<div class="dr-accept" id="dr-accept-modal" hidden>' +
                    '<div class="dr-accept-backdrop" id="dr-accept-backdrop"></div>' +
                    '<div class="dr-accept-card" role="dialog" aria-modal="true" aria-labelledby="dr-accept-title">' +
                        '<h3 class="dr-accept-title" id="dr-accept-title">Accept Request</h3>' +
                        '<p class="dr-accept-q" id="dr-accept-q">Are you sure you want to accept this trade?</p>' +
                        '<div class="dr-accept-actions">' +
                            '<button type="button" class="dr-accept-cancel" id="dr-accept-cancel">Cancel</button>' +
                            '<button type="button" class="dr-accept-ok" id="dr-accept-ok">Accept</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="dr-guard" id="dr-guard-modal" hidden>' +
                    '<div class="dr-guard-backdrop" id="dr-guard-backdrop"></div>' +
                    '<div class="dr-guard-card" role="alertdialog" aria-modal="true">' +
                        '<h3 class="dr-guard-title" id="dr-guard-head">Hold up</h3>' +
                        '<p class="dr-guard-body" id="dr-guard-body"></p>' +
                        '<div class="dr-guard-actions">' +
                            '<button type="button" class="dr-guard-cancel" id="dr-guard-cancel">Cancel</button>' +
                            '<button type="button" class="dr-guard-anyway" id="dr-guard-anyway">Accept anyway</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +

            '<div class="dr-modal" id="dr-rap-modal" hidden>' +
                '<div class="dr-modal-backdrop" data-close="1"></div>' +
                '<div class="dr-modal-panel" role="dialog" aria-modal="true" aria-label="Limited items">' +
                    '<div class="dr-modal-head">' +
                        '<div>' +
                            '<h3 class="dr-modal-title" id="dr-rap-title">Limiteds</h3>' +
                            '<span class="dr-rap-badge" id="dr-rap-total">RAP: R$ 0</span>' +
                        '</div>' +
                        '<button type="button" class="dr-modal-close" data-close="1" aria-label="Close">&times;</button>' +
                    '</div>' +
                    '<div class="dr-modal-stats" id="dr-rap-stats"></div>' +
                    '<div class="dr-modal-controls">' +
                        '<input type="text" class="dr-modal-search" id="dr-rap-search" placeholder="Search limited items..." autocomplete="off">' +
                        '<select class="dr-modal-sort" id="dr-rap-sort">' +
                            '<option value="rap-desc">RAP: High to Low</option>' +
                            '<option value="rap-asc">RAP: Low to High</option>' +
                            '<option value="name-asc">Name: A to Z</option>' +
                            '<option value="serial-asc">Serial Number</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="dr-modal-body"><div class="dr-modal-grid" id="dr-rap-grid"></div></div>' +
                '</div>' +
            '</div>' +

            '<div class="dr-modal" id="dr-report-modal" hidden>' +
                '<div class="dr-modal-backdrop" data-report-close="1"></div>' +
                '<div class="dr-modal-panel dr-report-panel" role="dialog" aria-modal="true" aria-label="Report a bug">' +
                    '<div class="dr-modal-head">' +
                        '<div>' +
                            '<h3 class="dr-modal-title">Report a bug</h3>' +
                        '</div>' +
                        '<button type="button" class="dr-modal-close" data-report-close="1" aria-label="Close">&times;</button>' +
                    '</div>' +
                    '<div class="dr-report-body">' +
                        '<div class="dr-report-meta" id="dr-report-meta"></div>' +
                        '<div class="dr-report-grid">' +
                            '<label class="dr-report-field">' +
                                '<span class="dr-report-label">Where</span>' +
                                '<select class="dr-report-input" id="dr-report-where"></select>' +
                            '</label>' +
                            '<label class="dr-report-field">' +
                                '<span class="dr-report-label">How bad</span>' +
                                '<select class="dr-report-input" id="dr-report-severity"></select>' +
                            '</label>' +
                        '</div>' +
                        '<label class="dr-report-field">' +
                            '<span class="dr-report-label">What happened?</span>' +
                            '<textarea class="dr-report-text" id="dr-report-text" rows="4" spellcheck="false"' +
                                ' placeholder="What did you click, what broke?"></textarea>' +
                        '</label>' +
                        '<label class="dr-report-field">' +
                            '<span class="dr-report-label">What did you expect? (optional)</span>' +
                            '<input type="text" class="dr-report-input" id="dr-report-expected" maxlength="300"' +
                                ' placeholder="e.g. the tile should open the game" spellcheck="false">' +
                        '</label>' +
                        '<div class="dr-report-diagbox">' +
                            '<div class="dr-report-diaghead">' +
                                '<span class="dr-report-label">Diagnostics</span>' +
                                '<span class="dr-report-diagcount" id="dr-report-count"></span>' +
                            '</div>' +
                            '<pre class="dr-report-diag" id="dr-report-diag"></pre>' +
                        '</div>' +
                        '<div class="dr-report-actions">' +
                            '<button type="button" class="dr-report-send" id="dr-report-send">Send Report</button>' +
                            '<span class="dr-report-note" id="dr-report-note" hidden></span>' +
                        '</div>' +
                        '<p class="dr-report-hint" id="dr-report-hint"></p>' +
                    '</div>' +
                '</div>' +
            '</div>';

        Object.assign(screen.style, {
            position: 'fixed', inset: '0', width: '100vw', height: '100vh',
            background: '#000', zIndex: '99999999', userSelect: 'none', display: 'block',
        });

        document.body.appendChild(screen);
        run.overlay = screen;

        /* Paint the shell at once: the grey cover is lifted in the same tick, so
           there is no black frame and no fade to wait through. */
        screen.classList.add('dr-in');

        try { if (typeof bgEarlyLook === 'function') bgEarlyLook(); } catch (e) { }

        if (typeof applyAccent === 'function') applyAccent();

        document.documentElement.classList.add('dr-scroll-locked');

        Object.keys(STATIC_LINKS).forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.setAttribute('href', STATIC_LINKS[id]);
        });

        wireOverlay(screen);

        try { if (typeof bgRestore === 'function') bgRestore(); } catch (e) { }
        document.removeEventListener('keydown', onEscape);
        document.addEventListener('keydown', onEscape);
        renderIdentity();
        renderCounts();
        renderFriends();
        renderGames();
        renderMoney();

        if (typeof logsOn === 'function' && logsOn()) {
            logEvent('overlay built: ' + (state.pageKind || 'none'));
            mountLogs();
        }

        if (CFG.debug) {
            const dbgPanel = document.createElement('div');
            dbgPanel.id = 'dr-debug-panel';
            dbgPanel.className = 'dr-debug';
            dbgPanel.hidden = true;
            screen.appendChild(dbgPanel);
        }
    }