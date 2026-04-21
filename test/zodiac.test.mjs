import { test } from "node:test";
import assert from "node:assert/strict";
import { compute } from "../dist/thelematime.mjs";

test("sun sign: near vernal equinox, Sun is in Aries", () => {
  // Sun crosses 0° Aries at the vernal equinox each year.
  const d = new Date("2025-03-25T12:00:00Z");
  const td = compute(d);
  assert.equal(td.sun.sign.english, "Aries");
});

test("sun sign: mid-July, Sun is in Cancer", () => {
  const d = new Date("2025-07-15T12:00:00Z");
  const td = compute(d);
  assert.equal(td.sun.sign.english, "Cancer");
});

test("sun sign: late December, Sun is in Capricorn", () => {
  const d = new Date("2025-12-25T12:00:00Z");
  const td = compute(d);
  assert.equal(td.sun.sign.english, "Capricorn");
});

test("degrees: 0–29 inclusive, never 30", () => {
  // Sample many dates across a year
  for (let m = 0; m < 12; m++) {
    for (let day = 1; day <= 28; day += 5) {
      const d = new Date(Date.UTC(2025, m, day, 12));
      const td = compute(d);
      assert.ok(td.sun.degree >= 0 && td.sun.degree <= 29, `sun degree out of range: ${td.sun.degree}`);
      assert.ok(td.moon.degree >= 0 && td.moon.degree <= 29, `moon degree out of range: ${td.moon.degree}`);
    }
  }
});
