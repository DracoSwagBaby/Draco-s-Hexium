/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}
    function overlayCssA() {
        return '' +
        '<style>' +
            '#' + ID + ' {' +
                '--dr-rail: 244px;' +
                '--dr-hover: rgba(255,255,255,.08);' +
                '--dr-press: rgba(255,255,255,.14);' +
                '--dr-tile: rgba(255,255,255,.075);' +
                '--dr-pill-bg: #eef1f5;' +
                '--dr-pill-fg: #14161a;' +
                '--dr-stroke: rgba(255,255,255,.12);' +
            '}' +
            '#' + ID + ' [hidden] { display: none !important; }' +
            '#' + ID + ' .dr-debug {' +
                'position: fixed; left: 12px; bottom: 12px; width: min(480px, 92vw); max-height: 200px;' +
                'overflow: auto; z-index: 2147483647; background: rgba(0,0,0,.9);' +
                'border: 1px solid rgba(var(--dr-accent-rgb),.5); border-radius: 8px; color: #7fe3a1;' +
                'font: 11px/1.45 Consolas, "Courier New", monospace; padding: 8px 10px;' +
                'white-space: pre-wrap; word-break: break-word; pointer-events: none;' +
                'box-shadow: 0 10px 30px rgba(0,0,0,.7);' +
            '}' +
            '#' + ID + ' .dr-debug[hidden] { display: none; }' +
            '#' + ID + ' .dr-center-wrapper {' +
                'position: relative; z-index: 1000; display: flex; flex-direction: column;' +
                'align-items: center; gap: 24px; width: calc(100% - 40px); max-width: 820px;' +
                'margin: 128px auto 56px; padding: 0 10px; pointer-events: auto;' +
            '}' +

            '#' + ID + ' .dr-center-greeting { display: flex; flex-direction: row; align-items: center; gap: 20px; }' +
            '#' + ID + ' .dr-avatar-lg {' +
                'width: 100px; height: 100px; border-radius: 50%; border: 3px solid var(--dr-accent, #5bc0de);' +
                'box-shadow: 0 0 25px rgba(var(--dr-accent-rgb),.5); object-fit: cover; background: #0e1114; flex-shrink: 0;' +
            '}' +
            '#' + ID + ' .dr-avatar-sm {' +
                'width: 28px; height: 28px; border-radius: 50%; object-fit: cover;' +
                'border: 1px solid #333; background: #111; flex-shrink: 0;' +
            '}' +
            '#' + ID + ' .dr-head-fb {' +
                'display: flex; align-items: center; justify-content: center; background: #151a1f;' +
                'color: var(--dr-accent, #5bc0de); font-weight: 800; border-radius: 50%; border: 1px solid rgba(var(--dr-accent-rgb),.35);' +
                'font-family: "Segoe UI", Tahoma, sans-serif;' +
            '}' +
            '#' + ID + ' .dr-avatar-lg.dr-head-fb { font-size: 40px; }' +
            '#' + ID + ' .dr-avatar-sm.dr-head-fb { font-size: 15px; border-radius: 50%; }' +

            '#' + ID + ' .dr-center-greeting h1 {' +
                'font-family: "Segoe UI", Tahoma, sans-serif; font-size: 34px; font-weight: 800;' +
                'margin: 0; letter-spacing: .5px; color: #fff;' +
                'text-shadow: 0 4px 15px rgba(0,0,0,.9); white-space: nowrap;' +
            '}' +

            '#' + ID + ' .dr-section-container { display: flex; flex-direction: column; align-items: flex-start; width: 100%; }' +
            '#' + ID + ' .dr-section-container[hidden] { display: none; }' +
            '#' + ID + ' .dr-section-header {' +
                'font-size: 13px; font-weight: 800; color: #fff; letter-spacing: 1px;' +
                'text-transform: uppercase; margin-bottom: 8px; margin-left: 16px;' +
            '}' +
            '#' + ID + ' .dr-section-head {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'padding: 0 16px 8px;' +
            '}' +
            '#' + ID + ' .dr-section-head .dr-section-header { margin: 0; }' +

            '#' + ID + ' .dr-horizontal-scroll {' +
                'display: flex; flex-direction: row; gap: 8px; width: 100%;' +
                'overflow-x: auto; overflow-y: hidden; padding: 12px 16px; flex-wrap: nowrap;' +
                'background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 16px; background: rgba(13,13,16,.92);' +
                'box-shadow: 0 10px 30px rgba(0,0,0,.5);' +
            '}' +
            '#' + ID + ' .dr-horizontal-scroll::-webkit-scrollbar { height: 4px; }' +
            '#' + ID + ' .dr-horizontal-scroll::-webkit-scrollbar-track { background: transparent; }' +
            '#' + ID + ' .dr-horizontal-scroll::-webkit-scrollbar-thumb { background: rgba(var(--dr-accent-rgb),.5); border-radius: 10px; }' +

            '#' + ID + ' .dr-friend-card {' +
                'display: flex; flex-direction: column; align-items: center; text-decoration: none;' +
                'gap: 8px; width: 104px; flex-shrink: 0; padding: 8px 6px; border-radius: 10px;' +
                'transition: background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-friend-card:hover { background: rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-friend-head-wrapper { position: relative; width: 88px; height: 88px; }' +
            '#' + ID + ' .dr-friend-initial {' +
                'display: flex; align-items: center; justify-content: center; border-radius: 50%;' +
                'width: 88px; height: 88px; background: #141518; color: var(--dr-accent, #5bc0de);' +
                'font-size: 30px; font-weight: 800; border: 1px solid rgba(255,255,255,.1);' +
            '}' +
            '#' + ID + ' .dr-pfriend-initial {' +
                'width: 88px; height: 88px; border-radius: 50%; background: #141518; color: var(--dr-accent, #5bc0de);' +
                'display: flex; align-items: center; justify-content: center;' +
                'font-size: 30px; font-weight: 800; border: 1px solid rgba(255,255,255,.1);' +
            '}' +
            '#' + ID + ' img.dr-friend-headshot {' +
                'width: 88px; height: 88px; border-radius: 50%; border: 1px solid rgba(255,255,255,.1);' +
                'object-fit: cover; background: #111; transition: border-color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-friend-card:hover img.dr-friend-headshot { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-status-indicator {' +
                'position: absolute; bottom: 0; right: 0; width: 18px; height: 18px;' +
                'border-radius: 50%; border: 3px solid #0d0d10; box-shadow: 0 2px 4px rgba(0,0,0,.5);' +
            '}' +
            '#' + ID + ' .dr-status-playing { background: #2ecc71; }' +
            '#' + ID + ' .dr-status-online { background: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-status-offline { background: #555; }' +
            '#' + ID + ' .dr-friend-name {' +
                'font-size: 12px; font-weight: 600; color: #fff; text-align: center; margin: 0;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%;' +
                'display: flex; align-items: center; justify-content: center;' +
            '}' +
            '#' + ID + ' .dr-verified { width: 14px; height: 14px; margin-left: 3px; flex-shrink: 0; }' +
            '#' + ID + ' .dr-empty { color: #888; font-size: 12px; margin: 0; padding: 8px; }' +
            '#' + ID + ' .dr-friends-loading {' +
                'display: inline-flex; align-items: center; gap: 8px; color: #8a919b;' +
            '}' +
            '#' + ID + ' .dr-friends-loading .dr-av-spinner {' +
                'width: 15px; height: 15px; border-width: 2px;' +
            '}' +

            '#' + ID + ' .dr-game-card {' +
                'display: flex; flex-direction: column; text-decoration: none; width: 160px;' +
                'flex-shrink: 0; border-radius: 10px; overflow: hidden; background: rgba(0,0,0,.3);' +
                'border: 1px solid rgba(255,255,255,.05);' +
                'transition: transform .2s ease, border-color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-game-card:hover { transform: translateY(-3px); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-game-card img { width: 100%; height: 90px; object-fit: cover; }' +
            '#' + ID + ' .dr-game-info { padding: 8px; }' +
            '#' + ID + ' .dr-game-title {' +
                'font-size: 13px; font-weight: 700; color: #fff; margin: 0 0 4px;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-game-playing {' +
                'font-size: 11px; font-weight: 600; color: #fff; margin: 0;' +
                'display: flex; align-items: center; gap: 4px;' +
            '}' +

            '#' + ID + ' .dr-bg {' +
                'position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;' +
                'animation: drBgFade .5s ease both;' +
            '}' +
            '#' + ID + ' .dr-bg[hidden] { display: none !important; }' +
            '#' + ID + ' .dr-bg-media {' +
                'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;' +
                'background-size: cover; background-position: center center; background-repeat: no-repeat;' +
            '}' +
            '#' + ID + ' .dr-bg::after {' +
                'content: ""; position: absolute; inset: 0; pointer-events: none;' +
                'background: linear-gradient(180deg, rgba(0,0,0,.42), rgba(0,0,0,.62));' +
            '}' +
            '@keyframes drBgFade { from { opacity: 0; } to { opacity: 1; } }' +
            '#' + ID + '.dr-bg-on .dr-pcard, #' + ID + '.dr-bg-on .dr-set-card {' +
                'border-color: rgba(var(--dr-bg-tint, 255,255,255), .16);' +
            '}' +
            '#' + ID + ' .dr-bg-glass .dr-sidebar,' +
            '#' + ID + ' .dr-bg-glass .dr-pcard,' +
            '#' + ID + ' .dr-bg-glass .dr-set-card,' +
            '#' + ID + ' .dr-bg-glass .dr-modal-panel,' +
            '#' + ID + ' .dr-bg-glass .dr-top-right-box {' +
                'background-color: rgba(8,8,11,.10) !important;' +
                '-webkit-backdrop-filter: blur(1px) saturate(105%);' +
                'backdrop-filter: blur(1px) saturate(105%);' +
            '}' +
            '#' + ID + ' .dr-search-input, #' + ID + ' .dr-set-search-input {' +
                '-webkit-backdrop-filter: none !important; backdrop-filter: none !important;' +
                'background-color: rgba(8,8,11,.18) !important;' +
            '}' +
            '#' + ID + ' .dr-search-icon, #' + ID + ' .dr-set-search-icon { z-index: 3; }' +
            '#' + ID + ' .dr-bg-glass .dr-bg::after {' +
                'background: linear-gradient(180deg, rgba(0,0,0,.20), rgba(0,0,0,.46));' +
            '}' +
            '#' + ID + ' .dr-bg-glass .dr-set-rowbtn,' +
            '#' + ID + ' .dr-bg-glass .dr-about-btn,' +
            '#' + ID + ' .dr-bg-glass .dr-tab,' +
            '#' + ID + ' .dr-bg-glass .dr-money,' +
            '#' + ID + ' .dr-bg-glass .dr-modal-close {' +
                'background-color: rgba(255,255,255,.09) !important;' +
                '-webkit-backdrop-filter: blur(10px) saturate(120%);' +
                'backdrop-filter: blur(10px) saturate(120%);' +
            '}' +
            '#' + ID + ' .dr-bg-glass .dr-nav-item:hover {' +
                'background-color: rgba(255,255,255,.07) !important;' +
            '}' +
            '#' + ID + '.dr-bg-preview > * { visibility: hidden !important; }' +
            '#' + ID + '.dr-bg-preview > .dr-bg { visibility: visible !important; }' +
            '#' + ID + '.dr-bg-preview > .dr-bg-back { visibility: visible !important; }' +
            '#' + ID + ' .dr-bg-back {' +
                'position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%); z-index: 6;' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'padding: 9px 18px; font: inherit; font-size: 12.5px; font-weight: 800;' +
                'letter-spacing: .2px; cursor: pointer; white-space: nowrap;' +
                'color: var(--dr-accent, #5bc0de); background: rgba(0,0,0,.35);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .70); border-radius: 10px;' +
                'box-shadow: 0 12px 34px rgba(0,0,0,.6);' +
            '}' +
            '#' + ID + ' .dr-bg-back[hidden] { display: none !important; }' +
            '#' + ID + ' .dr-bg-back:hover {' +
                'background: rgba(var(--dr-accent-rgb), .14); border-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-top-bar {' +
                'display: flex; align-items: center; justify-content: space-between;' +
                'position: fixed; top: 0; left: 0; right: 0; padding: 12px 24px; min-height: 64px;' +
                'pointer-events: none; gap: 16px; z-index: 1004;' +
            '}' +
            '#' + ID + ' .dr-left-section, #' + ID + ' .dr-right-section { display: flex; align-items: center; gap: 20px; pointer-events: auto; }' +
            '#' + ID + ' .dr-left-section { flex-shrink: 1; min-width: 0; }' +
            '#' + ID + ' .dr-right-section { flex-shrink: 0; width: 336px; min-width: 336px; justify-content: flex-end; }' +
            '#' + ID + ' .dr-logo-wrap { position: relative; display: inline-flex; align-items: center; flex: 0 0 auto; margin-left: -16px; }' +
            '#' + ID + ' .dr-top-shade {' +
                'position: absolute; top: 0; left: 0; width: var(--dr-rail); height: 160px;' +
                'background: linear-gradient(180deg, rgba(0,0,0,.86) 0%, rgba(0,0,0,.62) 30%, rgba(0,0,0,.28) 62%, rgba(0,0,0,0) 100%);' +
                'pointer-events: none; z-index: 1002;' +
            '}' +
            '#' + ID + ' .dr-logo { position: relative; z-index: 3; display: block; width: 212px; height: auto; max-width: 212px; object-fit: contain; user-select: none; pointer-events: none; flex-shrink: 0; }' +

            '#' + ID + ' .dr-nav-buttons { display: flex; align-items: center; gap: 8px; flex-wrap: nowrap; margin-left: 34px; }' +
            '#' + ID + ' .dr-nav-buttons a {' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'padding: 8px 18px; font-size: 14px; font-weight: 700; letter-spacing: .2px;' +
                'color: #dde5f3; text-decoration: none;' +
                'background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10);' +
                'border-radius: 8px; cursor: pointer; user-select: none;' +
                'white-space: nowrap;' +
                'transition: background .15s ease, color .15s ease, border-color .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-nav-buttons a:hover {' +
                'background: rgba(255,255,255,.12); border-color: rgba(var(--dr-accent-rgb),.45); color: #fff;' +
            '}' +
            '#' + ID + ' .dr-nav-buttons a:active { transform: scale(.97); }' +
            '#' + ID + ' .dr-nav-buttons a.active {' +
                'background: rgba(var(--dr-accent-rgb),.20); border-color: rgba(var(--dr-accent-rgb),.55); color: #fff;' +
                'box-shadow: inset 0 0 0 1px rgba(var(--dr-accent-rgb),.18);' +
            '}' +

            '#' + ID + ' .dr-search-container { position: relative; display: flex; flex-direction: column; margin-left: 4px; width: 420px; flex-shrink: 1; min-width: 130px; }' +
            '#' + ID + ' .dr-search-input {' +
                'width: 100%; padding: 10px 16px 10px 38px; font-size: 14px; color: #e6e6e6;' +
                'background: #0a0a0c; border: 1px solid #222; border-radius: 8px; outline: none;' +
                'transition: border-color .25s ease, box-shadow .25s ease, background .25s ease;' +
                'box-shadow: inset 0 2px 4px rgba(0,0,0,.2);' +
            '}' +
            '#' + ID + ' .dr-search-input:focus {' +
                'border-color: var(--dr-accent, #5bc0de); background: #111;' +
                'box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.15), inset 0 2px 4px rgba(0,0,0,.2);' +
            '}' +
            '#' + ID + ' .dr-search-icon { position: absolute; left: 14px; width: 16px; height: 16px; color: var(--dr-accent, #5bc0de); opacity: .9; pointer-events: none; }' +
            '#' + ID + ' .dr-search-icon svg { width: 16px; height: 16px; display: block; stroke: currentColor; fill: none; }' +
            '#' + ID + ' .dr-search-icon svg path { stroke: currentColor !important; }' +
            '#' + ID + ' .dr-search-container:focus-within .dr-search-icon { opacity: 1; }' +
            '#' + ID + ' .dr-search-input {' +
                'border: 1px solid #2a2d33 !important; background: #0a0a0c !important;' +
                'box-shadow: inset 0 2px 4px rgba(0,0,0,.2) !important; outline: none !important;' +
                'color: #e6e6e6 !important; -webkit-text-fill-color: #e6e6e6;' +
            '}' +
            '#' + ID + ' .dr-search-input:focus, #' + ID + ' .dr-search-input:focus-visible {' +
                'border-color: var(--dr-accent, #5bc0de) !important;' +
                'box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.15), inset 0 2px 4px rgba(0,0,0,.2) !important;' +
                'outline: none !important;' +
            '}' +
            '#' + ID + ' .dr-search-input::placeholder { color: #6b727c !important; }' +
            '#' + ID + ' .dr-search-dropdown {' +
                'display: none; position: absolute; top: calc(100% + 8px); left: 0; width: 100%;' +
                'background: #0d0d10; border: 1px solid #222; border-radius: 12px; padding: 6px;' +
                'box-shadow: 0 12px 32px rgba(0,0,0,.9); z-index: 10; flex-direction: column; gap: 2px;' +
            '}' +
            '#' + ID + ' .dr-search-dropdown a {' +
                'display: block; padding: 11px 14px; font-size: 13px; font-weight: 700;' +
                'color: #e6e6e6; text-decoration: none; border-radius: 8px;' +
            '}' +
            '#' + ID + ' .dr-search-dropdown a:hover { background: #1a1a1a; color: var(--dr-accent, #5bc0de); }' +

            '#' + ID + ' .dr-sidebar {' +
                'position: fixed; top: 0; left: 0; bottom: 0; width: 244px; height: 100vh;' +
                'z-index: 1001; box-sizing: border-box;' +
                'display: flex; flex-direction: column; gap: 2px;' +
                'background:' +
                    'linear-gradient(180deg, rgba(var(--dr-accent-rgb), .30) 0%,' +
                        ' rgba(var(--dr-accent-rgb), .17) 62%, rgba(var(--dr-accent-rgb), .11) 100%),' +
                    '#0c1017;' +
                'border: 0; border-right: 1px solid rgba(var(--dr-accent-rgb), .22); border-radius: 0;' +
                'padding: 100px 10px 16px; pointer-events: auto; overflow-y: auto;' +
                'box-shadow: 10px 0 34px rgba(0,0,0,.42);' +
                'scrollbar-width: thin; scrollbar-color: rgba(var(--dr-accent-rgb), .35) transparent;' +
            '}' +
            '#' + ID + ' .dr-online {' +
                'display: flex; align-items: center; gap: 6px; margin: 2px 0 8px 10px;' +
                'font-size: 10.5px; font-weight: 800; letter-spacing: .4px; text-transform: uppercase;' +
                'color: #7f8a9b;' +
            '}' +
            '#' + ID + ' .dr-online[hidden] { display: none; }' +
            '#' + ID + ' .dr-online-dot {' +
                'width: 6px; height: 6px; border-radius: 50%; background: #2ecc71;' +
                'animation: drDotPulse 1.6s ease-in-out infinite;' +
            '}' +
            '#' + ID + ' .dr-online-dot.dr-dot-wait {' +
                'background: #f1c40f; animation: drDotWait 1s ease-in-out infinite;' +
            '}' +
            '#' + ID + ' .dr-online-dot.dr-dot-off {' +
                'background: #e74c3c; animation: none; box-shadow: 0 0 6px rgba(231,76,60,.55);' +
            '}' +
            '#' + ID + ' .dr-online-count {' +
                'color: #e8edf5; font-weight: 900; display: inline-block; min-width: 10px;' +
                'text-align: right; font-variant-numeric: tabular-nums;' +
                'transition: opacity .16s ease;' +
            '}' +
            '#' + ID + ' .dr-online-dot {' +
                'transition: box-shadow .3s ease;' +
            '}' +            '#' + ID + ' .dr-sidebar::-webkit-scrollbar { width: 5px; }' +
            '#' + ID + ' .dr-sidebar::-webkit-scrollbar-thumb { background: rgba(var(--dr-accent-rgb), .35); border-radius: 10px; }' +
            '#' + ID + ' .dr-rail-sep {' +
                'position: relative; flex: 0 0 auto; height: 16px; margin: -14px 8px 22px;' +
            '}' +
            '#' + ID + ' .dr-rail-sep::before {' +
                'content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 1px;' +
                'background: linear-gradient(90deg, rgba(var(--dr-accent-rgb), 0) 0%,' +
                    ' rgba(var(--dr-accent-rgb), .45) 16%, rgba(var(--dr-accent-rgb), .85) 50%,' +
                    ' rgba(var(--dr-accent-rgb), .45) 84%, rgba(var(--dr-accent-rgb), 0) 100%);' +
            '}' +
            '#' + ID + ' .dr-rail-sep::after {' +
                'content: ""; position: absolute; left: 50%; top: 50%; width: 5px; height: 5px;' +
                'transform: translate(-50%, -50%) rotate(45deg); border-radius: 1px;' +
                'background: var(--dr-accent, #5bc0de); box-shadow: 0 0 9px var(--dr-accent-glow);' +
            '}' +
            '#' + ID + '.dr-nav-collapsed .dr-rail-sep { margin-left: 10px; margin-right: 10px; }' +
            '/* the blue rail is connected to the page: content starts beside it */' +
            '#' + ID + ' .dr-center-wrapper {' +
                'margin: 118px 20px 56px;' +
                'margin-left: calc(244px + max(0px, (100vw - 244px - 1180px) / 2));' +
                'width: auto; max-width: 1180px;' +
            '}' +
            '@media (max-width: 1080px) {' +
                '#' + ID + ' { --dr-rail: 208px; }' +
                '#' + ID + ' .dr-sidebar { width: 208px; }' +
                '#' + ID + ' .dr-center-wrapper { margin-left: 224px; }' +
            '}' +
            '@media (max-width: 760px) {' +
                '#' + ID + ' .dr-sidebar { display: none; }' +
                '#' + ID + ' .dr-center-wrapper { margin-left: 20px; }' +
            '}' +
            '/* collapsed state: icons only */' +
            '#' + ID + '.dr-nav-collapsed { --dr-rail: 68px; }' +
            '#' + ID + '.dr-nav-collapsed .dr-sidebar { width: 68px; padding-left: 8px; padding-right: 8px; }' +
            '#' + ID + '.dr-nav-collapsed .dr-nav-label, #' + ID + '.dr-nav-collapsed .dr-nav-tag,' +
            '#' + ID + '.dr-nav-collapsed .dr-badge { display: none; }' +
            '#' + ID + '.dr-nav-collapsed .dr-nav-item { justify-content: center; padding: 11px 0; }' +
            '#' + ID + '.dr-nav-collapsed .dr-center-wrapper { margin-left: 88px; }' +
            '#' + ID + ' .dr-nav-item {' +
                'display: flex; align-items: center; gap: 12px; flex: 0 0 auto; width: 100%;' +
                'box-sizing: border-box; padding: 11px 12px; margin-bottom: 0;' +
                'font-size: 14px; font-weight: 600; color: #dbe6ff; text-decoration: none;' +
                'border-radius: 8px; position: relative;' +
                'transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-nav-label {' +
                'flex: 1 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-nav-glyph {' +
                'display: inline-block; position: relative; width: 28px; height: 16px;' +
                'line-height: 0; vertical-align: middle; flex: 0 0 auto; color: #fff;' +
            '}' +
            '#' + ID + ' .dr-nav-glyph svg {' +
                'position: absolute; top: 50%; left: 50%; width: 22px; height: 22px;' +
                'transform: translate(-50%, -50%); display: block;' +
            '}' +
            '#' + ID + ' .dr-nav-item:hover { background: var(--dr-hover); }' +
            '#' + ID + ' .dr-nav-item:active { background: var(--dr-press); }' +
            '#' + ID + ' .dr-nav-item.active {' +
                'background: var(--dr-tile); color: #fff;' +
                'box-shadow: inset 0 0 0 1px var(--dr-stroke);' +
            '}' +
            '#' + ID + ' .dr-nav-item.dr-report-on {' +
                'background: var(--dr-tile); color: #fff;' +
                'box-shadow: inset 0 0 0 1px var(--dr-stroke);' +
            '}' +
            '#' + ID + ' .dr-nav-item.active .dr-nav-icon { color: #fff; opacity: 1; }' +
            '#' + ID + ' .dr-nav-tag {' +
                'flex: 0 0 auto; margin-left: auto; font-size: 10.5px; font-weight: 800; letter-spacing: .2px;' +
                'color: var(--dr-pill-fg); background: var(--dr-pill-bg); border-radius: 999px; padding: 3px 10px;' +
            '}' +
            '#' + ID + ' .dr-badge {' +
                'margin-left: 8px; color: var(--dr-pill-fg); font-size: 11.5px; font-weight: 800;' +
                'background: var(--dr-pill-bg); border: 0; padding: 2px 8px; border-radius: 999px;' +
                'line-height: 1.35; text-shadow: none;' +
            '}' +
            '#' + ID + ' .dr-badge[hidden] { display: none; }' +

            '#' + ID + ' .dr-upgrade {' +
                'display: flex; align-items: center; justify-content: center; padding: 10px;' +
                'font-size: 13px; font-weight: 800; color: #fff; text-decoration: none;' +
                'background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%); border-radius: 8px;' +
                'text-shadow: 0 1px 2px rgba(0,0,0,.3); letter-spacing: .5px;' +
                'box-shadow: 0 4px 15px rgba(52,152,219,.4); user-select: none;' +
                'transition: box-shadow .2s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-upgrade:hover { box-shadow: 0 4px 22px rgba(52,152,219,.7); }' +
            '#' + ID + ' .dr-upgrade:active { transform: scale(.98); }' +

            '#' + ID + ' .dr-top-right-box {' +
                'display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 12px; flex-shrink: 0;' +
                'background: #101116;' +
                'border: 1px solid rgba(255,255,255,.10); border-radius: 8px;' +
                'box-shadow: 0 6px 22px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.045);' +
            '}' +
            '#' + ID + ' .dr-top-right-box a, #' + ID + ' .dr-top-right-box span { font-size: 14px; }' +
            '#' + ID + ' .dr-money {' +
                'display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 7px;' +
                'color: #e6e6e6; text-decoration: none; font-weight: 800; cursor: pointer; user-select: none;' +
                'border-radius: 6px; transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-money:hover { background: rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-money .icon-nav-robux, #' + ID + ' .dr-money .icon-nav-tix {' +
                'width: 28px !important; height: 28px !important;' +
                'min-width: 0; max-width: none; max-height: none;' +
                'display: block; flex: 0 0 auto;' +
                'transform: scale(.79); transform-origin: 50% 50%;' +
                'margin: -3px;' +
                'image-rendering: -webkit-optimize-contrast;' +
                'filter: brightness(1.28) contrast(1.08) drop-shadow(0 0 7px rgba(255,255,255,.20));' +
            '}' +
            '#' + ID + ' .dr-money-amount {' +
                'font-size: 14px !important; font-weight: 800; line-height: 1; letter-spacing: .2px;' +
                'color: #f2f5f9; font-variant-numeric: tabular-nums;' +
            '}' +
            '#' + ID + ' .dr-money[data-found="0"] { color: #8d96a5; }' +
            '#' + ID + ' .dr-money[data-found="0"] .dr-money-amount { color: #8d96a5; font-weight: 700; }' +
            '#' + ID + ' .dr-user {' +
                'display: flex; align-items: center; gap: 9px; font-weight: 700; color: #e6e6e6;' +
                'flex: 0 0 auto; min-width: 0; max-width: 220px; overflow: hidden;' +
                'cursor: pointer; border-radius: 10px; padding: 3px 6px; margin: -3px -6px;' +
                'transition: background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-user:hover { background: rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-user:hover #dr-user-name { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-user:focus-visible { outline: 2px solid var(--dr-accent, #5bc0de); outline-offset: 2px; }' +
            '#' + ID + ' #dr-user-name {' +
                'flex: 0 0 auto; display: block; min-width: 92px; max-width: 180px;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
                'color: #e6e6e6; -webkit-text-fill-color: currentColor;' +
            '}' +
            '#' + ID + ' .dr-verified-tick {' +
                'width: 13px !important; height: 13px !important; max-width: 13px; max-height: 13px;' +
                'flex: 0 0 auto; object-fit: contain;' +
                'filter: drop-shadow(0 0 6px rgba(var(--dr-accent-rgb),.45));' +
            '}' +
            '#' + ID + ' .dr-verified-tick[hidden] { display: none !important; }' +
            '#' + ID + ' .dr-right-section .dr-gear { min-width: 22px; }' +
            '#' + ID + ' .dr-verified-big {' +
                'width: 22px !important; height: 22px !important; max-width: 22px; max-height: 22px;' +
            '}' +
            '#' + ID + ' .dr-money:hover, #' + ID + ' .dr-money:hover span { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-gear {' +
                'position: relative; display: flex; align-items: center; font-size: 13px;' +
                'color: #e6e6e6; cursor: pointer; transition: color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-gear > span[class*="icon-nav-settings"] {' +
                'width: 28px !important; height: 28px !important;' +
                'max-width: none; max-height: none;' +
                'display: block; flex: 0 0 auto;' +
                'transform: scale(.79); transform-origin: 50% 50%;' +
                'margin: -3px; transition: transform .18s ease;' +
                'image-rendering: -webkit-optimize-contrast;' +
                'filter: brightness(1.28) contrast(1.08) drop-shadow(0 0 7px rgba(255,255,255,.20));' +
            '}' +
            '#' + ID + ' .dr-gear:hover { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-gear:hover > span[class*="icon-nav-settings"] {' +
                'transform: scale(.79) rotate(45deg);' +
            '}' +
            '#' + ID + ' .dr-settings-menu {' +
                'display: none; position: absolute; top: calc(100% + 15px); right: 0; min-width: 150px;' +
                'background: #0d0d10; border: 1px solid #222; border-radius: 10px; padding: 6px;' +
                'box-shadow: 0 8px 24px rgba(0,0,0,.8); z-index: 10;' +
            '}' +
            '#' + ID + ' .dr-settings-menu.open { display: block; }' +
            '#' + ID + ' .dr-settings-menu a {' +
                'display: block; padding: 8px 12px; font-size: 13px; font-weight: 700;' +
                'color: #e6e6e6; text-decoration: none; border-radius: 6px;' +
            '}' +
            '#' + ID + ' .dr-settings-menu a:hover { background: #1a1a1a; color: var(--dr-accent, #5bc0de); }' +

            '/* ---- profile page ---- */' +
            '#' + ID + ' .dr-center-wrapper.dr-wide { max-width: 1040px; }' +
            '#' + ID + ' .dr-pcard {' +
                'width: 100%; background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 16px; padding: 18px 20px;' +
                'background: rgba(13,13,16,.92);' +
                'box-shadow: 0 10px 30px rgba(0,0,0,.45);' +
            '}' +
            '#' + ID + ' .dr-pcard[hidden] { display: none; }' +
            '#' + ID + ' .dr-pcard-title {' +
                'font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;' +
                'color: #fff; margin: 0 0 12px; display: flex; align-items: center; gap: 8px;' +
            '}' +
            '#' + ID + ' .dr-pcard-title .dr-count { color: #8a919b; font-weight: 700; }' +
            '#' + ID + ' .dr-pcard-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }' +
            '#' + ID + ' .dr-pcard-head .dr-pcard-title { margin-bottom: 0; }' +
            '#' + ID + ' .dr-see-more {' +
                'font-size: 12px; font-weight: 700; color: #fff; background: var(--dr-accent-2, #2f9fbe);' +
                'border-radius: 5px; padding: 5px 12px; text-decoration: none; white-space: nowrap;' +
                'transition: background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-see-more:hover { background: var(--dr-accent-2, #2f9fbe); }' +
            '#' + ID + ' .dr-phead { display: flex; gap: 22px; align-items: flex-start; position: relative; z-index: 6; }' +
            '#' + ID + ' .dr-pavatar-wrap { position: relative; flex-shrink: 0; }' +
            '#' + ID + ' .dr-pavatar {' +
                'width: 96px; height: 96px; border-radius: 50%; object-fit: cover;' +
                'border: 3px solid var(--dr-accent, #5bc0de); box-shadow: 0 0 25px rgba(var(--dr-accent-rgb),.35); background: #0e1114;' +
            '}' +
            '#' + ID + ' .dr-pavatar.dr-head-fb { font-size: 38px; }' +
            '#' + ID + ' .dr-pstatus {' +
                'position: absolute; right: 2px; bottom: 2px; width: 16px; height: 16px;' +
                'border-radius: 50%; border: 2px solid #0d0d10; background: #555;' +
            '}' +
            '#' + ID + ' .dr-pstatus.dr-online { background: #2ecc71; }' +
            '#' + ID + ' .dr-phead-right { min-width: 0; flex: 1; }' +
            '#' + ID + ' .dr-pname { font-size: 27px; font-weight: 800; color: #fff; margin: 0 0 4px; letter-spacing: .3px; }' +
            '#' + ID + ' .dr-name-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 4px; position: relative; }' +
            '#' + ID + ' .dr-name-row .dr-pname { margin: 0; }' +
            '#' + ID + ' .dr-dots-wrap {' +
                'position: absolute; right: 18px; top: 14px; z-index: 2147483000;' +
            '}' +
            '#' + ID + ' .dr-dots {' +
                'width: 34px; height: 30px; border-radius: 8px; cursor: pointer; display: block;' +
                'background: transparent; border: 1px solid rgba(255,255,255,.12); color: #c7ced4;' +
                'font-size: 18px; line-height: 1; font-weight: 800; letter-spacing: 1px; font-family: inherit;' +
                'transition: border-color .2s ease, color .2s ease, background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-dots:hover, #' + ID + ' .dr-dots.dr-dots-open {' +
                'border-color: var(--dr-accent, #5bc0de); color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10);' +
            '}' +
            '#' + ID + ' .dr-dots-menu {' +
                'position: absolute; right: 0; top: calc(100% + 8px); min-width: 176px; z-index: 2147483000;' +
                'background: #0d0d10; border: 1px solid #222; border-radius: 10px; padding: 6px;' +
                'box-shadow: 0 12px 32px rgba(0,0,0,.85); display: flex; flex-direction: column;' +
            '}' +
            '#' + ID + ' .dr-dots-menu[hidden] { display: none; }' +
            '#' + ID + ' .dr-dots-entry {' +
                'display: block; padding: 9px 12px; font-size: 13px; font-weight: 600;' +
                'color: #e6e6e6; text-decoration: none; border-radius: 7px;' +
                'transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-dots-entry:hover { background: #1a1a1a; color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-dots-sep {' +
                'display: block; height: 1px; margin: 6px 4px;' +
                'background: rgba(255,255,255,.09);' +
            '}' +
            '#' + ID + ' .dr-dots-entry.dr-dots-getbadge,' +
            '#' + ID + ' .dr-dots-entry.dr-dots-getbadge:visited {' +
                'margin-top: 2px; text-align: center; font-weight: 800; letter-spacing: .3px;' +
                'color: #fff; background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%);' +
                'box-shadow: 0 4px 14px rgba(52,152,219,.35);' +
            '}' +
            '#' + ID + ' .dr-dots-entry.dr-dots-getbadge:hover {' +
                'color: #fff; background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%);' +
                'box-shadow: 0 6px 18px rgba(52,152,219,.55);' +
            '}' +
            '#' + ID + ' .dr-status-editor {' +
                'display: flex; align-items: center; gap: 8px; margin-top: 10px; flex-wrap: wrap; width: 100%;' +
            '}' +
            '#' + ID + ' .dr-status-editor[hidden] { display: none; }' +
            '#' + ID + ' .dr-status-input {' +
                'flex: 1; min-width: 220px; background: #0a0a0c; border: 1px solid #222;' +
                'border-radius: 9px; padding: 9px 12px; color: #e6e6e6; font-size: 13px; outline: none;' +
            '}' +
            '#' + ID + ' .dr-status-input:focus { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-status-save {' +
                'background: var(--dr-accent-2, #2f9fbe); color: #fff; border: none; border-radius: 9px;' +
                'padding: 9px 14px; font-size: 12px; font-weight: 700; cursor: pointer;' +
                'transition: background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-status-save:hover { background: var(--dr-accent-2, #2f9fbe); }' +
            '#' + ID + ' .dr-status-cancel {' +
                'background: transparent; color: #9aa4ad; border: 1px solid rgba(255,255,255,.12);' +
                'border-radius: 9px; padding: 9px 12px; font-size: 12px; font-weight: 600; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-status-cancel:hover { color: #fff; border-color: rgba(255,255,255,.25); }' +
            '#' + ID + ' .dr-status-note { font-size: 11px; font-weight: 600; color: #e0a53c; width: 100%; }' +
            '#' + ID + ' .dr-status-note[hidden] { display: none; }' +
            '#' + ID + ' .dr-statline {' +
                'display: flex; align-items: center; gap: 24px; width: 100%; flex-wrap: wrap; margin-top: 14px;' +
            '}' +
            '#' + ID + ' .dr-statline .dr-stats { margin-top: 0; }' +
            '#' + ID + ' .dr-actions { display: flex; gap: 8px; margin-left: auto; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-actions[hidden] { display: none; }' +
            '#' + ID + ' .dr-action-btn {' +
                'background: rgba(0,0,0,.35); border: 1px solid rgba(255,255,255,.16); color: #e6e6e6;' +
                'padding: 9px 20px; border-radius: 5px; font-size: 13px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: background .2s ease, transform .1s ease, border-color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-action-btn:hover { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.28); }' +
            '#' + ID + ' .dr-action-btn:active { transform: scale(.97); }' +
            '#' + ID + ' .dr-action-danger { background: rgba(217,56,58,.08); border-color: #d9383a; color: #ff5555; }' +
            '#' + ID + ' .dr-action-danger:hover { background: rgba(217,56,58,.16); border-color: #ff5555; }' +
            '#' + ID + ' button:focus, #' + ID + ' a:focus, #' + ID + ' input:focus, #' + ID + ' select:focus { outline: none !important; }' +
            '#' + ID + ' button:focus-visible, #' + ID + ' a:focus-visible {' +
                'outline: 2px solid var(--dr-accent, #5bc0de); outline-offset: 2px;' +
            '}' +
            '#' + ID + ' .dr-action-danger:focus-visible { outline-color: #d9383a; }' +
            '#__next button:focus, #__next a:focus, #__next input:focus, #__next select:focus, #__next textarea:focus { outline: none !important; }' +
            '#__next button:focus-visible, #__next a:focus-visible {' +
                'outline: 2px solid var(--dr-accent, #5bc0de) !important; outline-offset: 2px;' +
            '}' +
            '#' + ID + ' .dr-accept-ok, #' + ID + ' .dr-lfc-ok, #' + ID + ' .dr-money-open-btn,' +
            '#' + ID + ' .dr-tos-tab-on, #' + ID + ' .dr-about-btn-accent, #' + ID + ' .dr-lfc-cancel {' +
                'border-color: transparent !important;' +
            '}' +
            '#' + ID + ' .dr-report-abuse {' +
                'font-size: 12px; font-weight: 700; color: #ff5555; text-decoration: none;' +
                'border: 1px solid rgba(217,56,58,.55); padding: 9px 14px; border-radius: 5px;' +
                'margin-left: 8px; white-space: nowrap; transition: background .2s ease, border-color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-report-abuse:hover { background: rgba(217,56,58,.14); border-color: #ff5555; }' +
            '#' + ID + ' .dr-badges { display: inline-flex; align-items: center; gap: 6px; min-height: 26px; min-width: 96px; }' +
            '#' + ID + ' .dr-badges img { width: 26px; height: 26px; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-badges span { font-size: 26px; display: inline-flex; align-items: center; line-height: 1; }' +
            '#' + ID + ' .dr-badge-wrap { position: relative; display: inline-flex; align-items: center; cursor: help; }' +
            '#' + ID + ' .dr-name-feed {' +
                '-webkit-background-clip: text; background-clip: text;' +
                'color: transparent; -webkit-text-fill-color: transparent;' +
            '}' +
            '#' + ID + ' .dr-name-feed.dr-name-rainbow {' +
                'background-image: linear-gradient(92deg,#ff4d6d,#ffd24a,#1fbf7a,#7de1ff,#a855f7,#ff4d6d) !important;' +
                'background-size: 300% 100%; animation: drNameFeed 8s linear infinite;' +
                'background-repeat: repeat; will-change: background-position;' +
            '}' +
            '@keyframes drNameFeed { from { background-position: 0% 50%; } to { background-position: 300% 50%; } }' +            '#' + ID + ' .dr-founder-wrap { display: inline-flex; align-items: center; }' +
            '#' + ID + ' .dr-founder-wrap .dr-founder-d {' +
                'width: 26px; height: 26px; border-radius: 8px; display: inline-flex;' +
                'align-items: center; justify-content: center; box-sizing: border-box;' +
                'background: linear-gradient(115deg,' +
                    ' #ff4d6d, #ff9f43, #ffe66d, #4ade80, #38bdf8, #a78bfa, #ff4d6d);' +
                'background-size: 300% 300%;' +
                'background-position: 0% 50%;' +
                'animation: dr-founder-hue 6s linear infinite !important;' +
                'transition: transform .18s ease;' +
            '}' +
            '#' + ID + ' .dr-founder-wrap .dr-founder-letter {' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'width: 12.33px; height: 15px; line-height: 15px;' +
                'font-size: 15px; font-weight: 900; letter-spacing: 0;' +
                'color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.5);' +
            '}' +
            '@keyframes dr-founder-hue {' +
                'from { filter: hue-rotate(0deg); }' +
                'to { filter: hue-rotate(360deg); }' +
            '}' +
            '#' + ID + ' .dr-founder-wrap:hover .dr-founder-d {' +
                'transform: translateY(-1px) scale(1.06);' +
            '}' +
            '/* supporter tiers: same D tile, own colour palette + own pulsing glow */' +
            '#' + ID + ' .dr-tier-wrap { display: inline-flex; align-items: center; }' +
            '#' + ID + ' .dr-tier {' +
                'flex: 0 0 auto; width: 26px; height: 26px; border-radius: 8px; display: inline-flex;' +
                'align-items: center; justify-content: center; box-sizing: border-box;' +
                'position: relative; overflow: hidden;' +
                'font-size: 15px; font-weight: 900; line-height: 1; letter-spacing: 0; color: #fff;' +
                'text-shadow: 0 1px 1px rgba(0,0,0,.55);' +
                'border: 1px solid rgba(255,255,255,.28);' +
                'background-size: 300% 300%;' +
                'background-position: 0% 50%;' +
                'transition: transform .18s ease;' +
            '}' +
            '#' + ID + ' .dr-tier::after {' +
                'content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;' +
                'background: linear-gradient(180deg, rgba(255,255,255,.32), rgba(255,255,255,0) 55%);' +
            '}' +
            '#' + ID + ' .dr-tier .dr-tier-letter {' +
                'position: relative; z-index: 1;' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'width: 12.33px; height: 15px; line-height: 15px;' +
                'font-size: 15px; font-weight: 900; letter-spacing: 0;' +
                'color: rgb(255,255,255); text-shadow: 0 1px 2px rgba(0,0,0,.45);' +
            '}' +
            '@keyframes dr-tier-flow {' +
                'from { background-position: 0% 50%; }' +
                'to { background-position: 300% 50%; }' +
            '}' +
            '#' + ID + ' .dr-tier-bronze {' +
                'background: linear-gradient(115deg, #f2a35e, #c87a34, #8a4f1c, #e79a55, #c87a34, #f2a35e);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-bronze 3.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-iron {' +
                'background: linear-gradient(115deg, #eef2f6, #b9c4cf, #7d8894, #dfe6ec, #b9c4cf, #eef2f6);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-iron 3.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-gold {' +
                'background: linear-gradient(115deg, #ffe9a3, #f0c249, #b07f10, #ffe08a, #f0c249, #ffe9a3);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-gold 3.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-diamond {' +
                'background: linear-gradient(115deg, #d8f8ff, #7fdcf5, #2f9dc4, #b7f3ff, #7fdcf5, #d8f8ff);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-diamond 3.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-ruby {' +
                'background: linear-gradient(115deg, #ffb3c0, #e0355a, #8d0f2c, #ff8fa3, #e0355a, #ffb3c0);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-ruby 3.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-emerald {' +
                'background: linear-gradient(115deg, #b7f7d8, #2ecc85, #0b6f46, #8bf0c0, #2ecc85, #b7f7d8);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-emerald 3.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-sapphire {' +
                'background: linear-gradient(115deg, #f0c4ff, #a855f7, #5b21b6, #f472b6, #a855f7, #f0c4ff);' +
                'animation: dr-tier-flow 5.5s linear infinite !important,' +
                    ' dr-tier-pulse-sapphire 3s ease-in-out infinite !important,' +
                    ' dr-tier-core 2.2s ease-in-out infinite !important;' +
            '}' +
            '@keyframes dr-tier-pulse-bronze {' +
                '0%, 100% { box-shadow: 0 0 3px rgba(224,138,75,.30); }' +
                '50% { box-shadow: 0 0 13px rgba(224,138,75,.85); }' +
            '}' +
            '@keyframes dr-tier-pulse-iron {' +
                '0%, 100% { box-shadow: 0 0 3px rgba(200,210,220,.30); }' +
                '50% { box-shadow: 0 0 13px rgba(200,210,220,.85); }' +
            '}' +
            '@keyframes dr-tier-pulse-gold {' +
                '0%, 100% { box-shadow: 0 0 3px rgba(255,210,74,.30); }' +
                '50% { box-shadow: 0 0 13px rgba(255,210,74,.85); }' +
            '}' +
            '@keyframes dr-tier-pulse-diamond {' +
                '0%, 100% { box-shadow: 0 0 3px rgba(125,225,255,.30); }' +
                '50% { box-shadow: 0 0 14px rgba(125,225,255,.90); }' +
            '}' +
            '@keyframes dr-tier-pulse-ruby {' +
                '0%, 100% { box-shadow: 0 0 4px rgba(255,77,109,.35); }' +
                '50% { box-shadow: 0 0 16px rgba(255,77,109,.95); }' +
            '}' +
            '@keyframes dr-tier-pulse-emerald {' +
                '0%, 100% { box-shadow: 0 0 5px rgba(31,191,122,.40); }' +
                '50% { box-shadow: 0 0 19px rgba(31,191,122,1); }' +
            '}' +
            '@keyframes dr-tier-pulse-sapphire {' +
                '0%, 100% { box-shadow: 0 0 6px rgba(168,85,247,.45); }' +
                '50% { box-shadow: 0 0 22px rgba(168,85,247,1); }' +
            '}' +
            '@keyframes dr-tier-core {' +
                '0%, 100% { filter: brightness(1); }' +
                '50% { filter: brightness(1.18); }' +
            '}' +
            '#' + ID + ' .dr-tier-diamond::before,' +
            '#' + ID + ' .dr-tier-ruby::before,' +
            '#' + ID + ' .dr-tier-emerald::before,' +
            '#' + ID + ' .dr-tier-sapphire::before {' +
                'content: ""; position: absolute; inset: -60% -85%; z-index: 2; pointer-events: none;' +
                'background: linear-gradient(115deg, rgba(255,255,255,0) 42%,' +
                    ' rgba(255,255,255,.55) 50%, rgba(255,255,255,0) 58%);' +
                'transform: translateX(-80%);' +
            '}' +
            '#' + ID + ' .dr-tier-diamond::before {' +
                'animation: dr-tier-shine 4.6s ease-in-out infinite !important;' +
            '}' +
            '@keyframes dr-tier-shine {' +
                '0%, 55% { transform: translateX(-80%); opacity: .0; }' +
                '62% { opacity: .9; }' +
                '100% { transform: translateX(80%); opacity: 0; }' +
            '}' +
            '#' + ID + ' .dr-tier-ruby::before {' +
                'background: linear-gradient(115deg, rgba(255,255,255,0) 40%,' +
                    ' rgba(255,255,255,.75) 50%, rgba(255,255,255,0) 60%);' +
                'animation: dr-tier-shine 3.4s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-ruby::after {' +
                'background: radial-gradient(circle at 50% 118%, rgba(255,255,255,.55),' +
                    ' rgba(255,255,255,0) 62%);' +
                'animation: dr-tier-inner 2.4s ease-in-out infinite !important;' +
            '}' +
            '@keyframes dr-tier-inner {' +
                '0%, 100% { opacity: .30; }' +
                '50% { opacity: .90; }' +
            '}' +
            '#' + ID + ' .dr-tier-emerald::before {' +
                'background: linear-gradient(115deg, rgba(255,255,255,0) 38%,' +
                    ' rgba(255,255,255,.9) 50%, rgba(255,255,255,0) 62%);' +
                'animation: dr-tier-shine 2.6s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-emerald::after {' +
                'inset: -55%; border-radius: 0; opacity: .55;' +
                'background: conic-gradient(from 0deg,' +
                    ' rgba(255,255,255,0) 0deg, rgba(255,255,255,.85) 42deg,' +
                    ' rgba(255,255,255,0) 84deg, rgba(255,255,255,0) 360deg);' +
                'animation: dr-tier-spin 3.2s linear infinite !important;' +
            '}' +
            '@keyframes dr-tier-spin {' +
                'from { transform: rotate(0deg); }' +
                'to { transform: rotate(360deg); }' +
            '}' +
            '#' + ID + ' .dr-tier-sapphire::before {' +
                'background: linear-gradient(115deg, rgba(255,255,255,0) 36%,' +
                    ' rgba(255,255,255,.95) 50%, rgba(255,255,255,0) 64%);' +
                'animation: dr-tier-shine 2.2s ease-in-out infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-sapphire::after {' +
                'inset: -55%; border-radius: 0; opacity: .6;' +
                'background: conic-gradient(from 0deg,' +
                    ' rgba(255,255,255,0) 0deg, rgba(255,255,255,.95) 28deg,' +
                    ' rgba(255,255,255,0) 56deg,' +
                    ' rgba(255,255,255,0) 180deg, rgba(255,255,255,.8) 208deg,' +
                    ' rgba(255,255,255,0) 236deg, rgba(255,255,255,0) 360deg);' +
                'animation: dr-tier-spin 2.8s linear infinite !important;' +
            '}' +
            '#' + ID + ' .dr-tier-wrap:hover .dr-tier { transform: translateY(-1px) scale(1.06); }' +
            '/* "BADGE APPROVED" announcement */' +
            '#' + ID + ' .dr-toast {' +
                'position: fixed; top: 18px; left: 50%; z-index: 2147483200; pointer-events: none;' +
                'display: flex; align-items: center; gap: 12px; padding: 12px 20px 12px 14px;' +
                'border-radius: 14px; background: rgba(13,13,16,.97);' +
                'border: 1px solid rgba(var(--toast-rgb, 91,192,222), .55);' +
                'box-shadow: 0 20px 46px rgba(0,0,0,.75),' +
                    ' 0 0 22px rgba(var(--toast-rgb, 91,192,222), .35),' +
                    ' inset 0 1px 0 rgba(255,255,255,.06);' +
                'transform: translate(-50%, -18px); opacity: 0;' +
                'animation: dr-toast-in .34s cubic-bezier(.2,.7,.2,1) forwards;' +
            '}' +
            '#' + ID + ' .dr-toast.dr-toast-out {' +
                'animation: dr-toast-out .55s ease forwards;' +
            '}' +
            '#' + ID + ' .dr-toast-mark {' +
                'width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0; display: inline-flex;' +
                'align-items: center; justify-content: center;' +
                'background: linear-gradient(160deg, rgba(var(--toast-rgb, 91,192,222), .95),' +
                    ' rgba(var(--toast-rgb, 91,192,222), .55));' +
                'box-shadow: 0 0 14px rgba(var(--toast-rgb, 91,192,222), .6);' +
            '}' +
            '#' + ID + ' .dr-toast-check { font-size: 18px; font-weight: 900; color: #0b0b0d; line-height: 1; }' +
            '#' + ID + ' .dr-toast-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }' +
            '#' + ID + ' .dr-toast-title {' +
                'font-size: 13px; font-weight: 900; letter-spacing: 1.4px; color: #fff;' +
                'text-shadow: 0 0 14px rgba(var(--toast-rgb, 91,192,222), .8);' +
            '}' +
            '#' + ID + ' .dr-toast-sub {' +
                'font-size: 11px; font-weight: 700; letter-spacing: .6px; white-space: nowrap;' +
                'color: rgba(var(--toast-rgb, 91,192,222), 1);' +
            '}' +
            '@keyframes dr-toast-in {' +
                'to { opacity: 1; transform: translate(-50%, 0); }' +
            '}' +
            '@keyframes dr-toast-out {' +
                'from { opacity: 1; transform: translate(-50%, 0); }' +
                'to { opacity: 0; transform: translate(-50%, -14px); }' +
            '}' +
            '#' + ID + ' .dr-pager { margin-left: auto; display: flex; gap: 7px; align-items: center; }' +
            '#' + ID + ' .dr-pdot {' +
                'width: 13px; height: 13px; border-radius: 50%; border: 2px solid #3c4349;' +
                'background: transparent; cursor: pointer; display: inline-block;' +
                'transition: border-color .2s ease, background .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-pdot:hover { border-color: var(--dr-accent, #5bc0de); transform: scale(1.12); }' +
            '#' + ID + ' .dr-pdot.dr-pdot-on { border-color: var(--dr-accent, #5bc0de); background: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-render-wrap { position: relative; }' +
            '#' + ID + ' .dr-pbio { font-size: 13px; color: #9aa4ad; margin: 0; white-space: pre-line; }' +
            '#' + ID + ' .dr-psocials { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }' +
            '#' + ID + ' .dr-psocial {' +
                'width: 36px; height: 36px; border-radius: 10px; display: inline-flex;' +
                'align-items: center; justify-content: center; overflow: hidden;' +
                'background: transparent; border: 1px solid rgba(255,255,255,.12);' +
                'text-decoration: none; transition: border-color .18s ease, transform .18s ease, box-shadow .18s ease;' +
            '}' +
            '#' + ID + ' .dr-psocial:hover {' +
                'border-color: var(--dr-accent, #5bc0de); transform: translateY(-1px);' +
                'box-shadow: 0 0 12px rgba(var(--dr-accent-rgb),.35);' +
            '}' +
            '#' + ID + ' .dr-psocial .social-link-icon {' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'font-size: 20px; line-height: 1;' +
            '}' +
            '#' + ID + ' .dr-stats { display: flex; gap: 30px; flex-wrap: wrap; margin-top: 14px; }' +
            '#' + ID + ' .dr-stat-label {' +
                'font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;' +
                'color: #8a919b; margin: 0 0 2px;' +
            '}' +
            '#' + ID + ' .dr-stat-link {' +
                'display: block; font-size: 19px; font-weight: 800; color: #eef2f9; margin: 0;' +
                'text-decoration: none; cursor: pointer; transition: color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-stat-link:hover { color: var(--dr-accent); text-decoration: underline; }' +
            '#' + ID + ' .dr-stat-value { font-size: 19px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-pre { white-space: pre-line; font-size: 14px; line-height: 1.55; color: #c7ced4; margin: 0; }' +
            '#' + ID + ' .dr-wearing { display: grid; grid-template-columns: 300px 1fr; gap: 16px; align-items: start; }' +
            '#' + ID + ' .dr-render {' +
                'width: 100%; border-radius: 12px; object-fit: contain;' +
                'background: linear-gradient(180deg, rgba(var(--dr-accent-rgb),.10), rgba(0,0,0,0));' +
                'border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-items { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }' +
            '#' + ID + ' .dr-items-6 { grid-template-columns: repeat(auto-fit, 120px); justify-content: center; gap: 12px; align-items: start; }' +
            '#' + ID + ' .dr-item {' +
                'position: relative; display: block; text-decoration: none; border-radius: 10px;' +
                'overflow: hidden; background: #0d0d10; border: 1px solid rgba(255,255,255,.06);' +
                'transition: border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-item:hover { border-color: var(--dr-accent, #5bc0de); transform: translateY(-2px); }' +
            '#' + ID + ' .dr-item-img { position: relative; display: flex; justify-content: center; }' +
            '#' + ID + ' .dr-item-img img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-item-img .dr-limited-img { width: auto; aspect-ratio: auto; }' +
            '#' + ID + ' .dr-items-6 { grid-template-columns: repeat(6, 130px); justify-content: space-between; }' +
            '#' + ID + ' .dr-items-6 .dr-item-img img:first-child { width: 130px; height: 130px; }' +
            '#' + ID + ' .dr-item-label {' +
                'font-size: 11px; font-weight: 600; color: #c7ced4; margin: 0; padding: 6px 8px;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-limited-img {' +
                'position: absolute; left: 0; bottom: 0; height: 22px; width: auto;' +
                'max-width: 100%; object-fit: contain; object-position: left bottom;' +
                'pointer-events: none; display: block;' +
                'filter: drop-shadow(0 1px 3px rgba(0,0,0,.7));' +
            '}' +
            '#' + ID + ' .dr-groups-big { display: flex; flex-direction: column; gap: 12px; }' +
            '#' + ID + ' .dr-group {' +
                'display: flex; gap: 0; align-items: stretch; border-radius: 12px; overflow: hidden;' +
                'background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-group-cover { flex: 0 0 260px; display: block; background: #0d0d10; }' +
            '#' + ID + ' .dr-group-img {' +
                'width: 100%; height: 100%; min-height: 170px; object-fit: cover; display: block;' +
            '}' +
            '#' + ID + ' .dr-group-body { min-width: 0; flex: 1; padding: 20px 22px; }' +
            '#' + ID + ' .dr-group-name { font-size: 20px; font-weight: 800; color: #fff; margin: 0 0 4px; }' +
            '#' + ID + ' .dr-group-name a { color: inherit; text-decoration: none; }' +
            '#' + ID + ' .dr-group-name a:hover { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-group-desc { font-size: 12px; color: #9aa4ad; margin: 0 0 14px; white-space: pre-line; }' +
            '#' + ID + ' .dr-group-meta { display: flex; gap: 46px; margin-top: auto; }' +
            '#' + ID + ' .dr-group-meta p { margin: 0; }' +
            '#' + ID + ' .dr-group-label {' +
                'font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;' +
                'color: #8a919b; margin: 0 0 2px;' +
            '}' +
            '#' + ID + ' .dr-group-value { font-size: 19px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-groups-grid {' +
                'display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px;' +
            '}' +
            '#' + ID + ' .dr-groups-pager {' +
                'display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 12px;' +
            '}' +
            '#' + ID + ' .dr-group-grid-item {' +
                'display: flex; flex-direction: column; padding: 6px; border-radius: 10px; text-decoration: none;' +
                'background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05); min-width: 0;' +
                'transition: border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-group-grid-item:hover { border-color: rgba(var(--dr-accent-rgb),.4); transform: translateY(-2px); }' +
            '#' + ID + ' .dr-group-grid-img {' +
                'width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; display: block; background: #0d0d10;' +
            '}' +
            '#' + ID + ' .dr-group-grid-name {' +
                'font-size: 12px; font-weight: 700; color: #fff; margin: 7px 0 2px;' +
                'display: flex; align-items: center; gap: 4px; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-group-verified { width: 13px; height: 13px; flex-shrink: 0; }' +
            '#' + ID + ' .dr-group-grid-meta { font-size: 11px; color: #8a919b; margin: 0; line-height: 1.5; }' +
            '#' + ID + ' .dr-view-toggle { display: flex; gap: 6px; }' +
            '#' + ID + ' .dr-view-btn {' +
                'width: 34px; height: 30px; border-radius: 8px; cursor: pointer; display: inline-flex;' +
                'align-items: center; justify-content: center; background: transparent;' +
                'border: 1px solid rgba(255,255,255,.12); color: #8a919b;' +
                'transition: border-color .2s ease, color .2s ease, background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-view-btn span { font-size: 18px; line-height: 1; }' +
            '#' + ID + ' .dr-view-btn:hover { color: #fff; border-color: rgba(255,255,255,.28); }' +
            '#' + ID + ' .dr-view-btn.dr-view-btn-on {' +
                'color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10);' +
            '}' +
            '@media (max-width: 900px) {' +
                '#' + ID + ' .dr-groups-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-group-cover { flex-basis: 150px; }' +
            '}' +

            '/* hexium badges: keep the site sprite intact (class picks the art) */' +
            '#' + ID + ' .dr-sitebadges {' +
                'display: flex; flex-wrap: wrap; gap: 14px;' +
            '}' +
            '#' + ID + ' .dr-sitebadge {' +
                'display: flex; flex-direction: column; align-items: center; justify-content: flex-start;' +
                'gap: 10px; padding: 12px 8px; border-radius: 12px; text-decoration: none;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
                'width: 150px; flex: 0 0 auto;' +
                'transition: background .2s ease, border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-sitebadge:hover {' +
                'background: rgba(255,255,255,.05); border-color: rgba(var(--dr-accent-rgb),.4); transform: translateY(-2px);' +
            '}' +
            '#' + ID + ' .dr-sitebadge-icon {' +
                'width: 140px; height: 140px; display: flex; align-items: center; justify-content: center;' +
                'overflow: hidden; flex-shrink: 0;' +
            '}' +
            '/* No background-size / background-position overrides: these icon classes are' +
                ' sprite offsets, forcing them would show the whole sprite sheet. */' +
            '#' + ID + ' .dr-sitebadge-icon span[class*="icon-"] {' +
                'display: block; flex-shrink: 0;' +
            '}' +
            '#' + ID + ' .dr-sitebadge-label {' +
                'font-size: 12px; font-weight: 600; color: #c7ced4; margin: 0; line-height: 1.35;' +
                'text-align: center; white-space: normal; word-break: break-word;' +
            '}' +

            '/* statistics: 3 equal cells instead of a loose row */' +
            '#' + ID + ' #dr-section-pfriends, #' + ID + ' #dr-section-about,' +
            '#' + ID + ' #dr-section-collections, #' + ID + ' #dr-section-statistics {' +
                'box-sizing: border-box; overflow: hidden;' +
            '}' +
            '#' + ID + ' #dr-section-pfriends { height: 184px; }' +
            '#' + ID + ' #dr-section-about { height: 152px; }' +
            '#' + ID + ' #dr-section-about.dr-about-creations { height: auto; overflow: visible; }' +
            '#' + ID + ' #dr-section-collections { height: 216px; }' +
            '#' + ID + ' #dr-section-statistics { height: 136px; }' +
            '#' + ID + ' .dr-statsrow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; min-height: 78px; }' +
            '#' + ID + ' .dr-stat-cell {' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 12px; padding: 14px 16px;' +
            '}' +
            '#' + ID + ' .dr-statsrow p { margin: 0; }' +
            '#' + ID + ' .dr-statsrow .dr-stat-label { margin-bottom: 4px; }' +
            '#' + ID + ' .dr-statsrow .dr-stat-value { font-size: 18px; }' +
            '@media (max-width: 700px) { #' + ID + ' .dr-statsrow { grid-template-columns: 1fr; } }' +

            '/* about / creations tabs */' +
            '#' + ID + ' .dr-tabs { display: flex; gap: 8px; align-items: center; }' +
            '#' + ID + ' .dr-tab {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.1); color: #9aa4ad;' +
                'font: inherit; font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;' +
                'padding: 6px 12px; border-radius: 8px; cursor: pointer;' +
                'transition: background .2s ease, color .2s ease, border-color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-tab:hover { color: #fff; border-color: rgba(var(--dr-accent-rgb),.5); }' +
            '#' + ID + ' .dr-tab.dr-tab-on { background: rgba(var(--dr-accent-rgb),.12); border-color: var(--dr-accent, #5bc0de); color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-tab[hidden] { display: none; }' +
            '#' + ID + ' .dr-creations {' +
                'display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));' +
                'gap: 12px; width: 100%; align-items: start;' +
            '}' +
            '#' + ID + ' .dr-creations[hidden] { display: none; }' +
            '#' + ID + ' .dr-creation {' +
                'display: flex; flex-direction: column; text-decoration: none; border-radius: 12px; overflow: hidden;' +
                'background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05);' +
                'transition: border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-creation:hover { border-color: var(--dr-accent, #5bc0de); transform: translateY(-2px); }' +
            '#' + ID + ' .dr-creation img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; background: #0d0d10; }' +
            '#' + ID + ' .dr-creation-body { padding: 8px 10px; }' +
            '#' + ID + ' .dr-creation-name {' +
                'font-size: 12px; font-weight: 700; color: #fff; margin: 0 0 2px;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-creation-playing { font-size: 11px; color: #9aa4ad; margin: 0; display: flex; align-items: center; gap: 6px; }' +
            '#' + ID + ' .dr-creation-like { color: var(--dr-accent, #5bc0de); font-size: 12px; }' +
            '#' + ID + ' .dr-empty-note { color: #8a919b; font-size: 12px; padding: 6px 2px; margin: 0; }' +

            '/* RAP modal */' +
            '#' + ID + ' .dr-modal { position: fixed; inset: 0; z-index: 2147483400; display: flex; align-items: center; justify-content: center; padding: 34px 18px; }' +
            '#' + ID + ' .dr-modal[hidden] { display: none; }' +
            '#' + ID + ' .dr-modal-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.95); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }' +
            '#' + ID + ' .dr-modal-panel {' +
                'position: relative; width: min(960px, 100%); max-height: calc(100vh - 68px);' +
                'display: flex; flex-direction: column; overflow: hidden; background: #0b0c0f;' +
                'border: 1px solid rgba(255,255,255,.08); border-radius: 14px; box-shadow: 0 30px 80px rgba(0,0,0,.8);' +
            '}' +
            '#' + ID + ' .dr-modal-head {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'padding: 16px 18px; border-bottom: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-modal-title { font-size: 18px; font-weight: 800; color: #fff; margin: 0 0 5px; }' +
            '#' + ID + ' .dr-rap-badge {' +
                'display: inline-block; font-size: 11px; font-weight: 800; color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb),.12); border: 1px solid rgba(var(--dr-accent-rgb),.35);' +
                'border-radius: 6px; padding: 2px 8px;' +
            '}' +
            '#' + ID + ' .dr-modal-close {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.12); color: #e6e6e6;' +
                'width: 32px; height: 32px; border-radius: 8px; font-size: 18px; line-height: 1;' +
                'cursor: pointer; flex-shrink: 0;' +
            '}' +
            '#' + ID + ' .dr-modal-close:hover { color: #fff; border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-modal-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 14px 18px; }' +
            '#' + ID + ' .dr-modal-stat {' +
                'background: rgba(0,0,0,.3); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 10px; padding: 10px 12px;' +
            '}' +
            '#' + ID + ' .dr-modal-stat-label {' +
                'font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;' +
                'color: #8a919b; margin: 0 0 3px;' +
            '}' +
            '#' + ID + ' .dr-modal-stat-value { font-size: 15px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-modal-controls { display: flex; gap: 10px; padding: 0 18px 12px; }' +
            '#' + ID + ' .dr-modal-search {' +
                'flex: 1; background: #0a0a0c; border: 1px solid #222; border-radius: 9px;' +
                'padding: 9px 12px; color: #e6e6e6; font-size: 13px; outline: none;' +
            '}' +
            '#' + ID + ' .dr-modal-search:focus { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-modal-sort {' +
                'background: #0a0a0c; border: 1px solid #222; border-radius: 9px;' +
                'padding: 9px 10px; color: #e6e6e6; font-size: 13px; outline: none; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-modal-body { padding: 0 18px 18px; overflow-y: auto; }' +
            '#' + ID + ' .dr-report-panel { width: min(660px, 100%); max-width: 660px; }' +
            '#' + ID + ' .dr-report-body {' +
                'display: flex; flex-direction: column; gap: 12px; padding: 16px 18px 18px; overflow-y: auto;' +
            '}' +
            '#' + ID + ' .dr-report-meta {' +
                'font-size: 11.5px; font-weight: 600; color: #77808c;' +
                'padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-report-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }' +
            '#' + ID + ' .dr-report-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }' ;
    }
