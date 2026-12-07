/**
 * Yılbaşı teması: ne zaman açık olduğu ve kar topunun yörüngesi.
 * Saf fonksiyonlar — sunucuda, tarayıcıda ve testte aynı sonucu verir.
 */

/** Tema 1 Aralık – 10 Ocak (dahil) arasında, Türkiye saatine göre açık. */
export function isWinterSeason(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Istanbul",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  return month === 12 || (month === 1 && day <= 10);
}

export type Point = { x: number; y: number };

/**
 * Atış süresi (ms): mesafeyle büyür ama sınırlı kalır — yakına atılan top
 * hantal, uzağa atılan top uzun sürmesin.
 */
export function flightDuration(from: Point, to: Point): number {
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  return Math.round(Math.min(900, Math.max(320, 260 + d * 0.45)));
}

/**
 * Kavisli yörünge: başlangıçla hedef arasında, yukarı doğru kabaran ikinci
 * derece Bézier eğrisi. `t` 0…1. Kavis yüksekliği mesafeyle orantılı.
 */
export function arcPoint(from: Point, to: Point, t: number): Point {
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  const lift = Math.min(260, 40 + d * 0.28);
  const cx = (from.x + to.x) / 2;
  const cy = Math.min(from.y, to.y) - lift;
  const u = 1 - t;
  return {
    x: u * u * from.x + 2 * u * t * cx + t * t * to.x,
    y: u * u * from.y + 2 * u * t * cy + t * t * to.y,
  };
}

/** Hızlanıp yavaşlamayan, sonda hafif hızlanan atış eğrisi (yerçekimi hissi). */
export function easeThrow(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t * (0.75 + 0.25 * t);
}
