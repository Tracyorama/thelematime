export const WEEKDAYS = [
  { latin: "dies Solis",    english: "Sunday",    glyph: "\u2609" },
  { latin: "dies Lunae",    english: "Monday",    glyph: "\u263D" },
  { latin: "dies Martis",   english: "Tuesday",   glyph: "\u2642" },
  { latin: "dies Mercurii", english: "Wednesday", glyph: "\u263F" },
  { latin: "dies Iovis",    english: "Thursday",  glyph: "\u2643" },
  { latin: "dies Veneris",  english: "Friday",    glyph: "\u2640" },
  { latin: "dies Saturni",  english: "Saturday",  glyph: "\u2644" },
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export function weekdayFor(date: Date, timeZone?: string): Weekday {
  if (!timeZone) {
    return WEEKDAYS[date.getDay()]!;
  }
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
  }).formatToParts(date);
  const w = parts.find((p) => p.type === "weekday")?.value ?? "";
  const map: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return WEEKDAYS[map[w] ?? date.getUTCDay()]!;
}
