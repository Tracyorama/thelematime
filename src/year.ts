import { SearchSunLongitude } from "astronomy-engine";

// The Thelemic calendar begins at the vernal equinox of 1904 EV — the
// "Equinox of the Gods" — defined astronomically as the moment the Sun's
// apparent tropical ecliptic longitude reaches 0° (ingress into Aries).
// Each Thelemic year begins at the subsequent vernal equinox.

const EQUINOX_CACHE = new Map<number, Date>();

function vernalEquinox(gregorianYear: number): Date {
  const cached = EQUINOX_CACHE.get(gregorianYear);
  if (cached) return cached;
  // Search a window starting March 10 — equinox falls Mar 19–21 in the modern era.
  const start = new Date(Date.UTC(gregorianYear, 2, 10));
  const result = SearchSunLongitude(0, start, 30);
  if (!result) {
    throw new Error(`Could not find vernal equinox for year ${gregorianYear}`);
  }
  const date = result.date;
  EQUINOX_CACHE.set(gregorianYear, date);
  return date;
}

export interface ThelemicYear {
  /** Integer years since epoch. 0 = the year beginning at the 1904 vernal equinox. */
  yearsSinceEpoch: number;
  /** Docosade index (0-based). Each docosade is 22 years. */
  docosade: number;
  /** Year within the current docosade (0–21). */
  yearInDocosade: number;
  /** UTC moment the current Thelemic year began (most recent vernal equinox). */
  yearStart: Date;
  /** UTC moment the current Thelemic year will end (next vernal equinox). */
  yearEnd: Date;
}

export function thelemicYear(date: Date): ThelemicYear {
  const gy = date.getUTCFullYear();
  // Determine whether we're before or after this year's equinox.
  const thisYearsEquinox = vernalEquinox(gy);
  const yearStart = date.getTime() >= thisYearsEquinox.getTime()
    ? thisYearsEquinox
    : vernalEquinox(gy - 1);
  const yearEnd = vernalEquinox(yearStart.getUTCFullYear() + 1);

  const yearsSinceEpoch = yearStart.getUTCFullYear() - 1904;
  const docosade = Math.floor(yearsSinceEpoch / 22);
  const yearInDocosade = yearsSinceEpoch - docosade * 22;

  return { yearsSinceEpoch, docosade, yearInDocosade, yearStart, yearEnd };
}
