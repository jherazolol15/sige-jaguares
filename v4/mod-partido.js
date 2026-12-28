/* SIGE Jaguares v4 · módulo Partido (Partido en vivo).
   GENERADO por sige-jaguares/build_modulos.py desde v2/dist. No editar a mano. */
(function(){
"use strict";
const HTML="<style>img{max-width:100%}[hidden]{display:none!important}\n/* Layout: one-hand sideline console. Sticky scoreboard on top, one view at a time, bottom tab bar. */\n:host{display:block;\n  --grid:rgba(14,42,64,.10); --brand:#0B4F7C; --pitch:#0d6b43; --pitch-2:#0b5d3a; --line:rgba(255,255,255,.75);\n  --bg:#F7FBFE; --surface:#FDFEFF; --surface-2:#EAF4FB; --ink:#0E2A40; --muted:#46607A;\n  --accent:#1874B0; --accent-ink:#ffffff; --sky:#45ACE2; --sky-soft:#D9EEFA; --border:#C9E4F4;\n  --warn:#c98a00; --warn-soft:#fff3d1; --danger:#c3352b; --danger-soft:#fde3e0; --ok:#1f8a4c;\n  --yellow:#f4c20d; --red:#d6332a;\n  --display:\"Archivo\",\"Arial Narrow\",Arial,sans-serif;\n  --body:\"Archivo\",\"Segoe UI\",Roboto,Arial,sans-serif;\n  --r:14px;\n  --pos-por:#1f6fe0; --pos-def:#1fa85a; --pos-med:#f3c613; --pos-del:#e0342a;\n}\n@media (prefers-color-scheme: dark){:host(:not([data-theme=\"light\"])){\n  --brand:#0e5c3b; --pitch:#0e5c3b; --pitch-2:#0b4f33; --line:rgba(255,255,255,.6);\n  --bg:#0B0F0D; --surface:#141A17; --surface-2:#1B2420; --ink:#ECF3EF; --muted:#9DB2A7;\n  --accent:#34D399; --accent-ink:#04140d; --sky:#5bc2e7; --sky-soft:#12313d; --border:#26332D;\n  --warn:#f0b429; --warn-soft:#3a2e0a; --danger:#ff6b5e; --danger-soft:#3d1714; --ok:#43c47a;\n  color-scheme:dark}}\n:host([data-theme=\"dark\"]){\n  --brand:#0e5c3b; --pitch:#0e5c3b; --pitch-2:#0b4f33; --line:rgba(255,255,255,.6);\n  --bg:#0B0F0D; --surface:#141A17; --surface-2:#1B2420; --ink:#ECF3EF; --muted:#9DB2A7;\n  --accent:#34D399; --accent-ink:#04140d; --sky:#5bc2e7; --sky-soft:#12313d; --border:#26332D;\n  --warn:#f0b429; --warn-soft:#3a2e0a; --danger:#ff6b5e; --danger-soft:#3d1714; --ok:#43c47a;\n  color-scheme:dark}\n*{box-sizing:border-box}\n\n.pv-body{min-height:100vh;min-height:100dvh;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:16px;line-height:1.4;-webkit-tap-highlight-color:transparent}\n\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:3px solid var(--sky);outline-offset:2px}\n.num{font-variant-numeric:tabular-nums}\n\n/* Scoreboard */\n.board{background:var(--brand);color:#fff;\n  padding-block:calc(10px + env(safe-area-inset-top,0px)) 12px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n.board-in{max-width:760px;margin:0 auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}\n.team{font-family:var(--display);font-weight:700;font-size:1.05rem;text-transform:uppercase;letter-spacing:.04em;line-height:1.1;min-width:0;overflow-wrap:anywhere}\n.team.r{text-align:right}\n.score{font-family:var(--display);font-weight:800;font-size:2.6rem;line-height:1;text-align:center;font-variant-numeric:tabular-nums}\n.score small{display:block;font-size:.95rem;font-weight:600;letter-spacing:.06em;color:var(--sky-soft)}\n.clockline{max-width:760px;margin:6px auto 0;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.85rem;color:rgba(255,255,255,.85)}\n.pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:.78rem;font-weight:600;letter-spacing:.03em;white-space:nowrap}\n.pill.sync-ok{background:rgba(255,255,255,.15)}\n.pill.sync-wait{background:var(--warn);color:#2b1d00}\n.dot{width:8px;height:8px;border-radius:50%;background:currentColor}\n\nmain{max-width:760px;margin:0 auto;padding-block:14px calc(var(--nav,62px) + 28px + env(safe-area-inset-bottom,0px));padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:16px}\nh2{font-family:var(--display);font-weight:700;font-size:1.5rem;text-transform:uppercase;letter-spacing:.03em;margin:0;text-wrap:balance}\nh3{font-family:var(--display);font-weight:700;font-size:1.15rem;text-transform:uppercase;letter-spacing:.04em;margin:0}\n.sec{background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:12px}\n.hint{color:var(--muted);font-size:.9rem;margin:0}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media (max-width:420px){.grid2{grid-template-columns:1fr}}\nlabel.f{display:flex;flex-direction:column;gap:4px;font-size:.8rem;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;min-width:0}\nlabel.f input,label.f select,label.f textarea{font-size:1rem;text-transform:none;letter-spacing:0;color:var(--ink);background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:11px 12px;min-height:46px;width:100%}\ntextarea{resize:vertical;min-height:80px}\n\n.btn{border:0;border-radius:12px;min-height:50px;padding:10px 18px;font-weight:700;font-size:1rem;background:var(--surface-2);color:var(--ink);border:1px solid var(--border)}\n.btn.pri{background:var(--accent);color:var(--accent-ink);border-color:transparent}\n.btn.sky{background:var(--sky);color:#062430;border-color:transparent}\n.btn.dan{background:var(--danger);color:#fff;border-color:transparent}\n.btn.wide{width:100%}\n.btn:disabled{opacity:.45;cursor:not-allowed}\n.btn.sm{min-height:38px;padding:6px 12px;font-size:.9rem}\n\n.chip{display:inline-block;padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase}\n.chip.les{background:var(--danger-soft);color:var(--danger)}\n.chip.sus{background:var(--warn-soft);color:var(--warn)}\n.chip.ina{background:var(--surface-2);color:var(--muted)}\n.chip.b{background:var(--sky-soft);color:var(--sky)}\n.banner{border-radius:12px;padding:10px 12px;font-size:.92rem}\n.banner.warn{background:var(--warn-soft);color:var(--ink);border:1px solid var(--warn)}\n.banner.err{background:var(--danger-soft);color:var(--ink);border:1px solid var(--danger)}\n.banner.ok{background:var(--sky-soft);color:var(--ink);border:1px solid var(--sky)}\n\n/* Avatars */\n.av{width:44px;height:44px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--sky-soft);color:var(--ink);font-family:var(--display);font-weight:700;font-size:1rem;overflow:hidden;border:3px solid var(--border)}\n.av.g-por{border-color:var(--pos-por)}.av.g-def{border-color:var(--pos-def)}.av.g-med{border-color:var(--pos-med)}.av.g-del{border-color:var(--pos-del)}\n.ps .ab{font-family:var(--display);font-weight:700;letter-spacing:.05em}\n.av img{width:100%;height:100%;object-fit:cover}\n\n/* Player list rows */\n.plist{display:flex;flex-direction:column;gap:6px}\n.prow{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;background:var(--surface-2);border:2px solid transparent;text-align:left;width:100%;min-height:58px}\n.prow.on{border-color:var(--accent);background:var(--surface)}\n.prow .meta{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:3px}\n.prow .nm{font-weight:700;overflow-wrap:anywhere}\n.prow .ps{font-size:.82rem;color:var(--muted)}\n.tick{width:26px;height:26px;border-radius:8px;border:2px solid var(--border);display:grid;place-items:center;flex:none;font-weight:800}\n.prow.on .tick{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n\n/* Pitch */\n.pitch{position:relative;width:100%;max-width:440px;margin:0 auto;aspect-ratio:68/100;border-radius:12px;overflow:hidden;\n  background:repeating-linear-gradient(180deg,var(--pitch) 0 10%,var(--pitch-2) 10% 20%);touch-action:pan-y pinch-zoom}\n.pitch.drag-on{touch-action:none}\n.pitch .ln{position:absolute;border:2px solid var(--line);pointer-events:none}\n.tok{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:2px;width:22%;background:none;border:0;padding:0;color:#fff}\n.tok .av{width:48px;height:48px;border-color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35)}\n.tok .av.g-por{border-color:var(--pos-por)}.tok .av.g-def{border-color:var(--pos-def)}.tok .av.g-med{border-color:var(--pos-med)}.tok .av.g-del{border-color:var(--pos-del)}\n.tok .av.empty{background:rgba(255,255,255,.18);color:#fff;border-style:dashed}\n.tok .lb{font-size:.72rem;font-weight:700;line-height:1.1;text-align:center;text-shadow:0 1px 2px rgba(0,0,0,.7);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.tok .code{font-family:var(--display);font-size:.7rem;letter-spacing:.06em;background:rgba(0,0,0,.35);padding:0 5px;border-radius:4px}\n.tok .cards{position:absolute;top:-2px;right:14%;display:flex;gap:2px}\n.tok .pie{position:absolute;top:-4px;left:16%;z-index:2;min-width:18px;height:18px;border-radius:9px;background:#fff;color:#0b2540;font:800 .66rem/18px var(--display);text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.4)}\n.tok .pie.mal{background:#ffb020}\n.card-y,.card-r{width:9px;height:13px;border-radius:2px;display:inline-block}\n.card-y{background:var(--yellow)}.card-r{background:var(--red)}\n.tok.drag .av{outline:3px solid var(--sky)}\n\n/* Live */\n.clock{display:flex;flex-direction:column;align-items:center;gap:4px}\n.clock .t{font-family:var(--display);font-weight:800;font-size:3.4rem;line-height:1;font-variant-numeric:tabular-nums}\n.clock .p{font-family:var(--display);font-size:1rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}\n.quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.quick .btn{min-height:58px;padding:6px}\n.bench{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}\n.bench button{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;width:74px;background:none;border:0;padding:4px;color:var(--ink)}\n.bench .lb{font-size:.75rem;font-weight:600;text-align:center;line-height:1.1;max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.bench .out{opacity:.45}\n.tl{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}\n.tl li{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:var(--surface-2)}\n.tl .m{font-family:var(--display);font-weight:700;font-size:1.1rem;width:44px;flex:none;font-variant-numeric:tabular-nums}\n.tl .d{flex:1;min-width:0;overflow-wrap:anywhere}\n.tl .d small{display:block;color:var(--muted);font-size:.78rem}\n.tl li.x{opacity:.45;text-decoration:line-through}\n.tl li.pend{border-left:4px solid var(--warn)}\n.ico{width:28px;flex:none;text-align:center;font-weight:800;font-family:var(--display)}\n\n/* Tabs */\nnav.tabs{background:var(--surface);border-bottom:1px solid var(--border);\n  padding-bottom:0;padding-left:max(8px,env(safe-area-inset-left,0px));padding-right:max(8px,env(safe-area-inset-right,0px))}\nnav.tabs .in{max-width:760px;margin:0 auto;display:flex}\nnav.tabs button{flex:1;min-width:0;min-height:60px;background:none;border:0;font-family:var(--display);font-weight:700;font-size:.92rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-top:3px solid transparent}\nnav.tabs button.on{color:var(--accent);border-top-color:var(--accent)}\n\n/* Sheet */\n.scrim{position:fixed;inset:0;background:rgba(5,20,15,.55);z-index:70;display:flex;align-items:flex-end;justify-content:center}\n.sheet{background:var(--surface);width:100%;max-width:560px;max-height:88%;overflow:auto;border-radius:18px 18px 0 0;\n  padding-block:16px calc(16px + env(safe-area-inset-bottom,0px));padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:12px}\n.sheet .acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.sheet .acts .btn{min-height:60px}\n.minbox{display:flex;align-items:center;gap:8px}\n.minbox input{width:84px;text-align:center;font-family:var(--display);font-size:1.6rem;font-weight:700;background:var(--surface-2);border:1px solid var(--border);border-radius:10px;min-height:50px}\n.minbox .btn{min-width:50px;padding:0}\n.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--nav,62px) + 18px + env(safe-area-inset-bottom,0px));z-index:71;background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:12px;font-weight:600;max-width:90%;text-align:center}\n.tbl{overflow-x:auto}\n.tl li.wr{flex-wrap:wrap}\n.reacs{display:flex;flex-wrap:wrap;gap:4px;flex-basis:100%;padding-left:82px}\n@media (max-width:360px){.reacs{padding-left:0}}\n.reac{min-height:34px;min-width:44px;padding:2px 8px;border-radius:999px;border:1px solid var(--border);background:var(--surface);font-size:1rem;display:inline-flex;align-items:center;gap:4px}\n.reac b{font-size:.75rem;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}\n.reac.on{border-color:var(--accent);background:var(--sky-soft)}\n.reac:disabled:not(.on){opacity:.55}\n.animo{font-size:1.15rem;min-height:56px}\n.animo.pop{transform:scale(1.04);transition:transform .12s}\n.aplr{display:block;color:var(--muted);font-size:.78rem}\n.av.mvp{width:110px;height:110px;border-color:var(--yellow);border-width:4px}\n.escrow{display:flex;align-items:center;gap:6px;text-transform:none;letter-spacing:0;font-weight:500}\n.escrow .crest{margin:0}\n.lnk{background:none;border:0;padding:4px 2px;color:var(--muted);font-size:.78rem;text-decoration:underline;text-underline-offset:2px;min-height:28px}\n.escgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;max-height:52vh;overflow:auto}\n.escgrid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:12px;background:var(--surface-2);border:2px solid transparent;font-size:.72rem;font-weight:600;line-height:1.1;min-height:92px}\n.escgrid button.on{border-color:var(--accent);background:var(--surface)}\n.escgrid img,.escgrid svg{width:44px;height:44px;object-fit:contain}\n.ihd{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;padding:10px 12px;background:var(--surface-2);border-radius:12px}\n.ihd .t{font-family:var(--display);font-weight:700;font-size:1.1rem;text-transform:uppercase;letter-spacing:.03em;line-height:1.1;overflow-wrap:anywhere}\n.ihd .t.r{text-align:right}\n.ihd .t small{display:block;margin-top:2px;font-family:var(--body);font-size:.66rem;font-weight:600;letter-spacing:.06em;color:var(--muted)}\n.ihd .sc{font-family:var(--display);font-weight:800;font-size:2.3rem;line-height:1}\n.ifacts{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.88rem}\n.ifacts b{font-size:.66rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600;margin-right:5px}\n.alin{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;margin-top:6px}\n.alin .ar{display:grid;grid-template-columns:24px minmax(0,1fr) 22px 34px 24px;align-items:center;gap:4px;padding:5px 2px;border-bottom:1px solid var(--border);font-size:.85rem}\n.alin .ar.h{font-size:.68rem;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:600}\n.alin .ar .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.alin .ar .d{font-family:var(--display);font-weight:700;text-align:center}\n.alin .ar .c{text-align:center;font-variant-numeric:tabular-nums}\n.alin .ar .xi{font-size:.62rem;font-weight:700;color:var(--accent);text-align:center}\n.alin .ar.nj{color:var(--muted)}\n@media (max-width:560px){.alin{grid-template-columns:1fr}.alin>div+div>.ar.h{display:none}}\n.tbl table{border-collapse:collapse;width:100%;font-size:.9rem}\n.tbl th,.tbl td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:center;white-space:nowrap}\n.tbl th:nth-child(2),.tbl td:nth-child(2){text-align:left}\n.tbl th{font-family:var(--display);text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:700}\n.mvpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}\n.mvpgrid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:12px;background:var(--surface-2);border:2px solid transparent;font-size:.78rem;font-weight:600;line-height:1.1}\n.mvpgrid button.on{border-color:var(--yellow);background:var(--surface)}\n.mvpgrid .av{width:56px;height:56px}\n.steps{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}\n.steps li{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--surface-2);border-radius:10px;font-size:.92rem}\n.empty-state{text-align:center;padding:20px 8px;color:var(--muted)}\n.kvs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n@media (max-width:420px){.kvs{grid-template-columns:1fr}}\n.kv{display:flex;flex-direction:column;gap:2px;padding:8px 10px;background:var(--surface-2);border-radius:10px;min-width:0}\n.kv span{font-size:.74rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-weight:600}\n.kv strong{font-weight:600;white-space:pre-wrap;overflow-wrap:anywhere}\n.fase{display:flex;flex-direction:column;gap:6px;padding-block:8px;border-bottom:1px solid var(--border)}\n.lvl{display:flex;gap:4px}\n.lv{width:40px;height:40px;border-radius:50%;border:2px solid var(--border);background:var(--surface);font-weight:700}\n.lv.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}\n.tin{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);padding:8px 10px}\n.nsel{min-height:44px;border-radius:10px;border:1px solid var(--border);background:var(--surface);padding:0 8px}\n.nbtn{min-width:64px;font-weight:700;font-size:1rem;color:var(--muted)}.nbtn.on{color:var(--ink);font-family:var(--display);font-size:1.3rem;border-color:var(--accent)}\n.ngrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.ngrid .btn{min-height:56px;font-size:1.4rem;font-weight:800;padding:0}\n.star{width:44px;height:44px;border-radius:50%;border:2px solid var(--border);background:var(--surface);font-size:1.2rem;color:var(--muted);flex:none}\n.star.on{background:var(--yellow);border-color:var(--yellow);color:#3a2c00}\n.crest{width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-inline:0 6px}\n.team.r .crest{margin-inline:6px 0}\n.thm{background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:999px;min-width:40px;min-height:32px;font-size:1rem}\n.pill.test{background:var(--sky);color:#062430}\n.tok .mins{position:absolute;top:-4px;left:12%;background:rgba(0,0,0,.6);color:#fff;font-size:.66rem;font-weight:700;padding:0 4px;border-radius:6px;font-variant-numeric:tabular-nums}\n.bench .mn{font-size:.7rem;color:var(--muted);font-variant-numeric:tabular-nums}\n.clock.over .t{color:var(--danger)}\n.chk{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}\n.chk li{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:var(--surface-2);font-size:.92rem}\n.chk .i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-weight:800;flex:none;font-size:.8rem}\n.chk .ok .i{background:var(--ok);color:#fff}.chk .no .i{background:var(--warn);color:#2b1d00}\n.scoreb{display:flex;flex-direction:column;align-items:center;min-width:44px;font-family:var(--display);font-weight:700;font-size:1.1rem;line-height:1;color:var(--accent)}\n.scoreb small{font-size:.7rem;color:var(--muted);font-weight:600}\n.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}\n.seg button{min-height:46px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);font-weight:700}\n.seg button.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}\n.brand{display:flex;align-items:center;gap:12px}\n.brand img{width:64px;height:64px;object-fit:contain}\n.brand .av{width:64px;height:64px}\n.vh{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;clip:rect(0 0 0 0);pointer-events:none}\n.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}\n.gal figure{margin:0;position:relative}\n.gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;display:block}\n.gal .del{position:absolute;top:6px;right:6px;min-height:32px;padding:2px 10px;font-size:.8rem}\n.gal-big img{width:100%;border-radius:12px;display:block}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n\n/* ===== v4.18 · una sola barra: tira de secciones arriba ===== */\n.stk{position:sticky;top:0;z-index:20}\nnav.tabs .in{position:relative;display:flex;max-width:760px;margin:0 auto;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}\nnav.tabs .in::-webkit-scrollbar{display:none}\nnav.tabs button{flex:1 0 auto;box-sizing:border-box;display:flex;flex-direction:row;align-items:center;justify-content:center;min-width:0;min-height:44px;padding:0 6px;background:none;border:0;border-bottom:3px solid transparent;font-family:var(--display);font-weight:700;font-size:.9rem;line-height:1;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;text-decoration:none}\nnav.tabs button.on{border-bottom-color:var(--accent)}\nnav.tabs:has(>.in:empty){display:none}\n\n/* ===== v4.17 · contraste (mínimo 4.5:1) ===== */\n:host{--ok-ink:color-mix(in srgb,var(--ok) 85%,#000);--warn-ink:color-mix(in srgb,var(--warn) 70%,#000);--danger-ink:color-mix(in srgb,var(--danger) 90%,#000);--sky-ink:color-mix(in srgb,var(--sky) 60%,#000);--ok-solid:color-mix(in srgb,var(--ok) 85%,#000);--on-ok:#fff;--on-danger:#fff}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--ok-ink:var(--ok);--warn-ink:var(--warn);--danger-ink:var(--danger);--sky-ink:var(--sky);--ok-solid:var(--ok);--on-ok:#04140d;--on-danger:#04140d}}\n:host([data-theme=\"dark\"]){--ok-ink:var(--ok);--warn-ink:var(--warn);--danger-ink:var(--danger);--sky-ink:var(--sky);--ok-solid:var(--ok);--on-ok:#04140d;--on-danger:#04140d}\n.chip.les{color:var(--danger-ink)}\n.chip.sus{color:var(--warn-ink)}\n.chip.b{color:var(--sky-ink)}\n.btn.dan{color:var(--on-danger)}\n.chk .ok .i{background:var(--ok-solid);color:var(--on-ok)}\n/* v4.17 · zonas táctiles de 44 px */\n.btn.sm{display:inline-flex;align-items:center;justify-content:center;min-height:44px}\n.reac{min-height:44px;min-width:44px}\n.lnk{display:inline-flex;align-items:center;min-height:44px}\n.thm{min-height:44px;min-width:44px}\n.gal .del{min-height:44px;min-width:44px}\n\n/* ===== v4.17 · pulido de app instalada ===== */\nbutton,a,[role=\"button\"],label,select,summary{touch-action:manipulation}\n.btn,.seg button,.reac,.lnk,.thm,.escgrid button,nav.tabs button{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\ninput,select,textarea{font-size:max(16px,1em)}\n.btn:not(:disabled):active,.seg button:active,.reac:not(:disabled):active,.lnk:active,.thm:active,.escgrid button:active{opacity:.78}\n.bench,.tbl{overscroll-behavior-x:contain}\n.sheet,.escgrid{overscroll-behavior:contain}\n\n/* ===== v4.19 · paleta única (valores del núcleo) ===== */\n:host{--ok:#15803D;--warn:#B45309;--err:#B42318;--danger:var(--err);--on-warn:#fff;--ok-soft:color-mix(in srgb,var(--ok) 13%,var(--surface));--warn-soft:color-mix(in srgb,var(--warn) 12%,var(--surface));--danger-soft:color-mix(in srgb,var(--err) 13%,var(--surface));--sky-soft:color-mix(in srgb,var(--sky) 19%,var(--surface))}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--ok:#4ADE80;--warn:#FBBF24;--err:#F87171;--danger:var(--err);--accent-ink:#06261A;--on-warn:#2b1d00;--ok-soft:color-mix(in srgb,var(--ok) 12%,var(--surface));--warn-soft:color-mix(in srgb,var(--warn) 16%,var(--surface));--danger-soft:color-mix(in srgb,var(--err) 17%,var(--surface));--sky-soft:color-mix(in srgb,var(--sky) 14%,var(--surface))}}\n:host([data-theme=\"dark\"]){--ok:#4ADE80;--warn:#FBBF24;--err:#F87171;--danger:var(--err);--accent-ink:#06261A;--on-warn:#2b1d00;--ok-soft:color-mix(in srgb,var(--ok) 12%,var(--surface));--warn-soft:color-mix(in srgb,var(--warn) 16%,var(--surface));--danger-soft:color-mix(in srgb,var(--err) 17%,var(--surface));--sky-soft:color-mix(in srgb,var(--sky) 14%,var(--surface))}\n\n/* ===== v4.19 · Partido en vivo ===== */\n/* Texto sobre relleno --warn: blanco de día (el ámbar nuevo es oscuro), tinta oscura de noche */\n.pill.sync-wait,.chk .no .i{color:var(--on-warn)}\n\n/* ===== v4.19 · un solo diseño: componentes comunes (mismo texto en el núcleo y en los tres módulos) ===== */\nh1{font-size:1.7rem}h2{font-size:1.55rem}h3{font-size:1.1rem}\n.btn{min-height:48px;border-radius:12px}\n.btn.sm{min-height:44px}\n.btn.pri{background:var(--accent);color:var(--accent-ink)}\n.chip{padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;text-transform:uppercase}\n.sec{padding:14px;border-radius:14px}\n.banner{border-radius:12px;font-size:.92rem}\n.empty,.empty-state{color:var(--muted);font-size:.92rem;margin:0}\n.empty{padding:6px 0}\n.lst li,.li,.tl li,.chk li{border-radius:12px}\n.lst li,.li{min-height:52px}\n/* v4.20 · estados de carga: esqueleto común (brillo suave; sin animación con prefers-reduced-motion) y texto solo para lectores de pantalla */\n.solo-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\n.esq{position:relative;display:grid;gap:10px}\n.esq-b{display:block;height:14px;border-radius:8px;background:linear-gradient(90deg,var(--surface-2) 25%,color-mix(in srgb,var(--border) 65%,var(--surface-2)) 50%,var(--surface-2) 75%);background-size:200% 100%;animation:esq-brillo 1.5s ease-in-out infinite}\n.esq-b:nth-of-type(1){height:22px;width:55%}\n.esq-b:nth-of-type(2){width:100%}\n.esq-b:nth-of-type(3){width:82%}\n@keyframes esq-brillo{from{background-position:200% 0}to{background-position:-200% 0}}\n@media (prefers-reduced-motion:reduce){.esq-b{animation:none}}\n\n/* ===== v4.23 · piel nueva: tokens ===== */\n:host{display:block;--fondo:#FFFFFF;--superficie:#FFFFFF;--superficie-alta:#EAF4EE;--tinta:#0C1F17;--tinta-suave:#485A50;--linea:#E2E8E4;--borde-control:#6B7D73;--pista:#CBD5CE;--verde:#00843D;--sobre-verde:#FFFFFF;--verde-texto:#00703A;--accion:var(--verde);--sobre-accion:#FFFFFF;--accion-texto:var(--verde-texto);--celeste:#5BC2E7;--sobre-celeste:#0C1F17;--celeste-texto:#0A6C93;--ambar:#F2B544;--sobre-ambar:#0C1F17;--ambar-texto:#8A5300;--rosetas:rgba(12,31,23,.17);--rojo:#C8211B;--sobre-rojo:#FFFFFF;--amarillo:#F2C230;--foco:#0C1F17;--reflector:rgba(91,194,231,0);--filo-luz:none;--filo-luz-ligero:none;--filo-barra:none;--banda-fondo:#00843D;--banda-texto:#FFFFFF;--banda-filete:#5BC2E7;--r-panel:0px;--bw-panel:0 0 1px;--pad-panel:16px 0;--mb-panel:0px;--escudo-dia:block;--escudo-noche:none;--nav-barra:block;--nav-pildora:none;color-scheme:light;--li-bg:transparent;--li-r:0px;--li-bw:0 0 1px;--li-pad:10px 0;--banda-btn:#FFFFFF;--banda-btn-t:var(--verde-texto);--banda-foco:#FFFFFF;--serie-1:var(--accion);--serie-2:#B26B00;--serie-3:#C8211B;--serie-4:#0A6C93;--serie-1-t:var(--accion-texto);--serie-2-t:var(--ambar-texto);--serie-3-t:#C8211B;--serie-4-t:#0A6C93;--bg:var(--fondo);--surface:var(--superficie);--surface-2:var(--superficie-alta);--ink:var(--tinta);--muted:var(--tinta-suave);--accent:var(--accion);--accent-ink:var(--sobre-accion);--border:var(--linea);--brand:var(--banda-fondo);--err:var(--rojo);--danger:var(--err);--ok:var(--verde-texto);--warn:var(--ambar);--sky:var(--celeste);--ok-ink:var(--verde-texto);--warn-ink:var(--ambar-texto);--danger-ink:var(--rojo);--sky-ink:var(--celeste-texto);--ok-solid:var(--verde-texto);--on-ok:var(--sobre-verde);--on-danger:var(--sobre-rojo);--on-warn:var(--sobre-ambar);--ok-soft:color-mix(in srgb,var(--ok) 13%,var(--surface));--warn-soft:color-mix(in srgb,var(--warn) 22%,var(--surface));--danger-soft:color-mix(in srgb,var(--err) 13%,var(--surface));--sky-soft:color-mix(in srgb,var(--sky) 20%,var(--surface));--pitch:#0d6b43;--grid:var(--linea);--display:'Archivo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--body:'Archivo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--nav:68px;--rl-celeste:#0A6C93;--rl-verde:#00703A;--rl-ambar:#8A5300;--rl-rojo:#C8211B;}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--fondo:#0B1B2E;--superficie:#0B1B2E;--superficie-alta:#1B3552;--tinta:#F2F6FA;--tinta-suave:#A9B8C8;--linea:rgba(169,184,200,.16);--borde-control:#7F92A8;--pista:var(--superficie-alta);--verde:#34C27A;--sobre-verde:#0B1B2E;--verde-texto:#34C27A;--accion:var(--celeste);--sobre-accion:#0B1B2E;--accion-texto:var(--celeste);--celeste:#7FD0F0;--sobre-celeste:#0B1B2E;--celeste-texto:#7FD0F0;--ambar:#F2B544;--sobre-ambar:#0C1F17;--ambar-texto:#F2B544;--rosetas:rgba(12,31,23,.17);--rojo:#FF7468;--sobre-rojo:#0B1B2E;--amarillo:#F2C230;--foco:#7FD0F0;--reflector:rgba(127,208,240,.14);--filo-luz:none;--filo-luz-ligero:none;--filo-barra:inset 0 1px 0 rgba(242,246,250,.14);--banda-fondo:#1B3552;--banda-texto:#F2F6FA;--banda-filete:#7FD0F0;--r-panel:0px;--bw-panel:0 0 1px;--pad-panel:16px 0;--mb-panel:0px;--escudo-dia:none;--escudo-noche:block;--nav-barra:none;--nav-pildora:block;color-scheme:dark;--li-bg:transparent;--li-r:0px;--li-bw:0 0 1px;--li-pad:10px 0;--banda-btn:var(--accion);--banda-btn-t:var(--sobre-accion);--banda-foco:var(--foco);--serie-1:var(--accion);--serie-2:#F2B544;--serie-3:#34C27A;--serie-4:#FF7468;--serie-1-t:var(--serie-1);--serie-2-t:var(--serie-2);--serie-3-t:var(--serie-3);--serie-4-t:var(--serie-4);--bg:var(--fondo);--surface:var(--superficie);--surface-2:var(--superficie-alta);--ink:var(--tinta);--muted:var(--tinta-suave);--accent:var(--accion);--accent-ink:var(--sobre-accion);--border:var(--linea);--brand:var(--banda-fondo);--err:var(--rojo);--danger:var(--err);--ok:var(--verde-texto);--warn:var(--ambar);--sky:var(--celeste);--ok-ink:var(--verde-texto);--warn-ink:var(--ambar-texto);--danger-ink:var(--rojo);--sky-ink:var(--celeste-texto);--ok-solid:var(--verde-texto);--on-ok:var(--sobre-verde);--on-danger:var(--sobre-rojo);--on-warn:var(--sobre-ambar);--ok-soft:color-mix(in srgb,var(--ok) 13%,var(--surface));--warn-soft:color-mix(in srgb,var(--warn) 22%,var(--surface));--danger-soft:color-mix(in srgb,var(--err) 13%,var(--surface));--sky-soft:color-mix(in srgb,var(--sky) 20%,var(--surface));--pitch:#0d6b43;--grid:var(--linea);--display:'Archivo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--body:'Archivo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--nav:68px;}}\n:host([data-theme=\"dark\"]){--fondo:#0B1B2E;--superficie:#0B1B2E;--superficie-alta:#1B3552;--tinta:#F2F6FA;--tinta-suave:#A9B8C8;--linea:rgba(169,184,200,.16);--borde-control:#7F92A8;--pista:var(--superficie-alta);--verde:#34C27A;--sobre-verde:#0B1B2E;--verde-texto:#34C27A;--accion:var(--celeste);--sobre-accion:#0B1B2E;--accion-texto:var(--celeste);--celeste:#7FD0F0;--sobre-celeste:#0B1B2E;--celeste-texto:#7FD0F0;--ambar:#F2B544;--sobre-ambar:#0C1F17;--ambar-texto:#F2B544;--rosetas:rgba(12,31,23,.17);--rojo:#FF7468;--sobre-rojo:#0B1B2E;--amarillo:#F2C230;--foco:#7FD0F0;--reflector:rgba(127,208,240,.14);--filo-luz:none;--filo-luz-ligero:none;--filo-barra:inset 0 1px 0 rgba(242,246,250,.14);--banda-fondo:#1B3552;--banda-texto:#F2F6FA;--banda-filete:#7FD0F0;--r-panel:0px;--bw-panel:0 0 1px;--pad-panel:16px 0;--mb-panel:0px;--escudo-dia:none;--escudo-noche:block;--nav-barra:none;--nav-pildora:block;color-scheme:dark;--li-bg:transparent;--li-r:0px;--li-bw:0 0 1px;--li-pad:10px 0;--banda-btn:var(--accion);--banda-btn-t:var(--sobre-accion);--banda-foco:var(--foco);--serie-1:var(--accion);--serie-2:#F2B544;--serie-3:#34C27A;--serie-4:#FF7468;--serie-1-t:var(--serie-1);--serie-2-t:var(--serie-2);--serie-3-t:var(--serie-3);--serie-4-t:var(--serie-4);--bg:var(--fondo);--surface:var(--superficie);--surface-2:var(--superficie-alta);--ink:var(--tinta);--muted:var(--tinta-suave);--accent:var(--accion);--accent-ink:var(--sobre-accion);--border:var(--linea);--brand:var(--banda-fondo);--err:var(--rojo);--danger:var(--err);--ok:var(--verde-texto);--warn:var(--ambar);--sky:var(--celeste);--ok-ink:var(--verde-texto);--warn-ink:var(--ambar-texto);--danger-ink:var(--rojo);--sky-ink:var(--celeste-texto);--ok-solid:var(--verde-texto);--on-ok:var(--sobre-verde);--on-danger:var(--sobre-rojo);--on-warn:var(--sobre-ambar);--ok-soft:color-mix(in srgb,var(--ok) 13%,var(--surface));--warn-soft:color-mix(in srgb,var(--warn) 22%,var(--surface));--danger-soft:color-mix(in srgb,var(--err) 13%,var(--surface));--sky-soft:color-mix(in srgb,var(--sky) 20%,var(--surface));--pitch:#0d6b43;--grid:var(--linea);--display:'Archivo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--body:'Archivo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--nav:68px;}\n\n/* ===== v4.23 · piel nueva: reglas comunes (mismo texto en el núcleo y en los tres módulos) ===== */\n:root,:host{--dur-toque:80ms;--dur-estado:180ms;--dur-entrada:350ms;--dur-gol:600ms;--ease-suave:cubic-bezier(.22,1,.36,1);--ease-firme:cubic-bezier(.4,0,.2,1);--ease-rebote:cubic-bezier(.34,1.56,.64,1)}\nh1,h2,h3,h4{font-family:var(--display);font-weight:800;font-stretch:112%;font-variation-settings:'wdth' 112;text-transform:none;letter-spacing:0;text-wrap:balance;line-height:1.2}\nh1{font-size:1.375rem}h2{font-size:1.125rem}h3{font-size:1rem}\n:focus-visible{outline:3px solid var(--foco);outline-offset:2px}\n.sec{background:var(--superficie);border:solid var(--linea);border-width:var(--bw-panel);border-radius:var(--r-panel);padding:var(--pad-panel);margin-bottom:var(--mb-panel);box-shadow:var(--filo-luz)}\n.btn{min-height:44px;border-radius:8px;border:1.5px solid var(--tinta);background:transparent;color:var(--tinta);font-weight:700;transition:transform var(--dur-toque) var(--ease-firme)}\n.btn.pri{background:var(--accion);color:var(--sobre-accion);border-color:var(--accion);font-weight:800}\n.btn:not(:disabled):active{transform:scale(.96);opacity:1}\n.btn.sm{min-height:44px;border-radius:8px}\n.btn.dan{background:var(--rojo);color:var(--sobre-rojo);border-color:var(--rojo)}\n.fchip,.seg button,.rx button,.tb-as label{touch-action:manipulation}\n.chip{border-radius:999px;text-transform:none;letter-spacing:0;font-size:.78rem;font-weight:700}\n.chip.les{background:color-mix(in srgb,var(--rojo) 14%,var(--superficie));color:var(--rojo)}\n.chip.sus{background:color-mix(in srgb,var(--ambar) 22%,var(--superficie));color:var(--ambar-texto)}\n.chip.ok{background:color-mix(in srgb,var(--verde-texto) 13%,var(--superficie));color:var(--verde-texto)}\n.chip.vis,.chip.b{background:color-mix(in srgb,var(--celeste) 22%,var(--superficie));color:var(--celeste-texto)}\n.banner{border-radius:8px}\n.banner.warn{background:color-mix(in srgb,var(--ambar) 22%,var(--fondo));border:1px solid var(--ambar-texto);color:var(--tinta)}\n.rol,.apodo{text-transform:none;letter-spacing:0}\n.livedot{background:var(--sobre-celeste)}\nlabel.f input,label.f textarea,label.f select,.dlg-in,textarea.ta,select.sel,.tb-ed input,.tb-ed select,.tb-ed textarea{border:1.5px solid var(--borde-control);border-radius:8px;background:var(--superficie)}\n.seg{border:1.5px solid var(--borde-control);border-radius:8px;background:var(--superficie-alta)}\n.seg button{border-radius:6px}\n.seg button[aria-pressed=\"true\"]{background:var(--superficie);color:var(--tinta);box-shadow:var(--filo-luz-ligero);outline:2px solid var(--tinta);outline-offset:-2px}\n.fchip{border:1.5px solid var(--borde-control)}\n.rx button{border:1.5px solid var(--borde-control);border-radius:8px;background:var(--superficie-alta);box-shadow:var(--filo-luz-ligero)}\n.lst li,.li{background:var(--li-bg);border:solid var(--linea);border-width:var(--li-bw);border-radius:var(--li-r);padding:var(--li-pad)}\n.lst{gap:0}\n*{text-transform:none!important}\n\n/* marcador del DT: banda Matchday con cifra ancha */\n.board{--alto:150px;position:relative;background:var(--banda-fondo);color:var(--banda-texto);border-bottom:6px solid var(--banda-filete);padding-left:44px;clip-path:polygon(calc(var(--alto) * .2126) 0,100% 0,100% 100%,0 100%)}\n.team{font:700 .9375rem/1.2 var(--display);text-transform:none;letter-spacing:0}\n.score{font:900 clamp(56px,19vw,88px)/.95 var(--display);font-stretch:125%;font-variation-settings:'wdth' 125;letter-spacing:-.03em;font-variant-numeric:tabular-nums}\n.score small{font:600 .9375rem var(--body);letter-spacing:0;color:inherit}\n.clockline{color:inherit;font-weight:500}\n.pill{border-radius:4px;letter-spacing:0}\n.pill.sync-ok{background:color-mix(in srgb,var(--banda-texto) 18%,transparent);color:inherit}\n.pill.sync-wait{background:var(--ambar);color:var(--sobre-ambar)}\n.thm{background:color-mix(in srgb,var(--banda-texto) 18%,transparent);color:inherit;border-radius:8px;min-width:44px;min-height:44px}\n.tl li{background:transparent;border:solid var(--linea);border-width:0 0 1px;border-radius:0;padding:10px 0}\n.tl li.pend{border-left:0;border-bottom-color:var(--ambar-texto)}\n/* v4.24.1 · listas de jugadores: orden, buscador y títulos de bloque por posición */\n.jl{display:grid;gap:12px}\n.jl-bar{display:grid;gap:8px}\n.jl-et{font-size:.8125rem;line-height:1.2;font-weight:500;color:var(--tinta-suave)}\n.jl .seg{grid-template-columns:repeat(3,1fr);gap:4px;padding:4px}\n.jl .seg button{min-height:44px;border:0;border-radius:6px;background:transparent;color:var(--tinta);font-weight:600}\n.jl .seg button.on,.jl .seg button[aria-pressed=\"true\"]{background:var(--superficie);color:var(--tinta);font-weight:800;outline:2px solid var(--tinta);outline-offset:-2px;box-shadow:none}\n.jl-q{position:relative}\n.jl-q input{width:100%;min-height:44px;padding:0 48px 0 12px;border:1.5px solid var(--borde-control);border-radius:8px;background:var(--superficie);color:var(--tinta);font:inherit;font-size:1rem}\n.jl-x{position:absolute;right:0;top:0;width:44px;height:44px;border:0;background:none;color:var(--tinta-suave);font-size:1.5rem;line-height:1;cursor:pointer}\n.jl-c{display:grid;gap:8px}\n.ab,.code,.p{letter-spacing:0}\n.jl-t{margin:8px 0 0;font:800 .875rem/1.2 var(--display);font-stretch:112%;font-variation-settings:'wdth' 112;color:var(--tinta-suave)}\n.tl .m{font:900 1.25rem/1.1 var(--display);font-stretch:125%;font-variation-settings:'wdth' 125;width:56px}\nnav.tabs button{text-transform:none;letter-spacing:0;font-weight:600;font-size:.9375rem;color:var(--tinta-suave)}\nnav.tabs button.on{color:var(--accion-texto);border-bottom-color:var(--accion)}\n/* v4.23.1 · detrás de la banda con corte va el color de fondo del tema: al desplazar no se ve nada por el triángulo */\n.stk{background:var(--fondo)}\n/* v4.23.1 · marcador simétrico: escudo arriba (mismo tamaño, sin deformar) y nombre centrado debajo, máximo 2 líneas */\n.board-in{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}\n.team{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;text-align:center}\n.team.r{text-align:center}\n.tesc{display:grid;place-items:center;width:44px;height:48px;flex:none}\n.tesc .crest{width:44px!important;height:48px!important;max-width:44px;margin:0!important;object-fit:contain}\n.board .score{font-size:clamp(52px,16.5vw,84px)}\n.team .tn{font-size:.875rem;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;max-width:100%;overflow-wrap:anywhere;line-height:1.2}\n/* competición y fecha en su propia fila; los chips y el botón de tema debajo */\n.clockline{flex-wrap:wrap;justify-content:flex-start;gap:6px 8px}\n.clockline>span:first-child{flex:1 0 100%;font-size:.875rem;line-height:1.3;overflow-wrap:anywhere}\n.clockline .thm{margin-left:auto}\n</style><div class=\"pv-body\"><div class=\"stk\"><header class=\"board\" id=\"board\"></header>\n<nav class=\"tabs\" id=\"tabs\"><div class=\"in\" id=\"tabsIn\"></div></nav></div>\n<main id=\"main\"><section class=\"sec\"><h2>Cargando</h2><p class=\"hint\">Preparando la consola del partido…</p></section></main>\n<div id=\"layer\"></div></div>";
const CSS_INFORME="\n/* Layout: one-hand sideline console. Sticky scoreboard on top, one view at a time, bottom tab bar. */\n:root{\n  --grid:rgba(14,42,64,.10); --brand:#0B4F7C; --pitch:#0d6b43; --pitch-2:#0b5d3a; --line:rgba(255,255,255,.75);\n  --bg:#F7FBFE; --surface:#FDFEFF; --surface-2:#EAF4FB; --ink:#0E2A40; --muted:#46607A;\n  --accent:#1874B0; --accent-ink:#ffffff; --sky:#45ACE2; --sky-soft:#D9EEFA; --border:#C9E4F4;\n  --warn:#c98a00; --warn-soft:#fff3d1; --danger:#c3352b; --danger-soft:#fde3e0; --ok:#1f8a4c;\n  --yellow:#f4c20d; --red:#d6332a;\n  --display:\"Archivo\",\"Arial Narrow\",Arial,sans-serif;\n  --body:\"Archivo\",\"Segoe UI\",Roboto,Arial,sans-serif;\n  --r:14px;\n  --pos-por:#1f6fe0; --pos-def:#1fa85a; --pos-med:#f3c613; --pos-del:#e0342a;\n}\n@media (prefers-color-scheme: dark){:root:not([data-theme=\"light\"]){\n  --brand:#0e5c3b; --pitch:#0e5c3b; --pitch-2:#0b4f33; --line:rgba(255,255,255,.6);\n  --bg:#0b1714; --surface:#12221d; --surface-2:#1a2f28; --ink:#e8f3ef; --muted:#93b0a8;\n  --accent:#2fbf7a; --accent-ink:#04140d; --sky:#5bc2e7; --sky-soft:#12313d; --border:#24413a;\n  --warn:#f0b429; --warn-soft:#3a2e0a; --danger:#ff6b5e; --danger-soft:#3d1714; --ok:#43c47a;\n  color-scheme:dark}}\n:root[data-theme=\"dark\"]{\n  --brand:#0e5c3b; --pitch:#0e5c3b; --pitch-2:#0b4f33; --line:rgba(255,255,255,.6);\n  --bg:#0b1714; --surface:#12221d; --surface-2:#1a2f28; --ink:#e8f3ef; --muted:#93b0a8;\n  --accent:#2fbf7a; --accent-ink:#04140d; --sky:#5bc2e7; --sky-soft:#12313d; --border:#24413a;\n  --warn:#f0b429; --warn-soft:#3a2e0a; --danger:#ff6b5e; --danger-soft:#3d1714; --ok:#43c47a;\n  color-scheme:dark}\n*{box-sizing:border-box}\nhtml,body{height:100%}\nbody{background:var(--bg);color:var(--ink);font-family:var(--body);font-size:16px;line-height:1.4;-webkit-tap-highlight-color:transparent}\nbody::before{content:\"\";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:30;background:var(--brand)}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:3px solid var(--sky);outline-offset:2px}\n.num{font-variant-numeric:tabular-nums}\n\n/* Scoreboard */\n.board{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:var(--brand);color:#fff;\n  padding-block:10px 12px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n.board-in{max-width:760px;margin:0 auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}\n.team{font-family:var(--display);font-weight:700;font-size:1.05rem;text-transform:uppercase;letter-spacing:.04em;line-height:1.1;min-width:0;overflow-wrap:anywhere}\n.team.r{text-align:right}\n.score{font-family:var(--display);font-weight:800;font-size:2.6rem;line-height:1;text-align:center;font-variant-numeric:tabular-nums}\n.score small{display:block;font-size:.95rem;font-weight:600;letter-spacing:.06em;color:var(--sky-soft)}\n.clockline{max-width:760px;margin:6px auto 0;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.85rem;color:rgba(255,255,255,.85)}\n.pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:.78rem;font-weight:600;letter-spacing:.03em;white-space:nowrap}\n.pill.sync-ok{background:rgba(255,255,255,.15)}\n.pill.sync-wait{background:var(--warn);color:#2b1d00}\n.dot{width:8px;height:8px;border-radius:50%;background:currentColor}\n\nmain{max-width:760px;margin:0 auto;padding-block:14px 110px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:16px}\nh2{font-family:var(--display);font-weight:700;font-size:1.5rem;text-transform:uppercase;letter-spacing:.03em;margin:0;text-wrap:balance}\nh3{font-family:var(--display);font-weight:700;font-size:1.15rem;text-transform:uppercase;letter-spacing:.04em;margin:0}\n.sec{background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:12px}\n.hint{color:var(--muted);font-size:.9rem;margin:0}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media (max-width:420px){.grid2{grid-template-columns:1fr}}\nlabel.f{display:flex;flex-direction:column;gap:4px;font-size:.8rem;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;min-width:0}\nlabel.f input,label.f select,label.f textarea{font-size:1rem;text-transform:none;letter-spacing:0;color:var(--ink);background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:11px 12px;min-height:46px;width:100%}\ntextarea{resize:vertical;min-height:80px}\n\n.btn{border:0;border-radius:12px;min-height:50px;padding:10px 18px;font-weight:700;font-size:1rem;background:var(--surface-2);color:var(--ink);border:1px solid var(--border)}\n.btn.pri{background:var(--accent);color:var(--accent-ink);border-color:transparent}\n.btn.sky{background:var(--sky);color:#062430;border-color:transparent}\n.btn.dan{background:var(--danger);color:#fff;border-color:transparent}\n.btn.wide{width:100%}\n.btn:disabled{opacity:.45;cursor:not-allowed}\n.btn.sm{min-height:38px;padding:6px 12px;font-size:.9rem}\n\n.chip{display:inline-block;padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase}\n.chip.les{background:var(--danger-soft);color:var(--danger)}\n.chip.sus{background:var(--warn-soft);color:var(--warn)}\n.chip.ina{background:var(--surface-2);color:var(--muted)}\n.chip.b{background:var(--sky-soft);color:var(--sky)}\n.banner{border-radius:12px;padding:10px 12px;font-size:.92rem}\n.banner.warn{background:var(--warn-soft);color:var(--ink);border:1px solid var(--warn)}\n.banner.err{background:var(--danger-soft);color:var(--ink);border:1px solid var(--danger)}\n.banner.ok{background:var(--sky-soft);color:var(--ink);border:1px solid var(--sky)}\n\n/* Avatars */\n.av{width:44px;height:44px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--sky-soft);color:var(--ink);font-family:var(--display);font-weight:700;font-size:1rem;overflow:hidden;border:3px solid var(--border)}\n.av.g-por{border-color:var(--pos-por)}.av.g-def{border-color:var(--pos-def)}.av.g-med{border-color:var(--pos-med)}.av.g-del{border-color:var(--pos-del)}\n.ps .ab{font-family:var(--display);font-weight:700;letter-spacing:.05em}\n.av img{width:100%;height:100%;object-fit:cover}\n\n/* Player list rows */\n.plist{display:flex;flex-direction:column;gap:6px}\n.prow{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;background:var(--surface-2);border:2px solid transparent;text-align:left;width:100%;min-height:58px}\n.prow.on{border-color:var(--accent);background:var(--surface)}\n.prow .meta{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:3px}\n.prow .nm{font-weight:700;overflow-wrap:anywhere}\n.prow .ps{font-size:.82rem;color:var(--muted)}\n.tick{width:26px;height:26px;border-radius:8px;border:2px solid var(--border);display:grid;place-items:center;flex:none;font-weight:800}\n.prow.on .tick{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n\n/* Pitch */\n.pitch{position:relative;width:100%;max-width:440px;margin:0 auto;aspect-ratio:68/100;border-radius:12px;overflow:hidden;\n  background:repeating-linear-gradient(180deg,var(--pitch) 0 10%,var(--pitch-2) 10% 20%);touch-action:pan-y pinch-zoom}\n.pitch.drag-on{touch-action:none}\n.pitch .ln{position:absolute;border:2px solid var(--line);pointer-events:none}\n.tok{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:2px;width:22%;background:none;border:0;padding:0;color:#fff}\n.tok .av{width:48px;height:48px;border-color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35)}\n.tok .av.g-por{border-color:var(--pos-por)}.tok .av.g-def{border-color:var(--pos-def)}.tok .av.g-med{border-color:var(--pos-med)}.tok .av.g-del{border-color:var(--pos-del)}\n.tok .av.empty{background:rgba(255,255,255,.18);color:#fff;border-style:dashed}\n.tok .lb{font-size:.72rem;font-weight:700;line-height:1.1;text-align:center;text-shadow:0 1px 2px rgba(0,0,0,.7);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.tok .code{font-family:var(--display);font-size:.7rem;letter-spacing:.06em;background:rgba(0,0,0,.35);padding:0 5px;border-radius:4px}\n.tok .cards{position:absolute;top:-2px;right:14%;display:flex;gap:2px}\n.tok .pie{position:absolute;top:-4px;left:16%;z-index:2;min-width:18px;height:18px;border-radius:9px;background:#fff;color:#0b2540;font:800 .66rem/18px var(--display);text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.4)}\n.tok .pie.mal{background:#ffb020}\n.card-y,.card-r{width:9px;height:13px;border-radius:2px;display:inline-block}\n.card-y{background:var(--yellow)}.card-r{background:var(--red)}\n.tok.drag .av{outline:3px solid var(--sky)}\n\n/* Live */\n.clock{display:flex;flex-direction:column;align-items:center;gap:4px}\n.clock .t{font-family:var(--display);font-weight:800;font-size:3.4rem;line-height:1;font-variant-numeric:tabular-nums}\n.clock .p{font-family:var(--display);font-size:1rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}\n.quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.quick .btn{min-height:58px;padding:6px}\n.bench{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}\n.bench button{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;width:74px;background:none;border:0;padding:4px;color:var(--ink)}\n.bench .lb{font-size:.75rem;font-weight:600;text-align:center;line-height:1.1;max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.bench .out{opacity:.45}\n.tl{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}\n.tl li{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:var(--surface-2)}\n.tl .m{font-family:var(--display);font-weight:700;font-size:1.1rem;width:44px;flex:none;font-variant-numeric:tabular-nums}\n.tl .d{flex:1;min-width:0;overflow-wrap:anywhere}\n.tl .d small{display:block;color:var(--muted);font-size:.78rem}\n.tl li.x{opacity:.45;text-decoration:line-through}\n.tl li.pend{border-left:4px solid var(--warn)}\n.ico{width:28px;flex:none;text-align:center;font-weight:800;font-family:var(--display)}\n\n/* Tabs */\nnav.tabs{position:fixed;left:0;right:0;bottom:0;z-index:25;background:var(--surface);border-top:1px solid var(--border);\n  padding-bottom:env(safe-area-inset-bottom,0px);padding-left:max(8px,env(safe-area-inset-left,0px));padding-right:max(8px,env(safe-area-inset-right,0px))}\nnav.tabs .in{max-width:760px;margin:0 auto;display:flex}\nnav.tabs button{flex:1;min-width:0;min-height:60px;background:none;border:0;font-family:var(--display);font-weight:700;font-size:.92rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-top:3px solid transparent}\nnav.tabs button.on{color:var(--accent);border-top-color:var(--accent)}\n\n/* Sheet */\n.scrim{position:fixed;inset:0;background:rgba(5,20,15,.55);z-index:40;display:flex;align-items:flex-end;justify-content:center}\n.sheet{background:var(--surface);width:100%;max-width:560px;max-height:88%;overflow:auto;border-radius:18px 18px 0 0;\n  padding-block:16px calc(16px + env(safe-area-inset-bottom,0px));padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:12px}\n.sheet .acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.sheet .acts .btn{min-height:60px}\n.minbox{display:flex;align-items:center;gap:8px}\n.minbox input{width:84px;text-align:center;font-family:var(--display);font-size:1.6rem;font-weight:700;background:var(--surface-2);border:1px solid var(--border);border-radius:10px;min-height:50px}\n.minbox .btn{min-width:50px;padding:0}\n.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:50;background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:12px;font-weight:600;max-width:90%;text-align:center}\n.tbl{overflow-x:auto}\n.tl li.wr{flex-wrap:wrap}\n.reacs{display:flex;flex-wrap:wrap;gap:4px;flex-basis:100%;padding-left:82px}\n@media (max-width:360px){.reacs{padding-left:0}}\n.reac{min-height:34px;min-width:44px;padding:2px 8px;border-radius:999px;border:1px solid var(--border);background:var(--surface);font-size:1rem;display:inline-flex;align-items:center;gap:4px}\n.reac b{font-size:.75rem;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}\n.reac.on{border-color:var(--accent);background:var(--sky-soft)}\n.reac:disabled:not(.on){opacity:.55}\n.animo{font-size:1.15rem;min-height:56px}\n.animo.pop{transform:scale(1.04);transition:transform .12s}\n.aplr{display:block;color:var(--muted);font-size:.78rem}\n.av.mvp{width:110px;height:110px;border-color:var(--yellow);border-width:4px}\n.escrow{display:flex;align-items:center;gap:6px;text-transform:none;letter-spacing:0;font-weight:500}\n.escrow .crest{margin:0}\n.lnk{background:none;border:0;padding:4px 2px;color:var(--muted);font-size:.78rem;text-decoration:underline;text-underline-offset:2px;min-height:28px}\n.escgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;max-height:52vh;overflow:auto}\n.escgrid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:12px;background:var(--surface-2);border:2px solid transparent;font-size:.72rem;font-weight:600;line-height:1.1;min-height:92px}\n.escgrid button.on{border-color:var(--accent);background:var(--surface)}\n.escgrid img,.escgrid svg{width:44px;height:44px;object-fit:contain}\n.ihd{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;padding:10px 12px;background:var(--surface-2);border-radius:12px}\n.ihd .t{font-family:var(--display);font-weight:700;font-size:1.1rem;text-transform:uppercase;letter-spacing:.03em;line-height:1.1;overflow-wrap:anywhere}\n.ihd .t.r{text-align:right}\n.ihd .t small{display:block;margin-top:2px;font-family:var(--body);font-size:.66rem;font-weight:600;letter-spacing:.06em;color:var(--muted)}\n.ihd .sc{font-family:var(--display);font-weight:800;font-size:2.3rem;line-height:1}\n.ifacts{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.88rem}\n.ifacts b{font-size:.66rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600;margin-right:5px}\n.alin{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;margin-top:6px}\n.alin .ar{display:grid;grid-template-columns:24px minmax(0,1fr) 22px 34px 24px;align-items:center;gap:4px;padding:5px 2px;border-bottom:1px solid var(--border);font-size:.85rem}\n.alin .ar.h{font-size:.68rem;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:600}\n.alin .ar .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.alin .ar .d{font-family:var(--display);font-weight:700;text-align:center}\n.alin .ar .c{text-align:center;font-variant-numeric:tabular-nums}\n.alin .ar .xi{font-size:.62rem;font-weight:700;color:var(--accent);text-align:center}\n.alin .ar.nj{color:var(--muted)}\n@media (max-width:560px){.alin{grid-template-columns:1fr}.alin>div+div>.ar.h{display:none}}\n.tbl table{border-collapse:collapse;width:100%;font-size:.9rem}\n.tbl th,.tbl td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:center;white-space:nowrap}\n.tbl th:nth-child(2),.tbl td:nth-child(2){text-align:left}\n.tbl th{font-family:var(--display);text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:700}\n.mvpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}\n.mvpgrid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:12px;background:var(--surface-2);border:2px solid transparent;font-size:.78rem;font-weight:600;line-height:1.1}\n.mvpgrid button.on{border-color:var(--yellow);background:var(--surface)}\n.mvpgrid .av{width:56px;height:56px}\n.steps{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}\n.steps li{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--surface-2);border-radius:10px;font-size:.92rem}\n.empty-state{text-align:center;padding:20px 8px;color:var(--muted)}\n.kvs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n@media (max-width:420px){.kvs{grid-template-columns:1fr}}\n.kv{display:flex;flex-direction:column;gap:2px;padding:8px 10px;background:var(--surface-2);border-radius:10px;min-width:0}\n.kv span{font-size:.74rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-weight:600}\n.kv strong{font-weight:600;white-space:pre-wrap;overflow-wrap:anywhere}\n.fase{display:flex;flex-direction:column;gap:6px;padding-block:8px;border-bottom:1px solid var(--border)}\n.lvl{display:flex;gap:4px}\n.lv{width:40px;height:40px;border-radius:50%;border:2px solid var(--border);background:var(--surface);font-weight:700}\n.lv.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}\n.tin{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);padding:8px 10px}\n.nsel{min-height:44px;border-radius:10px;border:1px solid var(--border);background:var(--surface);padding:0 8px}\n.nbtn{min-width:64px;font-weight:700;font-size:1rem;color:var(--muted)}.nbtn.on{color:var(--ink);font-family:var(--display);font-size:1.3rem;border-color:var(--accent)}\n.ngrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.ngrid .btn{min-height:56px;font-size:1.4rem;font-weight:800;padding:0}\n.star{width:44px;height:44px;border-radius:50%;border:2px solid var(--border);background:var(--surface);font-size:1.2rem;color:var(--muted);flex:none}\n.star.on{background:var(--yellow);border-color:var(--yellow);color:#3a2c00}\n.crest{width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-inline:0 6px}\n.team.r .crest{margin-inline:6px 0}\n.thm{background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:999px;min-width:40px;min-height:32px;font-size:1rem}\n.pill.test{background:var(--sky);color:#062430}\n.tok .mins{position:absolute;top:-4px;left:12%;background:rgba(0,0,0,.6);color:#fff;font-size:.66rem;font-weight:700;padding:0 4px;border-radius:6px;font-variant-numeric:tabular-nums}\n.bench .mn{font-size:.7rem;color:var(--muted);font-variant-numeric:tabular-nums}\n.clock.over .t{color:var(--danger)}\n.chk{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}\n.chk li{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:var(--surface-2);font-size:.92rem}\n.chk .i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-weight:800;flex:none;font-size:.8rem}\n.chk .ok .i{background:var(--ok);color:#fff}.chk .no .i{background:var(--warn);color:#2b1d00}\n.scoreb{display:flex;flex-direction:column;align-items:center;min-width:44px;font-family:var(--display);font-weight:700;font-size:1.1rem;line-height:1;color:var(--accent)}\n.scoreb small{font-size:.7rem;color:var(--muted);font-weight:600}\n.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}\n.seg button{min-height:46px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);font-weight:700}\n.seg button.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}\n.brand{display:flex;align-items:center;gap:12px}\n.brand img{width:64px;height:64px;object-fit:contain}\n.brand .av{width:64px;height:64px}\n.vh{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;clip:rect(0 0 0 0);pointer-events:none}\n.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}\n.gal figure{margin:0;position:relative}\n.gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;display:block}\n.gal .del{position:absolute;top:6px;right:6px;min-height:32px;padding:2px 10px;font-size:.8rem}\n.gal-big img{width:100%;border-radius:12px;display:block}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n";
/* Marco aparte para dibujar el informe con html2canvas (fondo claro, CSS original de PEV) */
function __marcoInforme(){
  return new Promise(res=>{
    const f=window.document.createElement("iframe");f.setAttribute("aria-hidden","true");f.tabIndex=-1;
    f.style.cssText="position:fixed;left:-12000px;top:0;width:800px;height:1200px;border:0;visibility:visible";
    f.srcdoc='<!doctype html><html data-theme="light"><head><meta charset="utf-8"><style>@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;src:url('+new URL("fonts/Archivo-variable.woff2",window.document.baseURI).href+')}</style><style>'+CSS_INFORME.replace(/<\/style/gi,"")+'</style></head><body></body></html>';
    f.onload=()=>res({f,doc:f.contentDocument});window.document.body.appendChild(f);
  });
}
window.SIGE_MOD=window.SIGE_MOD||{};
/** Monta Partido en vivo en `host`. api: {base}. */
window.SIGE_MOD.partido=function(host,api){
  const sr=host.attachShadow({mode:"open"});sr.innerHTML=HTML;
  const body=sr.querySelector(".pv-body");
  const doc={
    getElementById:id=>sr.getElementById(id),
    querySelector:s=>sr.querySelector(s),
    querySelectorAll:s=>sr.querySelectorAll(s),
    addEventListener:(t,f,o)=>(t==="visibilitychange"?window.document:sr).addEventListener(t,f,o),
    createElement:t=>window.document.createElement(t),
    get activeElement(){return sr.activeElement},
    get visibilityState(){return window.document.visibilityState},
    get fonts(){return window.document.fonts},
    documentElement:host,
    head:{appendChild:el=>el.tagName==="SCRIPT"?window.document.head.appendChild(el):sr.appendChild(el)},
    body
  };
  window.__pevDoc=doc;
  window.__pev_ready=new Promise(function(r){window.__pev_setReady=r});window.__pev_claude={use:function(n){return window.__pev_ready.then(function(c){return c.use(n)})}};
  window.blobUrl=function(){return "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"};
  const s=window.document.createElement("script");s.type="module";s.src=api.base+"mod-partido-adapter.js";window.document.head.appendChild(s);
  (function(document){
"use strict";
/* v4.20 · diálogo propio (SIGE.dialogo) con respaldo nativo */
const __dlg=o=>{const N=window.SIGE;if(N&&N.dialogo)return N.dialogo(o);const m=o.modo||"confirmar",x=(o.titulo?o.titulo+"\n\n":"")+(o.texto||"");
  return Promise.resolve(m==="pedir"?window.prompt(x,o.valor||""):m==="avisar"?void window.alert(x):window.confirm(x))};
const __toast=t=>{const N=window.SIGE;if(N&&N.toast)N.toast(t);else __dlg({modo:"avisar",texto:t})};
const __ESQ='<div class="esq" aria-busy="true"><span class="solo-sr">Cargando…</span><i class="esq-b"></i><i class="esq-b"></i><i class="esq-b"></i></div>';
const __ESQS='<section class="sec esq" aria-busy="true"><span class="solo-sr">Cargando…</span><i class="esq-b"></i><i class="esq-b"></i><i class="esq-b"></i></section>';
/* ============ Constantes ============ */
const SHEET_ID = "";
const GS = "Google Sheets";
const TEAM = "Jaguares de Córdoba";const TEAM_C = "Jaguares";
const POSN = {POR:"Portero",LAD:"Lateral derecho",LAI:"Lateral izquierdo",DEF:"Defensa central",MCD:"Mediocampista defensivo",MED:"Mediocampista mixto",MCO:"Mediocampista ofensivo",EDR:"Extremo derecho",EIZ:"Extremo izquierdo",DEL:"Delantero centro"};
const ABBR = Object.fromEntries(Object.entries(POSN).map(([k,v])=>[v,k])); ABBR["Mediocampista"]="MED"; ABBR["Medio defensivo"]="MCD"; ABBR["Medio ofensivo"]="MCO";
const GRP = {POR:"por",DEF:"def",LAD:"def",LAI:"def",MCD:"med",MED:"med",MCO:"med",EDR:"del",EIZ:"del",DEL:"del"};
function ab(pos){return ABBR[pos]||(pos?pos.slice(0,3).toUpperCase():"")}
function posLine(j){return j?ab(j.pos1):""}
const D4 = [["POR",50,90],["LAD",84,72],["DEF",62,76],["DEF",38,76],["LAI",16,72]];
const BASE_FORMS = {
 "4-4-2":[...D4,["EDR",84,48],["MED",61,52],["MED",39,52],["EIZ",16,48],["DEL",61,22],["DEL",39,22]],
 "4-3-3":[...D4,["MCD",50,58],["MED",71,45],["MED",29,45],["EDR",82,23],["DEL",50,17],["EIZ",18,23]],
 "4-2-3-1":[...D4,["MCD",62,58],["MCD",38,58],["EDR",82,36],["MCO",50,38],["EIZ",18,36],["DEL",50,16]],
 "4-1-4-1":[...D4,["MCD",50,60],["EDR",85,42],["MED",62,44],["MED",38,44],["EIZ",15,42],["DEL",50,17]],
 "3-5-2":[["POR",50,90],["DEF",72,76],["DEF",50,78],["DEF",28,76],["LAD",88,50],["MCD",50,58],["MED",67,44],["MED",33,44],["LAI",12,50],["DEL",61,20],["DEL",39,20]],
 "5-3-2":[["POR",50,90],["LAD",88,66],["DEF",70,76],["DEF",50,78],["DEF",30,76],["LAI",12,66],["MED",70,48],["MCD",50,54],["MED",30,48],["DEL",61,22],["DEL",39,22]],
 "4-4-1-1":[...D4,["EDR",84,50],["MED",61,54],["MED",39,54],["EIZ",16,50],["MCO",50,35],["DEL",50,17]],
 "4-1-2-1-2":[...D4,["MCD",50,61],["MED",71,48],["MED",29,48],["MCO",50,36],["DEL",61,18],["DEL",39,18]],
 "4-3-1-2":[...D4,["MED",71,54],["MCD",50,59],["MED",29,54],["MCO",50,37],["DEL",61,18],["DEL",39,18]],
 "4-3-2-1":[...D4,["MED",71,55],["MCD",50,60],["MED",29,55],["MCO",64,36],["MCO",36,36],["DEL",50,17]],
 "4-2-4":[...D4,["MCD",62,55],["MCD",38,55],["EDR",84,27],["DEL",61,19],["DEL",39,19],["EIZ",16,27]],
 "4-5-1":[...D4,["EDR",85,46],["MED",67,51],["MCD",50,57],["MED",33,51],["EIZ",15,46],["DEL",50,18]],
 "3-4-3":[["POR",50,90],["DEF",72,76],["DEF",50,78],["DEF",28,76],["LAD",86,52],["MED",61,55],["MED",39,55],["LAI",14,52],["EDR",80,25],["DEL",50,18],["EIZ",20,25]],
 "3-2-4-1":[["POR",50,90],["DEF",72,76],["DEF",50,78],["DEF",28,76],["MCD",62,61],["MCD",38,61],["EDR",86,37],["MCO",62,39],["MCO",38,39],["EIZ",14,37],["DEL",50,17]],
 "3-4-1-2":[["POR",50,90],["DEF",72,76],["DEF",50,78],["DEF",28,76],["LAD",86,53],["MED",61,56],["MED",39,56],["LAI",14,53],["MCO",50,37],["DEL",61,19],["DEL",39,19]],
 "3-4-2-1":[["POR",50,90],["DEF",72,76],["DEF",50,78],["DEF",28,76],["LAD",86,53],["MED",61,56],["MED",39,56],["LAI",14,53],["MCO",64,36],["MCO",36,36],["DEL",50,17]],
 "3-1-4-2":[["POR",50,90],["DEF",72,77],["DEF",50,79],["DEF",28,77],["MCD",50,63],["LAD",86,47],["MED",62,48],["MED",38,48],["LAI",14,47],["DEL",61,20],["DEL",39,20]],
 "5-4-1":[["POR",50,90],["LAD",88,66],["DEF",70,76],["DEF",50,78],["DEF",30,76],["LAI",12,66],["EDR",84,46],["MED",61,51],["MED",39,51],["EIZ",16,46],["DEL",50,18]],
 "5-2-3":[["POR",50,90],["LAD",88,66],["DEF",70,76],["DEF",50,78],["DEF",30,76],["LAI",12,66],["MED",62,52],["MED",38,52],["EDR",80,26],["DEL",50,18],["EIZ",20,26]]
};
const COMPS_DEFAULT = {"Liga Departamental":18,"Torneo Nacional Difútbol":16,"Torneo":null,"Amistoso":null,"Amistoso interno":null};
const ZONAS_DEFAULT = ["Tobillo","Rodilla","Muslo posterior","Muslo anterior","Aductor","Gemelo","Cadera","Espalda","Hombro","Cabeza","Pie","Otra"];
const FASES=[["of","Organización ofensiva"],["tda","Transición defensa-ataque"],["od","Organización defensiva"],["tad","Transición ataque-defensa"],["bp","Balón parado"]];
const STAFF=[["dt","Director técnico"],["asistentes","Asistente(s)"],["pf","Preparador físico"],["porteros","Entrenador de porteros"],["medico","Médico / fisioterapeuta"],["delegado","Delegado / utilero"]];
const TIPO_TXT = {gol:"Gol",gol_rival:"Gol rival",amarilla:"Amarilla",roja:"Roja",cambio:"Cambio",penal_atajado:"Penal atajado",penal_cometido:"Penal cometido",intercambio:"Intercambio de posiciones",lesion:"Lesión",formacion:"Cambio de formación",nota:"Nota",amon_ct:"Tarjeta cuerpo técnico"};

/* ============ Estado ============ */
const S = {
  db:null, user:null, assets:null, mcp:null, dl:null,
  isOwner:false, canWrite:true, uid:null, ready:false,
  roster:null, fotos:{}, forms:{}, estado:{actual:null}, staff:null, marca:{}, hoja:{test:false,testId:""}, escudos:{lista:[],alias:{}},
  mid:null, match:null, events:[], queue:[],
  view:"vivo", draft:null, dragMode:false, sheetMatches:null,
  online:navigator.onLine, syncing:false, confirmSync:false, syncLog:[]
};
const unsub = {match:null, events:null};

/* ============ Utilidades ============ */
const $ = s => document.querySelector(s);
const SHIELD="M20 1 L38 7 V22 C38 34 30 41 20 45 C10 41 2 34 2 22 V7 Z";
function rivalInitials(name){const stop=new Set(["FC","F.C.","CD","C.D.","CLUB","DE","DEL","LA","LAS","LOS","EL","Y","FÚTBOL","FUTBOL","ESCUELA","DEPORTIVO","SUB"]);
  const w=String(name||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().split(/[\s\-.]+/).filter(x=>x&&!stop.has(x)&&!/^\d/.test(x));
  if(!w.length)return "R";if(w.length===1)return w[0].slice(0,2);return (w[0][0]+w[1][0])}
function rivalHue(name){let h=0;for(const ch of String(name||""))h=(h*31+ch.charCodeAt(0))>>>0;return h%360}
const ESC_STOP=new Set(["FC","F","C","CLUB","CD","DEPORTIVO","ESCUELA","CORPORACION","ASOCIACION"]);
function escKey(s){return String(s||"").split(" · ")[0].normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]+/g," ").trim()}
function escCore(s){return escKey(s).split(" ").filter(w=>w&&!ESC_STOP.has(w)).join(" ")}
function escudoId(name){const E=S.escudos||{};const k=escKey(name);if(!k)return null;const L=E.lista||[];const al=(E.alias||{})[k];if(al==="none")return null;if(al&&L.some(e=>e.id===al))return al;
  let f=L.filter(e=>escKey(e.nombre)===k);if(f.length===1)return f[0].id;const c=escCore(name);if(!c)return null;f=L.filter(e=>escCore(e.nombre)===c);return f.length===1?f[0].id:null}
function rivalCrestIni(name,px){const t=rivalInitials(name),h=rivalHue(name);return `<svg class="crest" width="${px||30}" height="${Math.round((px||30)*46/40)}" viewBox="0 0 40 46" aria-hidden="true"><path d="${SHIELD}" fill="hsl(${h} 42% 36%)" stroke="#fff" stroke-width="2.2"/><text x="20" y="${t.length>1?32:33}" text-anchor="middle" font-family="Archivo, Arial Narrow, Arial, sans-serif" font-weight="800" font-size="${t.length>1?15:18}" fill="#fff">${esc(t)}</text></svg>`}
function rivalCrest(name,px){const eid=escudoId(name);if(eid)return `<img class="crest" src="${blobUrl(eid)}" alt="" style="width:${px||30}px;height:${Math.round((px||30)*46/40)}px">`;
const t=rivalInitials(name),h=rivalHue(name);return `<svg class="crest" width="${px||30}" height="${Math.round((px||30)*46/40)}" viewBox="0 0 40 46" aria-hidden="true"><path d="${SHIELD}" fill="hsl(${h} 42% 36%)" stroke="#fff" stroke-width="2.2"/><path d="M4 17 H36" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><text x="20" y="${t.length>1?32:33}" text-anchor="middle" font-family="Archivo, Arial Narrow, Arial, sans-serif" font-weight="800" font-size="${t.length>1?15:18}" fill="#fff">${esc(t)}</text></svg>`}
function drawRivalCrest(g,name,cx,cy,w){const t=rivalInitials(name),h=rivalHue(name);const sc=w/40;g.save();g.translate(cx-w/2,cy-23*sc);g.scale(sc,sc);const p=new Path2D(SHIELD);g.fillStyle=`hsl(${h} 42% 36%)`;g.fill(p);g.lineWidth=2.2;g.strokeStyle="#fff";g.stroke(p);g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=1.5;g.beginPath();g.moveTo(4,17);g.lineTo(36,17);g.stroke();g.fillStyle="#fff";g.textAlign="center";g.font=`800 ${t.length>1?15:18}px "Archivo", "Arial Narrow", Arial, sans-serif`;g.fillText(t,20,t.length>1?32:33);g.restore()}
const cl = o => o==null?o:JSON.parse(JSON.stringify(o));
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad2 = n => String(n).padStart(2,"0");
const LS = {
  get(k,d){try{const v=localStorage.getItem("pev:"+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem("pev:"+k,JSON.stringify(v))}catch(e){}}
};
function toast(msg){const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function newId(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function microAuto(iso){const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso||""));if(!m)return "";const d=new Date(+m[1],+m[2]-1,+m[3]);d.setDate(d.getDate()-(d.getDay()+6)%7);const n=14+Math.round((d-new Date(2026,10,9))/(7*864e5));return n>=1?String(n):""}
function todayStr(){const d=new Date();return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())}
function dmy(iso){if(!iso)return "";const [y,m,d]=iso.split("-");return d+"/"+m+"/"+y}
function isoFromDmy(s){const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s||"");return m?m[3]+"-"+pad2(m[2])+"-"+pad2(m[1]):todayStr()}
function player(id){return S.roster?.jugadores?.find(j=>j.id===id)}
const PARTIC=new Set(["de","del","la","las","los","y","da","van","von"]);
function cortoAuto(nombre){const w=String(nombre||"").trim().split(/\s+/).filter(Boolean);if(w.length<2)return w[0]||"";
  const ap=w.length>=4?w[w.length-2]:w[1];const i=w.indexOf(ap);const pre=i>0&&PARTIC.has(w[i-1].toLowerCase())?w[i-1]+" ":"";return w[0][0].toUpperCase()+". "+pre+ap}
function corto(id){const o=(S.cortos||{})[id];return o&&o.trim()?o.trim():cortoAuto(player(id)?.nombre||id)}
function shortName(id){const p=player(id);if(!p)return id||"—";const parts=p.nombre.split(" ");return parts.length>=3?parts[0]+" "+parts[parts.length-2]:p.nombre}
function initials(id){const p=player(id);if(!p)return "?";if(p.dorsal)return p.dorsal;const w=p.nombre.split(" ");return (w[0][0]+(w[w.length-2]||w[1]||"")[0]).toUpperCase()}
function fotoUrl(id){const a=S.fotos[id];return a?blobUrl(a):null}
function avatar(id,cls=""){const u=fotoUrl(id);const p=player(id);const g=p?GRP[ab(p.pos1)]:"";return `<span class="av ${g?"g-"+g:""} ${cls}">${u?`<img src="${esc(u)}" alt="">`:esc(initials(id))}</span>`}
function dispChip(p){if(!p)return "";const d=p.disp;if(d==="Lesionado")return '<span class="chip les">Lesionado</span>';if(d==="Suspendido")return '<span class="chip sus">Suspendido</span>';if(d==="Inactivo")return '<span class="chip ina">Inactivo</span>';if(d==="Retirado"||d==="Promovido")return '<span class="chip ina">'+d+'</span>';return ""}
function formsAll(){return Object.assign({},BASE_FORMS,S.forms||{})}
function defaultStaff(){return Object.assign({dt:"Juan Pablo Herazo Sibaja",asistentes:"",pf:"",porteros:"",medico:"",delegado:""},S.staff||{})}
function dorsalPre(id){const p=player(id);return p&&p.dorsal?p.dorsal+" · ":""}
function cierre(){const m=S.match;if(!m.cierre)m.cierre={};const c=m.cierre;c.fases=c.fases||{};c.notas=c.notas||{};c.dest=c.dest||{};c.rpe=c.rpe||{};return c}
/* v4.25.6 · RPE del partido en el Cierre (decisión de Juan, 23/11): va a Stats_Partido!Q; la carga sRPE la calcula la hoja */
const RPE_TXT=["","Muy suave","Suave","Moderado","Algo duro","Duro","Duro","Muy duro","Muy duro","Casi máximo","Máximo"];
function rpeFaltan(fs){const c=cierre();return fs.rows.filter(r=>r.mins>0&&!player(r.id)?.invitado&&!(c.rpe[r.id]>0))}
function saveCierre(now){clearTimeout(S._ct);S._typing=Date.now();const go=()=>{S._ct=null;setMatch({cierre:S.match.cierre})};if(now)go();else S._ct=setTimeout(go,700)}
const REGLAS={"Liga Departamental":{max:7,re:false},"Amistoso":{max:null,re:true},"Amistoso interno":{max:null,re:true},"Torneo Nacional Difútbol":{max:5,re:false}};
function reglasFor(c){return REGLAS[c]||{max:null,re:false}}
function fillDraft(d){if(d.maxCambios===undefined){const rg=reglasFor(d.comp);d.maxCambios=d.editing&&S.match?.maxCambios!==undefined?S.match.maxCambios:rg.max;d.reingreso=d.editing&&S.match?.reingreso!=null?S.match.reingreso:rg.re}const m0=d.editing?S.match:null;if(d.clima==null)d.clima=m0?.clima||"";if(d.temp==null)d.temp=m0?.temp??"";if(d.jornada==null)d.jornada=m0?.jornada||"";if(d.hora==null)d.hora=m0?.hora||"";if(d.lugar==null)d.lugar=m0?.lugar||"";if(!d.staff)d.staff=Object.assign(defaultStaff(),m0?.staff||{});return d}

/* ============ Reloj ============ */
function dur(){return Number(S.match?.duracion)||80}
function half(){return dur()/2}
function clockState(){
  const r=S.match?.reloj||{};const now=Date.now();
  if(r.fin2){const em=endMin();const ep=S.match?.estadoPartido;return {per:3,min:em,secs:em*60,label:ep&&ep.estado!=="Finalizado"?ep.estado:"Final"}}
  if(r.inicio2){const s=Math.max(0,Math.floor((now-r.inicio2)/1000));return {per:2,min:half()+Math.floor(s/60)+1,secs:half()*60+s,label:"2.º tiempo"+(s>half()*60?" · +"+Math.ceil((s-half()*60)/60)+"'":""),over:s>half()*60}}
  if(r.fin1) return {per:1.5,min:half(),secs:half()*60,label:"Entretiempo"};
  if(r.inicio1){const s=Math.max(0,Math.floor((now-r.inicio1)/1000));return {per:1,min:Math.floor(s/60)+1,secs:s,label:"1.er tiempo"+(s>half()*60?" · +"+Math.ceil((s-half()*60)/60)+"'":""),over:s>half()*60}}
  return {per:0,min:0,secs:0,label:"Sin iniciar"};
}
function clockText(){const c=clockState();return pad2(Math.floor(c.secs/60))+":"+pad2(c.secs%60)}
function curPeriod(){const c=clockState();return c.per>=2?2:1}
function curMinute(){const c=clockState();return c.per===0?1:c.min}

/* ============ Eventos y estadísticas ============ */
function allEvents(){
  const map=new Map();S.events.forEach(e=>map.set(e.id,e));
  S.queue.filter(q=>q.mid===S.mid).forEach(q=>{const prev=map.get(q.id);map.set(q.id,Object.assign({},prev||{},q.data,{_pend:true}))});
  return [...map.values()].sort((a,b)=>(a.periodo-b.periodo)||(a.minuto-b.minuto)||(a.ts-b.ts));
}
function activeEvents(){return allEvents().filter(e=>!e.anulado)}
/* v4.22.3 · Abandono: resultado oficial (por defecto 3–0 a favor de quien no abandonó). Las cifras de los jugadores no cambian. */
function oficial(m){m=m||S.match;const ep=m?.estadoPartido;return ep&&ep.estado==="Abandonado"&&ep.oficial&&isFinite(ep.oficial.gf)&&isFinite(ep.oficial.gc)?ep.oficial:null}
const QUIEN_TXT={rival:"Abandono del rival",nuestro:"Abandono de Jaguares"};
function endMin(){const ep=S.match?.estadoPartido;return ep&&ep.estado!=="Finalizado"&&ep.minuto?Math.min(Number(ep.minuto),dur()):dur()}
function estadoTxt(m){const ep=m?.estadoPartido;if(!ep||ep.estado==="Finalizado")return m?.reloj?.fin2?"Finalizado":(m?.reloj?.inicio1?"En juego":"Por jugar");const of=oficial(m);if(of){const cs=computeState(activeEvents())||{gf:0,gc:0};return (QUIEN_TXT[ep.quien]||"Abandonado")+" en el min. "+ep.minuto+(ep.motivo?" por "+ep.motivo.toLowerCase():"")+". Marcador en cancha "+cs.gf+"–"+cs.gc+". Resultado oficial "+of.gf+"–"+of.gc+(ep.nota?" ("+ep.nota+")":"")}return ep.estado+" en el min. "+ep.minuto+(ep.motivo?" por "+ep.motivo.toLowerCase():"")+(ep.nota?" ("+ep.nota+")":"")}
function capMin(e){const h=half(),D=endMin();return e.periodo===1?Math.min(e.minuto,h):Math.max(h,Math.min(e.minuto,D))}

function computeState(evs){
  const m=S.match;if(!m)return null;
  const forms=formsAll();
  let formacion=m.formacion, coords=m.coords||forms[formacion]||BASE_FORMS["4-4-2"];
  let slots=(m.titulares||[]).slice();
  const st={};const ensure=id=>st[id]||(st[id]={tramos:[],open:null,goles:0,asist:0,am:0,ro:0,gr:0,pen:0,lesion:false,notas:[]});
  slots.forEach(id=>{if(id){ensure(id).open=0}});
  let gf=0,gc=0;const timeline=[];
  const gkNow=()=>{const i=coords.findIndex(c=>c[0]==="POR");return i>=0?slots[i]:null};
  for(const e of evs){
    const t=capMin(e);
    if(e.tipo==="gol"){gf++;if(e.jugador){ensure(e.jugador).goles++;if(e.penal)ensure(e.jugador).gp=(ensure(e.jugador).gp||0)+1}if(e.rel)ensure(e.rel).asist++}
    else if(e.tipo==="gol_rival"){gc++;const g=gkNow();if(g)ensure(g).gr++}
    else if(e.tipo==="amarilla"){if(e.jugador)ensure(e.jugador).am++}
    else if(e.tipo==="roja"){if(e.jugador){const s=ensure(e.jugador);s.ro++;if(s.open!==null){s.tramos.push([s.open,t]);s.open=null}const i=slots.indexOf(e.jugador);if(i>=0)slots[i]=null}}
    else if(e.tipo==="cambio"){
      const out=e.jugador,inn=e.rel;
      if(out){const s=ensure(out);if(s.open!==null){s.tramos.push([s.open,t]);s.open=null}}
      if(inn){const s=ensure(inn);if(s.open===null)s.open=t}
      const i=slots.indexOf(out);if(i>=0)slots[i]=inn||null;else if(inn){const k=slots.indexOf(null);if(k>=0)slots[k]=inn}
    }
    else if(e.tipo==="penal_atajado"){const g=e.jugador||gkNow();if(g)ensure(g).pen++}
    else if(e.tipo==="penal_cometido"){if(e.jugador)ensure(e.jugador).pc=(ensure(e.jugador).pc||0)+1}
    else if(e.tipo==="intercambio"){const a=slots.indexOf(e.jugador),b=slots.indexOf(e.rel);if(a>=0&&b>=0){slots[a]=e.rel;slots[b]=e.jugador}}
    else if(e.tipo==="lesion"){if(e.jugador)ensure(e.jugador).lesion=true}
    else if(e.tipo==="formacion"){if(e.formacion){formacion=e.formacion;coords=e.coords||forms[e.formacion]||coords}if(Array.isArray(e.slots))slots=e.slots.slice()}
    if(e.tipo==="nota"&&e.jugador)ensure(e.jugador).notas.push(e.detalle||"");
    timeline.push({e,gf,gc});
  }
  return {formacion,coords,slots,st,gf,gc,timeline};
}

function finalStats(){
  const evs=activeEvents();const cs=computeState(evs);if(!cs)return null;
  const D=endMin();const rows=[];
  const tit=new Set((S.match.titulares||[]).filter(Boolean));
  for(const id of (S.match.convocados||[])){
    const s=cs.st[id]||{tramos:[],open:null,goles:0,asist:0,am:0,ro:0,gr:0,pen:0,notas:[]};
    const tr=s.tramos.slice();if(s.open!==null)tr.push([s.open,D]);
    const mins=tr.reduce((a,[i,o])=>a+Math.max(0,o-i),0);
    let cond=tit.has(id)?"Titular":(tr.length?"Suplente":"Convocado sin jugar");
    let entra="",sale="";
    if(tr.length){entra=cond==="Titular"?"":tr[0][0];const last=tr[tr.length-1][1];sale=last<D?last:""}
    let obs=[];if(tr.length>1)obs.push("Reingreso: "+mins+" min reales en "+tr.length+" tramos");
    if(s.notas?.length)obs.push(s.notas.join(" · "));
    rows.push({id,cond,entra,sale,mins,goles:s.goles,asist:s.asist,am:s.am,ro:s.ro,gr:s.gr,pen:s.pen,lesion:s.lesion,obs:obs.join(" | ")});
  }
  const order={Titular:0,Suplente:1,"Convocado sin jugar":2};
  rows.sort((a,b)=>order[a.cond]-order[b.cond]);
  const of=oficial();return {rows,gf:of?Number(of.gf):cs.gf,gc:of?Number(of.gc):cs.gc,gfC:cs.gf,gcC:cs.gc,oficial:!!of,cs};
}

/* ============ Persistencia ============ */
function cacheLocal(){const c0=S.revMid?LS.get("cache",{})||{}:null;/* en revisión no se guarda como «partido del teléfono» el que se revisa */LS.set("cache",{roster:S.roster,fotos:S.fotos,forms:S.forms,estado:S.estado,mid:c0?c0.mid||null:S.mid,match:c0?c0.match||null:S.match,events:c0?c0.events||[]:S.events,staff:S.staff,marca:S.marca,hoja:S.hoja,cortos:S.cortos,escudos:S.escudos})}
function loadLocal(){const c=LS.get("cache",null);if(c){Object.assign(S,{roster:c.roster||null,fotos:c.fotos||{},forms:c.forms||{},estado:c.estado||{actual:null},mid:c.mid||null,match:c.match||null,events:c.events||[],staff:c.staff||null,marca:c.marca||{},hoja:c.hoja||{test:false,testId:""},cortos:c.cortos||{},escudos:c.escudos||{lista:[],alias:{}}})}S.queue=LS.get("queue",[]);S.draft=LS.get("draft",null)}
function saveQueue(){LS.set("queue",S.queue)}
function saveDraft(){LS.set("draft",S.draft)}

async function writeDoc(path,data,merge){
  if(!S.db)return;
  const ref=S.db.doc(path);
  if(merge){try{await ref.update(data)}catch(e){if(e&&e.code==="invalid_argument")await ref.set(data);else throw e}}
  else await ref.set(data);
}

function addEvent(data){
  if(!S.mid){toast("Primero crea el partido en la pestaña Partido.");return}
  const id=newId("e");
  const ev=Object.assign({id,ts:Date.now(),autor:S.uid||"local",anulado:false},data);
  S.queue.push({id,mid:S.mid,data:ev});saveQueue();buzz();render();flushQueue();
  return ev;
}
function annulEvent(id,val=true){
  const q=S.queue.find(x=>x.id===id&&x.mid===S.mid);
  const base=allEvents().find(e=>e.id===id);if(!base)return;
  const data=Object.assign({},base,{anulado:val});delete data._pend;
  if(q)q.data=data;else S.queue.push({id,mid:S.mid,data});
  saveQueue();render();flushQueue();
}
let flushing=false;
async function flushQueue(){
  if(flushing||!S.db||!S.queue.length)return;flushing=true;
  try{
    for(const q of S.queue.slice()){
      try{await S.db.doc("partidos/"+q.mid+"/eventos/"+q.id).set(q.data);S.queue=S.queue.filter(x=>x!==q);saveQueue()}
      catch(e){if(e&&(e.code==="invalid_argument")){S.canWrite=false;toast("Tu acceso no permite anotar en este partido.");break}break}
    }
  }finally{flushing=false;renderBoard()}
}
window.addEventListener("online",()=>{S.online=true;flushQueue();renderBoard()});
window.addEventListener("offline",()=>{S.online=false;renderBoard()});
setInterval(()=>{if(S.queue.length)flushQueue()},15000);

function subscribeMatch(mid){
  if(unsub.match){unsub.match();unsub.match=null}
  if(unsub.events){unsub.events();unsub.events=null}
  S.mid=mid;
  if(!mid){S.match=null;S.events=[];render();return}
  if(!S.db){render();return}
  unsub.match=S.db.doc("partidos/"+mid).onSnapshot(s=>{if(s.exists){const nd=cl(s.data());if(S.match&&Date.now()-(S._typing||0)<2500){nd.cierre=S.match.cierre;nd.notas=S.match.notas;nd.clima=S.match.clima;nd.temp=S.match.temp}S.match=nd;cacheLocal();render()}},()=>{});
  unsub.events=S.db.collection("partidos/"+mid+"/eventos").onSnapshot(q=>{
    S.events=q.docs.map(d=>cl(d.data()));
    S.queue=S.queue.filter(x=>{const srv=S.events.find(e=>e.id===x.id);return !(srv&&srv.anulado===x.data.anulado&&srv.minuto===x.data.minuto)});
    saveQueue();cacheLocal();render();
  },()=>{});
}

async function setMatch(patch){
  S.match=Object.assign({},S.match||{},patch);cacheLocal();render();
  if(!S.db)return;
  const ref=S.db.doc("partidos/"+S.mid);
  try{await ref.update(patch)}catch(e){
    try{if(e&&e.code==="invalid_argument")await ref.set(S.match);else throw e}catch(e2){toast("Guardado en este teléfono; se enviará al recuperar señal.")}
  }
}

/* ============ v4.26 · Partido en revisión (decisión de Juan, 23/11) ============
   El partido EN VIVO es uno solo para todos (config/estado.actual: asistente, familias, hilo). Además, el DT puede abrir
   en SU teléfono otro partido terminado para hacer Cierre e Informe mientras el siguiente se juega. S.revMid es local:
   no escribe config/estado. Al tocar En vivo o Partido vuelve solo al partido en vivo. */
function liveMid(){return S.estado?.actual||null}
function syncN(m){const sy=m?.sync||{};return ["partidos","stats","eventos","lesiones","sanciones","informe"].filter(k=>sy[k]).length}
function pendientesInforme(){const lm=liveMid();return (S.allMatches||[]).filter(m=>m._id!==lm&&m.reloj?.fin2&&syncN(m)<6).sort((a,b)=>(b.fecha||"").localeCompare(a.fecha||"")||(b.creado||0)-(a.creado||0)).slice(0,6)}
function publicarPendientes(){try{window.localStorage.setItem("sige4:infPend",JSON.stringify({t:Date.now(),l:pendientesInforme().map(m=>({id:m._id,rival:m.rival||"",fecha:m.fecha||""}))}))}catch(e){}}
function revisar(mid){
  const lm=liveMid();
  if(!mid||mid===lm){if(!S.revMid&&S.mid===lm)return;S.revMid=null;const m0=(S.allMatches||[]).find(x=>x._id===lm);if(m0){const c=Object.assign({},m0);delete c._id;S.match=c}else if(!lm)S.match=null;S.events=[];subscribeMatch(lm);return}
  const m=(S.allMatches||[]).find(x=>x._id===mid);
  S.revMid=mid;if(m){const c=Object.assign({},m);delete c._id;S.match=c}S.events=[];subscribeMatch(mid);
}
function revAbrirPendiente(){let id=null;try{id=window.localStorage.getItem("sige4:revAbrir")}catch(e){}if(!id||!S.isOwner||!(S.allMatches||[]).some(m=>m._id===id))return;try{window.localStorage.removeItem("sige4:revAbrir")}catch(e){}S.view="cierre";revisar(id);render();window.scrollTo(0,0)}
window.addEventListener("sige:revisar",()=>revAbrirPendiente());
function revSelector(){
  if(!S.isOwner||S.viewer)return "";
  const lm=liveMid(),pend=pendientesInforme(),live=lm&&(S.allMatches||[]).find(x=>x._id===lm);
  const ops=[];if(lm)ops.push({id:lm,txt:"vs "+((live&&live.rival)||(S.mid===lm&&S.match?.rival)||"partido activo"),sub:live?.reloj?.fin2?"activo · terminado":"en vivo"});
  // Además de los pendientes, los terminados de los dos últimos días (ya en la hoja): para repetir imagen o informe
  const hace2=(()=>{const d=new Date();d.setDate(d.getDate()-2);return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())})();
  const rec=(S.allMatches||[]).filter(m=>m._id!==lm&&m.reloj?.fin2&&syncN(m)===6&&(m.fecha||"")>=hace2&&!pend.includes(m)).sort((a,b)=>(b.creado||0)-(a.creado||0)).slice(0,3);
  pend.forEach(m=>ops.push({id:m._id,txt:"vs "+(m.rival||"Sin rival"),sub:dmy(m.fecha)+" · informe pendiente"}));
  rec.forEach(m=>ops.push({id:m._id,txt:"vs "+(m.rival||"Sin rival"),sub:dmy(m.fecha)+" · en la hoja"}));
  if(ops.length<2&&!S.revMid)return "";
  const cur=S.revMid||lm;
  const ban=S.revMid?`<div class="banner warn">Estás cerrando el partido <strong>vs ${esc(S.match?.rival||"")}</strong>. El partido en vivo${live?" (vs "+esc(live.rival||"")+")":""} sigue igual para todos.<div><button class="btn sm" data-act="revisar" data-id="">Volver al partido en vivo</button></div></div>`:"";
  return `<section class="sec revsel"><h2>Trabajando en</h2><div class="row" style="flex-wrap:wrap;gap:8px">${ops.map(o=>`<button class="btn sm${o.id===cur?" pri":""}" data-act="revisar" data-id="${esc(o.id)}" aria-pressed="${o.id===cur}">${esc(o.txt)}<br><small>${esc(o.sub)}</small></button>`).join("")}</div>${ban}</section>`;
}

/* ============ Google Sheets ============ */
function sheetId(){return S.hoja?.test&&S.hoja.testId?S.hoja.testId:SHEET_ID}
async function gs(tool,input){
  if(!S.mcp)throw {code:"not_granted",message:"Conector no disponible"};
  const r=await S.mcp.callTool(GS,tool,Object.assign({spreadsheetId:sheetId()},input),{cache:false});
  return r.payload;
}
function gsErrorText(e){
  const c=e&&e.code;
  if(c==="needs_reauth")return "Tu conexión con Google Sheets venció. Reconéctala en claude.ai → Configuración → Conectores y vuelve a intentar.";
  if(c==="server_not_connected"||c==="selection_required")return "Esta app necesita tu conector de Google Sheets. Agrégalo en claude.ai → Configuración → Conectores.";
  if(c==="not_in_manifest"||c==="approval_required")return "No se permitió el acceso a Google Sheets. Vuelve a tocar el botón y acepta el permiso.";
  if(c==="not_granted"||c==="capability_disabled")return "Esta vista no puede usar Google Sheets. Ábrela desde claude.ai con tu cuenta.";
  if(c==="server_unavailable")return "Google Sheets no respondió. Revisa la señal e inténtalo de nuevo.";
  return "Error de Google Sheets: "+((e&&e.message)||"sin detalle");
}
async function readRange(range){const p=await gs("get_values",{range});return (p&&p.values)||[]}

async function loadRosterFromSheet(){
  const [a,b,c,d,z,cf,cv]=await Promise.all([
    readRange("Plantilla!A2:C41"),readRange("Plantilla!J2:L41"),readRange("Plantilla!P2:Q41"),readRange("Plantilla!X2:X41"),
    readRange("Listas!N2:N30"),readRange("Config!A29:B40"),readRange("Convocatoria!A5:O44").catch(()=>[])
  ]);
  const jug=[];
  a.forEach((r,i)=>{if(!r||!r[0]||!r[1])return;const lab=r[1];jug.push({id:r[0],nombre:lab.replace(/^P\d+\s*·\s*/,""),dorsal:r[2]||"",pos1:(b[i]||[])[0]||"",pos2:(b[i]||[])[1]||"",pie:(b[i]||[])[2]||"",estado:(c[i]||[])[0]||"",disp:(c[i]||[])[1]||"Disponible",grupo:String((d[i]||[])[0]||"")})});
  (cv||[]).forEach(row=>{const j=jug.find(x=>x.id===row[0]);if(j){j.puntaje=row[12]||"";j.ranking=row[13]||"";j.sugerencia=row[14]||""}});
  const comps={};let duracion=80;
  cf.forEach(r=>{if(!r||!r[0])return;if(/^Duración del partido/.test(r[0]))duracion=Number(r[1])||80});
  const iCup=cf.findIndex(r=>r&&r[0]==="Cupos por competición");
  if(iCup>=0)cf.slice(iCup+1).forEach(r=>{if(r&&r[0]){const n=Number(r[1]);comps[r[0]]=isFinite(n)&&n>0?n:null}});
  const zonas=z.map(r=>r[0]).filter(Boolean);
  (S.roster?.jugadores||[]).filter(j=>j.invitado&&!jug.some(x=>x.id===j.id)).forEach(j=>jug.push(j));
  S.roster={jugadores:jug,comps:Object.keys(comps).length?comps:COMPS_DEFAULT,zonas:zonas.length?zonas:ZONAS_DEFAULT,duracion,actualizado:Date.now()};
  cacheLocal();
  try{await writeDoc("config/plantilla",S.roster)}catch(e){}
}
async function loadSheetMatches(){
  const rows=await readRange("Partidos!A2:N100");
  S.sheetMatches=rows.map((r,i)=>({row:i+2,ptId:r[0],fecha:r[1],comp:r[2],rival:r[3],loc:r[4],micro:r[5],gf:r[6],gc:r[7],dur:r[12],cat:catNorm(r[13])})).filter(m=>m.ptId&&m.rival);
}

/* v4.26.6 · Categoría del torneo (el mismo grupo 2011 juega en categoría 2011 y en 2010). Se guarda en Partidos!N. */
const CATS=["2011","2010","Sub-17"];
function catNorm(v){if(/sub\W*17/i.test(String(v||"")))return "Sub-17";const m=/(20\d\d)/.exec(String(v||""));return m&&CATS.includes(m[1])?m[1]:"2011"}
/* v4.26.6 · Equipo del rival: «Club · Equipo» en la columna Rival (el escudo sale del club) */
function clubDe(n){return String(n||"").split(" · ")[0].trim()}
function eqDe(n){const i=String(n||"").indexOf(" · ");return i<0?"":String(n).slice(i+3).trim()}
function nomRival(d){const c=String(d.rival||"").trim(),e=String(d.eqr||"").trim();return e?c+" · "+e:c}
function eqsDe(club){const k=escKey(club),o=new Set();(S.sheetMatches||[]).forEach(m=>{if(escKey(m.rival)===k&&eqDe(m.rival))o.add(eqDe(m.rival))});return [...o].sort()}
function compCat(m){const c=m.categoria||m.cat;return (m.competicion||m.comp||"")+(c?" · Cat. "+c:"")}
/* ============ Tema ============ */
function themeIcon(){const t=LS.get("theme","auto");return t==="dark"?"☾":t==="light"?"☀":"◐"}
function applyTheme(){const t=LS.get("theme","auto");const el=document.documentElement;if(t==="auto")el.removeAttribute("data-theme");else el.setAttribute("data-theme",t)}
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms||35)}catch(e){}}
function nowMin(){const c=clockState();if(c.per===0)return 0;if(c.per>=3)return endMin();const m=Math.floor(c.secs/60);return c.per<2?Math.min(m,half()):Math.min(m,dur())}
function liveMins(st,id){const s=st.st[id];if(!s)return 0;let t=s.tramos.reduce((a,[i,o])=>a+Math.max(0,o-i),0);if(s.open!==null)t+=Math.max(0,nowMin()-s.open);return t}
function checklist(d){
  const js=S.roster?.jugadores||[];const conv=d.convocados;
  const fresh=S.roster?.actualizado&&(Date.now()-S.roster.actualizado<36*3600*1000);
  const sinDorsal=conv.filter(id=>!player(id)?.dorsal).length;
  const sinFoto=conv.filter(id=>!S.fotos[id]).length;
  const llenos=d.slots.filter(Boolean).length;
  const items=[
   [fresh,fresh?"Plantilla actualizada (lesiones y sanciones al día)":"Recarga la plantilla para tomar lesiones y sanciones recientes"],
   [!!d.rival.trim(),d.rival.trim()?"Rival: "+nomRival(d):"Falta el nombre del rival"],
   [conv.length>0&&(!d.cupo||conv.length<=d.cupo),conv.length?`${conv.length} convocados${d.cupo?" de "+d.cupo:""}`:"Aún no hay convocados"],
   [llenos===d.slots.length,`Alineación: ${llenos} de ${d.slots.length} posiciones`],
   [conv.length>0&&sinDorsal===0,sinDorsal?`${sinDorsal} convocado(s) sin dorsal (Ajustes)`:"Dorsales completos"],
   [conv.length>0&&sinFoto===0,sinFoto?`${sinFoto} convocado(s) sin foto (opcional)`:"Fotos completas"],
   [!S.hoja?.test,S.hoja?.test?"Estás usando la hoja de pruebas":"Escribirá en tu hoja real"]
  ];
  const ok=items.filter(i=>i[0]).length;
  return `<section class="sec"><div class="row" style="justify-content:space-between"><h2>Antes del partido</h2><span class="pill" style="background:var(--surface-2)">${ok} / ${items.length}</span></div><ul class="chk">${items.map(([g,t])=>`<li class="${g?"ok":"no"}"><span class="i">${g?"✓":"!"}</span><span>${esc(t)}</span></li>`).join("")}</ul></section>`;
}

