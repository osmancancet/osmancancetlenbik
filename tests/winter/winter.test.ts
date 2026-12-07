import { describe, expect, it } from "vitest";
import { arcPoint, easeThrow, flightDuration, isWinterSeason } from "@/lib/winter";

const ist = (y: number, m: number, d: number, h = 12) =>
  // İstanbul UTC+3: yerel saat h → UTC h-3
  new Date(Date.UTC(y, m - 1, d, h - 3));

describe("yılbaşı sezonu", () => {
  it("1 Aralık – 10 Ocak arası açık", () => {
    expect(isWinterSeason(ist(2026, 12, 1, 0))).toBe(true);
    expect(isWinterSeason(ist(2026, 12, 31))).toBe(true);
    expect(isWinterSeason(ist(2027, 1, 10, 23))).toBe(true);
  });

  it("dışında kapalı", () => {
    expect(isWinterSeason(ist(2026, 11, 30, 23))).toBe(false);
    expect(isWinterSeason(ist(2027, 1, 11, 0))).toBe(false);
    expect(isWinterSeason(ist(2026, 7, 15))).toBe(false);
  });

  it("gün sınırında Türkiye saatini kullanır", () => {
    // 30 Kasım 22:00 UTC = 1 Aralık 01:00 İstanbul
    expect(isWinterSeason(new Date(Date.UTC(2026, 10, 30, 22)))).toBe(true);
  });
});

describe("kar topu yörüngesi", () => {
  const a = { x: 20, y: 30 };
  const b = { x: 820, y: 500 };

  it("başlangıçtan çıkar, hedefe varır", () => {
    expect(arcPoint(a, b, 0)).toEqual(a);
    const end = arcPoint(a, b, 1);
    expect(end.x).toBeCloseTo(b.x);
    expect(end.y).toBeCloseTo(b.y);
  });

  it("yolun ortasında iki uçtan da yukarıda (kavisli) durur", () => {
    // Yukarıdan aşağı atışta kavis başlangıç yüksekliğini aşmaz ama
    // düz çizginin belirgin şekilde üstünde kalır.
    const mid = arcPoint(a, b, 0.5);
    const straightMidY = (a.y + b.y) / 2;
    expect(mid.y).toBeLessThan(straightMidY - 50);
  });

  it("süre mesafeyle artar ve sınırlı kalır", () => {
    const near = flightDuration(a, { x: 30, y: 40 });
    const far = flightDuration(a, b);
    const huge = flightDuration(a, { x: 5000, y: 5000 });
    expect(near).toBeGreaterThanOrEqual(320);
    expect(far).toBeGreaterThan(near);
    expect(huge).toBe(900);
  });

  it("zaman eğrisi 0→0, 1→1 ve tekdüze artan", () => {
    expect(easeThrow(0)).toBe(0);
    expect(easeThrow(1)).toBe(1);
    let prev = -1;
    for (let i = 0; i <= 10; i++) {
      const v = easeThrow(i / 10);
      expect(v).toBeGreaterThan(prev);
      prev = v;
    }
  });
});
