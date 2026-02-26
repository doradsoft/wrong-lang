/**
 * Builds toEn / fromEn from a key map (QWERTY character → other layout character).
 * Same physical key: map[key] = character produced in the other layout.
 * Derived from convert-layout by Andrey Sitnik (MIT).
 */

export type LayoutConverter = {
  toEn: (str: string) => string;
  fromEn: (str: string) => string;
};

export function makeConverter(map: Record<string, string>): LayoutConverter {
  const full: Record<string, string> = {};
  const reverse: Record<string, string> = {};
  for (const [k, v] of Object.entries(map)) {
    full[k] = v;
    reverse[v] = k;
  }
  return {
    fromEn: (str: string) => str.replace(/./g, (ch) => full[ch] ?? ch),
    toEn: (str: string) => str.replace(/./g, (ch) => reverse[ch] ?? ch),
  };
}