/* ============ Render: marcador ============ */
function renderBoard(){
  const m=S.match;const st=m?computeState(activeEvents()):null;
  const local=m?.localia!=="Visitante";
  const us=TEAM_C,them=m?.rival||"Rival";
  const gf=oficial()?Number(oficial().gf):st?.gf??0,gc=oficial()?Number(oficial().gc):st?.gc??0;
  const pend=S.queue.length+(window.__outboxCount?window.__outboxCount():0);
  const eq=(c,n)=>`<span class="tesc">${c}</span><span class="tn">${esc(n)}</span>`;
  const themH=eq(rivalCrest(them,44),them);
  const usH=eq(S.marca?.logo?`<img class="crest" src="${blobUrl(S.marca.logo)}" alt="">`:rivalCrestIni(us,44),us);
  $("#board").innerHTML=`<div class="board-in">
    <div class="team">${local?usH:themH}</div>
    <div class="score">${local?gf:gc}–${local?gc:gf}<small data-clock>${m?clockText():"--:--"}</small></div>
    <div class="team">${local?themH:usH}</div></div>
    <div class="clockline"><span>${m?esc(compCat(m)+" · "+dmy(m.fecha)+(m.ptId?" · "+m.ptId:"")):"Sin partido activo"}</span>
    ${pend?`<span class="pill sync-wait"><span class="dot"></span>${S.online?"Enviando":"Sin señal"}: ${pend}</span>`:`<span class="pill sync-ok"><span class="dot"></span>${S.db?"Al día":"Solo este teléfono"}</span>`}${S.hoja?.test?'<span class="pill test">Hoja de pruebas</span>':""}<button class="thm" data-act="theme" aria-label="Cambiar entre modo día y noche">${themeIcon()}</button></div>`;
}
function renderTabs(){
  if(S.viewer){$("#tabs").hidden=true;return}
  const tabs=S.isOwner?[["partido","Partido"],["vivo","En vivo"],["cierre","Cierre"],["informe","Informe"],["ajustes","Ajustes"]]:[["vivo","En vivo"]];
  if(!tabs.find(t=>t[0]===S.view))S.view="vivo";
  $("#tabs").hidden=tabs.length<2;
  $("#tabsIn").innerHTML=tabs.map(([k,l])=>`<button data-act="tab" data-v="${k}" class="${S.view===k?"on":""}">${l}</button>`).join("");
  {const c=$("#tabsIn"),on=c.querySelector(".on");if(on&&c.scrollWidth>c.clientWidth)c.scrollLeft=Math.max(0,on.offsetLeft-(c.clientWidth-on.offsetWidth)/2)}
}
function escribiendo(){const ae=document.activeElement;const main=$("#main");if(!ae||!main||!main.contains(ae))return false;
  const tx=ae.tagName==="TEXTAREA"||(ae.tagName==="INPUT"&&!/^(checkbox|radio|button|range|file|submit|color)$/i.test(ae.type||""));
  return tx&&(S._composing||Date.now()-(S._typing||0)<1800)}
