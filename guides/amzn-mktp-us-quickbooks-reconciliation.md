# How to Match "AMZN Mktp US" Charges & Split Shipments in QuickBooks Online (2026 Guide for Personal/Small-Business Buyers)

If you use a personal or Prime Amazon account to buy supplies for your LLC, sole proprietorship, or client books, your QuickBooks Online (QBO) bank feed eventually fills up with cryptic charges like:

- `AMZN Mktp US*8K29L4Q12` — `-$82.40` (Oct 14)
- `AMZN Mktp US*3P91M8Z04` — `-$37.60` (Oct 17)

When you look in Amazon **Your Orders**, there is **no `$82.40` order and no `$37.60` order** — only a single `$120.00` order placed on Oct 12.

Most articles online mix this up with *Amazon Seller Central* payouts (recommending A2X or clearing accounts). That does not help if you are **buying** business supplies on Amazon. Here is the exact, step-by-step bookkeeping workflow to reconcile mismatched `AMZN Mktp US` charges in QuickBooks Online — including the hidden Amazon page that maps credit card charges back to Order IDs.

---

## Why `AMZN Mktp US` Bank Feed Amounts Don't Match Your Amazon Order Total

Amazon personal accounts break bank-feed matching for four concrete reasons:

1. **Split-shipment billing**: Amazon charges your card *when each package ships*, not when you click Place Order. One `$120.00` multi-item order regularly turns into 2 or 3 separate `AMZN Mktp US` card charges across different dates.
2. **Gift card or rewards points offset**: If `$25.00` of a `$120.00` order was covered by an Amazon Gift Card or credit card points, your bank feed only shows `-$95.00`, while the order total says `$120.00`.
3. **Mixed personal + business carts**: One `AMZN Mktp US` charge of `$143.50` contains `$89.00` of laser toner (deductible) and `$54.50` of household groceries (personal).
4. **Separate Digital Orders tab**: Kindle business books, software licenses, and Prime charges live under Amazon's **Digital Orders** tab (`D01-...` order IDs), completely separate from physical orders (`111-...` / `112-...` / `113-...` / `114-...`).

---

## Step 1: Use Amazon's Hidden Transactions Ledger to Map Any `AMZN Mktp US` Charge to Its Exact Order ID

Almost nobody documents this URL, yet it is the single fastest built-in way to decode a mystery credit card charge on a US personal Amazon account:

1. Open **`https://www.amazon.com/cpe/yourpayments/transactions`** while signed into Amazon (or go to **Your Account -> Your Payments -> Transactions**).
2. Unlike **Your Orders** (which groups by Order Total), the **Transactions** page lists **every individual credit card charge, split-shipment debit, and refund** by the exact dollar amount and date that hit your card.
3. Press `Ctrl+F` / `Cmd+F` for the exact bank-feed dollar amount (for example, `82.40`).
4. Right next to the charge, Amazon displays:
   - Exact card type and **last 4 digits** (e.g., `Visa ending in 4242`)
   - Exact clickable **Order ID** (e.g., `Order #113-4829104-5521098`)
5. Click the Order ID to see which specific shipped item(s) inside the order correspond to that charge.

---

## Step 2: Handle Each Reconciliation Scenario Correctly in QuickBooks Online

Once you know what the charge was actually for, use the matching QBO workflow below so you never double-count expenses or pollute your books with personal buys:

### Scenario A: One Business Order Split Into Two `AMZN Mktp US` Bank Feed Charges
- **What NOT to do**: Do not manually create a single `$120.00` Expense or Bill and try to "Match" it against an `$82.40` bank feed line — QBO's Match engine will refuse or leave an open balance.
- **Correct QBO workflow**:
  1. Go to **Transactions -> Bank transactions**.
  2. Click the `$82.40` `AMZN Mktp US` line, categorize it to the exact expense account for the shipped item (e.g., *Office Supplies* or *Computer Equipment*), put the `Order ID + Item Name` in the **Memo** field, and attach the order's itemized PDF invoice.
  3. Repeat for the `$37.60` charge when it clears, referencing the same Order ID in the memo (e.g., `Order 113-... (Split shipment 2 of 2) - USB-C Hub`) and attaching the same itemized PDF.

### Scenario B: One `AMZN Mktp US` Charge Contains Both Business and Personal Items (Mixed Cart)
- **Correct QBO workflow**:
  1. Open the itemized PDF receipt and calculate the exact business portion (item subtotal + proportional sales tax/shipping).
  2. In QBO Bank transactions, click the charge -> click **Split**.
  3. Line 1: Business category (e.g., *Office Supplies*) = `$89.00`.
  4. Line 2: **Owner's Draw / Personal Expense** (equity account, non-deductible) = `$54.50`.
  5. Attach the itemized PDF receipt so an IRS or CPA audit sees the exact line-item split.

### Scenario C: Business Gear Bought on an Unconnected Personal Card / Personal Prime Account
- **Correct QBO workflow** (best practice for bookkeepers whose clients refuse to connect personal cards):
  1. Keep the personal card disconnected from QBO.
  2. Export **only** the confirmed business Amazon orders.
  3. Record them in QBO as Expenses paid from **Owner's Contribution / Personal Funds** (Equity) — or **Due to Owner** (Liability) if the company reimburses the owner — and attach the itemized PDF receipts.

