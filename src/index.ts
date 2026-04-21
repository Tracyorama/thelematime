import { sunPosition, moonPosition, type Position } from "./astronomy.js";
import { thelemicYear, type ThelemicYear } from "./year.js";
import { weekdayFor, type Weekday } from "./weekday.js";
import { format, formatYear } from "./format.js";

export interface ThelemicDate {
  /** The underlying Gregorian date. */
  date: Date;
  /** Sun's tropical ecliptic position. */
  sun: Position;
  /** Moon's tropical ecliptic position. */
  moon: Position;
  /** Latin planetary day of the week. */
  weekday: Weekday;
  /** Docosade / year-within-docosade since the 1904 vernal equinox. */
  year: ThelemicYear;
}

export interface ComputeOptions {
  /** IANA timezone used to derive the day of the week. Defaults to the runtime's local zone. */
  timeZone?: string;
}

export function compute(date: Date = new Date(), opts: ComputeOptions = {}): ThelemicDate {
  return {
    date,
    sun: sunPosition(date),
    moon: moonPosition(date),
    weekday: weekdayFor(date, opts.timeZone),
    year: thelemicYear(date),
  };
}

export { format, formatYear };
export type { FormatOptions, Language, YearSuffix } from "./format.js";
export type { Position } from "./astronomy.js";
export type { Weekday } from "./weekday.js";
export type { ThelemicYear } from "./year.js";
export { SIGNS } from "./zodiac.js";
export { WEEKDAYS } from "./weekday.js";
