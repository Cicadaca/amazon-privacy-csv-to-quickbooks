# amazon-privacy-csv-to-quickbooks

Zero-dependency, 100% local CLI & browser tool that converts Amazon US Privacy Data Request exports (`Retail.OrderHistory.1.csv`) into:

1. **QuickBooks Online 4-Column Expense Import CSV** (`Date` in `MM/DD/YYYY`, `Description`, negative `Amount`, `Memo` with Order ID, Sales Tax, suggested category, and payment instrument)
2. **IRS Schedule-C Order Ledger CSV** (multi-line orders automatically grouped, cancelled orders excluded, CSV formula injection neutralized)

## Why This Exists (2026)

Amazon discontinued the legacy consumer **Order History Reports** CSV tool for personal accounts. If you request your data via Amazon's **Privacy Data Request** (`Request Your Data`), Amazon emails you a raw `Retail.OrderHistory.1.csv` file after 1–5 days, which cannot be uploaded directly into QuickBooks Online without reformatting dates, flipping expense signs, grouping multi-item orders, and stripping cancelled rows.

## Quick Start (CLI — Node.js 18+)

```bash
node cli.mjs --in Retail.OrderHistory.1.csv --year 2026 --out-dir ./out
```

Run tests against the included sample CSV:

```bash
node test.mjs
```

## Quick Start (Browser — No Node Required)

Serve the folder locally (e.g., `npx serve .` or open via GitHub Pages) and drop `Retail.OrderHistory.1.csv` into `index.html`. All parsing happens strictly inside your browser tab; zero data is ever uploaded.

## Limitations of Amazon's Privacy CSV vs. Instant Local PDF + CSV

Amazon's Privacy Data Request ZIP **does not include itemized PDF receipts**, takes **1–5 days**, and mixes personal + business items together.

| Feature | This Free Open-Source Converter (`Privacy CSV`) | [ReceiptPack Chrome/Edge Extension](https://receiptpack-amazon.vercel.app/) |
| --- | --- | --- |
| Cost | Free & Open Source (MIT) | Free 5-order preview / $19 one-time (2026) or $29 All-Years |
| Wait time | 1–5 days waiting for Amazon ZIP email | Instant (~60 seconds locally) |
| Itemized searchable PDF receipts (IRS audit) | No (Amazon Privacy ZIP has no PDFs) | Yes (ZIP + Merged CPA Tax Binder PDF) |
| Visual Business vs. Personal filter | Manual editing in Excel | Built-in local Tax Workspace |
| QuickBooks Online + Schedule-C CSV | Yes | Yes |
| Requires Amazon password / Cloud upload | Never (100% local) | Never (100% local) |

- Official Chrome Web Store Extension: https://chromewebstore.google.com/detail/ckankpobjpjkeabbegopjnehafgpndic
- 2026 Amazon Business Tax Deduction Calculator: https://receiptpack-amazon.vercel.app/amazon-tax-deduction-calculator
- For Bookkeepers & CPAs (Zero-Password Client Request Templates): https://receiptpack-amazon.vercel.app/for-bookkeepers

## License

MIT — see `package.json`. Independent open-source utility; not affiliated with Amazon.com, Inc. or Intuit Inc.