function render(){
  renderBoard();renderTabs();
  if(escribiendo()){clearTimeout(S._rt);S._rt=setTimeout(()=>{S._rt=null;render()},700);return}
  clearTimeout(S._rt);S._rt=null;
  const v=S.view;let html="";
  if(S.viewer)html=viewAfic();else if(v==="partido")html=viewPartido();else if(v==="vivo")html=viewVivo();else if(v==="cierre")html=revSelector()+viewCierre();else if(v==="informe")html=revSelector()+viewInforme();else html=viewAjustes();
  const main=$("#main");const y=window.scrollY;const ae=document.activeElement;const fid=ae&&ae.id&&main.contains(ae)?ae.id:null;let ss=null;try{ss=fid&&ae.selectionStart!=null?[ae.selectionStart,ae.selectionEnd]:null}catch(e){}
  main.innerHTML=html;window.scrollTo(0,y);
  if(fid){const n=document.getElementById(fid);if(n){n.focus({preventScroll:true});if(ss)try{n.setSelectionRange(ss[0],ss[1])}catch(e){}}}
  if(v==="partido")bindPitchDrag();
}

/* ============ Vista: Partido (DT) ============ */
function ensureDraft(){
  if(S.draft)return S.draft;
  const m=S.match;
  S.draft=m&&!m.reloj?.inicio1?{fecha:m.fecha,comp:m.competicion,cat:m.categoria||"2011",rival:clubDe(m.rival),eqr:eqDe(m.rival),loc:m.localia,micro:m.micro,dur:m.duracion,cupo:m.cupo,ptId:m.ptId||null,row:m.sheetRow||null,convocados:(m.convocados||[]).slice(),formacion:m.formacion,coords:m.coords||null,slots:(m.titulares||[]).slice(),editing:S.mid}
   :{fecha:todayStr(),comp:"Liga Departamental",cat:LS.get("ultCat","2011"),rival:"",loc:"Local",micro:microAuto(todayStr()),dur:S.roster?.duracion||80,cupo:null,ptId:null,row:null,convocados:[],formacion:"4-4-2",coords:null,slots:Array(11).fill(null),editing:null};
  if(S.draft.cupo==null)S.draft.cupo=cupoFor(S.draft.comp);
  return S.draft;
}
function cupoFor(comp){const c=(S.roster?.comps||COMPS_DEFAULT);return comp in c?c[comp]:null}
function draftCoords(d){return d.coords||formsAll()[d.formacion]||BASE_FORMS["4-4-2"]}

