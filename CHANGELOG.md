# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-23

### Added
- Zero-build 2-page static HTML/CSS/JS Accounts Sheet recreation matching the `S-26-VT 9/25` layout (`index.html`, `styles.css`, `app.js`).
  - **Page 1 (`BẢNG KẾ TOÁN`):** Header metadata, dynamic ledger rows (with a **Fill to 39 Rows** button) across `CÁC KHOẢN THU`, `TÀI KHOẢN CHÍNH`, and `TÀI KHOẢN PHỤ` (`+`/`−`), and auto-calculated `TỔNG CỘNG`.
  - **Page 2 (`Trang 2`):** `BẢNG ĐỐI CHIẾU SỐ DƯ TÀI KHOẢN CHÍNH` (Bank Account lines `1`–`9` with dynamic outstanding checks, Cash Box lines `1`–`4`), `TÓM TẮT BẢNG KẾ TOÁN` (with `TỔNG QUỸ HIỆN CÓ VÀO CUỐI THÁNG`), and `ĐỐI CHIẾU TÀI KHOẢN PHỤ` (lines `1`–`8` with dynamic unrecorded withdrawals).
- Full UTF-8 Vietnamese support (default language) with English toggle.
- Configurable currency formatting: `VND` (`0` decimal places, no `.00`), `USD` (`2` decimals), and `EUR` (`2` decimals).
- Live reconciliation checks, `localStorage` autosave, and JSON import/export.
- 2-page A4 `@media print` stylesheet for reliable PDF export across desktop and mobile browsers.
- Synthetic Vietnamese sample data in `examples/sample-vnd.json`.
- Zero-dependency unit tests in `tests/calculations.test.js` using Node's built-in `node:test` runner.
- GitHub Actions workflow `.github/workflows/test.yml` to run `node --test` on Node 22.
- Schema documentation in `docs/schema.md` and minimal Jekyll configuration in `_config.yml`.

### Changed
- Updated `README.md` with Quick Start, implemented approach, tests, GitHub Pages notes, license disclaimer, and clarified PDF/AcroForm technical notes.
- Updated `.gitignore` to separate macOS (`.DS_Store`) from Synology Diskstation (`@eaDir/`, `Thumbs.db`) entries and ignore local `*.pdf` and `data/` files.
- Added a `TODO` comment in `.github/workflows/pages.yml` to pin the reusable workflow to a release tag or commit SHA.
