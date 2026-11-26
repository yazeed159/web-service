// node --test tests/unit/calc-advisor.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const A = require("../../public/js/tools/calc-advisor-math.js");

const tr = (date, pnl, eq) => ({ trade_date: date, pnl_after_comm: pnl, equity_after: eq, win: pnl > 0 });
const base = { mode: "protect", startingBalance: 1000, currentBalance: 1000, today: "2026-11-26" };

test("no history: base risk of the chosen mode, nothing reduced", () => {
  const r = A.adviseRisk({ ...base, trades: [] });
  assert.equal(r.riskPct, 0.5); assert.equal(r.level, "ok");
  assert.equal(A.adviseRisk({ ...base, mode: "push", trades: [] }).riskPct, 1);
});

test("risk never exceeds the 1% cap, whatever the mode", () => {
  assert.ok(A.adviseRisk({ ...base, mode: "nonsense", trades: [] }).riskPct <= A.HARD_CAP_PCT);
});

test("5% drawdown halves risk, 10% quarters it and pauses", () => {
  const t5 = [tr("2026-11-01", 100, 100), tr("2026-11-02", -60, 40)]; // peak 1100, now 1040 = 5.45%
  const r5 = A.adviseRisk({ ...base, currentBalance: 1040, trades: t5 });
  assert.equal(r5.riskPct, 0.25); assert.equal(r5.level, "reduced");
  const t10 = [tr("2026-11-01", 100, 100), tr("2026-11-02", -220, -120)]; // peak 1100, now 880 = 20%
  const r10 = A.adviseRisk({ ...base, currentBalance: 880, trades: t10 });
  assert.equal(r10.riskPct, 0.13); assert.equal(r10.level, "pause");
});

test("3 losses in a row halves risk; a win ends the streak", () => {
  const loss = [tr("2026-11-01", -5, -5), tr("2026-11-02", -5, -10), tr("2026-11-03", -5, -15)];
  assert.equal(A.losingStreak(loss), 3);
  assert.equal(A.adviseRisk({ ...base, currentBalance: 985, trades: loss }).riskPct, 0.25);
  assert.equal(A.losingStreak(loss.concat(tr("2026-11-04", 9, -6))), 0);
});

test("reductions do not stack below the floor", () => {
  const bad = [];
  for (let i = 0; i < 12; i++) bad.push(tr("2026-10-" + String(i + 1).padStart(2, "0"), -20, -20 * (i + 1)));
  const r = A.adviseRisk({ ...base, currentBalance: 760, trades: bad });
  assert.ok(r.riskPct >= 0.1); assert.ok(r.riskPct <= 0.13);
});

test("losing 2R today = stop for today", () => {
  // risk $5 at 0.5% of 1000 -> daily limit $10
  const r = A.adviseRisk({ ...base, trades: [tr("2026-11-26", -6, -6), tr("2026-11-26", -5, -11)], currentBalance: 989 });
  assert.equal(r.stopForToday, true); assert.equal(r.level, "pause");
  const ok = A.adviseRisk({ ...base, trades: [tr("2026-11-25", -50, -50)], currentBalance: 950 });
  assert.equal(ok.dailyLossUsed, 0); // yesterday's loss isn't today's
});

test("judgeTrade: caps a position that is too big for the mode", () => {
  const adv = A.adviseRisk({ ...base, trades: [] });
  const j = A.judgeTrade({ entry: 10, stop: 9.9, shares: 50, account: 1000, riskBudget: 5, commission: 0.5, rr: 2.5, ev: 1, winRatePct: 40, winRateSource: "assumed" }, adv, "protect");
  assert.equal(j.sharesAdvised, 25); // 25% of $1000 / $10
  assert.equal(j.verdict, "smaller");
});

test("judgeTrade: skips when fees eat the risk budget, and when it can't buy a share", () => {
  const adv = A.adviseRisk({ ...base, trades: [] });
  const fee = A.judgeTrade({ entry: 10, stop: 9.5, shares: 10, account: 1000, riskBudget: 5, commission: 1.5, rr: 3, ev: 1, winRatePct: 40, winRateSource: "assumed" }, adv, "steady");
  assert.equal(fee.verdict, "skip");
  const none = A.judgeTrade({ entry: 500, stop: 490, shares: 1, account: 1000, riskBudget: 5, commission: 0.1, rr: 3, ev: 1, winRatePct: 40, winRateSource: "assumed" }, adv, "protect");
  assert.equal(none.verdict, "skip"); // 25% of $1000 can't buy a $500 share
});

test("judgeTrade: clean trade is 'take'; thin R:R or negative EV downgrades it", () => {
  const adv = A.adviseRisk({ ...base, trades: [] });
  const ok = { entry: 10, stop: 9.5, shares: 10, account: 1000, riskBudget: 5, commission: 0.2, rr: 2.4, ev: 2, winRatePct: 40, winRateSource: "assumed" };
  assert.equal(A.judgeTrade(ok, adv, "steady").verdict, "take");
  assert.equal(A.judgeTrade({ ...ok, rr: 1.2 }, adv, "steady").verdict, "smaller");
  assert.equal(A.judgeTrade({ ...ok, ev: -1 }, adv, "steady").verdict, "smaller");
});

test("win rate: cautious 40% until the journal has 20 trades", () => {
  assert.deepEqual(A.usableWinRate([tr("d", 1, 1)]), { pct: 40, source: "assumed" });
  const many = []; for (let i = 0; i < 20; i++) many.push(tr("d", i < 12 ? 1 : -1, 0));
  assert.deepEqual(A.usableWinRate(many), { pct: 60, source: "journal" });
});

test("stop options: ATR-based when known, fixed percentages otherwise", () => {
  assert.deepEqual(A.stopOptions(0, 0).map((o) => o.pct), [1, 2, 4]);
  assert.deepEqual(A.stopOptions(10, 0.4).map((o) => o.pct), [4, 6, 10]);
});

test("judgeTrade: fees of 10-25% of risk is a caution, not a skip", () => {
  const adv = A.adviseRisk({ ...base, trades: [] });
  const j = A.judgeTrade({ entry: 10, stop: 9.5, shares: 10, account: 1000, riskBudget: 5, commission: 0.7, rr: 3, ev: 1, winRatePct: 40, winRateSource: "assumed" }, adv, "steady");
  assert.equal(j.verdict, "smaller");
});

test("your own dashboard daily limit replaces the 2R default, and uses the same worst-running-loss measure", () => {
  const day = [{ trade_date: "2026-11-26", entry_time: "09:31", pnl_after_comm: -30 }, { trade_date: "2026-11-26", entry_time: "09:40", pnl_after_comm: 50 }];
  const r = A.adviseRisk({ ...base, trades: day, currentBalance: 1020, dailyLimit: 25 });
  assert.equal(r.dailyLimitSource, "yours");
  assert.equal(r.dailyLossUsed, 30);      // the win afterwards doesn't un-hit the limit
  assert.equal(r.stopForToday, true);
  assert.equal(A.adviseRisk({ ...base, trades: [] }).dailyLimitSource, "2R");
});
