import { describe, expect, it } from "vitest";
import {
  cssRgbToHex,
  DECK_BACKGROUNDS,
  isLightBackground,
  normalizeHex,
  relativeLuminance,
  shouldInvertDeck,
} from "@/lib/deckBackground";

describe("sunum arka planı", () => {
  it("hex değerlerini normalleştirir, geçersizi reddeder", () => {
    expect(normalizeHex("#FFF")).toBe("#ffffff");
    expect(normalizeHex("0b1530")).toBe("#0b1530");
    expect(normalizeHex("#12345")).toBeNull();
    expect(normalizeHex("red")).toBeNull();
    expect(normalizeHex(null)).toBeNull();
  });

  it("parlaklık uçları doğru", () => {
    expect(relativeLuminance("#000000")).toBe(0);
    expect(relativeLuminance("#ffffff")).toBeCloseTo(1);
  });

  it("açık/koyu ayrımı", () => {
    expect(isLightBackground("#000000")).toBe(false);
    expect(isLightBackground("#0b1530")).toBe(false);
    expect(isLightBackground("#ffffff")).toBe(true);
    expect(isLightBackground("#f6f0e1")).toBe(true);
    // Orta ton: koyu yazı daha okunur
    expect(isLightBackground("#9a9a9a")).toBe(true);
    expect(isLightBackground("#555555")).toBe(false);
  });

  it("hazır renklerin kimlikleri benzersiz ve geçerli", () => {
    const ids = new Set(DECK_BACKGROUNDS.map((b) => b.id));
    expect(ids.size).toBe(DECK_BACKGROUNDS.length);
    for (const b of DECK_BACKGROUNDS) expect(normalizeHex(b.color)).toBe(b.color);
    // Hem koyu hem açık seçenek var
    expect(DECK_BACKGROUNDS.some((b) => isLightBackground(b.color))).toBe(true);
    expect(DECK_BACKGROUNDS.some((b) => !isLightBackground(b.color))).toBe(true);
  });
});

describe("sunum tonu algılama", () => {
  it("hesaplanmış rengi hex'e çevirir", () => {
    expect(cssRgbToHex("rgb(22, 36, 46)")).toBe("#16242e");
    expect(cssRgbToHex("rgba(255, 255, 255, 0.5)")).toBe("#ffffff");
    expect(cssRgbToHex("transparent")).toBeNull();
  });

  it("koyu tasarlanmış sunum (beyaz yazı): yalnız açık zeminde çevrilir", () => {
    expect(shouldInvertDeck("#000000", "#ffffff")).toBe(false);
    expect(shouldInvertDeck("#0b1530", "#ffffff")).toBe(false);
    expect(shouldInvertDeck("#ffffff", "#ffffff")).toBe(true);
  });

  it("açık tasarlanmış sunum (koyu yazı): yalnız koyu zeminde çevrilir", () => {
    expect(shouldInvertDeck("#ffffff", "#16242e")).toBe(false);
    expect(shouldInvertDeck("#000000", "#16242e")).toBe(true);
  });

  it("yazı rengi okunamazsa koyu tasarım varsayılır", () => {
    expect(shouldInvertDeck("#000000", null)).toBe(false);
    expect(shouldInvertDeck("#ffffff", null)).toBe(true);
  });
});
