# S-26 Field Inventory & Schema Notes

This document tracks the structure of the original S-26-VT 9/25 PDF and defines the JSON schema used by the static HTML recreation.

> **Note:** Do not commit official copyrighted PDF templates, proprietary fonts, or real financial records to this repository.

## Known Original PDF Metrics

From the initial inspection documented in [`README.md`](../README.md):

| Metric | Count | Notes |
| --- | ---: | --- |
| Total AcroForm fields | 535 | Referenced from `/AcroForm /Fields` |
| `S26Value` numeric fields | 312 | Example: `/T (902_52_S26Value)` at `/Rect [359.701 115.917 406.008 130.158]` |
| Calculated fields (`/CO`) | 23 | Calculation-order array in object `2 0 obj` |

## Reimplemented 2-Page Structure (`S-26-VT 9/25` layout reference)

### Page 1 — `BẢNG KẾ TOÁN` (`ACCOUNTS SHEET`)
- Header metadata: `groupName`, `city`, `province`, `period`
- Ledger columns: `NGÀY` (`date`), `MÔ TẢ GIAO DỊCH` (`description`), `MÃ` (`code`), plus `+` / `−` for:
  - `CÁC KHOẢN THU` (`receiptsIn`, `receiptsOut`)
  - `TÀI KHOẢN CHÍNH` (`primaryIn`, `primaryOut`)
  - `TÀI KHOẢN PHỤ` (`secondaryIn`, `secondaryOut`)
- Footer row: `TỔNG CỘNG ▸` (6 calculated totals)
- Button to fill up to the standard **39 rows**.

### Page 2 — `BẢNG KẾ TOÁN — Trang 2`
1. **`BẢNG ĐỐI CHIẾU SỐ DƯ TÀI KHOẢN CHÍNH`**
   - **Bank Account (`Tài khoản ngân hàng`)**: lines `1`–`9`, with `4 = 1 + 2 + 3`, `6 = sum(outstandingChecks)`, `9 = 4 - 6 - 7 - 8`.
   - **Cash Box (`Hộp tiền mặt`)**: lines `1`–`4`, with `4 = 1 + 2 + 3`.
2. **`TÓM TẮT BẢNG KẾ TOÁN`**
   - Beginning balance (`opening`), Page 1 `+` / `−`, Ending balance (`beginning + in - out`) for `CÁC KHOẢN THU`, `TÀI KHOẢN CHÍNH`, and `TÀI KHOẢN PHỤ`.
   - `TỔNG QUỸ HIỆN CÓ VÀO CUỐI THÁNG` = sum of all three ending balances.
3. **`ĐỐI CHIẾU TÀI KHOẢN PHỤ`**
   - Lines `1`–`8`, with `4 = 1 + 2 + 3`, `6 = sum(withdrawals)`, `8 = 4 - 6 - 7`.

## JSON Input / Export Schema (`v2`)

Matches [`examples/sample-vnd.json`](../examples/sample-vnd.json):

- `language`: `"vi"` | `"en"`
- `currency`: `"VND"` (`0` decimals) | `"USD"` (`2` decimals) | `"EUR"` (`2` decimals)
- `primaryMode`: `"bank"` | `"cash"`
- `meta`: `{ groupName, city, province, period, summaryMonth, primaryReconDate, secReconDate }`
- `opening`: `{ receipts, primary, secondary }`
- `entries`: array of `{ date, description, code, receiptsIn, receiptsOut, primaryIn, primaryOut, secondaryIn, secondaryOut }`
- `bankRecon`: `{ stmtBalance, depositsInTransit, bankFees, outstandingChecks: [{ ref, amount }], interest, elecContrib }`
- `cashRecon`: `{ inBox, unrecordedExp, advances }`
- `secRecon`: `{ stmtBalance, depositsInTransit, fees, withdrawals: [{ description, amount }], interest }`
