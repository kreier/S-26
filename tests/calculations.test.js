const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  parseAmount,
  formatAmount,
  normalizeState,
  sampleVndState,
  computeTotals
} = require("../app.js");

test("parseAmount handles commas, spaces, empties, and invalid values", () => {
  assert.equal(parseAmount("1,250,000"), 1250000);
  assert.equal(parseAmount("  3 500  "), 3500);
  assert.equal(parseAmount("42.75"), 42.75);
  assert.equal(parseAmount("-100"), -100);
  assert.equal(parseAmount(""), 0);
  assert.equal(parseAmount(null), 0);
  assert.equal(parseAmount(undefined), 0);
  assert.equal(parseAmount("abc"), 0);
});

test("formatAmount formats VND without decimals and USD/EUR with 2 decimals", () => {
  assert.equal(formatAmount(1250000, "VND"), "1,250,000");
  assert.equal(formatAmount(1250000.4, "VND"), "1,250,000");
  assert.equal(formatAmount(-0, "VND"), "0");
  assert.equal(formatAmount(50, "USD"), "50.00");
  assert.equal(formatAmount(1234.5, "EUR"), "1,234.50");
  assert.equal(formatAmount(-0.001, "USD"), "0.00");
});

test("sample-vnd.json matches embedded sampleVndState and reconciles both pages to zero", () => {
  const samplePath = path.join(__dirname, "..", "examples", "sample-vnd.json");
  const fromFile = JSON.parse(fs.readFileSync(samplePath, "utf8"));
  assert.deepEqual(fromFile, sampleVndState());

  const r = computeTotals(normalizeState(fromFile));
  // Page 1 totals
  assert.equal(r.receiptsIn, 2200000);
  assert.equal(r.receiptsOut, 2200000);
  assert.equal(r.primaryIn, 4200000);
  assert.equal(r.primaryOut, 5130000);
  assert.equal(r.secondaryIn, 1000000);
  assert.equal(r.secondaryOut, 0);

  // Summary box ending balances
  assert.equal(r.endReceipts, 0);
  assert.equal(r.endPrimary, 17470000);
  assert.equal(r.endSecondary, 6000000);
  assert.equal(r.totalFundsAvailable, 23470000);

  // Bank reconciliation (lines 1..9)
  assert.equal(r.bank4, 19870000);
  assert.equal(r.bank6, 2400000);
  assert.equal(r.bank9, 17470000);
  assert.equal(r.bankDiff, 0);

  // Secondary account reconciliation (lines 1..8)
  assert.equal(r.sec4, 6000000);
  assert.equal(r.sec6, 0);
  assert.equal(r.sec8, 6000000);
  assert.equal(r.secDiff, 0);
});

test("computeTotals calculates bank fees, interest, electronic contributions, and USD decimals", () => {
  const state = normalizeState({
    language: "en",
    currency: "USD",
    primaryMode: "bank",
    opening: { receipts: "0", primary: "1000.00", secondary: "250.00" },
    entries: [
      { date: "01/12", description: "Receipts", code: "C", receiptsIn: "200.50", receiptsOut: "200.50", primaryIn: "200.50" },
      { date: "02/12", description: "Utilities", code: "E", primaryOut: "75.25" },
      { date: "03/12", description: "Transfer", code: "T", primaryOut: "50.00", secondaryIn: "50.00" }
    ],
    bankRecon: {
      stmtBalance: "1100.00",
      depositsInTransit: "50.25",
      bankFees: "5.00",
      outstandingChecks: [
        { ref: "101", amount: "40.00" },
        { ref: "102", amount: "20.00" }
      ],
      interest: "2.50",
      elecContrib: "17.50"
    },
    secRecon: {
      stmtBalance: "310.00",
      depositsInTransit: "10.00",
      fees: "2.00",
      withdrawals: [{ description: "Pending", amount: "15.00" }],
      interest: "7.00"
    }
  });

  const r = computeTotals(state);
  assert.equal(formatAmount(r.endPrimary, "USD"), "1,075.25");
  assert.equal(formatAmount(r.endSecondary, "USD"), "300.00");
  assert.equal(formatAmount(r.totalFundsAvailable, "USD"), "1,375.25");
  assert.equal(formatAmount(r.bank4, "USD"), "1,155.25");
  assert.equal(formatAmount(r.bank6, "USD"), "60.00");
  assert.equal(formatAmount(r.bank9, "USD"), "1,075.25");
  assert.equal(formatAmount(r.bankDiff, "USD"), "0.00");
  assert.equal(formatAmount(r.sec4, "USD"), "322.00");
  assert.equal(formatAmount(r.sec6, "USD"), "15.00");
  assert.equal(formatAmount(r.sec8, "USD"), "300.00");
  assert.equal(formatAmount(r.secDiff, "USD"), "0.00");
});

test("computeTotals calculates cash box reconciliation (lines 1..4)", () => {
  const state = normalizeState({
    currency: "VND",
    primaryMode: "cash",
    opening: { primary: "5000000" },
    entries: [{ date: "05/12", description: "Chi tiền mặt", code: "E", primaryOut: "1200000" }],
    cashRecon: { inBox: "3000000", unrecordedExp: "300000", advances: "500000" }
  });

  const r = computeTotals(state);
  assert.equal(r.endPrimary, 3800000);
  assert.equal(r.cash4, 3800000);
  assert.equal(r.cashDiff, 0);
});

test("normalizeState preserves Vietnamese UTF-8 text and falls back on invalid settings", () => {
  const normalized = normalizeState({
    language: "xx",
    currency: "ZZZ",
    primaryMode: "invalid",
    meta: { groupName: "Hội thánh Quận 1 — Đóng góp" },
    entries: [{ description: "Tiền điện, nước và văn phòng phẩm" }]
  });

  assert.equal(normalized.language, "vi");
  assert.equal(normalized.currency, "VND");
  assert.equal(normalized.primaryMode, "bank");
  assert.equal(normalized.meta.groupName, "Hội thánh Quận 1 — Đóng góp");
  assert.equal(normalized.entries[0].description, "Tiền điện, nước và văn phòng phẩm");
  assert.equal(normalized.entries[0].receiptsIn, "");
});
