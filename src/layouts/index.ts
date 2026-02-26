/**
 * Keyboard layout conversion: one file per layout, aggregated here.
 * Maps are QWERTY key → character in that layout (same physical key).
 * Derived from convert-layout by Andrey Sitnik (MIT).
 */

import { ar } from "./ar";
import { by } from "./by";
import { type LayoutConverter, makeConverter } from "./convert";
import { cs } from "./cs";
import { de } from "./de";
import { es } from "./es";
import { fa } from "./fa";
import { fr } from "./fr";
import { gr } from "./gr";
import { he } from "./he";
import { it } from "./it";
import { kk } from "./kk";
import { ru } from "./ru";
import { sv } from "./sv";
import { tr } from "./tr";
import { uk } from "./uk";

const mapList: Array<{
  code: string;
  name: string;
  map: Record<string, string>;
}> = [
  { code: "he", name: "Hebrew", map: he },
  { code: "ru", name: "Russian", map: ru },
  { code: "uk", name: "Ukrainian", map: uk },
  { code: "de", name: "German", map: de },
  { code: "fr", name: "French", map: fr },
  { code: "es", name: "Spanish", map: es },
  { code: "it", name: "Italian", map: it },
  { code: "tr", name: "Turkish", map: tr },
  { code: "gr", name: "Greek", map: gr },
  { code: "cs", name: "Czech", map: cs },
  { code: "ar", name: "Arabic", map: ar },
  { code: "fa", name: "Persian", map: fa },
  { code: "sv", name: "Swedish", map: sv },
  { code: "by", name: "Belarusian", map: by },
  { code: "kk", name: "Kazakh", map: kk },
];

export const layouts: Record<string, LayoutConverter> = Object.fromEntries(
  mapList.map(({ code, map }) => [code, makeConverter(map)]),
);

export const LAYOUT_NAMES: Record<string, string> = Object.fromEntries(
  mapList.map(({ code, name }) => [code, name]),
);

export const LAYOUT_CODES = mapList.map(({ code }) => code);