### Scenario D: Business Purchases Paid Partially or Fully with Amazon Gift Cards / Rewards Points (`Grand Total: $0.00` Trap)
- **Why this trips people up on Schedule C**: When you buy `$120.00` of deductible office supplies using a `$120.00` Amazon Gift Card (or `$50.00` Gift Card + `$70.00` business card), Amazon's printable order summary often prints **`Grand Total: $0.00`** (or only `$70.00`), while your bank feed shows either **nothing** or **`-$70.00`**.
- **Correct QBO / Schedule-C workflow** *(confirm with your CPA)*:
  1. The deductible expense is the **full economic cost of the business items plus sales tax (`$120.00`)**, not the `$0.00` card charge (assuming the gift card was funded with business cash or personal funds contributed to the business — not an untaxed promo credit).
  2. Record the `$120.00` expense to the appropriate Schedule-C category: match the `$70.00` card charge to the bank feed (if split-paid) and credit the `$50.00` (or full `$120.00`) gift-card portion to **Amazon Gift Card Balance** (asset) or **Owner's Contribution** (equity).
  3. Attach the itemized receipt showing item subtotal, tax, and gift card applied — and if you export in bulk, use a tool like **ReceiptPack** that preserves the full economic item & tax spend alongside the card-charged total instead of zeroing out Gift-Card-funded orders to `$0.00`.

---

## Step 3: Scaling From 5 Charges to 100+ Year-End `AMZN Mktp US` Lines (Honest Tool Options)

If you only have **under 15 business orders**, stick to Step 1 (`/cpe/yourpayments/transactions`) + clicking **View Invoice -> Print -> Save as PDF** manually. Do not pay for software.

When you have **50 to 300+ Amazon orders** across a full tax year, clicking into individual orders to decode `AMZN Mktp US` lines and save itemized PDFs takes hours. Here are the two zero-password options (full disclosure: I built both tools specifically for US personal Amazon accounts):

1. **Free Open-Source Route (CSV only, if you already waited 1–5 days for Amazon's Privacy ZIP)**:
   - Request your order data via **Account -> Request Your Data -> Your Orders**, then convert `Retail.OrderHistory.1.csv` (or `Digital-Ordering.1.csv`) into a clean 4-column QuickBooks Online CSV + Schedule-C ledger locally in your browser (zero upload, zero analytics, MIT license): [ReceiptPack Free Local Amazon CSV to QuickBooks Converter](https://receiptpack-amazon.vercel.app/amazon-csv-to-quickbooks-converter) ([GitHub Source](https://github.com/Cicadaca/amazon-privacy-csv-to-quickbooks)).
   - *Limitation*: Amazon's Privacy ZIP contains **zero PDF receipts** and puts digital orders in a separate file.
2. **Instant Local PDF + Itemized CSV Route (Zero Amazon Password)**:
   - **ReceiptPack for Amazon** ([Chrome Web Store](https://chromewebstore.google.com/detail/ckankpobjpjkeabbegopjnehafgpndic) · [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/lgggnecbhopacgbappfgpalehbiepkmj)) runs 100% locally inside your already signed-in `amazon.com` tab (no Amazon password, no cloud upload).
   - It scans both physical and `D01-...` digital orders, preserves full economic spend on Gift-Card-funded business orders (even when Amazon prints `Grand Total: $0.00`), lets you uncheck personal purchases in a full-tab **Business Orders** picker, and exports:
     - **Ctrl+F searchable individual PDF receipt summaries** + an **All-in-One Merged CPA Tax Binder PDF** (stamped with Schedule-C category, order ID, and item details)
     - **3 CSVs** including a **QuickBooks Online 4-column expense CSV** containing real item names, Order IDs, and **payment card last 4 digits** so you can decode and match bank feed lines in seconds.
   - *Honest limitation*: ReceiptPack exports **order-level** receipt summaries, itemized products, and card last-4 digits — it does not scrape Amazon's separate split-shipment card-charge ledger (`/cpe/yourpayments/transactions`). For split-shipment orders, use `/cpe/yourpayments/transactions` to grab the Order ID and immediately pull the matching itemized PDF from your ReceiptPack binder.
   - *Pricing*: Free full-year order lookup + 5 receipts preview; **$19 one-time** for unlimited 2026 exports (**$29 one-time** all years, + applicable tax, no monthly subscription, unconditional 7-day refund via Gumroad / Unpack Tools). Bookkeepers can send clients a zero-password handoff sheet at [receiptpack-amazon.vercel.app/for-bookkeepers](https://receiptpack-amazon.vercel.app/for-bookkeepers).

---

## Quick Reconciliation Checklist for Bookkeepers & Solo Owners

- [ ] Never blindly categorize `AMZN Mktp US` bank feed lines without itemized receipts (credit card statements alone do not satisfy IRS substantiation).
- [ ] Bookmark `https://www.amazon.com/cpe/yourpayments/transactions` to decode any split-shipment charge back to its exact Order ID.
- [ ] Use QBO **Split** on mixed business/personal orders (assign personal share to Owner's Draw).
- [ ] Keep unconnected personal Amazon cards off the QBO bank feed; book business-only receipts via Owner's Contribution / Due to Owner.
- [ ] Don't forget the **Digital Orders** tab (`D01-...`) for software, ebooks, and Prime subscriptions.
