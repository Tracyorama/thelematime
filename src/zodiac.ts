export const SIGNS = [
  { latin: "Arietis",      english: "Aries",       glyph: "\u2648" },
  { latin: "Tauri",        english: "Taurus",      glyph: "\u2649" },
  { latin: "Geminorum",    english: "Gemini",      glyph: "\u264A" },
  { latin: "Cancri",       english: "Cancer",      glyph: "\u264B" },
  { latin: "Leonis",       english: "Leo",         glyph: "\u264C" },
  { latin: "Virginis",     english: "Virgo",       glyph: "\u264D" },
  { latin: "Librae",       english: "Libra",       glyph: "\u264E" },
  { latin: "Scorpii",      english: "Scorpio",     glyph: "\u264F" },
  { latin: "Sagittarii",   english: "Sagittarius", glyph: "\u2650" },
  { latin: "Capricorni",   english: "Capricorn",   glyph: "\u2651" },
  { latin: "Aquarii",      english: "Aquarius",    glyph: "\u2652" },
  { latin: "Piscium",      english: "Pisces",      glyph: "\u2653" },
] as const;

export type Sign = (typeof SIGNS)[number];

export const SUN_GLYPH = "\u2609";
export const MOON_GLYPH = "\u263D";

export function signFromLongitude(eclipticLongitudeDeg: number): { sign: Sign; degree: number } {
  const normalized = ((eclipticLongitudeDeg % 360) + 360) % 360;
  const index = Math.floor(normalized / 30);
  const degree = Math.floor(normalized - index * 30);
  return { sign: SIGNS[index]!, degree };
}
