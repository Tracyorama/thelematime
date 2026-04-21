import { test } from "node:test";
import assert from "node:assert/strict";
import { formatYear } from "../dist/thelematime.mjs";

test("roman: zero renders as 0", () => {
  assert.equal(formatYear(0, 0), "0");
});

test("roman: 1-21 year range within docosade (lowercase)", () => {
  const expected = [
    "0", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix",
    "x", "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii", "xix",
    "xx", "xxi",
  ];
  for (let y = 0; y <= 21; y++) {
    assert.equal(formatYear(0, y), y === 0 ? "0" : "0" + expected[y]);
  }
});

test("roman: uppercase docosades", () => {
  assert.equal(formatYear(1, 0), "I0");
  assert.equal(formatYear(4, 0), "IV0");
  assert.equal(formatYear(5, 0), "V0");
  assert.equal(formatYear(9, 0), "IX0");
  assert.equal(formatYear(10, 0), "X0");
});
