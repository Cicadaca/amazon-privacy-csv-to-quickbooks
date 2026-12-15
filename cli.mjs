#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { convertAmazonPrivacyCsv } from './converter.mjs';

function parseCliArgs(argv) {
  const opts = { input: '', outDir: '.', year: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if ((a === '--in' || a === '-i') && argv[i + 1]) opts.input = argv[++i];
    else if ((a === '--out-dir' || a === '-o') && argv[i + 1]) opts.outDir = argv[++i];
    else if ((a === '--year' || a === '-y') && argv[i + 1]) opts.year = Number(argv[++i]);
    else if (!opts.input && !a.startsWith('-')) opts.input = a;
  }
  return opts;
}

const args = parseCliArgs(process.argv);
if (!args.input) {
  console.error('Usage: node cli.mjs --in Retail.OrderHistory.1.csv [--out-dir ./out] [--year 2026]');
  process.exit(1);
}

const raw = fs.readFileSync(args.input, 'utf8');
const res = convertAmazonPrivacyCsv(raw, { year: args.year });
fs.mkdirSync(args.outDir, { recursive: true });

const suffix = args.year ? String(args.year) : 'AllYears';
const qboPath = path.join(args.outDir, `Amazon-${suffix}-QuickBooks-Expenses.csv`);
const schedPath = path.join(args.outDir, `Amazon-${suffix}-ScheduleC-Orders.csv`);

fs.writeFileSync(qboPath, res.quickBooksCsv, 'utf8');
fs.writeFileSync(schedPath, res.scheduleCCsv, 'utf8');

console.log(`Converted ${res.orderCount} orders (total $${res.grandTotal.toFixed(2)}):`);
console.log(`  - ${qboPath}`);
console.log(`  - ${schedPath}`);
