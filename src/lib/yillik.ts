import { z } from "zod";

/**
 * Program yıllığı — form sınırları ve ayarlar. Herkese açık form, API ve
 * admin paneli aynı değerleri buradan okur.
 */

/** Formun kapanacağı an. `null` → form açık. */
export const YEARBOOK_DEADLINE: Date | null = null;

/** Formla toplanan kayıtların en geç silineceği tarih (aydınlatma metninde görünür). */
export const YEARBOOK_RETENTION_UNTIL = "30 Eylül 2027";

/** Aydınlatma metni değişirse artırın; her kayıt onayladığı sürümü saklar. */
export const YEARBOOK_CONSENT_VERSION = "2026-12b";
export const NOTE_CONSENT_VERSION = "2026-12-not";

export const LIMITS = { shortLine: 60, message: 500, thanks: 200, note: 200 } as const;

/** Tarayıcı fotoğrafı bu kenara küçültür; sunucu daha büyüğünü reddeder. */
export const PHOTO_SIDE = 640;
export const PHOTO_MAX_BYTES = 400_000;

export function yearbookOpen(now = new Date()): boolean {
  return !YEARBOOK_DEADLINE || now < YEARBOOK_DEADLINE;
}

const PREFIX = "data:image/jpeg;base64,";

/** Fotoğrafı doğrulayıp saf base64 döner. Form yalnız JPEG üretir; içerik de JPEG imzası taşımalı. */
export function photoBase64(dataUrl: string): string | null {
  if (!dataUrl.startsWith(PREFIX)) return null;
  const bytes = Buffer.from(dataUrl.slice(PREFIX.length), "base64");
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  return isJpeg && bytes.length <= PHOTO_MAX_BYTES ? bytes.toString("base64") : null;
}

/** Aynı kişinin farklı yazılmış adlarını eşleştirir (büyük/küçük harf, Türkçe harf, boşluk). */
export function nameKey(name: string): string {
  return name
    .normalize("NFC")
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const YearbookSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Adınızı ve soyadınızı yazın")
    .max(80, "Ad soyad çok uzun")
    .transform((v) => v.replace(/\s+/g, " ")),
  shortLine: z
    .string()
    .trim()
    .max(LIMITS.shortLine, `Kısa satır en çok ${LIMITS.shortLine} karakter olabilir`)
    .optional()
    .transform((v) => (v ? v : undefined)),
  message: z
    .string()
    .trim()
    .min(1, "Yıllık yazınızı ekleyin")
    .max(LIMITS.message, `Yıllık yazısı en çok ${LIMITS.message} karakter olabilir`),
  thanks: z
    .string()
    .trim()
    .min(1, "Hocalarınıza bir teşekkür notu yazın")
    .max(LIMITS.thanks, `Teşekkür notu en çok ${LIMITS.thanks} karakter olabilir`),
  photo: z
    .string({ message: "Fotoğrafınızı ekleyin" })
    .min(1, "Fotoğrafınızı ekleyin")
    .max(Math.ceil((PHOTO_MAX_BYTES * 4) / 3) + 100, "Fotoğraf çok büyük"),
  consent: z.literal(true, {
    message: "Göndermek için aydınlatma metnini onaylamanız gerekiyor",
  }),
  publish: z.literal(true, {
    message: "Yıllıkta yer almak için yayın izni vermeniz gerekiyor",
  }),
  // Honeypot — botlar doldurur, insanlar görmez.
  website: z.string().max(200).optional(),
});

/** Sınıf kodu: karışan harf ve rakamlar (0/O, 1/I/L) kullanılmaz. */
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const CODE_LENGTH = 8;

export function newClassCode(): string {
  // 248 = 31 * 8; üstünü atmak harfleri eşit olasılıklı tutar.
  let code = "";
  while (code.length < CODE_LENGTH) {
    for (const b of crypto.getRandomValues(new Uint8Array(16))) {
      if (b < 248 && code.length < CODE_LENGTH) code += CODE_CHARS[b % CODE_CHARS.length];
    }
  }
  return code;
}

export const normalizeCode = (v: string) => v.toUpperCase().replace(/[^A-Z0-9]/g, "");

export const NoteSchema = z
  .object({
    code: z.string().max(40),
    fromId: z.string().min(1, "Kendi adınızı seçin").max(40),
    toId: z.string().min(1, "Arkadaşınızı seçin").max(40),
    message: z
      .string()
      .transform((v) => v.replace(/\s+/g, " ").trim())
      .pipe(
        z
          .string()
          .min(1, "Notunuzu yazın")
          .max(LIMITS.note, `Not en çok ${LIMITS.note} karakter olabilir`)
      ),
    consent: z.literal(true, {
      message: "Göndermek için aydınlatma metnini onaylamanız gerekiyor",
    }),
    publish: z.literal(true, {
      message: "Notunuzun yıllıkta yer alması için yayın izni vermeniz gerekiyor",
    }),
    website: z.string().max(200).optional(),
  })
  .refine((d) => d.fromId !== d.toId, {
    path: ["toId"],
    message: "Kendinize not yazamazsınız, bir arkadaşınızı seçin",
  });

/** Yeniden eskiye sıralı listeden, her anahtar için yalnız en güncel kaydı bırakır. */
export function latestBy<T>(rows: T[], key: (row: T) => string): T[] {
  const seen = new Set<string>();
  return rows.filter((r) => {
    const k = key(r);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
