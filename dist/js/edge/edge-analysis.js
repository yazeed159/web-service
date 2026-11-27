(function(){"use strict";const M=document.getElementById("edge-content"),Q=100;let T=[],A=[],W=[],G=987654,K=0,ce=0;const y={totalTrades:0,baseline:0,flaggedSetups:0,totalSetups:0,sizingTellActive:null,regretCapture:null,pValue:null,streak95:null};let ue={},V=[],_={key:"n",dir:-1},z=0,ee=null;const pe=6;function R(){return clearTimeout(ee),window.fetchTradesIndex().then(e=>{z=0;try{ke(Array.isArray(e)?e:[])}catch(a){console.error("[edge-analysis] render failed:",a),M.innerHTML=`<div class="empty-state">Something went wrong drawing this page (${escapeHtml(String(a.message))}). Your data loaded fine. <button type="button" class="btn-advanced" onclick="location.reload()">Reload</button></div>`}},e=>{z++;const a=z<=pe;M.innerHTML=`<div class="empty-state">Couldn't load your trades (${escapeHtml(String(e&&e.message||e))}). ${a?"Retrying automatically\u2026":"Automatic retries used up."} <button type="button" class="btn-advanced" data-retry>Retry now</button></div>`;const t=M.querySelector("[data-retry]");t&&t.addEventListener("click",()=>{z=0,R()}),a&&(ee=setTimeout(R,Math.min(3e3*Math.pow(2,z-1),3e4)))})}R(),window.addEventListener("online",()=>{z>0&&(z=0,R())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&z>0&&(z=0,R())}),window.refreshOnFocus(R),(function(){const e=()=>{window.PullRefresh&&window.PullRefresh.set(R)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()})();function S(e,a){try{e()}catch(t){console.error(`[edge-analysis] ${a} failed:`,t)}}function he(){M.querySelectorAll(".loading-line").forEach(e=>{const a=e.parentElement||e;a.innerHTML=`<div class="empty-state small">Couldn't load this section \u2014 check the console for details.</div>`})}function te(e){return e.length?e.reduce((a,t)=>a+t,0)/e.length:0}function E(e){return e.length?Math.round(e.filter(a=>a.win).length/e.length*1e3)/10:0}function F(e,a){const t={};for(const s of e){const n=a(s);(t[n]=t[n]||[]).push(s)}return t}function ae(e){window.bindTradeToggles(e,(a,t)=>{t===!0?N.add(a):t===!1&&N.delete(a),Y()})}const N=new Set;function Y(){const e={};N.forEach(t=>{const s=tradeListState.get(t);s&&s.shown>TRADE_LIST_PAGE_SIZE&&(e[t]=s.shown)});const a=document.getElementById("decay-setup-select");NavState.set({dsort:_.key!=="n"||_.dir!==-1?`${_.key}:${_.dir}`:null,dsel:a&&a.value||null,open:N.size?JSON.stringify(Array.from(N)):null,shown:Object.keys(e).length?JSON.stringify(e):null})}function ve(){let e=[],a={};try{e=JSON.parse(NavState.get("open","[]"))||[]}catch{}try{a=JSON.parse(NavState.get("shown","{}"))||{}}catch{}e.forEach(t=>{const s=document.getElementById(t),n=tradeListState.get(t);if(!s||!n)return;s.classList.add("open"),N.add(t);const i=a[t];if(i&&i>n.shown){const r=Math.min(i,n.rows.length),c=n.rows.slice(n.shown,r).map(tradeListItemHtml).join("");n.shown=r;const l=s.querySelector(".tag-trade-list-more");if(l)if(l.insertAdjacentHTML("beforebegin",c),n.shown<n.rows.length){const d=l.querySelector("[data-load-more]");d&&(d.textContent=`Load more (${n.rows.length-n.shown} left)`)}else l.remove()}})}function U(e,a,t){if(e._chart)try{e._chart.remove()}catch{}e._chartResizeHandler&&window.removeEventListener("resize",e._chartResizeHandler);const s=window.chartThemeColors?window.chartThemeColors():{text:"#8b8fa3",grid:"#1b1e26",border:"#262a34"},n=LightweightCharts.createChart(e,Object.assign({width:e.clientWidth,height:a,layout:{background:{color:"transparent"},textColor:s.text},grid:{vertLines:{color:s.grid},horzLines:{color:s.grid}},rightPriceScale:{borderColor:s.border},timeScale:{borderColor:s.border}},window.ChartIndicators?window.ChartIndicators.touchChartOpts():{},t||{})),i=()=>n.applyOptions({width:e.clientWidth});return window.addEventListener("resize",i),e._chart=n,e._chartResizeHandler=i,n}function P(e){if(!e)return;const a=e.querySelectorAll(".bar-fill[data-w]");a.length&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{a.forEach(t=>{t.style.width=t.dataset.w+"%"})})})}function B(e,a){const t=`edge-explain-${ce++}`;return`
      <div class="edge-explain">
        <p class="edge-explain-blurb">${e}</p>
        <button type="button" class="edge-explain-toggle" data-explain-toggle="${t}" aria-expanded="false">
          <span>How this works</span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div class="edge-explain-body" id="${t}" hidden>${a}</div>
      </div>`}function ge(e){(e||document).querySelectorAll("[data-explain-toggle]").forEach(a=>{a.addEventListener("click",()=>{const t=document.getElementById(a.getAttribute("data-explain-toggle")),s=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",String(!s)),t&&(t.hidden=s)})})}function H(e){return`<span class="edge-section-icon">${e}</span>`}const se='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"></path><path d="M15 7h6v6"></path></svg>',me='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="20" x2="4" y2="10"></line><line x1="10" y1="20" x2="10" y2="4"></line><line x1="16" y1="20" x2="16" y2="14"></line><line x1="22" y1="20" x2="22" y2="8"></line></svg>',fe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>',ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="12" width="4" height="9"></rect><rect x="10" y="7" width="4" height="14"></rect><rect x="17" y="3" width="4" height="18"></rect></svg>',be='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="4" x2="12" y2="20"></line><line x1="8" y1="4" x2="16" y2="4"></line><line x1="8" y1="20" x2="16" y2="20"></line><circle cx="12" cy="12" r="2"></circle></svg>',we='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"></path><path d="M8 7l4-4 4 4"></path><path d="M8 17l4 4 4-4"></path></svg>',xe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>';function O(e){return`<svg class="label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}function j(){const e=document.getElementById("edge-health");if(!e)return;const a=y.totalSetups?Math.round(y.flaggedSetups/y.totalSetups*100):null,t=y.sizingTellActive===null?"\u2014":y.sizingTellActive?"Active":"Clean",s=y.sizingTellActive===!0?"down":y.sizingTellActive===!1?"up":"",n=y.regretCapture===null?"Not run yet":`${Math.round(y.regretCapture*100)}%`,i=y.regretCapture===null?"":y.regretCapture>=.6?"up":"down",r=y.pValue===null?"\u2014":y.pValue<.001?"p < 0.001":"p = "+y.pValue.toFixed(3),c=y.pValue===null?"":y.pValue<.05?"up":"",l=y.streak95===null?"\u2014":y.streak95+" in a row";e.innerHTML=`
      <div class="stat" title="Every synced trade in your account">
        <div class="label-row"><span class="label">Trades Analyzed</span>${O('<rect x="3" y="3" width="7" height="9" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="16" width="7" height="5" rx="1.5"></rect>')}</div>
        <div class="value">${y.totalTrades}</div>
        <div class="sub-value">${y.baseline}% overall win rate</div>
      </div>
      <div class="stat" title="Setups whose win rate is fading or looks driven by a recent hot streak \u2014 see Edge Decay below">
        <div class="label-row"><span class="label">Setups Flagged</span>${O('<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>')}</div>
        <div class="value ${y.flaggedSetups>0?"down":"up"}">${y.flaggedSetups} / ${y.totalSetups}</div>
        <div class="sub-value">${a===null?"\u2014":a+"%"} fading or recency-driven</div>
      </div>
      <div class="stat" title="Whether you tend to size up right before a losing stretch \u2014 see Position Sizing below">
        <div class="label-row"><span class="label">Sizing Tell</span>${O('<rect x="3" y="12" width="4" height="9"></rect><rect x="10" y="7" width="4" height="14"></rect><rect x="17" y="3" width="4" height="18"></rect>')}</div>
        <div class="value ${s}">${t}</div>
        <div class="sub-value">sizing up before a bad stretch</div>
      </div>
      <div class="stat" title="How much of each trade's best available price you actually captured \u2014 run the Regret Curve below to fill this in">
        <div class="label-row"><span class="label">Best-Bar Capture</span>${O('<circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline>')}</div>
        <div class="value ${i}">${n}</div>
        <div class="sub-value">avg. of best bar-close, when run</div>
      </div>
      <div class="stat" title="t-test of average P&L per trade against zero \u2014 see Confidence Ranges below">
        <div class="label-row"><span class="label">Edge vs. Zero</span>${O('<line x1="12" y1="4" x2="12" y2="20"></line><line x1="8" y1="4" x2="16" y2="4"></line><line x1="8" y1="20" x2="16" y2="20"></line><circle cx="12" cy="12" r="2"></circle>')}</div>
        <div class="value ${c}">${r}</div>
        <div class="sub-value">${y.pValue!==null&&y.pValue<.05?"avg. P&amp;L is distinguishable from zero":"can't yet rule out zero edge"}</div>
      </div>
      <div class="stat" title="Longest losing streak that shows up in 1 of 20 shuffled orderings of your trades \u2014 see Losing Streaks &amp; Drawdown below">
        <div class="label-row"><span class="label">Streak to Plan For</span>${O('<polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line>')}</div>
        <div class="value">${l}</div>
        <div class="sub-value">losing streak, 95th pct of shuffles</div>
      </div>
    `}function $e(){const e=document.getElementById("edge-jumpnav");if(!e)return;const a=Array.from(e.querySelectorAll(".pill[data-section]"));if(a.forEach(i=>{i.addEventListener("click",()=>{const r=document.getElementById(i.dataset.section);r&&r.scrollIntoView({behavior:"smooth",block:"start"})})}),!("IntersectionObserver"in window))return;const t=a.map(i=>document.getElementById(i.dataset.section)).filter(Boolean),s=i=>{a.forEach(r=>r.classList.toggle("active",r.dataset.section===i))},n=new IntersectionObserver(i=>{i.forEach(r=>{r.isIntersecting&&s(r.target.id)})},{rootMargin:"-30% 0px -60% 0px",threshold:0});t.forEach(i=>n.observe(i))}function ke(e){if(!e.length){M.innerHTML=window.emptyStateHtml({icon:"target",title:"No trades yet",message:"Edge analysis \u2014 decay, regret trades, sizing quality, and the rest \u2014 needs published trades to work from.",actionHref:"import-trades.html",actionLabel:"Import trades"});return}T=e.slice().sort((n,i)=>((n.trade_date||"")+(n.entry_time||"")).localeCompare((i.trade_date||"")+(i.entry_time||"")));const a=E(T),t=NavState.get("dsort");if(t){const[n,i]=t.split(":");n&&(i==="1"||i==="-1")&&(_={key:n,dir:Number(i)})}M.innerHTML=`
      <div class="edge-intro">
        <div class="edge-intro-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l7 7-4 11L21 3 10 14l11 7-7-4"></path></svg></div>
        <div>
          <h2>Is your edge real, or did you get lucky?</h2>
          <p>Skeptical checks against your synced trades \u2014 built to try to break your stats, not flatter them: whether each setup's win rate is holding up or fading, whether a volume/float tag beats baseline by more than noise, how wide the uncertainty around your averages really is, how much money your exit timing is leaving on the table, how far trades ran against and for you (and where stops and targets would have landed), whether you size up right before your worst stretches, and how bad losing streaks and drawdowns could plausibly get. Each section below has a plain summary and a "How this works" toggle for the exact math.</p>
        </div>
      </div>

      <div class="stat-grid" id="edge-health" style="margin-bottom:18px;"></div>

      <div class="edge-jumpnav" id="edge-jumpnav">
        <span class="pill active" data-section="section-decay"><span class="dot"></span>Edge Decay</span>
        <span class="pill" data-section="section-scorecards"><span class="dot"></span>Setup Scorecards</span>
        <span class="pill" data-section="section-volume"><span class="dot"></span>Volume &amp; Float</span>
        <span class="pill" data-section="section-confidence"><span class="dot"></span>Confidence</span>
        <span class="pill" data-section="section-regret"><span class="dot"></span>Regret Curve</span>
        <span class="pill" data-section="section-excursion"><span class="dot"></span>MAE / MFE</span>
        <span class="pill" data-section="section-sizing"><span class="dot"></span>Position Sizing</span>
        <span class="pill" data-section="section-shuffle"><span class="dot"></span>Streaks &amp; Drawdown</span>
      </div>

      <div class="panel-box" id="section-decay" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(se)}<span class="title">Setup Edge Decay</span></div>
        ${B("Checks whether each setup's win rate is holding up as more trades come in \u2014 or whether it's fading, improving, or mostly a recent hot streak. Click a row to see the trades behind it.",`<p>Every setup's trades are split, in date order, into an earlier half and a later half, and win rate is compared between them. Separately, the <b>last 3 trades</b> for that setup are compared against everything before them.</p>
           <p>A setup gets flagged as:</p>
           <ul>
             <li><b>too early \u2014 n&lt;10</b> \u2014 not enough trades yet to say anything reliable</li>
             <li><b>fading</b> \u2014 win rate dropped 20+ points from the first half to the second half</li>
             <li><b>improving</b> \u2014 win rate rose 20+ points from the first half to the second half</li>
             <li><b>recency-driven</b> \u2014 the last 3 trades are running 30+ points hotter than everything before them, so the win rate you're seeing may mostly be a hot streak, not the setup itself</li>
             <li><b>stable</b> \u2014 none of the above triggered</li>
           </ul>
           <p>The chart plots a rolling win rate as the selected setup's trades accumulate in order \u2014 a real edge should settle down as the sample grows, not keep swinging with every new trade.</p>`)}
        <div class="decay-head">
          <span class="sortable" data-sort="setup">Setup <span class="sort-arrow">\u25B2</span></span>
          <span></span>
          <span class="sortable c-num" data-sort="overall">Win % <span class="sort-arrow">\u25B2</span></span>
          <span class="c-half">1st \u2192 2nd half</span>
          <span class="sortable c-num" data-sort="n">N <span class="sort-arrow">\u25B2</span></span>
          <span></span>
        </div>
        <div id="decay-body"></div>
        <div class="filters" style="margin:18px 0 10px;"><select id="decay-setup-select"></select></div>
        <div id="decay-chart" style="height:220px;"></div>
        <p style="color:var(--text-faint); font-size:12px; margin-top:8px;">Rolling win rate as each setup's trades accumulate in order.</p>
      </div>

      <div class="panel-box" id="section-scorecards" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(se)}<span class="title">Setup Scorecards</span></div>
        ${B("Your three setups side by side: win rate, expectancy (average $ per trade), profit factor and average hold time &mdash; then the same numbers split by the time of day you entered. Time slots with fewer than 10 trades are greyed out: too few to trust.")}
        <div id="scorecards"></div>
      </div>

      <div class="panel-box" id="section-volume" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(me)}<span class="title">Volume &amp; Float Edge Check</span></div>
        ${B(`Tests whether relative volume and float tags actually predict wins, beyond your overall baseline win rate of <b>${a}%</b> \u2014 or whether they're just noise riding along with a setup that already works.`,`<p>Every tag (relative volume, float, and the combination of the two) is compared against your overall baseline win rate. A tag only means something if its win rate clears that baseline by a real margin \u2014 rows with under 5 trades are marked <code>n=X</code> so a coin-flip-sized sample doesn't get mistaken for a pattern.</p>
           <p>The <b>quintile</b> chart buckets every trade with a relative-volume reading into 5 equal-sized groups, lowest to highest, and shows each bucket's win rate. If Q5 (highest) doesn't clearly beat Q1 (lowest), relative volume by itself probably isn't doing the work.</p>`)}
        <div style="margin-bottom:16px;"><div class="group-label" style="font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.05em; margin:0 0 6px;">Relative Volume Tag</div><div id="rvol-breakdown"></div></div>
        <div style="margin-bottom:16px;"><div class="group-label" style="font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.05em; margin:0 0 6px;">Float Tag</div><div id="float-breakdown"></div></div>
        <div style="margin-bottom:16px;"><div class="group-label" style="font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.05em; margin:0 0 6px;">Float \xD7 Relative Volume</div><div id="combo-breakdown"></div></div>
        <div style="margin-bottom:16px;"><div class="group-label" style="font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.05em; margin:0 0 6px;">Issuer Country (from your broker)</div><div id="country-breakdown"></div></div>
        <div style="margin-bottom:16px;"><div class="group-label" style="font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.05em; margin:0 0 6px;">ADR vs Common Stock</div><div id="subtype-breakdown"></div></div>
        <div>
          <div class="group-label" style="font-size:11px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.05em; margin:0 0 6px;">Relative Volume Quintiles (continuous)</div>
          <div id="rvol-quintiles"></div>
        </div>
      </div>

      <div class="panel-box" id="section-confidence" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(be)}<span class="title">Confidence Ranges</span></div>
        ${B("An average P&amp;L or win rate from a limited number of trades is an estimate, not a fact. These ranges show how far each number could plausibly move if you'd simply drawn a different sample of trades from the same underlying edge.",`<p><b>Expectancy</b> (average P&amp;L per trade, after commission) gets two ranges: a <b>t-test</b> range (assumes averages behave roughly normally) and a <b>bootstrap</b> range, which re-draws your trades with replacement 5,000 times and reads the 2.5th and 97.5th percentiles of the results \u2014 no normality assumption. The <b>profit factor</b> range comes from the same resamples. <b>Win rate</b> uses a Wilson score interval, which stays sensible at low win rates.</p>
           <p>The <b>p-value</b> is the t-test's two-sided probability of seeing an average this far from zero if the true average were zero. It's approximate: it treats trades as independent and P&amp;L as roughly bell-shaped, which flatters a strategy whose profit sits in a few large winners. If the bootstrap and t-test ranges disagree, trust the wider one.</p>
           <p>The Reports tab's "Probability of Random Chance" is the same test with a normal approximation; this one uses the t distribution, which is a bit more conservative when trades are few.</p>`)}
        <div id="confidence-body"></div>
      </div>

      <div class="panel-box" id="section-regret" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(fe)}<span class="title">Regret Curve \u2014 Exit Timing</span></div>
        ${B(`Replays the bar-by-bar price action after your entry and compares your actual exit to the best price that was available \u2014 the shape of your exit mistakes, not just a dollar total. Pulls each trade's detail file on demand (capped at the most recent ${Q} trades), so run it manually below.`,`<p>For each trade, this replays every price bar from your entry onward and finds the best bar-close price that was ever available, then compares it to where you actually exited. It's an approximation of what was achievable \u2014 it can only judge bar-close prices, not the full intrabar range.</p>
           <ul>
             <li><b>Capture %</b> \u2014 actual P&amp;L \xF7 best available P&amp;L, capped between \u2212100% and 200% so one outlier trade doesn't skew the average</li>
             <li><b>Gave Back Profit</b> \u2014 you exited after the best bar close had already passed, so some of that profit slipped away</li>
             <li><b>Left Early</b> \u2014 you exited before the best bar close arrived; you might have been able to hold longer</li>
             <li><b>Bar-Perfect Gap</b> \u2014 total dollars between your actual result and exiting every trade at its best bar close</li>
           </ul>`)}
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
          <button class="btn-confirm" id="regret-run-btn" data-bar-run>Run bar-level exit analysis</button>
          <span id="regret-status" data-bar-status style="color:var(--text-faint); font-size:12px;"></span>
        </div>
        <div id="regret-progress" data-bar-progress style="display:none; margin-bottom:14px;"><div class="progress-track"><div class="progress-fill" id="regret-progress-fill" data-bar-fill style="width:0%;"></div></div></div>
        <div id="regret-summary"></div>
        <div id="regret-histogram"></div>
        <div class="edge-section-head" style="margin-top:22px;"><span class="title">Regret Curve for One Trade</span></div>
        <div class="filters" style="margin:8px 0 10px;"><select id="regret-trade-select"><option value="">Run the analysis above first\u2026</option></select></div>
        <div id="regret-trade-chart" style="height:240px;"></div>
        <div id="regret-trade-note" style="color:var(--text-faint); font-size:12px; margin-top:8px;"></div>
      </div>

      <div class="panel-box" id="section-excursion" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(we)}<span class="title">MAE / MFE \u2014 Stops &amp; Targets From Your Own Trades</span></div>
        ${B(`For each trade: how far price went <b>against</b> you (MAE, maximum adverse excursion) and <b>for</b> you (MFE, maximum favorable excursion) between entry and exit. Winners' MAE tells you how much room a good trade actually needed, which is where a stop belongs. It uses the same on-demand bar-level run as the Regret Curve (most recent ${Q} trades) \u2014 run either button and both sections fill in.`,`<p>MAE and MFE are measured from your fill price using each bar's <b>high and low</b> from the bar containing your entry through the bar containing your exit, in price per share. Longs: MAE = entry \u2212 lowest low, MFE = highest high \u2212 entry. Shorts are mirrored. Trades whose bars are missing highs or lows are skipped rather than approximated from closes.</p>
           <p>Bars are 1-minute candles, so the first and last bar can include prices from before your fill or after your exit. On very short scalps that makes both numbers slightly generous (a bit more adverse <i>and</i> a bit more favorable than you truly saw).</p>
           <p><b>Stop sweep:</b> for each candidate stop distance, any trade whose MAE reached it is assumed to stop out at exactly that distance; every other trade keeps its real result. The table shows how many winners that would have killed, how many losers it would have cut shorter, and the change in total P&amp;L (before commission, size held constant). <b>Target sweep</b> works the same way with MFE: a trade whose MFE reached the target is assumed to exit at exactly that target, which also caps bigger winners.</p>
           <p>Read these as hypotheses, not rules: they're in-sample, assume you'd have been filled at the level, and can't tell what order the high and low happened in inside one bar \u2014 which is why stops and targets are swept separately, never together. With few winners the percentiles are noisy; the counts shown are the sample size behind each number.</p>`)}
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
          <button class="btn-confirm" id="mae-run-btn" data-bar-run>Run bar-level analysis</button>
          <span id="mae-status" data-bar-status style="color:var(--text-faint); font-size:12px;"></span>
        </div>
        <div data-bar-progress style="display:none; margin-bottom:14px;"><div class="progress-track"><div class="progress-fill" data-bar-fill style="width:0%;"></div></div></div>
        <div id="excursion-summary"><div class="empty-state small">Run the bar-level analysis to fill this in.</div></div>
        <div id="excursion-stops"></div>
        <div id="excursion-targets"></div>
      </div>

      <div class="panel-box" id="section-sizing" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(ye)}<span class="title">Position Sizing</span></div>
        ${B("Buckets trades by position size to see if win rate holds at bigger size, and flags the classic tell of sizing up right before a losing stretch.",`<p>Trades are sorted by share count and split into four equal-sized buckets, smallest to largest, so you can see whether your win rate holds up \u2014 or falls off \u2014 as you size up.</p>
           <p>Separately, a trade counts as a <b>size-up</b> if its share count is 1.5\xD7 or more above the trailing 5-trade average size at that point in your history. The two stats below compare the win rate on those size-up trades, and on the 3 trades immediately following one, against your overall baseline.</p>
           <p>The chart plots one bar per trade in chronological order \u2014 height is share size, color is win (green) or loss (red). A run of tall bars turning red is the pattern worth watching for.</p>`)}
        <div id="sizing-body" style="margin-bottom:18px;"></div>
        <div id="sizing-tell" style="margin-bottom:18px;"></div>
        <div id="sizing-chart" style="height:220px;"></div>
      </div>

      <div class="panel-box" id="section-shuffle" style="margin-bottom:16px;">
        <div class="edge-section-head">${H(xe)}<span class="title">Losing Streaks &amp; Drawdown \u2014 Trade-Shuffle Simulation</span></div>
        ${B("Your total P&amp;L doesn't depend on the order of your trades, but drawdowns and losing streaks do. This reshuffles your real trades thousands of times to show how deep a drawdown and how long a losing streak your <i>same</i> edge could plausibly hand you.",`<p>Each of the 5,000 runs randomly reorders all of your trades (using their actual after-commission P&amp;L, so your real sizing is included) and records the deepest peak-to-trough drop in dollars, measured from a running peak that starts at zero, and the longest run of losing trades. A "losing" trade is any trade not counted as a win, so scratches extend a streak \u2014 the same rule as Max Consecutive Losses in Reports.</p>
           <p>"Yours" is your real sequence, and the percentage beside it is how many shuffled orderings were <i>at least as bad</i>. If your real order is much worse than most shuffles, your losses were clumped more than luck alone predicts (a regime change, tilt, or a setup going stale). If it's much better, you may have been fortunate with sequencing and shouldn't expect that to repeat.</p>
           <p>The fan chart shows the 5th\u201395th percentile band of equity paths. Every path ends at the same total, so the spread in the middle is pure path risk.</p>
           <p><b>Limits:</b> shuffling assumes trades are independent of each other, which is false if your results cluster by market regime or by your own state. It also can't create a drawdown worse than the trades you've already taken can produce, so treat the 99th percentile as a floor on tail risk, not a ceiling.</p>`)}
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
          <button class="btn-confirm" id="shuffle-run-btn">Re-shuffle</button>
          <span id="shuffle-status" style="color:var(--text-faint); font-size:12px;"></span>
        </div>
        <div id="shuffle-summary"></div>
        <div id="shuffle-streaks"></div>
        <div class="edge-section-head" style="margin-top:22px;"><span class="title">Equity Paths (5th\u201395th percentile) vs. Your Actual Order</span></div>
        <div id="shuffle-fan" style="height:260px;"></div>
      </div>
    `,y.totalTrades=T.length,y.baseline=a,S(()=>Se(T),"renderDecay"),S(()=>Me(T),"renderScorecards"),S(()=>Ee(T,a),"renderVolume"),S(()=>Ie(T),"renderSizing"),S(()=>He(T),"renderConfidence"),S(()=>de(T),"renderShuffle"),S(j,"renderEdgeHealthSummary"),S($e,"initJumpnav"),S(()=>ge(M),"bindExplainToggles"),he(),M.querySelectorAll("[data-bar-run]").forEach(n=>n.addEventListener("click",Ce));const s=document.getElementById("shuffle-run-btn");s&&s.addEventListener("click",()=>{G=G*1664525+1013904223>>>0,S(()=>de(T),"renderShuffle"),j()}),ve()}function Se(e){const a=F(e,r=>r.setup_type||"unlabeled");ue=a,V=Object.entries(a).map(([r,c])=>{const l=c.length,d=E(c),h=Math.floor(l/2),o=l>=4?E(c.slice(0,h)):null,g=l>=4?E(c.slice(h)):null,u=c.slice(-3),p=c.slice(0,Math.max(0,l-3)),f=u.length===3?E(u):null,w=p.length?E(p):null;let $="stable",m="";return l<10?($="too early \u2014 n<10",m=""):f!==null&&w!==null&&f-w>=30?($="recency-driven",m="loss"):o!==null&&g!==null&&g-o<=-20?($="fading",m="loss"):o!==null&&g!==null&&g-o>=20&&($="improving",m="win"),{setup:r,trades:c,n:l,overall:d,firstRate:o,secondRate:g,flag:$,flagCls:m}}),y.totalSetups=V.length,y.flaggedSetups=V.filter(r=>r.flagCls==="loss").length,document.querySelectorAll(".decay-head .sortable").forEach(r=>{r.addEventListener("click",()=>{const c=r.dataset.sort;_.key===c?_.dir*=-1:_={key:c,dir:c==="setup"?1:-1},ne(),Y()})}),ne();const t=Object.entries(a).sort((r,c)=>c[1].length-r[1].length),s=document.getElementById("decay-setup-select");s.innerHTML=t.map(([r])=>`<option value="${escapeHtml(r)}">${escapeHtml(r.replace(/_/g," "))} (${a[r].length}x)</option>`).join("");const n=NavState.get("dsel"),i=n&&a[n]?n:t.length?t[0][0]:null;i&&(s.value=i),s.onchange=()=>{ie(a[s.value]||[]),Y()},i&&ie(a[i])}function Me(e){const a=document.getElementById("scorecards"),t=window.SetupScorecards;if(!a||!t)return;const s=["red_to_green","green_over_green_wick","ema9_dip_buy"],n=t.build(e);if(!n.length){a.innerHTML='<div class="empty-state small">No setup_type data yet.</div>';return}const i=s.map(o=>n.find(g=>g.setup===o)).filter(Boolean).concat(n.filter(o=>s.indexOf(o.setup)===-1)),r=o=>o==null?"\u2014":fmtMoney(o),c=o=>o==null?"":o>=0?"win":"loss",l=o=>o===null?"\u2014":Math.round(o*1e3)/10+"%",d=o=>o===null?"\u2014":o===1/0?"\u221E":o.toFixed(2),h=o=>o===null?"\u2014":o<1?Math.round(o*60)+"s":o.toFixed(1)+"m";a.innerHTML=i.map(o=>`
      <div class="sc-card${s.indexOf(o.setup)===-1?" sc-other":""}">
        <div class="sc-head"><span class="sc-name">${escapeHtml(window.setupLabel?window.setupLabel(o.setup):o.setup.replace(/_/g," "))}</span><span class="sc-n">${o.n} trades${o.n<10?" \xB7 too early":""}</span></div>
        <div class="sc-kpis">
          <div><i>Win rate</i><b>${l(o.winRate)}</b></div>
          <div><i>Expectancy</i><b class="${c(o.expectancy)}">${r(o.expectancy)}</b></div>
          <div><i>Profit factor</i><b>${d(o.profitFactor)}</b></div>
          <div><i>Avg hold</i><b>${h(o.avgHoldMin)}</b></div>
          <div><i>Total</i><b class="${c(o.total)}">${r(o.total)}</b></div>
        </div>
        <div class="sc-time">
          ${o.byTime.map(g=>`<div class="sc-slot${g.n===0?" empty":g.n<10?" thin":""}"><i>${g.label}</i><b class="${g.n?c(g.expectancy):""}">${g.n?r(g.expectancy):"\u2014"}</b><span>${g.n?l(g.winRate)+" \xB7 "+g.n+"x":"no trades"}</span></div>`).join("")}
        </div>
      </div>`).join("")}function ne(){const e=document.getElementById("decay-body"),{key:a,dir:t}=_,s=V.slice().sort((n,i)=>a==="setup"?t*String(n.setup).localeCompare(String(i.setup)):t*(n[a]-i[a]));e.innerHTML=s.map(n=>{const i=`edge-trades-${K++}`;return`
        <div class="edge-row decay-row" data-trade-toggle="${i}" data-clickable>
          <div class="c-label">${escapeHtml(n.setup.replace(/_/g," "))}</div>
          <div class="c-bar bar-track"><div class="bar-fill" data-w="${n.overall}" style="width:0%; background:${n.overall>=50?"var(--green)":"var(--red)"};"></div></div>
          <div class="c-num">${n.overall}%</div>
          <div class="c-num c-half" style="color:var(--text-faint);">${n.firstRate===null?"\u2014":n.firstRate+"%"} \u2192 ${n.secondRate===null?"\u2014":n.secondRate+"%"}</div>
          <div class="c-num" style="color:var(--text-faint);">${n.n}x</div>
          <div class="c-flag"><span class="pill ${n.flagCls}">${n.flag}</span></div>
        </div>
        ${tradeListHtml(n.trades,i)}
      `}).join("")||'<div class="empty-state small">No setup_type data yet.</div>',ae(e),P(e),document.querySelectorAll(".decay-head .sortable").forEach(n=>{const i=n.dataset.sort===a;n.classList.toggle("sort-active",i);const r=n.querySelector(".sort-arrow");r&&(r.textContent=i?t===1?"\u25B2":"\u25BC":"\u25B2")})}function ie(e){const a=document.getElementById("decay-chart");if(a.innerHTML="",e.length<2){a.innerHTML='<div class="empty-state small">Not enough trades yet to plot a trend.</div>';return}const t=U(a,220,{timeScale:{borderColor:"#262a34",tickMarkFormatter:r=>"#"+r},localization:{timeFormatter:r=>"Trade #"+r}}),s=t.addLineSeries({color:"#8b7cf6",lineWidth:2});let n=0;const i=e.map((r,c)=>(r.win&&n++,{time:c+1,value:Math.round(n/(c+1)*1e3)/10}));s.setData(i),t.timeScale().fitContent()}function Ee(e,a){q("rvol-breakdown",F(e.filter(s=>s.rvol_tag),s=>s.rvol_tag),a),q("float-breakdown",F(e.filter(s=>s.float_tag),s=>s.float_tag),a),q("combo-breakdown",F(e.filter(s=>s.rvol_tag&&s.float_tag),s=>`${s.float_tag} float \xB7 ${s.rvol_tag} rvol`),a);const t=s=>{try{return new Intl.DisplayNames(void 0,{type:"region"}).of(String(s).toUpperCase())||s}catch{return s}};q("country-breakdown",F(e.filter(s=>s.issuer_country),s=>t(s.issuer_country)),a),q("subtype-breakdown",F(e.filter(s=>s.sub_category),s=>s.sub_category==="COMMON"?"Common stock":s.sub_category),a),Te(e.filter(s=>typeof s.relative_volume=="number"&&isFinite(s.relative_volume)))}function q(e,a,t){const s=document.getElementById(e),n=Object.entries(a).sort((i,r)=>r[1].length-i[1].length);if(!n.length){s.innerHTML='<div class="empty-state small">No tagged trades yet.</div>';return}s.innerHTML=n.map(([i,r])=>{const c=r.length,l=E(r),d=r.reduce((g,u)=>g+(u.pnl_after_comm||0),0),h=Math.round((l-t)*10)/10,o=`edge-trades-${K++}`;return`<div class="edge-row tag-row" data-trade-toggle="${o}" data-clickable>
        <div class="c-label" style="text-transform:none;">${escapeHtml(i.replace(/_/g," "))}${c<5?` <span class="pill" title="Fewer than 5 trades \u2014 treat as a rough signal, not a verdict.">n=${c}</span>`:""}</div>
        <div class="c-bar bar-track"><div class="bar-fill" data-w="${l}" style="width:0%; background:${l>=50?"var(--green)":"var(--red)"};"></div></div>
        <div class="c-num">${l}%</div>
        <div class="c-num c-delta" style="color:${h>=0?"var(--green)":"var(--red)"};">${h>=0?"+":""}${h}pt</div>
        <div class="c-num c-pnl" style="color:${d>=0?"var(--green)":"var(--red)"};">${fmtMoney(d)}</div>
        <div class="c-num" style="color:var(--text-faint);">${c}x</div>
      </div>
      ${tradeListHtml(r,o)}`}).join(""),ae(s),P(s)}function Te(e){const a=document.getElementById("rvol-quintiles");if(e.length<10){a.innerHTML=`<div class="empty-state small">Need at least 10 trades with relative_volume to bucket into quintiles (have ${e.length}).</div>`;return}const t=e.slice().sort((r,c)=>r.relative_volume-c.relative_volume),s=Math.ceil(t.length/5),n=["Q1 \u2014 lowest rvol","Q2","Q3","Q4","Q5 \u2014 highest rvol"];let i="";for(let r=0;r<5;r++){const c=t.slice(r*s,(r+1)*s);if(!c.length)continue;const l=E(c),d=c[0].relative_volume.toFixed(2),h=c[c.length-1].relative_volume.toFixed(2);i+=`<div class="edge-row quint-row">
        <div class="c-label">${n[r]}</div>
        <div class="c-bar bar-track"><div class="bar-fill" data-w="${l}" style="width:0%; background:${l>=50?"var(--green)":"var(--red)"};"></div></div>
        <div class="c-num">${l}%</div>
        <div class="c-num c-range" style="color:var(--text-faint);">${d}x\u2013${h}x</div>
        <div class="c-num" style="color:var(--text-faint);">${c.length}x</div>
      </div>`}a.innerHTML=i,P(a)}function Le(e,a){const t=a&&Array.isArray(a.bars)?a.bars:null;if(!t||!t.length||typeof e.entry_price!="number"||typeof e.exit_price!="number")return null;const s=`${e.trade_date}T${e.entry_time}`,n=`${e.trade_date}T${e.exit_time}`;let i=t.findIndex(p=>p.t>=s);i===-1&&(i=0);let r=t.findIndex(p=>p.t>=n);r===-1&&(r=t.length-1);const c=e.side==="short"?-1:1,l=[];let d=i,h=-1/0;for(let p=i;p<t.length;p++){if(typeof t[p].c!="number")continue;const f=(t[p].c-e.entry_price)*c;l.push({i:p,t:t[p].t,pnl:f}),f>h&&(h=f,d=p)}if(!l.length||h===-1/0)return null;const o=(e.exit_price-e.entry_price)*c,g=r-d,u=h>0?o/h:null;return{path:l,entryIdx:i,exitIdx:r,bestIdx:d,bestPnl:h,actualPnl:o,gaveBackBars:g,capture:u}}async function Ce(){const e=Array.from(M.querySelectorAll("[data-bar-run]")),a=Array.from(M.querySelectorAll("[data-bar-status]")),t=Array.from(M.querySelectorAll("[data-bar-progress]")),s=Array.from(M.querySelectorAll("[data-bar-fill]"));if(e.some(u=>u.disabled))return;e.forEach(u=>{u.disabled=!0}),t.forEach(u=>{u.style.display="block"}),s.forEach(u=>{u.style.width="0%"});const n=T.slice().sort((u,p)=>((p.trade_date||"")+(p.entry_time||"")).localeCompare((u.trade_date||"")+(u.entry_time||""))).slice(0,Q);A=[],W=[];let i=0,r=0;const c=6;async function l(){for(;r<n.length;){const u=n[r++];try{const p=await window.fetchTradeDetail(u.id);if(p){const f=Le(u,p);f&&A.push({row:u,computed:f});const w=Ae(u,p);w&&W.push({row:u,exc:w})}}catch{}i++,s.forEach(p=>{p.style.width=Math.round(i/n.length*100)+"%"}),a.forEach(p=>{p.textContent=`Loaded ${i} / ${n.length}`})}}await Promise.all(Array.from({length:Math.min(c,n.length)},l)),t.forEach(u=>{u.style.display="none"}),e.forEach(u=>{u.disabled=!1});const d=document.getElementById("regret-run-btn"),h=document.getElementById("mae-run-btn");d&&(d.textContent="Re-run bar-level exit analysis"),h&&(h.textContent="Re-run bar-level analysis");const o=document.getElementById("regret-status"),g=document.getElementById("mae-status");o&&(o.textContent=`${A.length} of ${n.length} checked trades had usable bar data.`),g&&(g.textContent=`${W.length} of ${n.length} checked trades had bars with highs and lows.`),S(_e,"renderRegretSummary"),S(ze,"renderRegretTradeSelect"),S(Re,"renderExcursion")}function _e(){const e=document.getElementById("regret-summary"),a=document.getElementById("regret-histogram");if(!A.length){e.innerHTML='<div class="empty-state small">No usable bar data in the trades checked.</div>',a.innerHTML="",y.regretCapture=null,j();return}const t=A.filter(d=>d.computed.capture!==null),s=t.length?te(t.map(d=>Math.max(-1,Math.min(2,d.computed.capture)))):null,n=t.filter(d=>d.computed.gaveBackBars>0).length,i=t.filter(d=>d.computed.gaveBackBars<0).length,r=t.reduce((d,h)=>d+Math.max(0,h.computed.bestPnl-h.computed.actualPnl)*(h.row.shares||0),0);y.regretCapture=s,j(),e.innerHTML=`
      <div class="stat-grid" style="margin-bottom:16px;">
        <div class="stat">
          <div class="label-row"><span class="label">Avg. Capture of Best Bar</span></div>
          <div class="value ${s!==null&&s>=.6?"up":"down"}">${s===null?"\u2014":Math.round(s*100)+"%"}</div>
          <div class="sub-value">${t.length} trades that were ever favorable</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">Gave Back Profit</span></div>
          <div class="value down">${t.length?Math.round(n/t.length*100):0}%</div>
          <div class="sub-value">exited after the best bar-close had passed</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">Left Early</span></div>
          <div class="value">${t.length?Math.round(i/t.length*100):0}%</div>
          <div class="sub-value">exited before the best bar-close arrived</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">Bar-Perfect Gap</span></div>
          <div class="value down">${fmtMoney(-r)}</div>
          <div class="sub-value">vs. exiting at each trade's best bar close</div>
        </div>
      </div>
    `;const c=[{label:"Gave it all back (< 0%)",test:d=>d<0},{label:"0\u201350% captured",test:d=>d>=0&&d<.5},{label:"50\u201390% captured",test:d=>d>=.5&&d<.9},{label:"90\u2013110% (near bar-perfect)",test:d=>d>=.9&&d<1.1},{label:"> 110% (fill beat every bar close)",test:d=>d>=1.1}],l=t.length;a.innerHTML=l?'<div class="edge-section-head" style="margin-top:6px;"><span class="title">Exit Efficiency Distribution</span></div>'+c.map(d=>{const h=t.filter(g=>d.test(g.computed.capture)),o=l?Math.round(h.length/l*1e3)/10:0;return`<div class="edge-row" style="grid-template-columns: 240px minmax(60px,1fr) 50px 40px;">
          <div class="c-label" style="text-transform:none;">${d.label}</div>
          <div class="c-bar bar-track"><div class="bar-fill" data-w="${o}" style="width:0%; background:var(--blue);"></div></div>
          <div class="c-num">${o}%</div>
          <div class="c-num" style="color:var(--text-faint);">${h.length}x</div>
        </div>`}).join(""):"",P(a)}function ze(){const e=document.getElementById("regret-trade-select"),a=A.slice().sort((t,s)=>(s.row.trade_date||"").localeCompare(t.row.trade_date||""));if(!a.length){e.innerHTML='<option value="">No trades available</option>',document.getElementById("regret-trade-chart").innerHTML="",document.getElementById("regret-trade-note").textContent="";return}e.innerHTML=a.map(t=>`<option value="${escapeHtml(t.row.id)}">${escapeHtml(t.row.symbol)} \u2014 ${escapeHtml(t.row.trade_date)} (${t.row.win?"WIN":"LOSS"})</option>`).join(""),e.onchange=()=>{const t=A.find(s=>s.row.id===e.value);t&&re(t)},e.value=a[0].row.id,re(a[0])}function re(e){const a=document.getElementById("regret-trade-chart");a.innerHTML="";const{row:t,computed:s}=e,n=U(a,240),i=n.addLineSeries({color:"#5b93f0",lineWidth:2}),r=t.shares||1,c=u=>Math.floor(new Date(String(u).replace(" ","T")+"Z").getTime()/1e3),l=s.path.map(u=>({time:c(u.t),value:Math.round(u.pnl*r*100)/100}));i.setData(l);const d=[],h=s.path.find(u=>u.i===s.bestIdx);h&&d.push({time:c(h.t),position:"aboveBar",color:"#e8a94c",shape:"circle",text:"Best bar"});const o=s.path.find(u=>u.i>=s.exitIdx)||s.path[s.path.length-1];o&&d.push({time:c(o.t),position:"belowBar",color:t.win?"#2fd08a":"#f2555a",shape:"arrowDown",text:"Actual exit"}),d.sort((u,p)=>u.time-p.time),i.setMarkers(d),n.timeScale().fitContent();const g=s.capture===null?"never favorable on a bar close":`${Math.round(s.capture*100)}% of the best bar-close captured`;document.getElementById("regret-trade-note").innerHTML=`Best possible (bar-close) P&amp;L: <b>${fmtMoney(s.bestPnl*r)}</b> \xB7 Actual: <b>${fmtMoney(s.actualPnl*r)}</b> \xB7 ${g}. <a href="trade.html?id=${encodeURIComponent(t.id)}" target="_blank">Open trade \u2192</a>`}function Ie(e){const a=e.filter(f=>typeof f.shares=="number"&&f.shares>0),t=document.getElementById("sizing-body"),s=document.getElementById("sizing-tell");if(a.length<8){t.innerHTML=`<div class="empty-state small">Need more trades with share counts to bucket by size (have ${a.length}).</div>`,s.innerHTML="",document.getElementById("sizing-chart").innerHTML="",y.sizingTellActive=null,j();return}const n=a.slice().sort((f,w)=>f.shares-w.shares),i=Math.ceil(n.length/4),r=["Smallest 25%","2nd quartile","3rd quartile","Largest 25%"];let c="";for(let f=0;f<4;f++){const w=n.slice(f*i,(f+1)*i);if(!w.length)continue;const $=E(w),m=w.reduce((k,v)=>k+(v.pnl_after_comm||0),0),C=Math.min(...w.map(k=>k.shares)),L=Math.max(...w.map(k=>k.shares));c+=`<div class="edge-row size-row">
        <div class="c-label">${r[f]}</div>
        <div class="c-bar bar-track"><div class="bar-fill" data-w="${$}" style="width:0%; background:${$>=50?"var(--green)":"var(--red)"};"></div></div>
        <div class="c-num">${$}%</div>
        <div class="c-num c-range" style="color:var(--text-faint);">${C}\u2013${L} sh</div>
        <div class="c-num c-pnl" style="color:${m>=0?"var(--green)":"var(--red)"};">${fmtMoney(m)}</div>
        <div class="c-num" style="color:var(--text-faint);">${w.length}x</div>
      </div>`}t.innerHTML=c,P(t);const l=a,d=E(l),h=[],o=new Set;for(let f=5;f<l.length;f++){const w=te(l.slice(f-5,f).map($=>$.shares));w>0&&l[f].shares>w*1.5&&(h.push(l[f]),l.slice(f+1,f+4).forEach($=>o.add($)))}const g=Array.from(o),u=h.length?E(h):null,p=g.length?E(g):null;y.sizingTellActive=g.length<3?null:p<=d-15,j(),s.innerHTML=`
      <div class="stat-grid" style="margin-bottom:0;">
        <div class="stat">
          <div class="label-row"><span class="label">Win Rate \u2014 Size-Up Trades</span></div>
          <div class="value ${u===null?"":u>=d?"up":"down"}">${u===null?"\u2014":u+"%"}</div>
          <div class="sub-value">${h.length} trades sized 1.5\xD7+ the trailing 5-trade avg, vs ${d}% baseline</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">Win Rate \u2014 Next 3 After a Size-Up</span></div>
          <div class="value ${p===null?"":p>=d?"up":"down"}">${p===null?"\u2014":p+"%"}</div>
          <div class="sub-value">${g.length} trades immediately following a size-up</div>
        </div>
      </div>
    `,Be(l)}function Be(e){const a=document.getElementById("sizing-chart");a.innerHTML="";const t=U(a,220,{timeScale:{borderColor:"#262a34",tickMarkFormatter:n=>"#"+n},localization:{timeFormatter:n=>"Trade #"+n}});t.addHistogramSeries({priceFormat:{type:"volume"}}).setData(e.map((n,i)=>({time:i+1,value:n.shares,color:n.win?"rgba(47,208,138,0.75)":"rgba(242,85,90,0.75)"}))),t.timeScale().fitContent()}function I(e){return Number.isFinite(e)?(e<0?"-$":"$")+Math.abs(e).toFixed(Math.abs(e)<1?3:2):"\u2014"}function D(e){return(e*100).toFixed(e<.1&&e>0?1:0)+"%"}function J(e){return e===1/0?"\u221E":Number.isFinite(e)?e.toFixed(2):"\u2014"}function X(e){return window.EdgeStats?window.EdgeStats:(e&&(e.innerHTML=`<div class="empty-state small">Couldn't load js/edge/edge-stats.js \u2014 refresh the page.</div>`),null)}function He(e){const a=document.getElementById("confidence-body");if(!a)return;const t=X(a);if(!t)return;const s=e.map(p=>p.pnl_after_comm).filter(p=>typeof p=="number"&&isFinite(p)),n=e.filter(p=>p.win).length,i=t.tTest(s),r=t.bootstrapTradeStats(s,{iterations:5e3,seed:20260921}),c=t.wilson(n,e.length);if(!i||!r||!c){y.pValue=null,a.innerHTML=`<div class="empty-state small">Needs at least 5 trades with P&amp;L that isn't all identical.</div>`;return}y.pValue=i.p;const l=r.expectancy,d=r.profitFactor,h=i.p<.001?"&lt; 0.001":i.p.toFixed(3),o=Math.min(i.ci[0],l.lo),g=Math.max(i.ci[1],l.hi);let u;o>0?u="Both ranges sit above zero: on this sample, an average loss per trade isn't a plausible explanation. That's evidence the edge is real <i>so far</i>, not a promise it persists \u2014 check Edge Decay above.":g<0?u="Both ranges sit below zero: on this sample, the average trade is losing money, and luck alone is an unlikely explanation.":u=`The plausible average runs from <b>${fmtMoney(o)}</b> to <b>${fmtMoney(g)}</b> per trade, so this record can't yet separate your edge from zero. As a rule of thumb, about 4\xD7 as many trades would halve that width.`,i.n<30&&(u+=` With only ${i.n} trades, every range here rests on very little data.`),d.infiniteShare>.01&&Number.isFinite(d.point)&&(u+=` About ${D(d.infiniteShare)} of resamples drew no losing trade at all, so the top of the profit-factor range is unbounded.`),a.innerHTML=`
      <div class="stat-grid" style="margin-bottom:14px;">
        <div class="stat">
          <div class="label-row"><span class="label">Expectancy / Trade</span></div>
          <div class="value ${l.point>=0?"up":"down"}">${fmtMoney(l.point)}</div>
          <div class="sub-value">bootstrap 95%: ${fmtMoney(l.lo)} to ${fmtMoney(l.hi)}</div>
          <div class="sub-value">t-test 95%: ${fmtMoney(i.ci[0])} to ${fmtMoney(i.ci[1])}</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">Profit Factor</span></div>
          <div class="value ${d.point>=1?"up":"down"}">${J(d.point)}</div>
          <div class="sub-value">bootstrap 95%: ${J(d.lo)} to ${J(d.hi)}</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">Win Rate</span></div>
          <div class="value">${(c.p*100).toFixed(1)}%</div>
          <div class="sub-value">Wilson 95%: ${(c.lo*100).toFixed(1)}% to ${(c.hi*100).toFixed(1)}%</div>
        </div>
        <div class="stat">
          <div class="label-row"><span class="label">P-value (avg. P&amp;L \u2260 0)</span></div>
          <div class="value ${i.p<.05?"up":""}">${h}</div>
          <div class="sub-value">t = ${i.t.toFixed(2)} \xB7 n = ${i.n} \xB7 df = ${i.df}</div>
        </div>
      </div>
      <p class="edge-explain-blurb" style="margin:0;">${u}</p>`}function Ae(e,a){if(!window.EdgeStats)return null;const t=a&&Array.isArray(a.bars)?a.bars:null;if(!t||!t.length||!e.trade_date||!e.entry_time||!e.exit_time||typeof e.entry_price!="number"||typeof e.exit_price!="number")return null;const s=toUnix(`${e.trade_date} ${e.entry_time}`),n=toUnix(`${e.trade_date} ${e.exit_time}`),i=window.EdgeStats.computeExcursion(t,s,n,e.entry_price,e.side,toUnix);if(!i)return null;const r=e.side==="short"?-1:1;return Object.assign(i,{pnl:(e.exit_price-e.entry_price)*r})}function le(e,a,t){return`<div style="overflow-x:auto;"><div style="min-width:560px;">
      <div class="decay-head" style="${`grid-template-columns:${a};`}">${e.map((n,i)=>`<span class="${i?"c-num":""}" style="${i?"text-align:right;":""}">${n}</span>`).join("")}</div>
      ${t}
    </div></div>`}function oe(e){return`<div class="c-num" style="color:${e>.005?"var(--green)":e<-.005?"var(--red)":"var(--text-faint)"};">${fmtMoney(e)}</div>`}function Re(){const e=document.getElementById("excursion-summary"),a=document.getElementById("excursion-stops"),t=document.getElementById("excursion-targets");if(!e)return;const s=X(e);if(!s)return;const n=W.map(({row:v,exc:x})=>({mae:x.mae,mfe:x.mfe,pnl:x.pnl,win:!!v.win,shares:typeof v.shares=="number"&&v.shares>0?v.shares:0}));if(!n.length){e.innerHTML='<div class="empty-state small">None of the checked trades had bars with both highs and lows around the trade.</div>',a.innerHTML="",t.innerHTML="";return}const i=n.filter(v=>v.win),r=n.filter(v=>!v.win),c=(v,x)=>v.map(b=>b[x]).sort((b,Z)=>b-Z),l=(v,x)=>v.length?s.percentile(c(v,x),.5):NaN,d=(v,x,b)=>v.length?s.percentile(c(v,x),b):NaN,h=v=>v.length?s.mean(v.map(x=>x.pnl)):NaN,o=n.filter(v=>v.shares>0),g=o.length?s.mean(o.map(v=>v.mae*v.shares)):NaN,u=o.length?s.mean(o.map(v=>v.mfe*v.shares)):NaN,p=(v,x,b,Z)=>`<div class="stat"><div class="label-row"><span class="label">${v}</span></div><div class="value ${Z||""}">${x}</div><div class="sub-value">${b}</div></div>`;e.innerHTML=`
      <div class="stat-grid" style="margin-bottom:16px;">
        ${p("Winners' MAE (median)",I(l(i,"mae")),`90th pct ${I(d(i,"mae",.9))} \xB7 n = ${i.length}`)}
        ${p("Winners' MFE (median)",I(l(i,"mfe")),`avg. realized ${I(h(i))} / share`)}
        ${p("Losers' MAE (median)",I(l(r,"mae")),`avg. realized ${I(h(r))} / share \xB7 n = ${r.length}`)}
        ${p("Losers' MFE (median)",I(l(r,"mfe")),"how far losers went your way first")}
        ${p("Avg. Position MAE",o.length?"$"+g.toFixed(2):"\u2014","per trade, all checked trades")}
        ${p("Avg. Position MFE",o.length?"$"+u.toFixed(2):"\u2014","per trade, all checked trades")}
      </div>
      ${i.length<15?`<p class="edge-explain-blurb" style="margin:0 0 6px;">Only ${i.length} winning trade${i.length===1?"":"s"} in the checked sample \u2014 winner percentiles are rough at this size.</p>`:""}
      <p class="edge-explain-blurb" style="margin:0 0 4px;">All figures are price per share unless marked $; the two "Avg. Position" cards multiply by share count.</p>`;const f=n.filter(v=>v.shares>0);if(!f.length){a.innerHTML="",t.innerHTML="";return}const w=[[.5,"50th"],[.75,"75th"],[.9,"90th"],[.95,"95th"]],$=[],m={};if(i.length>=2&&w.forEach(([v,x])=>{const b=Math.ceil(d(i,"mae",v)*100-1e-9)/100;b>0&&!(b in m)&&($.push(b),m[b]=`Beyond winners' ${x} pct MAE`)}),$.length){const v=s.stopSweep(f,$),x="minmax(170px,1.5fr) 84px 118px 92px 96px";a.innerHTML=`
        <div class="edge-section-head" style="margin-top:20px;"><span class="title">Stop Sweep</span></div>
        <p class="edge-explain-blurb" style="margin:0 0 8px;">What a fixed per-share stop would have done to these ${f.length} trades \u2014 fills assumed at the stop, before commission, size unchanged.</p>
        ${le(["Stop placed","Stop","Winners stopped","Losers cut","\u0394 total P&amp;L"],x,v.map(b=>`
          <div class="edge-row" style="grid-template-columns:${x};">
            <div class="c-label" style="text-transform:none;">${m[b.level]}</div>
            <div class="c-num">${I(b.level)}</div>
            <div class="c-num">${D(b.winnerShare)} <span style="color:var(--text-faint);">(${b.winnersStopped})</span></div>
            <div class="c-num">${b.losersImproved}</div>
            ${oe(b.delta)}
          </div>`).join(""))}`}else a.innerHTML="";const C=[[.25,75],[.5,50],[.75,25],[.9,10]],L=[],k={};if(C.forEach(([v,x])=>{const b=Math.floor(d(f,"mfe",v)*100+1e-9)/100;b>0&&!(b in k)&&(L.push(b),k[b]=`Reached by ~${x}% of trades`)}),L.length){const v=s.targetSweep(f,L),x="minmax(170px,1.5fr) 84px 118px 96px";t.innerHTML=`
        <div class="edge-section-head" style="margin-top:20px;"><span class="title">Target Sweep</span></div>
        <p class="edge-explain-blurb" style="margin:0 0 8px;">What taking profit at a fixed per-share target would have done \u2014 fills assumed at the target, which also caps bigger winners.</p>
        ${le(["Target placed","Target","Trades reaching it","\u0394 total P&amp;L"],x,v.map(b=>`
          <div class="edge-row" style="grid-template-columns:${x};">
            <div class="c-label" style="text-transform:none;">${k[b.level]}</div>
            <div class="c-num">${I(b.level)}</div>
            <div class="c-num">${D(b.reachedShare)}</div>
            ${oe(b.delta)}
          </div>`).join(""))}`}else t.innerHTML=""}function de(e){const a=document.getElementById("shuffle-summary"),t=document.getElementById("shuffle-streaks"),s=document.getElementById("shuffle-fan"),n=document.getElementById("shuffle-status");if(!a)return;const i=X(a);if(!i)return;const r=[],c=[];e.forEach(m=>{typeof m.pnl_after_comm=="number"&&isFinite(m.pnl_after_comm)&&(r.push(m.pnl_after_comm),c.push(m.win?0:1))});const l=i.shuffleSimulation(r,c,{runs:5e3,seed:G});if(!l){y.streak95=null,a.innerHTML='<div class="empty-state small">Needs at least 5 trades to shuffle.</div>',t.innerHTML="",s.innerHTML="",n&&(n.textContent="");return}y.streak95=Math.ceil(l.streak.p95),n&&(n.textContent=`${l.runs.toLocaleString()} shuffles of ${l.n} trades`);const d=(m,C,L,k)=>`<div class="stat"><div class="label-row"><span class="label">${m}</span></div><div class="value ${k||""}">${C}</div><div class="sub-value">${L}</div></div>`,h=m=>fmtMoney(-m);a.innerHTML=`
      <div class="stat-grid" style="margin-bottom:16px;">
        ${d("Losing Streak \u2014 Typical",`${Math.round(l.streak.median)} in a row`,`95th pct: ${Math.ceil(l.streak.p95)} \xB7 99th: ${Math.ceil(l.streak.p99)}`)}
        ${d("Losing Streak \u2014 Yours",`${l.actual.streak} in a row`,`${D(l.actualStreakShare)} of shuffles were this long or longer`)}
        ${d("Max Drawdown \u2014 Typical",h(l.maxDD.median),`95th pct: ${h(l.maxDD.p95)} \xB7 99th: ${h(l.maxDD.p99)}`,"down")}
        ${d("Max Drawdown \u2014 Yours",h(l.actual.maxDD),`${D(l.actualDDShare)} of shuffles were at least this deep`,"down")}
      </div>`;const o=Math.max(1,Math.round(l.streak.median)-3),g=Math.min(Math.ceil(l.streak.p99)+2,o+24);let u=0;for(let m=0;m<o;m++)u+=l.streakCounts[m]||0;let p="";for(let m=o;m<=g;m++){const C=(l.runs-u)/l.runs;u+=l.streakCounts[m]||0;const L=Math.round(C*1e3)/10,k=m===l.actual.streak;p+=`<div class="edge-row" style="grid-template-columns: 190px minmax(60px,1fr) 56px;">
        <div class="c-label" style="text-transform:none;${k?"color:var(--primary); font-weight:700;":""}">${m}+ in a row${k?" \u2190 yours":""}</div>
        <div class="c-bar bar-track"><div class="bar-fill" data-w="${L}" style="width:0%; background:${k?"var(--primary)":"var(--red)"};"></div></div>
        <div class="c-num">${D(C)}</div>
      </div>`}t.innerHTML=`<div class="edge-section-head" style="margin-top:6px;"><span class="title">Chance the Longest Losing Streak Reaches\u2026</span></div>
      <p class="edge-explain-blurb" style="margin:4px 0 8px;">Share of shuffled orderings of your ${l.n} trades containing a losing streak at least this long.</p>${p}`,P(t),s.innerHTML="";const f=U(s,260,{timeScale:{borderColor:"#262a34",tickMarkFormatter:m=>"#"+m},localization:{timeFormatter:m=>"Trade #"+m}}),w=(m,C,L,k)=>{f.addLineSeries({color:C,lineWidth:L,lineStyle:k||0,priceLineVisible:!1,lastValueVisible:!1}).setData(m.map((x,b)=>({time:b+1,value:Math.round(x*100)/100})))};w(l.bands.p5,"rgba(242,85,90,0.85)",1),w(l.bands.p25,"rgba(139,143,163,0.7)",1,2),w(l.bands.p50,"#8b7cf6",2),w(l.bands.p75,"rgba(139,143,163,0.7)",1,2),w(l.bands.p95,"rgba(47,208,138,0.85)",1);let $=0;w(r.map(m=>$+=m),"#e8a94c",2),f.timeScale().fitContent()}})();