function viewPartido(){
  if(!S.roster)return `<section class="sec"><h2>Plantilla</h2><p class="hint">Carga los jugadores desde tu hoja para armar el partido. Solo se leen ID, dorsal, posiciones, disponibilidad y grupo.</p><button class="btn pri wide" data-act="loadRoster">Cargar plantilla desde la hoja</button></section>`;
  const d=fillDraft(ensureDraft());
  const live=S.match&&S.match.reloj?.inicio1;
  const comps=Object.keys(S.roster.comps||COMPS_DEFAULT);
  const nConv=d.convocados.length;const over=d.cupo&&nConv>d.cupo;
  const sm=S.sheetMatches;
  let html="";
  html+=checklist(d);
  if(live)html+=`<div class="banner ok">Hay un partido en curso${S.match.rival?" vs "+esc(S.match.rival):""}. Puedes preparar el siguiente aquí; se activará al tocar «Activar partido».</div>`;
  html+=`<section class="sec"><div class="row" style="justify-content:space-between"><h2>Datos del partido</h2>${d.editing?'<span class="chip b">Editando</span>':""}</div>
   <div class="row"><button class="btn sm" data-act="loadMatches">${sm?"Actualizar lista de la hoja":"Elegir partido de la hoja"}</button><button class="btn sm" data-act="newDraft">Partido nuevo</button></div>`;
  if(sm){html+=`<label class="f">Partido registrado en la hoja<select id="pickSheet" data-inp="pickSheet"><option value="">Partido nuevo (se crea al sincronizar)</option>${sm.map(m=>`<option value="${m.row}" ${d.row==m.row?"selected":""}>${esc(m.ptId+" · "+m.fecha+" vs "+m.rival)}${m.gf!==undefined&&m.gf!==""?" ("+esc(m.gf)+"-"+esc(m.gc)+")":""}</option>`).join("")}</select></label>`}
  html+=`<div class="grid2">
    <label class="f">Fecha<input type="date" id="f_fecha" data-inp="fecha" value="${esc(d.fecha)}"></label>
    <label class="f">Competición<select id="f_comp" data-inp="comp">${comps.map(c=>`<option ${c===d.comp?"selected":""}>${esc(c)}</option>`).join("")}</select></label>
    <label class="f">Categoría del torneo<select id="f_cat" data-inp="cat">${CATS.map(c=>`<option ${c===(d.cat||"2011")?"selected":""}>${c}</option>`).join("")}</select></label>
    <label class="f">Rival (club)<input id="f_rival" data-inp="rival" value="${esc(d.rival)}" placeholder="Nombre del club rival" autocomplete="off">${(S.escudos?.lista||[]).length?`<span class="escrow"><span id="escMini">${rivalCrest(d.rival,20)}</span><button type="button" class="lnk" data-act="escPick">Cambiar escudo</button></span>`:""}</label>
    <label class="f">Equipo del rival <span class="hint">(opcional)</span><input id="f_eqr" data-inp="eqr" list="eqrL" value="${esc(d.eqr||"")}" placeholder="Ej.: 2011 Evolución, Sede Norte" autocomplete="off" maxlength="40"><datalist id="eqrL">${eqsDe(d.rival).map(x=>`<option value="${esc(x)}">`).join("")}</datalist></label>
    <label class="f">Localía<select id="f_loc" data-inp="loc">${["Local","Visitante","Neutral"].map(c=>`<option ${c===d.loc?"selected":""}>${c}</option>`).join("")}</select></label>
    <label class="f">Micro #<input id="f_micro" data-inp="micro" inputmode="numeric" value="${esc(d.micro)}"></label>
    <label class="f">Duración (min)<select id="f_dur" data-inp="dur">${[80,70,60,90].map(n=>`<option ${Number(d.dur)===n?"selected":""}>${n}</option>`).join("")}</select></label>
    <label class="f">Cupo de convocados<input id="f_cupo" data-inp="cupo" inputmode="numeric" value="${d.cupo??""}" placeholder="Sin tope"></label>
    <label class="f">Cambios máximos<input id="f_maxc" data-inp="maxCambios" inputmode="numeric" value="${d.maxCambios??""}" placeholder="Sin límite"></label>
    <label class="f">Reingreso de jugadores<select id="f_rein" data-inp="reingreso"><option value="no" ${!d.reingreso?"selected":""}>No permitido</option><option value="si" ${d.reingreso?"selected":""}>Permitido</option></select></label>
    <label class="f">Clima<select id="f_clima" data-inp="clima">${["","Soleado","Parcialmente nublado","Nublado","Lluvia ligera","Lluvia fuerte","Tormenta eléctrica","Calor intenso"].map(c=>`<option value="${c}" ${d.clima===c?"selected":""}>${c||"Sin registrar"}</option>`).join("")}</select></label>
    <label class="f">Temperatura (°C)<input id="f_temp" data-inp="temp" inputmode="numeric" value="${esc(d.temp)}" placeholder="Ej. 31"></label>
    <label class="f">Jornada<input id="f_jor" data-inp="jornada" inputmode="numeric" value="${esc(d.jornada)}"></label>
    <label class="f">Hora<input type="time" id="f_hora" data-inp="hora" value="${esc(d.hora)}"></label>
    <label class="f" style="grid-column:1/-1">Lugar<input id="f_lugar" data-inp="lugar" value="${esc(d.lugar)}" placeholder="Cancha o estadio"></label>
  </div></section>`;
  html+=`<section class="sec"><h2>Cuerpo técnico presente</h2><p class="hint">Viene de Ajustes; cambia solo lo de este partido.</p><div class="grid2">${STAFF.map(([k,l])=>`<label class="f">${l}<input id="st_${k}" data-inp="st_${k}" value="${esc(d.staff[k]||"")}"></label>`).join("")}</div></section>`;
  // Convocatoria
  const groups=[...new Set(S.roster.jugadores.map(j=>String(j.grupo||"")))].sort((a,b)=>(a==="Invitado")-(b==="Invitado")||a.localeCompare(b));
  html+=`<section class="sec"><div class="row" style="justify-content:space-between"><h2>Convocatoria</h2><span class="pill num" style="background:${over?"var(--danger)":"var(--surface-2)"};color:${over?"var(--on-danger)":"var(--ink)"}">${nConv}${d.cupo?" / "+d.cupo:" · sin tope"}</span></div>
   ${over?`<div class="banner err">Hay ${nConv-d.cupo} convocado(s) por encima del cupo de ${esc(d.comp)}.</div>`:""}
   <p class="hint">Toca para convocar. Lesionados y suspendidos aparecen marcados. El número verde es el puntaje (0-100) y el ranking de tu pestaña Convocatoria; la decisión es tuya.</p>`;
  html+=jlHtml("conv",S.roster.jugadores.filter(j=>!["Inactivo","Retirado","Promovido"].includes(j.estado)),j=>{const on=d.convocados.includes(j.id);return `<button class="prow ${on?"on":""}" data-act="conv" data-id="${j.id}">${avatar(j.id)}<span class="meta"><span class="nm">${esc(j.nombre)}</span><span class="ps"><span class="ab">${esc(posLine(j)||"Sin posición")}</span></span></span>${dispChip(j)}${j.puntaje?`<span class="scoreb" title="Puntaje de convocatoria">${esc(j.puntaje)}<small>#${esc(j.ranking)}</small></span>`:""}<span class="tick">${on?"✓":""}</span></button>`},{grupos:groups.length>1?2:1,guardar:true});
  html+=`<div class="row"><button class="btn sm" data-act="invAdd" data-to="draft">+ Agregar jugador invitado</button>${S.roster.jugadores.some(j=>j.invitado)?'<button type="button" class="lnk" data-act="invList">Editar invitados</button>':""}</div><p class="hint">Para jugadores de otra categoría: se registran sus minutos, goles, asistencias y tarjetas en el informe, sin mezclarse con las estadísticas de la plantilla en tu hoja.</p>`;

  html+=`</section>`;
  // Alineación
  const fa=formsAll();const coords=draftCoords(d);
  html+=`<section class="sec"><h2>Alineación</h2>
   <div class="row"><label class="f" style="flex:1">Formación<select id="f_form" data-inp="formacion">${Object.keys(fa).map(k=>`<option ${k===d.formacion?"selected":""}>${esc(k)}</option>`).join("")}</select></label></div>
   ${pitchHtml(coords,d.slots,{mode:"setup"})}
   <div class="row"><button class="btn sm ${S.dragMode?"sky":""}" data-act="toggleDrag">${S.dragMode?"Terminar ajuste":"Ajustar posiciones"}</button>
   ${d.coords?'<button class="btn sm" data-act="resetCoords">Restablecer formación</button>':""}
   <button class="btn sm" data-act="saveForm">Guardar como formación propia</button></div>
   <p class="hint">${S.dragMode?"Arrastra los círculos para mover cada posición.":"Toca una posición para elegir al titular. Primero aparecen los jugadores de esa posición."}</p>${(()=>{const cs=draftCoords(d),m=d.slots.map((id,k)=>id&&pieChoca(player(id),cs[k])?`${shortName(id)} (${PIE_TXT[pieDe(player(id))].toLowerCase()}) en la banda ${bandaDe(cs[k])==="Z"?"izquierda":"derecha"}`:"").filter(Boolean);return m.length?`<p class="hint">🦶 Sugerencia: ${esc(m.join(" · "))}.</p>`:""})()}
   <h3>Suplentes</h3><div class="row">${d.convocados.filter(id=>!d.slots.includes(id)).map(id=>`<span class="row" style="gap:6px">${avatar(id)}<span>${esc(shortName(id))}</span></span>`).join("")||'<span class="hint">Los convocados que no estén en la cancha quedan como suplentes.</span>'}</div>
  </section>
  <button class="btn pri wide" data-act="saveMatch">${d.editing?"Guardar cambios del partido":"Activar partido"}</button>`;
  return html;
}

function pitchHtml(coords,slots,opt){
  const lines=`<span class="ln" style="inset:3% 4%"></span><span class="ln" style="left:4%;right:4%;top:50%;height:0;border-width:2px 0 0"></span>
   <span class="ln" style="left:50%;top:50%;width:26%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%)"></span>
   <span class="ln" style="left:24%;right:24%;top:3%;height:14%;border-top:0"></span><span class="ln" style="left:24%;right:24%;bottom:3%;height:14%;border-bottom:0"></span>
   <span class="ln" style="left:38%;right:38%;bottom:3%;height:5%;border-bottom:0"></span><span class="ln" style="left:38%;right:38%;top:3%;height:5%;border-top:0"></span>`;
  const st=opt.state;
  const toks=coords.map((c,i)=>{const id=slots[i];const p=id?player(id):null;
    let cards="";if(st&&id&&st.st[id]){const s=st.st[id];cards=`<span class="cards">${s.am?'<i class="card-y"></i>':""}${s.am>1||s.ro?'<i class="card-r"></i>':""}</span>`}
    const act=opt.mode==="setup"?"slot":(opt.mode==="view"?"":"onfield");
    return `<button class="tok" data-act="${act}" data-i="${i}" data-id="${id||""}" style="left:${c[1]}%;top:${c[2]}%">${cards}${st&&id?`<span class="mins">${liveMins(st,id)}'</span>`:""}${id&&pieDe(p)?`<span class="pie${pieChoca(p,c)?" mal":""}" title="${PIE_TXT[pieDe(p)]}">${pieDe(p)}</span>`:""}${id?avatar(id):`<span class="av empty">+</span>`}<span class="lb">${p?(p.dorsal?esc(p.dorsal)+" · ":"")+esc(shortName(id)):'<span class="code">'+esc(c[0])+"</span>"}</span></button>`}).join("");
  return `<div class="pitch${S.dragMode?" drag-on":""}" id="pitch">${lines}${toks}</div>`;
}

function bindPitchDrag(){
  const pitch=$("#pitch");if(!pitch||!S.dragMode)return;
  let drag=null;
  pitch.addEventListener("pointerdown",ev=>{const t=ev.target.closest(".tok");if(!t)return;ev.preventDefault();drag={el:t,i:Number(t.dataset.i)};t.classList.add("drag");t.setPointerCapture(ev.pointerId)});
  pitch.addEventListener("pointermove",ev=>{if(!drag)return;const r=pitch.getBoundingClientRect();const x=Math.max(6,Math.min(94,(ev.clientX-r.left)/r.width*100));const y=Math.max(6,Math.min(94,(ev.clientY-r.top)/r.height*100));drag.el.style.left=x+"%";drag.el.style.top=y+"%";drag.x=x;drag.y=y});
  const end=()=>{if(!drag)return;const d=S.draft;if(drag.x!=null){const c=draftCoords(d).map(a=>a.slice());c[drag.i][1]=Math.round(drag.x);c[drag.i][2]=Math.round(drag.y);d.coords=c;saveDraft()}drag.el.classList.remove("drag");drag=null};
  pitch.addEventListener("pointerup",end);pitch.addEventListener("pointercancel",end);
}

/* Pierna hábil (Plantilla!L): Z zurdo, D diestro, A ambas. Banda según la posición en la cancha. */
function pieDe(p){const v=String(p&&p.pie||"").toLowerCase();return /amb/.test(v)?"A":/izq|zurd/.test(v)?"Z":/der|dies/.test(v)?"D":""}
const PIE_TXT={Z:"Zurdo",D:"Diestro",A:"Ambidiestro"};
function bandaDe(c){return !c?"":c[1]>=66?"D":c[1]<=34?"Z":""}
function pieChoca(p,c){const f=pieDe(p),b=bandaDe(c);return !!(f&&b&&f!=="A"&&f!==b)}
/* v4.24.1 · listas de jugadores: orden (Posición · Nombre · Dorsal, recordado) y buscador sin tildes ni mayúsculas */
const JL={},JL_LIN=["Porteros","Defensas","Mediocampistas","Delanteros","Sin posición"],JL_ORD=[["pos","Posición"],["nom","Nombre"],["dor","Dorsal"]];
const jlSin=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
const jlModo=()=>{const v=LS.get("ordenJug","pos");return v==="nom"||v==="dor"?v:"pos"};
const jlLin=j=>{const g=GRP[ab(j.pos1)];return g==="por"?0:g==="def"?1:g==="med"?2:g==="del"?3:4};
const jlDor=j=>{const n=parseInt(j.dorsal,10);return n>=0?n:1e9};
function jlOrden(l,modo,primero){
  const pd=(a,b)=>jlDor(a)-jlDor(b)||String(a.nombre).localeCompare(b.nombre,"es"),nm=(a,b)=>String(a.nombre).localeCompare(b.nombre,"es")||jlDor(a)-jlDor(b);
  const rk=j=>{const k=jlLin(j);return k===primero?-1:k};
  return l.slice().sort(modo==="pos"?(a,b)=>rk(a)-rk(b)||pd(a,b):modo==="nom"?nm:pd)}
function jlBloque(l,modo,primero,f){
  const o=jlOrden(l,modo,primero);if(modo!=="pos"||!o.length)return '<div class="plist">'+o.map(f).join("")+'</div>';
  let h="",ult=-2;o.forEach(j=>{const k=jlLin(j);if(k!==ult){if(ult>-2)h+="</div>";h+='<h4 class="jl-t">'+JL_LIN[k]+'</h4><div class="plist">';ult=k}h+=f(j)});return h+"</div>"}
function jlCuerpo(ctx){
  const o=JL[ctx];if(!o)return"";const q=jlSin(o.q),modo=jlModo(),l=o.items.filter(j=>!q||jlSin(j.nombre).includes(q));
  if(!l.length)return '<p class="hint" role="status">'+(q?"Ningún jugador coincide con «"+esc(o.q)+"».":"No hay jugadores.")+'</p>';
  if(!o.grupos)return jlBloque(l,modo,o.primero,o.fila);
  const gs=[...new Set(l.map(j=>String(j.grupo||"")))].sort((a,b)=>(a==="Invitado")-(b==="Invitado")||a.localeCompare(b));
  return gs.map(g=>(o.grupos>1?'<h3>'+esc(g==="Invitado"?"Invitados de otra categoría":/^[AB]$/.test(g)?"Grupo "+g:(g||"Sin grupo"))+'</h3>':"")+jlBloque(l.filter(j=>String(j.grupo||"")===g),modo,o.primero,o.fila)).join("")}
function jlHtml(ctx,items,fila,opt={}){
  const o=JL[ctx]=Object.assign(JL[ctx]||{q:""},{items,fila,grupos:opt.grupos||0,primero:opt.primero});if(!opt.guardar)o.q="";const modo=jlModo();
  return '<div class="jl" data-jl="'+ctx+'"><div class="jl-bar"><span class="jl-et">Ordenar por</span><div class="seg" role="group" aria-label="Ordenar por">'
   +JL_ORD.map(([k,t])=>'<button type="button" class="'+(k===modo?"on":"")+'" data-act="ordJug" data-v="'+k+'" aria-pressed="'+(k===modo)+'">'+t+'</button>').join("")+'</div>'
   +'<div class="jl-q"><input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" data-inp="jlq" aria-label="Buscar jugador por nombre" placeholder="Buscar jugador" value="'+esc(o.q)+'"><button type="button" class="jl-x" data-act="jlClr" aria-label="Limpiar búsqueda"'+(o.q?"":" hidden")+'>×</button></div></div>'
   +'<div class="jl-c" aria-live="polite">'+jlCuerpo(ctx)+'</div></div>'}
function jlRefrescar(w){document.querySelectorAll("[data-jl]").forEach(x=>{if(w&&x!==w)return;const o=JL[x.dataset.jl],m=jlModo();x.querySelectorAll('[data-act="ordJug"]').forEach(b=>{const on=b.dataset.v===m;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  const c=x.querySelector(".jl-c");if(c)c.innerHTML=jlCuerpo(x.dataset.jl);const b=x.querySelector(".jl-x");if(b)b.hidden=!(o&&o.q)})}
function candidatesFor(code,pool,coord){
  const pos=POSN[code];
  const rank=j=>{let r=j.pos1===pos?0:(j.pos2===pos?1:2);if(j.disp&&j.disp!=="Disponible")r+=3;if(coord&&pieChoca(j,coord))r+=0.5;return r};
  return pool.map(id=>player(id)).filter(j=>j&&j.estado!=="Retirado"&&j.estado!=="Promovido").sort((a,b)=>rank(a)-rank(b)||a.nombre.localeCompare(b.nombre));
}
function openSlotPicker(i){
  const d=S.draft;const cc=draftCoords(d)[i],code=cc[0];
  const pool=d.convocados.length?d.convocados:S.roster.jugadores.map(j=>j.id);
  const list=candidatesFor(code,pool,cc);const pos=POSN[code],bd=bandaDe(cc);
  sheet(`<h3>${esc(pos)} (${esc(code)})</h3>${bd?`<p class="hint">Banda ${bd==="Z"?"izquierda: primero los zurdos":"derecha: primero los diestros"}.</p>`:""}
   ${jlHtml("slot",list,j=>{const tag=j.pos1===pos?"Principal":(j.pos2===pos?"Alternativa":"");const inSlot=d.slots.indexOf(j.id);
    return `<button class="prow ${d.slots[i]===j.id?"on":""}" data-act="pickSlot" data-i="${i}" data-id="${j.id}">${avatar(j.id)}<span class="meta"><span class="nm">${esc(j.nombre)}</span><span class="ps"><span class="ab">${esc(posLine(j))}</span>${tag?" · "+tag:""}${pieDe(j)?" · "+PIE_TXT[pieDe(j)]:""}${pieChoca(j,cc)?' · <b style="color:#b26a00">perfil contrario a la banda</b>':""}${inSlot>=0&&inSlot!==i?" · ya está en la cancha":""}</span></span>${dispChip(j)}</button>`},{primero:jlLin({pos1:pos})})}
   <div class="row"><button class="btn wide" data-act="pickSlot" data-i="${i}" data-id="">Dejar vacía</button><button class="btn wide" data-act="close">Cancelar</button></div>`);
}

async function saveMatch(){
  const d=S.draft;
  if(!d.rival.trim()){toast("Escribe el nombre del rival.");return}
  const titulares=d.slots.slice();
  const conv=d.convocados.slice();titulares.forEach(id=>{if(id&&!conv.includes(id))conv.push(id)});
  LS.set("ultCat",d.cat||"2011");
  const data={fecha:d.fecha,competicion:d.comp,categoria:d.cat||"2011",rival:nomRival(d),localia:d.loc,micro:d.micro,duracion:Number(d.dur)||80,cupo:d.cupo?Number(d.cupo):null,
    ptId:d.ptId||null,sheetRow:d.row||null,convocados:conv,titulares,formacion:d.formacion,coords:d.coords||null,clima:d.clima||"",temp:d.temp===""?"":Number(d.temp)||d.temp,maxCambios:d.maxCambios??null,reingreso:!!d.reingreso,jornada:d.jornada||"",hora:d.hora||"",lugar:d.lugar||"",staff:d.staff||defaultStaff()};
  let mid=d.editing;
  if(!mid){mid=newId("m");Object.assign(data,{reloj:{},mvp:null,notas:"",sync:{},creado:Date.now()})}
  S.mid=mid;S.match=Object.assign({},mid===d.editing?S.match:{},data);
  if(!d.editing){S.events=[]}
  S.draft=null;saveDraft();cacheLocal();
  try{
    await writeDoc("partidos/"+mid,S.match);
    S.estado={actual:mid};await writeDoc("config/estado",S.estado);
  }catch(e){toast("Guardado en este teléfono; se enviará al recuperar señal.")}
  subscribeMatch(mid);S.view="vivo";render();toast("Partido listo.");
}

/* ============ Vista: En vivo ============ */
/* ============ Aplausos de los padres ============ */
const APL=[["aplauso","👏"],["fuego","🔥"],["fuerza","💪"],["corazon","❤️"],["balon","⚽"]];
const APL_EV={gol:1,penal_atajado:1,cambio:1};
function aplLocal(){return typeof window.__aplausosLocal==="function"?window.__aplausosLocal(S.aplausos?.generado):{ev:{},animo:0}}
function aplDe(eid,loc){const a=Object.assign({},(S.aplausos?.ev||{})[eid]||{});const l=(loc||aplLocal()).ev[eid]||{};for(const k in l)a[k]=(a[k]||0)+l[k];return a}
function aplTotal(){const loc=aplLocal();let n=(S.aplausos?.animo||0)+loc.animo;const ids=new Set(Object.keys(S.aplausos?.ev||{}).concat(Object.keys(loc.ev)));ids.forEach(id=>{const a=aplDe(id,loc);for(const k in a)n+=a[k]});return n}
function aplResumen(eid){const a=aplDe(eid);const t=APL.filter(([k])=>a[k]).map(([k,e])=>e+" "+a[k]);return t.length?`<small class="aplr">${t.join(" · ")}</small>`:""}

/* ============ Vista: padres y aficionados (solo lectura) ============ */
function viewAfic(){
  const salir=`<button class="lnk" data-act="salirAfic" style="align-self:center">Salir</button>`;
  if(!S.match)return `<section class="sec empty-state"><h2>No hay partido en curso</h2><p class="hint">Cuando el entrenador active el partido, lo verás aquí minuto a minuto. La página se actualiza sola.</p></section>${salir}`;
  const m=S.match;const st=computeState(activeEvents());const c=clockState();
  const onField=new Set(st.slots.filter(Boolean));const bench=(m.convocados||[]).filter(id=>!onField.has(id));
  const evs=activeEvents().filter(e=>e.tipo!=="formacion").slice().reverse();
  const info=[compCat(m),m.fecha?dmy(m.fecha):"",m.hora,m.lugar].filter(Boolean).join(" · ");
  const on=!!S.aplausos?.on;const mis=LS.get("misReac",{});const loc=aplLocal();
  const fila=e=>{const re=on&&APL_EV[e.tipo];let h=`<li class="${re?"wr":""}"><span class="m">${esc(e.minuto)}'</span><span class="ico">${evIcon(e)}</span><span class="d">${evText(e)}</span>`;
    if(re){const a=aplDe(e.id,loc);h+=`<span class="reacs">${APL.map(([k,em])=>`<button class="reac ${mis[e.id]===k?"on":""}" data-act="reac" data-id="${esc(e.id)}" data-t="${k}" ${mis[e.id]?"disabled":""} aria-label="${k}">${em}${a[k]?`<b>${a[k]}</b>`:""}</button>`).join("")}</span>`}
    return h+`</li>`};
  return `<section class="sec"><div class="clock ${c.over?"over":""}"><span class="t num" data-clock>${clockText()}</span><span class="p" data-clocklabel>${esc(c.label)}</span></div>${info?`<p class="hint" style="text-align:center">${esc(info)}</p>`:""}
   ${on?`<button class="btn pri wide animo" data-act="animo">¡Vamos Jaguares! 👏</button><p class="hint" style="text-align:center"><strong class="num" id="aplTot">${aplTotal().toLocaleString("es-CO")}</strong> aplausos para el equipo</p>`:""}</section>
  <section class="sec"><h3>Minuto a minuto</h3>${evs.length?`<ul class="tl">${evs.map(fila).join("")}</ul>`:'<p class="hint">Aquí aparecerán los goles, tarjetas y cambios.</p>'}</section>
  ${m.mvp&&m.reloj?.fin2?`<section class="sec" style="align-items:center;text-align:center"><h3>Jugador del partido</h3>${avatar(m.mvp,"mvp")}<strong>${esc(player(m.mvp)?.nombre||"")}</strong></section>`:""}
  <section class="sec"><h3>En cancha · ${esc(st.formacion||"")}</h3>${pitchHtml(st.coords,st.slots,{mode:"view",state:st})}</section>
  ${bench.length?`<section class="sec"><h3>Suplentes</h3><div class="plist">${bench.map(id=>{const p=player(id);const mn=liveMins(st,id);return `<div class="prow">${avatar(id)}<span class="meta"><span class="nm">${esc(p?.nombre||id)}</span><span class="ps">${esc([p?.dorsal?"#"+p.dorsal:"",mn?mn+"' jugados":""].filter(Boolean).join(" · "))}</span></span></div>`}).join("")}</div></section>`:""}
  <p class="hint" style="text-align:center">La página se actualiza sola.</p>${salir}`;
}
function viewVivo(){
  if(!S.match)return `<section class="sec empty-state"><h2>Sin partido activo</h2><p class="hint">${S.isOwner?"Arma la convocatoria y la alineación en la pestaña Partido.":"Cuando el DT active el partido, aparecerá aquí."}</p>${S.isOwner?'<button class="btn pri" data-act="tab" data-v="partido">Ir a Partido</button>':'<button class="btn" data-act="logout">Cerrar sesión en este teléfono</button>'}</section>`;
  const st=computeState(activeEvents());const c=clockState();
  const r=S.match.reloj||{};
  let ctl="";
  if(!r.inicio1)ctl=`<button class="btn pri wide" data-act="clock" data-k="inicio1">Iniciar 1.er tiempo</button>`;
  else if(!r.fin1)ctl=`<button class="btn wide" data-act="clock" data-k="fin1">Fin del 1.er tiempo</button>`;
  else if(!r.inicio2)ctl=`<button class="btn pri wide" data-act="clock" data-k="inicio2">Iniciar 2.º tiempo</button>`;
  else if(!r.fin2)ctl=`<button class="btn wide" data-act="clock" data-k="fin2">Final del partido</button>`;
  else ctl=S.isOwner?`<button class="btn sky wide" data-act="tab" data-v="cierre">Ir al cierre</button>`:"";
  const onField=new Set(st.slots.filter(Boolean));
  const out=new Set(Object.entries(st.st).filter(([id,s])=>s.open===null&&(s.tramos.length||s.ro)).map(([id])=>id));
  const bench=(S.match.convocados||[]).filter(id=>!onField.has(id));
  const evs=allEvents().slice().reverse();
  const sinJugar=c.per>=1.5&&c.per<3?(S.match.convocados||[]).filter(id=>liveMins(st,id)===0&&!onField.has(id)&&!(st.st[id]?.ro)):[];
  return `${sinJugar.length?`<div class="banner warn"><strong>Aún no han jugado:</strong> ${sinJugar.map(id=>esc(shortName(id))).join(", ")}</div>`:""}<section class="sec"><div class="clock ${c.over?"over":""}"><span class="t num" data-clock>${clockText()}</span><span class="p" data-clocklabel>${esc(c.label)} · ${esc(S.match.duracion||80)}'</span></div>
    ${ctl}${r.inicio1&&!r.fin2?`<div class="row"><button class="btn sm" data-act="clockFix">Corregir reloj</button><button class="btn sm" data-act="estadoSheet">Suspensión o abandono</button>${S.isOwner?`<button class="btn sm" data-act="xiFix">Corregir XI</button>`:""}</div>`:""}${r.fin2&&S.isOwner?`<div class="row"><button class="btn sm" data-act="estadoSheet">Estado del partido (abandono o suspensión)</button><button class="btn sm" data-act="xiFix">Corregir XI</button></div>`:""}${r.fin2&&S.match.estadoPartido&&S.match.estadoPartido.estado!=="Finalizado"?`<div class="banner warn">${esc(estadoTxt(S.match))}</div>`:""}</section>
   <section class="sec"><div class="row" style="justify-content:space-between"><h3>En cancha · ${esc(st.formacion||"")}</h3><span class="hint">Toca un jugador</span></div>
    ${pitchHtml(st.coords,st.slots,{mode:"live",state:st})}
    <div class="quick"><button class="btn dan" data-act="golRival">Gol rival</button><button class="btn sky" data-act="autogolRival">Autogol rival</button><button class="btn" data-act="noteFree">Nota</button><button class="btn" data-act="formChange">Formación</button><button class="btn" data-act="ctCard">Tarjeta cuerpo técnico</button></div><button class="btn wide" data-act="undoLast">Deshacer último evento</button></section>
   <section class="sec"><div class="row" style="justify-content:space-between"><h3>Banco</h3><span class="pill num" style="background:${cambiosAgotados()?"var(--danger)":"var(--surface-2)"};color:${cambiosAgotados()?"var(--on-danger)":"var(--ink)"}">Cambios ${nCambios()}${S.match.maxCambios?" / "+S.match.maxCambios:""}</span></div><div class="bench">${bench.length?bench.map(id=>`<button data-act="benchP" data-id="${id}" class="${out.has(id)?"out":""}">${avatar(id)}<span class="lb">${esc(shortName(id))}</span><span class="mn">${liveMins(st,id)}'</span></button>`).join(""):'<span class="hint">Sin suplentes.</span>'}</div>${S.isOwner?'<button type="button" class="lnk" data-act="invAdd" data-to="match" style="align-self:flex-start">+ Agregar jugador invitado al partido</button>':""}</section>
   ${S.isOwner?"":'<button class="btn sm" data-act="logout" style="align-self:center">Cerrar sesión en este teléfono</button>'}<section class="sec"><h3>Eventos</h3>${evs.length?`<ul class="tl">${evs.map(evRow).join("")}</ul>`:'<p class="hint">Los goles, tarjetas y cambios aparecerán aquí con su minuto.</p>'}</section>`;
}
function evIcon(e){return {gol:"⚽",gol_rival:"⚽",amarilla:'<i class="card-y"></i>',roja:'<i class="card-r"></i>',cambio:"⇄",intercambio:"🔀",penal_cometido:"⚠",penal_atajado:"🧤",lesion:"✚",atencion:"✚",formacion:"▦",nota:"✎",amon_ct:e.color==="roja"?'<i class="card-r"></i>':'<i class="card-y"></i>'}[e.tipo]||"·"}
function evText(e){
  const n=id=>id?esc(S.viewer?(player(id)?.nombre||id):shortName(id)):"";
  switch(e.tipo){
    case "atencion":return "Atención médica";
    case "gol":return `${e.jugador?"Gol de "+n(e.jugador):"Autogol de "+esc(S.match?.rival||"el rival")}${e.penal?"<small>De penal</small>":""}${e.rel?`<small>Asistencia: ${n(e.rel)}</small>`:""}`;
    case "gol_rival":return `Gol de ${esc(S.match?.rival||"rival")}${e.autogol?`<small>Autogol de ${n(e.autogol)}</small>`:""}${e.detalle?`<small>${esc(e.detalle)}</small>`:""}`;
    case "amarilla":return `Amarilla a ${n(e.jugador)}`;
    case "roja":return `Roja a ${n(e.jugador)}${e.detalle?`<small>${esc(e.detalle)}</small>`:""}`;
    case "cambio":return `Entra ${n(e.rel)}<small>Sale ${n(e.jugador)}</small>`;
    case "penal_atajado":return `Penal atajado por ${n(e.jugador)}`;
    case "penal_cometido":return `Penal cometido por ${n(e.jugador)}`;
    case "intercambio":return `${n(e.jugador)} ⇄ ${n(e.rel)}<small>Intercambian posiciones (sin cambio)</small>`;
    case "lesion":return `Lesión de ${n(e.jugador)}<small>${esc(e.detalle||"")}</small>`;
    case "formacion":return `Cambio a ${esc(e.formacion||"")}`;
    case "nota":return `${e.jugador?n(e.jugador)+": ":""}${esc(e.detalle||"")}`;
    case "amon_ct":return `${e.color==="roja"?"Roja":"Amarilla"} a ${esc(e.detalle||"cuerpo técnico")}<small>Cuerpo técnico</small>`;
  }
  return esc(e.tipo);
}
function evRow(e){
  const mine=S.isOwner||e.autor===S.uid;
  return `<li class="${e.anulado?"x":""} ${e._pend?"pend":""}"><span class="m">${esc(e.minuto)}'</span><span class="ico">${evIcon(e)}</span><span class="d">${evText(e)}${S.aplausos?.on?aplResumen(e.id):""}</span>${mine?`<button class="btn sm" data-act="${e.anulado?"restore":"undo"}" data-id="${e.id}">${e.anulado?"Restaurar":"Deshacer"}</button>`:""}</li>`;
}
function minInput(){return `<div class="minbox"><span class="hint">Minuto</span><button class="btn" data-act="minStep" data-d="-1" type="button">−</button><input id="evMin" inputmode="numeric" value="${curMinute()}"><button class="btn" data-act="minStep" data-d="1" type="button">+</button></div>`}
function readMin(){const v=parseInt($("#evMin")?.value,10);return isFinite(v)&&v>0?v:curMinute()}

let pending=null; // flujo multi-paso
function openOnField(id){
  const st=computeState(activeEvents());const i=st.slots.indexOf(id);const isGK=i>=0&&st.coords[i][0]==="POR";
  pending={id,min:null};
  sheet(`<div class="row">${avatar(id)}<h3>${esc(player(id)?.nombre||id)}</h3></div>${minInput()}
   <div class="acts"><button class="btn pri" data-act="ev" data-t="gol">Gol</button><button class="btn" data-act="ev" data-t="cambio">Cambio (sale)</button>
   <button class="btn" data-act="ev" data-t="amarilla" style="border-left:8px solid var(--yellow)">Amarilla</button><button class="btn" data-act="ev" data-t="roja" style="border-left:8px solid var(--red)">Roja</button>
   <button class="btn" data-act="ev" data-t="lesion">Lesión</button>${isGK?'<button class="btn" data-act="ev" data-t="penal_atajado">Penal atajado</button>':""}<button class="btn" data-act="ev" data-t="penal_cometido">Penal cometido</button><button class="btn" data-act="ev" data-t="intercambio">⇄ Intercambiar posición</button>
   <button class="btn" data-act="ev" data-t="nota">Nota</button><button class="btn" data-act="close">Cancelar</button></div>`);
}
function openBench(id){
  pending={id};
  sheet(`<div class="row">${avatar(id)}<h3>${esc(player(id)?.nombre||id)}</h3></div>${minInput()}
   <div class="acts"><button class="btn pri" data-act="ev" data-t="entra">Entra (cambio)</button><button class="btn" data-act="ev" data-t="amarilla" style="border-left:8px solid var(--yellow)">Amarilla</button>
   <button class="btn" data-act="ev" data-t="roja" style="border-left:8px solid var(--red)">Roja</button><button class="btn" data-act="ev" data-t="nota">Nota</button><button class="btn" data-act="close">Cancelar</button></div>`);
}
function sinTope(){return S.match?.reingreso!=null?!!S.match.reingreso:!S.match?.cupo}
function nCambios(){return activeEvents().filter(e=>e.tipo==="cambio").length}
function cambiosAgotados(){const mx=S.match?.maxCambios;return mx&&nCambios()>=mx}
function handleEv(t){
  const id=pending?.id;const minuto=readMin();const periodo=curPeriod();
  const st=computeState(activeEvents());
  const onF=st.slots.filter(Boolean);
  const used=new Set(Object.entries(st.st).filter(([k,s])=>s.tramos.length||s.ro).map(([k])=>k));
  const benchAvail=(S.match.convocados||[]).filter(x=>!onF.includes(x)&&(sinTope()||!used.has(x))&&!(st.st[x]?.ro));
  if(t==="gol"){
    pending={id,minuto,periodo};
    sheet(`<label class="f" style="display:flex;align-items:center;gap:10px;font-weight:700"><input type="checkbox" id="golPen" style="width:22px;height:22px"> Gol de penal</label><h3>¿Quién dio la asistencia?</h3><div class="plist">${onF.filter(x=>x!==id).map(x=>`<button class="prow" data-act="assist" data-id="${x}">${avatar(x)}<span class="meta"><span class="nm">${esc(shortName(x))}</span></span></button>`).join("")}</div>
     <button class="btn wide pri" data-act="assist" data-id="">Sin asistencia</button>`);return;
  }
  if((t==="cambio"||t==="entra")&&cambiosAgotados()){sheet(`<h3>Cambios agotados</h3><p class="hint">Ya se hicieron los ${S.match.maxCambios} cambios permitidos en ${esc(S.match.competicion||"esta competición")}. Si fue un error de registro, deshaz un cambio en la lista de eventos o ajusta el máximo en la pestaña Partido.</p><button class="btn wide" data-act="close">Entendido</button>`);return}
  if(t==="entra"&&!sinTope()&&used.has(id)){sheet(`<h3>Sin reingreso</h3><p class="hint">${esc(shortName(id))} ya salió del partido y en ${esc(S.match.competicion||"esta competición")} no se permite el reingreso.</p><button class="btn wide" data-act="close">Entendido</button>`);return}
  if(t==="cambio"){
    pending={id,minuto,periodo};
    sheet(`<h3>Entra por ${esc(shortName(id))}</h3>${benchAvail.length?jlHtml("sub",benchAvail.map(x=>player(x)).filter(Boolean),j=>{const x=j.id;return `<button class="prow" data-act="subIn" data-id="${x}">${avatar(x)}<span class="meta"><span class="nm">${esc(shortName(x))}</span><span class="ps"><span class="ab">${esc(posLine(player(x)))}</span></span></span>${dispChip(player(x))}</button>`}):'<p class="hint">No hay suplentes disponibles.</p>'}<button class="btn wide" data-act="close">Cancelar</button>`);return;
  }
  if(t==="entra"){
    pending={id,minuto,periodo};
    sheet(`<h3>${esc(shortName(id))} entra por…</h3><div class="plist">${onF.map(x=>`<button class="prow" data-act="subOut" data-id="${x}">${avatar(x)}<span class="meta"><span class="nm">${esc(shortName(x))}</span></span></button>`).join("")}</div><button class="btn wide" data-act="close">Cancelar</button>`);return;
  }
  if(t==="amarilla"){
    const prev=st.st[id]?.am||0;addEvent({tipo:"amarilla",jugador:id,minuto,periodo});
    if(prev>=1){addEvent({tipo:"roja",jugador:id,minuto,periodo,detalle:"Doble amarilla"});toast("Segunda amarilla: expulsión registrada.")}
    closeSheet();return;
  }
  if(t==="roja"){pending={id,minuto,periodo};sheet(`<h3>Roja a ${esc(shortName(id))}</h3><div class="acts"><button class="btn dan" data-act="redType" data-v="Roja directa">Roja directa</button><button class="btn" data-act="redType" data-v="Doble amarilla">Doble amarilla</button></div><button class="btn wide" data-act="close">Cancelar</button>`);return}
  if(t==="lesion"){
    pending={id,minuto,periodo};const zonas=S.roster?.zonas||ZONAS_DEFAULT;
    sheet(`<h3>Zona de la lesión</h3><div class="acts">${zonas.map(z=>`<button class="btn" data-act="injZone" data-v="${esc(z)}">${esc(z)}</button>`).join("")}</div><button class="btn wide" data-act="close">Cancelar</button>`);return;
  }
  if(t==="penal_atajado"){addEvent({tipo:"penal_atajado",jugador:id,minuto,periodo});closeSheet();return}
  if(t==="penal_cometido"){addEvent({tipo:"penal_cometido",jugador:id,minuto,periodo});closeSheet();toast("Penal cometido registrado.");return}
  if(t==="intercambio"){pending={id,minuto,periodo};const cs=st.coords;
    sheet(`<h3>¿Con quién intercambia ${esc(shortName(id))}?</h3><p class="hint">No cuenta como cambio y no altera los minutos.</p><div class="plist">${st.slots.map((x,k)=>x&&x!==id?`<button class="prow" data-act="swapGo" data-id="${x}">${avatar(x)}<span class="meta"><span class="nm">${esc(shortName(x))}</span><span class="ps">${esc(POSN[cs[k]?.[0]]||cs[k]?.[0]||"")}</span></span></button>`:"").join("")}</div><button class="btn wide" data-act="close">Cancelar</button>`);return}
  if(t==="nota"){pending={id,minuto,periodo};noteSheet(`Nota sobre ${shortName(id)}`);return}
}
function noteSheet(title){sheet(`<h3>${esc(title)}</h3><label class="f">Texto<textarea id="noteTxt" maxlength="300"></textarea></label><div class="row"><button class="btn pri" style="flex:1" data-act="saveNote">Guardar nota</button><button class="btn" data-act="close">Cancelar</button></div>`);setTimeout(()=>$("#noteTxt")?.focus(),50)}

/* ============ Vista: Cierre (DT) ============ */
function viewCierre(){
  if(!S.match)return `<section class="sec empty-state"><h2>Sin partido</h2><p class="hint">Activa un partido para ver el cierre.</p></section>`;
  const fs=finalStats();const m=S.match;const sync=m.sync||{};
  const conv=(m.convocados||[]).filter(id=>fs.rows.find(r=>r.id===id&&r.mins>0));
  let html=`<section class="sec"><h2>Jugador del partido</h2><div class="mvpgrid">${conv.map(id=>`<button class="${m.mvp===id?"on":""}" data-act="mvp" data-id="${id}">${avatar(id)}${esc(shortName(id))}</button>`).join("")||'<span class="hint">Aparecen los jugadores que sumaron minutos.</span>'}</div></section>
  <section class="sec"><h2>Notas del partido</h2><label class="f">Observaciones (van a la hoja Partidos)<textarea id="notasM" data-inp="notasM" maxlength="500">${esc(m.notas||"")}</textarea></label></section>
  <section class="sec"><h2>Resumen por jugador</h2><div class="tbl"><table><thead><tr><th>#</th><th>Jugador</th><th>Cond.</th><th>Ent.</th><th>Sal.</th><th>Min</th><th>G</th><th>A</th><th>TA</th><th>TR</th></tr></thead><tbody>
   ${fs.rows.map(r=>`<tr><td class="num">${esc(player(r.id)?.dorsal||"")}</td><td>${esc(shortName(r.id))}</td><td>${r.cond==="Convocado sin jugar"?"No jugó":esc(r.cond)}</td><td class="num">${r.entra}</td><td class="num">${r.sale}</td><td class="num">${r.mins}</td><td class="num">${r.goles||""}</td><td class="num">${r.asist||""}</td><td class="num">${r.am||""}</td><td class="num">${r.ro||""}</td></tr>`).join("")}
   </tbody></table></div><p class="hint">El RPE de cada jugador se pone en «Notas y destacados».</p></section>
  ${cierreExtra(fs)}
  ${galeriaHtml()}
  <section class="sec"><h2>Informe para WhatsApp</h2><p class="hint">Imagen con marcador, goleadores, tarjetas y jugador del partido.</p><button class="btn sky wide" data-act="report">Generar imagen</button><div id="repPrev"></div></section>`;
  // Sync
  const steps=[["partidos","Partidos"],["stats","Stats_Partido"],["eventos","Eventos"],["lesiones","Lesiones"],["sanciones","Sanciones"],["informe","Informe_Partido"]];
  const done=steps.every(([k])=>sync[k]);
  html+=`<section class="sec"><h2>Condiciones y estado</h2><div class="grid2">
    <label class="f">Clima<select id="m_clima" data-inp="m_clima">${["","Soleado","Parcialmente nublado","Nublado","Lluvia ligera","Lluvia fuerte","Tormenta eléctrica","Calor intenso"].map(c=>`<option value="${c}" ${(m.clima||"")===c?"selected":""}>${c||"Sin registrar"}</option>`).join("")}</select></label>
    <label class="f">Temperatura (°C)<input id="m_temp" data-inp="m_temp" inputmode="numeric" value="${esc(m.temp??"")}"></label></div>
    <div class="kv"><span>Estado del partido</span><strong>${esc(estadoTxt(m))}</strong></div><button class="btn sm" data-act="estadoSheet">Cambiar estado</button></section>`;
  html+=`<section class="sec"><h2>Sincronizar con la hoja</h2>
   ${!m.reloj?.fin2?'<div class="banner warn">El partido aún no ha terminado. Puedes sincronizar, pero lo normal es hacerlo tras el final.</div>':""}
   <ul class="steps">${steps.map(([k,l])=>`<li><span>${l}</span><span>${sync[k]?"✓ "+esc(sync[k]):"Pendiente"}</span></li>`).join("")}</ul>
   ${S.syncLog.length?`<div class="banner ${S.syncLog.some(x=>x.err)?"err":"ok"}">${S.syncLog.map(x=>esc(x.t)).join("<br>")}</div>`:""}
   ${done?'<div class="banner ok">Este partido ya está en la hoja.</div>':
    (S.confirmSync?`<button class="btn pri wide" data-act="syncGo" ${S.syncing?"disabled":""}>${S.syncing?"Escribiendo…":"Confirmar: escribir en la hoja"}</button><button class="btn wide" data-act="syncCancel">Cancelar</button>`
    :`<button class="btn pri wide" data-act="syncAsk" ${S.queue.length?"disabled":""}>Sincronizar</button>${S.queue.length?'<p class="hint">Espera a que se envíen los eventos pendientes.</p>':""}`)}
  </section>`;
  return html;
}

async function doSync(){
  const m=S.match;const fs=finalStats();const sync=Object.assign({},m.sync||{});
  S.syncing=true;S.syncLog=[];render();
  const log=(t,err)=>{S.syncLog.push({t,err});render()};
  const stamp=()=>{const d=new Date();return pad2(d.getDate())+"/"+pad2(d.getMonth()+1)+" "+pad2(d.getHours())+":"+pad2(d.getMinutes())};
  const [y,mo,da]=(m.fecha||todayStr()).split("-");
  const dateF=`=DATE(${Number(y)};${Number(mo)};${Number(da)})`;
  const nextRow=async col=>{const v=await readRange(col);let n=v.length;while(n>0&&(!v[n-1]||!v[n-1][0]))n--;return n+1};
  try{
    // 0. Plantilla al día: las etiquetas que se escriben deben coincidir con los nombres de la hoja
    try{await loadRosterFromSheet()}catch(e){}
    // 1. Partidos
    let ptId=m.ptId, row=m.sheetRow;
    if(!sync.partidos){
      if(row){
        await gs("update_values",{range:`Partidos!G${row}:H${row}`,values:[[fs.gf,fs.gc]]});
        await gs("update_values",{range:`Partidos!L${row}:N${row}`,values:[[[(m.estadoPartido&&m.estadoPartido.estado!=="Finalizado")?estadoTxt(m)+".":"",m.notas||""].filter(Boolean).join(" "),endMin(),m.categoria||"2011"]]});
      }else{
        row=await nextRow("Partidos!B1:B200");ptId="PT"+pad2(row-1);
        await gs("update_values",{range:`Partidos!B${row}:H${row}`,values:[[dateF,m.competicion,m.rival,m.localia==="Neutral"?"Visitante":m.localia,m.micro===""?"":Number(m.micro)||m.micro,fs.gf,fs.gc]]});
        await gs("update_values",{range:`Partidos!L${row}:N${row}`,values:[[(m.localia==="Neutral"?"Cancha neutral. ":"")+((m.estadoPartido&&m.estadoPartido.estado!=="Finalizado")?estadoTxt(m)+". ":"")+(m.notas||""),endMin(),m.categoria||"2011"]]});
      }
      sync.partidos=stamp();await setMatch({ptId,sheetRow:row,sync});log("Partidos: "+ptId+" con "+fs.gf+"-"+fs.gc);
    }
    ptId=S.match.ptId;
    const label=`${ptId} · ${da}/${mo} vs ${m.rival}`;
    const esInv=id=>!!player(id)?.invitado;
    const lab=id=>{const p=player(id);return p?(p.invitado?"":id+" · "+p.nombre):id};
    // duplicate guard
    const existing=await readRange("Stats_Partido!B1:B1500");
    const dup=existing.filter(r=>r&&r[0]===ptId).length;
    // 2. Stats
    if(!sync.stats){
      if(dup&&!S.forceDup){S.syncing=false;S.confirmSync=false;log(`Stats_Partido ya tiene ${dup} filas de ${ptId}. No se escribió nada más para evitar duplicados. Revisa la hoja.`,true);return}
      const r0=await nextRow("Stats_Partido!A1:A1500");
      const vals=fs.rows.filter(r=>!esInv(r.id)).map(r=>[label,null,null,null,lab(r.id),null,r.cond,r.entra,r.sale,null,r.goles,r.asist,r.am,r.ro,m.mvp===r.id?"Sí":"",(cierre().notas[r.id]||null),(r.mins>0&&cierre().rpe[r.id]>0?cierre().rpe[r.id]:null),null,(player(r.id)?.pos1==="Portero"||r.gr)?r.gr:null,r.pen||null,r.obs]);
      await gs("update_values",{range:`Stats_Partido!A${r0}:U${r0+vals.length-1}`,values:vals});
      sync.stats=stamp();await setMatch({sync});log("Stats_Partido: "+vals.length+" jugadores");
    }
    // 3. Eventos
    const st=computeState(activeEvents());
    if(!sync.eventos){
      const tl=st.timeline;
      if(tl.length){
        const r0=await nextRow("Eventos!A1:A3000");
        const vals=tl.map((x,i)=>{const e=x.e;let det=e.detalle||"";if(e.tipo==="formacion")det=e.formacion||det;if(e.tipo==="gol"&&e.penal)det=["Penal",det].filter(Boolean).join(" · ");if(e.tipo==="amon_ct")det=(e.color==="roja"?"Roja · ":"Amarilla · ")+det;if(e.tipo==="gol_rival"&&e.autogol)det=["Autogol de "+player(e.autogol).nombre,det].filter(Boolean).join(" · ");if(e.tipo==="gol"&&!e.jugador)det=["Autogol del rival",det].filter(Boolean).join(" · ");
          const xi=[];if(e.jugador&&esInv(e.jugador))xi.push((e.tipo==="cambio"?"Sale invitado: ":"Invitado: ")+player(e.jugador).nombre);if(e.rel&&esInv(e.rel))xi.push((e.tipo==="cambio"?"Entra invitado: ":"Asistencia de invitado: ")+player(e.rel).nombre);det=[det,...xi].filter(Boolean).join(" · ");
          return ["'"+ptId+"-"+pad2(i+1),"'"+ptId,e.periodo===2?"2T":"1T",e.minuto,TIPO_TXT[e.tipo]||e.tipo,e.jugador?lab(e.jugador):"",null,e.rel?lab(e.rel):e.autogol?lab(e.autogol):"",det,x.gf,x.gc,e.autor===S.uid?"DT":"Asistente","'"+new Date(e.ts).toLocaleString("es-CO")]});
        await gs("update_values",{range:`Eventos!A${r0}:M${r0+vals.length-1}`,values:vals});
      }
      sync.eventos=stamp();await setMatch({sync});log("Eventos: "+st.timeline.length+" registros");
    }
    // 4. Lesiones
    if(!sync.lesiones){
      const les=activeEvents().filter(e=>e.tipo==="lesion"&&e.jugador&&!esInv(e.jugador));
      if(les.length){const r0=await nextRow("Lesiones!A1:A200");
        await gs("update_values",{range:`Lesiones!A${r0}:K${r0+les.length-1}`,values:les.map(e=>[lab(e.jugador),null,dateF,e.detalle||"","Lesión en partido (min. "+e.minuto+")","Partido","","",null,null,"Registrada desde la app vs "+m.rival])})}
      sync.lesiones=stamp();await setMatch({sync});log("Lesiones: "+les.length);
    }
    // 5. Sanciones
    if(!sync.sanciones){
      const rojas=activeEvents().filter(e=>e.tipo==="roja"&&e.jugador&&!esInv(e.jugador));
      if(rojas.length){const r0=await nextRow("Sanciones!A1:A200");
        await gs("update_values",{range:`Sanciones!A${r0}:J${r0+rojas.length-1}`,values:rojas.map(e=>[lab(e.jugador),null,dateF,label,e.detalle||"Roja directa","",null,null,null,"Expulsión en el min. "+e.minuto+". Sanción de la Liga pendiente."])})}
      sync.sanciones=stamp();await setMatch({sync});log("Sanciones: "+rojas.length);
    }
    // 6. Informe_Partido
    if(!sync.informe){
      const c=cierre();const r0=await nextRow("Informe_Partido!A1:A200");const local=m.localia!=="Visitante";const sf=S.match.staff||{};
      const F=k=>[(c.fases[k]||{}).n||"",(c.fases[k]||{}).obs||""];
      const dest=Object.entries(c.dest).filter(([k,v])=>v!=null).map(([k,v])=>dorsalPre(k)+(player(k)?.nombre||k)+(c.notas[k]?" ("+c.notas[k]+")":"")+(v?": "+v:"")).join("\n");
      let pf="";if(c.proxFecha){const [a,b,e]=c.proxFecha.split("-");pf=`=DATE(${+a};${+b};${+e})`}
      const row=["'"+ptId,dateF,m.competicion,m.jornada||"",m.hora||"",m.lugar||"",local?TEAM:m.rival,local?m.rival:TEAM,fs.gf,fs.gc,m.formacion||"",sf.dt||"",sf.asistentes||"",sf.pf||"",sf.porteros||"",sf.medico||"",sf.delegado||"",...F("of"),...F("tda"),...F("od"),...F("tad"),...F("bp"),dest,c.mantener||"",c.cambiar||"",c.proxRival||"",pf,m.clima||"",m.temp??"",(m.estadoPartido?.estado)||"Finalizado",(m.estadoPartido&&m.estadoPartido.estado!=="Finalizado")?estadoTxt(m):""];
      await gs("update_values",{range:`Informe_Partido!A${r0}:AJ${r0}`,values:[row]});
      sync.informe=stamp();await setMatch({sync});log("Informe_Partido: guardado");
    }
    {const fl=rpeFaltan(fs);log(fl.length?`Listo. Faltan ${fl.length} RPE: complétalos en «Notas y destacados» y toca «Actualizar RPE en la hoja».`:"Listo. RPE incluido en Stats_Partido.")}
  }catch(e){log(gsErrorText(e),true)}
  finally{S.syncing=false;S.confirmSync=false;render()}
}

function cierreExtra(fs){
  const c=cierre();const played=fs.rows.filter(r=>r.mins>0);
  let h=`<section class="sec"><h2>Fases del juego</h2><p class="hint">1 = bajo · 5 = alto</p>${FASES.map(([k,l])=>{const f=c.fases[k]||{};return `<div class="fase"><div class="row" style="justify-content:space-between"><strong>${l}</strong><span class="lvl">${[1,2,3,4,5].map(n=>`<button class="lv ${f.n===n?"on":""}" data-act="faseLvl" data-k="${k}" data-n="${n}" aria-label="${l}: ${n}">${n}</button>`).join("")}</span></div><input id="fo_${k}" class="tin" data-inp="c_fobs" data-k="${k}" value="${esc(f.obs||"")}" placeholder="Observaciones y qué corregir"></div>`}).join("")}</section>`;
  h+=`<section class="sec"><h2>Notas y destacados</h2><p class="hint">Nota de 1 a 10 y RPE (esfuerzo del partido, de 1 a 10): van a Stats_Partido. Marca ★ a los destacados y escribe el motivo.</p>${(()=>{const fl=rpeFaltan(fs),sy=S.match.sync||{};return `<div class="row" style="flex-wrap:wrap;gap:8px;margin:6px 0"><button class="btn sm" data-act="rpeTodos">RPE para todos</button>${sy.stats&&S.match.ptId?`<button class="btn sm" data-act="rpeHoja">Actualizar RPE en la hoja</button>`:""}</div>${fl.length?`<div class="banner warn">Faltan ${fl.length} RPE: ${esc(fl.slice(0,6).map(r=>shortName(r.id)).join(", "))}${fl.length>6?"…":""}. No contarán para la carga.</div>`:""}`})()}<div class="plist">${played.map(r=>{const id=r.id;const on=c.dest[id]!=null;const nv=c.notas[id]??"";return `<div class="prow" style="flex-wrap:wrap">${avatar(id)}<span class="meta"><span class="nm">${esc(dorsalPre(id)+shortName(id))}</span><span class="ps">${r.mins}'${c.rpe[id]>0?` · RPE ${c.rpe[id]} = ${r.mins*c.rpe[id]} u. a.`:""}</span></span><button type="button" class="nsel nbtn${nv!==""?" on":""}" data-act="notaPick" data-id="${id}" aria-label="Nota de ${esc(shortName(id))}">${nv!==""?esc(nv):"Nota"}</button><button type="button" class="nsel nbtn${c.rpe[id]>0?" on":""}" data-act="rpePick" data-id="${id}" aria-label="RPE de ${esc(shortName(id))}">${c.rpe[id]>0?"RPE "+c.rpe[id]:"RPE"}</button><button class="star ${on?"on":""}" data-act="star" data-id="${id}" aria-label="Destacado">★</button>${on?`<input id="ds_${id}" class="tin" style="flex-basis:100%" data-inp="c_dest" data-id="${id}" value="${esc(c.dest[id]||"")}" placeholder="Motivo">`:""}</div>`}).join("")||'<p class="hint">Aparecen los jugadores que sumaron minutos.</p>'}</div></section>`;
  h+=`<section class="sec"><h2>Conclusiones</h2><label class="f">Qué mantener<textarea id="c_mant" data-inp="c_txt" data-k="mantener">${esc(c.mantener||"")}</textarea></label><label class="f">Qué cambiar / trabajar en la semana<textarea id="c_camb" data-inp="c_txt" data-k="cambiar">${esc(c.cambiar||"")}</textarea></label><div class="grid2"><label class="f">Próximo rival<input id="c_prox" data-inp="c_txt" data-k="proxRival" value="${esc(c.proxRival||"")}"></label><label class="f">Fecha<input type="date" id="c_proxf" data-inp="c_txt" data-k="proxFecha" value="${esc(c.proxFecha||"")}"></label></div></section>`;
  return h;
}
function viewInforme(){
  if(!S.match)return `<section class="sec empty-state"><h2>Sin partido</h2><p class="hint">Activa un partido para ver el informe.</p></section>`;
  const m=S.match;const fs=finalStats();const c=cierre();const sf=m.staff||{};const local=m.localia!=="Visitante";
  const L=local?TEAM_C:m.rival,V=local?m.rival:TEAM_C,gl=local?fs.gf:fs.gc,gv=local?fs.gc:fs.gf;
  const kv=(k,v)=>`<div class="kv"><span>${esc(k)}</span><strong>${esc(v===0?"0":(v||"—"))}</strong></div>`;
  const tit=new Set((m.titulares||[]).filter(Boolean));const conv=m.convocados||[];const evs=activeEvents();
  const cambios=evs.filter(e=>e.tipo==="cambio");
  const momentos=evs.filter(e=>["gol","gol_rival","amarilla","roja","penal_atajado","penal_cometido","lesion","nota","formacion","amon_ct"].includes(e.tipo));
  const dest=Object.entries(c.dest).filter(([k,v])=>v!=null);
  const pj=id=>dorsalPre(id)+(player(id)?.nombre||id||"");
  const am=fs.rows.reduce((a,r)=>a+r.am,0),ro=fs.rows.reduce((a,r)=>a+r.ro,0);
  const mk=S.marca||{};
  return `<section class="sec"><div class="brand">${mk.logo?`<img src="${blobUrl(mk.logo)}" alt="Escudo">`:""}<div class="meta" style="flex:1"><h2>Informe de partido</h2><span class="hint">${esc(TEAM)} · Sub-15</span></div>${mk.dt?`<span class="av"><img src="${blobUrl(mk.dt)}" alt=""></span>`:""}</div>
   ${(()=>{const usC=mk.logo?`<img class="crest" src="${blobUrl(mk.logo)}" alt="">`:"";const thC=rivalCrest(m.rival,26);
     const eqL=local?usC+esc(L):thC+esc(L),eqV=local?esc(V)+thC:esc(V)+usC;
     const tmp=m.temp!==""&&m.temp!=null?m.temp+" °C":"";
     const hechos=[["Competición",compCat(m)],["Jornada",m.jornada],["Fecha",[dmy(m.fecha),m.hora].filter(Boolean).join(" · ")],["Lugar",m.lugar],["Clima",[m.clima,tmp].filter(Boolean).join(" · ")],["Estado",estadoTxt(m)],["Aplausos de la afición",S.aplausos?.on&&aplTotal()?aplTotal().toLocaleString("es-CO"):""]].filter(([k,v])=>String(v??"").trim());
     return `<div class="ihd"><div class="t">${eqL}<small>Local</small></div><div class="sc num">${gl}–${gv}</div><div class="t r">${eqV}<small>Visitante</small></div></div>
     <div class="ifacts">${hechos.map(([k,v])=>`<span><b>${k}</b>${esc(v)}</span>`).join("")}</div>`})()}</section>
  <section class="sec"><h3>1 · Alineación, sistema y estadísticas</h3>${kv("Sistema",m.formacion)}
   ${(()=>{const rows=fs.rows;if(!rows.length)return '<p class="hint">Sin convocados.</p>';const half=Math.ceil(rows.length/2);
     const fila=r=>{const nt=c.notas[r.id];const jugo=r.mins>0||r.cond!=="Convocado sin jugar";return `<div class="ar${jugo?"":" nj"}"><span class="d">${esc(player(r.id)?.dorsal||"")}</span><span class="n">${esc(corto(r.id))}</span><span class="xi">${r.cond==="Titular"?"XI":""}</span><span class="c">${jugo?esc(r.mins)+"'":"—"}</span><span class="c"><strong>${nt?esc(nt):"—"}</strong></span></div>`};
     const col=l=>`<div><div class="ar h"><span>#</span><span>Jugador</span><span></span><span class="c">Min</span><span class="c">Nota</span></div>${l.map(fila).join("")}</div>`;
     return `<div class="alin">${col(rows.slice(0,half))}${col(rows.slice(half))}</div><p class="hint" style="margin-top:6px">XI = titular · Min = minutos jugados · ${rows.filter(r=>r.cond==="Titular").length} titulares, ${rows.filter(r=>r.cond==="Suplente").length} suplentes con minutos.</p>`})()}
   <h3>Cuerpo técnico presente</h3>${(()=>{const ll=STAFF.filter(([k])=>String(sf[k]??"").trim());return ll.length?`<div class="kvs">${ll.map(([k,l])=>kv(l,sf[k])).join("")}</div>`:'<p class="hint">Sin registrar.</p>'})()}
   <h3>Cambios</h3>${cambios.length?`<div class="tbl"><table><thead><tr><th>Min.</th><th>Sale</th><th>Entra</th></tr></thead><tbody>${cambios.map(e=>`<tr><td class="num">${esc(e.minuto)}'</td><td>${esc(pj(e.jugador))}</td><td>${esc(pj(e.rel))}</td></tr>`).join("")}</tbody></table></div>`:'<p class="hint">Sin cambios.</p>'}
   ${kv("Tarjetas nuestro equipo (amarillas / rojas)",am+" / "+ro)}${(()=>{const ct=evs.filter(e=>e.tipo==="amon_ct");return ct.length?kv("Tarjetas cuerpo técnico",ct.map(e=>e.minuto+"' "+(e.color==="roja"?"roja":"amarilla")+" · "+(e.detalle||"")).join("\n")):""})()}</section>
  <section class="sec"><h3>2 · Fases del juego</h3><div class="kvs">${FASES.map(([k,l])=>{const f=c.fases[k]||{};return kv(l+(f.n?" · nivel "+f.n:""),f.obs)}).join("")}</div></section>
  <section class="sec"><h3>3 · Momentos clave</h3>${momentos.length?`<ul class="tl">${momentos.map(e=>`<li><span class="m">${esc(e.minuto)}'</span><span class="ico">${evIcon(e)}</span><span class="d">${evText(e)}</span></li>`).join("")}</ul>`:'<p class="hint">Sin eventos registrados.</p>'}</section>
  <section class="sec"><h3>4 · Jugadores destacados</h3>${dest.length?`<div class="tbl"><table><thead><tr><th>Nota</th><th>Dorsal / jugador</th><th>Motivo</th></tr></thead><tbody>${dest.map(([id,v])=>`<tr><td class="num">${esc(c.notas[id]??"")}</td><td>${esc(pj(id))}</td><td style="white-space:normal;text-align:left">${esc(v)}</td></tr>`).join("")}</tbody></table></div>`:'<p class="hint">Marca destacados con ★ en el cierre.</p>'}</section>
  ${(m.galeria||[]).length?`<section class="sec"><h3>Galería · equipo presente</h3><div class="gal-big">${m.galeria.map(a=>`<img src="${blobUrl(a)}" alt="Foto del equipo en el partido" style="margin-bottom:8px">`).join("")}</div></section>`:""}
  <section class="sec"><h3>5 · Conclusiones</h3><div class="kvs">${kv("Qué mantener",c.mantener)}${kv("Qué cambiar / trabajar en la semana",c.cambiar)}${kv("Próximo rival",c.proxRival)}${kv("Fecha",c.proxFecha?dmy(c.proxFecha):"")}</div></section>
  <section class="sec noexp"><h2>Descargar informe</h2><p class="hint">El informe completo, tal como se ve arriba, en fondo claro. La primera vez necesita señal.</p><div class="row"><button class="btn pri" style="flex:1" data-act="expInf" data-f="pdf">PDF</button><button class="btn sky" style="flex:1" data-act="expInf" data-f="png">Imagen</button></div><div id="expOut">${S._expHtml||""}</div></section>`;
}

/* ============ Informe en PDF / imagen ============ */
const H2C_URL="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";let _h2c=null;
function cargarH2C(){if(window.html2canvas)return Promise.resolve(window.html2canvas);if(_h2c)return _h2c;
  _h2c=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=H2C_URL;sc.crossOrigin="anonymous";sc.onload=()=>window.html2canvas?res(window.html2canvas):rej(new Error("sin herramienta"));sc.onerror=()=>{_h2c=null;sc.remove();rej(new Error("sin señal"))};document.head.appendChild(sc)});return _h2c}
async function capturarInforme(){
  const h2c=await cargarH2C();
  const host=document.createElement("div");host.className="exp-host";host.setAttribute("aria-hidden","true");
  host.style.cssText="position:fixed;left:-12000px;top:0;width:760px;padding:20px;background:#ffffff";
  host.innerHTML=viewInforme();host.querySelectorAll(".noexp").forEach(n=>n.remove());
  host.insertAdjacentHTML("beforeend",`<p style="font-size:12px;color:#5b6f69;text-align:center;margin:8px 0 0">Generado ${new Date().toLocaleString("es-CO")} · ${esc(TEAM)}</p>`);
  const __fr=await __marcoInforme();__fr.doc.body.appendChild(host);
  try{await Promise.all([...host.querySelectorAll("img")].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,4000)})));try{await __fr.doc.fonts.ready}catch(e){}
    const w=host.offsetWidth,h=host.offsetHeight;const sc=Math.max(1,Math.min(2,Math.sqrt(14e6/(w*h)),15000/h));
    let cortes=[];const medir=hh=>[...hh.querySelectorAll(".sec, h2, h3, .kv, tr, li")].map(n=>{const a=n.getBoundingClientRect(),b=hh.getBoundingClientRect();return {y:Math.round((a.top-b.top)*sc)-6,t:/^H[23]$/.test(n.tagName)}}).filter((c,i,l)=>c.y>0&&!(!c.t&&l.some(o=>o.t&&o.y<c.y&&c.y-o.y<60*sc))).map(c=>c.y);
    const cv=await h2c(host,{scale:sc,backgroundColor:"#ffffff",useCORS:true,logging:false,windowWidth:800,
      onclone:d=>{d.documentElement.setAttribute("data-theme","light");const st=d.createElement("style");st.textContent=".exp-host .tbl{overflow:visible!important}.exp-host *{animation:none!important;transition:none!important}";d.head.appendChild(st);const hh=d.querySelector(".exp-host");if(hh)cortes=medir(hh)}});
    return {cv,cortes:[...new Set(cortes)].sort((a,b)=>a-b)};
  }finally{host.remove();__fr.f.remove()}
}
const aBlob=(cv,t,q)=>new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(new Error("imagen vacía")),t,q));
async function pdfDesde(cv,cortes){
  const PW=595.28,PH=841.89,M=28,k=(PW-2*M)/cv.width,alto=Math.floor((PH-2*M)/k);const pags=[];let y=0;
  while(y<cv.height-2){let fin=Math.min(cv.height,y+alto);if(fin<cv.height){const c=cortes.filter(b=>b>y+alto*0.35&&b<=fin).pop();if(c)fin=c}
    const pc=document.createElement("canvas");pc.width=cv.width;pc.height=fin-y;const g=pc.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,pc.width,pc.height);g.drawImage(cv,0,y,cv.width,fin-y,0,0,cv.width,fin-y);
    pags.push({jpg:new Uint8Array(await (await aBlob(pc,"image/jpeg",0.9)).arrayBuffer()),w:pc.width,h:pc.height,dw:pc.width*k,dh:pc.height*k});y=fin}
  const enc=new TextEncoder(),partes=[],offs=[];let len=0;const push=x=>{const b=typeof x==="string"?enc.encode(x):x;partes.push(b);len+=b.length};
  const obj=(id,body)=>{offs[id]=len;push(id+" 0 obj\n"+body+"\nendobj\n")};
  push("%PDF-1.4\n");obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
  obj(2,`<< /Type /Pages /Kids [${pags.map((_,i)=>(3+i*3)+" 0 R").join(" ")}] /Count ${pags.length} >>`);
  pags.forEach((p,i)=>{const pid=3+i*3;
    obj(pid,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im${i} ${pid+2} 0 R >> >> /Contents ${pid+1} 0 R >>`);
    const cs=`q ${p.dw.toFixed(2)} 0 0 ${p.dh.toFixed(2)} ${M} ${(PH-M-p.dh).toFixed(2)} cm /Im${i} Do Q`;obj(pid+1,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
    offs[pid+2]=len;push(`${pid+2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpg.length} >>\nstream\n`);push(p.jpg);push("\nendstream\nendobj\n")});
  const n=3+pags.length*3,xr=len;let x=`xref\n0 ${n}\n0000000000 65535 f \n`;for(let i=1;i<n;i++)x+=String(offs[i]).padStart(10,"0")+" 00000 n \n";
  push(x+`trailer\n<< /Size ${n} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return {blob:new Blob(partes,{type:"application/pdf"}),paginas:pags.length};
}
async function guardarArchivo(nombre,blob){
  if(S.dl){try{await S.dl.save({filename:nombre,data:blob});return true}catch(e){}}
  try{const u=URL.createObjectURL(blob);const a=document.createElement("a");a.href=u;a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);return true}catch(e){return false}
}
/* ============ Informe imagen · diseño A (07/11/2026): estilo de la app, modo día (azul y celeste) ============
   Banda azul con escudos y marcador, línea de tiempo 0–fin con goles y tarjetas, lista de goles con asistencias
   y tarjeta del jugador del partido con sus goles y asistencias. */
async function buildReport(){
  const m=S.match;const fs=finalStats();const evs=activeEvents();
  const W=1080,H=1350;const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  try{await document.fonts.ready}catch(e){}
  const D='"Archivo", "Arial Narrow", Arial, sans-serif',B='"Archivo", Arial, sans-serif';
  const AZ="#0B4F7C",AC="#1874B0",CE="#7DD3F7",TX="#0E2A40",MU="#46607A",FO="#F7FBFE",BO="#C9E4F4",SO="#D9EEFA",AM="#F4B400",RO="#d6332a";
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  const fit=(t,max,size,weight,fam)=>{let s=size;g.font=`${weight} ${s}px ${fam}`;while(s>14&&g.measureText(t).width>max){s-=2;g.font=`${weight} ${s}px ${fam}`}return s};
  g.fillStyle=FO;g.fillRect(0,0,W,H);
  // Banda superior con líneas de cancha
  const TOPH=560;g.fillStyle=AZ;g.fillRect(0,0,W,TOPH);
  g.save();g.strokeStyle="rgba(255,255,255,.12)";g.lineWidth=4;g.beginPath();g.arc(W/2,TOPH,170,Math.PI,2*Math.PI);g.stroke();g.strokeRect(340,-4,400,120);g.restore();
  const mk=S.marca||{};
  let fd=null;try{const p=String(m.fecha||"").split("-");if(p.length===3)fd=new Date(+p[0],+p[1]-1,+p[2])}catch(e){}
  const DS=["DOM","LUN","MAR","MIÉ","JUE","VIE","SÁB"],MS=["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"];
  g.fillStyle=CE;g.textAlign="left";const cTx=((m.competicion||"")+(m.categoria?" · CAT. "+m.categoria:"")).toUpperCase();fit(cTx,600,30,700,D);g.fillText(cTx,60,78);
  g.textAlign="right";g.font=`700 30px ${D}`;g.fillText(fd?DS[fd.getDay()]+" "+fd.getDate()+" "+MS[fd.getMonth()]+" "+fd.getFullYear():dmy(m.fecha),W-60,78);
  const local=m.localia!=="Visitante";const L=local?TEAM:m.rival,R=local?m.rival:TEAM;
  const sL=local?fs.gf:fs.gc,sR=local?fs.gc:fs.gf;
  // Escudos en círculo blanco y nombres en dos líneas
  const escudo=async(nombre,cx,cy)=>{g.fillStyle="#fff";g.beginPath();g.arc(cx,cy,95,0,Math.PI*2);g.fill();
    if(nombre===TEAM){if(mk.logo){try{const li=await loadImg(blobUrl(mk.logo));const k=Math.min(140/li.width,140/li.height);g.drawImage(li,cx-li.width*k/2,cy-li.height*k/2,li.width*k,li.height*k)}catch(e){}}else{g.fillStyle=AZ;g.font=`800 60px ${D}`;g.textAlign="center";g.fillText("J",cx,cy+20)}}
    else await drawCrest(g,nombre,cx,cy,120)};
  const nombreEq=(nombre,cx)=>{const w=String(nombre||"").trim().split(/\s+/);let a=w[0]||"",b=w.slice(1).join(" ");if(nombre===TEAM){a="JAGUARES";b="DE CÓRDOBA"}
    g.textAlign="center";g.fillStyle="#fff";fit(a.toUpperCase(),300,46,800,D);g.fillText(a.toUpperCase(),cx,378);
    if(b){g.fillStyle=CE;fit(b.toUpperCase(),300,30,800,D);g.fillText(b.toUpperCase(),cx,414)}};
  await escudo(L,195,220);await escudo(R,885,220);nombreEq(L,195);nombreEq(R,885);
  // Marcador
  // Cada cifra cabe entre el escudo (radio 95) y el punto central: con marcadores abultados (12–0) la letra se achica y no tapa el escudo
  const maxC=(W/2-42)-(195+95+18);let fzM=250;g.font=`800 ${fzM}px ${D}`;while(fzM>120&&Math.max(g.measureText(String(sL)).width,g.measureText(String(sR)).width)>maxC){fzM-=6;g.font=`800 ${fzM}px ${D}`}
  const yM=Math.round(262+fzM*.36);g.fillStyle="#fff";g.textAlign="right";g.fillText(String(sL),W/2-42,yM);g.textAlign="left";g.fillText(String(sR),W/2+42,yM);
  g.fillStyle=CE;g.beginPath();g.arc(W/2,262,20,0,Math.PI*2);g.fill();
  // Resultado
  const epx=m.estadoPartido;const res=(epx&&epx.estado!=="Finalizado")?(epx.estado.toUpperCase()+" · MIN "+epx.minuto+(epx.motivo?" · "+epx.motivo.toUpperCase():"")):(fs.gf>fs.gc?"VICTORIA":fs.gf===fs.gc?"EMPATE":"DERROTA");
  g.font=`800 34px ${D}`;const rw=Math.min(900,g.measureText(res).width+80);g.fillStyle=CE;rr(W/2-rw/2,468,rw,56,28);g.fill();g.fillStyle="#06263C";g.textAlign="center";fit(res,rw-40,34,800,D);g.fillText(res,W/2,508);
  // Línea de tiempo
  const goles=evs.filter(e=>e.tipo==="gol"),tarj=evs.filter(e=>e.tipo==="amarilla"||e.tipo==="roja"||e.tipo==="amon_ct");
  const DUR=Math.max(dur(),...evs.map(e=>Number(e.minuto)||0));
  let y=600;g.textAlign="left";g.fillStyle=AC;g.font=`700 26px ${D}`;g.fillText("LÍNEA DE TIEMPO",50,y);
  const X0=60,X1=W-60,TY=700,xm=mn=>X0+(X1-X0)*Math.min(1,Math.max(0,(Number(mn)||0)/DUR));
  g.fillStyle=SO;rr(X0,TY-4,X1-X0,8,4);g.fill();
  g.save();g.setLineDash([6,6]);g.strokeStyle="#9CC3DD";g.lineWidth=3;g.beginPath();g.moveTo(xm(DUR/2),TY-18);g.lineTo(xm(DUR/2),TY+18);g.stroke();g.restore();
  const usados=[];const fila=x=>{let f=0;while(f<2&&usados.some(u=>u.f===f&&Math.abs(u.x-x)<32))f++;usados.push({x,f});return f};
  const balon=(x,yy,c)=>{g.fillStyle="#fff";g.strokeStyle=c;g.lineWidth=2.5;g.beginPath();g.arc(x,yy,14,0,Math.PI*2);g.fill();g.stroke();g.fillStyle=c;g.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;g[i?"lineTo":"moveTo"](x+Math.cos(a)*6,yy+Math.sin(a)*6)}g.closePath();g.fill()};
  goles.forEach(e=>{const x=xm(e.minuto),f=fila(x);balon(x,TY-f*30,e.jugador?AZ:MU)});
  tarj.forEach(e=>{const x=xm(e.minuto),f=fila(x);g.fillStyle=(e.tipo==="roja"||(e.tipo==="amon_ct"&&e.color==="roja"))?RO:AM;rr(x-8,TY-f*30-12,16,24,3);g.fill()});
  g.fillStyle=MU;g.font=`600 20px ${B}`;g.textAlign="left";g.fillText("0'",X0-6,TY+42);g.textAlign="center";g.fillText(Math.round(DUR/2)+"'",xm(DUR/2),TY+42);g.textAlign="right";g.fillText(DUR+"'",X1+6,TY+42);
  // Lista de goles y tarjetas (dos columnas)
  const nc=id=>typeof corto==="function"?corto(id):shortName(id);
  const items=goles.map(e=>({mn:e.minuto,t:e.jugador?nc(e.jugador):"Autogol rival",s:e.rel?"("+nc(e.rel)+")":""})).concat(tarj.map(e=>({mn:e.minuto,card:(e.tipo==="roja"||(e.tipo==="amon_ct"&&e.color==="roja"))?RO:AM,t:e.tipo==="amon_ct"?(e.detalle||"Cuerpo técnico"):nc(e.jugador),s:""})));
  y=TY+92;
  const mvpH=m.mvp?290:0,FOOT=64,lim=H-FOOT-24-(mvpH?mvpH+24:0);
  if(items.length){const filas=Math.ceil(items.length/2);let lh=Math.min(44,Math.max(30,Math.floor((lim-y)/Math.max(1,filas))));const fz=Math.min(27,lh-12);
    items.forEach((it,i)=>{const c=Math.floor(i/filas),f=i%filas,x=c?560:60,yy=y+f*lh+fz;
      g.textAlign="right";g.fillStyle=AC;g.font=`800 ${fz+3}px ${D}`;g.fillText(it.mn+"'",x+52,yy);
      let xx=x+66;if(it.card){g.fillStyle=it.card;rr(xx,yy-fz+4,15,fz-2,3);g.fill();xx+=26}
      g.textAlign="left";g.fillStyle=TX;g.font=`${it.card?500:700} ${fz}px ${B}`;g.fillText(it.t,xx,yy);
      if(it.s){const w=g.measureText(it.t).width;g.fillStyle=MU;g.font=`500 ${Math.round(fz*.8)}px ${B}`;g.fillText(" "+it.s,xx+w+4,yy)}});
    y+=filas*lh+24}
  else{g.textAlign="left";g.fillStyle=MU;g.font=`500 26px ${B}`;g.fillText("Sin goles ni tarjetas.",60,y+26);y+=60}
  // Jugador del partido
  if(m.mvp){
    const top=Math.max(y,H-FOOT-24-mvpH);g.fillStyle="#fff";rr(50,top,W-100,mvpH-20,28);g.fill();g.strokeStyle=BO;g.lineWidth=2;g.stroke();
    const cx=50+30+90,cy=top+(mvpH-20)/2,rad=85;
    g.save();g.beginPath();g.arc(cx,cy,rad,0,Math.PI*2);g.closePath();g.fillStyle=SO;g.fill();g.clip();
    const u=fotoUrl(m.mvp);if(u){try{const img=await loadImg(u);const s=Math.max(2*rad/img.width,2*rad/img.height);g.drawImage(img,cx-img.width*s/2,cy-img.height*s/2,img.width*s,img.height*s)}catch(e){}}
    else{g.fillStyle=AZ;g.font=`800 ${Math.round(rad*.8)}px ${D}`;g.textAlign="center";g.textBaseline="middle";g.fillText(initials(m.mvp),cx,cy);g.textBaseline="alphabetic"}
    g.restore();g.strokeStyle=AM;g.lineWidth=10;g.beginPath();g.arc(cx,cy,rad,0,Math.PI*2);g.stroke();
    const tx=cx+rad+36,maxW=W-50-30-tx;g.textAlign="left";g.fillStyle=AC;g.font=`700 26px ${D}`;g.fillText("★ JUGADOR DEL PARTIDO",tx,top+58);
    const nm=(player(m.mvp)?.nombre||"").toUpperCase().split(/\s+/);const l1=nm.slice(0,Math.ceil(nm.length/2)).join(" "),l2=nm.slice(Math.ceil(nm.length/2)).join(" ");
    g.fillStyle=TX;const fz=Math.min(fit(l1,maxW,52,800,D),fit(l2||l1,maxW,52,800,D));g.font=`800 ${fz}px ${D}`;g.fillText(l1,tx,top+58+fz+4);if(l2)g.fillText(l2,tx,top+58+2*fz+4);const finNom=top+58+(l2?2:1)*fz+4;
    const ng=goles.filter(e=>e.jugador===m.mvp).length,na=goles.filter(e=>e.rel===m.mvp).length;
    const chips=[ng?ng+(ng===1?" gol":" goles"):"",na?na+(na===1?" asistencia":" asistencias"):""].filter(Boolean);
    let chx=tx;const chy=finNom+18;g.font=`700 22px ${B}`;chips.forEach(c=>{const w=g.measureText(c).width+32;g.fillStyle=SO;rr(chx,chy,w,40,20);g.fill();g.fillStyle=AZ;g.fillText(c,chx+16,chy+28);chx+=w+10});
  }
  // Pie
  g.fillStyle=AZ;g.fillRect(0,H-FOOT,W,FOOT);g.fillStyle="#fff";g.textAlign="center";const pie="JAGUARES DE CÓRDOBA · SUB-15 · DT "+(defaultStaff().dt||"").toUpperCase();fit(pie,W-80,26,600,D);g.fillText(pie,W/2,H-FOOT/2+9);
  return new Promise(res=>cv.toBlob(b=>res({blob:b,url:cv.toDataURL("image/png")}),"image/png"));
}

async function drawCrest(g,name,cx,cy,w){const eid=escudoId(name);if(eid){try{const im=await loadImg(blobUrl(eid));const b=w*1.1;const k=Math.min(b/im.width,b/im.height);g.drawImage(im,cx-im.width*k/2,cy-im.height*k/2,im.width*k,im.height*k);return}catch(e){}}drawRivalCrest(g,name,cx,cy,w)}
function wrapText(g,t,x,y,maxW,lh){const w=t.split(" ");let line="",lines=[];for(const s of w){const tt=line?line+" "+s:s;if(g.measureText(tt).width>maxW&&line){lines.push(line);line=s}else line=tt}lines.push(line);lines.slice(0,2).forEach((l,i)=>g.fillText(l,x,y+(i-(Math.min(lines.length,2)-1)/2)*lh))}
function loadImg(u){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u})}

/* ============ Vista: Ajustes (DT) ============ */
function viewAjustes(){
  const n=S.roster?.jugadores?.length||0;const nf=Object.keys(S.fotos).length;
  const t=LS.get("theme","auto");const mk=S.marca||{};
  return `<section class="sec"><h2>Apariencia</h2><div class="seg">${[["auto","Automático"],["light","Día"],["dark","Noche"]].map(([k,l])=>`<button class="${t===k?"on":""}" data-act="themeSet" data-v="${k}">${l}</button>`).join("")}</div><p class="hint">Automático sigue el modo del teléfono. También puedes cambiarlo con el botón ${themeIcon()} del marcador.</p></section>
  <section class="sec"><h2>Club y entrenador</h2>
   <div class="brand">${mk.logo?`<img src="${blobUrl(mk.logo)}" alt="Escudo">`:'<span class="av">FC</span>'}<div class="meta"><strong>Escudo de Jaguares de Córdoba</strong><p class="hint">Aparece en el marcador, el informe y la imagen para WhatsApp. Mejor en PNG con fondo transparente.</p></div></div>
   ${S.assets?`<button class="btn sm" data-act="pick" data-for="logoIn">Subir escudo</button>`:""}
   <div class="brand">${mk.dt?`<span class="av"><img src="${blobUrl(mk.dt)}" alt=""></span>`:'<span class="av">DT</span>'}<div class="meta"><strong>${esc(defaultStaff().dt)}</strong><p class="hint">Tu foto aparece en el informe y en la imagen para WhatsApp.</p></div></div>
   ${S.assets?`<button class="btn sm" data-act="pick" data-for="dtIn">Subir mi foto</button>`:'<div class="banner warn">Solo quien edita la app puede subir imágenes.</div>'}</section>
  ${typeof window.importarEscudosDrive==="function"?`<section class="sec"><h2>Escudos de rivales</h2><p class="hint">Se toman de tu carpeta de Drive con los escudos nombrados como cada club (por ejemplo «ESTRELLAS DE TIERRALTA.png»). La app pone el escudo según el nombre del rival; si alguno no corresponde, cámbialo con «Cambiar escudo» en la pestaña Partido.${(S.escudos?.lista||[]).length?` <strong>${S.escudos.lista.length} escudos importados.</strong>`:""}</p>
   <label class="f">Carpeta de Drive (nombre o enlace)<input id="escCarpeta" value="${esc(LS.get("escCarpeta","ESCUDOS"))}"></label><button class="btn pri wide" data-act="importEsc">Importar escudos nuevos desde Drive</button><button class="btn wide" data-act="importEsc" data-todo="1">Volver a importar todos</button><p class="hint">Solo se procesan los escudos nuevos o modificados en la carpeta; los borrados se quitan de la lista.</p></section>`:""}
  <section class="sec"><h2>Hoja de pruebas</h2><p class="hint">Para probar la sincronización sin tocar tus datos: en Google Drive abre tu hoja, usa Archivo → Hacer una copia y pega aquí el enlace de la copia.</p>
   <label class="f">Enlace o ID de la copia<input id="hojaId" value="${esc(S.hoja?.testId||"")}" placeholder="https://docs.google.com/spreadsheets/d/…"></label>
   <label class="row" style="gap:8px"><input type="checkbox" id="hojaTest" ${S.hoja?.test?"checked":""} style="width:22px;height:22px"><span>Usar la hoja de pruebas</span></label>
   <button class="btn pri wide" data-act="saveHoja">Guardar</button>${S.hoja?.test?'<div class="banner ok">La app lee y escribe en la copia. Desmarca la casilla y guarda para volver a tu hoja real.</div>':""}</section>
  <section class="sec"><h2>Plantilla</h2><p class="hint">${n?`${n} jugadores cargados${S.roster.actualizado?" · actualizada "+new Date(S.roster.actualizado).toLocaleString("es-CO"):""}.`:"Aún no se ha cargado la plantilla."} Vuelve a cargarla cuando cambie la disponibilidad o agregues jugadores.</p>
   <button class="btn pri wide" data-act="loadRoster">Cargar plantilla desde la hoja</button></section>
  <section class="sec"><h2>Fotos</h2><p class="hint">${nf} de ${n} jugadores con foto. Elige varias imágenes a la vez, nombradas con el ID del jugador (P01.jpg, P02.jpg…). Se reducen y se guardan de forma privada en la app.</p>
   ${S.isOwner?`<div class="sec" style="background:var(--surface-2);gap:8px"><strong>Importar desde una carpeta de Drive</strong><p class="hint">Pon en una carpeta de tu Drive las fotos nombradas P01.jpg, P02.jpg…, además de escudo.png y dt.jpg. Escribe el nombre de la carpeta (por ejemplo FOTOS APP) o pega su enlace: el puente las toma directamente de Drive.</p><label class="f">Nombre o enlace de la carpeta<input id="drvCarpeta" value="${esc(LS.get("drvCarpeta",""))}" placeholder="FOTOS APP"></label><button class="btn pri wide" data-act="importDrive">Importar desde Drive</button></div>`:""}
   ${S.assets?`<button class="btn sky wide" data-act="pick" data-for="fotosIn">Subir fotos</button>`:'<div class="banner warn">Solo quien edita la app puede subir fotos.</div>'}
   <div class="row">${(S.roster?.jugadores||[]).map(j=>`<span title="${esc(j.nombre)}">${avatar(j.id)}</span>`).join("")}</div></section>
  <section class="sec"><h2>Cuerpo técnico</h2><p class="hint">Nombres que aparecen por defecto en cada partido.</p><div class="grid2">${STAFF.map(([k,l])=>`<label class="f">${l}<input id="cfg_${k}" data-cfg="${k}" value="${esc(defaultStaff()[k]||"")}"></label>`).join("")}</div><button class="btn pri wide" data-act="saveStaff">Guardar cuerpo técnico</button></section>
  <section class="sec"><h2>Dorsales</h2><p class="hint">Cada jugador tiene un dorsal fijo. Cámbialo aquí; se guarda en la app y en la columna Dorsal de tu hoja.</p>
   <div class="plist">${(S.roster?.jugadores||[]).map(j=>`<div class="prow">${avatar(j.id)}<span class="meta"><span class="nm">${esc(j.nombre)}</span><span class="ps"><span class="ab">${esc(posLine(j))}</span></span></span><input id="dor_${j.id}" data-dor="${j.id}" inputmode="numeric" maxlength="3" value="${esc(j.dorsal||"")}" aria-label="Dorsal de ${esc(j.nombre)}" style="width:64px;min-height:44px;text-align:center;font-family:var(--display);font-size:1.3rem;font-weight:700;background:var(--surface-2);border:1px solid var(--border);border-radius:10px"></div>`).join("")}</div>
   <button class="btn pri wide" data-act="saveDorsales">Guardar dorsales</button></section>
  <section class="sec"><h2>Nombre en el informe</h2><p class="hint">En el informe cada jugador aparece con su inicial y apellido. Si alguno sale mal (por ejemplo, un segundo nombre tomado como apellido), escríbelo aquí; vacío = automático.</p>
   <div class="plist">${(S.roster?.jugadores||[]).map(j=>`<div class="prow"><span class="meta"><span class="nm">${esc(j.nombre)}</span></span><input id="cor_${j.id}" data-cor="${j.id}" maxlength="22" value="${esc((S.cortos||{})[j.id]||"")}" placeholder="${esc(cortoAuto(j.nombre))}" aria-label="Nombre corto de ${esc(j.nombre)}" style="width:140px;min-height:44px;padding:0 10px;background:var(--surface-2);border:1px solid var(--border);border-radius:10px"></div>`).join("")}</div>
   <button class="btn pri wide" data-act="saveCortos">Guardar nombres</button></section>
  <section class="sec"><h2>Acceso y asistentes</h2><p class="hint">Entraste como <strong>${S.isOwner?"DT":"asistente"}</strong>. Para que un asistente o PF anote desde su teléfono, envíale el enlace de invitación: al abrirlo, su app queda configurada con la clave de asistente (solo puede ver el partido, mover el reloj y registrar eventos).</p>
   <button class="btn sky wide" data-act="invAsis">Copiar enlace para asistente</button><div id="invOut">${S._inv?`<label class="f">Enlace para el asistente<input id="invLink" class="tin" readonly value="${esc(S._inv)}" onclick="this.select()"></label>`:""}</div>
   <button class="btn wide" data-act="logout">Cerrar sesión en este teléfono</button></section>
  ${S.isOwner?`<section class="sec"><h2>Enlace para padres</h2><p class="hint">Quien abra este enlace ve el partido activo minuto a minuto: marcador, alineación, cambios, tarjetas y goles. No ve notas, valoraciones, lesiones ni datos de la hoja, y no puede anotar nada.</p>
   <button class="btn sky wide" data-act="invPadres">Copiar enlace para padres</button>${S._invP?`<label class="f">Enlace para padres<input id="invPLink" class="tin" readonly value="${esc(S._invP)}" onclick="this.select()"></label>`:""}
   <label class="row" style="gap:10px"><input type="checkbox" data-act="toggleFans" ${S.fans&&S.fans.on?"checked":""} style="width:22px;height:22px"><span>Permitir aplausos de los padres (solo reacciones positivas, sin comentarios)</span></label>
   <button type="button" class="lnk" data-act="renovarPadres" style="align-self:flex-start">Cambiar enlace (el anterior deja de funcionar)</button></section>`:""}
  ${registroHtml()}
  ${S.match?`<section class="sec"><h2>Partido activo</h2><p class="hint">${esc(S.match.rival||"")} · ${esc(dmy(S.match.fecha))}</p><button class="btn wide" data-act="closeMatch">Cerrar partido activo</button></section>`:""}`;
}
function registroHtml(){
  const list=(S.allMatches||(S.match&&S.mid?[Object.assign({_id:S.mid},S.match)]:[])).slice().sort((a,b)=>(b.fecha||"").localeCompare(a.fecha||"")||(b.creado||0)-(a.creado||0));
  const estado=m=>{const sy=m.sync||{};const n=["partidos","stats","eventos","lesiones","sanciones","informe"].filter(k=>sy[k]).length;return n===6?'<span class="chip b">En la hoja</span>':n?'<span class="chip sus">Sincronización parcial</span>':(m.reloj?.fin2?'<span class="chip ina">Sin sincronizar</span>':(m.reloj?.inicio1?'<span class="chip les">En juego</span>':'<span class="chip ina">Preparado</span>'))};
  return `<section class="sec"><h2>Registro de partidos</h2><p class="hint">Todos los partidos guardados en la app. Abre uno para revisarlo o bórralo si fue una prueba.</p>
   ${list.length?`<div class="plist">${list.map(m=>`<div class="prow" style="flex-wrap:wrap"><span class="meta"><span class="nm">${esc((m.ptId?m.ptId+" · ":"")+"vs "+(m.rival||"Sin rival"))}</span><span class="ps">${esc(dmy(m.fecha))} · ${esc(m.competicion||"")}${m._id===S.mid?" · activo":""}</span></span>${estado(m)}<span class="row" style="gap:6px">${m._id!==S.mid?`<button class="btn sm" data-act="openMatch" data-id="${m._id}">Abrir</button>`:""}<button class="btn sm" data-act="delMatch" data-id="${m._id}">Borrar</button></span></div>`).join("")}</div>`:'<p class="hint">Aún no hay partidos guardados.</p>'}</section>`;
}
async function deleteMatch(mid){
  if(S.db){
    try{const q=await S.db.collection("partidos/"+mid+"/eventos").get();for(const d of q.docs){await S.db.doc("partidos/"+mid+"/eventos/"+d.id).delete()}await S.db.doc("partidos/"+mid).delete()}
    catch(e){toast("No se pudo borrar todo. Revisa la conexión e inténtalo de nuevo.");return false}
  }
  S.queue=S.queue.filter(q=>q.mid!==mid);saveQueue();
  if(S.mid===mid){S.estado={actual:null};try{await writeDoc("config/estado",S.estado)}catch(e){}subscribeMatch(null)}
  if(S.allMatches)S.allMatches=S.allMatches.filter(m=>m._id!==mid);
  cacheLocal();return true;
}
function galeriaHtml(){
  const g=S.match?.galeria||[];
  return `<section class="sec"><h2>Galería</h2><p class="hint">Foto del equipo presente en el partido, como evidencia. Aparece en el Informe.</p>
   ${g.length?`<div class="gal">${g.map(a=>`<figure><img src="${blobUrl(a)}" alt="Foto del equipo">${S.assets?`<button class="btn sm del" data-act="delGal" data-id="${esc(a)}">Quitar</button>`:""}</figure>`).join("")}</div>`:'<p class="hint">Aún no hay fotos de este partido.</p>'}
   ${S.assets?`<button class="btn sky wide" data-act="pick" data-for="galIn">Subir foto del equipo</button>`:""}</section>`;
}
function shrinkMax(file,M){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const i=new Image();i.onload=()=>{const s=Math.min(1,M/Math.max(i.width,i.height));const c=document.createElement("canvas");c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),"image/jpeg",.85)};i.onerror=rej;i.src=u})}
async function uploadGaleria(files){
  if(!S.assets||!S.match){toast("Activa un partido para subir fotos.");return}
  toast("Subiendo "+files.length+" foto(s)…");const ids=[];
  for(const f of files){try{const b=await shrinkMax(f,1200);const r=await S.assets.upload(b,{type:"image/jpeg"});ids.push(r.id)}catch(e){}}
  if(ids.length){await setMatch({galeria:[...(S.match.galeria||[]),...ids]});toast(ids.length+" foto(s) en la galería.")}else toast("No se pudo subir la foto.");
}
async function uploadMarca(kind,file){
  if(!S.assets)return;
  try{const blob=kind==="logo"?await shrinkContain(file,320):await shrink(file);const r=await S.assets.upload(blob,{type:kind==="logo"?"image/png":"image/jpeg"});S.marca=Object.assign({},S.marca,{[kind]:r.id});cacheLocal();try{await writeDoc("config/marca",S.marca)}catch(e){}render();toast(kind==="logo"?"Escudo guardado.":"Foto guardada.")}
  catch(e){toast("No se pudo subir la imagen.")}
}
function shrinkContain(file,S0){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=S0;c.height=S0;const g=c.getContext("2d");const s=Math.min(S0/i.width,S0/i.height);g.drawImage(i,(S0-i.width*s)/2,(S0-i.height*s)/2,i.width*s,i.height*s);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),"image/png")};i.onerror=rej;i.src=u})}
async function uploadFotos(files){
  if(!S.assets){toast("Esta vista no permite subir imágenes.");return}let ok=0,bad=[];toast("Subiendo "+files.length+" foto(s)…");
  for(const f of files){
    const m=/(P\d{2})/i.exec(f.name);if(!m||!player(m[1].toUpperCase())){bad.push(f.name);continue}
    const id=m[1].toUpperCase();
    try{const blob=await shrink(f);const r=await S.assets.upload(blob,{type:"image/jpeg"});S.fotos[id]=r.id;ok++}catch(e){bad.push(f.name);S._upErr=(e&&(e.code||e.message))||"error"}
  }
  cacheLocal();try{await writeDoc("config/fotos",{map:S.fotos})}catch(e){}
  render();toast(`${ok} foto(s) guardada(s)`+(bad.length?` · sin asignar: ${bad.slice(0,3).join(", ")}`:"")+(S._upErr?` (${S._upErr})`:""));S._upErr=null;
}
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const i=new Image();i.onload=()=>{const W=300,H=400;const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");const s=Math.max(W/i.width,H/i.height);g.drawImage(i,(W-i.width*s)/2,(H-i.height*s)/2,i.width*s,i.height*s);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),"image/jpeg",.85)};i.onerror=rej;i.src=u})}

/* ============ Hoja modal ============ */
function sheet(html){$("#layer").innerHTML=`<div class="scrim" data-act="scrim"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`}
function closeSheet(){$("#layer").innerHTML="";pending=null}

/* ============ Acciones ============ */
document.addEventListener("click",async ev=>{
  const el=ev.target.closest("[data-act]");if(!el)return;
  const a=el.dataset.act;
  if(a==="scrim"){if(ev.target===el)closeSheet();return}
  const id=el.dataset.id;
  switch(a){
    case "tab":S.view=el.dataset.v;closeSheet();if(S.revMid&&(S.view==="vivo"||S.view==="partido"))revisar(null);render();window.scrollTo(0,0);break;
    case "revisar":revisar(id||null);render();break;
    case "close":closeSheet();break;
    case "loadRoster":el.disabled=true;el.textContent="Leyendo la hoja…";try{await loadRosterFromSheet();toast("Plantilla cargada.")}catch(e){toast(gsErrorText(e))}render();break;
    case "loadMatches":el.disabled=true;try{await loadSheetMatches()}catch(e){toast(gsErrorText(e))}render();break;
    case "newDraft":S.draft=null;S.draft={fecha:todayStr(),comp:"Liga Departamental",cat:LS.get("ultCat","2011"),rival:"",loc:"Local",micro:microAuto(todayStr()),dur:S.roster?.duracion||80,cupo:cupoFor("Liga Departamental"),ptId:null,row:null,convocados:[],formacion:"4-4-2",coords:null,slots:Array(11).fill(null),editing:null};saveDraft();render();break;
    case "ordJug":LS.set("ordenJug",el.dataset.v);jlRefrescar();break;
    case "jlClr":{const w=el.closest("[data-jl]"),o=w&&JL[w.dataset.jl];if(o){o.q="";const i=w.querySelector("input");if(i){i.value="";i.focus()}jlRefrescar(w)}break}
    case "conv":{const d=S.draft;const i=d.convocados.indexOf(id);if(i>=0){d.convocados.splice(i,1);const k=d.slots.indexOf(id);if(k>=0)d.slots[k]=null}else d.convocados.push(id);saveDraft();render();break}
    case "slot":if(S.dragMode)return;openSlotPicker(Number(el.dataset.i));break;
    case "pickSlot":{const d=S.draft;const i=Number(el.dataset.i);if(id){const k=d.slots.indexOf(id);if(k>=0&&k!==i)d.slots[k]=d.slots[i];if(!d.convocados.includes(id))d.convocados.push(id)}d.slots[i]=id||null;saveDraft();closeSheet();render();break}
    case "notaPick":{const id=el.dataset.id,nv=cierre().notas[id];sheet(`<h3>Nota de ${esc(dorsalPre(id)+shortName(id))}</h3><p class="hint">De 1 a 10. Va a Stats_Partido.</p>
      <div class="ngrid">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button class="btn ${nv===n?"pri":""}" data-act="notaSet" data-id="${id}" data-v="${n}">${n}</button>`).join("")}</div>
      <div class="row"><button class="btn wide" data-act="notaSet" data-id="${id}" data-v="">Quitar nota</button><button class="btn wide" data-act="close">Cancelar</button></div>`);break}
    case "rpePick":case "rpeTodos":{const id=a==="rpePick"?el.dataset.id:null,rv=id?cierre().rpe[id]:null,mn=id?(finalStats().rows.find(r=>r.id===id)||{}).mins:0;
      sheet(`<h3>${id?"RPE de "+esc(dorsalPre(id)+shortName(id)):"RPE para todos los que jugaron"}</h3><p class="hint">¿Qué tan duro fue el partido? De 1 (muy suave) a 10 (máximo).${id?"":" Luego ajustas solo a los que fueron distintos."}</p>
      <div class="plist">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button class="prow${rv===n?" on":""}" data-act="rpeSet" data-id="${id||""}" data-v="${n}" style="min-height:44px"><span class="meta"><span class="nm">${n} · ${RPE_TXT[n]}</span>${id&&mn?`<span class="ps">${mn}' × ${n} = ${mn*n} u. a.</span>`:""}</span></button>`).join("")}</div>
      <div class="row">${id?`<button class="btn wide" data-act="rpeSet" data-id="${id}" data-v="">Quitar RPE</button>`:""}<button class="btn wide" data-act="close">Cancelar</button></div>`);break}
    case "rpeSet":{const c=cierre(),n=parseInt(el.dataset.v,10),id=el.dataset.id;
      if(id)c.rpe[id]=n>0?n:null;else finalStats().rows.filter(r=>r.mins>0&&!player(r.id)?.invitado).forEach(r=>{c.rpe[r.id]=n});
      saveCierre(true);closeSheet();render();if(!id)toast("RPE "+n+" para todos los que jugaron.");break}
    case "rpeHoja":{const m=S.match,pt=m.ptId,c=cierre();if(!pt)break;el.disabled=true;el.textContent="Actualizando…";
      try{const rows=await readRange("Stats_Partido!A1:F1500");const ups=[];rows.forEach((r,i)=>{if(!r)return;const esP=r[1]===pt||String(r[0]||"").startsWith(pt+" · ");const jid=r[5]||String(r[4]||"").split(" · ")[0];if(esP&&jid&&c.rpe[jid]>0)ups.push({fila:i+1,v:c.rpe[jid]})});
        if(!ups.length){toast("No encontré filas de "+pt+" con RPE para escribir.");render();break}
        let k=0;while(k<ups.length){let j=k;while(j+1<ups.length&&ups[j+1].fila===ups[j].fila+1)j++;const blk=ups.slice(k,j+1);await gs("update_values",{range:`Stats_Partido!Q${blk[0].fila}:Q${blk[blk.length-1].fila}`,values:blk.map(u=>[u.v])});k=j+1}
        toast("RPE actualizado en la hoja: "+ups.length+" jugadores de "+pt+".")}
      catch(x){toast("No se pudo actualizar el RPE. Revisa la señal e inténtalo de nuevo.")}
      render();break}
    case "notaSet":{const c=cierre(),n=parseInt(el.dataset.v,10);c.notas[el.dataset.id]=n>0?n:null;saveCierre(true);closeSheet();render();break}
    case "toggleDrag":S.dragMode=!S.dragMode;render();break;
    case "resetCoords":S.draft.coords=null;saveDraft();render();break;
    case "saveForm":sheet(`<h3>Guardar formación propia</h3><label class="f">Nombre<input id="formName" maxlength="24" placeholder="Ej. 4-4-2 rombo"></label><div class="row"><button class="btn pri" style="flex:1" data-act="saveFormGo">Guardar</button><button class="btn" data-act="close">Cancelar</button></div>`);break;
    case "saveFormGo":{const nm=($("#formName").value||"").trim();if(!nm){toast("Escribe un nombre.");return}const d=S.draft;S.forms=Object.assign({},S.forms,{[nm]:draftCoords(d).map(c=>c.slice())});d.formacion=nm;d.coords=null;saveDraft();cacheLocal();try{await writeDoc("config/formaciones",{map:S.forms})}catch(e){}closeSheet();render();toast("Formación guardada.");break}
    case "saveMatch":{const d=S.draft,m=S.match;
      if(d&&!d.editing&&!S.revMid&&S.mid&&m?.reloj?.inicio1&&!m.reloj.fin2){sheet(`<h3>El partido anterior no tiene final</h3><p class="hint">El partido vs ${esc(m.rival||"")} sigue con el reloj corriendo (min. ${curMinute()}). Si no marcas el final, sus minutos quedarán mal.</p><button class="btn pri wide" data-act="saveMatchFin">Marcar final y activar el nuevo</button><button class="btn wide" data-act="saveMatchGo">Activar sin marcar el final</button><button class="btn wide" data-act="close">Cancelar</button>`);break}
      await saveMatch();break}
    case "saveMatchFin":{const r=Object.assign({},S.match?.reloj||{});r.fin2=Date.now();await setMatch({reloj:r});closeSheet();await saveMatch();break}
    case "saveMatchGo":closeSheet();await saveMatch();break;
    case "clock":{const k=el.dataset.k;const r=Object.assign({},S.match.reloj||{});r[k]=Date.now();await setMatch({reloj:r});if(k==="inicio1")keepAwake();break}
    case "clockFix":{const c=clockState();sheet(`<h3>Corregir reloj</h3><p class="hint">Escribe el minuto que marca el árbitro. El reloj se ajusta para ambos teléfonos.</p><div class="minbox"><span class="hint">Minuto actual</span><input id="fixMin" inputmode="numeric" value="${c.min}"></div><button class="btn pri wide" data-act="clockFixGo">Ajustar</button><button class="btn wide" data-act="close">Cancelar</button>`);break}
    case "clockFixGo":{const v=parseInt($("#fixMin").value,10);if(!(v>0))return;const r=Object.assign({},S.match.reloj||{});const c=clockState();const base=c.per===2?half():0;const k=c.per===2?"inicio2":"inicio1";r[k]=Date.now()-((v-1-base)*60000+30000);await setMatch({reloj:r});closeSheet();break}
    case "xiFix":{S._xiOk=null;const tit=(S.match.titulares||[]).filter(Boolean);const conv=(S.match.convocados||[]).filter(i=>!tit.includes(i));const resto=(S.roster?.jugadores||[]).map(j=>j.id).filter(i=>!tit.includes(i)&&!conv.includes(i));const op=ids=>ids.map(i=>`<option value="${esc(i)}">${esc(shortName(i))}</option>`).join("");
      sheet(`<h3>Corregir XI</h3><p class="hint">Cambia a un titular que quedó por error. El correcto toma su misma posición y los minutos se recalculan.</p><label class="hint">Quedó por error</label><select id="xiOut">${op(tit)}</select><label class="hint">Salió de titular realmente</label><select id="xiIn">${conv.length?`<optgroup label="Convocados">${op(conv)}</optgroup>`:""}${resto.length?`<optgroup label="Resto del plantel">${op(resto)}</optgroup>`:""}</select><div id="xiWarn"></div><button class="btn pri wide" data-act="xiFixGo">Corregir</button><button class="btn wide" data-act="close">Cancelar</button>`);break}
    case "xiFixGo":{const out=$("#xiOut")?.value,inn=$("#xiIn")?.value;if(!out||!inn||out===inn)return;
      const evs=activeEvents().filter(e=>e.jugador===out||e.rel===out||(Array.isArray(e.slots)&&e.slots.includes(out)));
      if(evs.length&&S._xiOk!==out+"|"+inn){S._xiOk=out+"|"+inn;$("#xiWarn").innerHTML=`<div class="banner warn"><strong>${esc(shortName(out))} tiene ${evs.length} evento(s):</strong> ${evs.map(e=>esc(e.minuto)+"' "+esc(TIPO_TXT[e.tipo]||e.tipo)).join(", ")}. Si eran del otro jugador, deshazlos y regístralos de nuevo. Toca «Corregir» otra vez para seguir.</div>`;return}
      S._xiOk=null;const tit=(S.match.titulares||[]).map(i=>i===out?inn:i);const conv=(S.match.convocados||[]).slice();if(!conv.includes(inn))conv.push(inn);
      await setMatch({titulares:tit,convocados:conv});closeSheet();toast("XI corregido: "+shortName(inn)+" por "+shortName(out)+".");break}
    case "onfield":if(id)openOnField(id);break;
    case "benchP":openBench(id);break;
    case "minStep":{const i=$("#evMin");i.value=Math.max(1,(parseInt(i.value,10)||1)+Number(el.dataset.d));break}
    case "ev":handleEv(el.dataset.t);break;
    case "assist":{const pen=!!document.getElementById("golPen")?.checked;const ev={tipo:"gol",jugador:pending.id,rel:pen?null:(id||null),minuto:pending.minuto,periodo:pending.periodo};if(pen)ev.penal=true;addEvent(ev);closeSheet();toast(pen?"Gol de penal registrado.":"Gol registrado.");break}
    case "swapGo":addEvent({tipo:"intercambio",jugador:pending.id,rel:id,minuto:pending.minuto,periodo:pending.periodo});closeSheet();toast("Posiciones intercambiadas.");break;
    case "subIn":addEvent({tipo:"cambio",jugador:pending.id,rel:id,minuto:pending.minuto,periodo:pending.periodo});closeSheet();break;
    case "subOut":addEvent({tipo:"cambio",jugador:id,rel:pending.id,minuto:pending.minuto,periodo:pending.periodo});closeSheet();break;
    case "redType":addEvent({tipo:"roja",jugador:pending.id,minuto:pending.minuto,periodo:pending.periodo,detalle:el.dataset.v});closeSheet();break;
    case "injZone":addEvent({tipo:"lesion",jugador:pending.id,minuto:pending.minuto,periodo:pending.periodo,detalle:el.dataset.v});closeSheet();toast("Lesión registrada. Si sale, registra también el cambio.");break;
    case "golRival":pending={id:null};sheet(`<h3>Gol de ${esc(S.match.rival||"rival")}</h3>${minInput()}<label class="f" style="display:flex;align-items:center;gap:10px;font-weight:700"><input type="checkbox" id="grPen" style="width:22px;height:22px"> De penal</label><label class="f">Fue autogol de (opcional)<select id="grAg"><option value="">— No, lo hizo el rival —</option>${(()=>{const stA=computeState(activeEvents()),enC=stA.slots.filter(Boolean);return enC.map(id=>`<option value="${esc(id)}">${esc(player(id).nombre)}</option>`).join("")})()}</select></label><label class="f">Detalle (opcional)<input id="grDet" maxlength="80" placeholder="Ej. tiro libre, cabezazo"></label><button class="btn dan wide" data-act="golRivalGo">Registrar gol rival</button><button class="btn wide" data-act="close">Cancelar</button>`);break;
    case "golRivalGo":{const pen=!!$("#grPen")?.checked,ag=($("#grAg")||{}).value||"",ev={tipo:"gol_rival",minuto:readMin(),periodo:curPeriod(),detalle:[pen?"Penal":"",($("#grDet").value||"").trim()].filter(Boolean).join(" · ")};if(pen)ev.penal=true;if(ag){ev.autogol=ag;ev.ag=true}addEvent(ev);closeSheet();break}
    /* v4.22.3 · Autogol del rival: gol a favor sin goleador ni asistencia (nadie suma goles) */
    case "autogolRival":pending={id:null};sheet(`<h3>Autogol de ${esc(S.match.rival||"el rival")}</h3><p class="hint" style="margin:0 0 8px">Suma el gol a Jaguares sin goleador ni asistencia.</p>${minInput()}<button class="btn pri wide" data-act="autogolRivalGo">Registrar autogol a favor</button><button class="btn wide" data-act="close">Cancelar</button>`);break;
    case "autogolRivalGo":{addEvent({tipo:"gol",jugador:null,ag:true,minuto:readMin(),periodo:curPeriod()});closeSheet();toast("Autogol del rival registrado.");break}
    case "noteFree":pending={id:null,minuto:curMinute(),periodo:curPeriod()};noteSheet("Nota del partido");break;
    case "saveNote":{const t=($("#noteTxt").value||"").trim();if(t)addEvent({tipo:"nota",jugador:pending.id||null,minuto:pending.minuto||readMin(),periodo:pending.periodo||curPeriod(),detalle:t});closeSheet();break}
    case "formChange":{const fa=formsAll();sheet(`<h3>Cambio de formación</h3>${minInput()}<div class="acts">${Object.keys(fa).map(k=>`<button class="btn" data-act="formGo" data-v="${esc(k)}">${esc(k)}</button>`).join("")}</div><p class="hint">Los jugadores conservan su orden; luego puedes reubicarlos con cambios.</p><button class="btn wide" data-act="close">Cancelar</button>`);break}
    case "formGo":{const st=computeState(activeEvents());const nm=el.dataset.v;const co=formsAll()[nm];addEvent({tipo:"formacion",formacion:nm,coords:co,slots:st.slots.slice(0,co.length),minuto:readMin(),periodo:curPeriod()});closeSheet();break}
    case "undo":annulEvent(id,true);break;
    case "pick":{const inp=document.getElementById(el.dataset.for);if(inp){inp.value="";inp.click()}break}
    case "delGal":sheet(`<h3>Quitar foto</h3><img src="${blobUrl(id)}" alt="" style="border-radius:10px"><p class="hint">Se quita de la galería de este partido y se borra de la app.</p><button class="btn dan wide" data-act="delGalGo" data-id="${esc(id)}">Quitar foto</button><button class="btn wide" data-act="close">Cancelar</button>`);break;
    case "delGalGo":{await setMatch({galeria:(S.match.galeria||[]).filter(a=>a!==id)});try{await S.assets?.delete(id)}catch(e){}closeSheet();toast("Foto quitada.");break}
    case "ctCard":{const sf=S.match.staff||defaultStaff();const people=STAFF.filter(([k])=>sf[k]).map(([k,l])=>({k,l,n:sf[k]}));
      sheet(`<h3>Tarjeta al cuerpo técnico</h3>${minInput()}<div class="plist">${people.map(p=>`<div class="prow" style="flex-wrap:wrap"><span class="meta"><span class="nm">${esc(p.n)}</span><span class="ps">${esc(p.l)}</span></span><span class="row" style="gap:6px"><button class="btn sm" style="border-left:8px solid var(--yellow)" data-act="ctGo" data-k="${p.k}" data-c="amarilla">Amarilla</button><button class="btn sm" style="border-left:8px solid var(--red)" data-act="ctGo" data-k="${p.k}" data-c="roja">Roja</button></span></div>`).join("")||'<p class="hint">No hay cuerpo técnico registrado para este partido.</p>'}</div><button class="btn wide" data-act="close">Cancelar</button>`);break}
    case "ctGo":{const sf=S.match.staff||defaultStaff();const k=el.dataset.k;const lab=(STAFF.find(x=>x[0]===k)||[,""])[1];addEvent({tipo:"amon_ct",color:el.dataset.c,ct:k,detalle:(sf[k]||"")+" ("+lab+")",minuto:readMin(),periodo:curPeriod()});closeSheet();toast("Tarjeta registrada.");break}
    case "estadoSheet":{const c=clockState();const ep=S.match.estadoPartido||{};const mot=["Lluvia","Tormenta eléctrica","Falta de luz","Cancha en mal estado","Orden público","Inconformidad con el arbitraje","Falta de jugadores","Indisciplina","Otro"];
      S._ep={estado:ep.estado&&ep.estado!=="Finalizado"?ep.estado:"Suspendido",motivo:ep.motivo||"Lluvia",quien:ep.quien||"rival",of:ep.oficial||{gf:3,gc:0}};
      sheet(`<h3>Estado del partido</h3><p class="hint">Si el partido terminó por fuerza mayor, registra en qué minuto y por qué. El reloj se detiene y los minutos de los jugadores se cuentan hasta ese momento.</p>
       <label class="f">Estado<select id="epEstado"><option ${S._ep.estado==="Suspendido"?"selected":""}>Suspendido</option><option ${S._ep.estado==="Abandonado"?"selected":""}>Abandonado</option><option value="Finalizado">Finalizado normalmente</option></select></label>
       <label class="f">Motivo<select id="epMotivo">${mot.map(x=>`<option ${S._ep.motivo===x?"selected":""}>${x}</option>`).join("")}</select></label>
       <div class="minbox"><span class="hint">Minuto</span><input id="epMin" inputmode="numeric" value="${ep.minuto||Math.max(1,c.min)}"></div>
       <fieldset class="f" style="border:1px solid var(--line,#ccd);border-radius:12px;padding:8px 10px"><legend class="hint">Solo si es «Abandonado» por un equipo</legend>
       <label class="f">¿Quién abandonó?<select id="epQuien"><option value="rival" ${S._ep.quien==="rival"?"selected":""}>El rival</option><option value="nuestro" ${S._ep.quien==="nuestro"?"selected":""}>Jaguares</option><option value="ninguno" ${S._ep.quien==="ninguno"?"selected":""}>Ninguno (fuerza mayor)</option></select></label>
       <div class="row" style="gap:8px;align-items:end"><label class="f" style="flex:1">Goles Jaguares (oficial)<input id="epGF" inputmode="numeric" value="${esc(S._ep.of.gf)}"></label><label class="f" style="flex:1">Goles ${esc(S.match.rival||"rival")} (oficial)<input id="epGC" inputmode="numeric" value="${esc(S._ep.of.gc)}"></label></div>
       <p class="hint" style="margin:4px 0 0">Por defecto 3–0 a favor del equipo que no abandonó; cámbialo si el torneo lo define distinto. Las estadísticas de los jugadores se conservan como se jugaron.</p></fieldset>
       <label class="f">Nota (opcional)<input id="epNota" maxlength="120" value="${esc(ep.nota||"")}" placeholder="Ej. se reanuda el miércoles"></label>
       <button class="btn dan wide" data-act="estadoGo">Guardar estado</button><button class="btn wide" data-act="close">Cancelar</button>`);break}
    case "estadoGo":{const est=$("#epEstado").value;const r=Object.assign({},S.match.reloj||{});const now=Date.now();
      if(est==="Finalizado"){await setMatch({estadoPartido:{estado:"Finalizado"}});closeSheet();toast("Estado: finalizado normalmente.");break}
      const min=Math.max(1,Math.min(dur(),parseInt($("#epMin").value,10)||1));
      if(!r.inicio1)r.inicio1=now;if(min<=half()&&!r.fin1)r.fin1=now;if(!r.fin2)r.fin2=now;
      const epN={estado:est,motivo:$("#epMotivo").value,minuto:min,periodo:min<=half()?1:2,nota:($("#epNota").value||"").trim()};
      if(est==="Abandonado"){const q=$("#epQuien").value;if(q!=="ninguno"){let gf=parseInt($("#epGF").value,10),gc=parseInt($("#epGC").value,10);
        if(!(gf>=0&&gf<100&&gc>=0&&gc<100)){toast("Revisa el resultado oficial.");break}
        if(q==="nuestro"&&gf===3&&gc===0){gf=0;gc=3} // el valor por defecto se voltea si abandonó Jaguares
        epN.quien=q;epN.oficial={gf,gc}}else epN.quien="ninguno"}
      await setMatch({reloj:r,estadoPartido:epN});closeSheet();toast("Partido "+est.toLowerCase()+" en el min. "+min+".");break}
    case "invAsis":{el.disabled=true;try{const u=await window.invitacionAsistente();let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(x){}S._inv=u;render();toast(ok?"Enlace copiado: envíalo por WhatsApp.":"Copia el enlace y envíalo por WhatsApp.")}catch(x){toast("Se necesita señal para crear el enlace.")}el.disabled=false;break}
    case "logout":window.__pev_cerrarSesion&&window.__pev_cerrarSesion();break;
    case "importDrive":{const link=($("#drvCarpeta").value||"").trim();if(!link){toast("Escribe el nombre o el enlace de la carpeta.");return}LS.set("drvCarpeta",link);el.disabled=true;el.textContent="Importando… (puede tardar un minuto)";
      try{const r=await window.importarCarpetaDrive(link);const n=Object.keys(r.jugadores||{}).length;
        S.fotos=Object.assign({},S.fotos,r.jugadores||{});await writeDoc("config/fotos",{map:S.fotos});
        if(r.logo||r.dt){S.marca=Object.assign({},S.marca,r.logo?{logo:r.logo}:{},r.dt?{dt:r.dt}:{});await writeDoc("config/marca",S.marca)}
        cacheLocal();render();toast(`${n} foto(s) de jugadores${r.logo?", escudo":""}${r.dt?", foto del DT":""} importadas`+(r.omitidos&&r.omitidos.length?` · sin usar: ${r.omitidos.slice(0,3).join(", ")}`:""))}
      catch(x){const m={carpeta_invalida:"El enlace de la carpeta no es válido.",carpeta_no_encontrada:"No se encontró la carpeta: "+((x&&x.message)||""),server_unavailable:"Sin señal o el puente no respondió."}[x&&x.code];toast(m||("No se pudo importar: "+((x&&(x.message||x.code))||"error")))}
      el.disabled=false;el.textContent="Importar desde Drive";break}
    case "undoLast":{const last=allEvents().filter(e=>!e.anulado&&(S.isOwner||e.autor===S.uid)).sort((a,b)=>b.ts-a.ts)[0];if(!last){toast("No hay eventos para deshacer.");return}annulEvent(last.id,true);buzz(80);toast("Deshecho: "+(TIPO_TXT[last.tipo]||last.tipo)+" ("+last.minuto+"')");break}
    case "theme":{const t=LS.get("theme","auto");LS.set("theme",t==="auto"?"light":t==="light"?"dark":"auto");applyTheme();renderBoard();if(S.view==="ajustes")render();break}
    case "themeSet":LS.set("theme",el.dataset.v);applyTheme();render();break;
    case "saveHoja":{const raw=($("#hojaId").value||"").trim();const m=/\/d\/([A-Za-z0-9_-]{20,})/.exec(raw);const tid=m?m[1]:raw;if(tid&&!/^[A-Za-z0-9_-]{20,}$/.test(tid)){toast("Ese enlace no parece de Google Sheets.");return}if(tid===SHEET_ID){toast("Esa es tu hoja real; usa una copia.");return}S.hoja=Object.assign({},S.hoja,{test:!!tid&&$("#hojaTest").checked,testId:tid});cacheLocal();try{await writeDoc("config/hoja",S.hoja)}catch(e){}render();toast(S.hoja.test?"Usando la hoja de pruebas.":"Usando tu hoja real.");break}
    case "restore":annulEvent(id,false);break;
    case "mvp":await setMatch({mvp:S.match.mvp===id?null:id});break;
    case "report":{el.disabled=true;el.textContent="Generando…";const r=await buildReport();$("#repPrev").innerHTML=`<img src="${r.url}" alt="Informe del partido" style="border-radius:12px;margin-top:8px"><button class="btn pri wide" style="margin-top:8px" id="dlRep" data-act="dlRep">Guardar imagen</button>`;S._rep=r;el.disabled=false;el.textContent="Generar de nuevo";break}
    case "expInf":{if(S._exporting)return;S._exporting=true;const f=el.dataset.f;const txt=el.textContent;el.disabled=true;el.textContent="Preparando…";
      try{const {cv,cortes}=await capturarInforme();const base=`Informe ${S.match.rival||"partido"} ${dmy(S.match.fecha).replace(/\//g,"-")}`;
        let blob,nombre,extra="";if(f==="pdf"){const r=await pdfDesde(cv,cortes);blob=r.blob;nombre=base+".pdf";extra=` (${r.paginas} pág.)`}else{blob=await aBlob(cv,"image/png");nombre=base+".png"}
        S._exp={blob,nombre};const ok=await guardarArchivo(nombre,blob);toast(ok?(f==="pdf"?"PDF guardado"+extra:"Imagen guardada"):"No se pudo guardar el archivo.");
        const share=navigator.canShare&&navigator.canShare({files:[new File([blob],nombre,{type:blob.type})]});
        S._expHtml=`<p class="hint" style="margin-top:8px">Listo: ${esc(nombre)}${extra}</p>${share?'<button class="btn wide" data-act="expShare" style="margin-top:6px">Compartir (WhatsApp, correo…)</button>':""}`;const out=$("#expOut");if(out)out.innerHTML=S._expHtml}
      catch(x){toast(/señal|herramienta/.test(x&&x.message||"")?"Sin señal: la primera vez se necesita internet para preparar el informe.":"No se pudo generar: "+((x&&x.message)||"error"))}
      S._exporting=false;el.disabled=false;el.textContent=txt;break}
    case "expShare":{const e=S._exp;if(!e)return;try{await navigator.share({files:[new File([e.blob],e.nombre,{type:e.blob.type})],title:e.nombre})}catch(x){}break}
    case "dlRep":{if(!S.dl){toast("Mantén presionada la imagen para guardarla.");return}try{await S.dl.save({filename:`Informe ${S.match.rival||"partido"} ${dmy(S.match.fecha).replace(/\//g,"-")}.png`,data:S._rep.blob});toast("Imagen guardada.")}catch(e){toast("No se guardó la imagen.")}break}
    case "saveDorsales":{el.disabled=true;el.textContent="Guardando…";
      try{
        const roster=cl(S.roster);document.querySelectorAll("[data-dor]").forEach(i=>{const j=roster.jugadores.find(x=>x.id===i.dataset.dor);if(j)j.dorsal=(i.value||"").replace(/\D/g,"")});
        S.roster=roster;cacheLocal();
        let appOk=true;try{await writeDoc("config/plantilla",roster)}catch(e){appOk=false}
        const col=Array.from({length:40},()=>[null]);roster.jugadores.forEach(j=>{const n=parseInt(j.id.slice(1),10);if(n>=1&&n<=40)col[n-1]=[j.dorsal===""?"":Number(j.dorsal)]});
        el.textContent="Escribiendo en la hoja…";
        try{await Promise.race([gs("update_values",{range:"Plantilla!C2:C41",values:col}),new Promise((_,rj)=>setTimeout(()=>rj({code:"timeout"}),30000))]);toast(appOk?"Dorsales guardados en la app y en la hoja.":"Dorsales guardados en la hoja; revisa la conexión de la app.")}
        catch(e){toast((appOk?"Guardados en la app. ":"")+(e&&e.code==="timeout"?"La hoja no respondió: si apareció un aviso de permiso para Google Sheets, acéptalo y vuelve a guardar.":gsErrorText(e)))}
      }catch(e){toast("No se pudieron guardar los dorsales: "+((e&&e.message)||"error"))}
      finally{render()}break}
    case "faseLvl":{const c=cierre();const k=el.dataset.k,n=Number(el.dataset.n);const f=c.fases[k]=c.fases[k]||{};f.n=f.n===n?null:n;saveCierre(true);break}
    case "star":{const c=cierre();c.dest[id]=c.dest[id]!=null?null:"";saveCierre(true);break}
    case "escPick":{const nm=(S.draft&&S.draft.rival)||S.match?.rival||"";if(!String(nm).trim()){toast("Primero escribe el nombre del rival.");return}S._escFor=nm;
      const L=S.escudos?.lista||[];const k=escKey(nm);const al=(S.escudos?.alias||{})[k];const cur=escudoId(nm);
      sheet(`<h2>Escudo de ${esc(nm)}</h2><p class="hint">Automático usa el escudo cuyo nombre coincide con el del rival. Lo que elijas aquí se recuerda para los próximos partidos contra este rival.</p>
       <input id="escQ" data-inp="escQ" class="tin" placeholder="Buscar escudo…" autocomplete="off">
       <div class="escgrid" id="escGrid"><button class="${!al?"on":""}" data-act="escSet" data-v="auto"><span style="font-size:1.6rem">⟳</span>Automático</button><button class="${al==="none"?"on":""}" data-act="escSet" data-v="none">${rivalCrestIni(nm,40)}Iniciales</button>
       ${L.map(e=>`<button class="${al&&al===e.id||(!al&&cur===e.id)?"on":""}" data-act="escSet" data-v="${esc(e.id)}" data-nm="${esc(escKey(e.nombre))}"><img src="${blobUrl(e.id)}" alt="">${esc(e.nombre)}</button>`).join("")}</div>
       <button class="btn wide" data-act="close">Cerrar</button>`);break}
    case "escSet":{const k=escKey(S._escFor);const E={lista:(S.escudos?.lista||[]),alias:Object.assign({},S.escudos?.alias||{})};const v=el.dataset.v;if(v==="auto")delete E.alias[k];else E.alias[k]=v;S.escudos=E;cacheLocal();try{await writeDoc("config/escudos",E)}catch(e){}closeSheet();render();toast("Escudo actualizado.");break}
    case "importEsc":{const c=(($("#escCarpeta")||{}).value||"ESCUDOS").trim()||"ESCUDOS";LS.set("escCarpeta",c);const todo=el.dataset.todo==="1";if(todo&&!(await __dlg({texto:"¿Volver a importar todos los escudos? Puede tardar varios minutos.",ok:"Importar",peligro:false})))break;el.disabled=true;el.textContent="Buscando la carpeta…";
      try{const r=await window.importarEscudosDrive(c,(n,t)=>{el.textContent=t?`Preparando escudos… ${n} de ${t}`:"Sin escudos nuevos"},todo);const E={lista:r.escudos||[],alias:Object.assign({},S.escudos?.alias||{})};S.escudos=E;cacheLocal();await writeDoc("config/escudos",E);render();toast(Array.isArray(r.nuevos)?`${r.nuevos.length} nuevo${r.nuevos.length===1?"":"s"} · ${r.actualizados.length} actualizado${r.actualizados.length===1?"":"s"} · ${r.quitados.length} quitado${r.quitados.length===1?"":"s"} · ${E.lista.length} en total`+(r.omitidos&&r.omitidos.length?` · sin usar: ${r.omitidos.slice(0,3).join(", ")}`:""):`${E.lista.length} escudos importados`+(r.omitidos&&r.omitidos.length?` · sin usar: ${r.omitidos.slice(0,3).join(", ")}`:""))}
      catch(x){const m={carpeta_invalida:"Escribe el nombre o el enlace de la carpeta.",carpeta_no_encontrada:"No se encontró la carpeta en tu Drive.",server_unavailable:"Sin señal o el puente no respondió.",sin_permiso:"Solo el DT puede importar escudos."}[x&&x.code];toast(m||("No se pudo importar: "+((x&&(x.message||x.code))||"error")))}
      el.disabled=false;el.textContent=el.dataset.todo==="1"?"Volver a importar todos":"Importar escudos nuevos desde Drive";break}
    case "reac":{const mis=LS.get("misReac",{});if(mis[id])return;mis[id]=el.dataset.t;LS.set("misReac",mis);window.reaccionar&&window.reaccionar(id,el.dataset.t);buzz(20);break}
    case "animo":{const ok=window.animar&&window.animar();buzz(15);const b=$(".animo");if(b){b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),130)}if(!ok)toast("¡Gracias! Espera unos segundos para seguir aplaudiendo.");break}
    case "toggleFans":{const on=!(S.fans&&S.fans.on);S.fans={on};try{await writeDoc("config/fans",{on})}catch(e){}render();toast(on?"Aplausos de los padres activados.":"Aplausos desactivados.");break}
    case "salirAfic":window.__pev_cerrarSesion&&window.__pev_cerrarSesion();break;
    case "invPadres":{el.disabled=true;try{const u=await window.invitacionPadres(false);let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(x){}S._invP=u;render();toast(ok?"Enlace copiado: compártelo en el grupo de padres.":"Copia el enlace y compártelo en el grupo de padres.")}catch(x){toast("Se necesita señal para crear el enlace.")}el.disabled=false;break}
    case "renovarPadres":{if(!S._renP||Date.now()-S._renP>6000){S._renP=Date.now();toast("Toca de nuevo para confirmar: el enlace actual dejará de funcionar.");return}S._renP=0;el.disabled=true;try{const u=await window.invitacionPadres(true);S._invP=u;try{await navigator.clipboard.writeText(u)}catch(x){}render();toast("Enlace nuevo creado. El anterior ya no funciona.")}catch(x){toast("Se necesita señal para cambiar el enlace.")}el.disabled=false;break}
    case "invAdd":{S._invTo=el.dataset.to||"draft";sheet(`<h2>Jugador invitado</h2><p class="hint">Jugador de otra categoría convocado para este partido. Queda guardado para volver a convocarlo cuando quieras.</p>
       <label class="f">Nombre completo<input id="gNom" class="tin" autocomplete="off" placeholder="Ej. Ángel David Pérez Ruiz"></label>
       <div class="grid2"><label class="f">Dorsal<input id="gDor" class="tin" inputmode="numeric" maxlength="3"></label><label class="f">Posición<select id="gPos" class="tin">${Object.entries(POSN).map(([k,v])=>`<option value="${esc(v)}">${k} · ${esc(v)}</option>`).join("")}</select></label></div>
       <label class="f">Categoría (opcional)<input id="gCat" class="tin" placeholder="Ej. Sub-13"></label>
       <button class="btn pri wide" data-act="invSave">${S._invTo==="match"?"Agregar al partido":"Agregar y convocar"}</button><button class="btn wide" data-act="close">Cancelar</button>`);setTimeout(()=>{const n=$("#gNom");if(n)n.focus()},50);break}
    case "invSave":{const nom=($("#gNom").value||"").trim().replace(/\s+/g," ");if(nom.length<3){toast("Escribe el nombre del jugador.");return}
      const ro=cl(S.roster);let n=1;while(ro.jugadores.some(j=>j.id==="INV"+pad2(n)))n++;const gid="INV"+pad2(n);
      ro.jugadores.push({id:gid,nombre:nom,dorsal:($("#gDor").value||"").replace(/\D/g,""),pos1:$("#gPos").value,pos2:"",estado:"Activo",disp:"Disponible",grupo:"Invitado",invitado:true,categoria:($("#gCat").value||"").trim()});
      S.roster=ro;cacheLocal();try{await writeDoc("config/plantilla",ro)}catch(e){}
      if(S._invTo==="match"&&S.match){const cv=(S.match.convocados||[]).concat([gid]);await setMatch({convocados:cv})}
      else{const d=S.draft;if(d&&!d.convocados.includes(gid)){d.convocados.push(gid);saveDraft()}}
      closeSheet();render();toast(nom+(S._invTo==="match"?" agregado al partido. Ya puedes hacer el cambio desde el banco.":" convocado como invitado."));break}
    case "invList":{const L=(S.roster?.jugadores||[]).filter(j=>j.invitado);const enUso=new Set((S.match?.convocados||[]).concat(S.draft?.convocados||[]));
      sheet(`<h2>Invitados</h2><p class="hint">Quitar a un invitado de la lista no borra lo que registró en partidos anteriores.</p><div class="plist">${L.map(j=>`<div class="prow">${avatar(j.id)}<span class="meta"><span class="nm">${esc(j.nombre)}</span><span class="ps">${esc([j.categoria,j.dorsal?"#"+j.dorsal:""].filter(Boolean).join(" · "))}</span></span>${enUso.has(j.id)?'<span class="chip ina">Convocado</span>':`<button class="btn sm" data-act="invDel" data-id="${j.id}">Quitar</button>`}</div>`).join("")}</div><button class="btn wide" data-act="close">Cerrar</button>`);break}
    case "invDel":{const ro=cl(S.roster);ro.jugadores=ro.jugadores.filter(j=>j.id!==id);S.roster=ro;cacheLocal();try{await writeDoc("config/plantilla",ro)}catch(e){}closeSheet();render();toast("Invitado quitado de la lista.");break}
    case "saveCortos":{const o={};document.querySelectorAll("[data-cor]").forEach(i=>{const v=i.value.trim();if(v)o[i.dataset.cor]=v});S.cortos=o;cacheLocal();try{await writeDoc("config/cortos",{map:o})}catch(e){}toast("Nombres guardados.");break}
    case "saveStaff":{const o={};document.querySelectorAll("[data-cfg]").forEach(i=>o[i.dataset.cfg]=i.value.trim());S.staff=o;cacheLocal();try{await writeDoc("config/staff",o)}catch(e){}toast("Cuerpo técnico guardado.");break}
    case "openMatch":{S.estado={actual:id};try{await writeDoc("config/estado",S.estado)}catch(e){}subscribeMatch(id);S.view="cierre";render();window.scrollTo(0,0);toast("Partido abierto.");break}
    case "delMatch":{const m=(S.allMatches||[]).find(x=>x._id===id)||(id===S.mid?S.match:null);if(!m)return;const sy=m.sync||{};const inSheet=Object.values(sy).some(Boolean);
      sheet(`<h3>Borrar partido vs ${esc(m.rival||"")}</h3><p class="hint">Se borran el partido y todos sus eventos de la app (${esc(dmy(m.fecha))}). No se puede deshacer.</p>${inSheet?`<div class="banner warn">Este partido ya se escribió en tu hoja${m.ptId?" como "+esc(m.ptId):""}. Borrarlo aquí no borra esas filas: elimínalas a mano en Partidos, Stats_Partido, Eventos, Lesiones, Sanciones e Informe_Partido.</div>`:""}<button class="btn dan wide" data-act="delMatchGo" data-id="${id}">Borrar definitivamente</button><button class="btn wide" data-act="close">Cancelar</button>`);break}
    case "delMatchGo":{el.disabled=true;el.textContent="Borrando…";const ok=await deleteMatch(id);closeSheet();render();if(ok)toast("Partido borrado.");break}
    case "syncAsk":S.confirmSync=true;S.syncLog=[];render();break;
    case "syncCancel":S.confirmSync=false;render();break;
    case "syncGo":await doSync();break;
    case "closeMatch":sheet(`<h3>Cerrar partido activo</h3><p class="hint">El partido queda guardado; la pantalla En vivo quedará vacía hasta que actives otro.</p><button class="btn dan wide" data-act="closeMatchGo">Cerrar partido</button><button class="btn wide" data-act="close">Cancelar</button>`);break;
    case "closeMatchGo":S.estado={actual:null};try{await writeDoc("config/estado",S.estado)}catch(e){}subscribeMatch(null);closeSheet();cacheLocal();render();break;
  }
});
document.addEventListener("input",ev=>{
  if(ev.target.tagName==="TEXTAREA"||(ev.target.tagName==="INPUT"&&!/^(checkbox|radio|range|file)$/i.test(ev.target.type||"")))S._typing=Date.now();
  const k=ev.target.dataset?.inp;if(!k)return;const v=ev.target.value;
  if(k==="jlq"){const w=ev.target.closest("[data-jl]"),o=w&&JL[w.dataset.jl];if(o){S._typing=Date.now();o.q=v;jlRefrescar(w)}return}
  if(k==="notasM"){S._typing=Date.now();S.match.notas=v;clearTimeout(S._nt);S._nt=setTimeout(()=>setMatch({notas:v}),700);return}
  if((k==="m_clima"||k==="m_temp")&&S.match){S._typing=Date.now();const f=k==="m_clima"?"clima":"temp";const val=f==="temp"?(v===""?"":Number(v)||v):v;S.match[f]=val;clearTimeout(S._mt);S._mt=setTimeout(()=>setMatch({[f]:val}),600);return}
  if(k.startsWith("c_")&&S.match){const c=cierre();const t=ev.target;
    if(k==="c_fobs"){(c.fases[t.dataset.k]=c.fases[t.dataset.k]||{}).obs=v}
    else if(k==="c_nota"){const n=parseInt(v,10);c.notas[t.dataset.id]=n>0?n:null;saveCierre(true);return}
    else if(k==="c_dest"){c.dest[t.dataset.id]=v}
    else if(k==="c_txt"){c[t.dataset.k]=v}
    saveCierre();return}
  const d=S.draft;if(!d)return;
  if(k==="escQ"){const q=escKey(v);document.querySelectorAll("#escGrid [data-nm]").forEach(b=>{b.hidden=!!q&&!b.dataset.nm.includes(q)});return}
  if(k==="rival"&&S.draft){S.draft.rival=v;saveDraft();const em=$("#escMini");if(em)em.innerHTML=rivalCrest(v,20);return}
  if(k.startsWith("st_")){d.staff=d.staff||defaultStaff();d.staff[k.slice(3)]=v;saveDraft();return}
  if(k==="pickSheet"){const m=S.sheetMatches.find(x=>String(x.row)===v);if(m){Object.assign(d,{row:m.row,ptId:m.ptId,fecha:isoFromDmy(m.fecha),comp:m.comp,cat:m.cat||"2011",rival:clubDe(m.rival),eqr:eqDe(m.rival),loc:m.loc||"Local",micro:m.micro||"",dur:Number(m.dur)||80,cupo:cupoFor(m.comp),maxCambios:reglasFor(m.comp).max,reingreso:reglasFor(m.comp).re})}else{d.row=null;d.ptId=null}saveDraft();render();return}
  if(k==="fecha"){const prev=microAuto(d.fecha);d.fecha=v;if(!d.micro||String(d.micro)===prev){d.micro=microAuto(v);const mi=$("#f_micro");if(mi)mi.value=d.micro}saveDraft();return}
  if(k==="comp"){d.comp=v;d.cupo=cupoFor(v);const rg=reglasFor(v);d.maxCambios=rg.max;d.reingreso=rg.re;saveDraft();render();return}
  if(k==="maxCambios"){const n=parseInt(v,10);d.maxCambios=n>0?n:null;saveDraft();return}
  if(k==="reingreso"){d.reingreso=v==="si";saveDraft();return}
  if(k==="formacion"){const n=formsAll()[v].length;d.formacion=v;d.coords=null;d.slots=d.slots.slice(0,n);while(d.slots.length<n)d.slots.push(null);saveDraft();render();return}
  if(k==="cupo"){const n=parseInt(v,10);d.cupo=n>0?n:null;saveDraft();renderPartidoCount();return}
  d[k]=v;saveDraft();
});
document.addEventListener("change",ev=>{if(ev.target.id==="fotosIn"&&ev.target.files?.length)uploadFotos([...ev.target.files]);if(ev.target.id==="galIn"&&ev.target.files?.length)uploadGaleria([...ev.target.files]);if((ev.target.id==="logoIn"||ev.target.id==="dtIn")&&ev.target.files?.length)uploadMarca(ev.target.id==="logoIn"?"logo":"dt",ev.target.files[0])});
document.addEventListener("compositionstart",()=>{S._composing=true;S._typing=Date.now()});
document.addEventListener("compositionend",()=>{S._composing=false;S._typing=Date.now()});
document.addEventListener("focusout",()=>{if(S._rt){clearTimeout(S._rt);S._rt=null;S._typing=0;S._composing=false;setTimeout(render,0)}});
function renderPartidoCount(){/* evita perder el foco del campo de cupo */}

