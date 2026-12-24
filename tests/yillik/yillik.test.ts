import { describe, expect, it } from "vitest";
import {
  NoteSchema,
  PHOTO_MAX_BYTES,
  YearbookSchema,
  latestBy,
  nameKey,
  newClassCode,
  normalizeCode,
  photoBase64,
} from "@/lib/yillik";

const jpeg = (size: number, head = [0xff, 0xd8, 0xff]) => {
  const b = Buffer.alloc(size);
  Buffer.from(head).copy(b);
  return `data:image/jpeg;base64,${b.toString("base64")}`;
};
const valid = {
  fullName: "  Deneme   Öğrenci ",
  shortLine: "",
  message: "Merhaba",
  thanks: "Teşekkürler",
  photo: jpeg(100),
  consent: true,
  publish: true,
};
const field = (patch: object) =>
  YearbookSchema.safeParse({ ...valid, ...patch }).error?.issues[0]?.path[0];

describe("yıllık formu", () => {
  it("geçerli gönderimi temizleyip kabul eder", () => {
    const d = YearbookSchema.parse(valid);
    expect(d.fullName).toBe("Deneme Öğrenci");
    expect(d.shortLine).toBeUndefined();
  });

  it("eksik onay, boş ve uzun metni reddeder", () => {
    expect(field({ consent: false })).toBe("consent");
    expect(field({ publish: false })).toBe("publish");
    expect(field({ thanks: " " })).toBe("thanks");
    expect(field({ message: "a".repeat(501) })).toBe("message");
    expect(field({ photo: "" })).toBe("photo");
  });

  it("yalnız sınır içindeki gerçek JPEG'i çözer", () => {
    expect(photoBase64(jpeg(100))).toBe(jpeg(100).split(",")[1]);
    expect(photoBase64(jpeg(100, [0x89, 0x50, 0x4e]))).toBeNull();
    expect(photoBase64("data:image/svg+xml;base64,AAAA")).toBeNull();
    expect(photoBase64(jpeg(PHOTO_MAX_BYTES + 1))).toBeNull();
  });

  it("aynı adın farklı yazımlarını eşleştirir", () => {
    expect(nameKey("IŞIL  ÇİĞDEM")).toBe(nameKey("Işıl Çiğdem"));
    expect(nameKey("isil cigdem")).toBe(nameKey("Işıl Çiğdem"));
  });
});

describe("arkadaş notları", () => {
  const note = { code: "x", fromId: "a", toId: "b", message: " İyi ki\n\nvarsın ", consent: true, publish: true };

  it("notu tek paragrafa indirir, kendine notu ve eksik izni reddeder", () => {
    expect(NoteSchema.parse(note).message).toBe("İyi ki varsın");
    expect(NoteSchema.safeParse({ ...note, toId: "a" }).error?.issues[0]?.path[0]).toBe("toId");
    expect(NoteSchema.safeParse({ ...note, publish: false }).success).toBe(false);
    expect(NoteSchema.safeParse({ ...note, message: " \n " }).success).toBe(false);
    expect(NoteSchema.safeParse({ ...note, message: "a".repeat(201) }).success).toBe(false);
  });

  it("okunaklı kod üretir, girişteki boşluk ve küçük harfi hoş görür", () => {
    const code = newClassCode();
    expect(code).toMatch(/^[A-HJKMNP-Z2-9]{8}$/);
    expect(normalizeCode(` ${code.slice(0, 4).toLowerCase()} ${code.slice(4)}`)).toBe(code);
  });

  it("aynı kişiye yazılan notlardan yalnız en yenisini bırakır", () => {
    const rows = [{ k: "a>b", v: 2 }, { k: "a>c", v: 1 }, { k: "a>b", v: 1 }];
    expect(latestBy(rows, (r) => r.k)).toEqual(rows.slice(0, 2));
  });
});
