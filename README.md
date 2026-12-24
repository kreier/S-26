# S-26

![GitHub License](https://img.shields.io/github/license/kreier/S-26)
![GitHub Release](https://img.shields.io/github/v/release/kreier/S-26)

Recreate the Accounts Sheet to automate the creation.

> **Status:** 2-page static HTML recreation matching the `S-26-VT 9/25` layout (`index.html`, `styles.css`, `app.js`). Open `index.html` directly in any browser or host on GitHub Pages.

## Quick Start

1. Open [index.html](index.html) in a browser (works offline with zero build step).
2. Switch **Language** between `Tiếng Việt` (default) and `English`.
3. Select **Currency**: `VND` (0 decimals, no `.00`), `USD` (2 decimals), or `EUR` (2 decimals).
4. Select **Primary Account** mode: `Tài khoản ngân hàng` (Bank Account) or `Hộp tiền mặt` (Cash Box).
5. Click **Tải dữ liệu mẫu** / **Load Sample** to try synthetic Vietnamese entries (also available in [examples/sample-vnd.json](examples/sample-vnd.json)), or enter your own.
6. Use **Export JSON** / **Import JSON** to save and reload monthly records locally.
7. Click **In / Lưu PDF** / **Print / Save PDF** to export a clean 2-page A4 sheet.

All entries are persisted locally in `localStorage` and never leave your device.

## Motivation

We use this form in Vietnam, and the Vietnamese language has many non-ASCII characters. Editing the regular file with programs like Chrome, Edge, or viewers on iOS and Android leads to rendering artifacts in the final PDF. In practice, the original PDF only works reliably in Adobe Acrobat Reader.

Another reason is the currency format. For Euro and Dollar it makes sense that values have 2 decimal places. However, since 1 Dollar equals approximately 25,000 VND, there are effectively no fractions of a Dong in balancing, yet every entry adds three extra characters: the decimal point and two trailing zeros.

Automating the existing PDF is also difficult in practice. Although the AcroForm fields do have identifiers (such as `902_52_S26Value`), they rely on opaque naming, embedded JavaScript format/keystroke actions, and a separate calculation-order array (`/CO`), making reliable cross-viewer automation fragile.

## Insight to the PDF format

Many parts of the PDF are human-readable. Here is the header of the file:

```pdf
%PDF-1.4
%ÐÕÑ™
1 0 obj
<<
/Author (Watch Tower Bible and Tract Society of Pennsylvania)
/CreationDate (D:20250820151646-04'00')
/ModDate (D:20250820152145-04'00')
/Producer (Acrobat Distiller 25.0 \(Windows\); modified using iTextSharp� 5.5.13.4 �2000-2024 iText Group NV \(AGPL-version\))
/Title (Accounts Sheet   \(English\))
>>
endobj
2 0 obj
<<
/AcroForm <<
/CO [3 0 R 4 0 R 5 0 R 6 0 R 7 0 R 8 0 R 9 0 R 10 0 R 11 0 R 12 0 R 13 0 R 14 0 R 15 0 R 16 0 R 17 0 R 18 0 R
19 0 R 20 0 R 21 0 R 22 0 R 23 0 R 24 0 R 25 0 R]
/Fields [26 0 R 27 0 R 28 0 R 29 0 R 30 0 R 31 0 R 32 0 R 33 0 R 34 0 R 35 0 R 36 0 R 37 0 R 38 0 R 39 0 R 40
```

The four high-byte characters (`> 0x80`) on the second line are intentional per the PDF specification. The replacement characters (`U+FFFD`) in the `/Producer` string occur when Latin-1/Windows-1252 bytes (`®`, `©`) are viewed as UTF-8, rather than indicating a corrupt PDF.

In total there are **535 AcroForm fields** in the PDF, including **23 calculated fields** listed in `/CO`. Here is example object `230`:

```pdf
230 0 obj
<<
/AA <<
/F 1167 0 R
/K 1168 0 R
>>
/AP <<
/N 1169 0 R
>>
/DA (/TiRo 0 Tf 0 g)
/DR <<
/Encoding <<
/PDFDocEncoding 543 0 R
>>
/Font <<
/HeBo 544 0 R
/Helv 545 0 R
/TiRo 546 0 R
/ZaDb 547 0 R
/Arial 548 0 R
/JWKnoll 549 0 R
/SegoeUI 550 0 R
/Webdings 551 0 R
/Arial,Bold 552 0 R
/Jacksonville 553 0 R
/JWKnoll-Medium 554 0 R
>>
>>
/F 132
/Ff 12582912
/FT /Tx
/MK <<
>>
/Q 2
/Rect [359.701 115.917 406.008 130.158]
/Subtype /Widget
/T (902_52_S26Value)
/TU ()
/Type /Annot
/V ()
>>
endobj
```

It is one of 312 `S26Value` fields. Note that `/DA (/TiRo 0 Tf 0 g)` paired with `/PDFDocEncoding` cannot represent most Vietnamese diacritics, which is a primary reason non-Acrobat PDF viewers produce rendering artifacts. The `/AA` dictionary (`/F` format and `/K` keystroke actions) also points to embedded scripts that typically enforce the two-decimal format.

## Implemented Approach

This repository uses a **zero-build static HTML/CSS/JS web app** deployed via GitHub Pages, implementing both pages of the `S-26-VT 9/25` layout:

- **Page 1 (`BẢNG KẾ TOÁN`):** `CÁC KHOẢN THU`, `TÀI KHOẢN CHÍNH`, and `TÀI KHOẢN PHỤ` (`+` / `−`) with dynamic rows (up to/beyond 39 rows) and auto-calculated `TỔNG CỘNG`.
- **Page 2 (`Trang 2`):**
  - `BẢNG ĐỐI CHIẾU SỐ DƯ TÀI KHOẢN CHÍNH` (`Tài khoản ngân hàng` lines 1–9 and `Hộp tiền mặt` lines 1–4).
  - `TÓM TẮT BẢNG KẾ TOÁN` (beginning balance, Page 1 totals, ending balance, and `TỔNG QUỸ HIỆN CÓ VÀO CUỐI THÁNG`).
  - `ĐỐI CHIẾU TÀI KHOẢN PHỤ` (lines 1–8).
- Full UTF-8 Vietnamese rendering using modern system/open fonts (`Inter`, `Noto Sans`, `Noto Serif`, `Segoe UI`, `system-ui`).
- Configurable decimal precision (`0` decimals for VND, `2` decimals for USD/EUR).
- Live reconciliation checks, local JSON import/export, and `localStorage` autosave.
- Clean 2-page A4 `@media print` stylesheet for reliable PDF export across Chrome, Edge, Safari, iOS, and Android.

See [docs/schema.md](docs/schema.md) for the field inventory and JSON schema notes.

## Tests

Run the zero-dependency unit tests (Node.js 22+):

```bash
node --test
```

## GitHub Pages

The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys the repository with Jekyll via `kreier/status-api` to publish `/api/v1/status.json`.

## License & Disclaimer

Code and original templates in this repository are licensed under the [Apache License 2.0](LICENSE).

- Do **not** commit official copyrighted S-26 PDF templates or proprietary fonts (such as `JWKnoll`, `Jacksonville`, `SegoeUI`, or `Arial`).
- Do **not** commit real financial records or personal data; use synthetic sample data only.
