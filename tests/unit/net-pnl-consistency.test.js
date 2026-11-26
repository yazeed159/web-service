// node --test tests/unit/net-pnl-consistency.test.js
// Guard against the Rewind-vs-Trade-page mismatch coming back: net P&L and commission shown to the
// user must come from the logged fields (pnl_after_comm / commission). Only the simulators, the
// calculator and Rewind's "no logged commission" fallback may price fees with the IBKR schedule.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const JS = path.join(__dirname, "../../public/js");
const ALLOWED = new Set([
  "core/utils.js",            // defines it
  "tools/calculator.js",      // position sizing (pre-trade, nothing logged yet)
  "tools/calc-advisor.js",    // re-prices the advised share count (pre-trade)
  "practice/practice.js",     // paper-trading simulator
  "rewind/rewind.js",         // fallback only when a trade has no logged commission
  "rewind/rewind-kit.js",     // comment only
]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? (e.name === "vendor" ? [] : walk(p)) : (p.endsWith(".js") ? [p] : []);
  });
}

test("only simulators / calculator / Rewind fallback price fees with the IBKR schedule", () => {
  const offenders = walk(JS)
    .map((f) => path.relative(JS, f).split(path.sep).join("/"))
    .filter((rel) => !ALLOWED.has(rel))
    .filter((rel) => /ibkrTieredCommission\s*\(/.test(fs.readFileSync(path.join(JS, rel), "utf8")));
  assert.deepEqual(offenders, []);
});

test("Rewind's actual net comes from the logged pnl_after_comm when a commission is logged", () => {
  const src = fs.readFileSync(path.join(JS, "rewind/rewind.js"), "utf8");
  assert.match(src, /hasRealCommission && Number\.isFinite\(loggedNet\)\s*\?\s*loggedNet/);
});
