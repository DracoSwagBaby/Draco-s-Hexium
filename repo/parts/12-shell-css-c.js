/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}
    function overlayCssC() {
        return '' +
                '#' + ID + ' .dr-it-main { flex-direction: column; }' +
                '#' + ID + ' .dr-it-thumb { width: 100%; flex-basis: auto; height: 260px; }' +
                '#' + ID + ' .dr-it-recs { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' #dr-it-recs { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-it-chartstats { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-it-attrs { grid-template-columns: 1fr; }' +
            '}' +

            '/* game detail page */' +
            '#' + ID + ' .dr-gamepage { max-width: 1180px; align-items: stretch; overflow-x: hidden; }' +
            '#' + ID + ' .dr-gd-hero {' +
                'display: flex; gap: 24px; padding: 20px; border-radius: 14px; align-items: stretch;' +
                'background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.05);' +
            '}' +
            '#' + ID + ' .dr-gd-thumb {' +
                'flex: 0 0 420px; height: 300px; border-radius: 10px; overflow: hidden; position: relative;' +
                'background: #0d0d10; border: 1px solid rgba(255,255,255,.06);' +
                'display: flex; align-items: center; justify-content: center;' +
            '}' +
            '#' + ID + ' .dr-gd-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
            '#' + ID + ' .dr-gd-thumbs {' +
                'position: absolute; left: 10px; right: 10px; bottom: 10px; display: flex; gap: 6px;' +
                'justify-content: center; flex-wrap: wrap;' +
            '}' +
            '#' + ID + ' .dr-gd-thumbs[hidden] { display: none; }' +
            '#' + ID + ' .dr-gd-thumb-btn {' +
                'width: 46px; height: 34px; padding: 0; border-radius: 6px; overflow: hidden; cursor: pointer;' +
                'background: rgba(0,0,0,.55); border: 1px solid rgba(255,255,255,.22);' +
                'transition: border-color .15s ease, transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-gd-thumb-btn:hover { border-color: var(--dr-accent, #5bc0de); transform: translateY(-1px); }' +
            '#' + ID + ' .dr-gd-thumb-btn.dr-gd-thumb-on { border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 2px rgba(var(--dr-accent-rgb),.3); }' +
            '#' + ID + ' .dr-gd-thumb-btn img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
            '#' + ID + ' .dr-gd-report { margin-top: 12px; }' +
            '#' + ID + ' .dr-gd-report[hidden] { display: none; }' +
            '#' + ID + ' .dr-gd-report-link {' +
                'font-size: 11.5px; font-weight: 700; color: #8a919b; text-decoration: none;' +
                'border-bottom: 1px dotted rgba(255,255,255,.25); padding-bottom: 1px;' +
            '}' +
            '#' + ID + ' .dr-gd-report-link:hover { color: #e06c6c; border-color: #e06c6c; }' +
            '#' + ID + ' .dr-gd-info { flex: 1; min-width: 0; display: flex; flex-direction: column; }' +
            '#' + ID + ' .dr-gd-title {' +
                'font-size: 32px; font-weight: 800; color: #fff; margin: 0 0 6px;' +
                'line-height: 1.15; letter-spacing: -.2px;' +
            '}' +
            '#' + ID + ' .dr-gd-creator {' +
                'font-size: 12px; color: #9aa4ad; margin: 0 0 20px;' +
                'display: flex; align-items: center; gap: 5px;' +
            '}' +
            '#' + ID + ' .dr-gd-creator a { color: #fff; font-weight: 700; text-decoration: none; }' +
            '#' + ID + ' .dr-gd-creator a:hover { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-gd-creator .dr-verified-mini { width: 14px; height: 14px; margin-left: 1px; }' +
            '#' + ID + ' .dr-gd-actions { display: block; margin: 0; }' +
            '#' + ID + ' .dr-gd-meta {' +
                'display: flex; align-items: center; gap: 8px; flex-wrap: nowrap;' +
                'margin-top: auto; padding-top: 20px;' +
            '}' +
            '#' + ID + ' .dr-gd-meta .dr-gd-votes { margin-left: auto; }' +
            '#' + ID + ' .dr-gd-ghost {' +
                'background: transparent; border: 1px solid transparent; color: #e6e6e6;' +
                'border-radius: 8px; padding: 4px 10px; font-size: 12px; font-weight: 700;' +
                'display: inline-flex; flex-direction: column; align-items: center; gap: 6px;' +
                'cursor: pointer; font-family: inherit; transition: color .2s ease, border-color .2s ease;' +
            '}' +
            '#' + ID + ' .dr-gd-ghost-icon { width: 22px; height: 22px; color: #e6e6e6; }' +
            '#' + ID + ' #dr-gd-follow .dr-gd-ghost-icon { color: #e6e6e6; }' +
            '#' + ID + ' .dr-gd-ghost:hover { color: var(--dr-accent, #5bc0de); border-color: rgba(var(--dr-accent-rgb),.35); }' +
            '#' + ID + ' .dr-gd-votes { display: flex; align-items: center; gap: 10px; min-width: 0; }' +
            '#' + ID + ' .dr-gd-votebar {' +
                'flex: 1 1 120px; min-width: 70px; max-width: 260px; height: 6px; border-radius: 999px;' +
                'background: rgba(255,255,255,.12); position: relative;' +
            '}' +
            '#' + ID + ' .dr-gd-votefill {' +
                'height: 100%; border-radius: 999px; background: #2ecc71; position: relative;' +
                'transition: width .3s ease; min-width: 6px;' +
            '}' +
            '#' + ID + ' .dr-gd-votefill::after {' +
                'content: ""; position: absolute; right: -5px; top: 50%; transform: translateY(-50%);' +
                'width: 10px; height: 10px; border-radius: 50%; background: #2ecc71;' +
                'box-shadow: 0 0 0 2px rgba(0,0,0,.45);' +
            '}' +
            '#' + ID + ' .dr-gd-votecounts {' +
                'font-size: 12px; color: #c7ced4; font-weight: 600; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-gd-tabs { display: flex; gap: 8px; margin: 18px 0 0; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-gd-tab {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.14); color: #8a919b;' +
                'padding: 10px 22px; border-radius: 8px; font-size: 13px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-gd-tab:hover { color: #fff; border-color: rgba(255,255,255,.3); }' +
            '#' + ID + ' .dr-gd-tab.dr-gd-tab-on { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10); }' +
            '#' + ID + ' .dr-gd-about { margin-top: 14px; }' +
            '#' + ID + ' .dr-gd-desc { font-size: 14px; line-height: 1.6; color: #c7ced4; margin: 0; white-space: pre-wrap; font-family: inherit; }' +
            '#' + ID + ' .dr-gd-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 18px; }' +
            '#' + ID + ' .dr-gd-stat { background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.05); border-radius: 10px; padding: 12px 14px; }' +
            '#' + ID + ' .dr-gd-stat-label {' +
                'display: block; font-size: 11px; font-weight: 700; letter-spacing: 1px;' +
                'text-transform: uppercase; color: #8a919b; margin-bottom: 3px;' +
            '}' +
            '#' + ID + ' .dr-gd-stat-value { font-size: 16px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-gd-vip { font-size: 12px; color: #8a919b; margin: 14px 0 0; }' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-gd-hero { flex-direction: column; }' +
                '#' + ID + ' .dr-gd-thumb { flex-basis: auto; width: 100%; height: 240px; }' +
                '#' + ID + ' .dr-gd-meta { flex-wrap: wrap; row-gap: 12px; }' +
                '#' + ID + ' .dr-gd-meta .dr-gd-votes { width: 100%; margin-left: 0; }' +
                '#' + ID + ' .dr-gd-passes { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
            '}' +

            '#' + ID + ' .dr-gd-playbtn {' +
                'background: #02b757; width: 290px; max-width: 290px; height: 50px;' +
                'display: inline-flex; align-items: center; justify-content: center; gap: 10px;' +
                'font-size: 15px; font-weight: 800; padding: 0 16px; border-radius: 8px; letter-spacing: .2px;' +
            '}' +
            '#' + ID + ' .dr-gd-playbtn:hover { background: #05c662; }' +
            '#' + ID + ' .dr-gd-playicon { width: 24px; height: 24px; }' +
            '#' + ID + ' .dr-gd-vote {' +
                'width: 44px; height: 44px; border-radius: 9px; display: inline-flex; align-items: center;' +
                'justify-content: center; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12);' +
                'color: #e6e6e6; cursor: pointer; flex-shrink: 0; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-gd-vote svg { width: 20px; height: 20px; }' +
            '#' + ID + ' .dr-gd-vote:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-gd-vote.dr-vote-on { color: #7fe3a1; border-color: #2a9d5c; }' +
            '#' + ID + ' .dr-gd-desc { font-family: Consolas, "Courier New", monospace; }' +
            '#' + ID + ' .dr-gd-serverlist { display: flex; flex-direction: column; gap: 10px; }' +
            '#' + ID + ' .dr-gd-servsec { display: flex; flex-direction: column; gap: 10px; }' +
            '#' + ID + ' .dr-gd-servsec + .dr-gd-servsec {' +
                'margin-top: 6px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-gd-servhead { display: flex; align-items: center; justify-content: space-between; gap: 10px; }' +
            '#' + ID + ' .dr-gd-servtitle {' +
                'margin: 0; font-size: 12px; font-weight: 800; letter-spacing: .8px;' +
                'text-transform: uppercase; color: #fff;' +
            '}' +
            '#' + ID + ' .dr-gd-servrefresh {' +
                'padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.14);' +
                'background: rgba(255,255,255,.04); color: #c7ced4; font: inherit; font-size: 11.5px;' +
                'font-weight: 700; cursor: pointer; transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-gd-servrefresh:hover {' +
                'color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-gd-servempty { margin: 0; font-size: 12px; color: #8a919b; }' +
            '#' + ID + ' .dr-gd-passes { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; }' +
            '#' + ID + ' .dr-gd-pass {' +
                'display: flex; flex-direction: column; gap: 4px; padding: 6px; border-radius: 10px;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05); min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-gd-pass-img {' +
                'display: block; border-radius: 8px; overflow: hidden; background: #0d0d10;' +
                'aspect-ratio: 1 / 1;' +
            '}' +
            '#' + ID + ' .dr-gd-pass-img img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
            '#' + ID + ' .dr-gd-pass-name {' +
                'font-size: 13px; font-weight: 700; color: #fff; margin: 4px 0 0;' +
                'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-gd-pass-price { display: flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 800; color: #7fe3a1; margin: 0; }' +
            '#' + ID + ' .dr-gd-pass-buy {' +
                'display: block; text-align: center; text-decoration: none; margin-top: 4px;' +
                'padding: 7px 10px; border-radius: 6px; font-size: 12px; font-weight: 800; color: #c7ced4;' +
                'background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.12);' +
                'transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-gd-pass-buy:hover { color: #fff; border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10); }' +
            '#' + ID + ' .dr-gd-server { flex-wrap: wrap; display: flex; align-items: center; gap: 14px; padding: 12px; border-radius: 10px; background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-gd-server-info { flex: 1; min-width: 220px; }' +
            '#' + ID + ' .dr-gd-server-head { font-size: 13px; font-weight: 700; color: #fff; margin: 0 0 3px; }' +
            '#' + ID + ' .dr-gd-server-status { font-size: 12px; color: #8a919b; margin: 0 0 6px; }' +
            '#' + ID + ' .dr-gd-server-players { display: flex; gap: 8px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-gd-server-players img {' +
                'width: 48px; height: 48px; border-radius: 50%; object-fit: cover;' +
                'border: 1px solid rgba(255,255,255,.12); background: #0d0d10;' +
            '}' +

            '/* trade page */' +
            '#' + ID + ' .dr-tradepage {' +
                'display: grid; grid-template-columns: 320px minmax(0, 1fr); gap: 16px;' +
                'align-items: start; max-width: 1180px;' +
            '}' +
            '#' + ID + ' .dr-tr-side { padding: 14px; }' +
            '#' + ID + ' .dr-tr-sidehead {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 10px;' +
                'margin-bottom: 10px; position: relative;' +
            '}' +
            '#' + ID + ' .dr-prevwrap { position: relative; display: inline-flex; align-items: center; margin: 12px 0 0; }' +
            '#' + ID + ' .dr-prevwrap[hidden] { display: none !important; }' +
            '#' + ID + ' .dr-prevnames {' +
                'font: inherit; font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;' +
                'padding: 6px 12px; border-radius: 8px; cursor: pointer; line-height: 1;' +
                'color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb), .12);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .34);' +
            '}' +
            '#' + ID + ' .dr-prevnames:hover { background: rgba(var(--dr-accent-rgb), .2); }' +
            '#' + ID + ' .dr-prevpop {' +
                'position: absolute; bottom: calc(100% + 8px); left: 0; transform: translateY(4px);' +
                'z-index: 2147483000; min-width: 150px; max-width: 320px; padding: 9px 11px; box-sizing: border-box;' +
                'display: flex; flex-wrap: wrap; gap: 6px; justify-content: center;' +
                'background: rgba(12,14,18,.97); border: 1px solid rgba(var(--dr-accent-rgb), .4); border-radius: 10px;' +
                'box-shadow: 0 16px 38px rgba(0,0,0,.66); opacity: 0; visibility: hidden; pointer-events: none;' +
                'transition: opacity .14s ease, transform .14s ease;' +
            '}' +
            '#' + ID + ' .dr-prevwrap:hover .dr-prevpop,' +
            '#' + ID + ' .dr-prevwrap:focus-within .dr-prevpop,' +
            '#' + ID + ' .dr-prevwrap.dr-prev-open .dr-prevpop {' +
                'opacity: 1; visibility: visible; transform: translateY(0);' +
            '}' +
            '#' + ID + ' .dr-prevwrap.dr-prev-closed .dr-prevpop {' +
                'opacity: 0 !important; visibility: hidden !important; pointer-events: none !important;' +
            '}' +
            '#' + ID + ' .dr-prevname {' +
                'font-size: 11.5px; font-weight: 700; color: #e7ecf5; padding: 3px 8px; border-radius: 6px;' +
                'background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10); white-space: nowrap;' +
            '}' +
                'margin: 12px 0 0; display: flex; flex-direction: column; gap: 4px;' +
            '}' +
                'font-size: 11.5px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: #8b97ab;' +
                'display: flex; align-items: baseline; gap: 6px;' +
            '}' +
            '#' + ID + ' .dr-tr-title-link {' +
                'color: inherit; text-decoration: none; border-bottom: 1px solid rgba(var(--dr-accent-rgb),.45);' +
                'cursor: pointer; transition: color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-tr-title-link:hover {' +
                'color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de);' +
            '}' +            '#' + ID + ' .dr-tr-side-title { font-size: 13px; font-weight: 800; letter-spacing: 1px; color: #fff; }' +
            '#' + ID + ' .dr-tr-chip {' +
                'display: inline-flex; align-items: center; gap: 6px; cursor: pointer;' +
                'font-size: 12px; font-weight: 700; color: #c7ced4; background: rgba(255,255,255,.06);' +
                'border: 1px solid rgba(255,255,255,.12); border-radius: 6px; padding: 6px 10px;' +
                'font-family: inherit; transition: border-color .15s ease, color .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-tr-chip:hover,' +
            '#' + ID + ' .dr-tr-chip.dr-tr-chip-on {' +
                'border-color: var(--dr-accent, #5bc0de); color: #fff; background: rgba(var(--dr-accent-rgb),.10);' +
            '}' +
            '#' + ID + ' .dr-tr-caret {' +
                'width: 0; height: 0; border: 4px solid transparent; border-top-color: currentColor;' +
                'margin-top: 2px; transition: transform .15s ease;' +
            '}' +
            '#' + ID + ' .dr-tr-chip.dr-tr-chip-on .dr-tr-caret { transform: rotate(180deg); }' +
            '#' + ID + ' .dr-tr-filter-menu {' +
                'position: absolute; top: calc(100% + 6px); right: 0; z-index: 60; min-width: 150px;' +
                'display: flex; flex-direction: column; gap: 2px; padding: 6px;' +
                'background: #141518; border: 1px solid rgba(255,255,255,.10); border-radius: 10px;' +
                'box-shadow: 0 18px 40px rgba(0,0,0,.72);' +
            '}' +
            '#' + ID + ' .dr-tr-filter-menu[hidden] { display: none; }' +
            '#' + ID + ' .dr-tr-filter-opt {' +
                'text-align: left; padding: 8px 10px; border: 0; border-radius: 7px; cursor: pointer;' +
                'background: transparent; color: #c7ced4; font-size: 13px; font-weight: 600; font-family: inherit;' +
                'transition: background .12s ease, color .12s ease;' +
            '}' +
            '#' + ID + ' .dr-tr-filter-opt:hover { background: #1a1a1a; color: #fff; }' +
            '#' + ID + ' .dr-tr-filter-opt.dr-tr-filter-on {' +
                'background: rgba(var(--dr-accent-rgb),.14); color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-tr-help { display: block; font-size: 12px; color: var(--dr-accent, #5bc0de); text-decoration: none; margin-bottom: 10px; }' +
            '#' + ID + ' .dr-tr-rows { display: flex; flex-direction: column; gap: 6px; max-height: 70vh; overflow-y: auto; }' +
            '#' + ID + ' .dr-tr-row {' +
                'display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;' +
                'background: transparent; border: 1px solid transparent; border-radius: 8px;' +
                'padding: 8px; cursor: pointer; color: #e6e6e6; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-tr-row:hover { background: rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-tr-row-on { background: rgba(var(--dr-accent-rgb),.10); border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-tr-avatar { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; background: #0d0d10; flex-shrink: 0; }' +
            '#' + ID + ' .dr-tr-avatar-fb { display: flex; align-items: center; justify-content: center; color: var(--dr-accent, #5bc0de); font-weight: 800; }' +
            '#' + ID + ' .dr-tr-rowinfo { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }' +
            '#' + ID + ' .dr-tr-name { font-size: 13px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-tr-status { font-size: 11px; color: #8a919b; }' +
            '#' + ID + ' .dr-tr-date { font-size: 11px; color: #8a919b; white-space: nowrap; }' +
            '#' + ID + ' .dr-tr-main { padding: 20px; }' +
            '#' + ID + ' .dr-tr-title { font-size: 26px; font-weight: 800; color: #fff; margin: 0 0 4px; }' +
            '#' + ID + ' .dr-tr-expires { font-size: 12px; color: #8a919b; margin: 0 0 16px; }' +
            '#' + ID + ' .dr-tr-section { border-top: 1px solid rgba(255,255,255,.06); padding-top: 14px; margin-top: 14px; }' +
            '#' + ID + ' .dr-tr-section:first-child { border-top: none; margin-top: 0; padding-top: 0; }' +
            '#' + ID + ' .dr-tr-sec-title { font-size: 14px; font-weight: 800; color: #fff; margin: 0 0 10px; }' +
            '#' + ID + ' .dr-tr-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }' +
            '#' + ID + ' .dr-tr-item {' +
                'display: flex; flex-direction: column; gap: 3px; text-decoration: none;' +
                'background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.05);' +
                'border-radius: 10px; padding: 8px; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-tr-item:hover { border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-tr-thumb { position: relative; display: block; }' +
            '#' + ID + ' .dr-tr-thumb img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-tr-serial {' +
                'position: absolute; top: 4px; left: 4px; font-size: 10px; font-weight: 800; color: #fff;' +
                'background: rgba(0,0,0,.7); border-radius: 5px; padding: 1px 5px;' +
            '}' +
            '#' + ID + ' .dr-tr-item-name { font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-tr-item-value { display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 800; color: #7fe3a1; }' +
            '#' + ID + ' .dr-tr-total {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 10px;' +
                'margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.06);' +
                'font-size: 13px; color: #c7ced4; font-weight: 700;' +
            '}' +
            '#' + ID + ' .dr-tr-total-value { display: flex; align-items: center; gap: 5px; color: #7fe3a1; font-weight: 800; }' +
            '#' + ID + ' .dr-tr-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }' +
            '#' + ID + ' .dr-tr-action {' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); color: #e6e6e6;' +
                'border-radius: 8px; padding: 11px 26px; font-size: 13px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-tr-action:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' .dr-tr-action-good { background: #2a9d5c; border-color: #2a9d5c; color: #fff; }' +
            '#' + ID + ' .dr-tr-action-good:hover { background: #33b56b; }' +
            '#' + ID + ' .dr-tr-action-danger { color: #ff5555; border-color: rgba(217,56,58,.55); }' +
            '#' + ID + ' .dr-tr-action-danger:hover { background: rgba(217,56,58,.14); }' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-tradepage { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-tr-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
            '}' +

            '/* counter trade */' +
            '#' + ID + ' .dr-counterpage { max-width: 1180px; align-items: stretch; overflow-x: hidden; }' +
            '#' + ID + ' .dr-ct-head { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-ct-back {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.14); color: #c7ced4;' +
                'border-radius: 8px; padding: 9px 14px; font-size: 12px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-ct-back:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-ct-title { font-size: 26px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-ct-body {' +
                'display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 16px;' +
                'margin-top: 14px; align-items: start;' +
            '}' +
            '#' + ID + ' .dr-ct-inventories { display: flex; flex-direction: column; gap: 14px; min-width: 0; }' +
            '#' + ID + ' .dr-ct-inv { padding: 14px; }' +
            '#' + ID + ' .dr-ct-inv-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }' +
            '#' + ID + ' .dr-ct-inv-title { font-size: 15px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-ct-inv-cats { font-size: 11px; color: #8a919b; border: 1px solid rgba(255,255,255,.12); border-radius: 6px; padding: 4px 8px; }' +
            '#' + ID + ' .dr-ct-select {' +
                'font-size: 11.5px; font-weight: 600; color: #c7ced4; background: #0a0a0c;' +
                'border: 1px solid #26292e; border-radius: 7px; padding: 5px 8px; outline: none;' +
                'font-family: inherit; cursor: pointer; max-width: 170px;' +
            '}' +
            '#' + ID + ' .dr-ct-select:focus { border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-ct-pgbtn:disabled { opacity: .35; cursor: default; }' +
            '#' + ID + ' .dr-ct-inv-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }' +
            '#' + ID + ' .dr-ct-item-ghost {' +
                'background: transparent; border: 1px dashed rgba(255,255,255,.06);' +
                'pointer-events: none; min-height: 120px;' +
            '}' +
            '/* value / RAP chips */' +
            '#' + ID + ' .dr-val {' +
                'display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 800;' +
                'color: #c7ced4; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-val-mark {' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'padding: 0; background: none; border: 0;' +
            '}' +
            '#' + ID + ' .dr-val-num { color: #e6f7ee; }' +
            '#' + ID + ' .dr-val-flag, #' + ID + ' .dr-val-proj, #' + ID + ' .dr-val-rare { display: none !important; }' +
            '#' + ID + ' .dr-val-blue .dr-val-mark {' +
                'background: none; border: 0;' +
            '}' +
            '#' + ID + ' .dr-val-blue .dr-val-num { color: #cfeaff; }' +
            '#' + ID + ' .dr-val-slim { font-size: 12.5px; }' +
            '#' + ID + ' .dr-tr-item-val { margin-top: 1px; }' +
            '#' + ID + ' .dr-tr-totals {' +
                'display: flex; align-items: center; gap: 14px; justify-content: flex-end; margin-top: 8px;' +
                'padding-top: 8px; border-top: 1px dashed rgba(255,255,255,.08);' +
            '}' +
            '#' + ID + ' .dr-tr-diff { margin-top: 14px; }' +
            '#' + ID + ' .dr-cat-val { margin: 2px 0 0; }' +
            '#' + ID + ' .dr-it-valchip { margin-bottom: 6px; }' +
            '#' + ID + ' .dr-ct-item-val { margin-top: 1px; }' +
            '#' + ID + ' .dr-ct-inv-tools { display: flex; align-items: center; gap: 8px; }' +
            '#' + ID + ' .dr-ct-inv-total {' +
                'display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 800;' +
                'color: #e6f7ee; background: rgba(2,183,87,.08); border: 1px solid rgba(2,183,87,.3);' +
                'border-radius: 7px; padding: 3px 8px;' +
            '}' +
            '#' + ID + ' .dr-val-loading {' +
                'display: inline-flex; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 600;' +
                'color: #8a919b;' +
            '}' +
            '#' + ID + ' .dr-val-loading .dr-av-spinner { width: 12px; height: 12px; border-width: 1.6px; }' +
            '#' + ID + ' .dr-set-row-dim { opacity: .62; }' +
            '#' + ID + ' .dr-set-row-dim .dr-set-switch { filter: grayscale(.55); }' +
            '#' + ID + ' .dr-set-row-dim:hover { opacity: .78; }' +
            '#' + ID + ' .dr-set-lock {' +
                'display: inline-block; margin-left: 8px; padding: 1px 6px; border-radius: 5px;' +
                'font-size: 8.5px; font-weight: 900; letter-spacing: .8px; vertical-align: middle;' +
                'color: #ffc61a; background: rgba(255,198,26,.12); border: 1px solid rgba(255,198,26,.45);' +
            '}' +
            '#' + ID + ' .dr-set-tagline {' +
                'display: inline-block; margin-left: 8px; font-size: 10px; font-weight: 700;' +
                'letter-spacing: .3px; color: var(--dr-accent, #5bc0de); vertical-align: middle;' +
            '}' +
            '#' + ID + ' .dr-set-tab-ours { color: #dfe7f5; }' +
            '#' + ID + ' .dr-about-list {' +
                'margin: 6px 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 7px;' +
                'font-size: 12.5px; line-height: 1.6; color: #9aa5b8;' +
            '}' +
            '#' + ID + ' .dr-about-prose { margin: 6px 0 0; }' +
            '#' + ID + ' .dr-about-prose p {' +
                'margin: 0 0 8px; font-size: 12.5px; line-height: 1.65; color: #9aa5b8;' +
            '}' +
            '#' + ID + ' .dr-about-prose p:last-child { margin-bottom: 0; }' +
            '#' + ID + ' .dr-about-list li::marker { color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-about-link {' +
                'color: var(--dr-accent, #5bc0de); font-weight: 700; text-decoration: none;' +
            '}' +
            '#' + ID + ' .dr-about-link:hover { text-decoration: underline; }' +
            '#' + ID + ' .dr-about .dr-set-card {' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.05); border-radius: 14px;' +
            '}' +
            '#' + ID + ' .dr-about .dr-set-info-title { color: #fff; }' +
            '#' + ID + ' .dr-about .dr-set-info-desc { color: #9aa5b8; }' +
            '#' + ID + ' .dr-about-btns { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px; }' +
            '#' + ID + ' .dr-about-btn {' +
                'display: inline-flex; align-items: center; justify-content: center;' +
                'padding: 9px 18px; font-size: 12.5px; font-weight: 800; letter-spacing: .2px;' +
                'color: var(--dr-accent, #5bc0de); text-decoration: none; background: rgba(0,0,0,.28);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .70); border-radius: 10px;' +
                'transition: background .15s ease, border-color .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-about-btn:hover {' +
                'background: rgba(var(--dr-accent-rgb), .14); color: var(--dr-accent, #5bc0de);' +
                'border-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-about-btn-accent {' +
                'background: rgba(var(--dr-accent-rgb), .18); border-color: var(--dr-accent, #5bc0de);' +
                'color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-about-btn-accent:hover { filter: brightness(1.08); background: var(--dr-accent, #5bc0de); color: #08131a; }' +
            '#' + ID + ' .dr-nav-preview-btn {' +
                'display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto;' +
                'padding: 9px 18px; font-size: 12.5px; font-weight: 800; letter-spacing: .2px;' +
                'color: var(--dr-accent, #5bc0de); background: rgba(0,0,0,.28);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .70); border-radius: 10px; cursor: pointer;' +
                'white-space: nowrap; transition: background .15s ease, border-color .15s ease, color .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-nav-preview-btn:hover {' +
                'background: rgba(var(--dr-accent-rgb), .14); border-color: var(--dr-accent, #5bc0de);' +
                'color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-nav-preview-btn:active { transform: scale(.97); }' +
            '#' + ID + ' .dr-nav-preview-btn.dr-nav-preview-on {' +
                'background: rgba(var(--dr-accent-rgb), .20); border-color: var(--dr-accent, #5bc0de);' +
                'color: var(--dr-accent, #5bc0de); font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-set-row-locked { opacity: .45; }' +
            '#' + ID + ' .dr-set-toggle-locked { pointer-events: none; cursor: not-allowed; }' +
            '#' + ID + ' .dr-set-switch:disabled + .dr-set-track { opacity: .55; }' +
            '#' + ID + ' .dr-set-ranktag {' +
                'margin-left: 8px; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 800;' +
                'letter-spacing: .6px; color: var(--dr-accent, #a855f7);' +
                'background: rgba(var(--dr-accent-rgb, 168,85,247), .14);' +
                'border: 1px solid rgba(var(--dr-accent-rgb, 168,85,247), .38);' +
            '}' +
            '#' + ID + ' .dr-set-locktag {' +
                'margin-left: 8px; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 800;' +
                'letter-spacing: .4px; color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb, 91,192,222), .12);' +
                'border: 1px solid rgba(var(--dr-accent-rgb, 91,192,222), .34);' +
            '}' +
            '#' + ID + ' .dr-vi { width: 11px; height: 13px; display: inline-block; vertical-align: -2px; margin-right: 2px; }' +
            '#' + ID + ' .dr-vi-rap { width: 14px; height: 14px; }' +
            '#' + ID + ' .dr-val-robux {' +
                'width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center;' +
                'margin: 0 2px 0 0; flex: none; overflow: visible;' +
            '}' +
            '#' + ID + ' .dr-val-robux > .icon-robux-16x16 {' +
                'display: block; transform: scale(1.875); transform-origin: center center;' +
            '}' +
            '#' + ID + ' .dr-vi-val { width: 12px; height: 15px; }' +
            '#' + ID + ' .dr-val-mark-' + '' + 'rap,' +
            '#' + ID + ' .dr-val-mark-value { display: inline-flex; align-items: center; }' +
            '#' + ID + ' .dr-helper {' +
                'position: fixed; right: 18px; bottom: 18px; z-index: 2147483300; width: 300px;' +
                'padding: 12px 14px 14px; box-sizing: border-box; border-radius: 12px;' +
                'background: rgba(12,14,18,.96); border: 1px solid rgba(255,255,255,.10);' +
                'box-shadow: 0 18px 44px rgba(0,0,0,.6); color: #e7ecf5; font-size: 12px;' +
            '}' +
            '#' + ID + ' .dr-help-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }' +
            '#' + ID + ' .dr-help-bot { width: 22px; height: 22px; color: var(--dr-accent, #5bc0de); display: block; }' +
            '#' + ID + ' .dr-help-bot svg { width: 22px; height: 22px; display: block; }' +
            '#' + ID + ' .dr-help-title { font-weight: 800; font-size: 12.5px; letter-spacing: .2px; flex: 1; }' +
            '#' + ID + ' .dr-help-close {' +
                'background: transparent; border: 0; color: #8b97ab; font-size: 16px; line-height: 1; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-help-row { display: flex; align-items: center; justify-content: space-between; padding: 5px 0;' +
                'border-bottom: 1px solid rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-help-k { color: #8b97ab; font-weight: 700; font-size: 11px; }' +
            '#' + ID + ' .dr-help-v { font-weight: 800; display: inline-flex; align-items: center; gap: 2px; }' +
            '#' + ID + ' .dr-help-target { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 10px 0 8px;' +
                'font-weight: 700; font-size: 11px; color: #8b97ab; }' +
            '#' + ID + ' .dr-help-target input {' +
                'width: 92px; padding: 6px 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12);' +
                'background: #0b0d11; color: #fff; font: inherit; font-weight: 700; text-align: right;' +
            '}' +
            '#' + ID + ' .dr-help-advice { margin: 0 0 10px; font-weight: 700; line-height: 1.45; font-size: 11.5px; }' +
            '#' + ID + ' .dr-help-win { color: #35d07f; }' +
            '#' + ID + ' .dr-help-lose { color: #ff6b6b; }' +
            '#' + ID + ' .dr-help-wait { color: #ffb020; }' +
            '#' + ID + ' .dr-help-even { color: #9aa5b8; }' +
            '#' + ID + ' .dr-help-actions { display: flex; gap: 8px; }' +
            '#' + ID + ' .dr-help-btn {' +
                'flex: 1; padding: 8px 10px; border-radius: 9px; border: 1px solid rgba(255,255,255,.12);' +
                'background: rgba(255,255,255,.06); color: #e7ecf5; font: inherit; font-weight: 800; font-size: 11px; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-help-btn:hover { background: rgba(255,255,255,.12); }' +
            '#' + ID + ' .dr-help-accept { border-color: rgba(53,208,127,.5); color: #8ff0bd; }' +
            '#' + ID + ' .dr-help-decline { border-color: rgba(255,107,107,.45); color: #ffb3b3; }' +
            '#' + ID + ' .dr-help-note { margin: 0; color: #8b97ab; font-weight: 600; }' +
            '#' + ID + ' .dr-help-build {' +
                'margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.07);' +
                'display: flex; flex-direction: column; gap: 8px;' +
            '}' +
            '#' + ID + ' .dr-help-want { display: flex; flex-direction: column; gap: 5px; font-weight: 700; font-size: 11px; color: #8b97ab; }' +
            '#' + ID + ' .dr-help-want input {' +
                'width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 9px;' +
                'border: 1px solid rgba(255,255,255,.12); background: #0b0d11; color: #fff;' +
                'font: inherit; font-weight: 700;' +
            '}' +
            '#' + ID + ' .dr-help-want input:focus { outline: none; border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-help-buildbtn { width: 100%; }' +
            '#' + ID + ' .dr-help-matchbtn {' +
                'width: 100%; border-color: rgba(var(--dr-accent-rgb), .45); color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb), .10);' +
            '}' +
            '#' + ID + ' .dr-help-matchbtn:hover { background: rgba(var(--dr-accent-rgb), .18); }' +
            '#' + ID + ' .dr-help-plan { margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.07); }' +
            '#' + ID + ' .dr-help-plan-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }' +
            '#' + ID + ' .dr-help-plan-title {' +
                'font-weight: 800; font-size: 11.5px; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-help-plan-val {' +
                'display: inline-flex; align-items: center; gap: 2px; font-weight: 800; font-size: 11.5px; color: #7db8ff; flex: none;' +
            '}' +
            '#' + ID + ' .dr-help-picks {' +
                'list-style: none; margin: 0 0 6px; padding: 0; display: flex; flex-direction: column;' +
                'gap: 4px; max-height: 168px; overflow: auto;' +
            '}' +
            '#' + ID + ' .dr-help-pick {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 8px;' +
                'padding: 5px 7px; border-radius: 7px; background: rgba(255,255,255,.04);' +
            '}' +
            '#' + ID + ' .dr-help-pick-name {' +
                'font-weight: 600; font-size: 11px; color: #dfe6ef; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-help-pick-val {' +
                'display: inline-flex; align-items: center; gap: 2px; font-weight: 800; font-size: 11px; color: #7db8ff; flex: none;' +
            '}' +
            '#' + ID + ' .dr-tr-action.dr-help-point {' +
                'box-shadow: 0 0 0 2px rgba(var(--dr-accent-rgb),.9), 0 0 22px rgba(var(--dr-accent-rgb),.55) !important;' +
            '}' +
            '#' + ID + ' .dr-help-ring {' +
                'position: fixed; z-index: 2147483299; border: 2px solid var(--dr-accent, #5bc0de); border-radius: 12px;' +
                'pointer-events: none; box-shadow: 0 0 0 4px rgba(var(--dr-accent-rgb),.18);' +
                'animation: drHelpPulse 1.2s ease-in-out infinite;' +
            '}' +
            '@keyframes drHelpPulse { 0%,100% { opacity: .55; } 50% { opacity: 1; } }' +            '#' + ID + ' .dr-accent-pick { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-accent-color {' +
                'width: 42px; height: 38px; padding: 0; border: 1px solid rgba(255,255,255,.12);' +
                'border-radius: 10px; background: transparent; cursor: pointer; overflow: hidden;' +
                '-webkit-appearance: none; appearance: none;' +
            '}' +
            '#' + ID + ' .dr-accent-color::-webkit-color-swatch-wrapper { padding: 3px; }' +
            '#' + ID + ' .dr-accent-color::-webkit-color-swatch { border: 0; border-radius: 7px; }' +
            '#' + ID + ' .dr-accent-color::-moz-color-swatch { border: 0; border-radius: 7px; }' +
            '#' + ID + ' .dr-accent-color:hover { border-color: rgba(var(--dr-accent-rgb), .6); }' +            '#' + ID + ' .dr-set-searchbox .dr-search-input { display: block; }' +
            '#' + ID + ' .dr-set-searchbox {' +
                'position: relative; display: flex; align-items: center; width: 100%;' +
                'margin: 0 0 18px; box-sizing: border-box;' +
                'background: #0a0a0c; border: 1px solid #2a2d33; border-radius: 8px;' +
                'box-shadow: inset 0 2px 4px rgba(0,0,0,.2);' +
            '}' +
            '#' + ID + ' .dr-set-searchbox:focus-within {' +
                'border-color: var(--dr-accent);' +
                'box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.15), inset 0 2px 4px rgba(0,0,0,.2);' +
            '}' +
            '#' + ID + ' .dr-set-searchbox .dr-search-icon {' +
                'position: static; left: auto; top: auto; transform: none;' +
                'width: 16px; height: 16px; margin: 0 0 0 14px; flex: 0 0 auto; display: block;' +
            '}' +
            '#' + ID + ' .dr-set-searchbox .dr-search-input {' +
                'display: block; flex: 1 1 auto; width: auto; height: 40px;' +
                'background: transparent !important; border: 0 !important; box-shadow: none !important;' +
                'padding: 0 16px 0 10px;' +
            '}' +
            '#' + ID + ' .dr-set-searchbox .dr-search-input:focus,' +
            '#' + ID + ' .dr-set-searchbox .dr-search-input:focus-visible {' +
                'border: 0 !important; box-shadow: none !important; outline: none !important;' +
            '}' +
            '#' + ID + ' .dr-set-locked {' +
                'font-size: 12px; font-weight: 800; letter-spacing: .3px; color: #6b7689;' +
                'padding: 8px 14px; border-radius: 8px; border: 1px dashed rgba(255,255,255,.14);' +
                'width: 160px; text-align: center; box-sizing: border-box; flex: 0 0 auto;' +
            '}' +
            '#' + ID + ' .dr-set-locked-btn {' +
                'font-family: inherit; background: rgba(255,255,255,.03); cursor: pointer;' +
                'transition: color .15s ease, border-color .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-set-locked-btn:hover {' +
                'color: var(--dr-accent, #5bc0de); border-color: rgba(var(--dr-accent-rgb), .5);' +
                'background: rgba(var(--dr-accent-rgb), .08);' +
            '}' +
            '#' + ID + ' .dr-set-row[hidden], #' + ID + ' .dr-set-card[hidden] { display: none !important; }' +
            '#' + ID + ' #dr-set-custom {' +
                'display: flex; flex-direction: column; gap: 20px; width: 100%; box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-set-toggle { display: inline-flex; align-items: center; gap: 8px; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-set-stats {' +
                'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 4px;' +
            '}' +
            '#' + ID + ' .dr-set-stat {' +
                'display: flex; flex-direction: column; gap: 3px; padding: 10px 12px; border-radius: 10px;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-set-stat-label {' +
                'font-size: 10.5px; font-weight: 800; letter-spacing: .5px; text-transform: uppercase; color: #8a919b;' +
            '}' +
            '#' + ID + ' .dr-set-stat-value { font-size: 16px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-set-stat-win { color: #18d873; }' +
            '#' + ID + ' .dr-set-stat-lose { color: #e07070; }' +
            '/* trade history card: same look, one size down */' +
            '#' + ID + ' .dr-set-card-compact { gap: 10px; padding: 13px 14px; }' +
            '#' + ID + ' .dr-set-card-compact .dr-set-row { padding-bottom: 8px; }' +
            '#' + ID + ' .dr-set-card-compact .dr-set-stats { gap: 8px; margin-top: 2px; }' +
            '#' + ID + ' .dr-set-card-compact .dr-set-stat {' +
                'gap: 2px; padding: 8px 10px; border-radius: 9px;' +
            '}' +
            '#' + ID + ' .dr-set-card-compact .dr-set-stat-label { font-size: 9px; letter-spacing: .4px; }' +
            '#' + ID + ' .dr-set-card-compact .dr-set-stat-value { font-size: 14px; }' +
            '#' + ID + ' .dr-set-card-compact .dr-set-note { font-size: 10px; }' +
            '#' + ID + ' .dr-set-card-compact .dr-set-rowbtn { padding: 6px 12px; font-size: 11px; }' +
            '#' + ID + ' .dr-set-stat-busy .dr-set-stat-value {' +
                'display: flex; align-items: center; min-height: 18px;' +
            '}' +
            '#' + ID + ' .dr-set-stat-busy .dr-av-spinner {' +
                'width: 15px; height: 15px; border-width: 2px;' +
            '}' +
            '/* Logs-Output panel (right side) */' +
            '#' + ID + ' .dr-logs {' +
                'position: fixed; right: 14px; top: 92px; z-index: 2147483000; width: 252px;' +
                'max-height: calc(100vh - 120px); display: flex; flex-direction: column;' +
                'background: rgba(11,12,14,.97); border: 1px solid rgba(var(--dr-accent-rgb),.30);' +
                'border-radius: 12px; box-shadow: 0 18px 44px rgba(0,0,0,.7);' +
                'font-family: Consolas, "Courier New", monospace; overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-logs-head {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 8px;' +
                'padding: 8px 10px; border-bottom: 1px solid rgba(255,255,255,.07);' +
                'background: rgba(var(--dr-accent-rgb),.08);' +
            '}' +
            '#' + ID + ' .dr-logs-title {' +
                'font-size: 10px; font-weight: 800; letter-spacing: 1.2px; color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-logs-x {' +
                'background: transparent; border: 0; color: #8a919b; font-size: 14px; line-height: 1;' +
                'cursor: pointer; padding: 0 2px; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-logs-x:hover { color: #fff; }' +
            '#' + ID + ' .dr-logs-checks { padding: 8px 10px 6px; display: flex; flex-direction: column; gap: 5px; }' +
            '#' + ID + ' .dr-log-row { display: flex; align-items: center; gap: 6px; min-width: 0; }' +
            '#' + ID + ' .dr-log-dot { width: 7px; height: 7px; border-radius: 50%; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-log-ok { background: #18d873; box-shadow: 0 0 6px rgba(24,216,115,.7); }' +
            '#' + ID + ' .dr-log-bad { background: #e07070; box-shadow: 0 0 6px rgba(224,112,112,.6); }' +
            '#' + ID + ' .dr-log-label { font-size: 10.5px; color: #c7ced4; white-space: nowrap; }' +
            '#' + ID + ' .dr-log-detail {' +
                'margin-left: auto; font-size: 10px; color: #8a919b; white-space: nowrap;' +
                'overflow: hidden; text-overflow: ellipsis; max-width: 108px;' +
            '}' +
            '#' + ID + ' .dr-logs-sub {' +
                'padding: 6px 10px 3px; font-size: 9px; letter-spacing: 1px; color: #6b727c;' +
                'border-top: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-logs-body {' +
                'padding: 0 10px 10px; overflow-y: auto; display: flex; flex-direction: column; gap: 2px;' +
                'scrollbar-width: thin; scrollbar-color: rgba(var(--dr-accent-rgb),.35) transparent;' +
            '}' +
            '#' + ID + ' .dr-log-line {' +
                'font-size: 9.5px; line-height: 1.5; color: #9aa4ad; white-space: pre-wrap; word-break: break-word;' +
            '}' +
            '#' + ID + ' .dr-log-muted { color: #6b727c; }' +
            '@media (max-width: 900px) { #' + ID + ' .dr-logs { display: none; } }' +
            '#' + ID + ' .dr-ct-vals { display: flex; align-items: center; gap: 12px; margin-top: 6px; }' +
            '#' + ID + ' .dr-ct-diff { margin-top: 12px; }' +
            '#' + ID + ' .dr-ct-diff[hidden] { display: none; }' +
            '#' + ID + ' .dr-ct-diff-inner {' +
                'display: flex; align-items: center; gap: 10px; flex-wrap: wrap;' +
                'padding: 10px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,.08);' +
                'background: rgba(255,255,255,.02);' +
            '}' +
            '#' + ID + ' .dr-ct-diff-win { border-color: rgba(2,183,87,.45); background: rgba(2,183,87,.08); }' +
            '#' + ID + ' .dr-ct-diff-lose { border-color: rgba(207,80,80,.5); background: rgba(207,80,80,.08); }' +
            '#' + ID + ' .dr-ct-diff-tag {' +
                'font-size: 11px; font-weight: 900; letter-spacing: .5px; text-transform: uppercase;' +
            '}' +
            '#' + ID + ' .dr-ct-diff-win .dr-ct-diff-tag { color: #18d873; }' +
            '#' + ID + ' .dr-ct-diff-lose .dr-ct-diff-tag { color: #e07070; }' +
            '#' + ID + ' .dr-ct-diff-even .dr-ct-diff-tag { color: #8a919b; }' +
            '#' + ID + ' .dr-ct-diff-num { font-size: 16px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-ct-diff-pct { font-size: 11.5px; font-weight: 700; color: #8a919b; }' +
            '#' + ID + ' .dr-ct-diff-split { margin-left: auto; display: flex; gap: 12px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-tr-vals { display: inline-flex; align-items: center; gap: 6px; margin-top: 2px; }' +
            '#' + ID + ' .dr-tr-vals-bar { width: 3px; height: 16px; border-radius: 2px; background: #6b727c; }' +
            '#' + ID + ' .dr-tr-vals-win .dr-tr-vals-bar { background: #18d873; }' +
            '#' + ID + ' .dr-tr-vals-lose .dr-tr-vals-bar { background: #e07070; }' +
            '#' + ID + ' .dr-tr-vals-num { font-size: 10.5px; font-weight: 700; color: #c7ced4; }' +
            '#' + ID + ' .dr-ct-item {' +
                'display: flex; flex-direction: column; gap: 3px; background: rgba(0,0,0,.22);' +
                'border: 1px solid rgba(255,255,255,.05); border-radius: 9px; padding: 6px;' +
                'cursor: pointer; font-family: inherit; text-align: left; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-ct-item:hover { border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-ct-item-on { border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.10); }' +
            '#' + ID + ' .dr-ct-thumb { position: relative; display: block; }' +
            '#' + ID + ' .dr-ct-thumb img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-ct-serial {' +
                'position: absolute; top: 3px; left: 3px; font-size: 10px; font-weight: 800; color: #fff;' +
                'background: rgba(0,0,0,.7); border-radius: 4px; padding: 1px 4px;' +
            '}' +
            '#' + ID + ' .dr-ct-check {' +
                'position: absolute; top: 3px; right: 3px; width: 18px; height: 18px; border-radius: 50%;' +
                'background: #02b757; color: #fff; font-size: 12px; font-weight: 800;' +
                'display: none; align-items: center; justify-content: center;' +
            '}' +
            '#' + ID + ' .dr-ct-item-on .dr-ct-check { display: flex; }' +
            '#' + ID + ' .dr-ct-item-name { font-size: 11px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-ct-item-value { display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 800; color: #7fe3a1; }' +
            '#' + ID + ' .dr-ct-pager { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 10px; }' +
            '#' + ID + ' .dr-ct-pager button {' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); color: #c7ced4;' +
                'width: 30px; height: 28px; border-radius: 6px; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-ct-pager button:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-ct-pager span { font-size: 12px; color: #8a919b; }' +
            '#' + ID + ' .dr-ct-panels { display: flex; flex-direction: column; gap: 14px; position: sticky; top: 130px; }' +
            '#' + ID + ' .dr-ct-panel {' +
                'padding: 16px; background: linear-gradient(180deg, rgba(var(--dr-accent-rgb),.06), rgba(0,0,0,.25));' +
                'border: 1px solid rgba(255,255,255,.07); border-radius: 14px;' +
            '}' +
            '#' + ID + ' .dr-ct-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }' +
            '#' + ID + ' .dr-ct-panel-title {' +
                'font-size: 12px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;' +
                'color: #fff; margin: 0;' +
            '}' +
            '#' + ID + ' .dr-ct-panel-count { font-size: 11px; font-weight: 700; color: #8a919b; }' +
            '#' + ID + ' .dr-ct-slots { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }' +
            '#' + ID + ' .dr-ct-slot {' +
                'display: flex; align-items: center; gap: 9px; min-height: 58px; padding: 8px;' +
                'border-radius: 10px; font-family: inherit; text-align: left; min-width: 0;' +
            '}' +
            '#' + ID + ' .dr-ct-slot-filled {' +
                'background: rgba(0,0,0,.32); border: 1px solid rgba(255,255,255,.10); cursor: pointer;' +
                'transition: border-color .2s ease, background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-ct-slot-filled:hover { border-color: rgba(217,56,58,.65); background: rgba(217,56,58,.08); }' +
            '#' + ID + ' .dr-ct-slot-thumb {' +
                'width: 42px; height: 42px; flex-shrink: 0; border-radius: 8px; overflow: hidden;' +
                'background: #0d0d10; display: flex; align-items: center; justify-content: center;' +
            '}' +
            '#' + ID + ' .dr-ct-slot-thumb img { width: 100%; height: 100%; object-fit: contain; }' +
            '#' + ID + ' .dr-ct-slot-empty {' +
                'justify-content: center; border: 1px dashed rgba(255,255,255,.14);' +
                'color: #5b626b; font-size: 11px; font-weight: 700;' +
            '}' +
            '#' + ID + ' .dr-ct-slot-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }' +
            '#' + ID + ' .dr-ct-slot-name { font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-ct-slot-value { display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 800; color: #7fe3a1; }' +
            '#' + ID + ' .dr-ct-robux {' +
                'display: flex; align-items: center; gap: 9px; margin-top: 12px; min-height: 42px;' +
                'background: rgba(0,0,0,.42); border: 1px solid rgba(255,255,255,.12);' +
                'border-radius: 10px; padding: 0 12px; transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;' +
            '}' +
            '#' + ID + ' .dr-ct-robux:hover { border-color: rgba(255,255,255,.22); }' +
            '#' + ID + ' .dr-ct-robux:focus-within {' +
                'border-color: var(--dr-accent, #5bc0de); background: rgba(var(--dr-accent-rgb),.07);' +
                'box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.14);' +
            '}' +
            '#' + ID + ' .dr-ct-robux input {' +
                'flex: 1; min-width: 0; width: 100%; height: 40px; margin: 0; padding: 0;' +
                'background: transparent !important; border: 0 !important; border-radius: 0 !important;' +
                'box-shadow: none !important; outline: none !important;' +
                '-webkit-appearance: none; appearance: none;' +
                'color: #fff; font-size: 14px; font-weight: 700; font-family: inherit; letter-spacing: .3px;' +
            '}' +
            '#' + ID + ' .dr-ct-robux input::-webkit-outer-spin-button,' +
            '#' + ID + ' .dr-ct-robux input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }' +
            '#' + ID + ' .dr-ct-robux input::placeholder { color: #6b727c; font-weight: 600; letter-spacing: 0; }' +
            '#' + ID + ' .dr-ct-robux input:focus { outline: none !important; background: transparent !important; }' +
            '#' + ID + ' .dr-ct-robux-tag {' +
                'font-size: 11px; font-weight: 800; letter-spacing: .5px; color: #7fe3a1;' +
                'background: rgba(42,157,92,.14); border: 1px solid rgba(42,157,92,.35);' +
                'border-radius: 6px; padding: 2px 6px; flex-shrink: 0;' +
            '}' +
            '#' + ID + ' .dr-ct-total {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 10px;' +
                'margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.08);' +
                'font-size: 11px; font-weight: 700; letter-spacing: .5px; text-transform: uppercase; color: #8a919b;' +
            '}' +
            '#' + ID + ' .dr-ct-total-value {' +
                'display: flex; align-items: center; gap: 5px; color: #7fe3a1; font-weight: 800;' +
                'font-size: 16px; letter-spacing: 0;' +
            '}' +
            '#' + ID + ' .dr-ct-offerbtn { margin-top: 16px; width: 100%; }' +
            '@media (max-width: 980px) {' +
                '#' + ID + ' .dr-ct-body { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-ct-inv-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-ct-panels { position: static; }' +
            '}' +

            '/* messages page */' +
            '#' + ID + ' .dr-messages { max-width: 1180px; align-items: stretch; }' +
            '#' + ID + ' .dr-ms-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 14px; }' +
            '#' + ID + ' .dr-ms-title { font-size: 28px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-ms-new {' +
                'padding: 9px 18px; border: 1px solid rgba(var(--dr-accent-rgb), .5); border-radius: 999px;' +
                'background: rgba(var(--dr-accent-rgb), .12); color: var(--dr-accent, #5bc0de);' +
                'font-family: inherit; font-size: 12px; font-weight: 800; letter-spacing: .2px; cursor: pointer;' +
                'transition: background .15s ease, color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-ms-new:hover {' +
                'background: rgba(var(--dr-accent-rgb), .22); color: #fff; border-color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-ms-tabs {' +
                'display: flex; gap: 6px; background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.07);' +
                'border-radius: 12px; padding: 6px; margin-bottom: 14px;' +
            '}' +
            '#' + ID + ' .dr-ms-tab {' +
                'flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px;' +
                'background: transparent; border: none; color: #9aa4ad; padding: 12px;' +
                'font-size: 13px; font-weight: 700; cursor: pointer; font-family: inherit;' +
                'border-radius: 8px; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-ms-tab:hover { color: #fff; background: rgba(255,255,255,.04); }' +
            '#' + ID + ' .dr-ms-tab-on {' +
                'color: #08131a; background: var(--dr-accent, #5bc0de); font-weight: 800;' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-ms-tab-on:hover { color: #08131a; }' +
            '#' + ID + ' .dr-ms-badge {' +
                'background: var(--dr-accent, #5bc0de); color: #08131a; font-size: 11px; font-weight: 800;' +
                'border-radius: 10px; padding: 1px 7px;' +
            '}' +
            '#' + ID + ' .dr-ms-list {' +
                'background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.07);' +
                'border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;' +
            '}' +
            '#' + ID + ' .dr-ms-row {' +
                'display: flex; align-items: center; gap: 12px; padding: 12px 14px;' +
                'background: rgba(255,255,255,.02); border: none; border-bottom: 1px solid rgba(255,255,255,.05);' +
                'cursor: pointer; font-family: inherit; text-align: left; color: #e6e6e6; transition: background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-ms-row:last-child { border-bottom: none; }' +
            '#' + ID + ' .dr-ms-row:hover { background: rgba(255,255,255,.04); }' +
            '#' + ID + ' .dr-ms-row-unread { background: rgba(var(--dr-accent-rgb),.06); }' +
            '#' + ID + ' .dr-ms-row-unread .dr-ms-subject { color: #fff; font-weight: 700; }' +
            '#' + ID + ' .dr-ms-avatar { width: 48px; height: 48px; flex-shrink: 0; }' +
            '#' + ID + ' .dr-ms-avatar img, #' + ID + ' .dr-ms-avatar-fb {' +
                'width: 48px; height: 48px; border-radius: 50%; object-fit: cover; display: flex;' +
                'align-items: center; justify-content: center; background: #141518;' +
                'border: 1px solid rgba(255,255,255,.1); font-weight: 800; color: var(--dr-accent, #5bc0de); font-size: 18px;' +
            '}' +
            '#' + ID + ' .dr-ms-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }' +
            '#' + ID + ' .dr-ms-sender { font-size: 13px; font-weight: 800; color: #fff; display: flex; align-items: center; gap: 6px; }' +
            '#' + ID + ' .dr-ms-handle { font-size: 11px; font-weight: 600; color: #8a919b; }' +
            '#' + ID + ' .dr-ms-subject { font-size: 12px; color: #9aa4ad; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-ms-date { font-size: 11px; color: #8a919b; white-space: nowrap; flex-shrink: 0; }' +
            '@media (max-width: 700px) { #' + ID + ' .dr-ms-date { display: none; } }' +

            '/* message detail */' +
            '#' + ID + ' .dr-ms-detail {' +
                'background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.07);' +
                'border-radius: 12px; padding: 16px;' +
            '}' +
            '#' + ID + ' .dr-ms-detail-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }' +
            '#' + ID + ' .dr-ms-back {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.14); color: #c7ced4;' +
                'border-radius: 8px; padding: 9px 14px; font-size: 12px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-ms-back:hover { color: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-ms-actions { display: flex; gap: 8px; }' +
            '#' + ID + ' .dr-ms-action {' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); color: #e6e6e6;' +
                'border-radius: 8px; padding: 9px 18px; font-size: 12px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit; transition: all .2s ease;' +
            '}' +
            '#' + ID + ' .dr-ms-action:hover { border-color: var(--dr-accent, #5bc0de); color: #fff; }' +
            '#' + ID + ' .dr-ms-action-primary { background: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); color: #08131a; }' +
            '#' + ID + ' .dr-ms-action-primary:hover { background: var(--dr-accent, #5bc0de); color: #08131a; }' +
            '#' + ID + ' .dr-ms-detail-subject { font-size: 22px; font-weight: 800; color: #fff; margin: 0 0 14px; }' +
            '#' + ID + ' .dr-ms-sender-row { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }' +
            '#' + ID + ' .dr-ms-sender-row .dr-ms-avatar { width: 44px; height: 44px; }' +
            '#' + ID + ' .dr-ms-sender-row .dr-ms-avatar img, #' + ID + ' .dr-ms-sender-row .dr-ms-avatar-fb {' +
                'width: 44px; height: 44px; border-radius: 50%; object-fit: cover;' +
            '}' +
            '#' + ID + ' .dr-ms-detail-body {' +
                'background: rgba(0,0,0,.3); border: 1px solid rgba(255,255,255,.06); border-radius: 10px;' +
                'padding: 16px; font-size: 13px; line-height: 1.65; color: #c7ced4;' +
                'white-space: pre-wrap; word-break: break-word;' +
            '}' +
            '#' + ID + ' .dr-ms-compose {' +
                'display: flex; flex-direction: column; gap: 14px; padding: 20px;' +
                'background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.07);' +
                'border-radius: 12px;' +
            '}' +
            '#' + ID + ' .dr-ms-compose[hidden] { display: none; }' +
            '#' + ID + ' .dr-ms-compose-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }' +
            '#' + ID + ' .dr-ms-compose-to {' +
                'font-size: 12.5px; font-weight: 800; color: #fff;' +
                'background: rgba(var(--dr-accent-rgb), .12); border: 1px solid rgba(var(--dr-accent-rgb), .35);' +
                'border-radius: 999px; padding: 5px 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + ID + ' .dr-ms-compose-field { display: flex; flex-direction: column; gap: 6px; }' +
            '#' + ID + ' .dr-ms-compose-label {' +
                'font-size: 10.5px; font-weight: 800; letter-spacing: .8px; text-transform: uppercase; color: #8b97ab;' +
            '}' +
            '#' + ID + ' .dr-ms-compose-input {' +
                'width: 100%; box-sizing: border-box; padding: 11px 13px; border-radius: 10px; font-family: inherit;' +
                'font-size: 13px; color: #e7ecf5; background: #0a0b0d; border: 1px solid #23252b; outline: none;' +
            '}' +
            '#' + ID + ' .dr-ms-compose-input:focus {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb), .15);' +
            '}' +
            '#' + ID + ' .dr-ms-compose-input::placeholder { color: #5f6a7d; }' +
            '#' + ID + ' .dr-ms-compose-text { min-height: 150px; resize: vertical; line-height: 1.6; }' +
            '#' + ID + ' .dr-ms-compose-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; }' +
            '#' + ID + ' .dr-ms-compose-count { font-size: 11px; font-weight: 700; color: #6f7b8f; }' +
            '#' + ID + ' .dr-ms-compose-send {' +
                'padding: 11px 30px; border: 1px solid transparent; border-radius: 999px; cursor: pointer;' +
                'font-family: inherit; font-size: 13px; font-weight: 800; letter-spacing: .2px; color: #08131a;' +
                'background: var(--dr-accent, #5bc0de); background-image: var(--dr-accent-grad);' +
                'background-size: 300% 300%; animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-ms-compose-send:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-ms-compose-note {' +
                'margin: 0; font-size: 12px; font-weight: 700; color: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-ms-compose-note[hidden] { display: none; }' +
            '#' + ID + ' .dr-ms-compose-note.dr-ms-compose-note-bad { color: #ff8a8a; }' +

            '/* group page */' +
            '#' + ID + ' .dr-grouppage {' +
                'display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 16px;' +
                'align-items: start; max-width: 1180px;' +
            '}' +
            '#' + ID + ' .dr-grouppage.dr-grouppage-norail { grid-template-columns: minmax(0, 1fr); }' +
            '#' + ID + ' .dr-grp-side { padding: 14px; display: flex; flex-direction: column; gap: 10px; }' +
            '#' + ID + ' .dr-grp-sidehead { display: flex; align-items: center; justify-content: space-between; gap: 8px; }' +
            '#' + ID + ' .dr-grp-side-title { font-size: 12px; font-weight: 800; letter-spacing: 1px; color: #fff; }' +
            '#' + ID + ' .dr-grp-more { font-size: 11px; color: var(--dr-accent, #5bc0de); text-decoration: none; font-weight: 700; }' +
            '#' + ID + ' .dr-grp-list { display: flex; flex-direction: column; gap: 6px; }' +
            '#' + ID + ' .dr-grp-item {' +
                'display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 8px;' +
                'text-decoration: none; border: 1px solid transparent;' +
            '}' +
            '#' + ID + ' .dr-grp-item:hover { background: rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-grp-item-on { background: rgba(var(--dr-accent-rgb),.10); border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-grp-item > img, #' + ID + ' .dr-grp-item > .dr-grp-fb {' +
                'width: 38px; height: 38px; border-radius: 8px; object-fit: cover; background: #0d0d10;' +
                'flex-shrink: 0; display: flex; align-items: center; justify-content: center;' +
                'color: var(--dr-accent, #5bc0de); font-weight: 800;' +
            '}' +
            '#' + ID + ' .dr-grp-name .dr-verified-mini {' +
                'width: 20px !important; height: 20px !important; margin-left: 6px;' +
                'flex: 0 0 auto; border: none; border-radius: 0; object-fit: contain; vertical-align: middle;' +
            '}' +
            '#' + ID + ' .dr-grp-name {' +
                'font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap;' +
                'overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: 4px;' +
            '}' +
            '#' + ID + ' .dr-grp-create {' +
                'display: flex; align-items: center; justify-content: center; padding: 11px; margin-top: 4px;' +
                'font-size: 13px; font-weight: 800; color: #fff; text-decoration: none;' +
                'background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%); border: none; border-radius: 8px;' +
                'text-shadow: 0 1px 2px rgba(0,0,0,.3); letter-spacing: .5px;' +
                'transition: box-shadow .2s ease, transform .1s ease, filter .2s ease;' +
            '}' +
            '#' + ID + ' .dr-grp-create:hover {' +
                'background: linear-gradient(135deg, var(--dr-accent, #5bc0de) 0%, var(--dr-accent-2, #2f9fbe) 100%);' +
                'box-shadow: 0 4px 22px rgba(52,152,219,.7);' +
            '}' +
            '#' + ID + ' .dr-grp-create:active { transform: scale(.98); }' +
            '#' + ID + ' .dr-grp-main { display: flex; flex-direction: column; gap: 14px; min-width: 0; }' +
            '#' + ID + ' .dr-grp-header { display: flex; align-items: center; gap: 16px; padding: 16px; position: relative; }' +
            '#' + ID + ' .dr-grp-imgwrap {' +
                'width: 112px; height: 112px; border-radius: 14px; overflow: hidden; background: #0d0d10;' +
                'flex-shrink: 0; border: 1px solid rgba(255,255,255,.08);' +
            '}' +
            '#' + ID + ' .dr-grp-imgwrap img { width: 100%; height: 100%; object-fit: cover; }' +
            '#' + ID + ' .dr-grp-headinfo { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }' +
            '#' + ID + ' .dr-grp-title { font-size: 26px; font-weight: 800; color: #fff; margin: 0; }' +
            '#' + ID + ' .dr-grp-owner { font-size: 12px; color: #9aa4ad; margin: 0; }' +
            '#' + ID + ' .dr-grp-owner a { color: var(--dr-accent, #5bc0de); font-weight: 700; text-decoration: none; }' +
            '#' + ID + ' .dr-grp-stats { display: flex; gap: 10px; flex-wrap: wrap; }' ;
    }
