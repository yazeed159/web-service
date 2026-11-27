(function(){"use strict";const q=window.RewindKit=window.RewindKit||{},{BAR_SECONDS:B,COLOR_YOUR_STOP:x,SIZE_BASELINE:S,SIZE_PRESETS:I,STOP_PRESETS:E,buildChart:L,buildFormingBar:C,displayLabel:T,els:N,entryTickCount:H,fmtClock:R,getEntryWatchTicks:_,pushFormingBarPrice:F,runSecondReplay:A,showStageError:w,state:m}=q,M=(...e)=>q.goToReveal(...e),O=(...e)=>q.renderWatchStage(...e);function W(){const e=m.current,i=e.trade,s=T(i),n=e.bars[e.entryIdx],c=toUnix(`${i.trade_date} ${i.entry_time}`),a=Math.max(0,c-toUnix(n.t)),l=Math.max(0,B-a);e.entrySecondsIntoBar=a;const v=C(n),k=e.bars.slice(0,e.entryIdx).concat([v]),h=e.side==="short"?"short":"long";N.card.innerHTML=`
      <div class="quiz-card-head">
        <div class="quiz-symbol-line">
          <span>${escapeHtml(s.name)}</span>
          ${s.date?`<span class="dim" style="font-weight:400; font-size:13px;">${escapeHtml(s.date)}</span>`:""}
          <span class="side-pill ${h}">${h}</span>
          <span class="pill" style="${window.setupTagStyleAttr(i.setup_type||"unlabeled setup")}">${escapeHtml((i.setup_type||"unlabeled setup").replace(/_/g," "))}</span>
        </div>
        <span class="quiz-clock">${escapeHtml(i.entry_time)}
          <span class="quiz-live-badge"><span class="quiz-live-dot"></span>${R(l)} left on this candle</span>
        </span>
      </div>
      <div class="quiz-chart-wrap"><div id="quiz-candle-chart"></div></div>
      <div class="quiz-prompt" id="qz-entry-prompt">
        Price is at <b>$${fmtPrice(i.entry_price)}</b> and this candle is still forming \u2014 you're deciding mid-bar, not after the close. This is a <b>${h}</b> setup. <b>Would you enter here?</b>
      </div>
      <div class="quiz-answer-row" id="quiz-entry-answer-row">
        <button class="quiz-answer-btn enter" id="qz-enter">Enter the trade <span class="kbd">Y</span></button>
        <button class="quiz-answer-btn pass" id="qz-pass">Pass <span class="kbd">N</span></button>
      </div>
      <div id="quiz-entry-replay-slot"><div class="quiz-replay-loading">${m.tickMode==="real"?"Loading real ticks\u2026":"Loading\u2026"}</div></div>
      <div id="quiz-stop-slot"></div>
    `,teardownChart(e.chartHandle),e.chartHandle=L(document.getElementById("quiz-candle-chart"),k,{height:380}),document.getElementById("qz-enter").addEventListener("click",()=>$(!0,i.entry_price)),document.getElementById("qz-pass").addEventListener("click",()=>$(!1));const d=document.getElementById("quiz-entry-answer-row"),u=e.entryIdx>0?e.bars[e.entryIdx-1].c:n.o;e.entryBarPrevClose=u,_(i,n,u,a,e.avgVolume).then(({prices:f,real:y,fellBack:z})=>{if(!(m.current!==e||e.stage!=="entry"))try{d.remove(),e.replayHandle=A(document.getElementById("quiz-entry-replay-slot"),f,{unitLabel:y?"tick":"second",tag:y?"live ticks \xB7 server":"simulated seconds",tagCls:y?"live":"",fallbackNote:z?"No live ticks came back for this window \u2014 showing the simulated path instead.":"",actions:[{id:"enter",label:"Enter",kbd:"Y",cls:"enter"},{id:"pass",label:"Pass",kbd:"N",cls:"pass"}],defaultActionId:"pass",chartHandle:e.chartHandle,bar:n,onAct:(b,p,t)=>$(b==="enter",t,p)})}catch(b){w(b)}}).catch(w),e.stage="entry"}const Y=1600;function $(e,i,s){const n=m.current;try{if(n.replayHandle&&(n.replayHandle.stop(),n.replayHandle=null),n.entered=e,e&&(n.userEntryPrice=Number.isFinite(i)?i:n.trade.entry_price,n.entryTickIdx=Number.isFinite(s)?s:H(n.entrySecondsIntoBar||0)-1,!Number.isFinite(s))){const v=n.bars[n.entryIdx];F(n.chartHandle,v,n.userEntryPrice,n.entrySecondsIntoBar||0)}const c=document.getElementById("qz-enter"),a=document.getElementById("qz-pass");c&&(c.disabled=!0),a&&(a.disabled=!0);const l=document.getElementById("qz-entry-prompt");l&&(l.innerHTML=e?`Filled at <b>$${fmtPrice(n.userEntryPrice)}</b>\u2026`:"Passed."),setTimeout(()=>{m.current===n&&(e?U():M())},Y)}catch(c){w(c)}}function U(){const e=m.current,i=e.trade,s=e.userEntryPrice,n=document.getElementById("quiz-stop-slot"),c=e.entryIdx>0?e.bars[e.entryIdx-1]:null,a=c?e.side==="short"?c.h:c.l:null,l=a!=null?e.side==="short"?a-s:s-a:0,v=a!=null&&l>0,k=e.side==="short"?"Prior high":"Prior low",h=E.find(t=>t.pct===1)||E[0];n.innerHTML=`
      <div class="quiz-stop-panel">
        <div class="quiz-prompt" style="margin-top:0;">You're in at <b>$${fmtPrice(s)}</b>. Set your stop and size below \u2014 click the chart any time to move the stop.</div>
        <div class="quiz-stop-grid">
          <div class="qsg-col">
            <div class="qsg-label">Stop-loss</div>
            <div class="quiz-preset-row" id="quiz-stop-presets">
              ${v?`<button class="quiz-preset-btn active" data-kind="structure">${k} <span class="dim">\xB7 $${fmtPrice(a)}</span></button>`:""}
              ${E.map(t=>`<button class="quiz-preset-btn${!v&&t===h?" active":""}" data-kind="pct" data-pct="${t.pct}">${t.label} <span class="dim">\xB7 ${t.sub}</span></button>`).join("")}
              <button class="quiz-preset-btn" data-kind="custom">Custom</button>
            </div>
            <div class="quiz-stop-row">
              <input type="number" step="0.0001" id="quiz-stop-input" placeholder="e.g. ${fmtPrice(e.side==="short"?s*1.02:s*.98)}">
            </div>
            <div class="quiz-risk-preview" id="quiz-risk-preview"></div>
          </div>
          <div class="qsg-col">
            <div class="qsg-label">Size</div>
            <div class="quiz-preset-row" id="quiz-size-presets">
              ${I.map(t=>`<button class="quiz-preset-btn${t.shares===S?" active":""}" data-shares="${t.shares}">${t.label} <span class="dim">\xB7 ${t.sub}</span></button>`).join("")}
              <button class="quiz-preset-btn" data-shares="">Custom</button>
            </div>
            <div class="quiz-size-row">
              <input type="number" step="1" min="1" id="quiz-size-input" value="${S}">
              <span class="quiz-size-unit">shares</span>
            </div>
            <div class="quiz-size-preview" id="quiz-size-risk-preview"></div>
          </div>
        </div>

        <div class="quiz-stop-row" style="margin-top:10px;">
          <button class="quiz-answer-btn enter" id="quiz-stop-confirm" style="flex:none; min-width:150px;">Lock in <span class="kbd">\u21B5</span></button>
        </div>
        <div class="quiz-stop-hint" id="quiz-stop-error"></div>
      </div>
    `,e.stage="stop";const d=document.getElementById("quiz-stop-input"),u=document.getElementById("quiz-size-input"),f=Array.from(document.querySelectorAll("#quiz-stop-presets .quiz-preset-btn")),y=Array.from(document.querySelectorAll("#quiz-size-presets .quiz-preset-btn"));let z=null;function b(){const t=document.getElementById("quiz-size-risk-preview");if(!t)return;const r=Number(u.value),o=Number(d.value),g=e.side==="short"?o-s:s-o;t.textContent=Number.isFinite(r)&&r>0&&g>0?`Total risk if stopped: $${(g*r).toFixed(2)} across ${r} sh.`:""}function p(t){if(!Number.isFinite(t))return;z?z.applyOptions({price:t}):z=e.chartHandle.series.createPriceLine({price:t,color:x,lineWidth:1,lineStyle:LightweightCharts.LineStyle.Dotted,axisLabelVisible:!0,title:"your stop"});const r=e.side==="short"?t-s:s-t,o=document.getElementById("quiz-risk-preview");o&&(o.textContent=r>0?`Risking $${fmtPrice(r)}/sh (${(r/s*100).toFixed(1)}%) if filled at $${fmtPrice(s)}.`:`That's on the wrong side of your entry ($${fmtPrice(s)}) \u2014 widen it out.`),b()}if(f.forEach(t=>{t.addEventListener("click",()=>{f.forEach(o=>o.classList.remove("active")),t.classList.add("active");const r=t.dataset.kind;if(r==="structure")d.value=fmtPrice(a),p(a);else if(r==="pct"){const o=Number(t.dataset.pct),g=e.side==="short"?1+o/100:1-o/100,P=s*g;d.value=fmtPrice(P),p(P)}else d.focus()})}),y.forEach(t=>{t.addEventListener("click",()=>{y.forEach(o=>o.classList.remove("active")),t.classList.add("active");const r=t.dataset.shares;r?(u.value=r,b()):(u.focus(),u.select())})}),d.addEventListener("input",()=>{f.forEach(t=>t.classList.toggle("active",t.dataset.kind==="custom")),p(Number(d.value))}),u.addEventListener("input",()=>{y.forEach(t=>t.classList.toggle("active",t.dataset.shares==="")),b()}),e.chartHandle.chart.subscribeClick(t=>{if(!t.point||!e.chartHandle.series)return;const r=e.chartHandle.series.coordinateToPrice(t.point.y);r!=null&&(d.value=fmtPrice(r),f.forEach(o=>o.classList.toggle("active",o.dataset.kind==="custom")),p(r))}),v)d.value=fmtPrice(a),p(a);else{const t=e.side==="short"?1+h.pct/100:1-h.pct/100,r=s*t;d.value=fmtPrice(r),p(r)}document.getElementById("quiz-stop-confirm").addEventListener("click",()=>{const t=Number(d.value),r=Number(u.value),o=document.getElementById("quiz-stop-error");if(!Number.isFinite(t)||t<=0){o.textContent="Enter a valid stop price first.";return}if(!((e.side==="short"?t-s:s-t)>0)){o.textContent=`That stop is on the wrong side of your $${fmtPrice(s)} entry for a ${e.side}.`;return}if(!Number.isFinite(r)||r<=0){o.textContent="Enter a valid share size too.";return}e.userShares=Math.round(r),j(t)})}function j(e){const i=m.current;i.stopPrice=e,i.buys=[{shares:i.userShares,price:i.userEntryPrice,barIdx:i.entryIdx,tickIdx:i.entryTickIdx,tag:"entry"}],i.openShares=i.userShares,i.avgCost=i.userEntryPrice;const s=document.getElementById("quiz-stop-slot");s&&s.querySelectorAll("button, input").forEach(n=>n.disabled=!0),O()}function V(e,i,s,n,c,a){const l=Math.max(0,Math.min(i,e.openShares));return l<=1e-9||!Number.isFinite(s)?0:(e.exits.push({shares:l,price:s,barIdx:n,tickIdx:c,tag:a}),e.openShares=Math.max(0,e.openShares-l),e.checkpointAction||(e.checkpointAction="exit"),e.exitBarIdx=n,e.exitSecond=c,e.userExitPrice=s,l)}function D(e,i,s,n,c){if(!(i>0)||!Number.isFinite(s))return 0;e.buys.push({shares:i,price:s,barIdx:n,tickIdx:c,tag:"add"});const a=e.openShares+i;return e.avgCost=((e.avgCost!=null?e.avgCost:s)*e.openShares+s*i)/a,e.openShares=a,i}Object.assign(q,{recordAdd:D,recordExit:V,renderEntryStage:W})})();
