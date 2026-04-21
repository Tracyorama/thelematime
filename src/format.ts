import { toRoman } from "./roman.js";
import { SUN_GLYPH, MOON_GLYPH } from "./zodiac.js";
import type { ThelemicDate } from "./index.js";

export type Language = "latin" | "english" | "symbol" | "poor-latin";

/**
 * Controls which Latin suffix is appended to the year.
 *
 * - `"a.l."` (default) renders as `Anno Vxii A.L.` — the traditional Thelemic
 *   abbreviation, meaning "Anno Legis" ("in the year of the Law").
 * - `"era-legis"` renders as `Anno Vxii æræ legis` — the longer form used by
 *   Clay Fouts' Era Legis server ("in year N of the Era of the Law").
 * - `"none"` renders as just `Anno Vxii`.
 */
export type YearSuffix = "a.l." | "era-legis" | "none";

export interface FormatOptions {
  lang?: Language;
  showDegree?: boolean;
  showWeekday?: boolean;
  showYear?: boolean;
  separator?: string;
  /** Which Latin year-suffix convention to use. Defaults to "a.l." */
  yearSuffix?: YearSuffix;
}

export function formatYear(docosade: number, yearInDocosade: number): string {
  // The 1904–1905 year (docosade 0, year 0) is canonically written "0"
  // (per Crowley's "An. 0" usage), not "00".
  if (docosade === 0 && yearInDocosade === 0) return "0";
  const big = toRoman(docosade, false);
  const small = toRoman(yearInDocosade, true);
  return big + small;
}

export function format(d: ThelemicDate, opts: FormatOptions = {}): string {
  const {
    lang = "latin",
    showDegree = true,
    showWeekday = true,
    showYear = true,
    separator = " : ",
    yearSuffix = "a.l.",
  } = opts;

  const parts: string[] = [];
  parts.push(formatSun(d, lang, showDegree));
  parts.push(formatMoon(d, lang, showDegree));
  if (showWeekday) parts.push(formatWeekday(d, lang));
  if (showYear) parts.push(formatYearString(d, lang, yearSuffix));

  return parts.join(separator);
}

function formatSun(d: ThelemicDate, lang: Language, showDeg: boolean): string {
  const { sign, degree } = d.sun;
  switch (lang) {
    case "latin":
      return showDeg
        ? `${SUN_GLYPH} in ${degree}\u00B0 ${sign.latin}`
        : `${SUN_GLYPH} in ${sign.latin}`;
    case "english":
      return showDeg
        ? `Sun in ${degree}\u00B0 ${sign.english}`
        : `Sun in ${sign.english}`;
    case "symbol":
      return showDeg
        ? `${SUN_GLYPH} in ${degree}\u00B0 ${sign.glyph}`
        : `${SUN_GLYPH} in ${sign.glyph}`;
    case "poor-latin":
      return showDeg
        ? `Sol in ${degree} deg ${sign.latin}`
        : `Sol in ${sign.latin}`;
  }
}

function formatMoon(d: ThelemicDate, lang: Language, showDeg: boolean): string {
  const { sign, degree } = d.moon;
  switch (lang) {
    case "latin":
      return showDeg
        ? `${MOON_GLYPH} in ${degree}\u00B0 ${sign.latin}`
        : `${MOON_GLYPH} in ${sign.latin}`;
    case "english":
      return showDeg
        ? `Moon in ${degree}\u00B0 ${sign.english}`
        : `Moon in ${sign.english}`;
    case "symbol":
      return showDeg
        ? `${MOON_GLYPH} in ${degree}\u00B0 ${sign.glyph}`
        : `${MOON_GLYPH} in ${sign.glyph}`;
    case "poor-latin":
      return showDeg
        ? `Luna in ${degree} deg ${sign.latin}`
        : `Luna in ${sign.latin}`;
  }
}

function formatWeekday(d: ThelemicDate, lang: Language): string {
  const { latin, english, glyph } = d.weekday;
  switch (lang) {
    case "latin":      return latin;
    case "english":    return english;
    case "symbol":     return glyph;
    case "poor-latin": return latin;
  }
}

function formatYearString(d: ThelemicDate, lang: Language, suffix: YearSuffix): string {
  const y = formatYear(d.year.docosade, d.year.yearInDocosade);
  switch (lang) {
    case "latin":
      if (suffix === "era-legis") return `Anno ${y} \u00E6r\u00E6 legis`;
      if (suffix === "none")      return `Anno ${y}`;
      return `Anno ${y} A.L.`;
    case "english":
      return `Year ${y} of the Aeon`;
    case "symbol":
      return y;
    case "poor-latin":
      if (suffix === "era-legis") return `Anno ${y} aerae legis`;
      if (suffix === "none")      return `Anno ${y}`;
      return `Anno ${y} A.L.`;
  }
}
