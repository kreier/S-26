# S-26 Field Inventory & Schema Notes

This document tracks the structure of the original S-26 PDF and defines the target data model for an automated generator.

> **Note:** Do not commit official copyrighted PDF templates, proprietary fonts, or real financial records to this repository.

## Known Original PDF Metrics

From the initial inspection documented in [`README.md`](../README.md):

| Metric | Count | Notes |
| --- | ---: | --- |
| Total AcroForm fields | 535 | Referenced from `/AcroForm /Fields` |
| `S26Value` numeric fields | 312 | Example: `/T (902_52_S26Value)` at `/Rect [359.701 115.917 406.008 130.158]` |
| Calculated fields (`/CO`) | 23 | Calculation-order array in object `2 0 obj` |

## Formatting Requirements

- **Encoding & Fonts:** Full UTF-8 support with an open Vietnamese-capable font (e.g., Inter, Noto Sans, or Source Sans 3) to avoid rendering artifacts outside Adobe Acrobat Reader.
- **Currency Formatting:** Configurable decimal places:
  - `0` decimal places for VND (integer Dong with thousands separators, no trailing `.00`).
  - `2` decimal places for currencies such as USD/EUR.

## JSON Input / Export Schema (Static HTML App)

The static app in [`index.html`](../index.html) imports and exports JSON matching [`examples/sample-vnd.json`](../examples/sample-vnd.json):

- `language`: `"en"` | `"vi"`
- `currency`: `"VND"` (`0` decimals) | `"USD"` (`2` decimals) | `"EUR"` (`2` decimals)
- `meta`: `{ groupName, location, period, sheetNumber, notes }`
- `opening`: `{ cash, bank }` (string-encoded numbers)
- `actual`: `{ cash, bank }` (counted cash / bank statement balance)
- `entries`: array of `{ date, description, ref, cashIn, cashOut, bankIn, bankOut }`

## Next Steps to Complete the Schema

- [x] Define a JSON input schema for monthly entries (static HTML MVP).
- [x] Add synthetic VND sample data under `examples/` ([`examples/sample-vnd.json`](../examples/sample-vnd.json)).
- [ ] Map all 535 AcroForm field names (`/T`) and `/Rect` positions if strict parity with the legacy PDF layout is needed.
- [ ] Document the exact formulas for all 23 `/CO` calculated fields.
