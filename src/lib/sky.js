// Positions of the sun and the moon (Meeus, Astronomical Algorithms, the largest terms): right to about a minute of time
// for a thithi or nakshatra. Checked with the full and new moons of December 2026 to February 2027.
const RAD = Math.PI / 180, DAY = 864e5, J2000 = Date.UTC(2000, 0, 1, 12);
const sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD);
export const turn = d => ((d % 360) + 360) % 360;

// Moon's longitude: [millionths of a degree, multiples of D, M, M', F]
const MOON = [
  [6288774, 0, 0, 1, 0], [1274027, 2, 0, -1, 0], [658314, 2, 0, 0, 0], [213618, 0, 0, 2, 0], [-185116, 0, 1, 0, 0], [-114332, 0, 0, 0, 2],
  [58793, 2, 0, -2, 0], [57066, 2, -1, -1, 0], [53322, 2, 0, 1, 0], [45758, 2, -1, 0, 0], [-40923, 0, 1, -1, 0], [-34720, 1, 0, 0, 0],
  [-30383, 0, 1, 1, 0], [15327, 2, 0, 0, -2], [-12528, 0, 0, 1, 2], [10980, 0, 0, 1, -2], [10675, 4, 0, -1, 0], [10034, 0, 0, 3, 0],
  [8548, 4, 0, -2, 0], [-7888, 2, 1, -1, 0], [-6766, 2, 1, 0, 0], [-5163, 1, 0, -1, 0], [4987, 1, 1, 0, 0], [4036, 2, -1, 1, 0],
  [3994, 2, 0, 2, 0], [3861, 4, 0, 0, 0],
];

/** elongation: moon ahead of the sun; star, sign: the moon and the sun among the stars (Lahiri ayanamsa). All in degrees. */
export function skyAt(ms) {
  const c = ((ms - J2000) / DAY + 70 / 86400) / 36525; // 70 s: clock time to astronomical time
  const D = 297.8502 + 445267.1115 * c, M = 357.5291 + 35999.0503 * c, M2 = 134.9634 + 477198.8676 * c, F = 93.2721 + 483202.0175 * c;
  const sun = 280.46646 + 36000.76983 * c + (1.914602 - 0.004817 * c) * sin(M) + 0.019993 * sin(2 * M) + 0.000289 * sin(3 * M) - 0.00569;
  const moon = 218.3165 + 481267.8813 * c + MOON.reduce((sum, [size, d, m, m2, f]) => sum + size * sin(d * D + m * M + m2 * M2 + f * F), 0) / 1e6;
  const ayanamsa = 23.853 + 1.397 * c;
  return { elongation: turn(moon - sun), star: turn(moon - ayanamsa), sign: turn(sun - ayanamsa) };
}

const LATITUDE = 13.037, LONGITUDE = 80.091; // the temple, North Poonamallee

/** Sunrise and sunset at the temple on a Chennai date: { rise, set } in milliseconds */
export function sunTimes(date) {
  const noon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12) - LONGITUDE * 240000, days = (noon - J2000) / DAY;
  const M = turn(357.5291 + 0.98560028 * days), L = M + 1.9148 * sin(M) + 0.02 * sin(2 * M) + 282.9372;
  const transit = noon + (0.0053 * sin(M) - 0.0069 * sin(2 * L)) * DAY, decl = Math.asin(sin(L) * sin(23.44)) / RAD;
  const half = Math.acos((sin(-0.833) - sin(LATITUDE) * sin(decl)) / (cos(LATITUDE) * cos(decl))) / RAD / 360 * DAY;
  return { rise: transit - half, set: transit + half };
}
