(() => {
  const STORAGE_KEY = "s26_vt_state_v2";
  const DEFAULT_LEDGER_ROWS = 20;
  const FULL_LEDGER_ROWS = 39;
  const DEFAULT_CHECK_ROWS = 7;
  const DEFAULT_SEC_WITHDRAWAL_ROWS = 3;

  const CURRENCIES = {
    VND: { decimals: 0, labelEn: "VND (0 decimals)", labelVi: "VND (0 chữ số thập phân)" },
    USD: { decimals: 2, labelEn: "USD (2 decimals)", labelVi: "USD (2 chữ số thập phân)" },
    EUR: { decimals: 2, labelEn: "EUR (2 decimals)", labelVi: "EUR (2 chữ số thập phân)" }
  };

  const I18N = {
    vi: {
      languageLabel: "Ngôn ngữ",
      currencyLabel: "Tiền tệ",
      primaryModeLabel: "Tài khoản chính",
      modeBank: "Tài khoản ngân hàng",
      modeCash: "Hộp tiền mặt",
      loadSample: "Tải dữ liệu mẫu",
      importJson: "Nhập JSON",
      exportJson: "Xuất JSON",
      clearAll: "Xóa tất cả",
      printPdf: "In / Lưu PDF",
      privacyNote:
        "Bản tái tạo mã nguồn mở hỗ trợ tiếng Việt UTF-8 và định dạng VND không có số thập phân. Toàn bộ dữ liệu được lưu cục bộ trong trình duyệt (localStorage), không tải lên máy chủ.",
      sheetTitle: "BẢNG KẾ TOÁN",
      page2Label: "Trang 2",
      metaGroupLabel: "(Hội thánh hoặc sự kiện)",
      metaCityLabel: "(Thành phố)",
      metaProvinceLabel: "(Tỉnh)",
      metaPeriodLabel: "(Cho hội thánh: tháng và năm; Cho sự kiện: ngày)",
      colDate: "NGÀY",
      colDescription: "MÔ TẢ GIAO DỊCH",
      colCode: "MÃ",
      groupReceipts: "CÁC KHOẢN THU",
      groupPrimary: "TÀI KHOẢN CHÍNH",
      groupSecondary: "TÀI KHOẢN PHỤ",
      groupReceiptsColon: "CÁC KHOẢN THU:",
      groupPrimaryColon: "TÀI KHOẢN CHÍNH:",
      groupSecondaryColon: "TÀI KHOẢN PHỤ:",
      totalsLabel: "TỔNG CỘNG",
      addRow: "+ Thêm dòng",
      addFiveRows: "+ Thêm 5 dòng",
      fillTo39: "Điền đủ 39 dòng",
      addRowSmall: "+ Thêm",
      footerNote: "Bản tái tạo mã nguồn mở (tham khảo bố cục S-26-VT 9/25)",
      primaryReconTitle: "BẢNG ĐỐI CHIẾU SỐ DƯ TÀI KHOẢN CHÍNH",
      dateCompleted: "Ngày hoàn tất:",
      bankTitle: "Tài khoản ngân hàng",
      bankNote: "(CHỈ điền nếu dùng tài khoản với ngân hàng hoặc một cơ quan tương tự làm tài khoản chính).",
      bank1: "1. Số dư cuối kỳ trên bảng sao kê ngân hàng:",
      bank2: "2. Tất cả các khoản tiền gửi vào được ghi trong <em>Bảng kế toán</em> nhưng không có trong sao kê ngân hàng:",
      bank3: "3. Bất cứ khoản phí ngân hàng nào không được ghi trong <em>Bảng kế toán</em>:",
      bank4: "4. Tổng của hàng 1 đến 3:",
      bank5: "5. Tất cả các chi phiếu (séc)/khoản chuyển tiền điện tử được ghi trong <em>Bảng kế toán</em> nhưng chưa được ngân hàng thanh toán:",
      bank5Ref: "Chi phiếu/Xác nhận Số",
      colAmount: "Số tiền",
      bank6: "6. Tổng số chi phiếu/khoản chuyển tiền điện tử chưa được ngân hàng thanh toán [Tổng số tiền được nhập ở hàng 5]:",
      bank7: "7. Bất cứ khoản lãi ngân hàng nào không được ghi trong <em>Bảng kế toán</em>:",
      bank8: "8. Tất cả các khoản đóng góp điện tử không được ghi trong <em>Bảng kế toán</em>:",
      bank9: "9. Số dư ngân hàng sau khi đối chiếu [Lấy hàng 4 trừ hàng 6 đến 8]:",
      bankHint: "(Số tiền nơi hàng 9 nên bằng với số “Tài khoản chính/Số dư cuối kỳ” trong khung “Tóm tắt bảng kế toán”).",
      cashTitle: "Hộp tiền mặt",
      cashNote: "(CHỈ điền nếu dùng một hộp tiền mặt làm tài khoản chính).",
      cash1: "1. Tiền trong hộp:",
      cash2: "2. Các khoản đã chi nhưng chưa được ghi vào <em>Bảng kế toán</em>:",
      cash3: "3. Tiền tạm ứng chưa quyết toán:",
      cash4: "4. Số dư hộp tiền mặt sau khi đối chiếu [Tổng của hàng 1 đến 3]:",
      cashHint: "(Số tiền nơi hàng 4 nên bằng với số “Tài khoản chính/Số dư cuối kỳ” trong khung “Tóm tắt bảng kế toán”).",
      summaryTitle: "TÓM TẮT BẢNG KẾ TOÁN",
      forMonth: "Cho tháng:",
      openingBalance: "Số dư đầu kỳ",
      endingBalance: "Số dư cuối kỳ",
      totalFundsAvailable: "TỔNG QUỸ HIỆN CÓ VÀO CUỐI THÁNG",
      secReconTitle: "ĐỐI CHIẾU TÀI KHOẢN PHỤ",
      sec1: "1. Số dư trên bảng sao kê:",
      sec2: "2. Tất cả các khoản tiền gửi vào được ghi trong <em>Bảng kế toán</em> nhưng không có trong bảng sao kê:",
      sec3: "3. Bất cứ khoản phí nào không được ghi trong <em>Bảng kế toán</em>:",
      sec4: "4. Tổng của hàng 1 đến 3:",
      sec5: "5. Tất cả các khoản rút tiền không có trong bảng sao kê:",
      sec5Desc: "Mô tả",
      sec6: "6. Tổng của các khoản rút tiền không có trong bảng sao kê [Tổng số tiền được nhập cho hàng 5]:",
      sec7: "7. Bất cứ khoản lãi nào không được ghi trong <em>Bảng kế toán</em>:",
      sec8: "8. Số dư sau khi đối chiếu [Lấy hàng 4 trừ hàng 6 và 7]:",
      secHint: "(Số tiền nơi hàng 8 nên bằng với số “Tài khoản phụ /Số dư cuối kỳ” trong khung “Tóm tắt bảng kế toán”).",
      saved: "Đã lưu cục bộ",
      confirmClear: "Xóa toàn bộ dữ liệu và đặt lại cả 2 trang?",
      importError: "Không thể đọc tệp JSON. Vui lòng kiểm tra định dạng.",
      removeRowTitle: "Xóa dòng",
      checkMatched: "Khớp với Tóm tắt",
      checkDiff: "Chênh lệch:"
    },
    en: {
      languageLabel: "Language",
      currencyLabel: "Currency",
      primaryModeLabel: "Primary Account",
      modeBank: "Bank Account",
      modeCash: "Cash Box",
      loadSample: "Load Sample",
      importJson: "Import JSON",
      exportJson: "Export JSON",
      clearAll: "Clear All",
      printPdf: "Print / Save PDF",
      privacyNote:
        "Open-source recreation supporting Vietnamese UTF-8 and integer VND formatting. All data stays in your browser (localStorage) — nothing is uploaded.",
      sheetTitle: "ACCOUNTS SHEET",
      page2Label: "Page 2",
      metaGroupLabel: "(Congregation or Event)",
      metaCityLabel: "(City)",
      metaProvinceLabel: "(State / Province)",
      metaPeriodLabel: "(Congregation: month & year; Event: date)",
      colDate: "DATE",
      colDescription: "TRANSACTION DESCRIPTION",
      colCode: "TC",
      groupReceipts: "RECEIPTS",
      groupPrimary: "PRIMARY ACCOUNT",
      groupSecondary: "SECONDARY ACCOUNT",
      groupReceiptsColon: "RECEIPTS:",
      groupPrimaryColon: "PRIMARY ACCOUNT:",
      groupSecondaryColon: "SECONDARY ACCOUNT:",
      totalsLabel: "TOTALS",
      addRow: "+ Add Row",
      addFiveRows: "+ Add 5 Rows",
      fillTo39: "Fill to 39 Rows",
      addRowSmall: "+ Add",
      footerNote: "Open-source recreation (S-26-VT 9/25 layout reference)",
      primaryReconTitle: "PRIMARY ACCOUNT RECONCILIATION",
      dateCompleted: "Date Completed:",
      bankTitle: "Bank Account",
      bankNote: "(Fill ONLY if using a bank account or similar institution as primary account).",
      bank1: "1. Ending balance on bank statement:",
      bank2: "2. All deposits recorded on <em>Accounts Sheet</em> not shown on bank statement:",
      bank3: "3. Any bank fees not recorded on <em>Accounts Sheet</em>:",
      bank4: "4. Total of lines 1 through 3:",
      bank5: "5. All checks / electronic transfers recorded on <em>Accounts Sheet</em> not yet cleared by bank:",
      bank5Ref: "Check / Conf. #",
      colAmount: "Amount",
      bank6: "6. Total outstanding checks / electronic transfers [Sum of line 5]:",
      bank7: "7. Any bank interest not recorded on <em>Accounts Sheet</em>:",
      bank8: "8. All electronic contributions not recorded on <em>Accounts Sheet</em>:",
      bank9: "9. Reconciled bank balance [Line 4 minus lines 6 through 8]:",
      bankHint: "(Line 9 should equal “Primary Account / Ending balance” in the Accounts Sheet Summary).",
      cashTitle: "Cash Box",
      cashNote: "(Fill ONLY if using a cash box as primary account).",
      cash1: "1. Cash in box:",
      cash2: "2. Expenses paid but not yet recorded on <em>Accounts Sheet</em>:",
      cash3: "3. Unsettled cash advances:",
      cash4: "4. Reconciled cash box balance [Total of lines 1 through 3]:",
      cashHint: "(Line 4 should equal “Primary Account / Ending balance” in the Accounts Sheet Summary).",
      summaryTitle: "ACCOUNTS SHEET SUMMARY",
      forMonth: "For Month:",
      openingBalance: "Beginning balance",
      endingBalance: "Ending balance",
      totalFundsAvailable: "TOTAL FUNDS AVAILABLE AT END OF MONTH",
      secReconTitle: "SECONDARY ACCOUNT RECONCILIATION",
      sec1: "1. Balance on statement:",
      sec2: "2. All deposits recorded on <em>Accounts Sheet</em> not shown on statement:",
      sec3: "3. Any fees not recorded on <em>Accounts Sheet</em>:",
      sec4: "4. Total of lines 1 through 3:",
      sec5: "5. All withdrawals not shown on statement:",
      sec5Desc: "Description",
      sec6: "6. Total withdrawals not shown on statement [Sum of line 5]:",
      sec7: "7. Any interest not recorded on <em>Accounts Sheet</em>:",
      sec8: "8. Reconciled balance [Line 4 minus lines 6 and 7]:",
      secHint: "(Line 8 should equal “Secondary Account / Ending balance” in the Accounts Sheet Summary).",
      saved: "Saved locally",
      confirmClear: "Clear all entries and reset both pages?",
      importError: "Could not import JSON file. Please check the file format.",
      removeRowTitle: "Remove row",
      checkMatched: "Matches Summary",
      checkDiff: "Difference:"
    }
  };

  function emptyEntry() {
    return {
      date: "",
      description: "",
      code: "",
      receiptsIn: "",
      receiptsOut: "",
      primaryIn: "",
      primaryOut: "",
      secondaryIn: "",
      secondaryOut: ""
    };
  }

  function emptyCheck() {
    return { ref: "", amount: "" };
  }

  function emptyWithdrawal() {
    return { description: "", amount: "" };
  }

  function defaultState() {
    return {
      language: "vi",
      currency: "VND",
      primaryMode: "bank",
      meta: {
        groupName: "",
        city: "",
        province: "",
        period: "",
        summaryMonth: "",
        primaryReconDate: "",
        secReconDate: ""
      },
      opening: {
        receipts: "",
        primary: "",
        secondary: ""
      },
      entries: Array.from({ length: DEFAULT_LEDGER_ROWS }, emptyEntry),
      bankRecon: {
        stmtBalance: "",
        depositsInTransit: "",
        bankFees: "",
        outstandingChecks: Array.from({ length: DEFAULT_CHECK_ROWS }, emptyCheck),
        interest: "",
        elecContrib: ""
      },
      cashRecon: {
        inBox: "",
        unrecordedExp: "",
        advances: ""
      },
      secRecon: {
        stmtBalance: "",
        depositsInTransit: "",
        fees: "",
        withdrawals: Array.from({ length: DEFAULT_SEC_WITHDRAWAL_ROWS }, emptyWithdrawal),
        interest: ""
      }
    };
  }

  function sampleVndState() {
    return {
      language: "vi",
      currency: "VND",
      primaryMode: "bank",
      meta: {
        groupName: "Hội thánh Mẫu (Dữ liệu giả lập)",
        city: "TP. Hồ Chí Minh",
        province: "TP. Hồ Chí Minh",
        period: "12 / 2026",
        summaryMonth: "12 / 2026",
        primaryReconDate: "31/12/2026",
        secReconDate: "31/12/2026"
      },
      opening: {
        receipts: "0",
        primary: "18400000",
        secondary: "5000000"
      },
      entries: [
        { date: "02/12", description: "Đóng góp tuần 1 (hộp đóng góp)", code: "C", receiptsIn: "1450000", receiptsOut: "", primaryIn: "", primaryOut: "", secondaryIn: "", secondaryOut: "" },
        { date: "02/12", description: "Nộp tiền đóng góp vào tài khoản chính", code: "D", receiptsIn: "", receiptsOut: "1450000", primaryIn: "1450000", primaryOut: "", secondaryIn: "", secondaryOut: "" },
        { date: "05/12", description: "Thanh toán tiền điện và nước sinh hoạt", code: "E", receiptsIn: "", receiptsOut: "", primaryIn: "", primaryOut: "1350000", secondaryIn: "", secondaryOut: "" },
        { date: "09/12", description: "Đóng góp tuần 2 (chuyển khoản)", code: "CE", receiptsIn: "", receiptsOut: "", primaryIn: "2000000", primaryOut: "", secondaryIn: "", secondaryOut: "" },
        { date: "14/12", description: "Văn phòng phẩm và in ấn tài liệu", code: "E", receiptsIn: "", receiptsOut: "", primaryIn: "", primaryOut: "380000", secondaryIn: "", secondaryOut: "" },
        { date: "18/12", description: "Chuyển sang tài khoản phụ dự phòng", code: "T", receiptsIn: "", receiptsOut: "", primaryIn: "", primaryOut: "1000000", secondaryIn: "1000000", secondaryOut: "" },
        { date: "21/12", description: "Đóng góp tuần 3", code: "C", receiptsIn: "750000", receiptsOut: "", primaryIn: "", primaryOut: "", secondaryIn: "", secondaryOut: "" },
        { date: "21/12", description: "Nộp tiền đóng góp vào tài khoản chính", code: "D", receiptsIn: "", receiptsOut: "750000", primaryIn: "750000", primaryOut: "", secondaryIn: "", secondaryOut: "" },
        { date: "26/12", description: "Chi phiếu bảo trì thiết bị âm thanh", code: "E", receiptsIn: "", receiptsOut: "", primaryIn: "", primaryOut: "2400000", secondaryIn: "", secondaryOut: "" }
      ],
      bankRecon: {
        stmtBalance: "19120000",
        depositsInTransit: "750000",
        bankFees: "0",
        outstandingChecks: [
          { ref: "CK-102", amount: "2400000" },
          emptyCheck(),
          emptyCheck()
        ],
        interest: "0",
        elecContrib: "0"
      },
      cashRecon: {
        inBox: "",
        unrecordedExp: "",
        advances: ""
      },
      secRecon: {
        stmtBalance: "6000000",
        depositsInTransit: "0",
        fees: "0",
        withdrawals: [emptyWithdrawal(), emptyWithdrawal(), emptyWithdrawal()],
        interest: "0"
      }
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
    const checks = Array.isArray(raw.bankRecon?.outstandingChecks) && raw.bankRecon.outstandingChecks.length > 0
      ? raw.bankRecon.outstandingChecks.map((c) => ({ ref: String(c?.ref ?? ""), amount: String(c?.amount ?? "") }))
      : base.bankRecon.outstandingChecks;
    const withdrawals = Array.isArray(raw.secRecon?.withdrawals) && raw.secRecon.withdrawals.length > 0
      ? raw.secRecon.withdrawals.map((w) => ({ description: String(w?.description ?? ""), amount: String(w?.amount ?? "") }))
      : base.secRecon.withdrawals;

    return {
      language: raw.language === "en" ? "en" : "vi",
      currency: CURRENCIES[raw.currency] ? raw.currency : "VND",
      primaryMode: raw.primaryMode === "cash" ? "cash" : "bank",
      meta: {
        groupName: String(raw.meta?.groupName ?? ""),
        city: String(raw.meta?.city ?? ""),
        province: String(raw.meta?.province ?? ""),
        period: String(raw.meta?.period ?? ""),
        summaryMonth: String(raw.meta?.summaryMonth ?? ""),
        primaryReconDate: String(raw.meta?.primaryReconDate ?? ""),
        secReconDate: String(raw.meta?.secReconDate ?? "")
      },
      opening: {
        receipts: String(raw.opening?.receipts ?? ""),
        primary: String(raw.opening?.primary ?? ""),
        secondary: String(raw.opening?.secondary ?? "")
      },
      entries: Array.isArray(raw.entries) && raw.entries.length > 0
        ? raw.entries.map((r) => ({
            date: String(r?.date ?? ""),
            description: String(r?.description ?? ""),
            code: String(r?.code ?? ""),
            receiptsIn: String(r?.receiptsIn ?? ""),
            receiptsOut: String(r?.receiptsOut ?? ""),
            primaryIn: String(r?.primaryIn ?? ""),
            primaryOut: String(r?.primaryOut ?? ""),
            secondaryIn: String(r?.secondaryIn ?? ""),
            secondaryOut: String(r?.secondaryOut ?? "")
          }))
        : base.entries,
      bankRecon: {
        stmtBalance: String(raw.bankRecon?.stmtBalance ?? ""),
        depositsInTransit: String(raw.bankRecon?.depositsInTransit ?? ""),
        bankFees: String(raw.bankRecon?.bankFees ?? ""),
        outstandingChecks: checks,
        interest: String(raw.bankRecon?.interest ?? ""),
        elecContrib: String(raw.bankRecon?.elecContrib ?? "")
      },
      cashRecon: {
        inBox: String(raw.cashRecon?.inBox ?? ""),
        unrecordedExp: String(raw.cashRecon?.unrecordedExp ?? ""),
        advances: String(raw.cashRecon?.advances ?? "")
      },
      secRecon: {
        stmtBalance: String(raw.secRecon?.stmtBalance ?? ""),
        depositsInTransit: String(raw.secRecon?.depositsInTransit ?? ""),
        fees: String(raw.secRecon?.fees ?? ""),
        withdrawals,
        interest: String(raw.secRecon?.interest ?? "")
      }
    };
  }

  function computeTotals(currentState) {
    let receiptsIn = 0;
    let receiptsOut = 0;
    let primaryIn = 0;
    let primaryOut = 0;
    let secondaryIn = 0;
    let secondaryOut = 0;

    for (const row of currentState.entries || []) {
      receiptsIn += parseAmount(row.receiptsIn);
      receiptsOut += parseAmount(row.receiptsOut);
      primaryIn += parseAmount(row.primaryIn);
      primaryOut += parseAmount(row.primaryOut);
      secondaryIn += parseAmount(row.secondaryIn);
      secondaryOut += parseAmount(row.secondaryOut);
    }

    const openReceipts = parseAmount(currentState.opening?.receipts);
    const openPrimary = parseAmount(currentState.opening?.primary);
    const openSecondary = parseAmount(currentState.opening?.secondary);

    const endReceipts = openReceipts + receiptsIn - receiptsOut;
    const endPrimary = openPrimary + primaryIn - primaryOut;
    const endSecondary = openSecondary + secondaryIn - secondaryOut;
    const totalFundsAvailable = endReceipts + endPrimary + endSecondary;

    // Bank Reconciliation (Primary Account)
    const bank1 = parseAmount(currentState.bankRecon?.stmtBalance);
    const bank2 = parseAmount(currentState.bankRecon?.depositsInTransit);
    const bank3 = parseAmount(currentState.bankRecon?.bankFees);
    const bank4 = bank1 + bank2 + bank3;
    const bank6 = (currentState.bankRecon?.outstandingChecks || []).reduce(
      (sum, c) => sum + parseAmount(c.amount),
      0
    );
    const bank7 = parseAmount(currentState.bankRecon?.interest);
    const bank8 = parseAmount(currentState.bankRecon?.elecContrib);
    const bank9 = bank4 - bank6 - bank7 - bank8;

    // Cash Box Reconciliation (Primary Account)
    const cash1 = parseAmount(currentState.cashRecon?.inBox);
    const cash2 = parseAmount(currentState.cashRecon?.unrecordedExp);
    const cash3 = parseAmount(currentState.cashRecon?.advances);
    const cash4 = cash1 + cash2 + cash3;

    // Secondary Account Reconciliation
    const sec1 = parseAmount(currentState.secRecon?.stmtBalance);
    const sec2 = parseAmount(currentState.secRecon?.depositsInTransit);
    const sec3 = parseAmount(currentState.secRecon?.fees);
    const sec4 = sec1 + sec2 + sec3;
    const sec6 = (currentState.secRecon?.withdrawals || []).reduce(
      (sum, w) => sum + parseAmount(w.amount),
      0
    );
    const sec7 = parseAmount(currentState.secRecon?.interest);
    const sec8 = sec4 - sec6 - sec7;

    return {
      receiptsIn,
      receiptsOut,
      primaryIn,
      primaryOut,
      secondaryIn,
      secondaryOut,
      openReceipts,
      openPrimary,
      openSecondary,
      endReceipts,
      endPrimary,
      endSecondary,
      totalFundsAvailable,
      bank1,
      bank2,
      bank3,
      bank4,
      bank6,
      bank7,
      bank8,
      bank9,
      bankDiff: bank9 - endPrimary,
      cash1,
      cash2,
      cash3,
      cash4,
      cashDiff: cash4 - endPrimary,
      sec1,
      sec2,
      sec3,
      sec4,
      sec6,
      sec7,
      sec8,
      secDiff: sec8 - endSecondary
    };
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

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultState();
      return normalizeState(JSON.parse(saved));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let saveTimer = null;

  const $ = (id) => document.getElementById(id);

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const t = I18N[state.language] || I18N.vi;
      $("saveStatus").textContent = t.saved;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        $("saveStatus").textContent = "";
      }, 1500);
    } catch {
      // Ignore storage errors (private browsing / quota).
    }
  }

  function applyLanguage() {
    const lang = state.language;
    const t = I18N[lang] || I18N.vi;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (t[key]) node.innerHTML = t[key];
    });
    const c = CURRENCIES[state.currency] || CURRENCIES.VND;
    $("currencyIndicator").textContent = lang === "vi" ? c.labelVi : c.labelEn;
    document.querySelectorAll(".btn-remove-row").forEach((btn) => {
      btn.title = t.removeRowTitle;
    });
  }

  function applyPrimaryMode() {
    const isBank = state.primaryMode === "bank";
    $("bankReconCol").classList.toggle("recon-col-inactive", !isBank);
    $("cashReconCol").classList.toggle("recon-col-inactive", isBank);
  }

  function setCheckBadge(id, diff, active) {
    const el = $(id);
    if (!active) {
      el.textContent = "";
      el.className = "recon-check no-print";
      return;
    }
    const t = I18N[state.language] || I18N.vi;
    const decimals = (CURRENCIES[state.currency] || CURRENCIES.VND).decimals;
    const isZero = Math.abs(diff) < (decimals === 0 ? 0.5 : 0.005);
    if (isZero) {
      el.textContent = `✓ ${t.checkMatched}`;
      el.className = "recon-check no-print check-ok";
    } else {
      el.textContent = `⚠ ${t.checkDiff} ${formatAmount(diff, state.currency)}`;
      el.className = "recon-check no-print check-diff";
    }
  }

  function recalculate() {
    const r = computeTotals(state);
    const fmt = (n) => formatAmount(n, state.currency);

    // Page 1 totals
    $("totReceiptsIn").textContent = fmt(r.receiptsIn);
    $("totReceiptsOut").textContent = fmt(r.receiptsOut);
    $("totPrimaryIn").textContent = fmt(r.primaryIn);
    $("totPrimaryOut").textContent = fmt(r.primaryOut);
    $("totSecondaryIn").textContent = fmt(r.secondaryIn);
    $("totSecondaryOut").textContent = fmt(r.secondaryOut);

    // Summary box
    $("sumReceiptsIn").textContent = fmt(r.receiptsIn);
    $("sumReceiptsOut").textContent = fmt(r.receiptsOut);
    $("endReceipts").textContent = fmt(r.endReceipts);

    $("sumPrimaryIn").textContent = fmt(r.primaryIn);
    $("sumPrimaryOut").textContent = fmt(r.primaryOut);
    $("endPrimary").textContent = fmt(r.endPrimary);

    $("sumSecondaryIn").textContent = fmt(r.secondaryIn);
    $("sumSecondaryOut").textContent = fmt(r.secondaryOut);
    $("endSecondary").textContent = fmt(r.endSecondary);

    $("totalFundsAvailable").textContent = fmt(r.totalFundsAvailable);

    // Bank reconciliation
    $("bank4Subtotal").textContent = fmt(r.bank4);
    $("bank6OutstandingTotal").textContent = fmt(r.bank6);
    $("bank9Reconciled").textContent = fmt(r.bank9);
    setCheckBadge("bankCheckStatus", r.bankDiff, state.primaryMode === "bank");

    // Cash box reconciliation
    $("cash4Reconciled").textContent = fmt(r.cash4);
    setCheckBadge("cashCheckStatus", r.cashDiff, state.primaryMode === "cash");

    // Secondary reconciliation
    $("sec4Subtotal").textContent = fmt(r.sec4);
    $("sec6WithdrawalsTotal").textContent = fmt(r.sec6);
    $("sec8Reconciled").textContent = fmt(r.sec8);
    setCheckBadge("secCheckStatus", r.secDiff, true);
  }

  function formatIfNonEmpty(value) {
    return String(value ?? "").trim() === ""
      ? ""
      : formatAmount(parseAmount(value), state.currency);
  }

  function makeCellInput(value, className, isNum, onInput, onBlurFormat) {
    const input = document.createElement("input");
    input.type = "text";
    if (isNum) input.inputMode = "decimal";
    input.className = className;
    input.value = value;
    input.addEventListener("input", () => onInput(input.value));
    if (isNum && onBlurFormat) {
      input.addEventListener("blur", () => {
        const formatted = formatIfNonEmpty(input.value);
        input.value = formatted;
        onBlurFormat(formatted);
      });
    }
    return input;
  }

  function renderEntries() {
    const body = $("entriesBody");
    body.innerHTML = "";
    const t = I18N[state.language] || I18N.vi;

    state.entries.forEach((row, index) => {
      const tr = document.createElement("tr");
      const textFields = [
        ["date", "cell-input"],
        ["description", "cell-input"],
        ["code", "cell-input cell-code"]
      ];
      for (const [field, cls] of textFields) {
        const td = document.createElement("td");
        td.appendChild(
          makeCellInput(row[field], cls, false, (val) => {
            state.entries[index][field] = val;
            saveState();
          })
        );
        tr.appendChild(td);
      }

      const numFields = [
        "receiptsIn",
        "receiptsOut",
        "primaryIn",
        "primaryOut",
        "secondaryIn",
        "secondaryOut"
      ];
      for (const field of numFields) {
        const td = document.createElement("td");
        td.appendChild(
          makeCellInput(
            row[field],
            "num-input",
            true,
            (val) => {
              state.entries[index][field] = val;
              recalculate();
              saveState();
            },
            (formatted) => {
              state.entries[index][field] = formatted;
              saveState();
            }
          )
        );
        tr.appendChild(td);
      }

      const actTd = document.createElement("td");
      actTd.className = "no-print";
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove-row";
      removeBtn.textContent = "×";
      removeBtn.title = t.removeRowTitle;
      removeBtn.addEventListener("click", () => {
        state.entries.splice(index, 1);
        if (state.entries.length === 0) state.entries.push(emptyEntry());
        renderEntries();
        recalculate();
        saveState();
      });
      actTd.appendChild(removeBtn);
      tr.appendChild(actTd);

      body.appendChild(tr);
    });
  }

  function renderMiniList(bodyId, list, textKey, emptyFactory) {
    const body = $(bodyId);
    body.innerHTML = "";
    const t = I18N[state.language] || I18N.vi;

    list.forEach((item, index) => {
      const tr = document.createElement("tr");

      const tdText = document.createElement("td");
      tdText.appendChild(
        makeCellInput(item[textKey], "cell-input", false, (val) => {
          list[index][textKey] = val;
          saveState();
        })
      );
      tr.appendChild(tdText);

      const tdAmt = document.createElement("td");
      tdAmt.appendChild(
        makeCellInput(
          item.amount,
          "num-input",
          true,
          (val) => {
            list[index].amount = val;
            recalculate();
            saveState();
          },
          (formatted) => {
            list[index].amount = formatted;
            saveState();
          }
        )
      );
      tr.appendChild(tdAmt);

      const actTd = document.createElement("td");
      actTd.className = "no-print";
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove-row";
      removeBtn.textContent = "×";
      removeBtn.title = t.removeRowTitle;
      removeBtn.addEventListener("click", () => {
        list.splice(index, 1);
        if (list.length === 0) list.push(emptyFactory());
        renderMiniList(bodyId, list, textKey, emptyFactory);
        recalculate();
        saveState();
      });
      actTd.appendChild(removeBtn);
      tr.appendChild(actTd);

      body.appendChild(tr);
    });
  }

  function formatAllNumericValues() {
    for (const key of ["receipts", "primary", "secondary"]) {
      state.opening[key] = formatIfNonEmpty(state.opening[key]);
    }
    for (const row of state.entries) {
      for (const f of ["receiptsIn", "receiptsOut", "primaryIn", "primaryOut", "secondaryIn", "secondaryOut"]) {
        row[f] = formatIfNonEmpty(row[f]);
      }
    }
    for (const key of ["stmtBalance", "depositsInTransit", "bankFees", "interest", "elecContrib"]) {
      state.bankRecon[key] = formatIfNonEmpty(state.bankRecon[key]);
    }
    for (const c of state.bankRecon.outstandingChecks) {
      c.amount = formatIfNonEmpty(c.amount);
    }
    for (const key of ["inBox", "unrecordedExp", "advances"]) {
      state.cashRecon[key] = formatIfNonEmpty(state.cashRecon[key]);
    }
    for (const key of ["stmtBalance", "depositsInTransit", "fees", "interest"]) {
      state.secRecon[key] = formatIfNonEmpty(state.secRecon[key]);
    }
    for (const w of state.secRecon.withdrawals) {
      w.amount = formatIfNonEmpty(w.amount);
    }
  }

  const staticMetaBindings = [
    ["metaGroupName", "groupName"],
    ["metaCity", "city"],
    ["metaProvince", "province"],
    ["metaPeriod", "period"],
    ["summaryForMonth", "summaryMonth"],
    ["primaryReconDate", "primaryReconDate"],
    ["secReconDate", "secReconDate"]
  ];

  const staticNumBindings = [
    ["openReceipts", () => state.opening, "receipts"],
    ["openPrimary", () => state.opening, "primary"],
    ["openSecondary", () => state.opening, "secondary"],
    ["bank1StmtBalance", () => state.bankRecon, "stmtBalance"],
    ["bank2DepositsInTransit", () => state.bankRecon, "depositsInTransit"],
    ["bank3BankFees", () => state.bankRecon, "bankFees"],
    ["bank7Interest", () => state.bankRecon, "interest"],
    ["bank8ElecContrib", () => state.bankRecon, "elecContrib"],
    ["cash1InBox", () => state.cashRecon, "inBox"],
    ["cash2UnrecordedExp", () => state.cashRecon, "unrecordedExp"],
    ["cash3Advances", () => state.cashRecon, "advances"],
    ["sec1StmtBalance", () => state.secRecon, "stmtBalance"],
    ["sec2DepositsInTransit", () => state.secRecon, "depositsInTransit"],
    ["sec3Fees", () => state.secRecon, "fees"],
    ["sec7Interest", () => state.secRecon, "interest"]
  ];

  function renderAll() {
    $("languageSelect").value = state.language;
    $("currencySelect").value = state.currency;
    $("primaryModeSelect").value = state.primaryMode;
    formatAllNumericValues();

    for (const [id, key] of staticMetaBindings) {
      $(id).value = state.meta[key];
    }
    for (const [id, getObj, key] of staticNumBindings) {
      $(id).value = getObj()[key];
    }

    applyLanguage();
    applyPrimaryMode();
    renderEntries();
    renderMiniList("outstandingChecksBody", state.bankRecon.outstandingChecks, "ref", emptyCheck);
    renderMiniList("secWithdrawalsBody", state.secRecon.withdrawals, "description", emptyWithdrawal);
    recalculate();
  }

  for (const [id, key] of staticMetaBindings) {
    $(id).addEventListener("input", () => {
      state.meta[key] = $(id).value;
      saveState();
    });
  }

  for (const [id, getObj, key] of staticNumBindings) {
    const el = $(id);
    el.addEventListener("input", () => {
      getObj()[key] = el.value;
      recalculate();
      saveState();
    });
    el.addEventListener("blur", () => {
      const formatted = formatIfNonEmpty(el.value);
      el.value = formatted;
      getObj()[key] = formatted;
      saveState();
    });
  }

  $("languageSelect").addEventListener("change", () => {
    state.language = $("languageSelect").value;
    applyLanguage();
    recalculate();
    saveState();
  });

  $("currencySelect").addEventListener("change", () => {
    state.currency = $("currencySelect").value;
    renderAll();
    saveState();
  });

  $("primaryModeSelect").addEventListener("change", () => {
    state.primaryMode = $("primaryModeSelect").value;
    applyPrimaryMode();
    recalculate();
    saveState();
  });

  $("addRowBtn").addEventListener("click", () => {
    state.entries.push(emptyEntry());
    renderEntries();
    saveState();
  });

  $("addFiveRowsBtn").addEventListener("click", () => {
    for (let i = 0; i < 5; i += 1) state.entries.push(emptyEntry());
    renderEntries();
    saveState();
  });

  $("fillTo39Btn").addEventListener("click", () => {
    while (state.entries.length < FULL_LEDGER_ROWS) state.entries.push(emptyEntry());
    renderEntries();
    saveState();
  });

  $("addCheckBtn").addEventListener("click", () => {
    state.bankRecon.outstandingChecks.push(emptyCheck());
    renderMiniList("outstandingChecksBody", state.bankRecon.outstandingChecks, "ref", emptyCheck);
    saveState();
  });

  $("addSecWithdrawalBtn").addEventListener("click", () => {
    state.secRecon.withdrawals.push(emptyWithdrawal());
    renderMiniList("secWithdrawalsBody", state.secRecon.withdrawals, "description", emptyWithdrawal);
    saveState();
  });

  $("loadSampleBtn").addEventListener("click", () => {
    state = sampleVndState();
    renderAll();
    saveState();
  });

  $("clearAllBtn").addEventListener("click", () => {
    const t = I18N[state.language] || I18N.vi;
    if (!window.confirm(t.confirmClear)) return;
    const keepLang = state.language;
    const keepCurrency = state.currency;
    const keepMode = state.primaryMode;
    state = defaultState();
    state.language = keepLang;
    state.currency = keepCurrency;
    state.primaryMode = keepMode;
    renderAll();
    saveState();
  });

  $("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safePeriod = (state.meta.period || "sheet").replace(/[^a-zA-Z0-9_-]+/g, "-");
    a.href = url;
    a.download = `s26-accounts-sheet-${safePeriod}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importJsonBtn").addEventListener("click", () => {
    $("importFileInput").click();
  });

  $("importFileInput").addEventListener("change", async () => {
    const file = $("importFileInput").files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      state = normalizeState(JSON.parse(text));
      renderAll();
      saveState();
    } catch {
      const t = I18N[state.language] || I18N.vi;
      window.alert(t.importError);
    } finally {
      $("importFileInput").value = "";
    }
  });

  $("printBtn").addEventListener("click", () => {
    window.print();
  });

  renderAll();
})();
