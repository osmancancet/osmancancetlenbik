/**
 * Sunum arka planı: hazır renkler ve rengin açık mı koyu mu olduğu.
 *
 * Sunumların tamamı siyah zemin + beyaz yazıyla tasarlandı. Koyu bir renk
 * seçilince yalnız zemin değişir. Açık bir renk seçilince (aydınlık sınıf,
 * zayıf projeksiyon) slayt içeriği ters çevrilir — beyaz yazı koyu olur,
 * renklerin tonu korunur, fotoğraflar kendi rengine geri döndürülür.
 */

export type DeckBackground = {
  id: string;
  label: string;
  color: string;
};

export const DECK_BACKGROUNDS: DeckBackground[] = [
  { id: "black", label: "Siyah", color: "#000000" },
  { id: "navy", label: "Lacivert", color: "#0b1530" },
  { id: "graphite", label: "Antrasit", color: "#17191e" },
  { id: "forest", label: "Orman", color: "#06170e" },
  { id: "plum", label: "Mürdüm", color: "#1a0e24" },
  { id: "white", label: "Beyaz", color: "#ffffff" },
  { id: "cream", label: "Krem", color: "#f6f0e1" },
  { id: "mist", label: "Açık gri", color: "#e8ebf0" },
];

export const DEFAULT_DECK_BACKGROUND = "#000000";
export const DECK_BACKGROUND_KEY = "deck-bg";

/** "#abc" / "#aabbcc" → normalize "#aabbcc"; geçersizse null. */
export function normalizeHex(input: string | null | undefined): string | null {
  if (!input) return null;
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(input.trim());
  if (!m) return null;
  let h = m[1].toLowerCase();
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  return `#${h}`;
}

/** WCAG göreli parlaklığı (0 = siyah, 1 = beyaz). */
export function relativeLuminance(hex: string): number {
  const h = normalizeHex(hex) ?? DEFAULT_DECK_BACKGROUND;
  const ch = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = ch.map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

/**
 * Beyaz yazı mı, koyu yazı mı daha okunur? Eşik, siyah ve beyazla kontrast
 * oranlarının eşitlendiği nokta (≈0.179): bunun üstünde koyu yazı kazanır.
 */
export function isLightBackground(hex: string): boolean {
  return relativeLuminance(hex) > 0.179;
}

/**
 * Hesaplanmış CSS rengini ("rgb(22, 36, 46)" / "rgba(…)") hex'e çevirir.
 * Sunumun kendi tasarımının koyu mu açık mı olduğunu kök kutunun yazı
 * renginden anlamak için.
 */
export function cssRgbToHex(css: string): string | null {
  const m = /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(css);
  if (!m) return null;
  return (
    "#" +
    m
      .slice(1, 4)
      .map((n) => Math.min(255, Number(n)).toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Sunum içeriği ters çevrilmeli mi? Sunumların çoğu koyu tasarlandı (açık
 * yazı); birkaçı açık (koyu yazı). Seçilen zemin tasarımla aynı tondaysa
 * çevirme yok, ters tondaysa var.
 */
export function shouldInvertDeck(bg: string, deckTextColor: string | null): boolean {
  const designedDark = deckTextColor ? isLightBackground(deckTextColor) : true;
  return isLightBackground(bg) === designedDark;
}
