import { describe, expect, it } from "vitest";
import { VERI_TURLERI, ihlaller } from "@/data/veriIhlalleri";
import { dilekce, planUret, sureler } from "@/app/(site)/araclar/verim-sizdi/plan";

const idler = (...t: Parameters<typeof planUret>[0]) =>
  planUret(t).flatMap((g) => g.adimlar.map((a) => a.id));

describe("planUret", () => {
  it("seçim yoksa boş döner", () => expect(planUret([])).toEqual([]));
  it("kart sızınca ilk adım kartı kapatmak", () => expect(idler("kart")[0]).toBe("kart-kapat"));
  it("kimlik numarası için hat ve kredi sorgusu verir", () =>
    expect(idler("tckn")).toEqual(expect.arrayContaining(["hat-sorgula", "kredi-sorgula"])));
  it("ilgisiz adımı göstermez", () => expect(idler("eposta")).not.toContain("kart-kapat"));
  it("her veri türü kendine özgü en az bir adım üretir", () => {
    for (const t of VERI_TURLERI) expect(idler(t.id).length, t.id).toBeGreaterThan(1);
  });
});

describe("sureler", () => {
  it("30 ve 60 günü yıl sonunu aşarak hesaplar", () =>
    expect(sureler("2026-12-24")).toEqual({
      cevapSonGun: "23 Ocak 2027",
      sikayetSonGun: "22 Şubat 2027",
    }));
  it("geçersiz tarihte null döner", () => {
    expect(sureler("")).toBeNull();
    expect(sureler("2026-02-31")).toBeNull();
  });
});

describe("dilekce", () => {
  it("boş alanlarda yer tutucu bırakır", () => {
    const m = dilekce({ kurum: " ", adSoyad: "" });
    expect(m).toContain("[KURUM ADI]");
    expect(m).toContain("[AD SOYAD]");
  });
});

describe("ihlaller", () => {
  it("kimlikler tekil, kaynaklar https, veri listesi dolu", () => {
    expect(new Set(ihlaller.map((i) => i.id)).size).toBe(ihlaller.length);
    for (const i of ihlaller) {
      expect(i.kaynak).toMatch(/^https:\/\//);
      expect(i.veriler.length).toBeGreaterThan(0);
    }
  });
});
