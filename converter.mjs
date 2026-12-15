/**
 * Deterministic converter for Amazon Privacy Data Request exports
 * (Retail.OrderHistory.1.csv) -> QuickBooks Online & IRS Schedule-C CSVs.
 * Runs 100% locally with zero dependencies.
 */

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  const src = String(text || '').replace(/^\uFEFF/, '');

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some(v => v.trim() !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    if (row.some(v => v.trim() !== '')) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map(h => h.trim());
  return rows.slice(1).map(cols => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (cols[idx] ?? '').trim();
    });
    return obj;
  });
}

export function sanitizeCsvCell(val) {
  let s = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  if (/[",]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function parseMoney(raw) {
  const cleaned = String(raw || '').replace(/[^0-9.\-]/g, '');
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

export function normalizeOrderDate(raw) {
  const s = String(raw || '').trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    return { iso: `${iso[1]}-${iso[2]}-${iso[3]}`, us: `${iso[2]}/${iso[3]}/${iso[1]}`, year: Number(iso[1]) };
  }
  const d = new Date(s);
  if (!Number.isNaN(d.getTime())) {
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return { iso: `${y}-${m}-${day}`, us: `${m}/${day}/${y}`, year: y };
  }
  return { iso: '', us: '', year: null };
}

export function suggestScheduleCCategory(productName) {
  const t = String(productName || '').toLowerCase();
  if (/label|box|mailer|packing|tape|bubble|shipping|scale/.test(t)) return 'Shipping & Packaging';
  if (/mouse|keyboard|monitor|cable|usb|ssd|drive|laptop|webcam|mic|dock|adapter|charger/.test(t)) return 'Computer & Equipment';
  if (/toner|ink|paper|pen|notebook|stapler|folder|binder|desk|chair|lamp/.test(t)) return 'Office Supplies';
  if (/book|kindle|guide|manual|course|software/.test(t)) return 'Education & Books';
  if (/clean|wipes|soap|trash|towel|battery|bulb/.test(t)) return 'Supplies & Maintenance';
  return 'Supplies (Review)';
}

function pickField(record, candidates) {
  for (const key of candidates) {
    if (record[key] !== undefined && record[key] !== '') return record[key];
  }
  return '';
}

export function convertAmazonPrivacyCsv(csvText, { year = null } = {}) {
  const rawRows = parseCsv(csvText);
  const grouped = new Map();

  for (const r of rawRows) {
    const orderId = pickField(r, ['Order ID', 'order_id', 'OrderID']);
    const dateInfo = normalizeOrderDate(pickField(r, ['Order Date', 'order_date', 'Date']));
    if (!orderId || !dateInfo.iso) continue;
    if (year && dateInfo.year !== Number(year)) continue;

    const status = pickField(r, ['Order Status', 'Status']);
    if (/cancel/i.test(status)) continue;

    const title = pickField(r, ['Product Name', 'Title', 'Item Name']) || 'Amazon Order Item';
    const totalOwed = parseMoney(pickField(r, ['Total Owed', 'Item Total', 'Total']));
    const unitTax = parseMoney(pickField(r, ['Unit Price Tax', 'Item Subtotal Tax', 'Tax']));
    const qty = Math.max(1, Number.parseInt(pickField(r, ['Quantity', 'Qty']) || '1', 10) || 1);
    const payment = pickField(r, ['Payment Instrument Type', 'Payment Method']) || 'Amazon Payment';
    const currency = pickField(r, ['Currency']) || 'USD';

    if (!grouped.has(orderId)) {
      grouped.set(orderId, {
        orderId,
        dateIso: dateInfo.iso,
        dateUs: dateInfo.us,
        year: dateInfo.year,
        currency,
        payment,
        total: 0,
        tax: 0,
        items: [],
      });
    }
    const entry = grouped.get(orderId);
    entry.total = Number((entry.total + totalOwed).toFixed(2));
    entry.tax = Number((entry.tax + unitTax).toFixed(2));
    entry.items.push(qty > 1 ? `${title} (x${qty})` : title);
  }

  const orders = Array.from(grouped.values()).sort((a, b) => b.dateIso.localeCompare(a.dateIso));

  const qboLines = ['Date,Description,Amount,Memo'];
  const schedLines = ['Date,Order ID,Vendor,Items,Suggested Schedule-C Category,Sales Tax,Grand Total,Currency,Payment Method'];

  for (const o of orders) {
    const summaryTitle = o.items.join(' ; ').slice(0, 140);
    const category = suggestScheduleCCategory(summaryTitle);
    const amountNeg = (-Math.abs(o.total)).toFixed(2);
    const memo = `Order ${o.orderId} | Tax: $${o.tax.toFixed(2)} | ${category} | ${o.payment}`;

    qboLines.push([
      sanitizeCsvCell(o.dateUs),
      sanitizeCsvCell(`Amazon.com - ${summaryTitle}`),
      amountNeg,
      sanitizeCsvCell(memo),
    ].join(','));

    schedLines.push([
      sanitizeCsvCell(o.dateIso),
      sanitizeCsvCell(o.orderId),
      'Amazon.com',
      sanitizeCsvCell(summaryTitle),
      sanitizeCsvCell(category),
      o.tax.toFixed(2),
      o.total.toFixed(2),
      sanitizeCsvCell(o.currency),
      sanitizeCsvCell(o.payment),
    ].join(','));
  }

  const grandTotal = Number(orders.reduce((s, o) => s + o.total, 0).toFixed(2));
  return {
    orderCount: orders.length,
    grandTotal,
    quickBooksCsv: qboLines.join('\n') + '\n',
    scheduleCCsv: schedLines.join('\n') + '\n',
  };
}
