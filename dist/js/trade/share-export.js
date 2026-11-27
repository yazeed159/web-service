window.TradeLogShare=(function(){"use strict";function x(){return new Date().toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}const S=`
    :root{
      --bg:#0a0b0f; --panel:#14161c; --panel-2:#191c24; --border:#262a34; --border-soft:#1b1e26;
      --text:#eceef2; --text-dim:#8b8fa3; --text-faint:#565a6b;
      --green:#2fd08a; --green-soft:rgba(47,208,138,.12);
      --red:#f2555a; --red-soft:rgba(242,85,90,.12);
      --blue:#5b93f0; --amber:#e8a94c;
      --primary:#8b7cf6; --primary-2:#6e5bf0;
      --mono:'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, monospace;
      --sans:-apple-system, BlinkMacSystemFont, 'Inter', system-ui, sans-serif;
      --radius:10px;
    }
    *{box-sizing:border-box;}
    body{margin:0; background:var(--bg); color:var(--text); font-family:var(--sans); font-size:14px; line-height:1.5;}
    .wrap{max-width:900px; margin:0 auto; padding:28px 20px 60px;}
    .brand{display:flex; align-items:center; gap:8px; text-decoration:none; color:var(--text); font-weight:700; font-size:15px; margin-bottom:18px;}
    .brand .mark{width:22px; height:22px; border-radius:6px; background:linear-gradient(120deg,var(--primary),var(--blue)); display:flex; align-items:center; justify-content:center; font-size:12px; color:#fff;}
    .muted{color:var(--text-faint); font-weight:500;}
    .card{background:var(--panel); border:1px solid var(--border); border-radius:var(--radius); padding:16px 18px; margin-bottom:16px;}
    h1{font-size:22px; margin:0 0 4px; display:flex; align-items:center; gap:10px; flex-wrap:wrap;}
    h2{font-size:14px; margin:0 0 12px;}
    .badge{font-size:12px; font-weight:700; padding:3px 9px; border-radius:999px; letter-spacing:.02em;}
    .badge.up{background:var(--green-soft); color:var(--green);}
    .badge.down{background:var(--red-soft); color:var(--red);}
    .up{color:var(--green);} .down{color:var(--red);}
    .meta{color:var(--text-dim); font-size:12.5px; margin-bottom:18px;}
    .meta-standout{color:var(--text); font-weight:600;}
    .pnl-grid{display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--border); border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; margin-bottom:18px;}
    .pnl-grid .cell{background:var(--panel); padding:12px 14px;}
    .pnl-grid .label{font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:.03em; margin-bottom:4px;}
    .pnl-grid .value{font-size:17px; font-weight:700; font-variant-numeric:tabular-nums;}
    .verdict-text{font-size:13px; line-height:1.6; color:var(--text-dim); margin-bottom:10px;}
    .setup-tag{display:inline-block; font-size:11px; font-weight:600; padding:3px 9px; border-radius:999px; background:rgba(139,124,246,.14); color:var(--primary);}
    .walk-away{margin-top:12px; font-size:12.5px; padding:10px 12px; background:var(--panel-2); border-radius:8px; border:1px solid var(--border-soft);}
    .better-row{display:flex; gap:10px; align-items:baseline; padding:6px 0; border-bottom:1px solid rgba(255,255,255,.06);}
    .better-row .tag{font-size:10px; font-weight:700; letter-spacing:.03em; opacity:.65; min-width:38px; flex-shrink:0;}
    .better-row .price-line{font-size:12.5px; font-weight:600;}
    .better-row .reason{font-size:11.5px; opacity:.75; margin-top:1px;}
    .no-better{font-size:12px; opacity:.7;}
    .lessons-list{margin:0; padding-left:18px;}
    .lessons-list li{margin-bottom:8px; font-size:12.5px;}
    .lesson-tag{display:inline-block; font-size:10px; font-weight:600; letter-spacing:.02em; text-transform:uppercase; padding:1px 6px; border-radius:3px; background:rgba(91,147,240,.15); color:var(--blue); margin-left:6px; vertical-align:middle;}
    .legend{display:flex; flex-wrap:wrap; gap:12px; font-size:11px; color:var(--text-faint); margin-bottom:8px;}
    .legend-item{display:flex; align-items:center; gap:4px;}
    .legend-swatch{width:9px; height:9px; border-radius:2px; display:inline-block;}
    #candle-chart{width:100%; height:380px; position:relative;}
    .chart-info-overlay{position:absolute; top:8px; left:10px; z-index:3; pointer-events:none; display:flex; flex-direction:column; gap:2px; font-family:var(--mono); font-size:11.5px; line-height:1.5;}
    .chart-info-overlay .row{display:flex; gap:6px; align-items:baseline;}
    .chart-info-overlay .k{color:var(--text-faint);}
    .chart-info-overlay .v{color:var(--text); font-weight:600;}
    .chart-info-overlay .v.up{color:var(--green);}
    .chart-info-overlay .v.down{color:var(--red);}
    .footer-note{margin-top:22px; font-size:11.5px; color:var(--text-faint); border-top:1px solid var(--border-soft); padding-top:14px;}
    .stat-row{display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--border); border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; margin-bottom:18px;}
    .stat-row .cell{background:var(--panel); padding:12px 14px;}
    .stat-row .label{font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:.03em; margin-bottom:4px;}
    .stat-row .value{font-size:17px; font-weight:700; font-variant-numeric:tabular-nums;}
    table.data-table{width:100%; border-collapse:collapse; font-size:12.5px;}
    table.data-table th{text-align:left; color:var(--text-faint); font-weight:600; font-size:11px; text-transform:uppercase; letter-spacing:.02em; padding:8px 10px; border-bottom:1px solid var(--border);}
    table.data-table td{padding:8px 10px; border-bottom:1px solid var(--border-soft);}
    .pill{display:inline-block; font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px;}
    .pill.win{background:var(--green-soft); color:var(--green);}
    .pill.loss{background:var(--red-soft); color:var(--red);}
    .filters-summary{font-size:12.5px; color:var(--text-dim); margin-bottom:18px;}
    svg.equity-svg{width:100%; height:140px; display:block;}

    /* Glass skin (self-contained: this page is exported on its own and can't load the app's CSS) */
    :root{ --g-fill:rgba(30,33,44,.46); --g-fill-strong:rgba(20,22,30,.72); --g-line:rgba(255,255,255,.09); --g-hi:rgba(255,255,255,.14);
      --g-blur:blur(24px) saturate(175%); --g-sheen:linear-gradient(145deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.03) 30%,rgba(255,255,255,0) 58%); }
    body{ background:#07080c; min-height:100vh; -webkit-font-smoothing:antialiased; }
    body::before{ content:""; position:fixed; inset:0; z-index:-1; pointer-events:none;
      background:
        radial-gradient(38% 46% at 12% 12%, rgba(139,124,246,.34), transparent 70%),
        radial-gradient(34% 40% at 90% 8%, rgba(34,211,238,.18), transparent 70%),
        radial-gradient(40% 44% at 92% 70%, rgba(242,85,90,.18), transparent 72%),
        radial-gradient(46% 42% at 40% 98%, rgba(47,208,138,.14), transparent 72%); }
    .card, .pnl-grid, .stat-row{ background:var(--g-sheen), var(--g-fill); border:1px solid var(--g-line); border-radius:20px;
      -webkit-backdrop-filter:var(--g-blur); backdrop-filter:var(--g-blur); box-shadow:inset 0 1px 0 var(--g-hi), 0 14px 38px rgba(0,0,0,.34); }
    .pnl-grid, .stat-row{ gap:0; }
    .pnl-grid .cell, .stat-row .cell{ background:transparent; }
    .pnl-grid .cell + .cell, .stat-row .cell + .cell{ box-shadow:-1px 0 0 var(--g-line); }
    .brand .mark{ border-radius:8px; color:#fff; box-shadow:inset 0 1px 0 rgba(255,255,255,.35), 0 6px 18px rgba(139,124,246,.45); }
    .badge{ border:1px solid currentColor; box-shadow:0 0 16px -4px currentColor; }
    .badge.up{ background:rgba(47,208,138,.13); } .badge.down{ background:rgba(242,85,90,.13); }
    .setup-tag, .pill, .lesson-tag{ border-radius:999px; }
    .pill.win{ box-shadow:0 0 12px -4px var(--green); } .pill.loss{ box-shadow:0 0 12px -4px var(--red); }
    .walk-away{ border-radius:14px; background:var(--g-fill); border-color:var(--g-line); }
    .better-row, table.data-table td, .footer-note{ border-color:var(--g-line); }
    table.data-table th{ border-bottom-color:var(--g-line); letter-spacing:.06em; }
    table.data-table tbody tr:hover{ background:rgba(139,124,246,.08); }
    .chart-info-overlay{ background:rgba(20,22,30,.55); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); border:1px solid var(--g-line); border-radius:12px; padding:6px 10px; }
    @media (max-width:640px){ .pnl-grid, .stat-row{ grid-template-columns:repeat(2,1fr); } .pnl-grid .cell:nth-child(n+3), .stat-row .cell:nth-child(n+3){ box-shadow:0 -1px 0 var(--g-line); } .wrap{ padding:20px 14px 48px; } }
  `;function h({title:e,headExtra:a,bodyHtml:s,scriptExtra:n}){return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(e)}</title>
<link rel="icon" href="data:,">
${a||""}
<style>${S}</style>
</head>
<body>
<div class="wrap">
  <div class="brand"><span class="mark">T</span> trade<span class="muted">.log</span> <span class="muted" style="font-weight:500; font-size:12px;">\xB7 static export</span></div>
  ${s}
</div>
${n||""}
</body>
</html>`}function f(e,a){return!a||!a.price?"":`<div class="better-row">
      <div class="tag">${escapeHtml(e.toUpperCase())}</div>
      <div class="content" style="flex:1; min-width:0;">
        <div class="price-line">$${Number(a.price).toFixed(2)}${a.time?` @ ${escapeHtml(String(a.time).split("T").pop())}`:""}</div>
        ${a.reason?`<div class="reason">${escapeHtml(a.reason)}</div>`:""}
      </div>
    </div>`}function B(e){if(typeof e=="string")try{const s=JSON.parse(e);s&&typeof s=="object"&&(e=s)}catch{}if(typeof e=="string")return`<li>${escapeHtml(e)}</li>`;const a=e.tag?`<span class="lesson-tag">${escapeHtml(String(e.tag).replace(/_/g," "))}</span>`:"";return`<li>${escapeHtml(e.lesson||e.text||"")}${a}</li>`}function y(e){try{return window.TradeNotes&&e&&e.id?window.TradeNotes.get(e.id):null}catch{return null}}function w(e,a){try{return window.TradeNotes&&a?window.TradeNotes.metrics(e,a):null}catch{return null}}function N(e){const a=window.TagCatalog;return a&&Array.isArray(e.behavior_tags)?e.behavior_tags.filter(s=>a.tone(s)==="watch").map(s=>a.label(s)):[]}function $(e){return window.TagCatalog?window.TagCatalog.isClean(e):null}function _(e){return e==null?"\u2014":(e>=0?"+":"")+e.toFixed(2)+"R"}function C(e){const a=y(e)||{},s=window.TagCatalog,n=s&&Array.isArray(e.behavior_tags)?e.behavior_tags.filter(p=>s.tone(p)==="watch").map(p=>s.label(p)):[],i=s?s.isClean(e):null;if(!Object.keys(a).length&&!n.length&&i===null)return"";const o=w(e,a)||{},l=i===!0?"Yes":i===!1?"No":"\u2014",t=p=>p.map(m=>`<span class="setup-tag" style="margin-right:6px;">${escapeHtml(m)}</span>`).join("");return`
      <div class="card">
        <h2>Trader's journal</h2>
        <div class="meta" style="margin-bottom:10px;">
          ${e.setup_type?`Setup <span class="meta-standout">${escapeHtml(window.setupLabel?window.setupLabel(e.setup_type):String(e.setup_type).replace(/_/g," "))}</span> &nbsp;\xB7&nbsp; `:""}
          Clean trade <span class="meta-standout">${l}</span>
          ${a.plan_stop?` &nbsp;\xB7&nbsp; planned stop <span class="meta-standout">$${Number(a.plan_stop).toFixed(2)}</span>`:""}
          ${a.no_stop?' &nbsp;\xB7&nbsp; planned stop <span class="meta-standout">none</span>':""}
          ${a.plan_target?` &nbsp;\xB7&nbsp; planned target <span class="meta-standout">$${Number(a.plan_target).toFixed(2)}</span>`:""}
          ${a.no_target?' &nbsp;\xB7&nbsp; planned target <span class="meta-standout">none</span>':""}
          ${o.planned_rr!=null?` &nbsp;\xB7&nbsp; planned R:R <span class="meta-standout">${o.planned_rr.toFixed(2)}</span>`:""}
          ${o.r_multiple!=null?` &nbsp;\xB7&nbsp; result <span class="meta-standout ${o.r_multiple>=0?"up":"down"}">${_(o.r_multiple)}</span>`:""}
        </div>
        ${n.length?`<div style="margin-bottom:10px;"><span class="muted" style="font-size:12px;">Flags:</span> ${t(n)}</div>`:""}
        ${(a.notes||"").trim()?`<div class="verdict-text" style="white-space:pre-wrap;">${escapeHtml(a.notes)}</div>`:""}
      </div>`}function z(e){const a=l=>l!=null&&Number.isFinite(Number(l)),s=Array.isArray(e.fills)?e.fills:[];let n=null,i=null;a(e.commission_in)&&a(e.commission_out)?(n=Number(e.commission_in),i=Number(e.commission_out)):s.length&&s.every(l=>a(l.commission_entry)&&a(l.commission_exit))&&(n=s.reduce((l,t)=>l+Number(t.commission_entry),0),i=s.reduce((l,t)=>l+Number(t.commission_exit),0));const o=[];return n!=null&&o.push(`in $${n.toFixed(2)} \xB7 out $${i.toFixed(2)}`),Number(e.fees)>0&&o.push(`+ fees $${Number(e.fees).toFixed(2)} (not in net)`),o.length?`<div class="label" style="margin-top:2px;font-size:11px;text-transform:none;">${o.join(" \xB7 ")}</div>`:""}function H(e){const a=Array.isArray(e.fills)?e.fills:[];if(!a.length)return"";const s=a.every(t=>t.entry_order&&t.exit_order),n=new Map,i=(t,p,m,u,b,v,g)=>{if(!p||m==null)return;const c=s?`${t}|o|${v}`:`${t}|${p}|${Number(m).toFixed(4)}|${g||""}`,r=n.get(c)||{kind:t,time:String(p),cost:0,qty:0,comm:0,hasComm:!0,exch:new Set,parts:new Set};r.qty+=Number(u)||0,r.cost+=Number(m)*(Number(u)||0),b!=null&&Number.isFinite(Number(b))?r.comm+=Number(b):r.hasComm=!1,g&&r.exch.add(g),r.parts.add(`${p}|${Number(m).toFixed(4)}|${g||""}`),String(p)<r.time&&(r.time=String(p)),n.set(c,r)};a.forEach(t=>{i("entry",t.entry_time,t.entry_price,t.qty,t.commission_entry,t.entry_order,t.entry_exchange),i("exit",t.exit_time,t.exit_price,t.qty,t.commission_exit,t.exit_order,t.exit_exchange)});const o=[...n.values()].sort((t,p)=>t.time<p.time?-1:t.time>p.time?1:t.kind===p.kind?0:t.kind==="entry"?-1:1);return o.length?`<div class="card"><h2>Executions</h2><div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;font-family:var(--mono);">
      <thead><tr style="opacity:.55;text-align:left;"><th></th><th>Shares @ price</th><th>Venue</th><th>Time</th><th style="text-align:right;">Comm.</th></tr></thead><tbody>${o.map(t=>`<tr><td style="color:${t.kind==="entry"?"var(--green)":"var(--red)"};font-weight:700;">${t.kind==="entry"?"Entry":"Exit"}</td>
      <td>${Number(t.qty).toLocaleString(void 0,{maximumFractionDigits:2})} sh @ $${(t.qty?t.cost/t.qty:0).toFixed(Number(t.cost/t.qty)<1?4:2)}${t.parts.size>1?` <span style="opacity:.6;">(${t.parts.size} fills)</span>`:""}</td>
      <td style="opacity:.7;">${escapeHtml([...t.exch].join(", "))}</td><td style="opacity:.7;">${escapeHtml(t.time)}</td><td style="text-align:right;">${t.hasComm?"$"+t.comm.toFixed(2):"\u2014"}</td></tr>`).join("")}</tbody></table></div></div>`:""}function F(e){const a=!!e.win,n=(Array.isArray(e.bars)?e.bars:[]).map(t=>({t:t.t,o:t.o,h:t.h,l:t.l,c:t.c,v:t.v,vwap:t.vwap,ema9:t.ema9,ema20:t.ema20,ema200:t.ema200})),i=`
      <h1>
        ${escapeHtml(e.symbol)}
        <span class="badge ${a?"up":"down"}">${a?"WIN":"LOSS"} \xB7 ${fmtMoney(e.pnl_after_comm)}</span>
      </h1>
      <div class="meta">
        ${escapeHtml(e.trade_date)} &nbsp;\xB7&nbsp; entry ${escapeHtml(e.entry_time)} @ $${Number(e.entry_price).toFixed(2)}
        &nbsp;\u2192&nbsp; exit ${escapeHtml(e.exit_time)} @ $${Number(e.exit_price).toFixed(2)}
        &nbsp;\xB7&nbsp; <span class="meta-standout">${escapeHtml(e.shares)} sh</span>
        ${e.time_in_trade?` &nbsp;\xB7&nbsp; held <span class="meta-standout">${escapeHtml(e.time_in_trade)}</span>`:""}
      </div>

      <div class="pnl-grid">
        <div class="cell"><div class="label">Gross P&amp;L</div><div class="value ${e.pnl_before_comm>=0?"up":"down"}">${fmtMoney(e.pnl_before_comm)}</div></div>
        <div class="cell"><div class="label">Commission</div><div class="value">-$${Number(e.commission||0).toFixed(2)}</div>${z(e)}</div>
        <div class="cell"><div class="label">Net P&amp;L</div><div class="value ${e.pnl_after_comm>=0?"up":"down"}">${fmtMoney(e.pnl_after_comm)}</div></div>
        <div class="cell"><div class="label">Setup</div><div class="value" style="font-size:13px;">${escapeHtml((e.setup_type||"\u2014").toString().replace(/_/g," "))}</div></div>
      </div>

      ${H(e)}

      ${n.length?`
      <div class="card">
        <div class="legend">
          <span class="legend-item"><span class="legend-swatch" style="background:#e8a94c"></span>VWAP</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#9aa8a1"></span>EMA9</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#5b93f0"></span>EMA20</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#b57bee"></span>EMA200</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#2fd08a"></span>entry</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#f2555a"></span>exit</span>
          ${e.better_entry&&e.better_entry.price?'<span class="legend-item"><span class="legend-swatch" style="background:#8b7cf6"></span>better entry</span>':""}
          ${e.better_exit&&e.better_exit.price?'<span class="legend-item"><span class="legend-swatch" style="background:#ec6cad"></span>better exit</span>':""}
        </div>
        <div id="candle-chart"></div>
      </div>`:""}

      <div class="card">
        <h2>Verdict</h2>
        <div class="verdict-text">${escapeHtml(e.verdict||"No verdict recorded.")}</div>
        ${e.setup_type?`<span class="setup-tag">${escapeHtml(String(e.setup_type).replace(/_/g," "))}</span>`:""}
        ${e.walk_away_rule?`<div class="walk-away"><b>Walk-away rule:</b> ${escapeHtml(e.walk_away_rule)}</div>`:""}
      </div>

      ${C(e)}

      ${e.better_entry&&e.better_entry.price||e.better_exit&&e.better_exit.price?`
      <div class="card">
        <h2>What you should've done</h2>
        ${f("Entry",e.better_entry)}
        ${f("Exit",e.better_exit)}
      </div>`:""}

      ${Array.isArray(e.lessons)&&e.lessons.length?`
      <div class="card">
        <h2>Lessons from this trade</h2>
        <ul class="lessons-list">${e.lessons.map(B).join("")}</ul>
      </div>`:""}

      <div class="footer-note">
        Static snapshot of trade <span style="font-family:var(--mono);">${escapeHtml(e.id||"")}</span>, exported from trade.log on ${x()}.
        This is a read-only copy for sharing \u2014 replay, AI chat, and support/resistance analysis aren't included.
      </div>
    `,o=n.length?'<script src="https://unpkg.com/lightweight-charts@4.1.3/dist/lightweight-charts.standalone.production.js"><\/script>':"",l=n.length?`<script>
(function(){
  var bars = ${JSON.stringify(n)};
  var trade = ${JSON.stringify({entry_time:e.entry_time,exit_time:e.exit_time,trade_date:e.trade_date,entry_price:e.entry_price,exit_price:e.exit_price,better_entry:e.better_entry,better_exit:e.better_exit})};
  function toUnix(t){ return Math.floor(new Date(String(t).replace(" ","T") + "Z").getTime()/1000); }
  function barAt(u){ var best = bars[0]; for (var i=0;i<bars.length;i++){ if (toUnix(bars[i].t) <= u) best = bars[i]; else break; } return best; }
  var el = document.getElementById("candle-chart");
  var chart = LightweightCharts.createChart(el, {
    width: el.clientWidth, height: 380,
    layout: { background: { color: "transparent" }, textColor: "#8b98a5" },
    grid: { vertLines: { color: "#1c2127" }, horzLines: { color: "#1c2127" } },
    rightPriceScale: { borderColor: "#232830" },
    timeScale: { borderColor: "#232830", timeVisible: true, secondsVisible: false },
    crosshair: { mode: LightweightCharts.CrosshairMode.Normal },
  });
  var candleSeries = chart.addCandlestickSeries({ upColor:"#2fd08a", downColor:"#f2555a", borderVisible:false, wickUpColor:"#2fd08a", wickDownColor:"#f2555a" });
  candleSeries.setData(bars.map(function(b){ return { time: toUnix(b.t), open:b.o, high:b.h, low:b.l, close:b.c }; }));
  chart.priceScale("right").applyOptions({ scaleMargins: { top: 0.14, bottom: 0.18 } });
  var volSeries = chart.addHistogramSeries({ priceFormat: { type: "volume" }, priceScaleId: "vol" });
  chart.priceScale("vol").applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
  volSeries.setData(bars.map(function(b){ return { time: toUnix(b.t), value: b.v, color: b.c >= b.o ? "rgba(47,208,138,0.4)" : "rgba(242,85,90,0.4)" }; }));
  var vwapSeries = chart.addLineSeries({ color:"#e8a94c", lineWidth:1, priceLineVisible:false, lastValueVisible:false });
  vwapSeries.setData(bars.map(function(b){ return { time: toUnix(b.t), value: b.vwap }; }));
  var ema9Series = chart.addLineSeries({ color:"#9aa8a1", lineWidth:1, priceLineVisible:false, lastValueVisible:false });
  ema9Series.setData(bars.map(function(b){ return { time: toUnix(b.t), value: b.ema9 }; }));
  var ema20Series = chart.addLineSeries({ color:"#5b93f0", lineWidth:1, priceLineVisible:false, lastValueVisible:false });
  ema20Series.setData(bars.map(function(b){ return { time: toUnix(b.t), value: b.ema20 }; }));
  var ema200Series = chart.addLineSeries({ color:"#b57bee", lineWidth:1, priceLineVisible:false, lastValueVisible:false });
  ema200Series.setData(bars.map(function(b){ return { time: toUnix(b.t), value: b.ema200 }; }));

  // Top-left info overlay: live volume/VWAP/EMA9/EMA20/EMA200 readout that
  // tracks the crosshair, same as the interactive trade.js chart this
  // snapshot was exported from. Falls back to the last bar's values
  // when nothing is hovered.
  var infoOverlay = document.createElement("div");
  infoOverlay.className = "chart-info-overlay";
  el.appendChild(infoOverlay);
  function volRowHtml(vol, color){ return '<div class="row"><span class="k">Vol</span><span class="v' + (color ? (" " + color) : "") + '">' + (vol == null ? "\u2014" : Number(vol).toLocaleString()) + '</span></div>'; }
  function indicatorRowsHtml(vwap, ema9, ema20, ema200){
    return '<div class="row"><span class="k">VWAP</span><span class="v" style="color:#e8a94c">' + fmtPrice(vwap) + '</span></div>'
      + '<div class="row"><span class="k">EMA9</span><span class="v" style="color:#9aa8a1">' + fmtPrice(ema9) + '</span></div>'
      + '<div class="row"><span class="k">EMA20</span><span class="v" style="color:#5b93f0">' + fmtPrice(ema20) + '</span></div>'
      + '<div class="row"><span class="k">EMA200</span><span class="v" style="color:#b57bee">' + fmtPrice(ema200) + '</span></div>';
  }
  var lastBar = bars.length ? bars[bars.length - 1] : null;
  function renderOverlay(vol, upDown, vwap, ema9, ema20, ema200){ infoOverlay.innerHTML = volRowHtml(vol, upDown) + indicatorRowsHtml(vwap, ema9, ema20, ema200); }
  renderOverlay(lastBar ? lastBar.v : null, "", lastBar ? lastBar.vwap : null, lastBar ? lastBar.ema9 : null, lastBar ? lastBar.ema20 : null, lastBar ? lastBar.ema200 : null);
  chart.subscribeCrosshairMove(function(param){
    var volBar = param.seriesData && param.seriesData.get(volSeries);
    var vwapBar = param.seriesData && param.seriesData.get(vwapSeries);
    var ema9Bar = param.seriesData && param.seriesData.get(ema9Series);
    var ema20Bar = param.seriesData && param.seriesData.get(ema20Series);
    var ema200Bar = param.seriesData && param.seriesData.get(ema200Series);
    var upDown = volBar ? (volBar.color && volBar.color.indexOf("47,208,138") !== -1 ? "up" : "down") : "";
    renderOverlay(
      volBar ? volBar.value : (lastBar ? lastBar.v : null), upDown,
      vwapBar ? vwapBar.value : (lastBar ? lastBar.vwap : null),
      ema9Bar ? ema9Bar.value : (lastBar ? lastBar.ema9 : null),
      ema20Bar ? ema20Bar.value : (lastBar ? lastBar.ema20 : null),
      ema200Bar ? ema200Bar.value : (lastBar ? lastBar.ema200 : null)
    );
  });

  var markers = [];
  var entryUnix = toUnix(barAt(toUnix(trade.trade_date + " " + trade.entry_time)).t);
  var exitUnix = toUnix(barAt(toUnix(trade.trade_date + " " + trade.exit_time)).t);
  markers.push({ time: entryUnix, position: "belowBar", color: "#2fd08a", shape: "arrowUp", text: "entry $" + Number(trade.entry_price).toFixed(2) });
  markers.push({ time: exitUnix, position: "aboveBar", color: "#f2555a", shape: "arrowDown", text: "exit $" + Number(trade.exit_price).toFixed(2) });
  if (trade.better_entry && trade.better_entry.price) {
    markers.push({ time: entryUnix, position: "belowBar", color: "#8b7cf6", shape: "circle", text: "better entry $" + Number(trade.better_entry.price).toFixed(2) });
  }
  if (trade.better_exit && trade.better_exit.price) {
    markers.push({ time: exitUnix, position: "aboveBar", color: "#ec6cad", shape: "circle", text: "better exit $" + Number(trade.better_exit.price).toFixed(2) });
  }
  markers.sort(function(a,b){ return a.time - b.time; });
  candleSeries.setMarkers(markers);
  chart.timeScale().fitContent();
  window.addEventListener("resize", function(){ chart.applyOptions({ width: el.clientWidth }); });
})();
<\/script>`:"";return h({title:`${e.symbol} ${a?"win":"loss"} \u2014 trade.log`,headExtra:o,bodyHtml:i,scriptExtra:l})}function L(e){if(e.length<2)return"";const a=860,s=140,n=6,i=e.map(c=>c.cum),o=Math.min(0,...i),t=Math.max(0,...i)-o||1,p=c=>n+c/(e.length-1)*(a-n*2),m=c=>s-n-(c-o)/t*(s-n*2),u=m(0),b=e.map((c,r)=>`${r===0?"M":"L"}${p(r).toFixed(1)},${m(c.cum).toFixed(1)}`).join(" "),g=e[e.length-1].cum>=0?"#2fd08a":"#f2555a";return`<svg class="equity-svg" viewBox="0 0 ${a} ${s}" preserveAspectRatio="none">
      <line x1="0" y1="${u.toFixed(1)}" x2="${a}" y2="${u.toFixed(1)}" stroke="#262a34" stroke-width="1"/>
      <path d="${b}" fill="none" stroke="${g}" stroke-width="2"/>
    </svg>`}function M(e,a){a=a||{};const s=a.title||`${e.length} trade${e.length===1?"":"s"} \u2014 trade.log`,n=a.filtersSummary||"",i=e.reduce((r,d)=>r+(Number(d.pnl_after_comm)||0),0),o=e.filter(r=>r.win),l=e.filter(r=>!r.win),t=e.length?o.length/e.length*100:0,p=o.length?o.reduce((r,d)=>r+(Number(d.pnl_after_comm)||0),0)/o.length:0,m=l.length?l.reduce((r,d)=>r+(Number(d.pnl_after_comm)||0),0)/l.length:0,u=e.slice().sort((r,d)=>(r.trade_date+(r.entry_time||"")).localeCompare(d.trade_date+(d.entry_time||"")));let b=0;const v=u.map(r=>(b+=Number(r.pnl_after_comm)||0,{cum:b,row:r})),g=e.slice().sort((r,d)=>(d.trade_date+(d.entry_time||"")).localeCompare(r.trade_date+(r.entry_time||""))),c=`
      <h1>${escapeHtml(s)}</h1>
      ${n?`<div class="filters-summary">${escapeHtml(n)}</div>`:""}

      <div class="stat-row">
        <div class="cell"><div class="label">Net P&amp;L</div><div class="value ${i>=0?"up":"down"}">${fmtMoney(i)}</div></div>
        <div class="cell"><div class="label">Win rate</div><div class="value">${fmtPct(t)}</div></div>
        <div class="cell"><div class="label">Avg win</div><div class="value up">${o.length?fmtMoney(p):"\u2014"}</div></div>
        <div class="cell"><div class="label">Avg loss</div><div class="value down">${l.length?fmtMoney(m):"\u2014"}</div></div>
      </div>

      ${v.length>1?`<div class="card"><h2>Cumulative P&amp;L (this set, chronological)</h2>${L(v)}</div>`:""}

      <div class="card" style="padding:0;">
        <div style="padding:14px 18px 0;"><h2 style="margin:0;">${e.length} trade${e.length===1?"":"s"}</h2></div>
        <div style="overflow-x:auto;">
        <table class="data-table">
          <thead><tr><th>Date</th><th>Symbol</th><th>Setup</th><th>Flags</th><th>Clean</th><th>Entry</th><th>Exit</th><th>Net P&amp;L</th><th>R</th><th>Result</th></tr></thead>
          <tbody>
            ${g.map(r=>{const d=y(r),k=w(r,d);return`
              <tr>
                <td>${escapeHtml(r.trade_date)}</td>
                <td>${escapeHtml(r.symbol)}</td>
                <td>${escapeHtml((r.setup_type||"\u2014").toString().replace(/_/g," "))}</td>
                <td>${escapeHtml(N(r).join(", ")||"\u2014")}</td>
                <td>${$(r)===!0?"yes":$(r)===!1?'<span class="down">no</span>':"\u2014"}</td>
                <td>$${Number(r.entry_price).toFixed(2)}</td>
                <td>$${Number(r.exit_price).toFixed(2)}</td>
                <td class="${r.pnl_after_comm>=0?"up":"down"}">${fmtMoney(r.pnl_after_comm)}</td>
                <td>${k?_(k.r_multiple):"\u2014"}</td>
                <td><span class="pill ${r.win?"win":"loss"}">${r.win?"WIN":"LOSS"}</span></td>
              </tr>`}).join("")}
          </tbody>
        </table>
        </div>
      </div>

      <div class="footer-note">Static snapshot of ${e.length} filtered trade${e.length===1?"":"s"}, exported from trade.log on ${x()}. Fully self-contained \u2014 no data files or internet connection required to view it.</div>
    `;return h({title:s,bodyHtml:c})}function A(e,a){const s=new Blob([a],{type:"text/html"}),n=URL.createObjectURL(s),i=document.createElement("a");i.href=n,i.download=e,document.body.appendChild(i),i.click(),document.body.removeChild(i),setTimeout(()=>URL.revokeObjectURL(n),4e3)}function D(e){return String(e||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}return{buildTradeSharePage:F,buildSetSharePage:M,download:A,slug:D}})();
