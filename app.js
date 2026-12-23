(() => {
  const STORAGE_KEY = "s26_sheet_state_v1";

  const CURRENCIES = {
    VND: { decimals: 0, labelEn: "Currency: VND (integer format, no .00)", labelVi: "Tiền tệ: VND (số nguyên, không có .00)" },
    USD: { decimals: 2, labelEn: "Currency: USD (2 decimal places)", labelVi: "Tiền tệ: USD (2 chữ số thập phân)" },
    EUR: { decimals: 2, labelEn: "Currency: EUR (2 decimal places)", labelVi: "Tiền tệ: EUR (2 chữ số thập phân)" }
  };

  const I18N = {
    en: {
      languageLabel: "Language",
      currencyLabel: "Currency",
      loadSample: "Load Sample",
      importJson: "Import JSON",
      exportJson: "Export JSON",
      clearAll: "Clear",
      printPdf: "Print / Save PDF",
      privacyNote:
        "Original clean-room template for Vietnamese/international accounting. All entries stay in your browser (saved locally in localStorage) — nothing is uploaded.",
      sheetTitle: "Accounts Sheet",
      groupNameLabel: "Congregation / Group",
      locationLabel: "City / Province",
      periodLabel: "Month / Year",
      sheetNumberLabel: "Sheet #",
      colDate: "Date",
      colDescription: "Transaction Description",
      colRef: "Ref",
      groupCash: "Cash",
      groupBank: "Bank / Account",
      colIn: "In",
      colOut: "Out",
      colTotal: "Total",
      openingBalance: "Opening Balance (Carried Forward)",
      periodTotals: "Period Totals (In / Out)",
      closingBalance: "Closing Balance (Book)",
      addRow: "+ Add Row",
      addFiveRows: "+ Add 5 Rows",
      summaryTitle: "Monthly Summary",
      openingBalanceShort: "Opening Balance",
      totalReceipts: "Total Receipts (In)",
      totalExpenses: "Total Expenses (Out)",
      closingBalanceShort: "Closing Balance (Book)",
      actualCount: "Actual Counted / Statement",
      difference: "Difference (Actual − Book)",
      notesLabel: "Notes",
      sigPrepared: "Prepared by",
      sigAudited: "Verified by",
      sigDate: "Date",
      saved: "Saved locally",
      confirmClear: "Clear all entries and reset the sheet?",
      importError: "Could not import JSON file. Please check the file format.",
      removeRowTitle: "Remove row"
    },
    vi: {
      languageLabel: "Ngôn ngữ",
      currencyLabel: "Tiền tệ",
      loadSample: "Tải dữ liệu mẫu",
      importJson: "Nhập JSON",
      exportJson: "Xuất JSON",
      clearAll: "Xóa tất cả",
      printPdf: "In / Lưu PDF",
      privacyNote:
        "Mẫu bảng kế toán độc lập hỗ trợ tiếng Việt và đa tiền tệ. Toàn bộ dữ liệu được lưu cục bộ trong trình duyệt (localStorage), không tải lên máy chủ.",
      sheetTitle: "Bảng Kế Toán (Accounts Sheet)",
      groupNameLabel: "Hội thánh / Nhóm",
      locationLabel: "Tỉnh / Thành phố",
      periodLabel: "Tháng / Năm",
      sheetNumberLabel: "Trang số",
      colDate: "Ngày",
      colDescription: "Nội dung giao dịch",
      colRef: "Số CT",
      groupCash: "Tiền mặt",
      groupBank: "Tài khoản ngân hàng",
      colIn: "Thu",
      colOut: "Chi",
      colTotal: "Tổng cộng",
      openingBalance: "Số dư đầu kỳ (mang sang)",
      periodTotals: "Tổng phát sinh trong kỳ (Thu / Chi)",
      closingBalance: "Số dư cuối kỳ (sổ sách)",
      addRow: "+ Thêm dòng",
      addFiveRows: "+ Thêm 5 dòng",
      summaryTitle: "Tổng hợp cuối tháng",
      openingBalanceShort: "Số dư đầu kỳ",
      totalReceipts: "Tổng thu",
      totalExpenses: "Tổng chi",
      closingBalanceShort: "Số dư cuối kỳ (sổ sách)",
      actualCount: "Thực tế kiểm đếm / Sao kê",
      difference: "Chênh lệch (Thực tế − Sổ sách)",
      notesLabel: "Ghi chú",
      sigPrepared: "Người lập biểu",
      sigAudited: "Người kiểm tra",
      sigDate: "Ngày ký",
      saved: "Đã lưu cục bộ",
      confirmClear: "Xóa toàn bộ dữ liệu và đặt lại bảng?",
      importError: "Không thể đọc tệp JSON. Vui lòng kiểm tra định dạng.",
      removeRowTitle: "Xóa dòng"
    }
  };

  function emptyRow() {
    return { date: "", description: "", ref: "", cashIn: "", cashOut: "", bankIn: "", bankOut: "" };
  }

  function defaultState() {
    return {
      language: "en",
      currency: "VND",
      meta: {
        groupName: "",
        location: "",
        period: "",
        sheetNumber: "1",
        notes: ""
      },
      opening: { cash: "", bank: "" },
      actual: { cash: "", bank: "" },
      entries: Array.from({ length: 8 }, emptyRow)
    };
  }

  function sampleVndState() {
    return {
      language: "vi",
      currency: "VND",
      meta: {
        groupName: "Hội thánh Mẫu (Dữ liệu giả lập)",
        location: "TP. Hồ Chí Minh",
        period: "12 / 2026",
        sheetNumber: "1",
        notes: "Số liệu chỉ mang tính chất minh họa cho định dạng VND không có số thập phân."
      },
      opening: { cash: "2500000", bank: "18400000" },
      actual: { cash: "3120000", bank: "17850000" },
      entries: [
        { date: "02/12", description: "Đóng góp tuần 1 (hộp đóng góp)", ref: "R-01", cashIn: "1450000", cashOut: "", bankIn: "", bankOut: "" },
        { date: "05/12", description: "Thanh toán tiền điện và nước sinh hoạt", ref: "E-01", cashIn: "", cashOut: "", bankIn: "", bankOut: "1350000" },
        { date: "09/12", description: "Đóng góp tuần 2 (chuyển khoản)", ref: "R-02", cashIn: "", cashOut: "", bankIn: "2000000", bankOut: "" },
        { date: "14/12", description: "Văn phòng phẩm và in ấn tài liệu", ref: "E-02", cashIn: "", cashOut: "380000", bankIn: "", bankOut: "" },
        { date: "18/12", description: "Nộp tiền mặt vào tài khoản ngân hàng", ref: "T-01", cashIn: "", cashOut: "1200000", bankIn: "1200000", bankOut: "" },
        { date: "21/12", description: "Đóng góp tuần 3", ref: "R-03", cashIn: "750000", cashOut: "", bankIn: "", bankOut: "" },
        { date: "26/12", description: "Bảo trì thiết bị âm thanh", ref: "E-03", cashIn: "", cashOut: "", bankIn: "", bankOut: "2400000" }
      ]
    };
  }

  function parseAmount(raw) {
    if (raw === null || raw === undefined) return 0;
    const cleaned = String(raw).trim().replace(/\s+/g, "").replace(/,/g, "");
    if (!cleaned) return 0;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : 0;
  }

  function formatAmount(value, currency) {
    const cfg = CURRENCIES[currency] || CURRENCIES.VND;
    const decimals = cfg.decimals;
    const rounded = decimals === 0 ? Math.round(value) : Number(value.toFixed(decimals));
    const normalized = Object.is(rounded, -0) ? 0 : rounded;
    return normalized.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function normalizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    return {
      language: raw.language === "vi" ? "vi" : "en",
      currency: CURRENCIES[raw.currency] ? raw.currency : "VND",
      meta: {
        groupName: String(raw.meta?.groupName ?? ""),
        location: String(raw.meta?.location ?? ""),
        period: String(raw.meta?.period ?? ""),
        sheetNumber: String(raw.meta?.sheetNumber ?? "1"),
        notes: String(raw.meta?.notes ?? "")
      },
      opening: {
        cash: String(raw.opening?.cash ?? ""),
        bank: String(raw.opening?.bank ?? "")
      },
      actual: {
        cash: String(raw.actual?.cash ?? ""),
        bank: String(raw.actual?.bank ?? "")
      },
      entries: Array.isArray(raw.entries) && raw.entries.length > 0
        ? raw.entries.map((r) => ({
            date: String(r?.date ?? ""),
            description: String(r?.description ?? ""),
            ref: String(r?.ref ?? ""),
            cashIn: String(r?.cashIn ?? ""),
            cashOut: String(r?.cashOut ?? ""),
            bankIn: String(r?.bankIn ?? ""),
            bankOut: String(r?.bankOut ?? "")
          }))
        : base.entries
    };
  }

  function computeTotals(currentState) {
    const openCash = parseAmount(currentState.opening?.cash);
    const openBank = parseAmount(currentState.opening?.bank);
    let cashIn = 0;
    let cashOut = 0;
    let bankIn = 0;
    let bankOut = 0;

    for (const row of currentState.entries || []) {
      cashIn += parseAmount(row.cashIn);
      cashOut += parseAmount(row.cashOut);
      bankIn += parseAmount(row.bankIn);
      bankOut += parseAmount(row.bankOut);
    }

    const closeCash = openCash + cashIn - cashOut;
    const closeBank = openBank + bankIn - bankOut;
    const actualCash = parseAmount(currentState.actual?.cash);
    const actualBank = parseAmount(currentState.actual?.bank);

    return {
      openCash,
      openBank,
      totalOpen: openCash + openBank,
      cashIn,
      cashOut,
      totalIn: cashIn + bankIn,
      bankIn,
      bankOut,
      totalOut: cashOut + bankOut,
      closeCash,
      closeBank,
      totalClose: closeCash + closeBank,
      actualCash,
      actualBank,
      totalActual: actualCash + actualBank,
      diffCash: actualCash - closeCash,
      diffBank: actualBank - closeBank,
      diffTotal: actualCash + actualBank - (closeCash + closeBank)
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultState();
      return normalizeState(JSON.parse(saved));
    } catch {
      return defaultState();
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      CURRENCIES,
      parseAmount,
      formatAmount,
      normalizeState,
      sampleVndState,
      computeTotals
    };
  }

  if (typeof document === "undefined") {
    return;
  }

  let state = loadState();
  const els = {
    languageSelect: document.getElementById("languageSelect"),
    currencySelect: document.getElementById("currencySelect"),
    currencyDisplay: document.getElementById("currencyDisplay"),
    loadSampleBtn: document.getElementById("loadSampleBtn"),
    importJsonBtn: document.getElementById("importJsonBtn"),
    importFileInput: document.getElementById("importFileInput"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    clearAllBtn: document.getElementById("clearAllBtn"),
    printBtn: document.getElementById("printBtn"),
    groupName: document.getElementById("groupName"),
    location: document.getElementById("location"),
    period: document.getElementById("period"),
    sheetNumber: document.getElementById("sheetNumber"),
    notes: document.getElementById("notes"),
    cashOpening: document.getElementById("cashOpening"),
    bankOpening: document.getElementById("bankOpening"),
    cashActual: document.getElementById("cashActual"),
    bankActual: document.getElementById("bankActual"),
    entriesBody: document.getElementById("entriesBody"),
    addRowBtn: document.getElementById("addRowBtn"),
    addFiveRowsBtn: document.getElementById("addFiveRowsBtn"),
    saveStatus: document.getElementById("saveStatus")
  };

  let saveTimer = null;
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const t = I18N[state.language] || I18N.en;
      els.saveStatus.textContent = t.saved;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        els.saveStatus.textContent = "";
      }, 1500);
    } catch {
      // Ignore storage quota or private-mode failures.
    }
  }

  function applyLanguage() {
    const lang = state.language;
    const t = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (t[key]) node.textContent = t[key];
    });
    const c = CURRENCIES[state.currency] || CURRENCIES.VND;
    els.currencyDisplay.textContent = lang === "vi" ? c.labelVi : c.labelEn;
    document.querySelectorAll(".btn-remove-row").forEach((btn) => {
      btn.title = t.removeRowTitle;
    });
  }

  function setDiffCell(id, diff) {
    const cell = document.getElementById(id);
    cell.textContent = formatAmount(diff, state.currency);
    const decimals = (CURRENCIES[state.currency] || CURRENCIES.VND).decimals;
    const isZero = Math.abs(diff) < (decimals === 0 ? 0.5 : 0.005);
    cell.classList.toggle("status-ok", isZero);
    cell.classList.toggle("status-diff", !isZero);
  }

  function recalculate() {
    const t = computeTotals(state);
    const fmt = (n) => formatAmount(n, state.currency);

    document.getElementById("totalCashIn").textContent = fmt(t.cashIn);
    document.getElementById("totalCashOut").textContent = fmt(t.cashOut);
    document.getElementById("totalBankIn").textContent = fmt(t.bankIn);
    document.getElementById("totalBankOut").textContent = fmt(t.bankOut);
    document.getElementById("cashClosing").textContent = fmt(t.closeCash);
    document.getElementById("bankClosing").textContent = fmt(t.closeBank);

    document.getElementById("sumCashOpen").textContent = fmt(t.openCash);
    document.getElementById("sumBankOpen").textContent = fmt(t.openBank);
    document.getElementById("sumTotalOpen").textContent = fmt(t.totalOpen);

    document.getElementById("sumCashIn").textContent = fmt(t.cashIn);
    document.getElementById("sumBankIn").textContent = fmt(t.bankIn);
    document.getElementById("sumTotalIn").textContent = fmt(t.totalIn);

    document.getElementById("sumCashOut").textContent = fmt(t.cashOut);
    document.getElementById("sumBankOut").textContent = fmt(t.bankOut);
    document.getElementById("sumTotalOut").textContent = fmt(t.totalOut);

    document.getElementById("sumCashClose").textContent = fmt(t.closeCash);
    document.getElementById("sumBankClose").textContent = fmt(t.closeBank);
    document.getElementById("sumTotalClose").textContent = fmt(t.totalClose);

    document.getElementById("sumTotalActual").textContent = fmt(t.totalActual);

    setDiffCell("diffCash", t.diffCash);
    setDiffCell("diffBank", t.diffBank);
    setDiffCell("diffTotal", t.diffTotal);
  }

  function createInputCell(rowIndex, field, value, isNum) {
    const td = document.createElement("td");
    if (isNum) td.className = "num-cell";
    const input = document.createElement("input");
    input.type = "text";
    if (isNum) input.inputMode = "decimal";
    input.className = isNum ? "num-input" : "cell-input";
    input.value = value;
    input.dataset.row = String(rowIndex);
    input.dataset.field = field;
    input.addEventListener("input", () => {
      state.entries[rowIndex][field] = input.value;
      if (isNum) recalculate();
      saveState();
    });
    if (isNum) {
      input.addEventListener("blur", () => {
        if (input.value.trim() !== "") {
          const formatted = formatAmount(parseAmount(input.value), state.currency);
          input.value = formatted;
          state.entries[rowIndex][field] = formatted;
          saveState();
        }
      });
    }
    td.appendChild(input);
    return td;
  }

  function renderRows() {
    els.entriesBody.innerHTML = "";
    const t = I18N[state.language] || I18N.en;

    state.entries.forEach((row, index) => {
      const tr = document.createElement("tr");
      tr.appendChild(createInputCell(index, "date", row.date, false));
      tr.appendChild(createInputCell(index, "description", row.description, false));
      tr.appendChild(createInputCell(index, "ref", row.ref, false));
      tr.appendChild(createInputCell(index, "cashIn", row.cashIn, true));
      tr.appendChild(createInputCell(index, "cashOut", row.cashOut, true));
      tr.appendChild(createInputCell(index, "bankIn", row.bankIn, true));
      tr.appendChild(createInputCell(index, "bankOut", row.bankOut, true));

      const actTd = document.createElement("td");
      actTd.className = "no-print";
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove-row";
      removeBtn.textContent = "×";
      removeBtn.title = t.removeRowTitle;
      removeBtn.addEventListener("click", () => {
        state.entries.splice(index, 1);
        if (state.entries.length === 0) state.entries.push(emptyRow());
        renderRows();
        recalculate();
        saveState();
      });
      actTd.appendChild(removeBtn);
      tr.appendChild(actTd);

      els.entriesBody.appendChild(tr);
    });
  }

  function formatVisibleNumericInputs() {
    const bindPairs = [
      [els.cashOpening, state.opening, "cash"],
      [els.bankOpening, state.opening, "bank"],
      [els.cashActual, state.actual, "cash"],
      [els.bankActual, state.actual, "bank"]
    ];
    for (const [el, obj, key] of bindPairs) {
      if (String(obj[key]).trim() !== "") {
        const formatted = formatAmount(parseAmount(obj[key]), state.currency);
        obj[key] = formatted;
        el.value = formatted;
      } else {
        el.value = "";
      }
    }
    for (const row of state.entries) {
      for (const field of ["cashIn", "cashOut", "bankIn", "bankOut"]) {
        if (String(row[field]).trim() !== "") {
          row[field] = formatAmount(parseAmount(row[field]), state.currency);
        }
      }
    }
  }

  function renderAll() {
    els.languageSelect.value = state.language;
    els.currencySelect.value = state.currency;
    els.groupName.value = state.meta.groupName;
    els.location.value = state.meta.location;
    els.period.value = state.meta.period;
    els.sheetNumber.value = state.meta.sheetNumber;
    els.notes.value = state.meta.notes;
    formatVisibleNumericInputs();
    applyLanguage();
    renderRows();
    recalculate();
  }

  function bindMeta(el, key) {
    el.addEventListener("input", () => {
      state.meta[key] = el.value;
      saveState();
    });
  }

  function bindNumeric(el, targetObj, key) {
    el.addEventListener("input", () => {
      targetObj[key] = el.value;
      recalculate();
      saveState();
    });
    el.addEventListener("blur", () => {
      if (el.value.trim() !== "") {
        const formatted = formatAmount(parseAmount(el.value), state.currency);
        el.value = formatted;
        targetObj[key] = formatted;
        saveState();
      }
    });
  }

  bindMeta(els.groupName, "groupName");
  bindMeta(els.location, "location");
  bindMeta(els.period, "period");
  bindMeta(els.sheetNumber, "sheetNumber");
  bindMeta(els.notes, "notes");
  bindNumeric(els.cashOpening, state.opening, "cash");
  bindNumeric(els.bankOpening, state.opening, "bank");
  bindNumeric(els.cashActual, state.actual, "cash");
  bindNumeric(els.bankActual, state.actual, "bank");

  els.languageSelect.addEventListener("change", () => {
    state.language = els.languageSelect.value;
    applyLanguage();
    saveState();
  });

  els.currencySelect.addEventListener("change", () => {
    state.currency = els.currencySelect.value;
    formatVisibleNumericInputs();
    applyLanguage();
    renderRows();
    recalculate();
    saveState();
  });

  els.addRowBtn.addEventListener("click", () => {
    state.entries.push(emptyRow());
    renderRows();
    saveState();
  });

  els.addFiveRowsBtn.addEventListener("click", () => {
    for (let i = 0; i < 5; i += 1) state.entries.push(emptyRow());
    renderRows();
    saveState();
  });

  els.loadSampleBtn.addEventListener("click", () => {
    state = sampleVndState();
    renderAll();
    saveState();
  });

  els.clearAllBtn.addEventListener("click", () => {
    const t = I18N[state.language] || I18N.en;
    if (!window.confirm(t.confirmClear)) return;
    const keepLang = state.language;
    const keepCurrency = state.currency;
    state = defaultState();
    state.language = keepLang;
    state.currency = keepCurrency;
    renderAll();
    saveState();
  });

  els.exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safePeriod = (state.meta.period || "sheet").replace(/[^a-zA-Z0-9_-]+/g, "-");
    a.href = url;
    a.download = `accounts-sheet-${safePeriod}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  els.importJsonBtn.addEventListener("click", () => {
    els.importFileInput.click();
  });

  els.importFileInput.addEventListener("change", async () => {
    const file = els.importFileInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      state = normalizeState(JSON.parse(text));
      renderAll();
      saveState();
    } catch {
      const t = I18N[state.language] || I18N.en;
      window.alert(t.importError);
    } finally {
      els.importFileInput.value = "";
    }
  });

  els.printBtn.addEventListener("click", () => {
    window.print();
  });

  renderAll();
})();
