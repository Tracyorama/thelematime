import { SunPosition, EclipticGeoMoon } from "astronomy-engine";
import { signFromLongitude, type Sign } from "./zodiac.js";

export interface Position {
  sign: Sign;
  /** Degree within sign, 0–29 (truncated, following traditional convention). */
  degree: number;
  /** Full tropical ecliptic longitude in degrees (0–360). */
  longitude: number;
}

export function sunPosition(date: Date): Position {
  const eclip = SunPosition(date);
  const { sign, degree } = signFromLongitude(eclip.elon);
  return { sign, degree, longitude: eclip.elon };
}

export function moonPosition(date: Date): Position {
  const eclip = EclipticGeoMoon(date);
  const { sign, degree } = signFromLongitude(eclip.lon);
  return { sign, degree, longitude: eclip.lon };
}
