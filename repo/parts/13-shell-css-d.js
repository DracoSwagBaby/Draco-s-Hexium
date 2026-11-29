/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}
    function overlayCssD() {
        return '' +
            '#' + ID + ' .dr-grp-join {' +
                'display: flex; align-items: center; gap: 8px; flex-wrap: wrap;' +
                'margin-left: auto; align-self: flex-end; justify-content: flex-end; padding-bottom: 2px;' +
            '}' +
            '#' + ID + ' .dr-grp-join[hidden] { display: none; }' +
            '#' + ID + ' .dr-grp-join [class*="joinGroupBtnContainer"] {' +
                'display: flex; gap: 8px; order: 2;' +
                'margin: 0 !important; flex: 0 0 auto !important; width: auto !important;' +
                'align-self: auto !important; float: none !important; position: static !important;' +
            '}' +
            '#' + ID + ' .dr-grp-join button:not(.dr-grp-report) {' +
                'padding: 10px 20px !important; border-radius: 9px !important; border: 1px solid transparent !important;' +
                'background: var(--dr-accent, #5bc0de) !important; color: #08131a !important;' +
                'font-family: inherit !important; font-size: 12.5px !important; font-weight: 800 !important;' +
                'letter-spacing: .2px !important; cursor: pointer !important; transition: filter .15s ease !important;' +
            '}' +
            '#' + ID + ' .dr-grp-join button:not(.dr-grp-report):hover { filter: brightness(1.08) !important; }' +
            '#' + ID + ' .dr-grp-join button[disabled]:not(.dr-grp-report),' +
            '#' + ID + ' .dr-grp-join button[aria-disabled="true"]:not(.dr-grp-report),' +
            '#' + ID + ' .dr-grp-join button[class*="Disabled"]:not(.dr-grp-report),' +
            '#' + ID + ' .dr-grp-join button[class*="disabled"]:not(.dr-grp-report),' +
            '#' + ID + ' .dr-grp-join button[class*="CancelButton"]:not(.dr-grp-report) {' +
                'background: rgba(255,255,255,.06) !important; color: #8a919b !important;' +
                'border: 1px solid rgba(255,255,255,.12) !important; cursor: default !important;' +
                'filter: none !important; box-shadow: none !important;' +
            '}' +
            '#' + ID + ' .dr-grp-join button[disabled]:not(.dr-grp-report):hover,' +
            '#' + ID + ' .dr-grp-join button[class*="Disabled"]:not(.dr-grp-report):hover,' +
            '#' + ID + ' .dr-grp-join button[class*="CancelButton"]:not(.dr-grp-report):hover {' +
                'filter: none !important; background: rgba(255,255,255,.06) !important;' +
            '}' +
            '#' + ID + ' .dr-grp-report {' +
                'order: 1; margin: 0 !important; padding: 10px 18px !important; border-radius: 9px !important;' +
                'background: #0d0f13 !important; border: 1px solid #e03131 !important; color: #fff !important;' +
                'font-family: inherit !important; font-size: 12.5px !important; font-weight: 800 !important;' +
                'letter-spacing: .2px !important; cursor: pointer !important;' +
                'transition: background .15s ease, border-color .15s ease !important;' +
            '}' +
            '#' + ID + ' .dr-grp-report:hover {' +
                'background: rgba(224,49,49,.14) !important; border-color: #ff5a5a !important;' +
            '}' +
            '#' + ID + ' .dr-grp-report[hidden] { display: none; }' +
            '#' + ID + ' .dr-grp-dots {' +
                'position: absolute; top: 12px; right: 14px; background: transparent; border: 0;' +
                'color: #9aa4ad; font-size: 20px; font-weight: 800; line-height: 1; cursor: pointer;' +
                'font-family: inherit; padding: 2px 6px; border-radius: 6px;' +
            '}' +
            '#' + ID + ' .dr-grp-dots:hover { color: #fff; background: rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-grp-menu {' +
                'position: absolute; top: 42px; right: 14px; z-index: 6; min-width: 176px;' +
                'display: flex; flex-direction: column; gap: 2px; padding: 6px;' +
                'background: #101216; border: 1px solid rgba(255,255,255,.12); border-radius: 10px;' +
                'box-shadow: 0 16px 34px rgba(0,0,0,.55);' +
            '}' +
            '#' + ID + ' .dr-grp-menu[hidden] { display: none; }' +
            '#' + ID + ' .dr-grp-menu button {' +
                'text-align: left; padding: 9px 10px; border: 0; border-radius: 7px; background: transparent;' +
                'color: #dfe6ef; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-grp-menu button:hover { background: rgba(255,255,255,.07); }' +
            '#' + ID + ' .dr-grp-menu button[hidden] { display: none; }' +
            '#' + ID + ' #dr-grp-leave { color: #ff8a8a; }' +
            '#' + ID + ' .dr-grp-menu-note { margin: 4px 8px; font-size: 11.5px; color: #8b97ab; font-weight: 600; }' +
            '#' + ID + ' .dr-grp-menu-note[hidden] { display: none; }' +
            '#' + ID + ' .dr-grp-join #dr-grp-join-btn { order: 2; }' +
            '#' + ID + ' .dr-grp-join #dr-grp-join-btn[hidden] { display: none; }' +
            '#' + ID + ' .dr-grp-stat {' +
                'background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 8px; padding: 8px 14px; min-width: 90px;' +
            '}' +
            '#' + ID + ' .dr-grp-stat-label { display: block; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: #8a919b; font-weight: 700; }' +
            '#' + ID + ' .dr-grp-stat-value { font-size: 15px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-grp-tabs { display: flex; gap: 8px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-grp-tab {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.14); color: #8a919b;' +
                'padding: 10px 22px; border-radius: 8px; font-size: 13px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-grp-tab:hover { color: #fff; border-color: rgba(255,255,255,.3); }' +
            '#' + ID + ' .dr-grp-tab-on { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10); }' +
            '#' + ID + ' .dr-grp-about { padding: 16px; display: flex; flex-direction: column; gap: 16px; }' +
            '#' + ID + ' .dr-grp-shout-wrap { border-bottom: 1px solid rgba(255,255,255,.06); padding-bottom: 14px; }' +
            '#' + ID + ' .dr-grp-shout { display: flex; gap: 10px; margin-top: 10px; }' +
            '#' + ID + ' .dr-grp-shout-av { width: 40px; height: 40px; flex-shrink: 0; }' +
            '#' + ID + ' .dr-grp-shout-av img, #' + ID + ' .dr-grp-shout-av .dr-grp-member-fb {' +
                'width: 40px; height: 40px; border-radius: 50%; object-fit: cover; background: #0d0d10;' +
                'border: 1px solid rgba(255,255,255,.1); display: flex; align-items: center;' +
                'justify-content: center; color: var(--dr-accent, #5bc0de); font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-grp-shout-main { flex: 1; min-width: 0; }' +
            '#' + ID + ' .dr-grp-shout-top { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-grp-shout-name { font-size: 12px; font-weight: 800; color: var(--dr-accent, #5bc0de); text-decoration: none; }' +
            '#' + ID + ' .dr-grp-shout-date { font-size: 10px; color: #8a919b; }' +
            '#' + ID + ' .dr-grp-shout-body { font-size: 13px; color: #e6e6e6; margin: 3px 0 0; white-space: pre-wrap; word-break: break-word; }' +
            '#' + ID + ' .dr-grp-panel { padding: 16px; }' +
            '#' + ID + ' .dr-grp-games { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }' +
            '#' + ID + ' .dr-grp-game {' +
                'display: flex; flex-direction: column; gap: 4px; text-decoration: none;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 10px; padding: 8px; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-grp-game:hover { border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-grp-game-img img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 8px; display: block; }' +
            '#' + ID + ' .dr-grp-game-name { font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-grp-game-visits { font-size: 11px; color: #8a919b; }' +
            '#' + ID + ' .dr-grp-store { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }' +
            '#' + ID + ' .dr-grp-storecard {' +
                'display: flex; flex-direction: column; gap: 4px; text-decoration: none; padding: 8px;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05); border-radius: 10px; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-grp-storecard:hover { border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-grp-store-img img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-grp-store-name { font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-grp-store-price { display: flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 800; color: #7fe3a1; }' +
            '#' + ID + ' .dr-grp-store-sales { font-size: 10px; color: #8a919b; }' +
            '#' + ID + ' .dr-grp-seeall { font-size: 11px; font-weight: 700; color: var(--dr-accent, #5bc0de); text-decoration: none; }' +
            '#' + ID + ' .dr-grp-seeall:hover { text-decoration: underline; }' +
            '#' + ID + ' .dr-grp-desc { font-size: 13px; line-height: 1.6; color: #c7ced4; margin: 8px 0 0; white-space: pre-wrap; font-family: inherit; }' +
            '#' + ID + ' .dr-grp-section { border-top: 1px solid rgba(255,255,255,.06); padding-top: 14px; }' +
            '#' + ID + ' .dr-grp-section-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }' +
            '#' + ID + ' .dr-grp-role {' +
                'font-size: 11px; font-weight: 700; color: #c7ced4; background: rgba(255,255,255,.06);' +
                'border: 1px solid rgba(255,255,255,.12); border-radius: 6px; padding: 4px 8px;' +
            '}' +
            '#' + ID + ' .dr-grp-members { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 10px; }' +
            '#' + ID + ' .dr-grp-member { display: flex; flex-direction: column; align-items: center; gap: 5px; text-decoration: none; }' +
            '#' + ID + ' .dr-grp-member > img, #' + ID + ' .dr-grp-member > .dr-grp-member-fb {' +
                'width: 64px; height: 64px; border-radius: 50%; object-fit: cover; background: #0d0d10;' +
                'border: 1px solid rgba(255,255,255,.1); display: flex; align-items: center;' +
                'justify-content: center; color: var(--dr-accent, #5bc0de); font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-grp-member:hover img { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-grp-member-name {' +
                'font-size: 11px; font-weight: 700; color: #c7ced4; max-width: 100%;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
                'display: inline-flex; align-items: center; justify-content: center; gap: 3px;' +
            '}' +
            '#' + ID + ' .dr-grp-verified { width: 20px; height: 20px; margin-left: 6px; vertical-align: middle; }' +
            '#' + ID + ' .dr-grp-member-name .dr-grp-member-verified, #' + ID + ' .dr-grp-post-name .dr-grp-member-verified {' +
                'width: 11px !important; height: 11px !important; margin: 0; flex: 0 0 auto;' +
                'border: none !important; border-radius: 0 !important; object-fit: contain; display: inline-block;' +
            '}' +
            '#' + ID + ' .dr-grp-posts { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }' +
            '#' + ID + ' .dr-grp-post {' +
                'display: flex; gap: 10px; padding: 10px; border-radius: 10px;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-grp-post-av { width: 38px; height: 38px; flex-shrink: 0; }' +
            '#' + ID + ' .dr-grp-post-av img, #' + ID + ' .dr-grp-post-av .dr-grp-member-fb {' +
                'width: 38px; height: 38px; border-radius: 50%; object-fit: cover; background: #0d0d10;' +
                'border: 1px solid rgba(255,255,255,.1); display: flex; align-items: center;' +
                'justify-content: center; color: var(--dr-accent, #5bc0de); font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-grp-post-main { flex: 1; min-width: 0; }' +
            '#' + ID + ' .dr-grp-post-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 2px; }' +
            '#' + ID + ' .dr-grp-post-name {' +
                'font-size: 12px; font-weight: 800; color: var(--dr-accent, #5bc0de); text-decoration: none;' +
                'display: inline-flex; align-items: center; gap: 3px;' +
            '}' +
            '#' + ID + ' .dr-grp-post-meta { font-size: 10px; color: #8a919b; }' +
            '#' + ID + ' .dr-grp-post-body { font-size: 13px; color: #e6e6e6; margin: 0; white-space: pre-wrap; word-break: break-word; }' +
            '#' + ID + ' .dr-grp-post-dots {' +
                'margin-left: auto; background: transparent; border: 1px solid transparent; border-radius: 6px;' +
                'color: #8a919b; font-size: 14px; font-weight: 800; line-height: 1; padding: 2px 6px;' +
                'cursor: pointer; font-family: inherit; transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-grp-post-dots:hover { color: var(--dr-accent, #5bc0de); border-color: rgba(var(--dr-accent-rgb),.4); }' +
            '#' + ID + ' .dr-grp-pager { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 12px; }' +
            '#' + ID + ' .dr-grp-pager button {' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); color: #c7ced4;' +
                'width: 30px; height: 28px; border-radius: 6px; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-grp-pager button:hover:not([disabled]) { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-grp-pager button[disabled] { opacity: .35; cursor: default; }' +
            '#' + ID + ' .dr-grp-pager span { font-size: 11px; color: #8a919b; }' +
            '#' + ID + ' .dr-grp-wallbox { display: flex; gap: 10px; align-items: flex-start; }' +
            '#' + ID + ' .dr-grp-wallbox textarea {' +
                'flex: 1; min-height: 70px; resize: vertical; background: rgba(0,0,0,.35);' +
                'border: 1px solid rgba(255,255,255,.12); border-radius: 10px; color: #e6e6e6;' +
                'font-family: inherit; font-size: 13px; padding: 10px 12px; outline: none;' +
            '}' +
            '#' + ID + ' .dr-grp-wallbox textarea:focus { border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.14); }' +
            '#' + ID + ' .dr-grp-wall-empty { font-size: 12px; color: #8a919b; margin: 10px 0 0; }' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-grouppage { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-grp-members { grid-template-columns: repeat(4, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-grp-store { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-grp-games { grid-template-columns: repeat(2, minmax(0, 1fr)); }' +
            '}' +

            '/* friends page */' +
            '#' + ID + ' .dr-friendspage { max-width: 980px; align-items: stretch; }' +
            '#' + ID + ' .dr-fr-main { padding: 20px; }' +
            '#' + ID + ' .dr-fr-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }' +
            '#' + ID + ' .dr-fr-title { font-size: 19px; font-weight: 800; color: #fff; margin: 0; letter-spacing: 1.2px; }' +
            '#' + ID + ' .dr-fr-count {' +
                'font-size: 11px; font-weight: 800; color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10);' +
                'border: 1px solid rgba(var(--dr-accent-rgb),.30); border-radius: 999px; padding: 2px 9px; letter-spacing: .5px;' +
            '}' +
            '#' + ID + ' .dr-fr-tabs {' +
                'display: flex; gap: 4px; background: rgba(0,0,0,.28); border: 1px solid rgba(255,255,255,.06);' +
                'border-radius: 10px; padding: 5px; margin: 0 0 16px;' +
            '}' +
            '#' + ID + ' .dr-fr-tab {' +
                'flex: 1; background: transparent; border: none; color: #8a919b; font-size: 12px; font-weight: 700;' +
                'padding: 8px 10px; border-radius: 7px; cursor: pointer; font-family: inherit;' +
                'letter-spacing: .2px; transition: color .15s ease, background .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-fr-tab:hover { color: #e6e6e6; background: rgba(255,255,255,.04); }' +
            '#' + ID + ' .dr-fr-tab-on {' +
                'color: #fff; background: rgba(var(--dr-accent-rgb),.14); box-shadow: inset 0 -2px 0 var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-fr-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }' +
            '#' + ID + ' .dr-fr-searchbar { margin: 4px 0 12px; }' +
            '#' + ID + ' .dr-fr-searchwrap {' +
                'display: flex; align-items: center; gap: 0; max-width: 420px;' +
                'background: #0a0a0c; border: 1px solid #222; border-radius: 10px; overflow: hidden;' +
                'transition: border-color .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-fr-searchwrap:focus-within {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.12);' +
            '}' +
            '#' + ID + ' .dr-fr-search {' +
                'flex: 1 1 auto; min-width: 0; background: transparent; border: 0; outline: none;' +
                'color: #e6e6e6; font-size: 13px; font-family: inherit; padding: 10px 12px;' +
            '}' +
            '#' + ID + ' .dr-fr-search::placeholder { color: #6b727c; }' +
            '#' + ID + ' .dr-fr-searchbtn {' +
                'flex: 0 0 auto; width: 40px; height: 38px; display: inline-flex; align-items: center;' +
                'justify-content: center; background: transparent; border: 0; border-left: 1px solid #222;' +
                'color: #8a919b; cursor: pointer; font-size: 14px; transition: color .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-fr-searchbtn:hover { color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.08); }' +
            '#' + ID + ' .dr-fr-avatar { display: block; width: 72px; height: 72px; position: relative; }' +
            '#' + ID + ' .dr-fr-avatar-on img {' +
                'border-color: rgba(2,183,87,.55); box-shadow: 0 0 0 2px rgba(2,183,87,.22);' +
            '}' +
            '#' + ID + ' .dr-fr-dot {' +
                'position: absolute; right: 0; bottom: 0; width: 13px; height: 13px; border-radius: 50%;' +
                'background: #02b757; border: 2px solid #141518;' +
            '}' +
            '#' + ID + ' .dr-fr-status {' +
                'font-size: 11px; font-weight: 700; color: #8a919b; margin-top: 2px;' +
            '}' +
            '#' + ID + ' .dr-fr-status-on { color: #02b757; }' +
            '#' + ID + ' .dr-fr-card {' +
                'display: flex; flex-direction: column; align-items: center; gap: 0; padding: 16px 14px 13px;' +
                'background: linear-gradient(180deg, rgba(255,255,255,.035), rgba(0,0,0,.26));' +
                'border: 1px solid rgba(255,255,255,.07); border-radius: 14px; text-align: center;' +
                'min-width: 0; transition: border-color .15s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-fr-card:hover { border-color: rgba(var(--dr-accent-rgb),.35); transform: translateY(-1px); }' +
            '#' + ID + ' .dr-fr-avatar { display: block; width: 72px; height: 72px; }' +
            '#' + ID + ' .dr-fr-avatar img, #' + ID + ' .dr-fr-fb {' +
                'width: 72px; height: 72px; border-radius: 12px; object-fit: cover; display: block;' +
                'background: #0d0d10; border: 1px solid rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-fr-fb {' +
                'display: flex; align-items: center; justify-content: center; color: var(--dr-accent, #5bc0de);' +
                'font-weight: 800; font-size: 24px;' +
            '}' +
            '#' + ID + ' .dr-fr-name {' +
                'margin-top: 9px; font-size: 12.5px; font-weight: 700; color: #fff; text-decoration: none;' +
                'max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-fr-actions { display: flex; gap: 7px; width: 100%; margin-top: 11px; }' +
            '#' + ID + ' .dr-fr-action {' +
                'flex: 1; height: 32px; border-radius: 7px; background: rgba(255,255,255,.04);' +
                'border: 1px solid rgba(255,255,255,.12); color: #c7ced4; font-weight: 700;' +
                'font-size: 11px; letter-spacing: .3px; cursor: pointer; font-family: inherit;' +
                'transition: background .15s ease, border-color .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-fr-action:hover { border-color: rgba(255,255,255,.3); color: #fff; }' +
            '#' + ID + ' .dr-fr-action-good {' +
                'background: var(--dr-accent, #5bc0de); border: 0; color: #08131a !important;' +
                'font-weight: 800;' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-fr-action-good:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-fr-action:focus-visible {' +
                'outline: 2px solid var(--dr-accent, #5bc0de); outline-offset: 2px;' +
            '}' +
            '#' + ID + ' .dr-fr-action-bad {' +
                'color: #ff7373; border-color: rgba(217,56,58,.35); background: rgba(217,56,58,.06);' +
            '}' +
            '#' + ID + ' .dr-fr-action-bad:hover { color: #ff9a9a; border-color: rgba(217,56,58,.6); background: rgba(217,56,58,.12); }' +
            '@media (max-width: 900px) {' +
                '#' + ID + ' .dr-fr-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }' +
            '}' +

            '/* avatar page */' +
            '#' + ID + ' .dr-avatarpage { max-width: 1180px; align-items: stretch; }' +
            '#' + ID + ' .dr-av-head {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'padding: 16px 18px; flex-wrap: wrap;' +
            '}' +
            '#' + ID + ' .dr-av-title { font-size: 22px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-av-headright { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-av-note { font-size: 12px; color: #8a919b; }' +
            '#' + ID + ' .dr-av-blue {' +
                'padding: 10px 18px; border: none; border-radius: 8px;' +
                'background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%); color: #fff;' +
                'font-weight: 800; font-size: 12px; cursor: pointer; font-family: inherit;' +
                'text-shadow: 0 1px 2px rgba(0,0,0,.3); letter-spacing: .3px;' +
                'transition: box-shadow .2s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-av-blue:hover { box-shadow: 0 4px 18px rgba(52,152,219,.6); }' +
            '#' + ID + ' .dr-av-blue:active { transform: scale(.98); }' +
            '#' + ID + ' .dr-av-body { display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 16px; align-items: start; }' +
            '#' + ID + ' .dr-av-body { grid-template-columns: 340px minmax(0, 1fr); }' +
            '#' + ID + ' .dr-av-left { padding: 14px; display: flex; flex-direction: column; gap: 14px; }' +
            '#' + ID + ' .dr-av-preview {' +
                'position: relative; border-radius: 12px; overflow: hidden; background: #0d0d10;' +
                'border: 1px solid rgba(255,255,255,.08); aspect-ratio: 1 / 1.05;' +
                'display: flex; align-items: center; justify-content: center;' +
            '}' +
            '#' + ID + ' .dr-av-preview img { width: 100%; height: 100%; object-fit: contain; transition: opacity .18s ease; }' +
            '#' + ID + ' .dr-av-preview.dr-av-busy img { opacity: 0; }' +
            '#' + ID + ' .dr-av-loading {' +
                'position: absolute; inset: 0; z-index: 3; display: flex;' +
                'align-items: center; justify-content: center; background: rgba(13,13,16,.55);' +
            '}' +
            '#' + ID + ' .dr-av-loading[hidden] { display: none; }' +
            '#' + ID + ' .dr-av-spinner {' +
                'width: 34px; height: 34px; border-radius: 50%;' +
                'border: 3px solid rgba(255,255,255,.14); border-top-color: var(--dr-accent, #5bc0de);' +
                'animation: dr-av-spin .75s linear infinite;' +
            '}' +
            '@keyframes dr-av-spin { to { transform: rotate(360deg); } }' +
            '#' + ID + ' .dr-av-rigs {' +
                'position: absolute; left: 10px; bottom: 10px; display: flex; gap: 2px;' +
                'background: rgba(0,0,0,.55); border: 1px solid rgba(255,255,255,.15);' +
                'border-radius: 8px; padding: 3px;' +
            '}' +
            '#' + ID + ' .dr-av-rig {' +
                'background: transparent; border: none; color: #9aa4ad; font-size: 11px; font-weight: 800;' +
                'padding: 4px 9px; border-radius: 6px; cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-av-rig-on { background: var(--dr-accent, #5bc0de); color: #08131a; }' +
            '#' + ID + ' .dr-av-slider { display: block; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-av-scale.dr-av-native .dr-pcard-title { display: none; }' +
            '#' + ID + ' #dr-av-sliders [class*="scalingContainer"] {' +
                'width: 100% !important; max-width: 100% !important; box-sizing: border-box;' +
                'background: transparent !important; border: 0 !important; padding: 0 !important;' +
                '--progress-color: var(--dr-accent, #5bc0de) !important;' +
            '}' +
            '#' + ID + ' #dr-av-sliders [class*="scalingHeaderContainer"] { margin: 0 0 8px !important; }' +
            '#' + ID + ' #dr-av-sliders [class*="scalingHeader"] {' +
                'font-size: 11px !important; font-weight: 800 !important; letter-spacing: 1px !important;' +
                'line-height: 1.2 !important; margin: 0 !important; color: #8b97ab !important; text-transform: uppercase !important;' +
            '}' +
            '#' + ID + ' #dr-av-sliders [class*="justify-content-between"] {' +
                'font-size: 12px !important; font-weight: 600 !important; color: #9aa4ad !important; margin-top: 9px;' +
            '}' +
            '#' + ID + ' #dr-av-sliders [class*="justify-content-between"] span { color: inherit !important; }' +
            '#' + ID + ' #dr-av-sliders [class*="justify-content-between"] span:last-child {' +
                'color: #fff !important; font-weight: 800 !important;' +
            '}' +
            '#' + ID + ' #dr-av-sliders input[type="range"] {' +
                '-webkit-appearance: none !important; appearance: none !important; width: 100% !important;' +
                'height: 5px !important; margin: 8px 0 2px !important; padding: 0 !important;' +
                'border: 0 !important; border-radius: 999px !important; outline: none !important;' +
                'background: linear-gradient(to right, var(--dr-accent, #5bc0de) 0 var(--progress, 0%),' +
                    ' rgba(255,255,255,.12) var(--progress, 0%)) !important;' +
            '}' +
            '#' + ID + ' #dr-av-sliders input[type="range"]::-webkit-slider-thumb {' +
                '-webkit-appearance: none !important; width: 14px !important; height: 14px !important;' +
                'border-radius: 50% !important; background: #fff !important; cursor: pointer !important;' +
                'border: 3px solid var(--dr-accent, #5bc0de) !important;' +
                'box-shadow: 0 0 0 2px rgba(var(--dr-accent-rgb), .25) !important;' +
            '}' +
            '#' + ID + ' #dr-av-sliders input[type="range"]::-moz-range-track { background: transparent !important; border: 0 !important; }' +
            '#' + ID + ' #dr-av-sliders input[type="range"]::-moz-range-thumb {' +
                'width: 12px; height: 12px; border-radius: 50%; background: #fff; cursor: pointer;' +
                'border: 3px solid var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-av-slider:last-child { border-bottom: none; }' +
            '#' + ID + ' .dr-av-slider-top { display: flex; align-items: center; justify-content: space-between; font-size: 12px; margin-bottom: 7px; }' +
            '#' + ID + ' .dr-av-slider-label { color: #9aa4ad; font-weight: 600; }' +
            '#' + ID + ' .dr-av-slider-value { color: #fff; font-weight: 800; font-size: 12px; }' +
            '#' + ID + ' .dr-av-range {' +
                '-webkit-appearance: none !important; appearance: none !important;' +
                'display: block; width: 100%; height: 6px; margin: 0; padding: 0; border: none;' +
                'border-radius: 999px; cursor: pointer; background: rgba(255,255,255,.10) !important;' +
                'background-image: linear-gradient(90deg, var(--dr-accent, #5bc0de) 0%, #4fb3d1 var(--p, 0%), rgba(255,255,255,.10) var(--p, 0%)) !important;' +
                'box-shadow: inset 0 1px 2px rgba(0,0,0,.45); outline: none;' +
            '}' +
            '#' + ID + ' .dr-av-range::-webkit-slider-runnable-track {' +
                'height: 6px; border-radius: 999px; background: transparent; border: none;' +
            '}' +
            '#' + ID + ' .dr-av-range::-webkit-slider-thumb {' +
                '-webkit-appearance: none !important; appearance: none !important;' +
                'width: 14px; height: 14px; margin-top: -4px; border-radius: 50%;' +
                'background: #ffffff; border: 2px solid var(--dr-accent, #5bc0de);' +
                'box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.16), 0 1px 4px rgba(0,0,0,.55);' +
                'cursor: grab; transition: transform .12s ease, box-shadow .12s ease;' +
            '}' +
            '#' + ID + ' .dr-av-range:active::-webkit-slider-thumb { transform: scale(1.08); cursor: grabbing; }' +
            '#' + ID + ' .dr-av-range::-moz-range-track {' +
                'height: 6px; border-radius: 999px; background: rgba(255,255,255,.10); border: none;' +
            '}' +
            '#' + ID + ' .dr-av-range::-moz-range-progress { height: 6px; border-radius: 999px; background: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-av-range::-moz-range-thumb {' +
                'width: 14px; height: 14px; border-radius: 50%; background: #ffffff;' +
                'border: 2px solid var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.16), 0 1px 4px rgba(0,0,0,.55);' +
                'cursor: grab;' +
            '}' +
            '#' + ID + ' .dr-av-range:focus-visible { box-shadow: inset 0 1px 2px rgba(0,0,0,.45), 0 0 0 3px rgba(var(--dr-accent-rgb),.25); }' +
            '#' + ID + ' .dr-av-redraws { display: flex; gap: 8px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-av-ghost {' +
                'flex: 1; padding: 10px; border-radius: 8px; background: rgba(255,255,255,.04);' +
                'border: 1px solid rgba(255,255,255,.12); color: #c7ced4; font-size: 12px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-av-ghost:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' .dr-av-right { padding: 16px; }' +
            '#' + ID + ' .dr-av-tabs {' +
                'display: flex; gap: 6px; flex-wrap: wrap; background: rgba(0,0,0,.25);' +
                'border: 1px solid rgba(255,255,255,.06); border-radius: 10px; padding: 5px;' +
            '}' +
            '#' + ID + ' .dr-av-tab {' +
                'background: transparent; border: none; color: #8a919b; font-size: 12.5px; font-weight: 700;' +
                'padding: 8px 16px; border-radius: 7px; cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-av-tab:hover { color: #fff; background: rgba(255,255,255,.04); }' +
            '#' + ID + ' .dr-av-tab-on { color: #fff; background: rgba(var(--dr-accent-rgb),.14); box-shadow: inset 0 -2px 0 var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-av-crumb { font-size: 12px; color: #8a919b; margin: 12px 0 10px; }' +
            '/* Body > Skin Tone: colour swatches */' +
            '#' + ID + ' .dr-av-tones[hidden] { display: none; }' +
            '#' + ID + ' .dr-av-tones-grid {' +
                'display: flex; flex-wrap: wrap; gap: 10px; margin: 2px 0 14px;' +
            '}' +
            '#' + ID + ' .dr-av-tone {' +
                'width: 26px; height: 26px; border-radius: 50%; padding: 0; flex: 0 0 auto;' +
                'border: 2px solid rgba(255,255,255,.14); cursor: pointer;' +
                'transition: transform .12s ease, border-color .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-av-tone:hover { transform: scale(1.08); border-color: rgba(255,255,255,.4); }' +
            '#' + ID + ' .dr-av-tone.dr-av-tone-on {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.22);' +
            '}' +
            '#' + ID + ' .dr-av-tones-foot { display: flex; align-items: center; gap: 10px; }' +
            '#' + ID + ' .dr-av-advanced { flex: 0 0 auto; padding: 8px 16px; }' +
            '/* custom "Skin Tone by Body Parts" modal */' +
            '#' + ID + ' .dr-tone-modal {' +
                'position: fixed; inset: 0; z-index: 2147483000; display: flex;' +
                'align-items: center; justify-content: center; padding: 24px;' +
                'background: rgba(0,0,0,.72);' +
            '}' +
            '#' + ID + ' .dr-tone-dialog {' +
                'width: min(640px, 94vw); max-height: calc(100vh - 60px); display: flex; flex-direction: column;' +
                'background: #141518; border: 1px solid rgba(255,255,255,.10); border-radius: 14px;' +
                'box-shadow: 0 30px 80px rgba(0,0,0,.8); overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-tone-head {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'padding: 14px 18px; border-bottom: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-tone-title { font-size: 15px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-tone-x {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.12); color: #c7ced4;' +
                'width: 30px; height: 30px; border-radius: 8px; font-size: 16px; line-height: 1;' +
                'cursor: pointer; flex-shrink: 0;' +
            '}' +
            '#' + ID + ' .dr-tone-x:hover { color: #fff; border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-tone-body { display: flex; gap: 18px; padding: 16px 18px; min-height: 0; }' +
            '#' + ID + ' .dr-tone-parts { display: flex; flex-direction: column; gap: 3px; flex: 0 0 126px; }' +
            '#' + ID + ' .dr-tone-part {' +
                'text-align: left; background: transparent; border: 1px solid transparent; color: #c7ced4;' +
                'font-size: 12.5px; font-weight: 600; padding: 7px 10px; border-radius: 7px;' +
                'cursor: pointer; font-family: inherit; transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-tone-part:hover { background: rgba(255,255,255,.05); color: #fff; }' +
            '#' + ID + ' .dr-tone-part.dr-tone-part-on {' +
                'background: rgba(var(--dr-accent-rgb),.14); border-color: rgba(var(--dr-accent-rgb),.5); color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-tone-colors {' +
                'display: grid; grid-template-columns: repeat(auto-fill, minmax(26px, 1fr));' +
                'gap: 8px; flex: 1 1 auto; min-width: 0; max-height: 300px; overflow-y: auto;' +
                'padding: 2px 4px 2px 0; align-content: start;' +
                'scrollbar-width: thin; scrollbar-color: rgba(var(--dr-accent-rgb),.35) transparent;' +
            '}' +
            '#' + ID + ' .dr-tone-color {' +
                'width: 26px; height: 26px; border-radius: 50%; padding: 0; flex: 0 0 auto;' +
                'border: 2px solid rgba(255,255,255,.12); cursor: pointer;' +
                'transition: transform .12s ease, border-color .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-tone-color:hover { transform: scale(1.08); border-color: rgba(255,255,255,.4); }' +
            '#' + ID + ' .dr-tone-color.dr-tone-color-on {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.22);' +
            '}' +
            '#' + ID + ' .dr-tone-foot {' +
                'display: flex; justify-content: flex-end; align-items: center; gap: 10px;' +
                'padding: 12px 18px 16px; border-top: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-tone-done { padding: 10px 26px; font-size: 13px; border-radius: 8px; }' +
            '/* Create New Outfit dialog */' +
            '#' + ID + ' .dr-outfit-body {' +
                'display: flex; flex-direction: column; gap: 12px; padding: 16px 18px;' +
            '}' +
            '#' + ID + ' .dr-outfit-msg { font-size: 12.5px; color: #c7ced4; margin: 0; line-height: 1.5; }' +
            '#' + ID + ' .dr-outfit-input {' +
                'width: 100%; box-sizing: border-box; background: #0a0a0c; border: 1px solid #222;' +
                'border-radius: 9px; padding: 10px 12px; color: #e6e6e6; font-size: 13px;' +
                'outline: none; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-outfit-input:focus {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.14);' +
            '}' +
            '#' + ID + ' .dr-outfit-input::placeholder { color: #6b727c; }' +
            '#' + ID + ' .dr-outfit-cancel { flex: 0 0 auto; padding: 10px 20px; font-size: 13px; }' +
            '#' + ID + ' .dr-outfit-create { flex: 0 0 auto; padding: 10px 24px; font-size: 13px; border-radius: 8px; }' +
            '#' + ID + ' .dr-av-tabwrap { position: relative; display: inline-block; }' +
            '#' + ID + ' .dr-av-tab.dr-av-hasmenu::after {' +
                'content: ""; display: inline-block; width: 0; height: 0; margin-left: 6px;' +
                'border: 4px solid transparent; border-top-color: currentColor; opacity: .55;' +
                'vertical-align: middle; transform: translateY(1px);' +
            '}' +
            '#' + ID + ' .dr-av-tabwrap.dr-av-open .dr-av-tab {' +
                'color: #fff; background: rgba(var(--dr-accent-rgb),.10);' +
            '}' +
            '#' + ID + ' .dr-av-tabwrap.dr-av-open .dr-av-tab.dr-av-hasmenu::after { opacity: 1; }' +
            '#' + ID + ' .dr-av-submenu {' +
                'display: none; position: absolute; top: calc(100% + 10px); left: 0; z-index: 120;' +
                'padding: 8px 14px; border-radius: 12px;' +
                'background: #111319; border: 1px solid rgba(var(--dr-accent-rgb),.26);' +
                'box-shadow: 0 20px 46px rgba(0,0,0,.78), 0 0 0 1px rgba(0,0,0,.55);' +
                'width: max-content; max-width: min(880px, calc(100vw - 40px));' +
            '}' +
            '#' + ID + ' .dr-av-tabwrap.dr-av-open .dr-av-submenu { display: block; }' +
            '#' + ID + ' .dr-av-submenu.dr-av-submenu-right { left: auto; right: 0; }' +
            '#' + ID + ' .dr-av-submenu.dr-av-submenu-right::before { left: auto; right: 22px; }' +
            '#' + ID + ' .dr-av-submenu::before {' +
                'content: ""; position: absolute; top: -6px; left: 22px; width: 10px; height: 10px;' +
                'background: #111319; border-left: 1px solid rgba(var(--dr-accent-rgb),.26);' +
                'border-top: 1px solid rgba(var(--dr-accent-rgb),.26); transform: rotate(45deg);' +
            '}' +
            '#' + ID + ' .dr-av-submenu.dr-av-busy { opacity: .72; pointer-events: none; }' +
            '#' + ID + ' .dr-av-sub-row {' +
                'display: flex; align-items: flex-start; gap: 16px; padding: 7px 0;' +
            '}' +
            '#' + ID + ' .dr-av-sub-row + .dr-av-sub-row {' +
                'border-top: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-av-sub-row.dr-av-sub-row-plain { gap: 0; }' +
            '#' + ID + ' .dr-av-sub-label {' +
                'flex: 0 0 auto; min-width: 92px; padding-right: 16px;' +
                'border-right: 1px solid rgba(255,255,255,.10);' +
                'font-size: 12px; font-weight: 700; letter-spacing: .2px; color: #9aa4ad;' +
                'line-height: 27px; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-av-sub-buttons {' +
                'display: flex; flex-direction: row; flex-wrap: wrap; align-items: center;' +
                'gap: 1px 2px; flex: 1 1 auto; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-av-sub-btn {' +
                'text-align: left; padding: 5px 9px; border-radius: 6px; background: transparent;' +
                'border: 0; color: #c7ced4; font-size: 12.5px; font-weight: 600;' +
                'cursor: pointer; font-family: inherit; transition: color .15s ease, background .15s ease;' +
                'white-space: nowrap; line-height: 17px;' +
            '}' +
            '#' + ID + ' .dr-av-sub-btn:hover { background: rgba(255,255,255,.06); color: #fff; }' +
            '#' + ID + ' .dr-av-sub-btn.dr-av-sub-on {' +
                'background: rgba(var(--dr-accent-rgb),.14); color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-av-outfits-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 14px 0 12px; }' +
            '#' + ID + ' .dr-av-outfits { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }' +
            '#' + ID + ' .dr-av-outfit {' +
                'display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05); border-radius: 10px; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-av-outfit-img {' +
                'width: 110px; height: 110px; display: flex; align-items: center; justify-content: center; overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-av-outfit-img img { width: 100%; height: 100%; object-fit: contain; }' +
            '#' + ID + ' .dr-av-outfit-name {' +
                'font-size: 12px; font-weight: 700; color: #fff; text-decoration: none; width: 100%; text-align: left;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-av-outfit-date { font-size: 10px; color: #8a919b; width: 100%; text-align: left; }' +
            '#' + ID + ' .dr-av-outfit-actions { display: flex; flex-wrap: wrap; gap: 4px; width: 100%; margin-top: 4px; }' +
            '#' + ID + ' .dr-av-outfit-actions .dr-av-ghost { flex: 0 0 auto; padding: 4px 6px; font-size: 10px; }' +
            '#' + ID + ' .dr-av-items { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }' +
            '#' + ID + ' .dr-av-pager {' +
                'grid-column: 1 / -1; display: flex; align-items: center; justify-content: center;' +
                'gap: 8px; margin-top: 12px; flex-wrap: wrap;' +
            '}' +
            '#' + ID + ' .dr-av-pgbtn {' +
                'width: 32px; height: 32px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12);' +
                'background: rgba(255,255,255,.05); color: #c7ced4; font-family: inherit;' +
                'font-size: 16px; font-weight: 800; line-height: 1; cursor: pointer;' +
                'transition: border-color .15s ease, color .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-av-pgbtn:hover:not(:disabled) {' +
                'border-color: rgba(var(--dr-accent-rgb), .55); color: #fff; background: rgba(var(--dr-accent-rgb), .1);' +
            '}' +
            '#' + ID + ' .dr-av-pgbtn:disabled { opacity: .38; cursor: default; }' +
            '#' + ID + ' .dr-av-pginfo { font-size: 12px; font-weight: 800; color: #8b97ab; min-width: 54px; text-align: center; }' +
            '#' + ID + ' .dr-av-loadmore {' +
                'padding: 8px 14px; border-radius: 8px; border: 1px solid rgba(var(--dr-accent-rgb), .5);' +
                'background: rgba(var(--dr-accent-rgb), .1); color: var(--dr-accent, #5bc0de);' +
                'font-family: inherit; font-size: 12px; font-weight: 800; cursor: pointer;' +
                'transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-av-loadmore:hover { background: rgba(var(--dr-accent-rgb), .18); color: #fff; }' +
            '#' + ID + ' .dr-av-loadmore.dr-av-loadmore-off {' +
                'border-color: rgba(255,255,255,.12); background: rgba(255,255,255,.04); color: #6b7689;' +
            '}' +
            '#' + ID + ' .dr-av-loadmore.dr-av-loadmore-off:hover {' +
                'background: rgba(255,255,255,.04); color: #6b7689; border-color: rgba(255,255,255,.12);' +
            '}' +
            '#' + ID + ' .dr-av-items .dr-empty-note { display: flex; align-items: center; gap: 9px; padding: 14px 2px; }' +
            '#' + ID + ' .dr-av-items .dr-empty-note .dr-av-spinner { width: 16px; height: 16px; border-width: 2px; }' +
            '/* our own "category is empty" state */' +
            '#' + ID + ' .dr-av-empty {' +
                'display: flex; flex-direction: column; align-items: center; justify-content: center;' +
                'gap: 8px; width: 100%; padding: 34px 16px 30px; text-align: center;' +
                'border: 1px dashed rgba(255,255,255,.10); border-radius: 12px;' +
                'background: rgba(255,255,255,.015);' +
            '}' +
            '#' + ID + ' .dr-av-empty-icon {' +
                'width: 46px; height: 46px; border-radius: 12px; display: inline-flex;' +
                'align-items: center; justify-content: center; color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb),.10); border: 1px solid rgba(var(--dr-accent-rgb),.28);' +
            '}' +
            '#' + ID + ' .dr-av-empty-icon svg { width: 24px; height: 24px; }' +
            '#' + ID + ' .dr-av-empty-title { font-size: 15px; font-weight: 800; color: #fff; margin: 2px 0 0; }' +
            '#' + ID + ' .dr-av-empty-sub {' +
                'font-size: 12.5px; color: #9aa4ad; margin: 0; max-width: 460px; line-height: 1.5;' +
            '}' +
            '#' + ID + ' .dr-av-empty-btn {' +
                'margin-top: 6px; padding: 9px 18px; border-radius: 8px; text-decoration: none;' +
                'font-size: 12.5px; font-weight: 800; color: #0b1114;' +
                'background: var(--dr-accent, #5bc0de); border: 1px solid var(--dr-accent, #5bc0de);' +
                'transition: background .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-av-empty-btn:hover {' +
                'background: var(--dr-accent, #5bc0de); box-shadow: 0 6px 18px rgba(var(--dr-accent-rgb),.30); color: #0b1114;' +
            '}' +
            '#' + ID + ' .dr-av-item {' +
                'display: flex; flex-direction: column; align-items: center; gap: 0;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 10px; padding: 0 0 6px; text-decoration: none; min-width: 0;' +
                'min-height: 146px; justify-content: flex-start; overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-av-item { cursor: pointer; }' +
            '#' + ID + ' .dr-av-item:hover { border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-av-thumb { position: relative; display: block; }' +
            '#' + ID + ' .dr-av-thumb {' +
                'display: flex; align-items: center; justify-content: center;' +
                'width: 100%; height: 110px; position: relative;' +
            '}' +
            '#' + ID + ' .dr-av-imgbox {' +
                'width: 110px; height: 110px; border-radius: 9px; overflow: hidden;' +
                'display: flex; align-items: center; justify-content: center; position: relative;' +
                'box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-av-imgbox img {' +
                'width: 110px; height: 110px; aspect-ratio: 1 / 1; object-fit: contain; display: block;' +
            '}' +
            '#' + ID + ' .dr-av-limitwrap {' +
                'position: absolute; left: 0; bottom: 0; z-index: 4; pointer-events: none; line-height: 0;' +
            '}' +
            '#' + ID + ' .dr-av-limitwrap .icon-labels-18 { display: inline-block; }' +
            '#' + ID + ' .dr-av-equipped-item .dr-av-imgbox {' +
                'border: 2px solid var(--dr-accent, #5bc0de); box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-av-equipped-item .dr-av-imgbox::after {' +
                'content: ""; position: absolute; top: 0; right: 0;' +
                'border-top: 22px solid var(--dr-accent, #5bc0de); border-left: 22px solid transparent;' +
                'border-radius: 0 7px 0 0;' +
            '}' +

            '#' + ID + ' .dr-av-item-name {' +
                'display: block; width: 100%; box-sizing: border-box; padding: 0 6px;' +
                'margin-top: 6px; font-size: 12px; font-weight: 700;' +
                'color: #fff; text-decoration: none; text-align: left;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '@media (max-width: 1000px) {' +
                '#' + ID + ' .dr-av-body { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-av-items { grid-template-columns: repeat(4, minmax(0, 1fr)); }' +
            '}' +

            '/* catalog page */' +
            '#' + ID + ' .dr-catalog { max-width: 1180px; }' +
            '#' + ID + ' .dr-cat-head { display: flex; align-items: center; gap: 16px; width: 100%; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-cat-title { font-size: 28px; font-weight: 800; color: #fff; margin: 0; letter-spacing: .5px; }' +
            '#' + ID + ' .dr-cat-resbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; }' +
            '#' + ID + ' .dr-cat-heading { font-size: 16px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-cat-buyrobux {' +
                'font-size: 12px; font-weight: 800; color: #08131a; background: var(--dr-accent, #5bc0de);' +
                'border-radius: 7px; padding: 7px 14px; text-decoration: none; white-space: nowrap;' +
                'transition: background .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-cat-buyrobux:hover { background: var(--dr-accent, #5bc0de); box-shadow: 0 6px 16px rgba(var(--dr-accent-rgb),.28); }' +
            '#' + ID + ' .dr-cat-pricebox { display: flex; align-items: center; gap: 6px; margin-top: 8px; }' +
            '#' + ID + ' .dr-cat-num {' +
                'width: 100%; min-width: 0; background: #0a0a0c; border: 1px solid #222; border-radius: 7px;' +
                'padding: 6px 8px; color: #e6e6e6; font-size: 12px; outline: none; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-cat-num:focus { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-cat-go {' +
                'flex: 0 0 auto; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14);' +
                'color: #c7ced4; border-radius: 7px; padding: 6px 12px; font-size: 12px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-cat-go:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-cat-was {' +
                'font-size: 12.5px; font-weight: 700; color: #9aa5b8; margin: 0; text-decoration: none;' +
            '}' +
            '#' + ID + ' .dr-cat-equipped {' +
                'position: absolute; top: 6px; right: 6px; font-size: 9px; font-weight: 800; letter-spacing: .4px;' +
                'color: #08131a; background: var(--dr-accent, #5bc0de); padding: 2px 6px; border-radius: 5px;' +
            '}' +
            '#' + ID + ' .dr-cat-tools { margin-left: auto; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-cat-search { width: 280px; max-width: 60vw; background: #0a0a0c; border: 1px solid #222; border-radius: 10px; padding: 10px 14px; color: #e6e6e6; font-size: 13px; outline: none; }' +
            '#' + ID + ' .dr-cat-search:focus { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-cat-body { display: grid; grid-template-columns: 232px minmax(0, 1fr); gap: 18px; width: 100%; align-items: start; }' +
            '#' + ID + ' .dr-cat-side { display: flex; flex-direction: column; gap: 14px; position: sticky; top: 96px; }' +
            '#' + ID + ' .dr-cat-panel { background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.05); border-radius: 14px; padding: 14px; max-height: 60vh; overflow-y: auto; }' +
            '#' + ID + ' .dr-cat-panel-title { font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #fff; margin: 0 0 10px; }' +
            '#' + ID + ' .dr-cat-cat { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #9aa4ad; text-decoration: none; padding: 5px 8px; border-radius: 7px; }' +
            '#' + ID + ' .dr-cat-cat:hover { background: rgba(255,255,255,.05); color: #fff; }' +
            '#' + ID + ' .dr-cat-cat-on { color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10); }' +
            '#' + ID + ' .dr-cat-group { margin-bottom: 2px; }' +
            '#' + ID + ' .dr-cat-caret { margin-left: auto; font-size: 12px; font-weight: 800; opacity: .55; }' +
            '#' + ID + ' .dr-cat-sub { padding-left: 14px; font-size: 12px; }' +
            '#' + ID + ' .dr-cat-subs {' +
                'display: flex; flex-direction: column; gap: 1px; margin: 2px 0 4px 12px;' +
                'border-left: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-cat-check { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #c7ced4; padding: 4px 2px; cursor: pointer; }' +
            '#' + ID + ' .dr-cat-check input { accent-color: var(--dr-accent, #5bc0de); width: 14px; height: 14px; cursor: pointer; }' +
            '#' + ID + ' .dr-cat-results { display: flex; flex-direction: column; gap: 12px; min-width: 0; }' +
            '#' + ID + ' .dr-cat-meta { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: #8a919b; }' +
            '#' + ID + ' .dr-cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(158px, 1fr)); gap: 12px; }' +
            '#' + ID + ' .dr-cat-card { display: flex; flex-direction: column; text-decoration: none; border-radius: 12px; overflow: hidden; background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05); transition: border-color .2s ease, transform .15s ease; }' +
            '#' + ID + ' .dr-cat-card:hover { border-color: var(--dr-accent, #5bc0de); transform: translateY(-2px); }' +
            '#' + ID + ' .dr-cat-img { position: relative; background: #0d0d10; }' +
            '#' + ID + ' .dr-cat-thumb { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-cat-img .dr-limited-img { height: 18px; }' +
            '#' + ID + ' .dr-cat-new { position: absolute; top: 6px; left: 6px; font-size: 9px; font-weight: 800; letter-spacing: .5px; color: #fff; background: #2a9d5c; padding: 2px 6px; border-radius: 5px; }' +
            '#' + ID + ' .dr-cat-info { padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 3px; }' +
            '#' + ID + ' .dr-cat-name { font-size: 12px; font-weight: 700; color: #fff; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-cat-price { display: flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 800; color: #7fe3a1; margin: 0; }' +
            '#' + ID + ' .dr-cat-free { color: #9aa4ad; }' +
            '#' + ID + ' .dr-cat-sales { font-size: 12.5px; font-weight: 700; color: #9aa5b8; margin: 2px 0 0; }' +
            '#' + ID + ' .dr-cat-remaining { font-size: 10px; color: #e0a53c; margin: 0; }' +
            '#' + ID + ' .dr-cat-pager { display: flex; align-items: center; justify-content: center; gap: 14px; padding: 8px 0 4px; }' +
            '#' + ID + ' .dr-cat-pager button { background: #111; border: 1px solid #222; color: #e6e6e6; padding: 8px 14px; border-radius: 9px; font-size: 12px; font-weight: 700; cursor: pointer; }' +
            '#' + ID + ' .dr-cat-pager button:hover:not(:disabled) { border-color: var(--dr-accent, #5bc0de); color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-cat-pager button:disabled { opacity: .4; cursor: not-allowed; }' +
            '#' + ID + ' .dr-cat-pageinfo { font-size: 12px; color: #8a919b; }' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-cat-body { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-cat-side { position: static; flex-direction: row; flex-wrap: wrap; }' +
                '#' + ID + ' .dr-cat-panel { flex: 1 1 220px; max-height: 220px; }' +
            '}' +
            '/* selectable text only - never whole cards */' +
            '#' + ID + ' .dr-top-bar, #' + ID + ' .dr-sidebar, #' + ID + ' .dr-nav-buttons, #' + ID + ' .dr-pdot { user-select: none; -webkit-user-select: none; }' +
            '#' + ID + ' {' +
                'user-select: none; -webkit-user-select: none; cursor: default;' +
            '}' +
            '#' + ID + ' .dr-pname, #' + ID + ' .dr-pbio, #' + ID + ' .dr-pre,' +
            '#' + ID + ' .dr-stat-value, #' + ID + ' .dr-item-label, #' + ID + ' .dr-group-name a,' +
            '#' + ID + ' .dr-group-desc, #' + ID + ' .dr-sitebadge-label {' +
                'user-select: text; -webkit-user-select: text;' +
            '}' +
            '#' + ID + ' .dr-pname, #' + ID + ' .dr-pbio, #' + ID + ' .dr-pre,' +
            '#' + ID + ' .dr-stat-value, #' + ID + ' .dr-item-label, #' + ID + ' .dr-group-desc {' +
                'cursor: text;' +
            '}' +
            '#' + ID + ' .dr-sec-check {' +
                'display: flex; align-items: center; gap: 8px; margin-top: 10px;' +
                'font-size: 11.5px; color: #8a919b;' +
            '}' +
            '#' + ID + ' .dr-sec-check input { accent-color: var(--dr-accent, #5b8cff); }' +            '#' + ID + ' .dr-sec-tier {' +
                'flex: 0 0 auto; padding: 8px 10px; border-radius: 10px; font: inherit; font-size: 12px;' +
                'color: #e8edf5; background: rgba(0,0,0,.35); border: 1px solid rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-sec-progress {' +
                'height: 4px; margin: 10px 0 0; border-radius: 999px; overflow: hidden;' +
                'background: rgba(255,255,255,.08);' +
            '}' +
            '#' + ID + ' .dr-sec-progress span {' +
                'display: block; height: 100%; width: 0%; border-radius: 999px;' +
                'background: var(--dr-accent, #5b8cff);' +
            '}' +
            '#' + ID + ' #dr-sec-body, #' + ID + ' #dr-sec-body * {' +
                'user-select: text; -webkit-user-select: text; cursor: text;' +
            '}' +
            '#' + ID + ' #dr-sec-body .dr-set-pvbtn, #' + ID + ' #dr-sec-body button,' +
            '#' + ID + ' #dr-sec-body input, #' + ID + ' #dr-sec-body label {' +
                'user-select: none; -webkit-user-select: none; cursor: pointer;' +
            '}' +
            '#' + ID + ' #dr-sec-body input { cursor: text; }' +
            '#' + ID + ' #dr-sec-body .dr-sec-main b, #' + ID + ' #dr-sec-body .dr-sec-main span {' +
                'user-select: text; -webkit-user-select: text;' +
            '}' +            '/* RAP stays clickable even though stats are selectable text */' +
            '#' + ID + ' .dr-stat-value.dr-rap-value { cursor: pointer; }' +
            '#' + ID + ' .dr-stat-value.dr-rap-value:hover { cursor: pointer; }' +

            '/* badge tooltips */' +
            '#' + ID + ' .dr-badges [data-tip] { position: relative; cursor: help; }' +
            '#' + ID + ' .dr-badges [data-tip]:hover::after {' +
                'content: attr(data-tip); position: absolute; bottom: calc(100% + 9px); left: 50%;' +
                'transform: translateX(-50%); white-space: nowrap; z-index: 2147483000;' +
                'background: #1f2124; color: #fff;' +
                'font-size: 12px; font-weight: 700; letter-spacing: .2px; padding: 6px 11px; border-radius: 6px;' +
                'box-shadow: 0 10px 24px rgba(0,0,0,.8); pointer-events: none;' +
            '}' +
            '#' + ID + ' .dr-badges [data-tip]:hover::before {' +
                'content: ""; position: absolute; top: -6px; left: 50%; transform: translateX(-50%); z-index: 2147483000;' +
                'border: 6px solid transparent; border-top-color: #1f2124; border-bottom: 0;' +
            '}' +
            '#' + ID + ' .dr-friends-row {' +
                'display: grid; grid-template-columns: repeat(auto-fill, 96px); justify-content: start;' +
                'gap: 12px; min-height: 96px; align-items: start;' +
            '}' +
            '#' + ID + ' .dr-pfriend {' +
                'width: auto; min-width: 0; display: flex; flex-direction: column; align-items: center;' +
                'gap: 6px; text-decoration: none; padding: 8px 4px; border-radius: 8px;' +
                'transition: background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-pfriend:hover { background: rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-pfriend img {' +
                'width: 88px; height: 88px; border-radius: 50%; object-fit: cover;' +
                'border: 1px solid rgba(255,255,255,.1); background: #111;' +
            '}' +
            '#' + ID + ' .dr-pfriend span {' +
                'font-size: 11px; font-weight: 600; color: #fff; max-width: 100%;' +
                'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-pfriend-name {' +
                'display: inline-flex; align-items: center; gap: 3px; max-width: 100%;' +
            '}' +
            '#' + ID + ' .dr-pfriend img.dr-pfriend-verified {' +
                'width: 12px; height: 12px; flex: 0 0 auto; border: 0; border-radius: 0; background: none;' +
            '}' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-wearing { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-items { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-items-6 { grid-template-columns: repeat(4, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-friends-row { grid-template-columns: repeat(5, minmax(0, 1fr)); }' +
            '}' +

            '/* the overlay is the ONE scroll surface - lock the page behind it */' +
            '.dr-scroll-locked, .dr-scroll-locked body { overflow: hidden !important; }' +
            'html.dr-scroll-locked #__next { visibility: hidden !important; }' +
            '#' + ID + ' {' +
                'opacity: 0; visibility: hidden; transition: opacity .22s ease;' +
                'overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain;' +
                'scrollbar-width: thin; scrollbar-color: rgba(var(--dr-accent-rgb),.35) transparent;' +
            '}' +
            '#' + ID + '::-webkit-scrollbar { width: 6px; }' +
            '#' + ID + '::-webkit-scrollbar-track { background: transparent; }' +
            '#' + ID + '::-webkit-scrollbar-thumb { background: rgba(var(--dr-accent-rgb),.35); border-radius: 10px; }' +
            '#' + ID + '::-webkit-scrollbar-thumb:hover { background: rgba(var(--dr-accent-rgb),.6); }' +
            '#' + ID + '.dr-in { opacity: 1; visibility: visible; }' +
            '#' + ID + ' .dr-top-bar, #' + ID + ' .dr-sidebar, #' + ID + ' .dr-center-greeting,' +
            '#' + ID + ' .dr-center-wrapper > .dr-section-container {' +
                'opacity: 0; transition: opacity .34s ease, transform .42s cubic-bezier(.2,.7,.2,1);' +
            '}' +
            '#' + ID + ' .dr-top-bar { transform: translateY(-18px); transition-delay: .05s; }' +
            '#' + ID + ' .dr-sidebar { transform: translateX(-26px); transition-delay: .1s; }' +
            '#' + ID + ' .dr-center-greeting { transform: translateY(18px); transition-delay: .12s; }' +
            '#' + ID + ' .dr-center-wrapper > .dr-section-container { transform: translateY(22px); }' +
            '#' + ID + '.dr-in .dr-top-bar, #' + ID + '.dr-in .dr-sidebar,' +
            '#' + ID + '.dr-in .dr-center-greeting, #' + ID + '.dr-in .dr-center-wrapper > .dr-section-container {' +
                'opacity: 1; transform: none;' +
            '}' +
            '@media (prefers-reduced-motion: reduce) { #' + ID + ', #' + ID + ' * { transition: none !important; } }' +
            '@media (max-width: 1400px) {' +
                '#' + ID + ' .dr-search-container { width: 300px; }' +
                '#' + ID + ' .dr-top-right-box { gap: 9px; padding: 0 10px; }' +
                '#' + ID + ' .dr-center-greeting h1 { font-size: 27px; }' +
                '#' + ID + ' .dr-avatar-lg, #' + ID + ' .dr-avatar-lg.dr-head-fb { width: 82px; height: 82px; }' +
                '#' + ID + ' .dr-avatar-lg { font-size: 34px; }' +
                '#' + ID + ' .dr-sidebar { width: 190px; }' +
                '#' + ID + ' { --dr-rail: 190px; }' +
                '#' + ID + ' .dr-logo { width: 170px; height: auto; max-width: 170px; }' +
                '#' + ID + ' .dr-logo-wrap { margin-left: -22px; }' +
                '#' + ID + ' .dr-center-wrapper { margin-left: 190px; }' +
            '}' +
            '@media (max-width: 1250px) {' +
                '#' + ID + ' .dr-top-bar { padding: 10px 16px; gap: 12px; }' +
                '#' + ID + ' .dr-left-section, #' + ID + ' .dr-right-section { gap: 12px; }' +
                '#' + ID + ' .dr-logo { width: 150px; height: auto; max-width: 150px; }' +
                '#' + ID + ' .dr-logo-wrap { margin-left: -20px; }' +
                '#' + ID + ' .dr-nav-buttons { gap: 6px; margin-left: 0; }' +
                '#' + ID + ' .dr-nav-buttons a { padding: 6px 10px; font-size: 12px; border-radius: 8px; }' +
                '#' + ID + ' .dr-search-container { width: 220px; min-width: 110px; margin-left: 0; }' +
                '#' + ID + ' .dr-search-input { padding: 8px 12px 8px 32px; font-size: 12.5px; }' +
                '#' + ID + ' .dr-search-icon { left: 10px; width: 14px; height: 14px; }' +
                '#' + ID + ' .dr-top-right-box { gap: 9px; padding: 0 10px; }' +
                '#' + ID + ' .dr-user { max-width: 160px; }' +
                '#' + ID + ' #dr-user-name { max-width: 112px; }' +
                '#' + ID + ' .dr-center-wrapper { margin-left: 206px; margin-right: 16px; }' +
            '}' +
            '@media (max-width: 760px) {' +
                '#' + ID + ' { --dr-rail: 0px; }' +
                '#' + ID + ' .dr-sidebar { display: none; }' +
                '#' + ID + ' .dr-center-wrapper { margin-left: 16px; margin-right: 16px; }' +
            '}' +

            '#' + ID + ' .dr-promo-grid {' +
                'display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 18px;' +
                'width: 100%; align-items: start; box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-promo-card, #' + ID + ' .dr-promo-aside {' +
                'background: #101114; border: 1px solid rgba(255,255,255,.07);' +
                'border-radius: 16px; box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-promo-card { padding: 26px 26px 28px; }' +
            '#' + ID + ' .dr-promo-title {' +
                'margin: 0 0 6px; font-size: 27px; line-height: 1.15; font-weight: 800;' +
                'color: #fff; letter-spacing: .2px;' +
            '}' +
            '#' + ID + ' .dr-promo-sub { margin: 0 0 20px; font-size: 14px; color: #9aa5b8; }' +
            '#' + ID + ' .dr-promo-form { display: flex; flex-direction: column; gap: 10px; }' +
            '#' + ID + ' .dr-promo-label {' +
                'font-size: 11.5px; font-weight: 800; letter-spacing: .9px; text-transform: uppercase;' +
                'color: #8b97ab;' +
            '}' +
            '#' + ID + ' .dr-promo-input {' +
                'width: 100%; box-sizing: border-box; padding: 13px 16px; font-size: 15px;' +
                'color: #fff; background: #0a0b0d; border: 1px solid #23252b; border-radius: 12px;' +
                'outline: none; transition: border-color .2s ease, box-shadow .2s ease;' +
            '}' +
            '#' + ID + ' .dr-promo-input::placeholder { color: #5f6a7d; }' +
            '#' + ID + ' .dr-promo-input:focus {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.16);' +
            '}' +
            '#' + ID + ' .dr-promo-terms-row {' +
                'display: flex; align-items: flex-start; gap: 10px; margin: 8px 0 4px;' +
            '}' +
            '#' + ID + ' .dr-promo-check {' +
                'flex: 0 0 auto; width: 15px; height: 15px; margin: 3px 0 0; accent-color: var(--dr-accent, #5bc0de);' +
                'cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-promo-terms {' +
                'font-size: 12px; line-height: 1.6; color: #93a0b5;' +
            '}' +
            '#' + ID + ' .dr-promo-terms a { color: var(--dr-accent, #5bc0de); text-decoration: none; }' +
            '#' + ID + ' .dr-promo-terms a:hover { text-decoration: underline; }' +
            '#' + ID + ' .dr-promo-btn {' +
                'align-self: flex-start; min-width: 156px; margin-top: 6px; padding: 12px 28px;' +
                'font-size: 14px; font-weight: 800; letter-spacing: .3px; color: #06222b;' +
                'background: var(--dr-accent, #5bc0de); border: 0; border-radius: 999px; cursor: pointer;' +
                'transition: filter .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-promo-btn:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-promo-btn:active { transform: scale(.97); }' +
            '#' + ID + ' .dr-promo-btn:disabled {' +
                'background: rgba(255,255,255,.09); color: #6b7484; cursor: not-allowed; filter: none;' +
            '}' +
            '#' + ID + ' .dr-promo-status {' +
                'margin: 8px 0 0; font-size: 13px; font-weight: 600; color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-promo-status.dr-promo-bad { color: #ff8a8a; }' +
            '#' + ID + ' .dr-promo-status[hidden] { display: none; }' +
            '#' + ID + ' .dr-promo-aside { padding: 20px; }' +
            '#' + ID + ' .dr-promo-aside-title {' +
                'margin: 0 0 12px; font-size: 12.5px; font-weight: 800; letter-spacing: .8px;' +
                'text-transform: uppercase; color: #cfd7e5;' +
            '}' +
            '#' + ID + ' .dr-promo-help {' +
                'list-style: none; margin: 0 0 16px; padding: 0;' +
                'display: flex; flex-direction: column; gap: 9px;' +
            '}' +
            '#' + ID + ' .dr-promo-help a {' +
                'font-size: 13px; color: #9fb0c9; text-decoration: none;' +
                'transition: color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-promo-help a:hover { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-promo-img { display: block; width: 100%; border-radius: 10px; }' +
            '#' + ID + ' .dr-promo-img[hidden] { display: none; }' +
            '@media (max-width: 1000px) {' +
                '#' + ID + ' .dr-promo-grid { grid-template-columns: minmax(0, 1fr); }' +
            '}' +

            '#' + ID + ' .dr-shop { position: relative; width: 100%; max-width: 1000px; margin: 0 auto; padding: 96px 0 48px; box-sizing: border-box; }' +
            '#' + ID + ' .dr-shop-head {' +
                'display: flex; flex-direction: column; align-items: center; text-align: center;' +
                'gap: 10px; width: 100%; box-sizing: border-box; margin: 0 0 26px;' +
            '}' +
            '#' + ID + ' .dr-shop-title {' +
                'margin: 0; font-size: 34px; line-height: 1.1; font-weight: 800; color: #fff; letter-spacing: .2px;' ;
    }
