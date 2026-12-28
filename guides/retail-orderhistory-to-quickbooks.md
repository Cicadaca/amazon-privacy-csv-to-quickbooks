# How to Import Amazon's `Retail.OrderHistory.1.csv` into QuickBooks Online (2026 Field Mapping, Excel Formulas & Error Fixes)

When Amazon retired the old consumer **Order History Reports** button for personal accounts, the official free replacement became **Amazon Privacy Central** (*Your Account -> Request Your Data -> Your Orders*). After waiting 1 to 5 days, Amazon emails a ZIP archive containing `Retail.OrderHistory.1.csv`.

If you try to upload `Retail.OrderHistory.1.csv` straight into QuickBooks Online (**Gear Icon -> Import Data -> Bank Data**), QuickBooks will either **reject the file with an upload error** or **import your expenses backward as positive income**.

Here is the exact field-by-field breakdown of why `Retail.OrderHistory.1.csv` fails in QuickBooks Online, the exact 27-column to 4-column mapping table, copy-paste Excel/Google Sheets formulas to fix it manually, and a free zero-upload browser tool if you want to skip manual spreadsheet cleanup.

---

## Why QuickBooks Online Rejects Raw `Retail.OrderHistory.1.csv` (5 Specific Failure Causes)

| Failure in Raw `Retail.OrderHistory.1.csv` | What QuickBooks Online Expects | What Goes Wrong If You Skip Fixing It |
| :--- | :--- | :--- |
| **`Order Date` is ISO-8601 UTC** (e.g., `2026-03-14T18:22:11Z`) | Clean date format **`MM/DD/YYYY`** (e.g., `03/14/2026`) | QBO throws *"File upload failed"* or *"Invalid date format"* |
| **`Total Owed` is positive** (e.g., `129.99`) | **Negative** numbers for credit card / bank expenses (`-129.99`) | Expenses import backward as deposits/income |
| **27+ columns & 1 row per item** (multi-item orders split across multiple rows) | Strict **3-column or 4-column** CSV (`Date,Description,Amount` or `Date,Description,Amount,Memo`) | Multi-item orders create fragmented rows that don't match bank totals |
| **`Order Status` includes `Cancelled` rows** | Completed/charged transactions only | Cancelled orders inflate your Schedule-C deductions |
| **Formula-unsafe product titles** (rare titles starting with `=`, `+`, `-`, `@`) | Plain sanitized strings | Excel/Sheets corrupts cells or triggers formula warnings |

---

## Exact Column Mapping: `Retail.OrderHistory.1.csv` -> QuickBooks Online 4-Column CSV

QuickBooks Online's manual transaction uploader works cleanest with a 4-column CSV header: `Date,Description,Amount,Memo`.

| Raw Amazon Column (`Retail.OrderHistory.1.csv`) | Target QBO Column | Required Transformation |
| :--- | :--- | :--- |
| `Order Date` | `Date` | Strip `T...Z` timestamp and convert `YYYY-MM-DD` -> `MM/DD/YYYY` |
| `Product Name` + `Quantity` | `Description` | Prefix `Amazon.com - `, combine multi-item rows sharing the same `Order ID`, append `(x2)` when `Quantity > 1`, trim to <= 140 chars |
| `Total Owed` | `Amount` | Sum across all non-cancelled rows sharing the same `Order ID`, strip currency symbols, and negate (`-129.99`) |
| `Order ID`, `Unit Price Tax`, `Payment Instrument Type` | `Memo` | Combine into audit-ready memo: `Order 113-... | Tax: $9.42 | Visa - 4242` |
| `Order Status` | *(Filter only)* | Exclude any row where `Order Status` contains `Cancel` |

---

## Manual Fix: Copy-Paste Excel / Google Sheets Formulas

