// risk-strip.js -- the slim "Next trade" line on the dashboard: how much to risk on the next trade,
// how much of today's loss budget is left, and how far you are below your account peak.
//
// All the rules live in tools/calc-advisor-math.js (the same file the calculator's Advisor card uses),
// so the number here is always the number the calculator will suggest. Read-only: it never writes.
(function () {
  "use strict";
  const mount = document.getElementById("risk-strip");
  const A = window.CalcAdvisor;
  if (!mount || !A || typeof window.fetchTradesIndex !== "function") return;

  const usd = (v) => (window.fmtUsd ? window.fmtUsd(v) : "$" + Math.round(v).toLocaleString("en-US"));
  const KV = window.KV;
  const kvGet = (k) => { try { return KV && KV.get ? KV.get(k) : null; } catch (e) { return null; } };
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  function settings() {
    let adv = kvGet("calc_adv");
    if (!adv || typeof adv !== "object") { try { adv = JSON.parse(lsGet("calc_adv")); } catch (e) { adv = null; } }
    const mode = adv && A.MODES[adv.mode] ? adv.mode : "protect";
    let start = Number(kvGet("calc_starting_balance"));
    if (!(start > 0)) start = Number(lsGet("calc_starting_balance"));
    if (!(start > 0)) start = 25000;                       // same default the calculator uses
    const lim = kvGet("daily_loss_limit");
    return { mode, start, dailyLimit: lim && Number(lim.amount) > 0 ? Number(lim.amount) : 0 };
  }

  function render(trades) {
    const s = settings();
    const last = trades.length ? trades[trades.length - 1] : null;
    const balance = s.start + (last && isFinite(last.equity_after) ? Number(last.equity_after) : 0);
    const adv = A.adviseRisk({
      mode: s.mode, trades, startingBalance: s.start, currentBalance: balance,
      today: window.MarketDate ? window.MarketDate.today() : "", dailyLimit: s.dailyLimit,
    });
    const lvl = adv.stopForToday ? "stop" : adv.level;
    const why = lvl !== "ok" ? `<div class="rs-why">${window.escapeHtml ? window.escapeHtml(adv.reasons[0]) : adv.reasons[0]}</div>` : "";
    const lead = adv.stopForToday
      ? `<b>Daily limit reached.</b> Step away for today.`
      : `<span class="rs-k">Next trade</span> risk <b>${adv.riskPct}%</b> <span class="rs-sub">(${usd(adv.riskDollars)})</span>`;
    mount.hidden = false;
    mount.dataset.level = lvl;
    mount.innerHTML = `
      <div class="rs-row">
        <span class="rs-dot" aria-hidden="true"></span>
        <div class="rs-lead">${lead}</div>
        <div class="rs-meta">
          <span>Loss budget left <b>${usd(adv.dailyLossLeft)}</b></span>
          <span>Below peak <b>${adv.drawdownPct.toFixed(1)}%</b></span>
        </div>
        <a class="rs-link" href="calculator.html">Size a trade →</a>
      </div>${why}`;
  }

  function load() {
    window.fetchTradesIndex().then((t) => render(Array.isArray(t) ? t : [])).catch(() => { mount.hidden = true; });
  }
  if (KV && KV.ready && KV.ready.then) KV.ready.then(load, load); else load();
})();
