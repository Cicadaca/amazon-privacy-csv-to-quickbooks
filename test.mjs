import assert from 'node:assert/strict';
import fs from 'node:fs';
import { convertAmazonPrivacyCsv, sanitizeCsvCell } from './converter.mjs';

const sample = fs.readFileSync(new URL('./sample-Retail.OrderHistory.1.csv', import.meta.url), 'utf8');

const res2026 = convertAmazonPrivacyCsv(sample, { year: 2026 });
assert.equal(res2026.orderCount, 2, 'Should group multi-line order and skip cancelled + 2025 orders');
assert.equal(res2026.grandTotal, 129.11, 'Should sum 84.22 + 31.93 + 12.96');
assert.ok(res2026.quickBooksCsv.includes('03/14/2026'), 'QBO CSV should format MM/DD/YYYY');
assert.ok(res2026.quickBooksCsv.includes('-84.22'), 'QBO CSV should emit negative expense');
assert.ok(res2026.quickBooksCsv.includes('-44.89'), 'Multi-line order should combine to -44.89');
assert.ok(res2026.scheduleCCsv.includes('Shipping & Packaging'), 'Should categorize labels/tape');
assert.ok(res2026.scheduleCCsv.includes('Computer & Equipment'), 'Should categorize mouse');

const resAll = convertAmazonPrivacyCsv(sample);
assert.equal(resAll.orderCount, 3, 'All-years should include 2025 + 2026 non-cancelled orders');
assert.equal(sanitizeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)", 'Should neutralize CSV formula injection');
assert.ok(!resAll.scheduleCCsv.includes(',=SUM('), 'Output CSV must never have raw formula cell');

console.log('ALL TESTS PASSED (5/5 assertions)');
