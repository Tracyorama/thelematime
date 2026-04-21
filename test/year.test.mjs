import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, format, formatYear } from "../dist/thelematime.mjs";

test("epoch: just after vernal equinox 1904 is An. 0", () => {
  // Vernal equinox 1904 was March 20/21. Use April 1 to be safely after.
  const d = new Date("1904-04-01T00:00:00Z");
  const td = compute(d);
  assert.equal(td.year.docosade, 0);
  assert.equal(td.year.yearInDocosade, 0);
  assert.equal(td.year.yearsSinceEpoch, 0);
  assert.equal(formatYear(td.year.docosade, td.year.yearInDocosade), "0");
});

test("before 1904 equinox: Jan 1 1904 is still pre-Aeon (negative years not guaranteed, but rolls over correctly)", () => {
  // Just verifying we roll over on the equinox, not on Jan 1.
  const beforeEq = compute(new Date("1904-03-01T00:00:00Z"));
  const afterEq = compute(new Date("1904-04-01T00:00:00Z"));
  assert.notEqual(beforeEq.year.yearStart.getTime(), afterEq.year.yearStart.getTime());
  assert.equal(afterEq.year.yearsSinceEpoch, 0);
});

test("year rollover is at the March equinox, not Jan 1", () => {
  // Late March 2025 — before the 2025 equinox (March 20 2025 ~09:02 UTC).
  const beforeEq = compute(new Date("2025-03-15T00:00:00Z"));
  // After it.
  const afterEq = compute(new Date("2025-04-01T00:00:00Z"));
  assert.equal(beforeEq.year.yearsSinceEpoch, 120); // 2024-03 through 2025-03
  assert.equal(afterEq.year.yearsSinceEpoch, 121);  // 2025-03 through 2026-03
});

test("docosade V year xii = April 21 2026 (canonical reference)", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const td = compute(d);
  assert.equal(td.year.docosade, 5);
  assert.equal(td.year.yearInDocosade, 12);
  assert.equal(formatYear(td.year.docosade, td.year.yearInDocosade), "Vxii");
});

test("docosade boundaries: V begins with 2014 equinox", () => {
  // Just after March 2014 equinox → Docosade V, year 0
  const afterMar2014 = compute(new Date("2014-04-01T00:00:00Z"));
  assert.equal(afterMar2014.year.docosade, 5);
  assert.equal(afterMar2014.year.yearInDocosade, 0);

  // Just before → Docosade IV, year 21 (last of that docosade)
  const beforeMar2014 = compute(new Date("2014-03-01T00:00:00Z"));
  assert.equal(beforeMar2014.year.docosade, 4);
  assert.equal(beforeMar2014.year.yearInDocosade, 21);
});

test("roman numerals: docosade rendered uppercase, year-in-docosade lowercase", () => {
  assert.equal(formatYear(0, 0), "0");
  assert.equal(formatYear(0, 1), "0i");
  assert.equal(formatYear(1, 0), "I0");
  assert.equal(formatYear(4, 21), "IVxxi");
  assert.equal(formatYear(5, 12), "Vxii");
});

test("format: default latin ends with 'A.L.' (traditional)", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const s = format(compute(d), { lang: "latin" });
  // Example: "☉ in 1° Tauri : ☽ in 26° Geminorum : dies Martis : Anno Vxii A.L."
  assert.match(s, /^☉ in \d+° \w+ : ☽ in \d+° \w+ : dies \w+ : Anno Vxii A\.L\.$/);
});

test("format: era-legis year suffix", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const s = format(compute(d), { lang: "latin", yearSuffix: "era-legis" });
  assert.match(s, /Anno Vxii æræ legis$/);
});

test("format: no year suffix", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const s = format(compute(d), { lang: "latin", yearSuffix: "none" });
  assert.match(s, /Anno Vxii$/);
});

test("format: poor-latin default uses A.L.", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const s = format(compute(d), { lang: "poor-latin" });
  assert.match(s, /Anno Vxii A\.L\.$/);
});

test("format: poor-latin era-legis uses ASCII aerae legis", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const s = format(compute(d), { lang: "poor-latin", yearSuffix: "era-legis" });
  assert.match(s, /Anno Vxii aerae legis$/);
});

test("format: show toggles work", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const td = compute(d);
  const noYear = format(td, { showYear: false });
  assert.ok(!noYear.includes("Anno"));
  const noDow = format(td, { showWeekday: false });
  assert.ok(!noDow.includes("dies"));
  const noDeg = format(td, { showDegree: false });
  assert.ok(!noDeg.includes("°"));
});

test("format: separator customizable", () => {
  const d = new Date("2026-04-21T12:00:00Z");
  const s = format(compute(d), { separator: " | " });
  assert.ok(s.includes(" | "));
  assert.ok(!s.includes(" : "));
});
