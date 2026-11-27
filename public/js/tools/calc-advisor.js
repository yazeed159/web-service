// calc-advisor.js -- the calculator's Advisor card + the pick-a-card controls.
// Needs calc-advisor-math.js (the rules) and calculator.js (the maths, via window.CalcCore).
//
// Flow: you pick a mode, an entry, a stop style and a target style. This file turns those picks
// into calculator inputs, then judges the result and shows one verdict. Nothing here does position
// maths of its own except re-pricing the advised share count.
(function () {
  "use strict";
  var A = window.CalcAdvisor, Core = window.CalcCore;
  var root = document.getElementById("calc-advisor");
  if (!A || !Core || !root) return;

  var LS_KEY = "calc_adv";
  var S = { mode: "protect", stopKey: "normal", targetR: 2, atr: "", manualRisk: false };
  try { Object.assign(S, JSON.parse(localStorage.getItem(LS_KEY)) || {}); } catch (e) { /* first visit */ }
  if (!A.MODES[S.mode]) S.mode = "protect";
  S.manualRisk = false; // "manual" only lasts for the visit; the advice is the default every time

  function save() {
    var keep = { mode: S.mode, stopKey: S.stopKey, targetR: S.targetR, atr: S.atr };
    try { localStorage.setItem(LS_KEY, JSON.stringify(keep)); } catch (e) { /* private mode */ }
    if (window.KV) window.KV.set(LS_KEY, keep);
  }
  if (window.KV) {
    window.KV.sync(LS_KEY, function (v) {
      if (v && typeof v === "object" && A.MODES[v.mode]) {
        S.mode = v.mode; S.stopKey = v.stopKey || S.stopKey;
        S.targetR = v.targetR === undefined ? S.targetR : v.targetR; S.atr = v.atr || "";
        paintControls(); Core.recalc();
      }
    });
  }

  // user_kv may still be loading when this file runs; once it is, re-run so your own daily limit counts.
  if (window.KV && window.KV.ready && window.KV.ready.then) window.KV.ready.then(function () { Core.recalc(); });

  var $ = function (id) { return document.getElementById(id); };
  var modeBtns = [].slice.call(document.querySelectorAll("#adv-modes .adv-card"));
  var stopBtns = [].slice.call(document.querySelectorAll("#adv-stops .adv-card"));
  var targetBtns = [].slice.call(document.querySelectorAll("#adv-targets .adv-card"));
  var atrEl = $("adv-atr");
  var busy = false;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function usd(v) { return fmtUsd(v); }
  function parseAtr() { var n = parseFloat(String(S.atr).replace(/[^0-9.]/g, "")); return isFinite(n) && n > 0 ? n : 0; }

  function startingBalance() {
    var t = Core.trades, last = t && t.length ? t[t.length - 1] : null;
    return Core.getBalance() - (last && isFinite(last.equity_after) ? Number(last.equity_after) : 0);
  }
  // The daily loss limit you set on the dashboard (user_kv "daily_loss_limit"), if any.
  function standingDailyLimit() {
    var v = window.KV && window.KV.get && window.KV.get("daily_loss_limit");
    var a = v && Number(v.amount);
    return a > 0 ? a : 0;
  }
  function currentAdvice() {
    return A.adviseRisk({
      mode: S.mode, trades: Core.trades, startingBalance: startingBalance(),
      currentBalance: Core.getBalance(), today: window.MarketDate ? window.MarketDate.today() : "",
      dailyLimit: standingDailyLimit()
    });
  }

  // ---- card controls ----
  function paintControls() {
    modeBtns.forEach(function (b) { b.classList.toggle("active", b.dataset.mode === S.mode); b.setAttribute("aria-pressed", b.dataset.mode === S.mode); });
    stopBtns.forEach(function (b) { b.classList.toggle("active", b.dataset.stop === S.stopKey); b.setAttribute("aria-pressed", b.dataset.stop === S.stopKey); });
    targetBtns.forEach(function (b) {
      var on = b.dataset.target === "own" ? S.targetR === "own" : Number(b.dataset.target) === S.targetR;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", on);
    });
    if (atrEl && document.activeElement !== atrEl) atrEl.value = S.atr;
    // stop cards show the real % (or price) behind each name
    var entry = Core.getEntry(), opts = A.stopOptions(entry, parseAtr());
    stopBtns.forEach(function (b) {
      var o = opts.filter(function (x) { return x.key === b.dataset.stop; })[0], d = b.querySelector(".d");
      if (!o || !d) return;
      d.textContent = isFinite(entry) && entry > 0 ? o.pct + "% · " + usd(entry * (1 - o.pct / 100)) : o.note;
    });
  }

  modeBtns.forEach(function (b) { b.addEventListener("click", function () { S.mode = b.dataset.mode; S.manualRisk = false; save(); Core.recalc(); }); });
  stopBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      S.stopKey = b.dataset.stop; save();
      if (S.stopKey === "exact") Core.useExactStop();
      Core.recalc();
    });
  });
  targetBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      S.targetR = b.dataset.target === "own" ? "own" : Number(b.dataset.target); save();
      if (S.targetR === "own") Core.focusTarget();
      Core.recalc();
    });
  });
  if (atrEl) {
    atrEl.addEventListener("input", function () { S.atr = atrEl.value; save(); Core.recalc(); });
  }
  // Typing your own target price switches the target cards to "Your own".
  var targetInput = $("calc-target");
  if (targetInput) targetInput.addEventListener("input", function () { if (!busy && S.targetR !== "own") { S.targetR = "own"; save(); paintControls(); } });
  // Tapping a chip in the manual section = "I'm choosing my own risk". Capture phase so this flag
  // is set before calculator.js runs its own chip handler.
  var riskChipsEl = $("calc-risk-chips");
  if (riskChipsEl) riskChipsEl.addEventListener("click", function () { S.manualRisk = true; }, true);
  root.addEventListener("click", function (e) {
    if (e.target.closest("[data-adv-action='use-advised']")) { S.manualRisk = false; Core.recalc(); }
  });

  // ---- react to every calculation ----
  function onResult() {
    if (busy) return;
    busy = true;
    try {
      var adv = currentAdvice();
      if (!S.manualRisk && Math.abs(Core.getRisk() - adv.riskPct) > 1e-9) Core.setRisk(adv.riskPct);

      if (S.stopKey === "exact" && Core.getStopMode() !== "price") Core.useExactStop();
      if (S.stopKey !== "exact") {
        var opts = A.stopOptions(Core.getEntry(), parseAtr());
        var pick = opts.filter(function (o) { return o.key === S.stopKey; })[0] || opts[1];
        if (Core.getStopMode() !== "pct" || Math.abs(Core.getStopPct() - pick.pct) > 1e-9) Core.setStopPctValue(pick.pct);
      }

      var last = Core.getLast();
      if (typeof S.targetR === "number" && last && last.perShareRisk > 0) {
        // "2R" means 2R AFTER fees: add the round-trip commission back on top of R x the net risk,
        // so the 2R card never produces a trade that then fails its own 2R check.
        var perShare = last.shares > 0 ? (S.targetR * last.netRisk + last.commission) / last.shares : last.perShareRisk * S.targetR;
        var px = last.entry + (last.direction === "short" ? -1 : 1) * perShare;
        var cur = Core.getTarget();
        if (!isFinite(cur) || Math.abs(cur - px) > 0.004) Core.setTarget(Math.round(px * 100) / 100);
      }
    } finally { busy = false; }
    paintControls();
    render(currentAdvice(), Core.getLast());
  }

  // ---- phone: sticky answer bar ----
  // On a phone the Advisor card sits below the whole form, so the answer is off-screen while you
  // type. This bar floats above the tab bar with the short answer and scrolls to the card when tapped.
  // It hides itself whenever the card is already on screen.
  var sticky = document.createElement("button");
  sticky.type = "button"; sticky.id = "adv-sticky"; sticky.hidden = true;
  sticky.setAttribute("aria-label", "Show the full advice");
  // Built once; afterwards only its text and classes change. Replacing the child nodes while a
  // finger or mouse is on the bar can swallow the tap.
  sticky.innerHTML = '<span class="adv-pill"></span><span class="txt"></span><span class="go" aria-hidden="true">\u2193</span>';
  var stickyPill = sticky.children[0], stickyTxt = sticky.children[1];
  document.body.appendChild(sticky);
  var cardVisible = false;
  var lastGo = 0;
  function goToCard(e) {
    if (e.type === "click" && Date.now() - lastGo < 400) return;   // pointerup already handled this tap
    if (e.type === "pointerup") lastGo = Date.now();
    root.scrollIntoView({ block: "start" });
  }
  sticky.addEventListener("pointerup", goToCard);
  sticky.addEventListener("click", goToCard);                       // keyboard: Enter / Space
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { cardVisible = es[0].isIntersecting; syncSticky(); }).observe(root);
  }
  var stickyData = null;
  function syncSticky() { sticky.hidden = !stickyData || cardVisible; }
  function setSticky(verdict, label, text) {
    stickyData = verdict ? { verdict: verdict } : null;
    if (verdict) {
      sticky.dataset.state = verdict;
      stickyPill.className = "adv-pill " + verdict;
      stickyPill.textContent = label;
      stickyTxt.innerHTML = text;
    }
    syncSticky();
  }

  // ---- the card ----
  function statTile(label, value, sub, cls) {
    return '<div class="adv-tile' + (cls ? " " + cls : "") + '"><div class="l">' + esc(label) + '</div><div class="v">' + value + '</div>' + (sub ? '<div class="s">' + sub + "</div>" : "") + "</div>";
  }

  function accountStrip(adv) {
    var dd = adv.drawdownPct;
    return '<div class="adv-strip">' +
      statTile("Advised risk", (S.manualRisk ? Core.getRisk() : adv.riskPct) + "%", S.manualRisk ? "manual" : "of your account per trade") +
      statTile("Daily loss budget", usd(adv.dailyLossLeft), "left of " + usd(adv.dailyLossLimit) + (adv.dailyLimitSource === "yours" ? " (your limit)" : " (" + A.DAILY_LOSS_R + "R)"), adv.stopForToday ? "bad" : (adv.dailyLossUsed > 0 ? "warn" : "")) +
      statTile("Below peak", dd.toFixed(1) + "%", dd >= 10 ? "review time" : (dd >= 5 ? "risk halved" : "healthy"), dd >= 10 ? "bad" : (dd >= 5 ? "warn" : "")) +
      "</div>";
  }

  function reasonsList(adv) {
    var warn = adv.level !== "ok";
    return '<ul class="adv-reasons' + (warn ? " warn" : "") + '">' + adv.reasons.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>";
  }

  function manualNotice() {
    if (!S.manualRisk) return "";
    var r = Core.getRisk(), over = r > A.HARD_CAP_PCT;
    return '<div class="adv-note' + (over ? " bad" : "") + '">You\'re on manual risk (' + r + '%).' + (over ? " That's above the " + A.HARD_CAP_PCT + "% cap I'd ever suggest, and a short losing streak at that size hurts a small account." : "") +
      ' <button type="button" class="adv-link" data-adv-action="use-advised">Go back to the advised risk</button></div>';
  }

  function render(adv, last) {
    var html = "";
    if (!last) {
      html = '<div class="adv-head"><span class="adv-pill idle">Advisor</span><span class="adv-title">Pick how careful you want to be, then type your entry price.</span></div>' +
        '<p class="adv-lead">I\'ll tell you how many shares to buy, where the stop and target go, and whether the trade is worth taking, using your own journal to keep risk small when things are going badly.</p>' +
        accountStrip(adv) + manualNotice() + reasonsList(adv);
      root.innerHTML = html; root.dataset.state = "idle"; setSticky(null); return;
    }

    var mode = S.manualRisk ? "protect" : S.mode;
    var judge;
    var wr = A.usableWinRate(Core.trades);
    var rewardPer = isFinite(last.target) ? Math.abs(last.target - last.entry) : NaN;
    var ev = NaN;
    if (isFinite(last.rr) && isFinite(last.netReward) && last.netRisk > 0) ev = (wr.pct / 100) * last.netReward - (1 - wr.pct / 100) * last.netRisk;

    if (last.shares < 1) {
      judge = { verdict: "skip", sharesAdvised: 0, checks: [{ ok: false, text: "Not even 1 share fits your risk budget at this stop. Pick a cheaper stock or a stop that's still valid but closer." }] };
    } else {
      judge = A.judgeTrade({
        entry: last.entry, stop: last.stop, shares: last.shares, account: last.account, riskBudget: last.riskBudget,
        commission: last.commission, rr: last.rr, ev: ev, winRatePct: wr.pct, winRateSource: wr.source
      }, adv, S.manualRisk ? mode : S.mode);
    }

    var sh = judge.sharesAdvised, per = last.perShareRisk;
    var comm = function (n, px) { return typeof ibkrTieredCommission === "function" ? ibkrTieredCommission(n, px) : 0; };
    var risk = sh > 0 ? per * sh + comm(sh, last.entry) + comm(sh, last.stop) : 0;
    var reward = (sh > 0 && isFinite(rewardPer)) ? rewardPer * sh - comm(sh, last.entry) - comm(sh, last.target) : NaN;
    var cost = sh * last.entry;
    var label = { take: "Good to go", smaller: "Proceed carefully", skip: "Skip this one" }[judge.verdict];

    html = '<div class="adv-head"><span class="adv-pill ' + judge.verdict + '">' + label + '</span>' +
      '<span class="adv-title">' + (sh > 0 ? "Buy <b>" + sh.toLocaleString() + " shares</b> of this trade" : "No trade here") + "</span></div>";

    if (sh > 0) {
      html += '<div class="adv-plan">' +
        '<div><span class="l">Entry</span><b>' + usd(last.entry) + "</b></div>" +
        '<div><span class="l">Stop</span><b class="down">' + usd(last.stop) + "</b></div>" +
        '<div><span class="l">Target</span><b class="up">' + (isFinite(last.target) ? usd(last.target) : "pick one") + "</b></div></div>";
      html += '<div class="adv-strip">' +
        statTile("If stopped out", "−" + usd(risk), (risk / last.account * 100).toFixed(2) + "% of your account", "bad") +
        statTile("If target hit", isFinite(reward) ? "+" + usd(reward) : "—", isFinite(reward) && risk > 0 ? (reward / risk).toFixed(1) + "R" : "choose a target", "good") +
        statTile("Money in the trade", usd(cost), (cost / last.account * 100).toFixed(0) + "% of account") + "</div>";
      if (sh < last.shares) html += '<div class="adv-note">The calculator\'s raw maximum is ' + last.shares.toLocaleString() + " shares. I trimmed it to " + sh.toLocaleString() + " to keep the position within your mode's limit.</div>";
    }

    html += '<ul class="adv-checks">' + judge.checks.map(function (c) {
      return '<li class="' + (c.ok ? "ok" : "no") + '"><span class="i" aria-hidden="true">' + (c.ok ? "✓" : "!") + "</span>" + esc(c.text) + "</li>";
    }).join("") + "</ul>";

    html += '<div class="adv-sub">Where your account stands</div>' + accountStrip(adv) + manualNotice() + reasonsList(adv);
    root.innerHTML = html;
    root.dataset.state = judge.verdict;
    setSticky(judge.verdict, label, sh > 0 ? "Buy <b>" + sh.toLocaleString() + "</b> sh · risk " + usd(risk) : "No trade here");
  }

  document.addEventListener("calc:result", onResult);
  document.addEventListener("calc:trades", onResult);
  paintControls();
  onResult();
})();
