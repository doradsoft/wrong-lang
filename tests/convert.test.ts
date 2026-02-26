import { describe, expect, it } from "vitest";
import { makeConverter } from "../src/layouts/convert";

describe("makeConverter", () => {
  it("roundtrips: fromEn then toEn restores original", () => {
    const map = { a: "1", b: "2", c: "3" };
    const c = makeConverter(map);
    expect(c.toEn(c.fromEn("abc"))).toBe("abc");
    expect(c.fromEn(c.toEn("123"))).toBe("123");
  });

  it("toEn maps layout chars to QWERTY", () => {
    const map = { a: "1", b: "2" };
    const c = makeConverter(map);
    expect(c.toEn("12")).toBe("ab");
  });

  it("fromEn maps QWERTY to layout chars", () => {
    const map = { a: "1", b: "2" };
    const c = makeConverter(map);
    expect(c.fromEn("ab")).toBe("12");
  });

  it("unchanged chars pass through", () => {
    const map = { a: "x" };
    const c = makeConverter(map);
    expect(c.toEn("x")).toBe("a");
    expect(c.toEn("z")).toBe("z");
    expect(c.fromEn("z")).toBe("z");
  });
});
