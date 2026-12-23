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

test("sample-vnd.json matches embedded sampleVndState and balances to zero", () => {
  const samplePath = path.join(__dirname, "..", "examples", "sample-vnd.json");
  const fromFile = JSON.parse(fs.readFileSync(samplePath, "utf8"));
  assert.deepEqual(fromFile, sampleVndState());

  const totals = computeTotals(normalizeState(fromFile));
  assert.equal(totals.openCash, 2500000);
  assert.equal(totals.openBank, 18400000);
  assert.equal(totals.cashIn, 2200000);
  assert.equal(totals.cashOut, 1580000);
  assert.equal(totals.bankIn, 3200000);
  assert.equal(totals.bankOut, 3750000);
  assert.equal(totals.closeCash, 3120000);
  assert.equal(totals.closeBank, 17850000);
  assert.equal(totals.totalClose, 20970000);
  assert.equal(totals.diffCash, 0);
  assert.equal(totals.diffBank, 0);
  assert.equal(totals.diffTotal, 0);
});

test("computeTotals handles USD decimals and non-zero reconciliation difference", () => {
  const state = normalizeState({
    language: "en",
    currency: "USD",
    opening: { cash: "100.25", bank: "500.00" },
    actual: { cash: "130.00", bank: "475.50" },
    entries: [
      { date: "01/12", description: "Contribution", ref: "R-1", cashIn: "50.50", cashOut: "", bankIn: "", bankOut: "" },
      { date: "02/12", description: "Supplies", ref: "E-1", cashIn: "", cashOut: "20.75", bankIn: "", bankOut: "25.00" }
    ]
  });

  const totals = computeTotals(state);
  assert.equal(formatAmount(totals.closeCash, "USD"), "130.00");
  assert.equal(formatAmount(totals.closeBank, "USD"), "475.00");
  assert.equal(formatAmount(totals.diffCash, "USD"), "0.00");
  assert.equal(formatAmount(totals.diffBank, "USD"), "0.50");
  assert.equal(formatAmount(totals.diffTotal, "USD"), "0.50");
});

test("normalizeState preserves Vietnamese UTF-8 text and falls back on invalid settings", () => {
  const normalized = normalizeState({
    language: "xx",
    currency: "ZZZ",
    meta: { groupName: "Hội thánh Quận 1 — Đóng góp" },
    entries: [{ description: "Tiền điện, nước và văn phòng phẩm" }]
  });

  assert.equal(normalized.language, "en");
  assert.equal(normalized.currency, "VND");
  assert.equal(normalized.meta.groupName, "Hội thánh Quận 1 — Đóng góp");
  assert.equal(normalized.entries[0].description, "Tiền điện, nước và văn phòng phẩm");
  assert.equal(normalized.entries[0].cashIn, "");
});
