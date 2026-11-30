// Q2 performance scenario for the Assignment 2 report.
//
// Run from the repository root:
//   node tools/calc-benchmark.mjs
//
// The script measures the pure calculation layer only (no DOM, no storage).
// It prints the median, mean, minimum and maximum time over 25 iterations for
// budgetSummary, categoryTotals and dailyTotals at 100, 1,000 and 10,000 records.

import { performance } from "node:perf_hooks";
import { cpus, platform, arch } from "node:os";
import { budgetSummary, categoryTotals, dailyTotals } from "../src/budget.js";

const CATEGORIES = ["Food", "Groceries", "Transport", "Bills", "Housing", "Shopping", "Study", "Health", "Entertainment", "Other"];
const MONTH = "2026-11";
const DAY = "2026-11-27";
const DAYS = 30;

function buildEntries(count) {
  const entries = [];
  for (let i = 0; i < count; i += 1) {
    const dayNumber = (i % DAYS) + 1;
    entries.push({
      id: `perf-${i}`,
      amount: Math.round((5 + (i % 40)) * 100) / 100,
      date: `2026-11-${String(dayNumber).padStart(2, "0")}`,
      category: CATEGORIES[i % CATEGORIES.length],
      note: "perf entry",
    });
  }
  return entries;
}

function time(fn, iterations = 25) {
  const samples = [];
  for (let i = 0; i < iterations; i += 1) {
    const start = performance.now();
    fn();
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  const median = samples[Math.floor(samples.length / 2)];
  const mean = samples.reduce((sum, value) => sum + value, 0) / samples.length;
  return { median, mean, min: samples[0], max: samples[samples.length - 1] };
}

console.log(`node ${process.version} | ${platform()} ${arch()} | ${cpus()[0].model}`);
console.log("records\tsummary median ms\tcategories median ms\tdaily median ms");
for (const count of [100, 1000, 10000]) {
  const entries = buildEntries(count);
  const summary = time(() => budgetSummary(entries, 1200, 600, MONTH, DAY));
  const categories = time(() => categoryTotals(entries, MONTH));
  const daily = time(() => dailyTotals(entries, MONTH));
  console.log(`${count}\t${summary.median.toFixed(3)}\t${categories.median.toFixed(3)}\t${daily.median.toFixed(3)}`);
}
