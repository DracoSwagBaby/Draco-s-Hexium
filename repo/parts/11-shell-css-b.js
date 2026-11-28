/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}
    function overlayCssB() {
        return '' +
            '#' + ID + ' .dr-report-label {' +
                'margin: 0; font-size: 10.5px; font-weight: 800; letter-spacing: 1px;' +
                'text-transform: uppercase; color: #8b97ab;' +
            '}' +
            '#' + ID + ' .dr-report-input {' +
                'width: 100%; box-sizing: border-box; padding: 9px 11px; border-radius: 9px;' +
                'background: #0a0a0c; border: 1px solid rgba(255,255,255,.1); color: #e8eaee;' +
                'font: inherit; font-size: 13px; line-height: 1.4; outline: none;' +
            '}' +
            '#' + ID + ' select.dr-report-input {' +
                'cursor: pointer; -webkit-appearance: none; appearance: none; padding-right: 30px;' +
                'background-image: linear-gradient(45deg, transparent 50%, #8b97ab 50%),' +
                    'linear-gradient(135deg, #8b97ab 50%, transparent 50%);' +
                'background-position: calc(100% - 17px) calc(50% - 2px), calc(100% - 12px) calc(50% - 2px);' +
                'background-size: 5px 5px, 5px 5px; background-repeat: no-repeat;' +
            '}' +
            '#' + ID + ' .dr-report-input:focus {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.18);' +
            '}' +
            '#' + ID + ' .dr-report-text {' +
                'width: 100%; box-sizing: border-box; min-height: 96px; max-height: 200px; padding: 12px 14px;' +
                'resize: vertical; border-radius: 10px; background: #0a0a0c;' +
                'border: 1px solid rgba(255,255,255,.1); color: #e8eaee;' +
                'font: inherit; font-size: 13px; line-height: 1.55; outline: none;' +
                'user-select: text; -webkit-user-select: text;' +
            '}' +
            '#' + ID + ' .dr-report-text:focus {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.18);' +
            '}' +
            '#' + ID + ' .dr-report-diagbox {' +
                'border-radius: 10px; background: rgba(0,0,0,.32);' +
                'border: 1px solid rgba(255,255,255,.07); overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-report-diaghead {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 10px;' +
                'padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,.06);' +
                'background: rgba(255,255,255,.02);' +
            '}' +
            '#' + ID + ' .dr-report-diagcount { font-size: 10.5px; font-weight: 700; color: #6f7b8f; }' +
            '#' + ID + ' .dr-report-diag {' +
                'margin: 0; max-height: 148px; overflow: auto; padding: 10px 12px;' +
                'color: #93a0ad; font-family: Consolas, ui-monospace, monospace; font-size: 11px;' +
                'line-height: 1.6; white-space: pre-wrap; word-break: break-word;' +
                'user-select: text; -webkit-user-select: text;' +
            '}' +
            '#' + ID + ' .dr-report-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-report-copy {' +
                'padding: 10px 18px; border: 0; border-radius: 9px; cursor: pointer; font: inherit;' +
                'font-size: 12.5px; font-weight: 800; color: #08131a; background: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-report-copy:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-report-copy:active { transform: translateY(1px); }' +
            '#' + ID + ' .dr-report-send {' +
                'padding: 10px 16px; border-radius: 9px; cursor: pointer; font: inherit;' +
                'font-size: 12.5px; font-weight: 800; color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb),.12);' +
                'border: 1px solid rgba(var(--dr-accent-rgb),.45);' +
                'transition: background .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-report-send:hover {' +
                'background: rgba(var(--dr-accent-rgb),.2); border-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-report-send[hidden] { display: none !important; }' +
            '#' + ID + ' .dr-report-note { font-size: 12px; font-weight: 700; color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-report-hint { margin: 0; font-size: 11.5px; line-height: 1.6; color: #77808c; }' +
            '@media (max-width: 560px) { #' + ID + ' .dr-report-grid { grid-template-columns: 1fr; } }' +
            '#' + ID + ' .dr-modal-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }' +
            '#' + ID + ' .dr-rap-item { display: block; text-decoration: none; border-radius: 10px; overflow: hidden; background: #0d0d10; border: 1px solid rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-rap-item:hover { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-rap-imgwrap { position: relative; }' +
            '#' + ID + ' .dr-rap-imgwrap img.dr-rap-img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-rap-imgwrap .dr-limited-img { height: 18px; }' +
            '#' + ID + ' .dr-serial {' +
                'position: absolute; top: 5px; right: 5px; font-size: 10px; font-weight: 800; color: #fff;' +
                'background: rgba(0,0,0,.72); border: 1px solid rgba(255,255,255,.16);' +
                'border-radius: 5px; padding: 1px 5px;' +
            '}' +
            '#' + ID + ' .dr-rap-name {' +
                'font-size: 11px; font-weight: 600; color: #c7ced4; margin: 0; padding: 6px 8px 2px;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-rap-row {' +
                'display: flex; align-items: center; gap: 5px; padding: 0 8px 8px;' +
                'font-size: 12px; font-weight: 800; color: #7fe3a1;' +
            '}' +
            '#' + ID + ' .dr-rap-value {' +
                'cursor: pointer; color: var(--dr-accent, #5bc0de) !important; position: relative; display: inline-block;' +
                'padding: 2px 8px; margin-left: -8px; border-radius: 8px; outline: none;' +
                'transition: transform .18s cubic-bezier(.2,.7,.2,1), background .2s ease,' +
                    ' text-shadow .25s ease, text-decoration-color .2s ease;' +
                'text-decoration: underline; text-decoration-color: rgba(var(--dr-accent-rgb),.4); text-underline-offset: 3px;' +
                'will-change: transform;' +
            '}' +
            '#' + ID + ' .dr-rap-value:hover, #' + ID + ' .dr-rap-value:focus-visible {' +
                'transform: scale(1.08); background: rgba(var(--dr-accent-rgb),.12);' +
                'text-shadow: 0 0 14px rgba(var(--dr-accent-rgb),.65); text-decoration-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-rap-value:active { transform: scale(.95); }' +
            '#' + ID + ' .dr-rap-value[data-tip]:hover::after, #' + ID + ' .dr-rap-value[data-tip]:focus-visible::after {' +
                'content: attr(data-tip); position: absolute; bottom: calc(100% + 9px); left: 50%;' +
                'transform: translateX(-50%); white-space: nowrap; z-index: 7;' +
                'background: #0d0d10; border: 1px solid #2a2f34; color: #e6e6e6;' +
                'font-size: 11px; font-weight: 700; padding: 5px 9px; border-radius: 7px;' +
                'box-shadow: 0 8px 20px rgba(0,0,0,.7); pointer-events: none;' +
                'animation: dr-tip-in .16s ease-out;' +
            '}' +
            '@keyframes dr-tip-in {' +
                'from { opacity: 0; transform: translate(-50%, 4px); }' +
                'to { opacity: 1; transform: translate(-50%, 0); }' +
            '}' +
            '@media (prefers-reduced-motion: reduce) {' +
                '#' + ID + ' .dr-rap-value, #' + ID + ' .dr-rap-value:hover { transform: none; }' +
                '#' + ID + ' .dr-rap-value[data-tip]:hover::after { animation: none; }' +
            '}' +
            '@media (max-width: 900px) {' +
                '#' + ID + ' .dr-modal-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-modal-stats { grid-template-columns: 1fr; }' +
            '}' +

            '/* games page */' +
            '#' + ID + ' .dr-center-wrapper.dr-games { max-width: 1180px; align-items: stretch; overflow-x: hidden; }' +
            '#' + ID + ' .dr-center-wrapper.dr-catalog { max-width: 1180px; align-items: stretch; overflow-x: hidden; }' +
            '#' + ID + ' .dr-games { gap: 10px; }' +
            '#' + ID + ' .dr-games-head { display: flex; align-items: center; justify-content: flex-start; gap: 14px; width: 100%; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-games-sub { font-size: 12.5px; color: #8a919b; margin: -2px 0 2px; width: 100%; }' +
            '#' + ID + ' .dr-games-sub[hidden] { display: none; }' +
            '#' + ID + ' .dr-games-empty {' +
                'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px;' +
                'width: 100%; padding: 44px 18px; text-align: center;' +
                'border: 1px dashed rgba(255,255,255,.10); border-radius: 14px; background: rgba(255,255,255,.015);' +
            '}' +
            '#' + ID + ' .dr-games-empty-icon {' +
                'width: 48px; height: 48px; border-radius: 13px; display: inline-flex; align-items: center;' +
                'justify-content: center; color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb),.10); border: 1px solid rgba(var(--dr-accent-rgb),.28);' +
            '}' +
            '#' + ID + ' .dr-games-empty-icon svg { width: 24px; height: 24px; }' +
            '#' + ID + ' .dr-games-empty-title { font-size: 16px; font-weight: 800; color: #fff; margin: 2px 0 0; }' +
            '#' + ID + ' .dr-games-empty-sub { font-size: 12.5px; color: #9aa4ad; margin: 0; max-width: 460px; line-height: 1.55; }' +
            '#' + ID + ' .dr-games-empty-btn {' +
                'margin-top: 6px; padding: 10px 20px; border-radius: 9px; font-size: 12.5px; font-weight: 800;' +
                'color: #0b1114; background: var(--dr-accent, #5bc0de); border: 1px solid var(--dr-accent, #5bc0de); cursor: pointer; font-family: inherit;' +
                'transition: background .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-games-empty-btn:hover { background: var(--dr-accent, #5bc0de); box-shadow: 0 6px 18px rgba(var(--dr-accent-rgb),.30); }' +
            '#' + ID + ' .dr-games-title { font-size: 28px; font-weight: 800; color: #fff; margin: 0 0 2px; letter-spacing: .5px; text-align: left; }' +
            '#' + ID + ' .dr-games-sort {' +
                'margin-left: auto; font-size: 12px; font-weight: 700; color: #9aa4ad;' +
                'border: 1px solid rgba(255,255,255,.08); background: rgba(0,0,0,.25);' +
                'padding: 8px 14px; border-radius: 9px;' +
            '}' +
            '#' + ID + ' .dr-games-section {' +
                'display: flex; flex-direction: column; gap: 10px;' +
                'width: 100%; max-width: 100%; min-width: 0; overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-games-section-head { display: flex; align-items: center; gap: 10px; }' +
            '#' + ID + ' .dr-games-section-title { font-size: 13px; font-weight: 800; letter-spacing: 1px; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-games-arrows { margin-left: auto; display: flex; gap: 6px; }' +
            '#' + ID + ' .dr-games-arrow {' +
                'width: 30px; height: 30px; border-radius: 8px; cursor: pointer;' +
                'border: 1px solid rgba(255,255,255,.1); background: rgba(0,0,0,.25);' +
                'color: #e6e6e6; font-size: 14px; font-weight: 800; line-height: 1;' +
                'transition: border-color .2s ease, color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-games-arrow:hover { border-color: var(--dr-accent, #5bc0de); color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-games-arrow[disabled] { opacity: .3; cursor: default; border-color: rgba(255,255,255,.06); color: #9aa4ad; }' +
            '#' + ID + ' .dr-games-row {' +
                'display: flex; gap: 12px; overflow-x: auto; scroll-behavior: smooth;' +
                'width: 100%; max-width: 100%; min-width: 0;' +
                'padding-bottom: 6px; scrollbar-width: thin; scrollbar-color: rgba(var(--dr-accent-rgb),.4) transparent;' +
            '}' +
            '#' + ID + ' .dr-games-row::-webkit-scrollbar { height: 5px; }' +
            '#' + ID + ' .dr-games-row::-webkit-scrollbar-thumb { background: rgba(var(--dr-accent-rgb),.4); border-radius: 10px; }' +
            '#' + ID + ' .dr-game-tile {' +
                'width: 180px; flex-shrink: 0; text-decoration: none; border-radius: 12px; overflow: hidden;' +
                'background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05);' +
                'transition: border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-game-tile:hover { border-color: var(--dr-accent, #5bc0de); transform: translateY(-3px); }' +
            '#' + ID + ' .dr-game-tile img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; background: #0d0d10; }' +
            '#' + ID + ' .dr-game-tile-thumb { position: relative; display: block; }' +
            '#' + ID + ' .dr-game-tile-pct {' +
                'position: absolute; right: 6px; bottom: 6px; padding: 2px 6px; border-radius: 6px;' +
                'font-size: 10px; font-weight: 800; color: #fff; background: rgba(0,0,0,.66);' +
                'border: 1px solid rgba(255,255,255,.18);' +
            '}' +
            '#' + ID + ' .dr-game-tile-creator {' +
                'font-size: 10.5px; color: #8a919b; margin: 2px 0 0;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-games-headright { margin-left: auto; display: flex; align-items: center; gap: 10px; }' +
            '#' + ID + ' .dr-games-seeall {' +
                'background: rgba(var(--dr-accent-rgb),.12); border: 1px solid rgba(var(--dr-accent-rgb),.45); color: var(--dr-accent, #5bc0de);' +
                'border-radius: 8px; padding: 6px 14px; font-size: 11.5px; font-weight: 800;' +
                'cursor: pointer; font-family: inherit; transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-games-seeall:hover { background: rgba(var(--dr-accent-rgb),.22); color: #fff; }' +
            '#' + ID + ' .dr-games-count {' +
                'margin-left: 8px; font-size: 10px; font-weight: 800; color: #8a919b;' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1);' +
                'border-radius: 999px; padding: 1px 7px; vertical-align: middle;' +
            '}' +
            '#' + ID + ' .dr-game-tile img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; background: #0d0d10; }' +
            '#' + ID + ' .dr-game-tile-body { padding: 8px 10px 10px; }' +
            '#' + ID + ' .dr-game-tile-name {' +
                'font-size: 12px; font-weight: 700; color: #fff; margin: 0 0 3px;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-game-tile-meta { display: flex; align-items: center; gap: 6px; font-size: 11px; color: #9aa4ad; margin: 0; }' +
            '#' + ID + ' .dr-game-tile-like { color: var(--dr-accent, #5bc0de); font-size: 12px; }' +
            '#' + ID + ' .dr-ratio {' +
                'height: 4px; border-radius: 3px; background: #7a3030; overflow: hidden; margin-top: 7px;' +
            '}' +
            '#' + ID + ' .dr-ratio-green { display: block; height: 100%; background: #2ecc71; border-radius: 3px; }' +

            '/* inventory page */' +
            '#' + ID + ' .dr-center-wrapper.dr-inventory { max-width: 1180px; align-items: stretch; overflow-x: hidden; }' +
            '#' + ID + ' .dr-inv-title { font-size: 28px; font-weight: 800; color: #fff; margin: 0 0 4px; letter-spacing: .5px; width: 100%; }' +
            '#' + ID + ' .dr-inv-current { font-size: 12px; font-weight: 700; letter-spacing: .5px; color: var(--dr-accent, #5bc0de); margin: 0 0 6px; width: 100%; }' +
            '#' + ID + ' .dr-inv-head {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'flex-wrap: wrap; width: 100%; margin-bottom: 10px;' +
            '}' +
            '#' + ID + ' .dr-inv-headleft { min-width: 0; }' +
            '#' + ID + ' .dr-inv-promo-wrap { width: auto; margin: 0; }' +
            '#' + ID + ' .dr-inv-promo-wrap[hidden] { display: none; }' +
            '#' + ID + ' .dr-inv-promo {' +
                'display: flex; align-items: center; gap: 12px; padding: 0;' +
                'background: transparent; border: 0;' +
            '}' +
            '#' + ID + ' .dr-inv-promo-text {' +
                'font-size: 12px; font-weight: 500; color: #8a919b; line-height: 1.45; max-width: 260px;' +
            '}' +
            '#' + ID + ' .dr-inv-promo-btn {' +
                'flex: 0 0 auto; padding: 10px 18px; border: none; border-radius: 8px;' +
                'background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%); color: #fff;' +
                'font-weight: 800; font-size: 12px; text-decoration: none; white-space: nowrap;' +
                'letter-spacing: .3px; text-shadow: 0 1px 2px rgba(0,0,0,.3);' +
                'transition: box-shadow .2s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-inv-promo-btn:hover {' +
                'box-shadow: 0 4px 18px rgba(52,152,219,.6); color: #fff;' +
            '}' +
            '#' + ID + ' .dr-inv-promo-btn:active { transform: scale(.98); }' +
            '/* settings */' +
            '#' + ID + ' .dr-center-wrapper.dr-settings { max-width: 1180px; align-items: stretch; }' +
            '#' + ID + ' .dr-set-title { font-size: 28px; font-weight: 800; color: #fff; margin: 0 0 22px; letter-spacing: .5px; width: 100%; }' +
            '#' + ID + ' .dr-set-body {' +
                'display: grid; grid-template-columns: 232px minmax(0, 1fr); gap: 24px; align-items: start;' +
                'width: 100%; box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-set-side {' +
                'width: 232px; box-sizing: border-box;' +
                'display: flex; flex-direction: column; gap: 6px; padding: 12px; border-radius: 12px;' +
                'background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-set-tab {' +
                'text-align: left; background: transparent; border: 1px solid transparent;' +
                'color: #c7ced4; font-size: 12.5px; font-weight: 700; padding: 9px 12px; border-radius: 8px;' +
                'cursor: pointer; font-family: inherit; transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-tab:hover { background: rgba(255,255,255,.05); color: #fff; }' +
            '#' + ID + ' .dr-set-tab-on {' +
                'color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.12); border-color: rgba(var(--dr-accent-rgb),.4);' +
            '}' +
            '#' + ID + ' .dr-set-content { min-width: 0; display: flex; flex-direction: column; gap: 22px; min-height: 460px; padding-bottom: 24px; }' +
            '#' + ID + ' .dr-set-block { display: flex; flex-direction: column; gap: 20px; }' +
            '#' + ID + ' .dr-set-loading {' +
                'display: flex; align-items: center; gap: 10px; color: #8a919b; font-size: 13px;' +
                'padding: 26px 4px;' +
            '}' +
            '#' + ID + ' .dr-set-loading .dr-av-spinner { width: 16px; height: 16px; border-width: 2px; }' +
            '#' + ID + ' .dr-set-heading { font-size: 16px; font-weight: 800; color: #fff; margin: 0 0 16px; letter-spacing: .2px; }' +
            '#' + ID + ' .dr-set-card {' +
                'display: flex; flex-direction: column; gap: 14px; padding: 20px 20px 18px; border-radius: 14px;' +
                'background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-set-pvdot {' +
                'flex: 0 0 auto; width: 14px; height: 14px; margin-right: -4px; border-radius: 50%;' +
                'background: var(--dr-accent, #5b8cff); box-shadow: 0 0 8px rgba(255,255,255,.12) inset;' +
            '}' +
            '#' + ID + ' .dr-set-pvdot-bronze { background: #ff9a52; }' +
            '#' + ID + ' .dr-set-pvdot-iron { background: #c8d2dc; }' +
            '#' + ID + ' .dr-set-pvdot-gold { background: #ffd24a; }' +
            '#' + ID + ' .dr-set-pvdot-diamond { background: #7de1ff; }' +
            '#' + ID + ' .dr-set-pvdot-ruby { background: #ff4d6d; }' +
            '#' + ID + ' .dr-set-pvdot-emerald { background: #1fbf7a; }' +
            '#' + ID + ' .dr-set-pvdot-sapphire { background: #a855f7; }' +
            '#' + ID + ' .dr-set-pvdot-founder {' +
                'background: conic-gradient(#ff4d6d, #ffd24a, #1fbf7a, #7de1ff, #a855f7, #ff4d6d);' +
            '}' +
            '#' + ID + ' .dr-set-pvsave {' +
                'color: #0b0d11; background: var(--dr-accent, #5b8cff); border-color: transparent; font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-set-pvsave:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-set-pvpresets {' +
                'display: flex; flex-direction: column; gap: 8px; margin: 16px 0 0; max-width: 286px;' +
            '}' +
            '#' + ID + ' .dr-set-group-title.dr-set-gap { margin-top: 18px; }' +            '#' + ID + ' .dr-set-pvpresets.dr-set-pvtop {' +
                'flex-direction: row; align-items: center; justify-content: flex-start;' +
                'max-width: none; margin: 0 0 12px; gap: 10px;' +
            '}' +
            '#' + ID + ' .dr-set-pvbtn {' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'padding: 9px 18px; border-radius: 10px; cursor: pointer; font: inherit;' +
                'font-size: 12.5px; font-weight: 800; letter-spacing: .2px;' +
                'color: var(--dr-accent, #3ecf7f); background: rgba(0,0,0,.28);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .70);' +
                'transition: background .14s, border-color .14s, transform .1s;' +
            '}' +
            '#' + ID + ' .dr-set-pvbtn:hover {' +
                'background: color-mix(in srgb, var(--dr-accent, #3ecf7f) 14%, rgba(0,0,0,.3));' +
                'border-color: var(--dr-accent, #3ecf7f);' +
            '}' +
            '#' + ID + ' .dr-set-pvbtn:active { transform: translateY(1px); }' +
            '#' + ID + ' .dr-set-pvsave {' +
                'width: 100%; font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-set-pvsave:disabled { opacity: .6; cursor: default; transform: none; }' +
            '#' + ID + ' .dr-set-pvcolors { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }' +
            '#' + ID + ' .dr-set-pvcolor {' +
                'display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px;' +
                'cursor: pointer; font: inherit; font-size: 11px; font-weight: 700; color: #9aa5b6;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-set-pvcolor:hover { color: #fff; border-color: rgba(255,255,255,.28); }' +
            '#' + ID + ' .dr-set-pvcolor-on { color: #fff; border-color: var(--dr-accent, #5b8cff); }' +
            '#' + ID + ' .dr-set-pvcolor-locked {' +
                'opacity: .5; cursor: not-allowed; filter: grayscale(.85);' +
                'color: #6f7b8f; border-color: rgba(255,255,255,.07); background: rgba(255,255,255,.02);' +
            '}' +
            '#' + ID + ' .dr-set-pvcolor-locked:hover { color: #6f7b8f; border-color: rgba(255,255,255,.07); }' +
            '#' + ID + ' .dr-set-foundrow {' +
                'margin-bottom: 2px;' +
            '}' +
            '#' + ID + ' .dr-set-foundrow .dr-set-info-title {' +
                'color: #fff; font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-founder-title {' +
                'color: #fff; font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-set-foundtag {' +
                'flex: 0 0 auto; padding: 3px 8px; border-radius: 999px; font-size: 10px; font-weight: 800;' +
                'letter-spacing: .04em; text-transform: uppercase; color: #0b0d11;' +
                'background: linear-gradient(90deg, #ffd166, #6ee7b7, #7dd3fc);' +
            '}' +            '#' + ID + ' .dr-set-pvdot-rainbow {' +
                'background: conic-gradient(#ff4d6d, #ffd24a, #1fbf7a, #7de1ff, #a855f7, #ff4d6d);' +
            '}' +
            '#' + ID + ' .dr-set-pvcolor:hover { z-index: 60; }' +
            '#' + ID + ' .dr-set-pvcolor {' +
                'position: relative; z-index: 2;' +
            '}' +
            '#' + ID + ' .dr-set-pvdot[data-tip] { z-index: 3; }' +
            '#' + ID + ' .dr-set-pvdot[data-tip]:hover { z-index: 60; }' +
            '#' + ID + ' .dr-set-group-title { position: relative; z-index: 0; }' +
            '#' + ID + ' .dr-set-pvcolor[data-tip], #' + ID + ' .dr-set-pvtip[data-tip] { position: relative; overflow: visible; }' +
            '#' + ID + ' .dr-set-pvname {' +
                'display: inline-block; font-weight: 900;' +
                'background-image: linear-gradient(90deg, var(--tier, var(--dr-accent, #5bc0de)), var(--tier2, #fff));' +
                '-webkit-background-clip: text; background-clip: text;' +
                '-webkit-text-fill-color: transparent; color: transparent;' +
                'filter: drop-shadow(0 0 10px var(--glow, rgba(var(--dr-accent-rgb),.5)));' +
            '}' +
            '#' + ID + ' .dr-set-pvname.dr-set-pvname-rainbow {' +
                'background-image: linear-gradient(90deg, #ff4d6d, #ffd24a, #1fbf7a, #7de1ff, #a855f7, #ff4d6d);' +
                'background-size: 260% 100%;' +
                '-webkit-background-clip: text; background-clip: text;' +
                '-webkit-text-fill-color: transparent; color: transparent;' +
                'animation: drSetPvRainbow 5s linear infinite;' +
            '}' +
            '@keyframes drSetPvRainbow {' +
                '0% { background-position: 0% 50%; }' +
                '100% { background-position: 260% 50%; }' +
            '}' +
            '#' + ID + ' .dr-set-pvbadge-row .dr-set-info-main { flex: 1 1 auto; }' +
            '#' + ID + ' .dr-set-pvbadge-locked .dr-set-info-title { color: #8a919b; }' +
            '#' + ID + ' .dr-set-pvdot-locked { opacity: .45; filter: grayscale(.55); }' +
            '#' + ID + ' .dr-set-pvbadge-locked .dr-set-toggle { opacity: .55; }' +
            '#' + ID + ' .dr-sec-blur {' +
                'filter: blur(6px); transition: filter .18s ease; cursor: help;' +
            '}' +
            '#' + ID + ' .dr-sec-blur:hover {' +
                'filter: blur(0);' +
            '}' +
            '#' + ID + ' #dr-sec-body .dr-set-card { margin-bottom: 16px; }' +
            '#' + ID + ' #dr-sec-body .dr-set-card:last-child { margin-bottom: 0; }' +
            '#' + ID + ' #dr-sec-body .dr-set-card {' +
                'padding: 18px 20px;' +
            '}' +            '#' + ID + ' .dr-sec-lockrow { display: flex; gap: 8px; align-items: center; margin-top: 6px; }' +
            '#' + ID + ' .dr-sec-pin {' +
                'flex: 1 1 auto; min-width: 0; padding: 9px 11px; border-radius: 10px;' +
                'font: inherit; font-size: 12.5px; letter-spacing: .12em;' +
                'color: #e8edf5; background: rgba(0,0,0,.35); border: 1px solid rgba(255,255,255,.10);' +
            '}' +            '#' + ID + ' .dr-sec-big {' +
                'font-size: 30px; font-weight: 900; line-height: 34px; height: 34px; overflow: hidden;' +
                'color: #fff; margin: 2px 0 10px; font-variant-numeric: tabular-nums;' +
            '}' +
            '#' + ID + ' .dr-sec-row {' +
                'display: flex; align-items: center; gap: 10px; padding: 8px 0;' +
                'border-bottom: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-sec-row:last-child { border-bottom: 0; }' +
            '#' + ID + ' .dr-sec-dot {' +
                'flex: 0 0 auto; width: 7px; height: 7px; border-radius: 50%; background: #2ecc71;' +
                'animation: drDotPulse 1.6s ease-in-out infinite;' +
            '}' +
            '#' + ID + ' .dr-sec-dot-wait {' +
                'background: #f1c40f; animation: drDotWait 1s ease-in-out infinite;' +
            '}' +
            '#' + ID + ' .dr-sec-dot-off {' +
                'background: #e74c3c; animation: none; box-shadow: 0 0 6px rgba(231,76,60,.55);' +
            '}' +
            '@keyframes drDotPulse {' +
                '0%, 100% { box-shadow: 0 0 4px rgba(46,204,113,.45); opacity: .75; }' +
                '50% { box-shadow: 0 0 12px rgba(46,204,113,.95); opacity: 1; }' +
            '}' +
            '@keyframes drDotWait {' +
                '0%, 100% { box-shadow: 0 0 4px rgba(241,196,15,.45); opacity: .7; }' +
                '50% { box-shadow: 0 0 12px rgba(241,196,15,.95); opacity: 1; }' +
            '}' +
            '#' + ID + ' .dr-sec-dot-alt { background: var(--dr-accent, #5b8cff); box-shadow: 0 0 7px rgba(var(--dr-accent-rgb),.7); }' +
            '#' + ID + ' .dr-sec-main { min-width: 0; }' +
            '#' + ID + ' .dr-sec-main b { display: block; font-size: 12.5px; color: #e8edf5; }' +
            '#' + ID + ' .dr-sec-main span { display: block; font-size: 11px; color: #7f8a9b; }' +
            '#' + ID + ' .dr-sec-you {' +
                'font-style: normal; font-size: 9.5px; font-weight: 800; letter-spacing: .5px; text-transform: uppercase;' +
                'color: #0b0d11; background: var(--dr-accent, #5b8cff); border-radius: 999px; padding: 1px 6px; margin-left: 4px;' +
            '}' +            '#' + ID + ' .dr-set-pvhead {' +
                'display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 12px;' +
                'background: rgba(0,0,0,.28); border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-set-pvhead .dr-pavatar { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; }' +
            '#' + ID + ' .dr-set-pvhead .dr-pavatar-wrap { position: static; }' +
            '#' + ID + ' .dr-set-pvhead .dr-pname { font-size: 17px; margin: 0; }' +
            '#' + ID + ' .dr-set-pvhead .dr-pbio { margin: 4px 0 0; font-size: 12px; }' +
            '#' + ID + ' .dr-set-pvstats {' +
                'display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 10px;' +
            '}' +
            '#' + ID + ' .dr-set-pvstat {' +
                'display: flex; flex-direction: column; gap: 1px;' +
            '}' +
            '#' + ID + ' .dr-set-pvstat span {' +
                'font-size: 9.5px; font-weight: 700; letter-spacing: .6px; text-transform: uppercase; color: #7f8a9b;' +
            '}' +
            '#' + ID + ' .dr-set-pvstat b { font-size: 13px; color: #e8edf5; }' +
            '#' + ID + ' .dr-set-row {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'padding-bottom: 14px; border-bottom: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-set-row:last-child { border-bottom: 0; padding-bottom: 0; }' +
            '#' + ID + ' .dr-set-row-label { font-size: 12.5px; font-weight: 700; color: #8a919b; }' +
            '#' + ID + ' .dr-set-row-value { font-size: 13px; font-weight: 700; color: #fff; }' +
            '#' + ID + ' .dr-set-row-ok { font-size: 11.5px; font-weight: 700; color: #02b757; margin-left: 8px; }' +
            '#' + ID + ' .dr-set-edit {' +
                'width: 30px; height: 30px; border-radius: 8px; display: inline-flex; align-items: center;' +
                'justify-content: center; background: transparent; border: 1px solid rgba(255,255,255,.12);' +
                'color: #8a919b; cursor: pointer; transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-edit:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-set-edit svg { width: 14px; height: 14px; }' +
            '#' + ID + ' .dr-set-field { display: flex; flex-direction: column; gap: 6px; }' +
            '#' + ID + ' .dr-set-label { font-size: 12px; font-weight: 700; color: #8a919b; }' +
            '#' + ID + ' .dr-set-input {' +
                'width: 100%; box-sizing: border-box; background: #0a0a0c; border: 1px solid #222;' +
                'border-radius: 9px; padding: 9px 12px; color: #e6e6e6; font-size: 13px;' +
                'font-family: inherit; outline: none;' +
            '}' +
            '#' + ID + ' .dr-set-input:focus { border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.12); }' +
            '#' + ID + ' .dr-set-area { min-height: 96px; resize: vertical; line-height: 1.55; }' +
            '#' + ID + ' .dr-set-select { cursor: pointer; }' +
            '#' + ID + ' .dr-set-charcount { font-size: 10.5px; color: #6b727c; align-self: flex-end; }' +
            '#' + ID + ' .dr-set-switchrow { flex-direction: row; align-items: center; gap: 10px; }' +
            '#' + ID + ' .dr-set-switch {' +
                'appearance: none; width: 40px; height: 22px; border-radius: 999px; background: #2a2d31;' +
                'position: relative; cursor: pointer; border: 1px solid #33383e; transition: background .15s ease;' +
                'flex: 0 0 auto;' +
            '}' +
            '#' + ID + ' .dr-set-switch:checked { background: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-set-switch::after {' +
                'content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;' +
                'background: #0d0d10; transition: transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-switch:checked::after { transform: translateX(18px); }' +
            '#' + ID + ' .dr-set-switch-text { font-size: 12px; color: #8a919b; }' +
            '#' + ID + ' .dr-set-toggle .dr-set-switch {' +
                'position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; border: 0;' +
                'overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-set-toggle .dr-set-switch::after { content: none; }' +
            '#' + ID + ' .dr-set-track {' +
                'display: block; position: relative; width: 42px; height: 23px; box-sizing: border-box;' +
                'border-radius: 999px; background: rgba(255,255,255,.16);' +
                'border: 1px solid rgba(255,255,255,.22); cursor: pointer; flex: 0 0 auto;' +
            '}' +
            '#' + ID + ' .dr-set-knob {' +
                'position: absolute; top: 2px; left: 2px; width: 17px; height: 17px; border-radius: 50%;' +
                'background: #c9d1dc; display: block;' +
            '}' +
            '#' + ID + ' .dr-set-toggle .dr-set-switch:checked + .dr-set-track {' +
                'background: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-set-toggle .dr-set-switch:checked + .dr-set-track .dr-set-knob {' +
                'transform: translateX(19px); background: #0d0d10;' +
            '}' +
            '#' + ID + ' .dr-set-toggle .dr-set-switch:focus-visible + .dr-set-track {' +
                'box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb), .35);' +
            '}' +
            '#' + ID + ' .dr-set-choice { display: flex; gap: 8px; }' +
            '#' + ID + ' .dr-set-choice-btn {' +
                'flex: 1 1 0; padding: 9px 12px; border-radius: 8px; background: rgba(255,255,255,.04);' +
                'border: 1px solid rgba(255,255,255,.12); color: #c7ced4; font-size: 12.5px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-choice-btn:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-set-note { font-size: 11px; color: #6b727c; margin: 0; }' +
            '#' + ID + ' .dr-set-cardfoot { display: flex; justify-content: flex-end; gap: 10px; }' +
            '#' + ID + ' .dr-set-save {' +
                'padding: 9px 22px; border-radius: 8px; background: var(--dr-accent, #5bc0de); border: 1px solid var(--dr-accent, #5bc0de);' +
                'color: #08131a; font-size: 12.5px; font-weight: 800; cursor: pointer; font-family: inherit;' +
                'transition: background .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-save:hover { background: var(--dr-accent, #5bc0de); box-shadow: 0 6px 18px rgba(var(--dr-accent-rgb),.3); }' +
            '#' + ID + ' .dr-set-ghost {' +
                'padding: 9px 18px; border-radius: 8px; background: transparent;' +
                'border: 1px solid rgba(255,255,255,.16); color: #c7ced4; font-size: 12.5px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-set-ghost:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' .dr-set-row-info { align-items: center; }' +
            '#' + ID + ' .dr-set-info-main { min-width: 0; display: flex; flex-direction: column; gap: 3px; }' +
            '#' + ID + ' .dr-set-info-title { font-size: 13px; font-weight: 700; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-set-info-desc { font-size: 11.5px; color: #8a919b; margin: 0; line-height: 1.5; }' +
            '#' + ID + ' .dr-set-group-title {' +
                'margin: 0 0 2px; font-size: 10.5px; font-weight: 800; letter-spacing: 1.3px;' +
                'text-transform: uppercase; color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-set-info-status {' +
                'flex: 0 0 auto; font-size: 11.5px; font-weight: 800; color: #02b757;' +
                'background: rgba(2,183,87,.10); border: 1px solid rgba(2,183,87,.35);' +
                'border-radius: 7px; padding: 4px 10px;' +
            '}' +
            '#' + ID + ' .dr-set-rowbtn {' +
                'flex: 0 0 auto; padding: 8px 16px; border-radius: 8px; font-size: 12px; font-weight: 800;' +
                'background: rgba(var(--dr-accent-rgb),.12); border: 1px solid rgba(var(--dr-accent-rgb),.45); color: var(--dr-accent, #5bc0de);' +
                'cursor: pointer; font-family: inherit; transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-rowbtn:hover { background: rgba(var(--dr-accent-rgb),.2); color: #fff; }' +
            '#' + ID + ' .dr-set-bg-actions { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-set-bg-pick { position: relative; overflow: hidden; display: inline-flex; align-items: center; }' +
            '#' + ID + ' .dr-set-bg-pick input[type="file"] { display: none; }' +
            '/* 2-Step Verification dialog */' +
            '#' + ID + ' .dr-setfa {' +
                'position: fixed; inset: 0; z-index: 2147483600; display: flex; align-items: center;' +
                'justify-content: center; padding: 20px; background: rgba(0,0,0,.72);' +
            '}' +
            '#' + ID + ' .dr-setfa-dialog {' +
                'position: relative; width: min(400px, 92vw); display: flex; flex-direction: column;' +
                'align-items: center; gap: 14px; padding: 26px 24px 22px; border-radius: 14px;' +
                'background: #141518; border: 1px solid rgba(255,255,255,.10);' +
                'box-shadow: 0 26px 70px rgba(0,0,0,.8); text-align: center;' +
            '}' +
            '#' + ID + ' .dr-setfa-x {' +
                'position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 8px;' +
                'background: transparent; border: 1px solid rgba(255,255,255,.12); color: #9aa4ad;' +
                'font-size: 17px; line-height: 1; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-setfa-x:hover { color: #fff; border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-setfa-title { font-size: 16px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-setfa-shield { width: 92px; height: 104px; }' +
            '#' + ID + ' .dr-setfa-shield svg { width: 100%; height: 100%; display: block; }' +
            '#' + ID + ' .dr-setfa-prompt { font-size: 12.5px; color: #c7ced4; margin: 0; line-height: 1.55; }' +
            '#' + ID + ' .dr-setfa-input {' +
                'width: 100%; box-sizing: border-box; background: #0a0a0c; border: 1px solid #222;' +
                'border-radius: 9px; padding: 11px 13px; color: #e6e6e6; font-size: 14px; text-align: center;' +
                'letter-spacing: 2px; outline: none; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-setfa-input:focus { border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.14); }' +
            '#' + ID + ' .dr-setfa-verify {' +
                'width: 100%; padding: 11px 18px; border-radius: 9px; border: 1px solid var(--dr-accent, #5bc0de);' +
                'background: var(--dr-accent, #5bc0de); color: #08131a; font-size: 13px; font-weight: 800; cursor: pointer;' +
                'font-family: inherit; transition: background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-setfa-verify:hover:not(:disabled) { background: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-setfa-verify:disabled { opacity: .5; cursor: default; background: var(--dr-accent-2, #2f9fbe); border-color: var(--dr-accent-2, #2f9fbe); }' +
            '#' + ID + ' .dr-lfc {' +
                'width: min(420px, 92vw); box-sizing: border-box; display: flex; flex-direction: column; gap: 12px;' +
                'padding: 20px; border-radius: 14px; background: #101114;' +
                'border: 1px solid rgba(255,255,255,.06); box-shadow: 0 26px 70px rgba(0,0,0,.8);' +
            '}' +
            '#' + ID + ' .dr-lfc-title { margin: 0; font-size: 15px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-lfc-desc { margin: 0; font-size: 12.5px; line-height: 1.6; color: #9aa5b8; }' +
            '#' + ID + ' .dr-lfc-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 2px; }' +
            '#' + ID + ' .dr-lfc-cancel, #' + ID + ' .dr-lfc-ok {' +
                'padding: 9px 22px; font-size: 12.5px; font-weight: 800; border-radius: 999px;' +
                'cursor: pointer; font-family: inherit; transition: filter .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-lfc-cancel {' +
                'background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10); color: #cfd7e5;' +
            '}' +
            '#' + ID + ' .dr-lfc-cancel:hover { background: rgba(255,255,255,.12); color: #fff; }' +
            '#' + ID + ' .dr-lfc-ok {' +
                'background: var(--dr-accent, #5bc0de); border: 1px solid var(--dr-accent, #5bc0de); color: #08131a;' +
            '}' +
            '#' + ID + ' .dr-lfc-ok:hover { filter: brightness(1.08); }' +
            '/* destructive settings confirmation */' +
            '#' + ID + ' .dr-setc-dialog { width: min(400px, 92vw); }' +
            '#' + ID + ' .dr-setc-icon {' +
                'width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center;' +
                'justify-content: center; font-size: 22px; font-weight: 900; color: #e0a24a;' +
                'background: rgba(224,162,74,.12); border: 1px solid rgba(224,162,74,.5);' +
            '}' +
            '#' + ID + ' .dr-setc-text { font-size: 12.5px; color: #c7ced4; margin: 0; line-height: 1.55; }' +
            '#' + ID + ' .dr-setc-foot { display: flex; gap: 10px; width: 100%; margin-top: 4px; }' +
            '#' + ID + ' .dr-setc-cancel {' +
                'flex: 1 1 0; padding: 11px 16px; border-radius: 9px; background: transparent;' +
                'border: 1px solid rgba(255,255,255,.18); color: #c7ced4; font-size: 13px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-setc-cancel:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' .dr-setc-ok {' +
                'flex: 1 1 0; padding: 11px 16px; border-radius: 9px; background: #cf5050;' +
                'border: 1px solid #cf5050; color: #fff; font-size: 13px; font-weight: 800;' +
                'cursor: pointer; font-family: inherit; transition: background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-setc-ok:hover { background: #e05e5e; }' +
            '/* themed warning dialog (Always Load First) */' +
            '#' + ID + ' .dr-setfa:has(> .dr-warn-dialog) { backdrop-filter: blur(4px); }' +
            '#' + ID + ' .dr-warn-dialog {' +
                'width: min(430px, 92vw); gap: 10px; padding: 26px 24px 20px;' +
                'background: radial-gradient(120% 90% at 50% 0%, rgba(var(--dr-accent-rgb),.10), transparent 62%), #141518;' +
                'border: 1px solid rgba(var(--dr-accent-rgb),.28);' +
                'box-shadow: 0 26px 70px rgba(0,0,0,.85), 0 0 0 1px rgba(0,0,0,.5), 0 0 34px rgba(var(--dr-accent-rgb),.10);' +
            '}' +
            '#' + ID + ' .dr-warn-badge {' +
                'width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center;' +
                'justify-content: center; color: #ffc61a; margin-bottom: 2px;' +
                'background: radial-gradient(circle at 50% 35%, rgba(255,198,26,.22), rgba(255,198,26,.05));' +
                'border: 1px solid rgba(255,198,26,.55);' +
                'box-shadow: 0 0 22px rgba(255,198,26,.22);' +
            '}' +
            '#' + ID + ' .dr-warn-badge svg { width: 24px; height: 24px; }' +
            '#' + ID + ' .dr-warn-kicker {' +
                'font-size: 9.5px; font-weight: 800; letter-spacing: 1.6px; color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-warn-title {' +
                'font-size: 19px; font-weight: 800; color: #fff; margin: 2px 0 4px; letter-spacing: .2px;' +
            '}' +
            '#' + ID + ' .dr-warn-body {' +
                'font-size: 13px; color: #e6e6e6; margin: 0; line-height: 1.55;' +
            '}' +
            '#' + ID + ' .dr-warn-body b { color: #fff; }' +
            '#' + ID + ' .dr-warn-sub {' +
                'font-size: 12px; color: #9aa4ad; margin: 0; line-height: 1.6;' +
            '}' +
            '#' + ID + ' .dr-warn-strong { color: #ff8f8f; }' +
            '#' + ID + ' .dr-warn-chips { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin-top: 2px; }' +
            '#' + ID + ' .dr-warn-chip {' +
                'font-size: 9.5px; font-weight: 700; letter-spacing: .4px; color: #8a919b;' +
                'background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.09);' +
                'border-radius: 999px; padding: 3px 9px; text-transform: lowercase;' +
            '}' +
            '#' + ID + ' .dr-warn-foot { display: flex; gap: 10px; width: 100%; margin-top: 10px; }' +
            '#' + ID + ' .dr-warn-cancel {' +
                'flex: 1 1 0; padding: 12px 16px; border-radius: 10px; background: transparent;' +
                'border: 1px solid rgba(255,255,255,.20); color: #e6e6e6; font-size: 13px; font-weight: 800;' +
                'cursor: pointer; font-family: inherit; transition: border-color .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-warn-cancel:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' .dr-warn-ok {' +
                'flex: 1 1 0; padding: 12px 16px; border-radius: 10px; border: 1px solid rgba(226,84,84,.9);' +
                'background: linear-gradient(180deg, #e5544f, #c53c3c); color: #fff; font-size: 13px;' +
                'font-weight: 900; letter-spacing: .4px; cursor: pointer; font-family: inherit;' +
                'box-shadow: 0 10px 24px rgba(197,60,60,.35); transition: filter .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-warn-ok:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-warn-ok:active { transform: scale(.98); }' +
            '#' + ID + ' .dr-setc-ok:hover { background: #e05e5e; }' +
            '#' + ID + ' .dr-inv-current:empty { display: none; }' +
            '#' + ID + ' .dr-inv-cats { display: flex; flex-direction: column; gap: 2px; }' +
            '#' + ID + ' .dr-inv-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-inv-cat { font-size: 22px; font-weight: 800; color: #fff; margin: 0 0 2px; }' +
            '#' + ID + ' .dr-inv-showing { font-size: 12px; color: #8a919b; margin: 0; }' +
            '#' + ID + ' .dr-inv-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }' +
            '#' + ID + ' .dr-inv-item { display: flex; flex-direction: column; gap: 3px; min-width: 0; }' +
            '#' + ID + ' .dr-inv-img {' +
                'position: relative; display: block; background: #0d0d10; overflow: hidden;' +
                'border: 1px solid rgba(255,255,255,.06); border-radius: 12px;' +
                'transition: border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-inv-img:hover { border-color: var(--dr-accent, #5bc0de); transform: translateY(-2px); }' +
            '#' + ID + ' .dr-inv-thumb { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-inv-name {' +
                'font-size: 12px; font-weight: 700; margin: 0; color: #fff;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-inv-name a { color: #fff; text-decoration: none; }' +
            '#' + ID + ' .dr-inv-name a:hover { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-inv-creator { font-size: 11px; color: #8a919b; margin: 0; }' +
            '#' + ID + ' .dr-inv-creator a { color: #9aa4ad; text-decoration: none; }' +
            '#' + ID + ' .dr-inv-creator a:hover { color: var(--dr-accent, #5bc0de); }' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-inv-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
            '}' +

            '/* catalog item page */' +
            '#' + ID + ' .dr-itempage { max-width: 1180px; align-items: stretch; overflow-x: hidden; }' +
            '#' + ID + ' .dr-it-main {' +
                'display: flex; gap: 26px; padding: 22px; border-radius: 14px;' +
                'background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-it-thumb {' +
                'position: relative; flex: 0 0 300px; width: 300px; height: 300px; display: flex;' +
                'align-items: center; justify-content: center; overflow: hidden; border-radius: 12px;' +
                'background: #0d0d10; border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-it-thumb > img:first-child { width: 100%; height: 100%; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-it-thumb .dr-it-limited { position: absolute; left: 10px; bottom: 10px; height: 34px; }' +
            '#' + ID + ' .dr-it-new {' +
                'position: absolute; top: 10px; left: 10px; font-size: 10px; font-weight: 800; letter-spacing: .5px;' +
                'color: #fff; background: #2a9d5c; padding: 3px 9px; border-radius: 6px;' +
            '}' +
            '#' + ID + ' .dr-it-right { flex: 1; min-width: 0; }' +
            '#' + ID + ' .dr-it-name { font-size: 30px; font-weight: 800; color: #fff; margin: 0 0 6px; letter-spacing: .3px; }' +
            '#' + ID + ' .dr-it-creator { font-size: 13px; color: #9aa4ad; margin: 0 0 4px; display: flex; align-items: center; gap: 5px; }' +
            '#' + ID + ' .dr-it-creator a { color: var(--dr-accent, #5bc0de); text-decoration: none; font-weight: 700; }' +
            '#' + ID + ' .dr-it-creator a:hover { text-decoration: underline; }' +
            '#' + ID + ' .dr-verified-mini { width: 11px; height: 11px; margin-left: 3px; vertical-align: text-bottom; }' +
            '#' + ID + ' .dr-it-owned { font-size: 13px; font-weight: 700; color: #02b757; margin: 0 0 8px; }' +
            '#' + ID + ' .dr-it-buyrow { display: flex; align-items: center; gap: 18px; margin: 16px 0; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-it-pricebox {' +
                'background: rgba(0,0,0,.32); border: 1px solid rgba(255,255,255,.08);' +
                'border-radius: 10px; padding: 9px 16px; min-width: 140px;' +
            '}' +
            '#' + ID + ' .dr-it-price-label {' +
                'display: block; font-size: 11px; font-weight: 700; letter-spacing: 1px;' +
                'text-transform: uppercase; color: #8a919b; margin-bottom: 2px;' +
            '}' +
            '#' + ID + ' .dr-it-price { display: flex; align-items: center; gap: 6px; font-size: 20px; font-weight: 800; color: #7fe3a1; }' +
            '#' + ID + ' .dr-it-price.dr-it-price-off { color: #9aa4ad; font-size: 17px; letter-spacing: .3px; }' +
            '#' + ID + ' .dr-buy {' +
                'background: var(--dr-accent-2, #2f9fbe); border: none; border-radius: 8px; color: #fff; cursor: pointer;' +
                'padding: 12px 34px; font-size: 14px; font-weight: 800; font-family: inherit;' +
                'transition: background .2s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-buy:hover { background: var(--dr-accent-2, #2f9fbe); }' +
            '#' + ID + ' .dr-buy:active { transform: scale(.98); }' +
            '#' + ID + ' .dr-buy.dr-buy-off, #' + ID + ' .dr-buy.dr-buy-off:hover, #' + ID + ' .dr-buy.dr-buy-off:active {' +
                'background: rgba(255,255,255,.05); color: #8a919b; transform: none; cursor: not-allowed;' +
                'box-shadow: inset 0 0 0 1px rgba(255,255,255,.12);' +
            '}' +
            '#' + ID + ' .dr-buy-small { padding: 8px 18px; font-size: 12px; border-radius: 6px; }' +
            '#' + ID + ' .dr-it-desc { font-size: 13px; line-height: 1.55; color: #c7ced4; margin: 4px 0 0; white-space: pre-line; }' +
            '#' + ID + ' .dr-it-attrs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 24px; margin-top: 18px; }' +
            '#' + ID + ' .dr-it-attr { border-top: 1px solid rgba(255,255,255,.06); padding-top: 8px; min-width: 0; }' +
            '#' + ID + ' .dr-it-attr-label {' +
                'display: block; font-size: 11px; font-weight: 700; letter-spacing: 1px;' +
                'text-transform: uppercase; color: #8a919b; margin-bottom: 2px;' +
            '}' +
            '#' + ID + ' .dr-it-attr-value { display: block; font-size: 13px; font-weight: 600; color: #fff; }' +
            '#' + ID + ' .dr-it-fav { font-size: 12px; color: #8a919b; margin: 12px 0 0; }' +
            '#' + ID + ' .dr-it-chartbox {' +
                'display: flex; justify-content: center; overflow: visible; border-radius: 10px;' +
                'background: transparent; padding: 4px 2px;' +
            '}' +
            '#' + ID + ' .dr-it-chartbox svg { max-width: 100%; height: auto; display: block; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-container { max-width: 100%; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-background { fill: transparent !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-plot-background { fill: transparent !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-grid-line { stroke: rgba(255,255,255,.07) !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-axis-line, #' + ID + ' .dr-it-chartbox .highcharts-tick {' +
                'stroke: rgba(255,255,255,.14) !important;' +
            '}' +
            '#' + ID + ' .dr-it-chartbox .highcharts-axis-labels text, #' + ID + ' .dr-it-chartbox .highcharts-title,' +
            '#' + ID + ' .dr-it-chartbox .highcharts-subtitle, #' + ID + ' .dr-it-chartbox .highcharts-caption {' +
                'fill: #8b97ab !important; color: #8b97ab !important;' +
            '}' +
            '#' + ID + ' .dr-it-chartbox .highcharts-graph { stroke: var(--dr-accent, #5bc0de) !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-series-0 .highcharts-point { fill: var(--dr-accent, #5bc0de) !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-column-series .highcharts-point {' +
                'fill: rgba(255,255,255,.16) !important; stroke: transparent !important;' +
            '}' +
            '#' + ID + ' .dr-it-chartbox .highcharts-halo { fill: var(--dr-accent, #5bc0de) !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-tooltip-box {' +
                'fill: #14161a !important; stroke: rgba(255,255,255,.12) !important;' +
            '}' +
            '#' + ID + ' .dr-it-chartbox .highcharts-tooltip text { fill: #e7ecf5 !important; }' +
            '#' + ID + ' .dr-it-chartbox .highcharts-tooltip tspan { fill: #e7ecf5 !important; }' +
            '#' + ID + ' .dr-it-chartstats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 14px; }' +
            '#' + ID + ' .dr-it-charthead { display: flex; align-items: center; justify-content: space-between; gap: 12px; }' +
            '#' + ID + ' .dr-it-range { position: relative; }' +
            '#' + ID + ' .dr-it-range-btn {' +
                'display: inline-flex; align-items: center; gap: 8px; background: rgba(255,255,255,.05);' +
                'border: 1px solid rgba(255,255,255,.12); color: #c7ced4; border-radius: 8px;' +
                'padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: inherit;' +
                'transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-it-range-btn:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-it-range-caret { font-size: 9px; opacity: .8; }' +
            '#' + ID + ' .dr-it-range-menu {' +
                'position: absolute; top: calc(100% + 6px); right: 0; z-index: 20; min-width: 132px;' +
                'background: #16171a; border: 1px solid rgba(255,255,255,.12); border-radius: 9px;' +
                'padding: 6px; box-shadow: 0 16px 40px rgba(0,0,0,.7);' +
            '}' +
            '#' + ID + ' .dr-it-range-opt {' +
                'display: block; width: 100%; text-align: left; background: transparent; border: 0;' +
                'color: #c7ced4; border-radius: 6px; padding: 7px 10px; font-size: 12px; font-weight: 600;' +
                'cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-it-range-opt:hover { background: rgba(255,255,255,.06); color: #fff; }' +
            '#' + ID + ' .dr-it-range-opt.dr-it-range-on { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-it-row-date { font-size: 10.5px; color: #8a919b; }' +
            '#' + ID + ' .dr-it-pager {' +
                'display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 14px;' +
            '}' +
            '#' + ID + ' .dr-it-pgbtn {' +
                'width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center;' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12);' +
                'color: #c7ced4; border-radius: 9px; font-size: 18px; line-height: 1; cursor: pointer;' +
                'font-family: inherit; transition: color .15s ease, border-color .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-it-pgbtn:hover:not(:disabled) { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-it-pgbtn:disabled { opacity: .35; cursor: default; }' +
            '#' + ID + ' .dr-it-pginfo { font-size: 12.5px; font-weight: 800; color: #c7ced4; min-width: 54px; text-align: center; }' +
            '#' + ID + ' .dr-it-legend {' +
                'display: flex; align-items: center; justify-content: center; gap: 26px;' +
                'margin: 4px 0 8px; flex-wrap: wrap;' +
            '}' +
            '#' + ID + ' .dr-it-legend[hidden] { display: none; }' +
            '#' + ID + ' .dr-it-legend-item {' +
                'display: inline-flex; align-items: center; gap: 8px;' +
                'font-size: 12px; font-weight: 600; color: #c7ced4;' +
            '}' +
            '#' + ID + ' .dr-it-legend-dash {' +
                'width: 20px; height: 3px; border-radius: 2px; background: #02b757; display: inline-block;' +
            '}' +
            '#' + ID + ' .dr-it-legend-dash-vol { background: #6d7075; }' +
            '/* Insufficient Funds */' +
            '#' + ID + ' .dr-funds-dialog { width: min(440px, 92vw); }' +
            '#' + ID + ' .dr-funds-body {' +
                'display: flex; flex-direction: column; align-items: center; text-align: center;' +
                'gap: 12px; padding: 20px 22px 4px;' +
            '}' +
            '#' + ID + ' .dr-funds-need {' +
                'display: inline-flex; align-items: center; gap: 9px; font-size: 13.5px; color: #c7ced4;' +
                'font-weight: 700;' +
            '}' +
            '#' + ID + ' .dr-funds-chip {' +
                'display: inline-flex; align-items: center; gap: 6px; background: rgba(2,183,87,.14);' +
                'border: 1px solid rgba(2,183,87,.5); color: #18d873; font-weight: 800;' +
                'border-radius: 9px; padding: 6px 13px; font-size: 15px;' +
                'box-shadow: 0 0 0 3px rgba(2,183,87,.08);' +
            '}' +
            '#' + ID + ' .dr-funds-msg { font-size: 13px; color: #9aa4ad; margin: 0; }' +
            '#' + ID + ' .dr-funds-img {' +
                'max-height: 168px; width: 58%; object-fit: contain; margin: 2px auto 0; display: block;' +
                'filter: drop-shadow(0 16px 34px rgba(2,183,87,.22));' +
            '}' +
            '#' + ID + ' .dr-funds-img[hidden] { display: none; }' +
            '#' + ID + ' .dr-funds-foot { justify-content: center; gap: 12px; padding: 16px 20px 20px; }' +
            '#' + ID + ' #dr-funds-cancel {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.18); color: #c7ced4;' +
                'border-radius: 9px; padding: 12px 26px; font-size: 14px; font-weight: 700;' +
                'font-family: inherit; cursor: pointer; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' #dr-funds-cancel:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' #dr-funds-buy {' +
                'background: var(--dr-accent, #5bc0de); color: #08131a; border: 1px solid var(--dr-accent, #5bc0de);' +
                'border-radius: 9px; padding: 12px 30px; font-size: 14px; font-weight: 800;' +
                'cursor: pointer; font-family: inherit; transition: background .15s ease, box-shadow .15s ease;' +
            '}' +
            '#' + ID + ' #dr-funds-buy:hover { background: var(--dr-accent, #5bc0de); box-shadow: 0 8px 22px rgba(var(--dr-accent-rgb),.3); }' +
            '#' + ID + ' .dr-it-chartstat { background: rgba(0,0,0,.25); border-radius: 10px; padding: 10px 12px; }' +
            '#' + ID + ' .dr-it-chartstat-label {' +
                'display: block; font-size: 11px; font-weight: 700; letter-spacing: .6px;' +
                'text-transform: uppercase; color: #8a919b; margin-bottom: 2px;' +
            '}' +
            '#' + ID + ' .dr-it-chartstat-value { font-size: 15px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-it-tabs { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-it-tab {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.14); color: #8a919b;' +
                'padding: 9px 18px; border-radius: 8px; font-size: 13px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-it-tab:hover { color: #fff; border-color: rgba(255,255,255,.3); }' +
            '#' + ID + ' .dr-it-tab.dr-it-tab-on { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10); }' +
            '#' + ID + ' .dr-it-row {' +
                'display: flex; align-items: center; gap: 12px; padding: 10px 12px; margin-bottom: 8px;' +
                'border-radius: 10px; background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-it-row-img img { width: 46px; height: 46px; border-radius: 8px; object-fit: cover; display: block; }' +
            '#' + ID + ' .dr-it-row-info { flex: 1; min-width: 0; }' +
            '#' + ID + ' .dr-it-row-name { font-size: 14px; font-weight: 700; color: #fff; margin: 0 0 2px; display: flex; align-items: center; gap: 5px; }' +
            '#' + ID + ' .dr-it-row-name a { color: inherit; text-decoration: none; }' +
            '#' + ID + ' .dr-it-row-name a:hover { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-it-row-meta { display: flex; align-items: center; gap: 14px; font-size: 12px; color: #8a919b; margin: 0; }' +
            '#' + ID + ' .dr-it-row-price { display: inline-flex; align-items: center; gap: 4px; color: #7fe3a1; font-weight: 800; }' +
            '#' + ID + ' .dr-it-recs { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; }' +
            '#' + ID + ' #dr-it-recs { grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 10px; align-items: start; }' +
            '#' + ID + ' .dr-rec {' +
                'display: flex; flex-direction: column; gap: 3px; padding: 8px; border-radius: 10px;' +
                'text-decoration: none; background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05);' +
                'min-width: 0; transition: border-color .2s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-rec:hover { border-color: rgba(var(--dr-accent-rgb),.4); transform: translateY(-2px); }' +
            '#' + ID + ' .dr-rec-img img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-rec-name { font-size: 12px; font-weight: 700; color: #fff; margin: 4px 0 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-rec-creator { font-size: 11px; color: #8a919b; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-rec-price { display: flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 800; color: #7fe3a1; margin: 0; }' +
            '#' + ID + ' .dr-rec-price.dr-rec-free { color: #9aa4ad; font-weight: 700; }' +
            '#' + ID + ' .dr-buy-modal {' +
                'position: fixed; inset: 0; display: flex; align-items: center; justify-content: center;' +
                'background: rgba(0,0,0,.72); z-index: 2147483600; padding: 20px;' +
            '}' +
            '#' + ID + ' .dr-buy-modal[hidden] { display: none; }' +
            '#' + ID + ' .dr-buy-dialog {' +
                'width: min(440px, 92vw); background: #141518; border: 1px solid #26292e; border-radius: 14px;' +
                'box-shadow: 0 24px 60px rgba(0,0,0,.85); overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-buy-head {' +
                'display: flex; align-items: center; justify-content: space-between;' +
                'padding: 14px 18px; border-bottom: 1px solid #23262b;' +
            '}' +
            '#' + ID + ' .dr-buy-title { font-size: 15px; font-weight: 800; color: #fff; margin: 0; letter-spacing: .3px; }' +
            '#' + ID + ' .dr-buy-x {' +
                'background: transparent; border: none; color: #9aa4ad; font-size: 20px; line-height: 1;' +
                'cursor: pointer; padding: 0 2px; transition: color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-buy-x:hover { color: #fff; }' +
            '#' + ID + ' .dr-buy-body { padding: 20px 20px 8px; }' +
            '#' + ID + ' .dr-buy-text { color: #e6e6e6; font-size: 14px; line-height: 1.6; margin: 0 0 16px; }' +
            '#' + ID + ' .dr-buy-text b { color: #fff; }' +
            '#' + ID + ' .dr-buy-price {' +
                'display: inline-flex; align-items: center; gap: 5px; color: #7fe3a1; font-weight: 800;' +
                'background: rgba(2,183,87,.10); border: 1px solid rgba(2,183,87,.32);' +
                'border-radius: 7px; padding: 2px 8px; vertical-align: middle;' +
            '}' +
            '#' + ID + ' .dr-buy-imgwrap {' +
                'display: flex; justify-content: center; align-items: center;' +
                'background: radial-gradient(circle at 50% 40%, rgba(var(--dr-accent-rgb),.10), transparent 68%);' +
                'border: 1px solid rgba(255,255,255,.06); border-radius: 12px; padding: 10px;' +
            '}' +
            '#' + ID + ' .dr-buy-imgwrap img { width: 172px; height: 172px; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-buy-balance {' +
                'display: flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap;' +
                'font-size: 12.5px; color: #9aa4ad; margin: 14px 0 0;' +
            '}' +
            '#' + ID + ' .dr-buy-note {' +
                'text-align: center; font-size: 12px; font-weight: 700; margin: 10px 0 0;' +
            '}' +
            '#' + ID + ' .dr-buy-note[hidden] { display: none; }' +
            '#' + ID + ' .dr-buy-note.dr-buy-note-ok { color: #02b757; }' +
            '#' + ID + ' .dr-buy-note.dr-buy-note-warn { color: #e0a24a; }' +
            '#' + ID + ' .dr-buy-balchip {' +
                'display: inline-flex; align-items: center; gap: 5px;' +
                'background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12);' +
                'border-radius: 7px; padding: 2px 8px; color: #e6e6e6; font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-banner {' +
                'position: fixed; top: 22px; left: 50%; transform: translateX(-50%);' +
                'display: inline-flex; align-items: center; gap: 10px; z-index: 2147483647;' +
                'background: #0d2c1c; border: 1px solid #02b757; color: #e9fff2;' +
                'border-radius: 10px; padding: 11px 18px; font-size: 13px; font-weight: 700;' +
                'box-shadow: 0 14px 34px rgba(0,0,0,.65), 0 0 0 3px rgba(2,183,87,.12);' +
                'animation: dr-banner-in .26s cubic-bezier(.2,.7,.2,1) forwards;' +
            '}' +
            '#' + ID + ' .dr-banner-out { animation: dr-banner-out .45s ease forwards; }' +
            '#' + ID + ' .dr-banner.dr-banner-bad {' +
                'background: #2c0d13; border-color: #ff4d6d; color: #ffe9ee;' +
                'box-shadow: 0 14px 34px rgba(0,0,0,.65), 0 0 0 3px rgba(255,77,109,.12);' +
            '}' +
            '#' + ID + ' .dr-banner.dr-banner-bad .dr-banner-icon { background: #ff4d6d; color: #2c0d13; }' +
            '#' + ID + ' .dr-banner-icon {' +
                'width: 20px; height: 20px; border-radius: 50%; display: inline-flex;' +
                'align-items: center; justify-content: center; background: #02b757; color: #05230f;' +
                'font-size: 12px; font-weight: 900; flex: 0 0 auto;' +
            '}' +
            '@keyframes dr-banner-in {' +
                'from { opacity: 0; transform: translate(-50%, -14px); }' +
                'to { opacity: 1; transform: translate(-50%, 0); }' +
            '}' +
            '@keyframes dr-banner-out {' +
                'from { opacity: 1; transform: translate(-50%, 0); }' +
                'to { opacity: 0; transform: translate(-50%, -14px); }' +
            '}' +
            '#' + ID + ' .dr-buy-foot {' +
                'display: flex; gap: 12px; justify-content: center; padding: 16px 20px 20px;' +
                'border-top: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-buy-cancel {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.16); color: #c7ced4;' +
                'border-radius: 9px; padding: 12px 26px; font-size: 14px; font-weight: 700;' +
                'font-family: inherit; cursor: pointer; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-buy-cancel:hover { border-color: rgba(255,255,255,.3); color: #fff; }' +
            '#' + ID + ' .dr-buy-foot .dr-buy {' +
                'padding: 12px 30px; border-radius: 9px; font-size: 14px; font-weight: 800;' +
                'background: var(--dr-accent, #5bc0de); color: #08131a; border: 1px solid var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-buy-foot .dr-buy:hover { background: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-buy-foot .dr-buy:disabled {' +
                'opacity: .65; cursor: default; background: var(--dr-accent-2, #2f9fbe); border-color: var(--dr-accent-2, #2f9fbe);' +
            '}' +
            '@media (max-width: 1240px) {' +
                '#' + ID + ' #dr-it-recs { grid-template-columns: repeat(5, minmax(0, 1fr)); }' +
            '}' +
            '@media (max-width: 980px) {' ;
    }
