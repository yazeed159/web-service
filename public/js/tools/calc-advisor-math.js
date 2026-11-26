// calc-advisor-math.js -- pure maths for the calculator's Advisor card. No DOM, no network.
// Runs in the browser (window.CalcAdvisor) and under Node (tests/unit/calc-advisor.test.js).
//
// The advisor never invents a number from thin air: it starts from the "mode" the person picked
// (Protect / Steady / Push), then SHRINKS the risk when the journal says things are going badly
// (drawdown from peak, losing streak, negative recent results, today's losses). It never raises
// risk above the mode they chose, and never above HARD_CAP_PCT.
(function (root) {
  "use strict";

  var HARD_CAP_PCT = 1;        // the advisor never suggests risking more than this per trade
  var MIN_RISK_PCT = 0.1;      // floor, so "reduced" never rounds down to nothing
  var DAILY_LOSS_R = 2;        // stop trading for the day after losing this many R
  var FEE_MAX_SHARE = 0.10;    // fees above 10% of the risk budget = be picky
  var FEE_SKIP_SHARE = 0.25;   // fees above 25% of the risk budget = skip
  var MIN_RR = 2;              // preferred minimum reward:risk

  // mode -> base risk %, and the biggest slice of the account allowed in ONE position
  var MODES = {
    protect: { label: "Protect", riskPct: 0.5,  maxPositionPct: 25 },
    steady:  { label: "Steady",  riskPct: 0.75, maxPositionPct: 33 },
    push:    { label: "Push",    riskPct: 1,    maxPositionPct: 50 }
  };

  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function round2(v) { return Math.round(v * 100) / 100; }

  // Equity curve from the journal. equity_after is cumulative P&L, so account = start + equity_after.
  function equityState(trades, startingBalance) {
    var peak = startingBalance, cur = startingBalance;
    (trades || []).forEach(function (t) {
      if (t && isFinite(t.equity_after)) {
        cur = startingBalance + Number(t.equity_after);
        if (cur > peak) peak = cur;
      }
    });
    var dd = peak > 0 ? Math.max(0, (peak - cur) / peak) : 0;
    return { current: cur, peak: peak, drawdownPct: dd * 100 };
  }

  function losingStreak(trades) {
    var n = 0;
    for (var i = (trades || []).length - 1; i >= 0; i--) {
      var t = trades[i];
      var p = typeof t.pnl_after_comm === "number" ? t.pnl_after_comm : (t.win === false ? -1 : 1);
      if (p < 0) n++; else break;
    }
    return n;
  }

  // Net P&L of the last `n` trades (null when there are too few to say anything).
  function recentNet(trades, n, minTrades) {
    var list = (trades || []).slice(-n);
    if (list.length < minTrades) return null;
    return list.reduce(function (s, t) { return s + num(t.pnl_after_comm); }, 0);
  }

  // Worst running loss today (peak-to-floor of the day's cumulative P&L from its first trade): the
  // same measure the dashboard's daily-loss meter uses (daily/loss-limit.js), so both always agree.
  function worstLossToday(trades, today) {
    var list = (trades || []).filter(function (t) { return t && t.trade_date === today; })
      .sort(function (a, b) { return String(a.entry_time || "").localeCompare(String(b.entry_time || "")); });
    var cum = 0, low = 0;
    list.forEach(function (t) { cum += num(t.pnl_after_comm); if (cum < low) low = cum; });
    return -low || 0;
  }

  // Win rate the advisor should use for expected value: the real one once there is enough data,
  // otherwise a deliberately cautious 40% instead of a flattering 50%.
  function usableWinRate(trades) {
    var list = trades || [];
    if (list.length < 20) return { pct: 40, source: "assumed" };
    var wins = list.filter(function (t) { return t.win; }).length;
    return { pct: Math.round((wins / list.length) * 100), source: "journal" };
  }

  // -> { riskPct, baseRiskPct, level: "ok"|"reduced"|"pause", reasons: [text], dailyLossUsed, dailyLossLeft, stopForToday }
  function adviseRisk(opts) {
    var mode = MODES[opts.mode] || MODES.protect;
    var trades = opts.trades || [];
    var base = Math.min(mode.riskPct, HARD_CAP_PCT);
    var mult = 1, reasons = [], level = "ok";

    var eq = equityState(trades, opts.startingBalance);
    if (eq.drawdownPct >= 10) {
      mult = Math.min(mult, 0.25); level = "pause";
      reasons.push("You're " + eq.drawdownPct.toFixed(1) + "% below your account peak. Smallest size only, and review your last trades before the next one.");
    } else if (eq.drawdownPct >= 5) {
      mult = Math.min(mult, 0.5); level = "reduced";
      reasons.push("You're " + eq.drawdownPct.toFixed(1) + "% below your account peak, so risk is halved until you recover.");
    }

    var streak = losingStreak(trades);
    if (streak >= 3) {
      mult = Math.min(mult, 0.5); if (level === "ok") level = "reduced";
      reasons.push(streak + " losses in a row. Risk is halved until you get one back.");
    }

    var net20 = recentNet(trades, 20, 10);
    if (net20 !== null && net20 < 0) {
      mult = Math.min(mult, 0.5); if (level === "ok") level = "reduced";
      reasons.push("Your last " + Math.min(20, trades.length) + " trades are net negative, so risk is halved until that turns around.");
    }

    var riskPct = Math.max(MIN_RISK_PCT, round2(base * mult));
    var account = opts.currentBalance;
    var riskDollars = account * riskPct / 100;

    // Daily loss budget: your own dashboard limit (opts.dailyLimit, dollars) when you've set one,
    // otherwise 2R at today's advised risk.
    var customLimit = num(opts.dailyLimit) > 0;
    var dailyLimit = customLimit ? num(opts.dailyLimit) : DAILY_LOSS_R * riskDollars;
    var used = worstLossToday(trades, opts.today);
    var stopForToday = dailyLimit > 0 && used >= dailyLimit;
    if (stopForToday) {
      level = "pause";
      reasons.unshift("You've hit " + (customLimit ? "your daily loss limit" : "the " + DAILY_LOSS_R + "R daily loss limit") + ". The advice is to close the screen: there's no setup worth taking tonight.");
    }
    if (!reasons.length) reasons.push("No warning signs in your journal, so you're on the base risk for this mode.");

    return {
      riskPct: riskPct, baseRiskPct: base, level: level, reasons: reasons,
      drawdownPct: eq.drawdownPct, streak: streak,
      riskDollars: riskDollars, dailyLimitSource: customLimit ? "yours" : "2R",
      dailyLossLimit: dailyLimit, dailyLossUsed: used, dailyLossLeft: Math.max(0, dailyLimit - used),
      stopForToday: stopForToday
    };
  }

  // Judges one concrete trade. `c` comes from the calculator's own maths:
  //   { entry, stop, shares, account, netRisk, riskBudget, commission, rr (net, or NaN), positionCost, cashLimited }
  // -> { verdict: "take"|"smaller"|"skip", sharesAdvised, checks:[{ok, text}] }
  function judgeTrade(c, adv, mode) {
    var m = MODES[mode] || MODES.protect;
    var checks = [], skip = false, smaller = false;
    var shares = c.shares;

    // 1) concentration: biggest slice of the account in one position
    var maxCost = c.account * m.maxPositionPct / 100;
    if (c.entry > 0 && shares * c.entry > maxCost + 1e-6) {
      var capped = Math.floor(maxCost / c.entry);
      checks.push({ ok: false, text: "This size would put " + Math.round(shares * c.entry / c.account * 100) + "% of your account in one trade. " + m.label + " mode caps a position at " + m.maxPositionPct + "%, so the size is cut to " + capped + " shares." });
      shares = capped; smaller = true;
    } else {
      checks.push({ ok: true, text: "Position size is within " + m.maxPositionPct + "% of your account." });
    }
    if (shares < 1) { skip = true; }

    // 2) fees vs risk. The per-order minimum commission is a fixed cost, so on a small account it is a
    //    big slice of a small risk budget no matter where the stop goes (a wider stop does NOT help).
    //    Over 25% of the budget = not worth taking; 10-25% = only take it if the payoff is big.
    var feeShare = c.riskBudget > 0 ? c.commission / c.riskBudget : 0;
    if (feeShare > FEE_SKIP_SHARE) {
      checks.push({ ok: false, text: "Round-trip fees take " + Math.round(feeShare * 100) + "% of your risk budget. At this account size that's too much of a handicap, so skip." });
      skip = true;
    } else if (feeShare > FEE_MAX_SHARE) {
      checks.push({ ok: false, text: "Round-trip fees take " + Math.round(feeShare * 100) + "% of your risk on every trade (the minimum commission is a fixed cost at your account size). Only take your best setups, at 3R or better." });
      smaller = true;
    } else {
      checks.push({ ok: true, text: "Fees are a small part of the risk." });
    }

    // 3) reward:risk
    if (isFinite(c.rr)) {
      if (c.rr < MIN_RR - 0.05) {   // small tolerance: a 2R target rounded to cents can land at 1.99R
        checks.push({ ok: false, text: "Reward is only " + c.rr.toFixed(1) + "R net. You want " + MIN_RR + "R or more, or aim for a farther target." });
        smaller = true;
      } else {
        checks.push({ ok: true, text: "Reward is " + c.rr.toFixed(1) + "R net, which clears the " + MIN_RR + "R minimum." });
      }
    }

    // 3b) expected value at the win rate we trust (sign is the same at any share count)
    if (isFinite(c.ev)) {
      if (c.ev < 0) {
        checks.push({ ok: false, text: "At a " + c.winRatePct + "% win rate (" + (c.winRateSource === "journal" ? "from your journal" : "assumed") + ") this trade loses money on average. It needs a farther target or a tighter stop." });
        smaller = true;
      } else {
        checks.push({ ok: true, text: "Positive expected value at a " + c.winRatePct + "% win rate (" + (c.winRateSource === "journal" ? "your journal" : "assumed") + ")." });
      }
    }

    // 4) account-level state from the advisor
    if (adv.stopForToday) { skip = true; checks.push({ ok: false, text: "Daily loss limit reached." }); }
    else if (adv.level === "pause") { smaller = true; }

    var verdict = skip ? "skip" : (smaller || adv.level !== "ok" ? "smaller" : "take");
    return { verdict: verdict, sharesAdvised: Math.max(0, shares), checks: checks };
  }

  // Suggested stop distances (as % of entry) for the "Where's your stop?" choices. With an ATR the
  // stops follow volatility (1x / 1.5x / 2.5x ATR); without one they fall back to fixed percentages.
  function stopOptions(entry, atr) {
    if (entry > 0 && atr > 0) {
      var pct = function (mult) { return round2(atr * mult / entry * 100); };
      return [
        { key: "tight",  label: "Tight",  pct: pct(1),   note: "1 × ATR" },
        { key: "normal", label: "Normal", pct: pct(1.5), note: "1.5 × ATR" },
        { key: "wide",   label: "Wide",   pct: pct(2.5), note: "2.5 × ATR" }
      ];
    }
    return [
      { key: "tight",  label: "Tight",  pct: 1, note: "1%" },
      { key: "normal", label: "Normal", pct: 2, note: "2%" },
      { key: "wide",   label: "Wide",   pct: 4, note: "4%" }
    ];
  }

  var api = {
    MODES: MODES, HARD_CAP_PCT: HARD_CAP_PCT, DAILY_LOSS_R: DAILY_LOSS_R, MIN_RR: MIN_RR,
    equityState: equityState, losingStreak: losingStreak, usableWinRate: usableWinRate,
    adviseRisk: adviseRisk, judgeTrade: judgeTrade, stopOptions: stopOptions
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalcAdvisor = api;
})(typeof window !== "undefined" ? window : this);
