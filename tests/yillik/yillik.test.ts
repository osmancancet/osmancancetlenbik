import { describe, expect, it } from "vitest";
import { PHOTO_MAX_BYTES, YearbookSchema, photoBase64, nameKey } from "@/lib/yillik";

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
