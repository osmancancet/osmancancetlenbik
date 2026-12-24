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
export const YEARBOOK_CONSENT_VERSION = "2026-12";

export const LIMITS = { shortLine: 60, message: 500, thanks: 200 } as const;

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
