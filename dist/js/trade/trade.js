(function(){"use strict";const qe=window.SR_URL||window.N8N_SR_URL||"",me=new URLSearchParams(window.location.search).get("id"),ne=document.getElementById("trade-content");let q=null,G=null,P=null,U=null,he=!1,A=null,K=0,M=1;const fe="tl_show_better_markers";let S=!1;try{S=localStorage.getItem(fe)==="1"}catch{}let ie=null;function Ve(){const e=document.getElementById("better-toggle-btn");if(e){e.setAttribute("aria-pressed",S?"true":"false"),e.style.borderColor=S?"#8b7cf6":"",e.style.color=S?"#c9c1ff":"";const i=document.getElementById("better-box");i&&(i.textContent=S?"\u2713":"")}document.querySelectorAll(".legend-better").forEach(i=>{i.style.display=S?"":"none"})}function We(e,i){const s=(window.CHART_SERVICE_URL||"").replace(/\/+$/,"");return s?window.AUTH_READY.then(r=>{if(!r)throw new Error("Please log in first.");return fetch(`${s}${e}`,{method:"POST",headers:{"Content-Type":"application/json","ngrok-skip-browser-warning":"true",Authorization:"Bearer "+r.access_token},body:JSON.stringify(i)})}).then(r=>r.json().then(l=>{if(!r.ok)throw new Error(l.error||"HTTP "+r.status);return l})):Promise.reject(new Error("CHART_SERVICE_URL isn't set in config.js"))}let J=[],F=null;const ye=document.getElementById("share-trade-btn");ye&&ye.addEventListener("click",()=>{if(!F||!window.TradeLogShare)return;const e=document.getElementById("share-trade-label");try{const i=TradeLogShare.buildTradeSharePage(F),s=`trade-${TradeLogShare.slug(F.symbol)}-${TradeLogShare.slug(F.trade_date)}.html`;TradeLogShare.download(s,i),e&&(e.textContent="Downloaded!",setTimeout(()=>e.textContent="Share trade",1600))}catch{e&&(e.textContent="Couldn't export",setTimeout(()=>e.textContent="Share trade",1600))}});let Ye=window.fetchTradesIndex().catch(()=>[]).then(e=>(Array.isArray(e)?e:[]).slice().sort((i,s)=>(i.trade_date+i.entry_time).localeCompare(s.trade_date+s.entry_time)));me?Promise.all([window.fetchTradeDetail(me).then(e=>{if(!e)throw new Error("Not found");return e}),Ye]).then(([e,i])=>{F=e,ve(e,i)}).catch(e=>{ne.innerHTML=`
          <div class="empty-state">
            Couldn't load this trade (${escapeHtml(String(e.message))}).<br>
            <span style="font-size:12.5px">If the pipeline's publish step for this trade hasn't run successfully yet, it won't be in your Supabase trades/trade_details tables.</span>
          </div>`}):ne.innerHTML='<div class="empty-state">No trade id in the URL \u2014 go back and pick one from the journal.</div>';function ge(e,i,s){return(String(s||"").toLowerCase()==="short"?-1:1)*(i-e)*100}function Ge(e,i,s){const r=ge(e,i,s);return(r>=0?"+":"-")+Math.abs(r).toFixed(1)+"\xA2"}function Ke(e){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(e||"");if(!i)return e||"";const s=new Date(Number(i[1]),Number(i[2])-1,Number(i[3])),r={month:"short",day:"numeric"};return s.getFullYear()!==new Date().getFullYear()&&(r.year="numeric"),s.toLocaleDateString(void 0,r)}function Je(e){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(e||"");return i?new Date(Number(i[1]),Number(i[2])-1,Number(i[3])).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric",year:"numeric"}):e||""}function Xe(e,i){const s=document.getElementById("trade-pager");if(!s)return;if(!Array.isArray(i)||!i.length){s.innerHTML="";return}const r=i.findIndex(_=>_.id===e.id);if(r<0){s.innerHTML="";return}const l=r>0?i[r-1]:null,g=r<i.length-1?i[r+1]:null,C=_=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="${_==="prev"?"15 18 9 12 15 6":"9 18 15 12 9 6"}"></polyline></svg>`,w=(_,f)=>{const b=f==="prev"?"Previous":"Next",p=_?`${escapeHtml(_.symbol)} \xB7 ${escapeHtml(Ke(_.trade_date))}`:f==="prev"?"Oldest trade":"Latest trade",a=`${f==="prev"?C(f):""}<span class="th-nav-txt"><span class="th-nav-word">${b}</span><span class="th-nav-sub">${p}</span></span>${f==="next"?C(f):""}`;return _?`<a class="th-nav ${f}" data-dir="${f}" href="trade.html?id=${encodeURIComponent(_.id)}" title="${b} trade (${f==="prev"?"\u2190":"\u2192"})">${a}</a>`:`<span class="th-nav ${f} is-off" aria-disabled="true">${a}</span>`};s.innerHTML=`<nav class="th-pager" aria-label="Trade navigation">
      ${w(l,"prev")}
      <span class="th-pos mono" title="Position among all your trades, oldest first">${r+1}<span class="th-pos-of"> / ${i.length}</span></span>
      ${w(g,"next")}
    </nav>`}document.addEventListener("keydown",e=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;const i=e.target;if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)))return;const s=document.querySelector(`#trade-pager a.th-nav[data-dir="${e.key==="ArrowLeft"?"prev":"next"}"]`);s&&(e.preventDefault(),s.click())});function be(e){const i=document.getElementById("journal-card");if(!i)return;const s=Object.assign({plan_stop:null,plan_target:null,no_stop:!1,no_target:!1,setup:"",mistakes:[],followed_rules:null,notes:""},window.TradeNotes.get(e.id)||{}),r=window.TagCatalog,l=Array.isArray(e.behavior_tags)?e.behavior_tags:null,g=c=>(l||[]).filter(u=>r.tone(u)===c),C=c=>c.map(u=>r.pillHtml(u)).join(""),w=r.isClean(e),_=w===!0?r.pillHtml("clean_trade"):w===!1?`<span style="font-size:13px;">Not a clean trade${g("watch").length?" \u2014 see what's flagged below":""}</span>`:'<span style="font-size:12.5px;color:var(--text-faint);">Not tagged yet</span>',f=(c,u)=>u?`<div style="margin-bottom:10px;"><label style="font-size:11.5px; color:var(--text-faint); display:block; margin-bottom:4px;">${c}</label><div style="display:flex; flex-wrap:wrap; gap:6px;">${u}</div></div>`:"",b="background:var(--panel-2); border:1px solid var(--border); color:var(--text); border-radius:6px; padding:6px 8px; font-size:13px; width:100%; box-sizing:border-box;",p="font-size:11.5px; color:var(--text-faint); display:block; margin-bottom:4px;",a=(c,u,H)=>`<button type="button" ${H} aria-pressed="${u?"true":"false"}" style="flex:none; cursor:pointer; padding:5px 10px; border-radius:999px; font-size:12px; font-family:inherit; border:1px solid ${u?"var(--primary)":"var(--border)"}; background:${u?"var(--primary-soft)":"var(--panel-2)"}; color:${u?"var(--primary)":"var(--text-dim)"};">${escapeHtml(c)}</button>`;i.innerHTML=`
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <div style="font-weight:600;">Your journal</div>
          <span id="jn-status" style="font-size:11.5px; color:var(--text-faint);"></span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; margin-bottom:14px;">
          <div><label style="${p}">Planned stop ($)</label><div style="display:flex; gap:6px; align-items:center;"><input id="jn-stop" type="number" step="0.01" min="0" inputmode="decimal" placeholder="${s.no_stop?"None":""}" ${s.no_stop?"disabled":""} style="${b} flex:1; min-width:0;${s.no_stop?" opacity:.55;":""}" value="${s.plan_stop??""}">${a("None",s.no_stop,'data-none-for="stop" data-none')}</div></div>
          <div><label style="${p}">Planned target ($)</label><div style="display:flex; gap:6px; align-items:center;"><input id="jn-target" type="number" step="0.01" min="0" inputmode="decimal" placeholder="${s.no_target?"None":""}" ${s.no_target?"disabled":""} style="${b} flex:1; min-width:0;${s.no_target?" opacity:.55;":""}" value="${s.plan_target??""}">${a("None",s.no_target,'data-none-for="target" data-none')}</div></div>
          <div><label style="${p}">Clean trade?</label><div style="display:flex; gap:6px; align-items:center; min-height:30px;">${_}</div></div>
        </div>
        <div id="jn-metrics" style="display:flex; gap:16px; flex-wrap:wrap; font-size:12.5px; margin-bottom:14px;"></div>
        <div style="margin-bottom:12px;">
          ${l===null?`<div style="font-size:12.5px; color:var(--text-faint);">This trade hasn't been tagged yet. Open the Journal and tap <b>Tag my setups</b>.</div>`:f("Setup",e.setup_type?r.pillHtml(e.setup_type):"")+f("Good habits",C(g("good").filter(c=>c!=="clean_trade")))+f("Worth a look",C(g("watch")))+f("About this trade",C(g("info")))}
          <div style="font-size:11.5px; color:var(--text-faint);">Tags are automatic. Tap one to see exactly what it means, or open the <a href="tags.html" style="color:var(--primary);">Tag guide</a>.</div>
        </div>
        <div>
          <label style="${p}">Notes</label>
          <textarea id="jn-notes" rows="3" placeholder="Why you took it, what you felt, what you'd change\u2026" style="${b} resize:vertical;">${escapeHtml(s.notes)}</textarea>
        </div>
      </div>`;const o=c=>document.getElementById(c),x=o("jn-status");let $=null;function T(){const c=window.TradeNotes.metrics(e,s),u=[];c.risk_dollars!=null&&u.push(`Risk <b>$${c.risk_dollars.toFixed(2)}</b> (${(c.risk_per_share*100).toFixed(1)}\xA2/sh)`),c.planned_rr!=null&&u.push(`Planned R:R <b>${c.planned_rr.toFixed(2)}</b>`),c.r_multiple!=null&&u.push(`Realised <b class="${c.r_multiple>=0?"up":"down"}">${c.r_multiple>=0?"+":""}${c.r_multiple.toFixed(2)}R</b>`),s.no_stop&&u.push('<span style="color:var(--text-dim);">No planned stop</span>'),s.no_target&&u.push('<span style="color:var(--text-dim);">No planned target</span>'),s.plan_stop&&c.risk_per_share==null&&u.push(`<span style="color:var(--red);">Stop must be on the losing side of entry ($${e.entry_price.toFixed(2)})</span>`),o("jn-metrics").innerHTML=u.join('<span style="color:var(--border);">|</span>')}function L(c){clearTimeout($);const u=()=>{window.TradeNotes.save(e.id,s),c&&window.Haptics&&window.Haptics.play("success"),x.textContent="Saved",setTimeout(()=>{x.textContent==="Saved"&&(x.textContent="")},1500)};c?u():(x.textContent="Saving\u2026",$=setTimeout(u,500))}function N(c,u){const H=u!=null&&u<0;return window.setFieldError&&window.setFieldError(c,H?"Can't be negative.":""),!H}o("jn-stop").addEventListener("input",c=>{s.plan_stop=c.target.value===""?null:Number(c.target.value),N(c.target,s.plan_stop),T(),L()}),o("jn-target").addEventListener("input",c=>{s.plan_target=c.target.value===""?null:Number(c.target.value),N(c.target,s.plan_target),T(),L()}),i.querySelectorAll("[data-none-for]").forEach(c=>c.addEventListener("click",()=>{const u=c.getAttribute("data-none-for"),H=u==="stop"?"no_stop":"no_target",oe=u==="stop"?"plan_stop":"plan_target";s[H]=!s[H],s[H]&&(s[oe]=null),L(!0),be(e)})),o("jn-notes").addEventListener("input",c=>{s.notes=c.target.value,L()}),T()}function ve(e,i){document.title=`${e.symbol} \u2014 trade.log`;const s=e.win;ne.innerHTML=`
      <section class="th-card">
        <div class="th-id">
          <div class="th-title-row">
            <h1 class="th-symbol">${escapeHtml(e.symbol)}</h1>
            <span class="verdict-badge th-verdict ${s?"up":"down"}">${s?"WIN":"LOSS"} \xB7 ${fmtMoney(e.pnl_after_comm)}</span>
          </div>
          <div class="th-sub">
            <span>${escapeHtml(Je(e.trade_date))}</span>
            ${e.side?`<span class="th-sep"></span><span>${escapeHtml(String(e.side).charAt(0).toUpperCase()+String(e.side).slice(1).toLowerCase())}</span>`:""}
            ${e.fill_count>1?`<span class="th-sep"></span><span title="Entry/Exit Price below are quantity-weighted averages across these fills">${e.fill_count} fills</span>`:""}
          </div>
        </div>
        <div class="th-grade" id="grade-row">
          <span class="th-grade-label">Execution grade</span>
          <span id="grade-widget">${window.TradeGrade?window.TradeGrade.starsHtml(window.TradeGrade.get(e),{interactive:!0,size:16}):""}</span>
          <span id="grade-label" class="th-grade-note"></span>
        </div>
        <div class="th-track">
          <div class="th-leg">
            <span class="th-leg-k"><i class="th-dot entry"></i>Entry</span>
            <span class="th-leg-p">$${e.entry_price.toFixed(2)}</span>
            <span class="th-leg-t">${e.entry_time||"\u2014"}</span>
          </div>
          <div class="th-mid">
            <span class="th-line"></span>
            <span class="th-held"><b>${e.time_in_trade||"\u2014"}</b> held<span class="th-sep"></span><b>${e.shares!=null?Number(e.shares).toLocaleString():"\u2014"}</b> sh</span>
            <span class="th-line th-line-end"></span>
          </div>
          <div class="th-leg th-leg-right">
            <span class="th-leg-k"><i class="th-dot exit"></i>Exit</span>
            <span class="th-leg-p">$${e.exit_price.toFixed(2)}</span>
            <span class="th-leg-t">${e.exit_time||"\u2014"}</span>
          </div>
        </div>
      </section>

      <div class="pnl-breakdown">
        <div class="cell">
          <div class="label">Gross P&amp;L</div>
          <div class="value ${e.pnl_before_comm>=0?"up":"down"}">${fmtMoney(e.pnl_before_comm)}</div>
        </div>
        <div class="cell">
          <div class="label">Commission</div>
          <div class="value">-$${e.commission.toFixed(2)}</div>
          ${Number(e.fees)>0?`<div class="label" style="margin-top:2px; font-size:11px; text-transform:none;">+ fees $${Number(e.fees).toFixed(2)} (not in net)</div>`:""}
          ${(()=>{const b=nt(e);return b?`<div class="label" style="margin-top:2px; font-size:11px; text-transform:none;">in $${b.inn.toFixed(2)} \xB7 out $${b.out.toFixed(2)}</div>`:""})()}
        </div>
        <div class="cell">
          <div class="label">Net P&amp;L</div>
          <div class="value ${e.pnl_after_comm>=0?"up":"down"}">${fmtMoney(e.pnl_after_comm)}</div>
        </div>
        <div class="cell">
          <div class="label">Shares</div>
          <div class="value">${e.shares!=null?e.shares.toLocaleString():"\u2014"}</div>
        </div>
        <div class="cell">
          <div class="label">&cent;/Share</div>
          <div class="value ${e.shares&&ge(e.entry_price,e.exit_price,e.side)<0?"down":"up"}">${e.shares?Ge(e.entry_price,e.exit_price,e.side):"\u2014"}</div>
        </div>
      </div>

      <div class="chart-panel">
        <div class="chart-toolbar">
          <div class="legend">
            <span class="legend-item"><span class="legend-swatch" style="background:#e8a94c"></span>VWAP</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#9aa8a1"></span>EMA9</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#5b93f0"></span>EMA20</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#b57bee"></span>EMA200</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#2fd08a"></span>entry</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#f2555a"></span>exit</span>
            <span class="legend-item legend-better" style="${S?"":"display:none;"}"><span class="legend-swatch" style="background:#8b7cf6"></span>better entry</span>
            <span class="legend-item legend-better" style="${S?"":"display:none;"}"><span class="legend-swatch" style="background:#ec6cad"></span>better exit</span>
          </div>
          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; row-gap:8px;" id="chart-controls">
            <span class="chart-hint">Scroll to zoom \xB7 drag to pan</span>
            <a class="icon-btn icon-btn-visible" id="replay-btn" title="Rewind this trade" style="width:auto; padding:4px 10px; font-size:11.5px; gap:5px; text-decoration:none;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              Rewind
            </a>
            <a class="icon-btn icon-btn-visible" id="practice-btn" title="Practice trading this symbol" style="width:auto; padding:4px 10px; font-size:11.5px; gap:5px; text-decoration:none;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Practice
            </a>
            ${e.better_entry&&e.better_entry.price||e.better_exit&&e.better_exit.price?`
            <button type="button" class="icon-btn icon-btn-visible" id="better-toggle-btn" aria-pressed="${S?"true":"false"}" title="Show or hide the better entry / better exit pointers on the chart (remembered)" style="width:auto; padding:4px 10px; font-size:11.5px; gap:6px; ${S?"border-color:#8b7cf6; color:#c9c1ff;":""}">
              <span id="better-box" style="display:inline-flex; width:13px; height:13px; box-sizing:border-box; border:1.5px solid currentColor; border-radius:3px; align-items:center; justify-content:center; font-size:10px; line-height:1;">${S?"\u2713":""}</span>
              Better entry/exit
            </button>`:""}
            <button class="icon-btn icon-btn-visible" id="full-day-btn" title="Load this symbol's whole session so you can zoom/pan out past the trade window" style="width:auto; padding:4px 10px; font-size:11.5px; gap:5px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;"><path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3l-7 7"></path><path d="M3 21l7-7"></path></svg>
              Full day
            </button>
            <button class="icon-btn icon-btn-visible" id="export-chart-btn" title="Export chart as PNG" style="width:auto; padding:4px 10px; font-size:11.5px; gap:5px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              PNG
            </button>
          </div>
        </div>
        <div class="chart-stack" id="chart-stack">
          <div id="candle-chart"></div>
          <div id="macd-resizer" title="Drag to resize the MACD pane (double-click to reset)" role="separator" aria-orientation="horizontal"><span></span></div>
          <div id="macd-chart"></div>
        </div>
      </div>

      <div class="detail-grid">
        <div class="card">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
            <h2 style="margin:0;">Verdict</h2>
            <button class="icon-btn icon-btn-visible" id="copy-verdict-btn" title="Copy verdict text" style="width:auto; padding:4px 10px; font-size:11.5px; gap:5px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              <span id="copy-verdict-label">Copy</span>
            </button>
          </div>
          <div class="verdict-text">${escapeHtml(e.verdict||"No verdict recorded.")}</div>
          ${e.setup_type?`<span class="setup-tag" style="${window.setupTagStyleAttr(e.setup_type)}">${escapeHtml(window.setupLabel?window.setupLabel(e.setup_type):e.setup_type)}</span>`:""}
          ${tt(e)}
          ${e.walk_away_rule?`<div class="walk-away"><b>Walk-away rule:</b> ${escapeHtml(e.walk_away_rule)}</div>`:""}
        </div>
        <div class="card better-card" style="padding:14px 16px;">
          <h2 style="font-size:12.5px; margin:0 0 8px; text-transform:uppercase; letter-spacing:.03em; opacity:.75;">What you should've done</h2>
          ${$e("Entry",e.better_entry)}
          ${$e("Exit",e.better_exit)}
          ${!e.better_entry&&!e.better_exit?'<div class="no-better" style="font-size:12px; opacity:.7;">No better entry/exit flagged \u2014 this trade lined up with the plan.</div>':""}
        </div>

        <div class="card">
          <h2>Lessons from this trade</h2>
          ${Array.isArray(e.lessons)&&e.lessons.length?`<ul class="lessons-list" style="margin:0; padding-left:18px;">${e.lessons.map(b=>at(b)).join("")}</ul>`:'<div class="no-better">No lessons recorded for this trade.</div>'}
        </div>

        ${it(e)}

        ${ae(e)||!Ce(e)?`
        <div class="card symbol-card" style="grid-column: 1 / -1;">
          <h2>About ${escapeHtml(e.symbol)}</h2>
          ${ae(e)?`<div class="sym-head"><span class="sym-name">${escapeHtml(e.symbol_info.name||e.symbol)}</span></div>`:""}
          <div class="sym-meta-row">
            ${e.symbol_info&&e.symbol_info.country?`<span class="pill">${escapeHtml(e.symbol_info.country)}</span>`:""}
            ${e.symbol_info&&e.symbol_info.sector?`<span class="pill">${escapeHtml(e.symbol_info.sector)}</span>`:""}
            ${st(e)}
            ${Ce(e)?"":e._floatChecked?'<span class="pill" style="opacity:.6;" title="Polygon has no share count on file for this symbol">Float unavailable</span>':`<button type="button" class="icon-btn icon-btn-visible" id="get-float-btn" title="Look up this symbol's float from Polygon (one-time per symbol)" style="width:auto; padding:3px 10px; font-size:11px;">Get float</button>`}
          </div>
          ${ae(e)?`<div class="sym-desc">${escapeHtml(e.symbol_info.description||"")}</div>`:""}
        </div>`:""}

        <div class="card sr-box" style="grid-column: 1 / -1;">
          <div class="sr-head">
            <div>
              <h2 style="margin:0;">Support &amp; Resistance</h2>
              <div class="sr-sub">Reads this symbol's prior daily bars (before this trade) and draws support/resistance lines on the chart above. Off by default \u2014 click to run it whenever you want a read.</div>
            </div>
            <button class="sr-run-btn" id="sr-run-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="M18.4 8.6 12 15l-3-3-4 4"></path></svg>
              Analyze support/resistance
            </button>
          </div>
          <div id="sr-result"></div>
        </div>
      </div>

      <div id="journal-card"></div>
    `,Xe(e,i||[]);const r=window.peekFullDayBars?window.peekFullDayBars(e.symbol,e.trade_date):null;ke(e,r),window.TradeNotes&&be(e);const l=document.getElementById("grade-row");if(l&&window.TradeGrade){const b=document.getElementById("grade-label"),p=window.TradeGrade.get(e),a=o=>{b.textContent=o?window.TradeGrade.label(o):"Not graded \u2014 click a star"};a(p),window.TradeGrade.attachInteractive(l,e.id,p,o=>{e.grade=o,a(o)})}const g=document.getElementById("copy-verdict-btn");g&&g.addEventListener("click",()=>{const b=document.getElementById("copy-verdict-label"),p=e.verdict||"",a=()=>{b.textContent="Copied!",setTimeout(()=>b.textContent="Copy",1500)},o=()=>{b.textContent="Couldn't copy",setTimeout(()=>b.textContent="Copy",1500)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(p).then(a,o);else{const x=document.createElement("textarea");x.value=p,x.style.position="fixed",x.style.opacity="0",document.body.appendChild(x),x.select();try{document.execCommand("copy"),a()}catch{o()}document.body.removeChild(x)}});const C=document.getElementById("sr-run-btn");C&&C.addEventListener("click",()=>Qe(e,C));const w=document.getElementById("get-float-btn");w&&w.addEventListener("click",()=>{if(w.disabled)return;w.disabled=!0;const b=w.textContent;w.textContent="Looking up\u2026",We("/fetch-float",{trade_id:e.id,symbol:e.symbol}).then(p=>{e.indicators=Object.assign({},e.indicators,{float_shares:p.float_shares,float_tag:p.float_tag}),e._floatChecked=!0,F&&(F.indicators=e.indicators,F._floatChecked=!0),ve(e,i)}).catch(p=>{w.textContent=b,w.disabled=!1,w.title="Couldn't fetch float: "+p.message})});const _=document.getElementById("better-toggle-btn");_&&_.addEventListener("click",()=>{S=!S;try{localStorage.setItem(fe,S?"1":"0")}catch{}Ve(),ie&&ie()});const f=document.getElementById("full-day-btn");f&&(r&&r.length&&(f.innerHTML="Full day loaded",f.disabled=!0),f.addEventListener("click",()=>{if(f.disabled)return;f.disabled=!0;const b=f.innerHTML;f.innerHTML="Loading\u2026",fetchFullDayBars(e.symbol,e.trade_date).then(p=>{if(!p.length)throw new Error("No bars came back");ke(e,p),f.innerHTML="Full day loaded"}).catch(p=>{f.innerHTML=b,f.disabled=!1,f.title="Couldn't load the full day: "+p.message})}))}let se=!1;function Qe(e,i){if(se)return;se=!0;const s=document.getElementById("sr-result"),r=i.innerHTML;i.disabled=!0,i.innerHTML="Analyzing\u2026",s.innerHTML=`<div class="sr-status">Reading ${escapeHtml(e.symbol)}'s prior daily bars and computing levels \u2014 this can take a few seconds\u2026</div>`,fetch(qe,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({symbol:e.symbol,trade_date:e.trade_date,lookback_days:40})}).then(l=>{if(!l.ok)throw new Error("HTTP "+l.status);return l.json()}).then(l=>{Ze(l),et(l)}).catch(l=>{s.innerHTML=`<div class="sr-status error">Couldn't get support/resistance levels (${escapeHtml(String(l.message))}). Make sure SR_ANALYSIS_URL at the top of trade.js is pointed at your analysis service.</div>`}).finally(()=>{se=!1,i.disabled=!1,i.innerHTML=r})}function xe(e){return e.label||(e.touches?e.touches+"x touched":"")}function we(e){const i=xe(e);if(!i)return"";const s=i.split(/[.;,]/)[0].trim(),r=s.split(/\s+/);let l=r.slice(0,5).join(" ");return(r.length>5||l.length<s.length)&&(l+="\u2026"),l.length>28?l.slice(0,27).trim()+"\u2026":l}function Ze(e){const i=document.getElementById("sr-result"),s=Array.isArray(e.support)?e.support:[],r=Array.isArray(e.resistance)?e.resistance:[];if(!s.length&&!r.length){i.innerHTML='<div class="sr-status">No clear levels came back for this symbol.</div>';return}const l=g=>`<div class="lvl-row"><span>$${Number(g.price).toFixed(2)}</span><span class="note">${escapeHtml(xe(g))}</span></div>`;i.innerHTML=`
      ${e.summary?`<div class="sr-summary">${escapeHtml(e.summary)}</div>`:""}
      <div class="sr-levels">
        <div class="col">
          <div class="col-label resistance">Resistance</div>
          ${r.length?r.map(l).join(""):'<div class="lvl-row"><span class="note">None found</span></div>'}
        </div>
        <div class="col">
          <div class="col-label support">Support</div>
          ${s.length?s.map(l).join(""):'<div class="lvl-row"><span class="note">None found</span></div>'}
        </div>
      </div>
      ${e.source==="computed_fallback"?`<div class="sr-status">Showing computer-detected pivot levels (the level read didn't come back cleanly).</div>`:""}
    `}function et(e){if(!q)return;J.forEach(r=>q.removePriceLine(r)),J=[];const i=Array.isArray(e.support)?e.support:[];(Array.isArray(e.resistance)?e.resistance:[]).forEach(r=>{const l=we(r);J.push(q.createPriceLine({price:Number(r.price),color:"#f2555a",lineWidth:1,lineStyle:LightweightCharts.LineStyle.LargeDashed,axisLabelVisible:!0,lineVisible:!1,title:l?`resistance (${l})`:"resistance"}))}),i.forEach(r=>{const l=we(r);J.push(q.createPriceLine({price:Number(r.price),color:"#2fd08a",lineWidth:1,lineStyle:LightweightCharts.LineStyle.LargeDashed,axisLabelVisible:!0,lineVisible:!1,title:l?`support (${l})`:"support"}))})}function tt(e){return!e.suggested_stop&&!e.suggested_target&&!e.risk_reward?"":`<div class="rr-strip">
      ${e.suggested_stop?`<span><span class="k">Stop</span><span class="v down">$${Number(e.suggested_stop).toFixed(2)}</span></span>`:""}
      ${e.suggested_target?`<span><span class="k">Target</span><span class="v up">$${Number(e.suggested_target).toFixed(2)}</span></span>`:""}
      ${e.risk_reward?`<span><span class="k">R:R</span><span class="v">${escapeHtml(e.risk_reward)}</span></span>`:""}
    </div>`}function $e(e,i){if(!i||!i.price)return"";const s=i.how_to_know?`<div class="how-to-know" style="font-size:11px; opacity:.65; margin-top:2px;">How you'd know: ${escapeHtml(i.how_to_know)}</div>`:"";return`<div class="better-row" style="display:flex; gap:10px; align-items:baseline; padding:6px 0; border-bottom:1px solid rgba(255,255,255,.06);">
      <div class="tag" style="font-size:10px; font-weight:700; letter-spacing:.03em; opacity:.65; min-width:38px; flex-shrink:0;">${e.toUpperCase()}</div>
      <div class="content" style="flex:1; min-width:0;">
        <div class="price-line" style="font-size:12.5px; font-weight:600;">$${Number(i.price).toFixed(2)}${i.time?` @ ${escapeHtml(String(i.time).split("T").pop())}`:""}</div>
        ${i.reason?`<div class="reason" style="font-size:11.5px; opacity:.75; margin-top:1px;">${escapeHtml(i.reason)}</div>`:""}
        ${s}
      </div>
    </div>`}function _e(e){const i=Array.isArray(e.fills)?e.fills:[];if(!i.length)return[];const s=String(e.side||"long").toLowerCase()!=="short",r=new Map,l=(a,o,x,$,T,L,N)=>{if(!o||x==null)return;const c=`${a}|${o}|${Number(x).toFixed(4)}|${N||""}`,u=r.get(c)||{kind:a,time:String(o),price:Number(x),qty:0,comm:0,hasComm:!0,order:L||null,exch:N||null};u.qty+=Number($)||0,T!=null&&Number.isFinite(Number(T))?u.comm+=Number(T):u.hasComm=!1,r.set(c,u)};i.forEach(a=>{l("entry",a.entry_time,a.entry_price,a.qty,a.commission_entry,a.entry_order,a.entry_exchange),l("exit",a.exit_time,a.exit_price,a.qty,a.commission_exit,a.exit_order,a.exit_exchange)});const g=i.every(a=>a.entry_order&&a.exit_order),C=[...r.values()].sort((a,o)=>a.time<o.time?-1:a.time>o.time?1:a.kind===o.kind?0:a.kind==="entry"?-1:1),w=a=>{const o=String(a).match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/);return o?+o[1]*3600+ +o[2]*60+ +(o[3]||0):NaN},_=5,f=[];if(g){const a=new Map;C.forEach(o=>{const x=`${o.kind}|${o.order}`;a.has(x)||a.set(x,{kind:o.kind,time:o.time,order:o.order,qty:0,_cost:0,comm:0,hasComm:!0,fillCount:0,parts:[],minPrice:o.price,maxPrice:o.price,exchs:new Set});const $=a.get(x);$.qty+=o.qty,$._cost+=o.price*o.qty,$.comm+=o.comm,$.hasComm=$.hasComm&&o.hasComm,$.fillCount+=1,$.parts.push({time:o.time,price:o.price,qty:o.qty,exch:o.exch}),$.minPrice=Math.min($.minPrice,o.price),$.maxPrice=Math.max($.maxPrice,o.price),o.exch&&$.exchs.add(o.exch)}),a.forEach(o=>{o.price=o.qty?o._cost/o.qty:0,f.push(o)}),f.sort((o,x)=>o.time<x.time?-1:o.time>x.time?1:o.kind===x.kind?0:o.kind==="entry"?-1:1)}g||C.forEach(a=>{const o=f[f.length-1];o&&o.kind===a.kind&&w(a.time)-o._lastSecs<=_?(o._cost+=a.price*a.qty,o.qty+=a.qty,o.comm+=a.comm,o.hasComm=o.hasComm&&a.hasComm,o.price=o.qty?o._cost/o.qty:o.price,o.fillCount+=1,o.parts.push({time:a.time,price:a.price,qty:a.qty,exch:a.exch}),o.minPrice=Math.min(o.minPrice,a.price),o.maxPrice=Math.max(o.maxPrice,a.price),o._lastSecs=w(a.time)):f.push(Object.assign({},a,{_cost:a.price*a.qty,fillCount:1,parts:[{time:a.time,price:a.price,qty:a.qty,exch:a.exch}],minPrice:a.price,maxPrice:a.price,_lastSecs:w(a.time)}))}),C.length=0,f.forEach(a=>C.push(a));let b=0,p=0;return C.forEach(a=>{b+=a.kind==="entry"?a.qty:-a.qty,a.posAfter=Math.max(0,Math.round(b*1e6)/1e6),a.kind==="entry"?(p+=1,a.role=p===1?"Open":"Add",a.action=s?"BUY":"SELL SHORT"):(a.role=a.posAfter<=0?"Close":"Trim",a.action=s?"SELL":"BUY TO COVER")}),C}function nt(e){const i=r=>r!=null&&Number.isFinite(Number(r));if(i(e.commission_in)&&i(e.commission_out))return{inn:Number(e.commission_in),out:Number(e.commission_out)};const s=Array.isArray(e.fills)?e.fills:[];return s.length&&s.every(r=>i(r.commission_entry)&&i(r.commission_exit))?{inn:s.reduce((r,l)=>r+Number(l.commission_entry),0),out:s.reduce((r,l)=>r+Number(l.commission_exit),0)}:null}function V(e){return Number(e).toLocaleString(void 0,{maximumFractionDigits:2})}function it(e){const i=_e(e);if(!i.length)return"";const s=l=>"$"+Number(l).toFixed(Number(l)<1?4:2),r=i.map((l,g)=>{const w=l.kind==="entry"?"#2fd08a":"#f2555a",_=new Map;l.parts.forEach(p=>{const a=`${p.time}|${Number(p.price).toFixed(4)}|${p.exch||""}`,o=_.get(a)||{time:p.time,price:p.price,qty:0,exch:p.exch};o.qty+=p.qty,_.set(a,o)});const f=[..._.values()].sort((p,a)=>p.time<a.time?-1:p.time>a.time?1:p.price-a.price),b=f.map(p=>`
          <div style="display:grid; grid-template-columns: 1fr auto auto; gap:12px; font-size:12.5px; padding:2px 0;" class="mono">
            <span><b style="color:${w};">${V(p.qty)}</b> <span style="opacity:.6;">sh</span></span>
            <span>@ <b>${s(p.price)}</b></span>
            <span style="opacity:.6;">${p.exch?escapeHtml(p.exch)+" \xB7 ":""}${escapeHtml(p.time)}</span>
          </div>`).join("");return`
      <div class="fill-row" style="padding:10px 0; ${g<i.length-1?"border-bottom:1px solid var(--border-soft);":""}">
        <div class="fill-head" style="display:flex; justify-content:space-between; align-items:baseline; gap:10px; font-size:12.5px; margin-bottom:6px;">
          <span><span style="opacity:.45; margin-right:6px;">${g+1}</span><b style="color:${w};">${l.role.toUpperCase()}</b> <span style="opacity:.8;">${escapeHtml(l.action)}</span> \xB7 <b>${V(l.qty)} sh</b>${f.length>1?` @ avg <b>${s(l.price)}</b>`:""}</span>
          <span class="fill-meta" style="font-size:11.5px; opacity:.6; white-space:nowrap;">${l.hasComm?`commission $${l.comm.toFixed(2)} \xB7 `:""}${l.fillCount>1?`${l.fillCount} fills \xB7 `:""}position after: ${V(l.posAfter)} sh</span>
        </div>
        <div style="padding-left:16px; border-left:2px solid ${w}55;">${b}</div>
      </div>`}).join("");return`
        <div class="card fills-card">
          <h2 style="margin:0 0 2px;">Fills (${i.length})</h2>
          ${r}
        </div>`}function ae(e){return!!(e.symbol_info&&(e.symbol_info.name||e.symbol_info.description))}function Ce(e){return!!(e.indicators||{}).float_shares}function st(e){const i=e.indicators||{},s=[];return i.float_shares&&s.push(`<span class="pill floattag" title="Shares outstanding (float proxy)">Float ${fmtShares(i.float_shares)}</span>`),i.avg_volume_30d&&s.push(`<span class="pill avgvol" title="30-day average daily volume">Avg vol ${fmtShares(i.avg_volume_30d)}</span>`),typeof i.relative_volume=="number"&&s.push(`<span class="pill rvol" title="Entry-day volume vs. 30-day average">RVol ${i.relative_volume.toFixed(2)}x</span>`),s.join(`
`)}function at(e){if(typeof e=="string")try{const s=JSON.parse(e);s&&typeof s=="object"&&(e=s)}catch{}if(typeof e=="string")return`<li style="margin-bottom:6px; font-size:12.5px;">${escapeHtml(e)}</li>`;const i=e.tag?`<span class="lesson-tag" style="display:inline-block; font-size:10px; font-weight:600; letter-spacing:.02em; text-transform:uppercase; padding:1px 6px; border-radius:3px; background:rgba(91,147,240,.15); color:#5b93f0; margin-left:6px; vertical-align:middle;">${escapeHtml(String(e.tag).replace(/_/g," "))}</span>`:"";return`<li style="margin-bottom:8px; font-size:12.5px;"><span class="lesson-body" style="flex:1; min-width:0;">${escapeHtml(e.lesson||e.text||"")}${i}</span></li>`}function ke(e,i){const s=i&&i.length?i:e.bars;if(U&&(window.ChartIndicators.teardownStandardChart(U),U=null),G=null,P){try{P.remove()}catch{}P=null}A=null;function r(t){return{candleData:t.map(n=>({time:toUnix(n.t),open:n.o,high:n.h,low:n.l,close:n.c})),volData:t.map(n=>({time:toUnix(n.t),value:n.v,color:n.c>=n.o?"rgba(47,208,138,0.4)":"rgba(242,85,90,0.4)"})),vwapData:t.map(n=>({time:toUnix(n.t),value:n.vwap})),ema9Data:t.map(n=>({time:toUnix(n.t),value:n.ema9})),ema20Data:t.map(n=>({time:toUnix(n.t),value:n.ema20})),ema200Data:t.map(n=>({time:toUnix(n.t),value:n.ema200})),macdData:t.map(n=>({time:toUnix(n.t),value:n.macd})),signalData:t.map(n=>({time:toUnix(n.t),value:n.macd_signal})),histData:t.map(n=>({time:toUnix(n.t),value:n.macd_hist,color:(n.macd_hist||0)>=0?"#2fd08a":"#f2555a"}))}}const l=M===1?s:window.ChartIndicators.resampleBars(s,M);let g=r(l);const{candleData:C,volData:w,vwapData:_,ema9Data:f,ema20Data:b,ema200Data:p,macdData:a,signalData:o,histData:x}=g,$=document.getElementById("candle-chart"),T=(e.indicators||{}).float_shares;function L(t){return t.length?t[t.length-1].value:null}const N=window.ChartIndicators.buildStandardChart($,l,{height:420,minimumWidth:92,priceScaleMargins:{top:.14,bottom:.18},volScaleMargins:{top:.82,bottom:0},showLastValueLine:!1,hideTimeAxis:!0,fullscreenHost:document.getElementById("chart-stack"),drawKey:e&&e.symbol?e.symbol+":"+(e.trade_date||""):null,onFullscreenFit:()=>{const t=document.getElementById("macd-chart");P&&t&&P.applyOptions({width:t.clientWidth,height:t.clientHeight||90}),A&&A()},onFocus:()=>yt(),floatLabel:T?fmtShares(T):null,onResize:()=>{const t=document.getElementById("macd-chart");P&&t&&P.applyOptions({width:t.clientWidth}),A&&A()}});U=N;const{chart:c,series:u,volSeries:H,vwapSeries:oe,ema9Series:ot,ema20Series:rt,ema200Series:lt,renderOverlay:ct,handleState:D}=N;G=c,q=u;function W(t){let n=s[0];for(const d of s)if(toUnix(d.t)<=t)n=d;else break;return n}function Se(t){if(!t)return NaN;const n=/\d{4}-\d{2}-\d{2}/.test(t);return toUnix(n?t:`${e.trade_date} ${t}`)}function Le(t,n){const d=m=>t<=m.h+1e-6&&t>=m.l-1e-6;if(d(n))return n;const y=s.indexOf(n);for(let m=1;m<s.length;m++){const h=s[y-m],v=s[y+m];if(h&&d(h))return h;if(v&&d(v))return v;if(!h&&!v)break}return n}function dt(t,n){const d=$;d.style.position="relative";let y=d.querySelector(".fill-pointer-overlay");y||(y=document.createElement("div"),y.className="fill-pointer-overlay",y.style.cssText="position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:2;",d.appendChild(y));const m=document.createElement("div");m.style.cssText=`
        position:absolute; width:0; height:0; pointer-events:auto;
        border-left:6px solid transparent; border-right:6px solid transparent;
        filter: drop-shadow(0 0 1.5px #0b0d10) drop-shadow(0 0 1.5px #0b0d10);
      `,y.appendChild(m);let h=null;if(t){h=document.createElement("div"),h.className="pointer-tooltip",h.dataset.open="0",h.style.cssText=`
          position:absolute; display:none; width:220px; max-width:60vw;
          background:#181b22; border:1px solid ${n}; border-radius:8px;
          padding:10px 12px; font-size:12px; line-height:1.5; color:#eceef2;
          box-shadow:0 6px 20px rgba(0,0,0,.45); z-index:5; pointer-events:none;
        `,h.innerHTML=t,d.appendChild(h);const v=()=>{d.querySelectorAll(".pointer-tooltip").forEach(j=>{j.dataset.open="0",j.style.display="none"}),h.dataset.open="1",h.style.display="block",I()},B=()=>{h.dataset.open="0",h.style.display="none"};m.addEventListener("mouseenter",v),m.addEventListener("mouseleave",B),m.addEventListener("click",j=>{j.stopPropagation(),h.dataset.open==="1"?B():v()})}return{el:m,tooltip:h}}he||(he=!0,document.addEventListener("click",()=>{const t=document.getElementById("candle-chart");t&&t.querySelectorAll(".pointer-tooltip").forEach(n=>{n.dataset.open="0",n.style.display="none"})}));const X=9,Ee=W(toUnix(`${e.trade_date} ${e.entry_time}`)),Te=W(toUnix(`${e.trade_date} ${e.exit_time}`));function re(t,n){return`<div style="font-weight:700;${n?" margin-bottom:4px;":""}">${escapeHtml(t)}</div>`+(n?`<div>${escapeHtml(n)}</div>`:"")}function Ne(t,n){return re(`better ${t} $${Number(n.price).toFixed(2)}`,n.how_to_know||"")}function He(t,n,d){return re(`${t.toUpperCase()} $${n.toFixed(2)}`,d||"")}const De="#2fd08a",Ie="#f2555a";function Y(t,n,d,y,m){const{el:h,tooltip:v}=dt(m,d);return{time:t,price:n,color:d,above:y,el:h,tooltip:v}}const Q=_e(e),pt=(()=>{for(let t=Q.length-1;t>=0;t--)if(Q[t].kind==="exit")return t;return-1})();function ut(t,n){const y=`${t.kind==="entry"?"+":"\u2212"}${V(t.qty)} sh \xB7 ${t.action} @ $${t.price.toFixed(t.price<1?4:2)}`;let m=`${t.role} at ${t.time} \u2192 position ${V(t.posAfter)} sh`;t.fillCount>1&&(m+=` \xB7 ${t.fillCount} partial fills, $${t.minPrice.toFixed(2)}\u2013$${t.maxPrice.toFixed(2)}`);const h=n===0?e.entry_indicator:n===pt?e.exit_indicator:"";return h&&(m+=` \u2014 ${h}`),re(y,m)}const z=[];if(Q.length){const t=new Map;Q.forEach((n,d)=>{const y=W(toUnix(`${e.trade_date} ${n.time}`)),m=n.kind==="entry",h=Y(toUnix(y.t),n.price,m?De:Ie,m,ut(n,d)),v=`${h.time}|${n.kind}`,B=t.get(v)||0;t.set(v,B+1),h.dx=B*8,z.push(h)})}else z.push(Y(toUnix(Ee.t),e.entry_price,De,!0,He("entry",e.entry_price,e.entry_indicator)),Y(toUnix(Te.t),e.exit_price,Ie,!1,He("exit",e.exit_price,e.exit_indicator)));const mt="#8b7cf6",ht="#ec6cad";function Re(t,n){return t>n.h?n.h:t<n.l?n.l:t}if(e.better_entry&&e.better_entry.price){const t=e.better_entry,n=Se(t.time),d=Le(Number(t.price),Number.isFinite(n)?W(n):Ee),y=Re(Number(t.price),d),m=Y(toUnix(d.t),y,mt,!0,Ne("entry",t));m.better=!0,z.push(m)}if(e.better_exit&&e.better_exit.price){const t=e.better_exit,n=Se(t.time),d=Le(Number(t.price),Number.isFinite(n)?W(n):Te),y=Re(Number(t.price),d),m=Y(toUnix(d.t),y,ht,!1,Ne("exit",t));m.better=!0,z.push(m)}z.forEach(t=>{t.el.style.borderTop=t.above?`${X}px solid ${t.color}`:"",t.el.style.borderBottom=t.above?"":`${X}px solid ${t.color}`});function I(){z.forEach(t=>{const n=M*60,d=M>1?Math.floor(t.time/n)*n:t.time,y=c.timeScale().timeToCoordinate(d),m=y===null?null:y+(t.dx||0),h=u.priceToCoordinate(t.price);if(t.better&&!S||m===null||h===null){t.el.style.display="none",t.tooltip&&(t.tooltip.style.display="none",t.tooltip.dataset.open="0");return}t.el.style.display="block",t.el.style.left=`${m}px`;const v=t.above?h-X:h;t.el.style.top=`${v}px`,t.el.style.transform="translateX(-50%)",t.tooltip&&t.tooltip.dataset.open==="1"&&(t.tooltip.style.left=`${m+8}px`,t.tooltip.style.top=`${t.above?v-8:v+X+8}px`,t.tooltip.style.transform=t.above?"translateY(-100%)":"none")})}c.timeScale().subscribeVisibleLogicalRangeChange(I),A=I,ie=I,I(),requestAnimationFrame(I),setTimeout(I,0),u.attachPrimitive({attached(){},detached(){},updateAllViews(){},paneViews(){return[{zOrder(){return"top"},renderer(){return{draw(){I()}}}}]}}),K&&cancelAnimationFrame(K);let Pe="";(function t(){if(!$.isConnected||G!==c){K=0;return}const d=[u.coordinateToPrice(0),u.coordinateToPrice($.clientHeight||400)].join("|")+"|"+(z[0]?u.priceToCoordinate(z[0].price):"");d!==Pe&&(Pe=d,I()),K=requestAnimationFrame(t)})(),u.createPriceLine({price:e.entry_price,color:"#2fd08a",lineWidth:1,lineStyle:LightweightCharts.LineStyle.Dashed,lineVisible:!0,axisLabelVisible:!0,title:""}),u.createPriceLine({price:e.exit_price,color:"#f2555a",lineWidth:1,lineStyle:LightweightCharts.LineStyle.Dashed,lineVisible:!0,axisLabelVisible:!0,title:""});const Ae=document.getElementById("replay-btn");Ae&&(Ae.href=`rewind.html?trade=${encodeURIComponent(e.id)}`);const Me=document.getElementById("practice-btn");Me&&(Me.href=`practice.html?trade=${encodeURIComponent(e.id)}`);const R=document.getElementById("macd-chart"),O=window.chartThemeColors?window.chartThemeColors():{text:"#8b98a5",grid:"#1c2127",border:"#232830"},le=window.ChartIndicators.isPhone(),ft={layout:{background:{color:"transparent"},textColor:O.text,fontFamily:O.font,fontSize:le?10:12},grid:{vertLines:{color:O.grid},horzLines:{color:O.grid}},rightPriceScale:{borderColor:O.border,minimumWidth:le?60:92},timeScale:{borderColor:O.border,timeVisible:!0,secondsVisible:!1,rightOffset:le?3:0},crosshair:window.chartCrosshair?window.chartCrosshair(LightweightCharts.CrosshairMode.Normal):{mode:LightweightCharts.CrosshairMode.Normal},...window.ChartIndicators.touchChartOpts()},E=LightweightCharts.createChart(R,{...ft,width:R.clientWidth,height:R.clientHeight||110});P=E,window.ChartIndicators&&window.ChartIndicators.installRestSwipeGate&&window.ChartIndicators.installRestSwipeGate(R,E);const Fe=E.addHistogramSeries({priceFormat:{type:"price",precision:3}});Fe.setData(x);const ce=E.addLineSeries({color:"#5b93f0",lineWidth:1,priceLineVisible:!1,lastValueVisible:!1});ce.setData(a);const ze=E.addLineSeries({color:"#e8a94c",lineWidth:1,priceLineVisible:!1,lastValueVisible:!1});ze.setData(o);let de=!1;function Be(t,n){t.timeScale().subscribeVisibleLogicalRangeChange(d=>{if(!d||de)return;const y=n.timeScale().getVisibleLogicalRange();if(!(y&&Math.abs(y.from-d.from)<.01&&Math.abs(y.to-d.to)<.01)){de=!0;try{n.timeScale().setVisibleLogicalRange(d)}finally{de=!1}}})}Be(c,E),Be(E,c);let pe=!1;c.subscribeCrosshairMove(t=>{if(!pe){pe=!0;try{t&&t.time!==void 0&&t.point?E.setCrosshairPosition(0,t.time,ce):E.clearCrosshairPosition()}catch{}finally{pe=!1}}});function yt(){try{if(!e.entry_time||!e.exit_time){c.timeScale().fitContent();return}const t=toUnix(`${e.trade_date} ${e.entry_time}`),n=toUnix(`${e.trade_date} ${e.exit_time}`),d=Math.min(t,n),y=Math.max(t,n),m=Math.max(8*M*60,(y-d)*.75);c.timeScale().setVisibleRange({from:d-m,to:y+m})}catch{try{c.timeScale().fitContent()}catch{}}}(function(){const n=document.getElementById("chart-stack"),d=document.getElementById("macd-resizer");if(!n||!d)return;const y="trade.macdH",m=window.ChartIndicators.isPhone()?64:90;let h=m;try{const k=parseInt(localStorage.getItem(y),10);k>=50&&k<=600&&(h=k)}catch{}function v(){const k=n.classList.contains("chart-fs"),Oe=k?Math.floor(n.clientHeight*.7):400,ue=Math.max(50,Math.min(h,Oe||h));R.style.height=k?"":ue+"px",R.style.flex=k?"0 0 "+ue+"px":"",k||(R.style.minHeight="0");try{E.applyOptions({width:R.clientWidth,height:ue})}catch{}if(U&&U.fullscreen&&k)try{U.fullscreen.fit()}catch{}A&&A()}v(),new MutationObserver(()=>requestAnimationFrame(v)).observe(n,{attributes:!0,attributeFilter:["class"]});let B=0,j=0,te=!1;d.addEventListener("pointerdown",k=>{te=!0,B=k.clientY,j=R.clientHeight||h;try{d.setPointerCapture(k.pointerId)}catch{}d.classList.add("dragging"),k.preventDefault()}),d.addEventListener("pointermove",k=>{te&&(h=Math.round(j+(B-k.clientY)),v())});const je=()=>{if(te){te=!1,d.classList.remove("dragging");try{localStorage.setItem(y,String(h))}catch{}}};d.addEventListener("pointerup",je),d.addEventListener("pointercancel",je),d.addEventListener("dblclick",()=>{h=m;try{localStorage.removeItem(y)}catch{}v()})})(),c.timeScale().fitContent(),E.timeScale().fitContent();function Ue(t){M=t,window.ChartIndicators.syncTimeframeSwitchers&&window.ChartIndicators.syncTimeframeSwitchers(t);const n=t===1?s:window.ChartIndicators.resampleBars(s,t);g=r(n),u.setData(g.candleData),H.setData(g.volData),oe.setData(g.vwapData),ot.setData(g.ema9Data),rt.setData(g.ema20Data),lt.setData(g.ema200Data),Fe.setData(g.histData),ce.setData(g.macdData),ze.setData(g.signalData),D.lastVol=L(g.volData),D.lastVwap=L(g.vwapData),D.lastEma9=L(g.ema9Data),D.lastEma20=L(g.ema20Data),D.lastEma200=L(g.ema200Data),ct(D.lastVol,"",D.lastVwap,D.lastEma9,D.lastEma20,D.lastEma200),c.timeScale().fitContent(),E.timeScale().fitContent(),I()}const Z=document.getElementById("chart-controls");if(Z){const t=Z.querySelector(".tf-switcher");t&&t.remove();const n=window.ChartIndicators.buildTimeframeSwitcher({active:M,onSelect:Ue});Z.insertBefore(n,Z.firstChild)}N.fullscreen&&N.fullscreen.addFsTool(window.ChartIndicators.buildTimeframeSwitcher({active:M,onSelect:Ue}));const ee=document.getElementById("export-chart-btn");ee&&!ee.dataset.wired&&(ee.dataset.wired="1",ee.addEventListener("click",()=>{const t=G.takeScreenshot(),n=document.createElement("canvas");n.width=t.width,n.height=t.height;const d=n.getContext("2d"),y=window.chartThemeColors?window.chartThemeColors():null;d.fillStyle=y&&y.bg||"#14161c",d.fillRect(0,0,n.width,n.height),d.drawImage(t,0,0),n.toBlob(m=>{if(!m)return;const h=URL.createObjectURL(m),v=document.createElement("a");v.href=h,v.download=`${e.symbol}-${e.trade_date}-${e.id||"chart"}.png`,document.body.appendChild(v),v.click(),document.body.removeChild(v),URL.revokeObjectURL(h)})}))}})();
