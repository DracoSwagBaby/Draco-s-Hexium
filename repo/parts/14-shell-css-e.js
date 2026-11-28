/* part of a split script - the loader unlocks it, running it alone does nothing */
if (!(typeof window !== "undefined" && window.__dracoUnlocked === true)) {
    try {
        console.log("%c[+] Access Restricted", "color:#ff5c5c;font-weight:900;font-size:13px");
        console.log("%c[Draco's Hexium] You ran only one part. The script is split - no single file works alone.", "color:#8b97ab");
        console.error("[+] Access Restricted - only one part was loaded");
    } catch (e) { }
    throw new Error("[+] Access Restricted");
}
    function overlayCssE() {
        return '' +
            '}' +
            '#' + ID + ' .dr-shop-sub {' +
                'margin: 0; max-width: 620px; font-size: 13.5px; line-height: 1.6; color: #9aa5b8;' +
            '}' +
            '#' + ID + ' .dr-shop-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 4px; }' +
            '#' + ID + ' .dr-shop-back {' +
                'display: inline-flex; align-items: center; gap: 6px;' +
                'margin: 26px 0 0; padding: 10px 20px; font-size: 13px; font-weight: 800;' +
                'color: var(--dr-accent, #3ecf7f); background: rgba(0,0,0,.28);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .70); border-radius: 10px; cursor: pointer;' +
                'transition: background .15s ease, color .15s ease, border-color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-shop-back:hover {' +
                'background: rgba(var(--dr-accent-rgb), .14); border-color: var(--dr-accent, #3ecf7f);' +
            '}' +
            '#' + ID + ' .dr-shop-panels {' +
                'width: 100%; align-self: stretch; box-sizing: border-box;' +
                'display: flex; flex-direction: column; gap: 14px; margin: 22px 0 0;' +
            '}' +
            '#' + ID + ' .dr-shop-note {' +
                'width: 100%; max-width: none; margin: 0; padding: 14px 16px;' +
                'border-radius: 14px; box-sizing: border-box;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.09);' +
                'display: flex; align-items: flex-start; gap: 14px; text-align: left;' +
            '}' +
            '#' + ID + ' .dr-shop-note-icon {' +
                'width: 34px; height: 34px; flex: 0 0 auto; border-radius: 9px; display: block;' +
            '}' +
            '#' + ID + ' .dr-shop-note-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; }' +
            '#' + ID + ' .dr-shop-note-tag {' +
                'margin: 0; font-size: 10px; font-weight: 800; letter-spacing: 1.2px; line-height: 1.4;' +
                'text-transform: uppercase; color: var(--dr-accent, #3ecf7f);' +
            '}' +
            '#' + ID + ' .dr-shop-note-text { margin: 0; font-size: 13px; line-height: 1.55; color: #b9c2cf; }' +
            '#' + ID + ' .dr-shop-steps {' +
                'list-style: none; margin: 2px 0 0; padding: 0;' +
                'display: flex; flex-direction: column; gap: 2px;' +
            '}' +
            '#' + ID + ' .dr-shop-steps li {' +
                'position: relative; padding-left: 13px; font-size: 13px; line-height: 1.55; color: #b9c2cf;' +
            '}' +
            '#' + ID + ' .dr-shop-steps li::before {' +
                'content: "\\00B7"; position: absolute; left: 2px; top: 0;' +
                'color: var(--dr-accent, #3ecf7f); font-weight: 800; line-height: 1.55;' +
            '}' +
            '#' + ID + ' .dr-shop-note-text a {' +
                'color: var(--dr-accent, #3ecf7f); font-weight: 800; text-decoration: none;' +
                'border-bottom: 1px solid rgba(var(--dr-accent-rgb), .45);' +
            '}' +
            '#' + ID + ' .dr-shop-note-text a:hover { border-bottom-color: var(--dr-accent, #3ecf7f); }' +
            '#' + ID + ' .dr-shop-conn {' +
                'width: 100%; box-sizing: border-box; padding: 14px 16px; border-radius: 14px;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.09);' +
                'display: flex; flex-direction: column; gap: 10px; text-align: left;' +
            '}' +
            '#' + ID + ' .dr-shop-conn-link {' +
                'display: flex; align-items: center; gap: 10px; padding: 10px 12px;' +
                'border-radius: 10px; background: rgba(0,0,0,.25); border: 1px solid rgba(255,255,255,.07);' +
                'text-decoration: none; transition: border-color .15s ease, background .15s ease;' +
            '}' +
            '#' + ID + ' .dr-shop-conn-link:hover {' +
                'border-color: rgba(var(--dr-accent-rgb), .5); background: rgba(var(--dr-accent-rgb), .08);' +
            '}' +
            '#' + ID + ' .dr-shop-conn-icon { width: 28px; height: 28px; border-radius: 8px; flex: 0 0 auto; display: block; }' +
            '#' + ID + ' .dr-shop-conn-name { color: #fff; font-weight: 800; font-size: 13px; letter-spacing: .2px; }' +
            '#' + ID + ' .dr-shop-conn-sub {' +
                'flex: 1; min-width: 0; font-size: 12px; font-weight: 600; color: #8b97ab;' +
                'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-shop-conn-arrow { color: #8b97ab; font-size: 16px; font-weight: 800; line-height: 1; }' +
            '#' + ID + ' .dr-shop-grid {' +
                'display: grid; grid-template-columns: repeat(auto-fit, minmax(238px, 1fr));' +
                'gap: 18px; width: 100%; box-sizing: border-box; justify-items: stretch;' +
            '}' +
            '#' + ID + ' .dr-shop-card {' +
                'position: relative; display: flex; flex-direction: column; gap: 12px;' +
                'padding: 18px 18px 16px; border-radius: 16px; box-sizing: border-box;' +
                'background: linear-gradient(180deg, rgba(255,255,255,.045) 0%, rgba(255,255,255,.015) 100%), #101114;' +
                'border: 1px solid var(--tier);' +
                'box-shadow: 0 0 0 1px rgba(0,0,0,.4), 0 10px 26px rgba(0,0,0,.35);' +
                'overflow: hidden;' +
                'transition: transform .18s ease, box-shadow .18s ease;' +
            '}' +
            '#' + ID + ' .dr-shop-card::before {' +
                'content: ""; position: absolute; left: 0; right: 0; top: 0; height: 4px;' +
                'background: var(--tier); opacity: .9;' +
            '}' +
            '#' + ID + ' .dr-shop-card:hover {' +
                'transform: translateY(-3px); box-shadow: 0 0 0 1px var(--tier), 0 16px 32px rgba(0,0,0,.45);' +
            '}' +
            '#' + ID + ' .dr-shop-card-top {' +
                'display: flex; align-items: baseline; justify-content: space-between; gap: 10px;' +
            '}' +
            '#' + ID + ' .dr-shop-tier {' +
                'font-size: 18px; font-weight: 900; letter-spacing: .3px; color: var(--tier);' +
                'text-shadow: 0 0 18px rgba(0,0,0,.55);' +
            '}' +
            '#' + ID + ' .dr-shop-price {' +
                'font-size: 13px; font-weight: 800; color: #e7ecf5;' +
                'background: rgba(0,0,0,.45); border: 1px solid rgba(255,255,255,.10);' +
                'border-radius: 999px; padding: 3px 10px;' +
            '}' +
            '#' + ID + ' .dr-shop-perks {' +
                'list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px;' +
            '}' +
            '#' + ID + ' .dr-shop-perks li {' +
                'position: relative; padding-left: 20px; font-size: 12.5px; line-height: 1.45; color: #b9c4d6;' +
            '}' +
            '#' + ID + ' .dr-shop-perks li::before {' +
                'content: "\\2713"; position: absolute; left: 0; top: 0; color: var(--tier); font-weight: 900;' +
            '}' +
            '#' + ID + ' .dr-shop-get {' +
                'margin-top: auto; display: block; text-align: center; text-decoration: none;' +
                'padding: 10px 14px; font-size: 13px; font-weight: 800; letter-spacing: .2px;' +
                'color: #0b0d11; background: var(--tier); border-radius: 999px;' +
                'transition: filter .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-shop-get:hover { filter: brightness(1.1); }' +
            '#' + ID + ' .dr-shop-get:active { transform: scale(.98); }' +

            '#' + ID + ' .dr-shop-grid {' +
                'grid-template-columns: repeat(auto-fit, minmax(252px, 1fr)); gap: 18px;' +
            '}' +
            '#' + ID + ' .dr-shop-card {' +
                'padding: 18px 18px 18px; gap: 11px;' +
                'background:' +
                    'linear-gradient(180deg, rgba(255,255,255,.055) 0%, rgba(255,255,255,.015) 100%), #101114;' +
                'border: 1px solid rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-shop-card-hot {' +
                'border-color: var(--tier);' +
                'box-shadow: 0 0 0 1px var(--tier), 0 12px 30px rgba(0,0,0,.45);' +
            '}' +
            '#' + ID + ' .dr-shop-ribbon {' +
                'position: absolute; top: 10px; right: 10px; z-index: 2;' +
                'padding: 3px 9px; border-radius: 999px;' +
                'font-size: 9.5px; font-weight: 900; letter-spacing: .5px; text-transform: uppercase;' +
                'color: #0b0d11; background: linear-gradient(90deg, var(--tier), var(--tier2));' +
            '}' +
            '#' + ID + ' .dr-shop-card-top { padding-right: 6px; }' +
            '#' + ID + ' .dr-shop-tier { color: var(--tier, var(--dr-accent, #5bc0de)); text-shadow: 0 0 20px var(--glow); }' +
            '#' + ID + ' .dr-shop-preview {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 8px;' +
                'padding: 10px 12px; border-radius: 12px;' +
                'background: rgba(0,0,0,.45); border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-shop-name {' +
                'display: inline-block; font-size: 14px; font-weight: 900; letter-spacing: .2px;' +
                'background: linear-gradient(90deg, var(--tier, var(--dr-accent, #5bc0de)) 0%, var(--tier2, #fff) 100%);' +
                '-webkit-background-clip: text; background-clip: text;' +
                '-webkit-text-fill-color: transparent; color: transparent;' +
                'filter: drop-shadow(0 0 9px var(--glow, rgba(var(--dr-accent-rgb),.5)));' +
            '}' +
            '#' + ID + ' .dr-shop-card:hover .dr-shop-name {' +
                'animation: drShopPulse 1.8s ease-in-out infinite;' +
            '}' +
            '@keyframes drShopPulse {' +
                '0%, 100% { filter: drop-shadow(0 0 8px var(--glow, rgba(var(--dr-accent-rgb),.5))); }' +
                '50% { filter: drop-shadow(0 0 20px var(--glow, rgba(var(--dr-accent-rgb),.5))); }' +
            '}' +
            '#' + ID + ' [data-tier="gold"] .dr-shop-name { animation: drShopPulse 2.8s ease-in-out infinite; }' +
            '#' + ID + ' [data-tier="ruby"] .dr-shop-name { animation: drShopPulse 1.6s ease-in-out infinite; }' +
            '#' + ID + ' [data-tier="diamond"] .dr-shop-name,' +
            '#' + ID + ' [data-tier="emerald"] .dr-shop-name,' +
            '#' + ID + ' [data-tier="sapphire"] .dr-shop-name {' +
                'background-size: 220% 100%; animation: drShopFlow 4.5s linear infinite;' +
            '}' +
            '#' + ID + ' [data-tier="sapphire"] .dr-shop-name { animation-duration: 6.5s; }' +
            '#' + ID + ' [data-tier="bronze"] .dr-shop-name { filter: drop-shadow(0 0 6px rgba(255,176,102,.35)); }' +
            '#' + ID + ' [data-tier="iron"] .dr-shop-name { filter: drop-shadow(0 0 8px rgba(226,232,240,.45)); }' +
            '@keyframes drShopFlow {' +
                'from { background-position: 0% 50%; }' +
                'to { background-position: 220% 50%; }' +
            '}' +
            '@media (prefers-reduced-motion: reduce) {' +
                '#' + ID + ' [data-tier] .dr-shop-name { animation: none !important; }' +
            '}' +
            '#' + ID + ' .dr-shop-chip {' +
                'flex: 0 0 auto; padding: 2px 8px; border-radius: 999px;' +
                'font-size: 9.5px; font-weight: 900; letter-spacing: .4px; text-transform: uppercase;' +
                'color: #0b0d11; background: linear-gradient(90deg, var(--tier, var(--dr-accent, #5bc0de)), var(--tier2, #fff));' +
            '}' +
            '#' + ID + ' .dr-shop-get {' +
                'background: var(--tier, var(--dr-accent, #5bc0de)); color: #0b0d11;' +
                'border: 1px solid rgba(0,0,0,.35); font-weight: 900;' +
                'box-shadow: 0 6px 18px rgba(0,0,0,.45);' +
            '}' +
            '#' + ID + ' .dr-shop-chips {' +
                'display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;' +
            '}' +
            '#' + ID + ' .dr-shop-chip-soft {' +
                'padding: 4px 11px; border-radius: 999px; font-size: 11px; font-weight: 700;' +
                'color: #c7d2e4; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.09);' +
            '}' +
            '#' + ID + ' .dr-shop-legend {' +
                'margin-top: 22px; padding: 20px; border-radius: 18px;' +
                'background: rgba(255,255,255,.025); border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-shop-legend-title {' +
                'margin: 0 0 14px; font-size: 12.5px; font-weight: 800; letter-spacing: .8px;' +
                'text-transform: uppercase; color: #cfd7e5;' +
            '}' +
            '#' + ID + ' .dr-shop-legend-grid {' +
                'display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px;' +
            '}' +
            '#' + ID + ' .dr-shop-legend-item {' +
                'display: flex; flex-direction: column; gap: 9px; padding: 14px; border-radius: 14px;' +
                'background: #0d0f13; border: 1px solid rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-shop-legend-text { display: flex; flex-direction: column; gap: 2px; }' +
            '#' + ID + ' .dr-shop-legend-text b { font-size: 13px; color: #eef2f9; }' +
            '#' + ID + ' .dr-shop-legend-text span { font-size: 12px; color: #93a0b5; }' +
            '#' + ID + ' .dr-shop-legend-item .dr-shop-chip { align-self: flex-start; }' +

            '#' + ID + ' .dr-shop-head { margin-bottom: 2px; }' +
            '#' + ID + ' .dr-shop-title { font-size: 26px; margin-bottom: 4px; }' +
            '#' + ID + ' .dr-shop-sub { font-size: 13px; max-width: 700px; }' +
            '#' + ID + ' .dr-shop-chips { margin-top: 9px; gap: 6px; }' +
            '#' + ID + ' .dr-shop-chip-soft { padding: 3px 10px; font-size: 10.5px; }' +
            '#' + ID + ' .dr-shop-grid {' +
                'grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 13px;' +
            '}' +
            '#' + ID + ' .dr-shop-card { padding: 13px 13px 12px; gap: 8px; border-radius: 14px; }' +
            '#' + ID + ' .dr-shop-card-top { padding-right: 52px; }' +
            '#' + ID + ' .dr-shop-tier { font-size: 15.5px; letter-spacing: .2px; }' +
            '#' + ID + ' .dr-shop-price { font-size: 11px; padding: 2px 8px; }' +
            '#' + ID + ' .dr-shop-ribbon { top: 8px; right: 8px; font-size: 8.5px; padding: 2px 7px; }' +
            '#' + ID + ' .dr-shop-preview { padding: 7px 9px; gap: 6px; border-radius: 10px; }' +
            '#' + ID + ' .dr-shop-name { font-size: 12.5px; }' +
            '#' + ID + ' .dr-shop-chip { font-size: 8.5px; padding: 1px 6px; }' +
            '#' + ID + ' .dr-shop-perks { gap: 4px; }' +
            '#' + ID + ' .dr-shop-perks li { padding-left: 17px; font-size: 11.5px; line-height: 1.4; }' +
            '#' + ID + ' .dr-shop-perks li::before { font-size: 11px; }' +
            '#' + ID + ' .dr-shop-get { padding: 8px 12px; font-size: 12px; border-radius: 10px; }' +
            '#' + ID + ' .dr-shop-legend {' +
                'width: 100%; box-sizing: border-box; margin-top: 16px; padding: 15px 17px;' +
            '}' +
            '#' + ID + ' .dr-shop-legend-title { font-size: 11px; margin-bottom: 10px; }' +
            '#' + ID + ' .dr-shop-legend-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }' +
            '#' + ID + ' .dr-shop-legend-item { padding: 11px; gap: 7px; border-radius: 12px; }' +
            '#' + ID + ' .dr-shop-legend-text b { font-size: 12px; }' +
            '#' + ID + ' .dr-shop-legend-text span { font-size: 11px; }' +
            '@media (max-width: 1000px) {' +
                '#' + ID + ' .dr-shop-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-shop-legend-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }' +
            '}' +
            '@media (max-width: 760px) {' +
                '#' + ID + ' .dr-shop-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }' +
                '#' + ID + ' .dr-shop-legend-grid { grid-template-columns: minmax(0, 1fr); }' +
            '}' +
            '@media (max-width: 520px) {' +
                '#' + ID + ' .dr-shop-grid { grid-template-columns: minmax(0, 1fr); }' +
            '}' +
            '#' + ID + ' .dr-donwarn {' +
                'position: fixed; inset: 0; z-index: 2147483550; padding: 22px; box-sizing: border-box;' +
                'display: flex; align-items: center; justify-content: center; pointer-events: auto;' +
            '}' +
            '#' + ID + ' .dr-donwarn[hidden] { display: none; }' +
            '#' + ID + ' .dr-donwarn-backdrop {' +
                'position: absolute; inset: 0; background: rgba(0,0,0,.68); pointer-events: auto;' +
            '}' +
            '#' + ID + ' .dr-donwarn-card {' +
                'position: relative; pointer-events: auto; width: 100%; max-width: 430px;' +
                'box-sizing: border-box; padding: 18px 20px 16px; border-radius: 14px;' +
                'background: #101114; border: 1px solid rgba(255,255,255,.10);' +
                'box-shadow: 0 30px 70px rgba(0,0,0,.72); text-align: left;' +
            '}' +
            '#' + ID + ' .dr-donwarn-title {' +
                'margin: 0 0 8px; font-size: 16px; font-weight: 800; color: #fff; letter-spacing: .2px;' +
            '}' +
            '#' + ID + ' .dr-donwarn-text {' +
                'margin: 0 0 12px; font-size: 12.5px; line-height: 1.55; color: #9aa5b8;' +
            '}' +
            '#' + ID + ' .dr-donwarn-never {' +
                'display: flex; align-items: center; gap: 9px; margin: 0 0 16px;' +
                'font-size: 12.5px; font-weight: 600; color: #cfd7e5; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-donwarn-never input {' +
                'width: 15px; height: 15px; margin: 0; accent-color: var(--dr-accent, #5bc0de); cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-donwarn-actions { display: flex; justify-content: flex-end; gap: 10px; }' +
            '#' + ID + ' .dr-donwarn-ok {' +
                'padding: 10px 26px; font: inherit; font-size: 13px; font-weight: 800; letter-spacing: .2px;' +
                'border: 1px solid transparent; border-radius: 999px; cursor: pointer;' +
                'background: var(--dr-accent, #5bc0de); color: #06222b;' +
                'transition: filter .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-donwarn-ok:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-donwarn-ok:active { transform: scale(.97); }' +
            '#' + ID + ' .dr-accept {' +
                'position: fixed; inset: 0; z-index: 2147483400;' +
                'display: flex; align-items: center; justify-content: center; padding: 24px;' +
                'pointer-events: auto;' +
            '}' +
            '#' + ID + ' .dr-accept[hidden] { display: none; }' +
            '#' + ID + ' .dr-accept-backdrop {' +
                'position: absolute; inset: 0; background: rgba(0,0,0,.72);' +
            '}' +
            '#' + ID + ' .dr-accept-card {' +
                'position: relative; width: 100%; max-width: 420px; box-sizing: border-box;' +
                'padding: 22px 22px 18px; border-radius: 16px;' +
                'background: #101114; border: 1px solid rgba(255,255,255,.10);' +
                'box-shadow: 0 30px 70px rgba(0,0,0,.72);' +
            '}' +
            '#' + ID + ' .dr-accept-title { margin: 0 0 8px; font-size: 18px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-accept-q { margin: 0 0 18px; font-size: 13.5px; line-height: 1.55; color: #9aa5b8; }' +
            '#' + ID + ' .dr-accept-actions { display: flex; gap: 10px; justify-content: flex-end; }' +
            '#' + ID + ' .dr-accept-actions button {' +
                'padding: 10px 24px; font-size: 13px; font-weight: 800; letter-spacing: .2px;' +
                'border-radius: 999px; cursor: pointer; border: 1px solid transparent;' +
                'transition: filter .15s ease, background .15s ease, transform .1s ease;' +
            '}' +
            '#' + ID + ' .dr-accept-actions button:active { transform: scale(.97); }' +
            '#' + ID + ' .dr-accept-ok { background: var(--dr-accent, #5bc0de); color: #06222b; }' +
            '#' + ID + ' .dr-accept-ok:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-accept-cancel {' +
                'background: rgba(255,255,255,.06); color: #cfd7e5; border-color: rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-accept-cancel:hover { background: rgba(255,255,255,.12); color: #fff; }' +
            '/* the raw site dialog hides while our copy is on screen */' +
            'html.dr-accept-open [class*="modalContent"] { visibility: hidden !important; }' +

            '#' + ID + ' .dr-toast {' +
                'position: fixed; top: 18px; left: 50%; transform: translateX(-50%);' +
                'z-index: 2147483400; display: flex; align-items: center; gap: 10px;' +
                'max-width: min(680px, 92vw); box-sizing: border-box; padding: 12px 18px;' +
                'font-size: 13.5px; font-weight: 600; line-height: 1.4; color: #e7ecf5;' +
                'background: #101114; border: 1px solid rgba(255,255,255,.10); border-radius: 12px;' +
                'box-shadow: 0 16px 40px rgba(0,0,0,.6); pointer-events: auto;' +
            '}' +
            '#' + ID + ' .dr-toast[hidden] { display: none; }' +
            '#' + ID + ' .dr-toast-dot {' +
                'flex: 0 0 auto; width: 8px; height: 8px; border-radius: 50%; background: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-toast-text { min-width: 0; }' +
            '#' + ID + ' .dr-toast-success {' +
                'border-color: rgba(var(--dr-accent-rgb),.55);' +
                'box-shadow: 0 0 0 1px rgba(var(--dr-accent-rgb),.18), 0 16px 40px rgba(0,0,0,.6);' +
            '}' +
            '#' + ID + ' .dr-toast-success .dr-toast-dot {' +
                'background: var(--dr-accent, #5bc0de); box-shadow: 0 0 10px rgba(var(--dr-accent-rgb),.8);' +
            '}' +
            '#' + ID + ' .dr-toast-error { border-color: rgba(255,90,90,.55); }' +
            '#' + ID + ' .dr-toast-error .dr-toast-dot { background: #ff5a5a; box-shadow: 0 0 10px rgba(255,90,90,.8); }' +
            '#' + ID + ' .dr-toast-info { border-color: rgba(var(--dr-accent-rgb),.45); }' +
            '#' + ID + ' .dr-toast-info .dr-toast-dot { background: #78aaff; }' +
            '/* the raw site banner hides while our toast is on screen */' +
            'html.dr-banner-open #__next [class*="banner-"],' +
            'html.dr-banner-open #__next [class*="toast-"] { visibility: hidden !important; }' +

            '#' + ID + ' .dr-money-head { width: 100%; box-sizing: border-box; }' +
            '#' + ID + ' .dr-money-title { margin: 0 0 4px; font-size: 28px; font-weight: 800; color: #fff; letter-spacing: .2px; }' +
            '#' + ID + ' .dr-money-sub { margin: 0; font-size: 13.5px; color: #9aa5b8; }' +
            '#' + ID + ' .dr-money-tabs {' +
                'display: flex; flex-wrap: wrap; gap: 8px; width: 100%; box-sizing: border-box; margin: 4px 0 2px;' +
            '}' +
            '#' + ID + ' .dr-money-tab {' +
                'padding: 8px 16px; font-size: 12.5px; font-weight: 700; color: #cfd7e5;' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.09);' +
                'border-radius: 999px; cursor: pointer;' +
                'transition: background .15s ease, border-color .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-money-tab:hover { background: rgba(255,255,255,.11); color: #fff; }' +
            '#' + ID + ' .dr-money-tab-on {' +
                'background: rgba(var(--dr-accent-rgb),.18); border-color: rgba(var(--dr-accent-rgb),.55); color: #fff;' +
            '}' +
            '#' + ID + ' .dr-money-filters {' +
                'display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box;' +
                'margin: 6px 0 2px; min-height: 34px;' +
            '}' +
            '#' + ID + ' .dr-money-flabel { font-size: 11.5px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: #8b97ab; }' +
            '#' + ID + ' .dr-money-select {' +
                'padding: 8px 12px; font-size: 12.5px; font-weight: 700; color: #e7ecf5;' +
                'background: #0d0f13; border: 1px solid rgba(255,255,255,.10); border-radius: 10px;' +
                'cursor: pointer; outline: none;' +
            '}' +
            '#' + ID + ' .dr-money-select:focus { border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.14); }' +
            '#' + ID + ' .dr-money-card {' +
                'width: 100%; box-sizing: border-box; background: #101114;' +
                'border: 1px solid rgba(255,255,255,.07); border-radius: 16px; overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-money-scroll { width: 100%; overflow-x: auto; }' +
            '#' + ID + ' .dr-money-table { width: 100%; border-collapse: collapse; }' +
            '#' + ID + ' .dr-money-th {' +
                'padding: 13px 16px; text-align: left; font-size: 10.5px; font-weight: 800;' +
                'letter-spacing: .8px; text-transform: uppercase; color: #8b97ab;' +
                'border-bottom: 1px solid rgba(255,255,255,.07); white-space: nowrap;' +
            '}' +
            '#' + ID + ' .dr-money-tr:nth-child(odd) { background: rgba(255,255,255,.018); }' +
            '#' + ID + ' .dr-money-tr:hover { background: rgba(255,255,255,.045); }' +
            '#' + ID + ' .dr-money-td {' +
                'padding: 11px 16px; font-size: 13px; color: #cfd7e5;' +
                'border-bottom: 1px solid rgba(255,255,255,.045); vertical-align: middle;' +
            '}' +
            '#' + ID + ' .dr-money-td a { color: var(--dr-accent, #5bc0de); text-decoration: none; font-weight: 600; }' +
            '#' + ID + ' .dr-money-td a:hover { text-decoration: underline; }' +
            '#' + ID + ' .dr-money-date { color: #93a0b5; white-space: nowrap; font-variant-numeric: tabular-nums; }' +
            '#' + ID + ' .dr-money-member { display: inline-flex; align-items: center; gap: 9px; min-width: 0; }' +
            '#' + ID + ' .dr-money-av {' +
                'width: 26px; height: 26px; border-radius: 50%; object-fit: cover; background: #0a0b0d;' +
                'border: 1px solid rgba(255,255,255,.12); flex: 0 0 auto;' +
            '}' +
            '#' + ID + ' .dr-money-num { text-align: right; font-weight: 800; color: #eef2f9; white-space: nowrap; }' +
            '#' + ID + ' .dr-money-amount { display: inline-flex; align-items: center; gap: 6px; justify-content: flex-end; }' +
            '#' + ID + ' .dr-money-foot {' +
                'display: flex; align-items: center; justify-content: space-between; gap: 16px;' +
                'padding: 12px 16px;' +
            '}' +
            '#' + ID + ' .dr-money-total { font-size: 13px; font-weight: 900; letter-spacing: .4px; color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-money-more {' +
                'margin-left: auto; padding: 8px 18px; font-size: 12.5px; font-weight: 800;' +
                'color: #06222b; background: var(--dr-accent, #5bc0de); border: 0; border-radius: 999px; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-money-more:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-money-more[hidden], #' + ID + ' .dr-money-total[hidden] { display: none; }' +
            '#' + ID + ' .dr-money-empty { margin: 0; padding: 22px 16px; text-align: center; font-size: 13px; color: #8b97ab; }' +
            '#' + ID + ' .dr-money-empty[hidden] { display: none; }' +

            '#' + ID + ' .dr-rep { max-width: 780px; }' +
            '#' + ID + ' .dr-rep-title { margin: 0 0 14px; font-size: 26px; font-weight: 800; color: #fff; width: 100%; }' +
            '#' + ID + ' .dr-rep-card {' +
                'width: 100%; box-sizing: border-box; padding: 20px; border-radius: 16px;' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-rep-target { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }' +
            '#' + ID + ' .dr-rep-ava { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; background: rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-rep-ava[hidden] { display: none; }' +
            '#' + ID + ' .dr-rep-name { margin: 0; font-size: 15px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-rep-kind { margin: 2px 0 0; font-size: 11.5px; color: #8b97ab; }' +
            '#' + ID + ' .dr-rep-label {' +
                'display: block; margin: 14px 0 6px; font-size: 11px; font-weight: 800; letter-spacing: .6px;' +
                'text-transform: uppercase; color: #8b97ab;' +
            '}' +
            '#' + ID + ' .dr-rep-select, #' + ID + ' .dr-rep-textarea {' +
                'width: 100%; box-sizing: border-box; padding: 11px 13px; border-radius: 12px; font-family: inherit;' +
                'font-size: 13px; color: #e7ecf5; background: #0a0b0d; border: 1px solid #23252b; outline: none;' +
            '}' +
            '#' + ID + ' .dr-rep-select:focus, #' + ID + ' .dr-rep-textarea:focus {' +
                'border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb), .15);' +
            '}' +
            '#' + ID + ' .dr-rep-textarea { min-height: 110px; resize: vertical; line-height: 1.55; }' +
            '#' + ID + ' .dr-rep-count { margin: 6px 0 0; font-size: 10.5px; color: #6f7b8f; text-align: right; }' +
            '#' + ID + ' .dr-rep-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px; }' +
            '#' + ID + ' .dr-rep-cancel, #' + ID + ' .dr-rep-submit {' +
                'padding: 10px 22px; border-radius: 999px; font-size: 12.5px; font-weight: 800; font-family: inherit; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-rep-cancel {' +
                'background: transparent; border: 1px solid rgba(255,255,255,.14); color: #cfd7e5;' +
            '}' +
            '#' + ID + ' .dr-rep-submit {' +
                'border: 1px solid transparent; color: #08131a; background: var(--dr-accent);' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-rep-success {' +
                'display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; padding: 26px 18px;' +
            '}' +
            '#' + ID + ' .dr-rep-success[hidden] { display: none; }' +
            '#' + ID + ' .dr-rep-ok-icon {' +
                'width: 52px; height: 52px; border-radius: 50%; display: inline-flex; align-items: center;' +
                'justify-content: center; font-size: 26px; font-weight: 900; color: #06231a; background: #3ecf8e;' +
                'box-shadow: 0 0 24px rgba(62,207,142,.45);' +
            '}' +
            '#' + ID + ' .dr-rep-ok-title { margin: 4px 0 0; font-size: 22px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-rep-ok-text { margin: 0; max-width: 420px; font-size: 13px; line-height: 1.65; color: #9aa5b8; }' +
            '#' + ID + ' .dr-rep-submit:disabled {' +
                'background: rgba(255,255,255,.06); background-image: none; animation: none;' +
                'color: #6f7b8f; cursor: default;' +
            '}' +

            '#' + ID + ' .dr-ev { max-width: 1080px; }' +
            '#' + ID + ' .dr-ev-title { margin: 0 0 16px; font-size: 30px; font-weight: 800; color: #fff; width: 100%; }' +
            '#' + ID + ' .dr-ev-list { display: flex; flex-direction: column; gap: 16px; width: 100%; }' +
            '#' + ID + ' .dr-ev-card {' +
                'width: 100%; box-sizing: border-box; padding: 18px; border-radius: 16px;' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-ev-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }' +
            '#' + ID + ' .dr-ev-name { margin: 0; font-size: 16px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-ev-status {' +
                'flex: 0 0 auto; padding: 4px 12px; border-radius: 999px; font-size: 10.5px; font-weight: 800;' +
                'letter-spacing: .4px; color: #08131a; background: #3ecf8e;' +
            '}' +
            '#' + ID + ' .dr-ev-status-off { background: rgba(255,255,255,.10); color: #9aa5b8; }' +
            '#' + ID + ' .dr-ev-banner {' +
                'display: block; width: 100%; aspect-ratio: 10 / 3; max-height: 240px; object-fit: cover;' +
                'border-radius: 12px; border: 1px solid rgba(255,255,255,.06); background: rgba(255,255,255,.03);' +
            '}' +
            '#' + ID + ' .dr-ev-desc { margin: 12px 0 0; font-size: 12.5px; line-height: 1.7; color: #9aa5b8; }' +
            '#' + ID + ' .dr-ev-play {' +
                'display: inline-flex; align-items: center; justify-content: center; margin-top: 12px;' +
                'padding: 10px 20px; border-radius: 999px; font-size: 12.5px; font-weight: 800; text-decoration: none;' +
                'color: #08131a; background: var(--dr-accent); background-image: var(--dr-accent-grad);' +
                'background-size: 300% 300%; animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-ev-winners { margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-ev-winners-title { margin: 0 0 10px; font-size: 12px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: #8b97ab; }' +
            '#' + ID + ' .dr-ev-winner-row { display: flex; flex-wrap: wrap; gap: 14px; }' +
            '#' + ID + ' .dr-ev-winner { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 72px; }' +
            '#' + ID + ' .dr-ev-winner-img {' +
                'width: 48px; height: 48px; border-radius: 50%; overflow: hidden; background: rgba(255,255,255,.06);' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .35);' +
            '}' +
            '#' + ID + ' .dr-ev-winner-img img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
            '#' + ID + ' .dr-ev-place { font-size: 10.5px; font-weight: 900; color: var(--dr-accent); }' +
            '#' + ID + ' .dr-ev-winner-name {' +
                'font-size: 11px; color: #cfd7e5; max-width: 72px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +

            '#' + ID + ' .dr-pay { max-width: 980px; }' +
            '#' + ID + ' .dr-pay-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }' +
            '#' + ID + ' .dr-pay-title { margin: 0; font-size: 26px; font-weight: 800; color: #fff; }' +

            '#' + ID + ' .dr-pay-steps { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }' +
            '#' + ID + ' .dr-pay-step {' +
                'width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center;' +
                'justify-content: center; font-size: 12px; font-weight: 800; color: #7d8899;' +
                'background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-pay-step-on {' +
                'color: #08131a; background: var(--dr-accent); border-color: transparent;' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-pay-step-line { flex: 1 1 auto; max-width: 40px; height: 1px; background: rgba(255,255,255,.12); }' +
            '#' + ID + ' .dr-pay-grid { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 16px; align-items: start; }' +
            '#' + ID + ' .dr-pay-left, #' + ID + ' .dr-pay-right {' +
                'display: flex; flex-direction: column; gap: 12px; padding: 18px; border-radius: 16px;' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.07); box-sizing: border-box; min-height: 320px;' +
            '}' +
            '#' + ID + ' .dr-pay-item { display: flex; gap: 12px; align-items: flex-start; }' +
            '#' + ID + ' .dr-pay-item-icon {' +
                'flex: 0 0 auto; width: 34px; height: 34px; border-radius: 10px; display: inline-flex;' +
                'align-items: center; justify-content: center; font-size: 12px; font-weight: 900;' +
                'color: #08131a; background: var(--dr-accent);' +
            '}' +
            '#' + ID + ' .dr-pay-item-text { min-width: 0; display: flex; flex-direction: column; gap: 2px; }' +
            '#' + ID + ' .dr-pay-item-name { font-size: 14px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-pay-item-price { font-size: 13px; font-weight: 700; color: var(--dr-accent); }' +
            '#' + ID + ' .dr-pay-item-note { font-size: 11.5px; color: #8b97ab; }' +
            '#' + ID + ' .dr-pay-item-note strong { color: #dfe7f5; }' +
            '#' + ID + ' .dr-pay-upsell-title { margin: 0 0 8px; font-size: 11.5px; color: #8b97ab; }' +
            '#' + ID + ' .dr-pay-upsell-row {' +
                'display: flex; align-items: flex-start; gap: 9px; padding: 8px 10px; border-radius: 10px;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06);' +
                'font-size: 12px; color: #c7d2e4; cursor: pointer; margin-bottom: 6px;' +
            '}' +
            '#' + ID + ' .dr-pay-upsell-row input { margin-top: 2px; accent-color: var(--dr-accent); }' +
            '#' + ID + ' .dr-pay-totals { display: flex; flex-direction: column; gap: 6px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,.06); }' +
            '#' + ID + ' .dr-pay-total-row { display: flex; justify-content: space-between; gap: 10px; font-size: 12.5px; color: #b6c1d3; }' +
            '#' + ID + ' .dr-pay-total-due { font-size: 13.5px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-pay-types-title { margin: 0 0 4px; font-size: 11.5px; color: #8b97ab; }' +
            '#' + ID + ' .dr-pay-types { display: flex; flex-direction: column; gap: 8px; }' +
            '#' + ID + ' .dr-pay-type {' +
                'display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08);' +
                'color: #cfd7e5; font-size: 12px; font-weight: 700; font-family: inherit; cursor: pointer; text-align: left;' +
            '}' +
            '#' + ID + ' .dr-pay-type-on { border-color: var(--dr-accent); box-shadow: 0 0 0 1px rgba(var(--dr-accent-rgb), .3) inset; color: #fff; }' +
            '#' + ID + ' .dr-pay-type-tag {' +
                'padding: 2px 7px; border-radius: 6px; font-size: 8.5px; font-weight: 900; letter-spacing: .6px;' +
                'background: rgba(255,255,255,.10); color: #fff;' +
            '}' +
            '#' + ID + ' .dr-pay-continue, #' + ID + ' .dr-pay-sent {' +
                'padding: 11px 18px; border-radius: 999px; border: 0; font-size: 12.5px; font-weight: 800;' +
                'font-family: inherit; color: #08131a; background: var(--dr-accent); cursor: pointer;' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-pay-back {' +
                'padding: 11px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,.14);' +
                'background: transparent; color: #cfd7e5; font-size: 12.5px; font-weight: 800; cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-pay-tabs { display: flex; gap: 6px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-pay-tab {' +
                'padding: 7px 12px; border-radius: 999px; background: rgba(255,255,255,.04);' +
                'border: 1px solid rgba(255,255,255,.08); color: #a8b3c6; font-size: 11.5px; font-weight: 700;' +
                'cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-pay-tab-on { background: var(--dr-accent); border-color: transparent; color: #08131a; }' +
            '#' + ID + ' .dr-pay-qr { display: flex; justify-content: center; padding: 8px; background: #fff; border-radius: 12px; }' +
            '#' + ID + ' .dr-pay-qr svg { width: 160px; height: 160px; display: block; }' +
            '#' + ID + ' .dr-pay-field { display: flex; flex-direction: column; gap: 5px; }' +
            '#' + ID + ' .dr-pay-field-label { font-size: 11px; color: #8b97ab; }' +
            '#' + ID + ' .dr-pay-field-card {' +
                'display: flex; align-items: center; gap: 8px; padding: 9px 11px; border-radius: 10px;' +
                'background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08);' +
            '}' +
            '#' + ID + ' .dr-pay-field-value {' +
                'flex: 1 1 auto; min-width: 0; font-size: 11.5px; color: #e7ecf5; overflow: hidden;' +
                'text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, monospace;' +
            '}' +
            '#' + ID + ' .dr-pay-copy {' +
                'padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(var(--dr-accent-rgb), .4);' +
                'background: rgba(var(--dr-accent-rgb), .12); color: var(--dr-accent); font-size: 10.5px;' +
                'font-weight: 800; cursor: pointer; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-pay-network { font-size: 11px; color: #8b97ab; }' +
            '#' + ID + ' .dr-pay-help { margin: 0; font-size: 11px; line-height: 1.55; color: #7d8899; }' +
            '#' + ID + ' .dr-pay-wait { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #c7d2e4; }' +
            '#' + ID + ' .dr-pay-dot {' +
                'width: 8px; height: 8px; border-radius: 50%; background: var(--dr-accent);' +
                'box-shadow: 0 0 8px var(--dr-accent-glow);' +
            '}' +
            '#' + ID + ' .dr-pay-expires { margin: 0; font-size: 11px; color: #8b97ab; }' +
            '#' + ID + ' .dr-pay-countdown {' +
                'font-weight: 800; color: var(--dr-accent); font-variant-numeric: tabular-nums;' +
                'font-family: ui-monospace, monospace;' +
            '}' +
            '#' + ID + ' .dr-pay-countdown-soon { color: #ff6b6b; }' +
            '#' + ID + ' .dr-pay-success { display: flex; flex-direction: column; gap: 12px; }' +
            '#' + ID + ' .dr-pay-success-title {' +
                'display: flex; align-items: center; gap: 9px; margin: 0; font-size: 19px; font-weight: 800; color: #3ecf8e;' +
            '}' +
            '#' + ID + ' .dr-pay-success-tick {' +
                'width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center;' +
                'justify-content: center; font-size: 14px; color: #06231a; background: #3ecf8e;' +
                'box-shadow: 0 0 14px rgba(62,207,142,.45);' +
            '}' +
            '#' + ID + ' .dr-pay-success-text { margin: 0; font-size: 12.5px; line-height: 1.65; color: #b6c1d3; }' +
            '#' + ID + ' .dr-pay-success-warn {' +
                'padding: 12px 14px; border-radius: 12px; font-size: 12px; line-height: 1.6; color: #e7cf9a;' +
                'background: rgba(255,210,74,.08); border: 1px solid rgba(255,210,74,.35);' +
            '}' +
            '#' + ID + ' .dr-pay-success-warn strong { color: #ffe9a3; }' +
            '#' + ID + ' .dr-pay-success-actions { display: flex; gap: 10px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-pay-success-btn {' +
                'padding: 10px 18px; border-radius: 999px; font-size: 12.5px; font-weight: 800; text-decoration: none;' +
                'color: #08131a; background: var(--dr-accent); background-image: var(--dr-accent-grad);' +
                'background-size: 300% 300%; animation: dr-accent-flow 6s linear infinite; border: 1px solid transparent;' +
            '}' +
            '#' + ID + ' .dr-pay-success-btn + .dr-pay-success-btn {' +
                'background: rgba(255,255,255,.06); background-image: none; animation: none; color: #cfd7e5;' +
                'border-color: rgba(255,255,255,.12);' +
            '}' +
            '#' + ID + ' .dr-pay-actions { display: flex; gap: 8px; flex-wrap: wrap; }' +
            '#' + ID + ' .dr-pay-disclaimer { margin: 0; font-size: 10.5px; color: #6f7b8f; }' +
            '#' + ID + ' .dr-pay-status { margin: 10px 0 0; font-size: 12px; font-weight: 700; color: var(--dr-accent); }' +
            '@media (max-width: 900px) {' +
                '#' + ID + ' .dr-pay-grid { grid-template-columns: 1fr; }' +
            '}' +

            '#' + ID + ' .dr-don { max-width: 1320px; }' +
            '#' + ID + ' .dr-don-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; align-items: start; }' +
            '#' + ID + ' .dr-don-main { display: flex; flex-direction: column; gap: 16px; min-width: 0; }' +
            '#' + ID + ' .dr-don-notice {' +
                'padding: 16px 18px; border-radius: 16px; background: #101114;' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .28);' +
                'box-shadow: 0 0 0 1px rgba(0,0,0,.4) inset;' +
            '}' +
            '#' + ID + ' .dr-don-notice-title {' +
                'margin: 0 0 8px; font-size: 14px; font-weight: 800; color: #fff;' +
            '}' +
            '#' + ID + ' .dr-don-notice-text { margin: 0; font-size: 12.5px; line-height: 1.65; color: #9aa5b8; }' +
            '#' + ID + ' .dr-don-hero {' +
                'padding: 22px 24px; border-radius: 18px; background: radial-gradient(120% 120% at 0% 0%,' +
                    ' rgba(var(--dr-accent-rgb), .20), transparent 60%), #0c0d11;' +
                'border: 1px solid rgba(var(--dr-accent-rgb), .26);' +
            '}' +
            '#' + ID + ' .dr-don-title { margin: 0 0 6px; font-size: 30px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-don-sub { margin: 0; font-size: 13px; line-height: 1.6; color: #a8b3c6; }' +
            '#' + ID + ' .dr-don-plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; min-height: 330px; align-items: start; }' +
            '#' + ID + ' .dr-don-plan {' +
                'position: relative; display: flex; flex-direction: column; gap: 8px; padding: 16px;' +
                'border-radius: 16px; background: #08090b; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-don-plan-tag {' +
                'position: absolute; top: 12px; right: 12px; padding: 3px 10px; border-radius: 999px;' +
                'font-size: 9.5px; font-weight: 900; letter-spacing: .7px; text-transform: uppercase;' +
                'color: #08131a; background: var(--dr-accent); background-image: var(--dr-accent-grad);' +
                'background-size: 300% 300%; animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-don-plan-preview {' +
                'height: 92px; border-radius: 12px; background: rgba(255,255,255,.03);' +
                'display: flex; align-items: center; justify-content: center; overflow: hidden;' +
            '}' +
            '#' + ID + ' .dr-don-plan-preview img { width: 100%; height: 92px; object-fit: contain; display: block; }' +
            '#' + ID + ' .dr-don-plan-name { margin: 2px 0 0; font-size: 13px; font-weight: 800; color: #fff; min-height: 34px; }' +
            '#' + ID + ' .dr-don-plan-bonus {' +
                'display: flex; align-items: center; gap: 6px; margin: 0; font-size: 12px; font-weight: 700;' +
                'color: var(--dr-accent);' +
            '}' +
            '#' + ID + ' .dr-don-plan-btn {' +
                'margin-top: 4px; min-height: 40px; display: inline-flex; align-items: center; justify-content: center;' +
                'padding: 10px 16px; border-radius: 999px; font-size: 12.5px; font-weight: 800;' +
                'color: #08131a; text-decoration: none; background: var(--dr-accent);' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite; border: 0; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-don-plan-foot { margin: 6px 0 0; font-size: 10.5px; line-height: 1.5; color: #7d8899; }' +
            '#' + ID + ' .dr-don-how {' +
                'padding: 18px; border-radius: 16px; background: #08090b; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-don-how-title { margin: 0 0 12px; font-size: 15px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-don-steps { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 9px; min-height: 96px; }' +
            '#' + ID + ' .dr-don-step { font-size: 12.5px; line-height: 1.6; color: #b6c1d3; }' +
            '#' + ID + ' .dr-don-step strong { color: #fff; }' +
            '#' + ID + ' .dr-don-showcase {' +
                'display: block; width: 100%; aspect-ratio: 16 / 7; max-height: 240px; object-fit: cover; margin-top: 14px;' +
                'background: rgba(255,255,255,.03);' +
                'border-radius: 12px; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-don-showcase[hidden] { display: none; }' +
            '#' + ID + ' .dr-don-chat {' +
                'display: flex; flex-direction: column; border-radius: 16px; overflow: hidden;' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.07); position: sticky; top: 96px;' +
            '}' +
            '#' + ID + ' .dr-don-chat-head {' +
                'padding: 13px 16px; font-size: 13px; font-weight: 800; color: #fff;' +
                'border-bottom: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-don-chat-list {' +
                'display: flex; flex-direction: column; gap: 2px; padding: 8px;' +
                'max-height: 560px; overflow-y: auto; scrollbar-width: thin;' +
                'scrollbar-color: rgba(var(--dr-accent-rgb), .35) transparent;' +
            '}' +
            '#' + ID + ' .dr-don-chat-row {' +
                'display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 10px;' +
                'background: transparent; border: 0; cursor: pointer; text-align: left; width: 100%; font-family: inherit;' +
            '}' +
            '#' + ID + ' .dr-don-chat-row:hover { background: rgba(255,255,255,.05); }' +
            '#' + ID + ' .dr-don-plan-preview img, #' + ID + ' .dr-avatar-sm,' +
            '#' + ID + ' .dr-avatar-lg, #' + ID + ' .dr-ct-slot-thumb img, #' + ID + ' .dr-inv-thumb img {' +
                'content-visibility: auto;' +
            '}' +
            '#' + ID + ' .dr-don-chat-ava {' +
                'flex: 0 0 auto; width: 30px; height: 30px; border-radius: 50%; overflow: hidden;' +
                'background: rgba(255,255,255,.06);' +
            '}' +
            '#' + ID + ' .dr-don-chat-ava img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
            '#' + ID + ' .dr-don-chat-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }' +
            '#' + ID + ' .dr-don-chat-name { font-size: 12px; font-weight: 800; color: #e7ecf5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '#' + ID + ' .dr-don-chat-msg { font-size: 11px; color: #8b97ab; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
            '@media (max-width: 1080px) {' +
                '#' + ID + ' .dr-don-grid { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-don-plans { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-don-chat { position: static; }' +
            '}' +

            '#' + ID + ' .dr-premium { max-width: 1080px; }' +
            '#' + ID + ' .dr-prem-hero {' +
                'position: relative; padding: 26px 26px 24px; border-radius: 18px; overflow: hidden;' +
                'background: radial-gradient(120% 120% at 0% 0%, rgba(var(--dr-accent-rgb), .22), transparent 60%),' +
                    '#0c0d11; border: 1px solid rgba(var(--dr-accent-rgb), .28);' +
            '}' +
            '#' + ID + ' .dr-prem-badge {' +
                'display: inline-block; margin-bottom: 10px; padding: 4px 12px; border-radius: 999px;' +
                'font-size: 10.5px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;' +
                'color: #08131a; background: var(--dr-accent); background-image: var(--dr-accent-grad);' +
                'background-size: 300% 300%; animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-prem-title { margin: 0 0 6px; font-size: 32px; font-weight: 800; color: #fff; letter-spacing: .3px; }' +
            '#' + ID + ' .dr-prem-sub { margin: 0; font-size: 13.5px; color: #a8b3c6; }' +
            '#' + ID + ' .dr-prem-req { margin: 8px 0 0; font-size: 12px; color: #8b97ab; }' +
            '#' + ID + ' .dr-prem-status { margin: 8px 0 0; font-size: 12px; font-weight: 700; color: var(--dr-accent); min-height: 0; }' +
            '#' + ID + ' .dr-prem-plans {' +
                'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin: 16px 0;' +
            '}' +
            '#' + ID + ' .dr-prem-plan {' +
                'display: flex; flex-direction: column; gap: 10px; padding: 18px; border-radius: 16px;' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-prem-plan-current {' +
                'border-color: rgba(var(--dr-accent-rgb), .55);' +
                'box-shadow: 0 0 0 1px rgba(var(--dr-accent-rgb), .25) inset;' +
            '}' +
            '#' + ID + ' .dr-prem-plan-top { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }' +
            '#' + ID + ' .dr-prem-plan-name { font-size: 14px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-prem-plan-price { font-size: 13px; font-weight: 800; color: var(--dr-accent); }' +
            '#' + ID + ' .dr-prem-plan-daily {' +
                'display: flex; align-items: center; gap: 6px; margin: 0; font-size: 12.5px; color: #c7d2e4;' +
            '}' +
            '#' + ID + ' .dr-prem-plan-req { font-size: 11px; color: #8b97ab; }' +
            '#' + ID + ' .dr-prem-plan-btn {' +
                'margin-top: auto; padding: 10px 16px; font-size: 12.5px; font-weight: 800; font-family: inherit;' +
                'color: #08131a; background: var(--dr-accent); border: 1px solid transparent; border-radius: 999px;' +
                'cursor: pointer; background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-prem-plan-btn-locked {' +
                'background-image: none; background: rgba(255,255,255,.06); color: #7d8899;' +
                'border-color: rgba(255,255,255,.10); cursor: default; animation: none;' +
            '}' +
            '#' + ID + ' .dr-prem-perks-card {' +
                'padding: 18px; border-radius: 16px; background: #08090b; border: 1px solid rgba(255,255,255,.07);' +
            '}' +
            '#' + ID + ' .dr-prem-perks-title { margin: 0 0 12px; font-size: 15px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-prem-perks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 18px; }' +
            '#' + ID + ' .dr-prem-perk { display: flex; align-items: flex-start; gap: 9px; font-size: 12.5px; color: #c7d2e4; }' +
            '#' + ID + ' .dr-prem-perk-dot {' +
                'flex: 0 0 auto; width: 7px; height: 7px; margin-top: 5px; border-radius: 50%;' +
                'background: var(--dr-accent); box-shadow: 0 0 8px var(--dr-accent-glow);' +
            '}' +
            '#' + ID + ' .dr-prem-note { margin: 14px 0 0; font-size: 12.5px; color: #9aa5b8; }' +
            '#' + ID + ' .dr-prem-legal { margin: 6px 0 0; font-size: 11.5px; line-height: 1.6; color: #6f7b8f; }' +
            '#' + ID + ' .dr-prem-legal a { color: var(--dr-accent); text-decoration: none; }' +
            '#' + ID + ' .dr-prem-legal a:hover { text-decoration: underline; }' +
            '@media (max-width: 900px) {' +
                '#' + ID + ' .dr-prem-plans { grid-template-columns: 1fr; }' +
                '#' + ID + ' .dr-prem-perks { grid-template-columns: 1fr; }' +
            '}' +

            '#' + ID + ' .dr-tos { max-width: 900px; }' +
            '#' + ID + ' .dr-tos-title {' +
                'margin: 0 0 8px; font-size: 30px; font-weight: 800; letter-spacing: .3px; color: #fff;' +
            '}' +
            '#' + ID + ' .dr-tos-intro {' +
                'margin: 0 0 20px; font-size: 13.5px; line-height: 1.65; color: #9aa5b8;' +
            '}' +
            '#' + ID + ' .dr-tos-list { display: flex; flex-direction: column; gap: 12px; width: 100%; }' +
            '#' + ID + ' .dr-tos-card {' +
                'background: #08090b; border: 1px solid rgba(255,255,255,.06); border-radius: 14px;' +
                'padding: 16px 18px; box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-tos-h {' +
                'display: flex; align-items: center; gap: 10px; margin: 0 0 8px;' +
                'font-size: 14px; font-weight: 800; color: #fff; letter-spacing: .2px;' +
            '}' +
            '#' + ID + ' .dr-tos-num {' +
                'flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center;' +
                'width: 22px; height: 22px; border-radius: 7px; font-size: 11.5px; font-weight: 900;' +
                'color: #08131a; background: var(--dr-accent, #5bc0de);' +
            '}' +
            '#' + ID + ' .dr-tos-body { font-size: 12.5px; line-height: 1.65; color: #9aa5b8; }' +
            '#' + ID + ' .dr-tos-body strong { color: #eef2f9; font-weight: 800; }' +
            '#' + ID + ' .dr-tos-body a { color: var(--dr-accent, #5bc0de); text-decoration: none; }' +
            '#' + ID + ' .dr-tos-body a:hover { text-decoration: underline; }' +
            '#' + ID + ' .dr-tos-tabs {' +
                'display: flex; flex-wrap: wrap; gap: 10px; margin: 0 0 18px;' +
            '}' +
            '#' + ID + ' .dr-tos-tab {' +
                'padding: 10px 18px; font-size: 12.5px; font-weight: 800; font-family: inherit;' +
                'color: #cfd7e5; background: #08090b; border: 1px solid rgba(255,255,255,.10);' +
                'border-radius: 999px; cursor: pointer; transition: background .15s ease, color .15s ease;' +
            '}' +
            '#' + ID + ' .dr-tos-tab:hover { background: rgba(255,255,255,.08); color: #fff; }' +
            '#' + ID + ' .dr-tos-tab-on {' +
                'background: var(--dr-accent, #5bc0de); border-color: var(--dr-accent, #5bc0de); color: #08131a;' +
            '}' +
            '#' + ID + ' .dr-tos-tab-on:hover { background: var(--dr-accent, #5bc0de); color: #08131a; }' +

            '#' + ID + ' .dr-money { max-width: 1360px; width: 100%; }' +
            '#' + ID + ' .dr-money-open { display: flex; gap: 10px; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-money-open-btn {' +
                'padding: 9px 20px; font-size: 12.5px; font-weight: 800; font-family: inherit;' +
                'color: #08131a; background: var(--dr-accent, #5bc0de); border-radius: 999px;' +
                'border: 1px solid var(--dr-accent, #5bc0de); cursor: pointer;' +
                'background-image: var(--dr-accent-grad); background-size: 300% 300%;' +
                'animation: dr-accent-flow 6s linear infinite;' +
            '}' +
            '#' + ID + ' .dr-money-open-btn:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-money-convert {' +
                'display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 16px;' +
                'width: 100%; box-sizing: border-box; margin: 4px 0 6px;' +
            '}' +
            '#' + ID + ' .dr-money-convert[hidden] { display: none; }' +
            '#' + ID + ' .dr-money-conv-card, #' + ID + ' .dr-money-market {' +
                'background: #101114; border: 1px solid rgba(255,255,255,.07);' +
                'border-radius: 16px; padding: 18px; box-sizing: border-box;' +
            '}' +
            '#' + ID + ' .dr-money-conv-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }' +
            '#' + ID + ' .dr-money-conv-title { margin: 0; font-size: 16px; font-weight: 800; color: #fff; }' +
            '#' + ID + ' .dr-money-conv-kind {' +
                'padding: 3px 10px; font-size: 10.5px; font-weight: 800; letter-spacing: .5px;' +
                'text-transform: uppercase; color: #c7d2e4; background: rgba(255,255,255,.06);' +
                'border: 1px solid rgba(255,255,255,.10); border-radius: 999px;' +
            '}' +
            '#' + ID + ' .dr-money-conv-label {' +
                'display: block; margin: 14px 0 6px; font-size: 10.5px; font-weight: 800;' +
                'letter-spacing: .8px; text-transform: uppercase; color: #8b97ab;' +
            '}' +
            '#' + ID + ' .dr-money-give { display: flex; gap: 8px; }' +
            '#' + ID + ' .dr-money-input {' +
                'flex: 1 1 auto; min-width: 0; padding: 10px 14px; font-size: 15px; font-weight: 700;' +
                'color: #fff; background: #0a0b0d; border: 1px solid #23252b; border-radius: 12px;' +
                'outline: none; transition: border-color .2s ease, box-shadow .2s ease;' +
            '}' +
            '#' + ID + ' .dr-money-input:focus { border-color: var(--dr-accent, #5bc0de); box-shadow: 0 0 0 3px rgba(var(--dr-accent-rgb),.15); }' +
            '#' + ID + ' .dr-money-get {' +
                'display: flex; align-items: center; gap: 8px; padding: 10px 14px;' +
                'font-size: 15px; font-weight: 800; color: var(--dr-accent, #5bc0de);' +
                'background: rgba(var(--dr-accent-rgb),.08); border: 1px solid rgba(var(--dr-accent-rgb),.25); border-radius: 12px;' +
            '}' +
            '#' + ID + ' .dr-money-note { margin: 12px 0 0; font-size: 11.5px; line-height: 1.55; color: #8b97ab; }' +
            '#' + ID + ' .dr-money-conv-actions { display: flex; gap: 10px; margin-top: 14px; }' +
            '#' + ID + ' .dr-money-conv-btn, #' + ID + ' .dr-money-cancel-btn {' +
                'padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 999px; cursor: pointer;' +
                'border: 1px solid transparent;' +
            '}' +
            '#' + ID + ' .dr-money-conv-btn { background: var(--dr-accent, #5bc0de); color: #06222b; }' +
            '#' + ID + ' .dr-money-conv-btn:hover { filter: brightness(1.08); }' +
            '#' + ID + ' .dr-money-cancel-btn {' +
                'background: rgba(255,255,255,.06); color: #cfd7e5; border-color: rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-money-cancel-btn:hover { background: rgba(255,255,255,.12); color: #fff; }' +
            '#' + ID + ' .dr-money-conv-btn:disabled {' +
                'background: rgba(255,255,255,.10); color: #6b7484; cursor: not-allowed; filter: none;' +
            '}' +
            '#' + ID + ' .dr-money-status { margin: 8px 0 0; min-height: 14px; font-size: 12px; color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-money-mkt-title {' +
                'margin: 0 0 10px; font-size: 10.5px; font-weight: 800; letter-spacing: .8px;' +
                'text-transform: uppercase; color: #8b97ab;' +
            '}' +
            '#' + ID + ' .dr-money-mkt { display: flex; flex-direction: column; gap: 7px; }' +
            '#' + ID + ' .dr-money-mkt-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }' +
            '#' + ID + ' .dr-money-mkt-k { font-size: 12px; color: #93a0b5; }' +
            '#' + ID + ' .dr-money-mkt-v { font-size: 12.5px; font-weight: 800; color: #eef2f9; }' +
            '#' + ID + ' .dr-money-tickets {' +
                'display: flex; flex-wrap: wrap; gap: 5px; margin-top: 10px;' +
            '}' +
            '#' + ID + ' .dr-money-ticket {' +
                'font-size: 10.5px; font-weight: 700; color: #b9c4d6;' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08);' +
                'border-radius: 7px; padding: 2px 7px;' +
            '}' +
            '#' + ID + ' .dr-money-open-wrap { margin-top: 12px; }' +
            '#' + ID + ' .dr-money-open { margin: 0; font-size: 12px; color: #93a0b5; }' +
            '#' + ID + ' .dr-money-pager { display: flex; gap: 8px; margin-top: 8px; }' +
            '#' + ID + ' .dr-money-pager[hidden] { display: none; }' +
            '#' + ID + ' .dr-money-pager button {' +
                'padding: 5px 12px; font-size: 11px; font-weight: 700; color: #cfd7e5;' +
                'background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.09);' +
                'border-radius: 8px; cursor: pointer;' +
            '}' +
            '#' + ID + ' .dr-money-pager button:hover { background: rgba(255,255,255,.12); color: #fff; }' +
            '@media (max-width: 1000px) {' +
                '#' + ID + ' .dr-money-convert { grid-template-columns: minmax(0, 1fr); }' +
            '}' +

            '#' + ID + ' .dr-guard {' +
                'position: fixed; inset: 0; z-index: 2147483500;' +
                'display: flex; align-items: center; justify-content: center; padding: 24px;' +
                'pointer-events: auto;' +
            '}' +
            '#' + ID + ' .dr-guard[hidden] { display: none; }' +
            '#' + ID + ' .dr-guard-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.78); }' +
            '#' + ID + ' .dr-guard-card {' +
                'position: relative; width: 100%; max-width: 440px; box-sizing: border-box;' +
                'padding: 22px; border-radius: 16px; background: #101114;' +
                'border: 1px solid rgba(255,120,120,.45);' +
                'box-shadow: 0 0 0 1px rgba(255,120,120,.15), 0 30px 70px rgba(0,0,0,.7);' +
            '}' +
            '#' + ID + ' .dr-guard-title { margin: 0 0 8px; font-size: 17px; font-weight: 800; color: #ff9b9b; }' +
            '#' + ID + ' .dr-guard-body { margin: 0 0 18px; font-size: 13.5px; line-height: 1.55; color: #b9c4d6; }' +
            '#' + ID + ' .dr-guard-actions { display: flex; gap: 10px; justify-content: flex-end; }' +
            '#' + ID + ' .dr-guard-actions button {' +
                'padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 999px; cursor: pointer;' +
                'border: 1px solid transparent;' +
            '}' +
            '#' + ID + ' .dr-guard-cancel {' +
                'background: rgba(255,255,255,.06); color: #cfd7e5; border-color: rgba(255,255,255,.10);' +
            '}' +
            '#' + ID + ' .dr-guard-cancel:hover { background: rgba(255,255,255,.12); color: #fff; }' +
            '#' + ID + ' .dr-guard-anyway { background: #ff7676; color: #2a0a0a; }' +
            '#' + ID + ' .dr-guard-anyway:hover { filter: brightness(1.08); }' +
            'html.dr-guard-open #' + ID + ' .dr-accept { filter: blur(2px); }' +

            '#' + ID + ' .dr-inv-val {' +
                'margin-top: 4px; align-self: flex-start;' +
            '}' +

            '#' + ID + ' .dr-set-slider { display: flex; align-items: center; gap: 10px; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-set-slider input[type="range"] { width: 140px; accent-color: var(--dr-accent, #5bc0de); }' +
            '#' + ID + ' .dr-set-slider-val {' +
                'min-width: 38px; text-align: right; font-size: 12px; font-weight: 800; color: var(--dr-accent, #5bc0de);' +
            '}' +

            '#' + ID + ' { --dr-accent: #5b8cff; --dr-accent-2: #3f6ae0; --dr-accent-rgb: 91,140,255; --dr-accent-glow: rgba(var(--dr-accent-rgb), .45); --dr-accent-grad: linear-gradient(115deg, #5b8cff, #3f6ae0, #5b8cff); }' +
            '@keyframes dr-accent-flow { from { background-position: 0% 50%; } to { background-position: 300% 50%; } }' +
            '#' + ID + ' .dr-upgrade, #' + ID + ' .dr-accept-ok, #' + ID + ' .dr-about-btn-accent,' +
            '#' + ID + ' .dr-tos-tab-on, #' + ID + ' .dr-lfc-ok {' +
                'background-image: var(--dr-accent-grad) !important;' +
                'background-size: 300% 300% !important;' +
                'animation: dr-accent-flow 6s linear infinite !important;' +
            '}' +
            '#' + ID + ' .dr-upgrade {' +
                'background: linear-gradient(135deg, var(--dr-accent), var(--dr-accent-2)) !important;' +
                'box-shadow: 0 4px 15px var(--dr-accent-glow) !important;' +
            '}' +
            '#' + ID + ' .dr-money:hover, #' + ID + ' .dr-money:hover span { color: var(--dr-accent); }' +
            '#' + ID + ' .dr-promo-btn, #' + ID + ' .dr-money-conv-btn, #' + ID + ' .dr-money-more,' +
            '#' + ID + ' .dr-accept-ok {' +
                'background: var(--dr-accent) !important;' +
            '}' +
            '#' + ID + ' .dr-promo-terms a, #' + ID + ' .dr-money-td a, #' + ID + ' .dr-promo-help a:hover,' +
            '#' + ID + ' .dr-pname-verified, #' + ID + ' .dr-money-get {' +
                'color: var(--dr-accent);' +
            '}' +
            '#' + ID + ' .dr-money-total, #' + ID + ' .dr-set-slider-val, #' + ID + ' .dr-set-row-ok { color: var(--dr-accent); }' +
            '#' + ID + ' input[type="checkbox"], #' + ID + ' input[type="range"] { accent-color: var(--dr-accent); }' +
            '#' + ID + ' .dr-promo-input:focus, #' + ID + ' .dr-money-input:focus, #' + ID + ' .dr-search-input:focus {' +
                'border-color: var(--dr-accent) !important;' +
                'box-shadow: 0 0 0 3px var(--dr-accent-glow) !important;' +
            '}' +
            '#' + ID + ' .dr-money-tab-on, #' + ID + ' .dr-ms-tab-on {' +
                'background: var(--dr-accent-glow) !important;' +
                'border-color: var(--dr-accent) !important;' +
            '}' +
            '#' + ID + ' .dr-money-get {' +
                'background: var(--dr-accent-glow); border-color: var(--dr-accent);' +
            '}' +
            '#' + ID + ' .dr-verified-tick { filter: drop-shadow(0 0 6px var(--dr-accent-glow)); }' +
            '#' + ID + ' .dr-nav-item.active {' +
                'background: rgba(var(--dr-accent-rgb), .22); color: #fff;' +
                'box-shadow: inset 0 0 0 1px rgba(var(--dr-accent-rgb), .45);' +
            '}' +
            '#' + ID + ' .dr-nav-item.active .dr-nav-icon { color: var(--dr-accent); }' +
            '#' + ID + ' .dr-nav-buttons a.active {' +
                'background: rgba(var(--dr-accent-rgb), .22); border-color: rgba(var(--dr-accent-rgb), .55);' +
            '}' +
            '#' + ID + ' #dr-set-accent { width: 190px; max-width: 46%; flex: 0 0 auto; }' +
            '#' + ID + ' .dr-set-slider-val { color: var(--dr-accent); }' +
        '</style>';
    }

    function overlayCss() {
        return overlayCssA() + overlayCssB() + overlayCssC() + overlayCssD() + overlayCssE();
    }