let wake=null;
async function keepAwake(){try{if("wakeLock" in navigator&&!wake){wake=await navigator.wakeLock.request("screen");wake.addEventListener("release",()=>wake=null)}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&S.match?.reloj?.inicio1&&!S.match?.reloj?.fin2)keepAwake()});

/* ============ Reloj en pantalla ============ */
setInterval(()=>{if(!S.match)return;const t=clockText();document.querySelectorAll("[data-clock]").forEach(e=>{if(e.textContent!==t)e.textContent=t});const ck=document.querySelector(".clock");const c0=clockState();if(ck)ck.classList.toggle("over",!!c0.over);if(c0.over){const k="v"+c0.per+S.mid;if(S._vib!==k){S._vib=k;buzz([200,100,200])}}
  const l=document.querySelector("[data-clocklabel]");if(l){const c=clockState();const s=c.label+" · "+(S.match.duracion||80)+"'";if(l.textContent!==s)l.textContent=s}},1000);

/* ============ Arranque ============ */
// Selectores de archivo fijos fuera de la vista: si la pantalla se refresca mientras eliges fotos, la selección no se pierde.
[["fotosIn",true],["logoIn",false],["dtIn",false],["galIn",true]].forEach(([id,multi])=>{if(document.getElementById(id))return;const i=document.createElement("input");i.type="file";i.id=id;i.accept="image/*";i.multiple=multi;i.className="vh";document.body.appendChild(i)});
applyTheme();
loadLocal();
S.view=S.mid?"vivo":"partido";
render();
(async function boot(){
  const C=window.__pev_claude;
  const [db,user,assets,mcp,dl]=await Promise.all(["db","user","assets","mcp","downloads"].map(n=>C&&C.use?C.use(n).catch(()=>null):Promise.resolve(null)));
  Object.assign(S,{db,user,assets,mcp,dl});
  S.viewer=window.__esAfic===true;
  if(user){try{S.isOwner=await user.isOwner();S.uid=await user.id()}catch(e){}}
  else S.isOwner=true; // sin plataforma: modo local de un solo teléfono
  if(!S.isOwner&&S.view!=="vivo")S.view="vivo";
  if(db){
    db.doc("config/plantilla").onSnapshot(s=>{if(s.exists){S.roster=cl(s.data());cacheLocal();render()}},()=>{});
    db.doc("config/fotos").onSnapshot(s=>{if(s.exists){S.fotos=cl(s.data()).map||{};cacheLocal();render()}},()=>{});
    db.collection("partidos").onSnapshot(q=>{S.allMatches=q.docs.map(d=>Object.assign({_id:d.id},cl(d.data())));publicarPendientes();revAbrirPendiente();if(S.view==="ajustes"||S.view==="cierre"||S.view==="informe")render()},()=>{});
    db.doc("config/marca").onSnapshot(s=>{if(s.exists){S.marca=cl(s.data());cacheLocal();render()}},()=>{});
    db.doc("config/hoja").onSnapshot(s=>{if(s.exists){S.hoja=cl(s.data());cacheLocal();renderBoard()}},()=>{});
    db.doc("local/aplausos").onSnapshot(s=>{if(s.exists){S.aplausos=cl(s.data());if(S.viewer||S.view==="vivo"||S.view==="informe")render()}},()=>{});
    db.doc("config/fans").onSnapshot(s=>{S.fans=s.exists?cl(s.data()):{on:false};if(S.view==="ajustes")render()},()=>{});
    db.doc("config/escudos").onSnapshot(s=>{if(s.exists){const e=cl(s.data());S.escudos={lista:e.lista||[],alias:e.alias||{}};cacheLocal();render()}},()=>{});
    db.doc("config/cortos").onSnapshot(s=>{if(s.exists){S.cortos=cl(s.data()).map||{};cacheLocal();if(S.view==="informe"||S.view==="ajustes")render()}},()=>{});
    db.doc("config/staff").onSnapshot(s=>{if(s.exists){S.staff=cl(s.data());cacheLocal()}},()=>{});
    db.doc("config/formaciones").onSnapshot(s=>{if(s.exists){S.forms=cl(s.data()).map||{};cacheLocal()}},()=>{});
    db.doc("config/estado").onSnapshot(s=>{if(!s.exists){if(S.mid&&!unsub.match)subscribeMatch(S.mid);return}const a=cl(s.data()).actual||null;S.estado={actual:a};if(S.revMid){if(a===S.revMid)S.revMid=null;else{render();return}}if(a!==S.mid||!unsub.match)subscribeMatch(a);else render()},()=>{});
    flushQueue();
  }
  // Al abrir la app, el DT toma la plantilla vigente de la hoja (nombres, dorsales, disponibilidad)
  if(S.isOwner&&mcp){loadRosterFromSheet().then(render).catch(()=>{})}
  render();
})();

window.__outboxChanged=function(){try{renderBoard()}catch(e){}};
/* Lo que el adaptador (y las pruebas) esperan encontrar como global */
window.render=render;window.toast=toast;window.S=S;window.addEvent=addEvent;window.activeEvents=activeEvents;window.allEvents=allEvents;window.renderBoard=renderBoard;
/* v4.23.1 · el corte de 12° sigue la altura real del marcador */
try{const __b=$("#board");if(__b&&window.ResizeObserver)new ResizeObserver(()=>__b.style.setProperty("--alto",__b.offsetHeight+"px")).observe(__b)}catch(e){}

  })(doc);
  return {};
};
})();
