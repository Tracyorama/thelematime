const UPPER = [
  ["M", 1000], ["CM", 900], ["D", 500], ["CD", 400],
  ["C", 100],  ["XC", 90],  ["L", 50],  ["XL", 40],
  ["X", 10],   ["IX", 9],   ["V", 5],   ["IV", 4],
  ["I", 1],
] as const;

export function toRoman(n: number, lowercase = false): string {
  if (!Number.isInteger(n) || n < 0) throw new Error(`Cannot render ${n} as Roman numeral`);
  if (n === 0) return "0";
  let remaining = n;
  let out = "";
  for (const [glyph, value] of UPPER) {
    while (remaining >= value) {
      out += glyph;
      remaining -= value;
    }
  }
  return lowercase ? out.toLowerCase() : out;
}