If you prefer cleaning `Retail.OrderHistory.1.csv` yourself in Excel or Google Sheets (assuming `Order Date` is in `C2`, `Total Owed` is in `J2`, `Order Status` is in `H2`, and `Product Name` is in `X2` — adjust column letters to match your file's header row):

1. **Filter out cancelled orders first**: Turn on AutoFilter and exclude any row where `Order Status` contains `Cancelled`.
2. **Convert ISO UTC `Order Date` (`2026-03-14T18:22:11Z`) to QBO `MM/DD/YYYY`**:
   ```excel
   =TEXT(DATE(LEFT(C2,4), MID(C2,6,2), MID(C2,9,2)), "mm/dd/yyyy")
   ```
3. **Flip positive `Total Owed` into negative QBO expense amount**:
   ```excel
   =-ABS(VALUE(SUBSTITUTE(SUBSTITUTE(J2,"$",""),",","")))
   ```
4. **Build a clean QBO Description**:
   ```excel
   ="Amazon.com - " & LEFT(X2, 125)
   ```
5. **Group multi-item orders by `Order ID`** using a Pivot Table (Rows = `Order ID`, Values = Sum of negative `Amount`) so multi-item orders match single card charges, then save a new 4-column CSV (`Date,Description,Amount,Memo`) and upload via **QBO -> Transactions -> Bank transactions -> Upload from file**.

---

## Automated Free Option: ReceiptPack's Free Local Amazon CSV to QuickBooks Converter (Zero Upload, MIT Open-Source)

If you don't want to wrestle with Excel Pivot Tables and ISO date formulas, you can use **ReceiptPack's Free Local Amazon CSV to QuickBooks Converter** (full disclosure: I built and open-sourced this MIT utility specifically for `Retail.OrderHistory.1.csv` and `Digital-Ordering.1.csv`). It runs the exact rules above (`parseCsv`, `normalizeOrderDate`, `Order Status` cancellation filter, `Order ID` grouping, negative sign conversion, and CSV formula-injection sanitization) **strictly inside your browser or Node.js CLI — zero files ever leave your computer and zero analytics scripts run on the converter page**:

- **Instant Hosted Browser Tool (drag & drop `Retail.OrderHistory.1.csv` or `Digital-Ordering.1.csv`, works offline)**: [https://receiptpack-amazon.vercel.app/amazon-csv-to-quickbooks-converter](https://receiptpack-amazon.vercel.app/amazon-csv-to-quickbooks-converter)
- **GitHub MIT Source + Node.js CLI (`node cli.mjs --in Retail.OrderHistory.1.csv --year 2026 --out-dir ./out`)**: [https://github.com/Cicadaca/amazon-privacy-csv-to-quickbooks](https://github.com/Cicadaca/amazon-privacy-csv-to-quickbooks)

It outputs three ready-to-use files locally in one click (with Year filtering and Business vs. Personal checkboxes):
1. `Amazon-QuickBooks-4Col.csv` (exact 4-column QBO Banking upload format)
2. `Amazon-QuickBooks-3Col.csv` (3-column QBO fallback format)
3. `Amazon-ScheduleC-Orders.csv` (grouped order ledger with sales tax, payment method, and suggested IRS Schedule-C category)

---

## Two Critical Blind Spots Inside `Retail.OrderHistory.1.csv` (Don't Miss These Before Filing Taxes)

Even after converting `Retail.OrderHistory.1.csv` cleanly into QuickBooks Online, two major gaps remain in Amazon's official Privacy ZIP:

1. **Zero itemized PDF receipts**: `Retail.OrderHistory.1.csv` is strictly a spreadsheet. If your CPA or an IRS Schedule-C audit asks for itemized receipt documentation (not just a CSV or `AMZN Mktp US` bank line), the Privacy ZIP contains **no PDF invoices**.
2. **Digital orders are NOT in `Retail.OrderHistory.1.csv`**: Kindle business books, software licenses, and Prime subscriptions live in a separate folder/file inside the Privacy ZIP (`Digital-Ordering.1.csv` / `Digital Items`), so relying only on `Retail.OrderHistory.1.csv` routinely misses deductible digital purchases.

### When You Also Need Searchable PDF Receipts + Digital Orders Without Waiting 5 Days
If you need itemized, Ctrl+F searchable PDF receipt summaries, an **All-in-One Merged CPA Tax Binder PDF**, Business vs. Personal checkbox filtering, Gift Card `$0.00` economic-spend preservation, and both physical + `D01-...` digital orders included automatically (zero Amazon password, zero cloud upload), you can test the free 5-order preview of our 100% browser-local Chrome/Edge extension:

- **ReceiptPack for Amazon** (*Receipt & Order History Downloader for Amazon*): [Chrome Web Store](https://chromewebstore.google.com/detail/ckankpobjpjkeabbegopjnehafgpndic) · [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/lgggnecbhopacgbappfgpalehbiepkmj) — Free full-year order lookup + 5 complete receipts; **$19 one-time** for 2026 or **$29 one-time** for all years (+ applicable tax, no monthly subscription, unconditional 7-day refund via Gumroad / Unpack Tools). *Note: built for US `amazon.com` personal accounts only; large 150+ order batches use built-in rate-limit pacing and auto-resume.*
- Bookkeepers collecting receipts from clients can also share our zero-password client walkthrough: [https://receiptpack-amazon.vercel.app/for-bookkeepers](https://receiptpack-amazon.vercel.app/for-bookkeepers).
