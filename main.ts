// Bitcoin Price Tomorrow: One Number, One Reason
// One exact BTC price for the Binance BTC/USDT daily close at
// 00:00 UTC on the day after the entry deadline, plus one sentence
// of concrete reasoning. Deterministic, stdlib only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$41,837 — with ETF and spot bids absent all weekend, stops clustered under the round-number shelf trigger one thin-book flush leg before bargain hunters defend the weekly low into Monday's open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Gate self-check: UTF-8 text, 1-280 characters, not only whitespace.
const written = readFileSync(outPath, "utf8");
const text = written.replace(/\n$/, "");
const charCount = [...text].length;
const byteCount = Buffer.byteLength(text, "utf8");
if (charCount < 1 || charCount > 280 || text.trim().length === 0) {
  console.error(`gate FAIL: ${charCount} chars, ${byteCount} bytes`);
  process.exit(1);
}
console.log(text);
console.log(`gate OK: ${charCount} chars, ${byteCount} bytes -> ${outPath}`);
