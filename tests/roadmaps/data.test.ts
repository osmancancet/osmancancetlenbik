import { describe, expect, it } from "vitest";
import { allResources, categories, categoryOrder, roadmaps, tracks } from "@/data/roadmaps";

const slugs = new Set(roadmaps.map((r) => r.slug));

describe("yol haritaları verisi", () => {
  it("slug'lar benzersiz ve URL'ye uygun", () => {
    expect(slugs.size).toBe(roadmaps.length);
    for (const r of roadmaps) expect(r.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("her kategori sıralamada var ve en az bir haritası var", () => {
    expect([...categoryOrder].sort()).toEqual(Object.keys(categories).sort());
    for (const c of categoryOrder) {
      expect(roadmaps.some((r) => r.category === c), c).toBe(true);
    }
  });

  it("ön koşul, ilgili harita ve rota bağlantıları var olan haritalara gider", () => {
    for (const r of roadmaps) {
      for (const ref of [...(r.prerequisites ?? []), ...(r.related ?? [])]) {
        expect(slugs.has(ref), `${r.slug} → ${ref}`).toBe(true);
        expect(ref, `${r.slug} kendine bağlanıyor`).not.toBe(r.slug);
      }
    }
    for (const t of tracks) {
      for (const s of t.steps) expect(slugs.has(s), `${t.title} → ${s}`).toBe(true);
    }
  });

  it("her haritanın aşamaları, konuları ve kaynakları var", () => {
    for (const r of roadmaps) {
      expect(r.stages.length, r.slug).toBeGreaterThanOrEqual(4);
      expect(allResources(r).length, r.slug).toBeGreaterThanOrEqual(2);
      for (const s of r.stages) {
        expect(s.topics.length, `${r.slug} / ${s.title}`).toBeGreaterThanOrEqual(3);
        // İlerleme anahtarı konu metni: aynı aşamada tekrar ederse işaretler karışır.
        expect(new Set(s.topics).size, `${r.slug} / ${s.title}`).toBe(s.topics.length);
      }
    }
  });

  it("kaynak bağlantıları https ve alanları dolu", () => {
    for (const r of roadmaps) {
      for (const res of allResources(r)) {
        expect(res.url, `${r.slug} / ${res.title}`).toMatch(/^https:\/\/\S+$/);
        expect(res.title.trim().length).toBeGreaterThan(0);
        expect(res.provider.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("programlama dilleri: Go dahil 14 dil, her aşamada kaynak var", () => {
    const diller = roadmaps.filter((r) => r.category === "diller");
    expect(diller.length).toBe(14);
    expect(diller.map((r) => r.slug)).toContain("go");
    for (const r of diller) {
      for (const s of r.stages) {
        expect(s.resources?.length ?? 0, `${r.slug} / ${s.title}`).toBeGreaterThan(0);
      }
    }
  });

  it("sektörel haritalar: akademisyenler var, her birinde güvenli kullanım aşaması var", () => {
    const sektorel = roadmaps.filter((r) => r.category === "sektorel");
    expect(sektorel.map((r) => r.slug)).toContain("akademisyenler-icin-yapay-zeka");
    for (const r of sektorel) {
      expect(r.stages.some((s) => s.title === "Güvenli ve sorumlu kullanım"), r.slug).toBe(true);
    }
  });
});
