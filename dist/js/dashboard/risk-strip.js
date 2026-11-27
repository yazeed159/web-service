(function(){"use strict";const r=document.getElementById("risk-strip"),i=window.CalcAdvisor;if(!r||!i||typeof window.fetchTradesIndex!="function")return;const c=t=>window.fmtUsd?window.fmtUsd(t):"$"+Math.round(t).toLocaleString("en-US"),n=window.KV,l=t=>{try{return n&&n.get?n.get(t):null}catch{return null}},u=t=>{try{return localStorage.getItem(t)}catch{return null}};function w(){let t=l("calc_adv");if(!t||typeof t!="object")try{t=JSON.parse(u("calc_adv"))}catch{t=null}const s=t&&i.MODES[t.mode]?t.mode:"protect";let a=Number(l("calc_starting_balance"));a>0||(a=Number(u("calc_starting_balance"))),a>0||(a=25e3);const o=l("daily_loss_limit");return{mode:s,start:a,dailyLimit:o&&Number(o.amount)>0?Number(o.amount):0}}function y(t){const s=w(),a=t.length?t[t.length-1]:null,o=s.start+(a&&isFinite(a.equity_after)?Number(a.equity_after):0),e=i.adviseRisk({mode:s.mode,trades:t,startingBalance:s.start,currentBalance:o,today:window.MarketDate?window.MarketDate.today():"",dailyLimit:s.dailyLimit}),m=e.stopForToday?"stop":e.level,f=m!=="ok"?`<div class="rs-why">${window.escapeHtml?window.escapeHtml(e.reasons[0]):e.reasons[0]}</div>`:"",p=e.stopForToday?"<b>Daily limit reached.</b> Step away for today.":`<span class="rs-k">Next trade</span> risk <b>${e.riskPct}%</b> <span class="rs-sub">(${c(e.riskDollars)})</span>`;r.hidden=!1,r.dataset.level=m,r.innerHTML=`
      <div class="rs-row">
        <span class="rs-dot" aria-hidden="true"></span>
        <div class="rs-lead">${p}</div>
        <div class="rs-meta">
          <span>Loss budget left <b>${c(e.dailyLossLeft)}</b></span>
          <span>Below peak <b>${e.drawdownPct.toFixed(1)}%</b></span>
        </div>
        <a class="rs-link" href="calculator.html">Size a trade \u2192</a>
      </div>${f}`}function d(){window.fetchTradesIndex().then(t=>y(Array.isArray(t)?t:[])).catch(()=>{r.hidden=!0})}n&&n.ready&&n.ready.then?n.ready.then(d,d):d()})();
