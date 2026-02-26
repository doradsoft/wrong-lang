import { describe, expect, it } from "vitest";
import { LAYOUT_CODES, LAYOUT_NAMES, layouts } from "../src/layouts";
import { fixWrongLayout, isLayoutCode } from "../src/layouts/fix";

describe("layouts", () => {
  it("Hebrew: roundtrip fromEn then toEn restores English", () => {
    const he = layouts.he;
    expect(he.toEn(he.fromEn("hello"))).toBe("hello");
  });

  it("Russian: 'hello' typed in Russian layout is 'руддщ'", () => {
    const ru = layouts.ru;
    expect(ru.toEn("руддщ")).toBe("hello");
  });

  it("Russian: roundtrip fromEn then toEn restores English", () => {
    const ru = layouts.ru;
    expect(ru.toEn(ru.fromEn("privet"))).toBe("privet");
  });

  it("fixWrongLayout returns text unchanged for unknown layout", () => {
    expect(fixWrongLayout("abc", "xx")).toBe("abc");
  });

  it("fixWrongLayout converts with valid layout", () => {
    expect(fixWrongLayout("руддщ", "ru")).toBe("hello");
  });

  it("LAYOUT_CODES includes expected codes", () => {
    expect(LAYOUT_CODES).toContain("he");
    expect(LAYOUT_CODES).toContain("ru");
    expect(LAYOUT_CODES.length).toBeGreaterThanOrEqual(10);
  });

  it("LAYOUT_NAMES has name for every code", () => {
    for (const code of LAYOUT_CODES) {
      expect(LAYOUT_NAMES[code]).toBeDefined();
      expect(typeof LAYOUT_NAMES[code]).toBe("string");
    }
  });

  it("isLayoutCode", () => {
    expect(isLayoutCode("he")).toBe(true);
    expect(isLayoutCode("ru")).toBe(true);
    expect(isLayoutCode("")).toBe(false);
    expect(isLayoutCode("xx")).toBe(false);
  });
});
