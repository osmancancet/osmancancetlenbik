"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Printer, RotateCcw } from "lucide-react";
import {
  IHLAL_GUNCELLEME,
  VERI_TURLERI,
  ihlaller,
  type VeriTuru,
} from "@/data/veriIhlalleri";
import { ONCELIK_ADI, dilekce, planUret, sureler } from "./plan";

/**
 * Sızan verileri işaretle, sırasıyla ne yapacağını gör. Hiçbir seçim ya da
 * metin sunucuya gitmiyor, tarayıcıda da saklanmıyor; bu yüzden T.C. kimlik
 * numarası gibi bir alan bilerek istenmiyor.
 */

const alan =
  "w-full px-4 py-2.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--fg)] text-sm focus:outline-none focus:border-[var(--accent)]";
const dugme =
  "inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--border-strong)] text-sm text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors";

export function VerimSizdiClient() {
  const [ihlalId, setIhlalId] = useState("");
  const [secili, setSecili] = useState<VeriTuru[]>([]);
  const [biten, setBiten] = useState<string[]>([]);
  const [kurum, setKurum] = useState("");
  const [adSoyad, setAdSoyad] = useState("");
  const [tarih, setTarih] = useState("");
  const [kopya, setKopya] = useState<"yok" | "tamam" | "hata">("yok");

  const ihlal = ihlaller.find((i) => i.id === ihlalId);
  const plan = useMemo(() => planUret(secili), [secili]);
  const adimlar = plan.flatMap((g) => g.adimlar);
  const bitenSayisi = adimlar.filter((a) => biten.includes(a.id)).length;
  const metin = dilekce({ kurum, adSoyad });
  const sure = sureler(tarih);

  function ihlalSec(id: string) {
    const yeni = ihlaller.find((i) => i.id === id);
    setIhlalId(id);
    setSecili(yeni ? [...yeni.veriler] : []);
    setKurum(yeni?.ad ?? "");
    setBiten([]);
  }

  function degistir<T>(liste: T[], oge: T) {
    return liste.includes(oge) ? liste.filter((x) => x !== oge) : [...liste, oge];
  }

  async function kopyala() {
    try {
      await navigator.clipboard.writeText(metin);
      setKopya("tamam");
    } catch {
      setKopya("hata");
    }
    setTimeout(() => setKopya("yok"), 2500);
  }

  return (
    <div className="space-y-10">
      <section>
        <label htmlFor="ihlal" className="block text-lg font-semibold text-[var(--fg)] mb-2">
          1. Verin nereden sızdı?
        </label>
        <select id="ihlal" value={ihlalId} onChange={(e) => ihlalSec(e.target.value)} className={alan}>
          <option value="">Listede yok / bilmiyorum</option>
          {ihlaller.map((i) => (
            <option key={i.id} value={i.id}>
              {i.ad}
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs text-[var(--fg-subtle)] leading-relaxed">
          Aralık 2026 KVKK duyurularından bir seçki ({IHLAL_GUNCELLEME}). Kurumun burada olması
          senin verinin sızdığı anlamına gelmez; burada olmaması da sızmadığı anlamına gelmez.{" "}
          <a
            href="https://www.kvkk.gov.tr/veri-ihlali-bildirimi/"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-[var(--accent)]"
          >
            KVKK&apos;nın tam listesi
          </a>
        </p>

        {ihlal && (
          <div className="mt-4 border-s-[3px] border-[var(--accent)] bg-[var(--accent-soft)] rounded-e-md px-5 py-4 text-sm text-[var(--fg-muted)] leading-relaxed space-y-1">
            <p>
              <strong className="text-[var(--fg)]">Etkilenenler:</strong> {ihlal.kim}
            </p>
            <p>
              <strong className="text-[var(--fg)]">Kişi sayısı:</strong> {ihlal.sayi}
            </p>
            {ihlal.not && <p>{ihlal.not}</p>}
            {ihlal.kategoriDuzeyi && (
              <p>
                Duyuru yalnızca genel kategori veriyor. Aşağıdaki işaretler tedbir amaçlı; sana gelen
                bildirimde ne yazıyorsa ona göre düzelt.
              </p>
            )}
            <a
              href={ihlal.kaynak}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
            >
              Kaynak <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </section>

      <fieldset>
        <legend className="text-lg font-semibold text-[var(--fg)] mb-3">2. Hangi bilgilerin sızdı?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {VERI_TURLERI.map((t) => (
            <label
              key={t.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-md border cursor-pointer text-sm transition-colors ${
                secili.includes(t.id)
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]"
                  : "border-[var(--border-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              <input
                type="checkbox"
                checked={secili.includes(t.id)}
                onChange={() => setSecili((s) => degistir(s, t.id))}
                className="w-4 h-4 shrink-0 accent-[var(--accent)]"
              />
              {t.ad}
            </label>
          ))}
        </div>
      </fieldset>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h2 className="text-lg font-semibold text-[var(--fg)]">3. Senin yapılacaklar listen</h2>
          {plan.length > 0 && (
            <div className="flex gap-2 print:hidden">
              <button type="button" onClick={() => window.print()} className={dugme}>
                <Printer className="w-4 h-4" /> Yazdır
              </button>
              <button type="button" onClick={() => ihlalSec("")} className={dugme}>
                <RotateCcw className="w-4 h-4" /> Sıfırla
              </button>
            </div>
          )}
        </div>

        {plan.length === 0 ? (
          <p className="card rounded-lg p-6 text-sm text-[var(--fg-muted)]">
            Yukarıdan bir kurum seç ya da sızan bilgileri işaretle; listen burada çıkacak.
          </p>
        ) : (
          <div className="space-y-6">
            <p className="text-sm text-[var(--fg-muted)]" aria-live="polite">
              {adimlar.length} adımdan {bitenSayisi} tanesi tamam.
            </p>
            {plan.map((g) => (
              <div key={g.oncelik}>
                <h3 className="text-sm font-semibold text-[var(--accent)] mb-2">{ONCELIK_ADI[g.oncelik]}</h3>
                <ul className="space-y-2">
                  {g.adimlar.map((a) => {
                    const tamam = biten.includes(a.id);
                    return (
                      <li key={a.id} className="card rounded-lg px-5 py-4 flex items-start gap-3">
                        <input
                          id={`adim-${a.id}`}
                          type="checkbox"
                          checked={tamam}
                          onChange={() => setBiten((b) => degistir(b, a.id))}
                          className="mt-1 w-4 h-4 shrink-0 accent-[var(--accent)]"
                        />
                        <div className="min-w-0">
                          <label
                            htmlFor={`adim-${a.id}`}
                            className={`font-medium cursor-pointer ${
                              tamam ? "line-through text-[var(--fg-subtle)]" : "text-[var(--fg)]"
                            }`}
                          >
                            {a.baslik}
                          </label>
                          <p className="mt-1 text-sm text-[var(--fg-muted)] leading-relaxed">{a.aciklama}</p>
                          {a.baglanti && (
                            <a
                              href={a.baglanti.url}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline"
                            >
                              {a.baglanti.ad} <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="border-s-[3px] border-red-500 bg-[var(--bg-card)] rounded-e-md px-5 py-3 text-sm text-[var(--fg)]">
              <strong>Paran gittiyse listeyi bırak:</strong> önce bankanı ara, sonra mesajları ve dekontu
              silmeden polise ya da savcılığa git.
            </p>
          </div>
        )}
      </section>

      <section className="print:hidden">
        <h2 className="text-lg font-semibold text-[var(--fg)] mb-1">4. Kuruma gönderilecek hazır dilekçe</h2>
        <p className="text-sm text-[var(--fg-muted)] mb-4 leading-relaxed">
          Metni kopyala, köşeli parantezleri doldur ve kurumun KVKK başvuru kanalından gönder.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 mb-3">
          <div>
            <label htmlFor="kurum" className="block text-sm text-[var(--fg-muted)] mb-1">Kurum adı</label>
            <input id="kurum" value={kurum} onChange={(e) => setKurum(e.target.value)} className={alan} />
          </div>
          <div>
            <label htmlFor="ad" className="block text-sm text-[var(--fg-muted)] mb-1">Adın soyadın (isteğe bağlı)</label>
            <input id="ad" autoComplete="off" value={adSoyad} onChange={(e) => setAdSoyad(e.target.value)} className={alan} />
          </div>
        </div>
        <textarea readOnly aria-label="Dilekçe metni" value={metin} rows={14} className={`${alan} leading-relaxed`} />
        <button type="button" onClick={kopyala} className={`${dugme} mt-3`}>
          {kopya === "tamam" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span aria-live="polite">
            {kopya === "tamam" ? "Kopyalandı" : kopya === "hata" ? "Kopyalanamadı, metni elle seç" : "Dilekçeyi kopyala"}
          </span>
        </button>

        <div className="card rounded-lg px-5 py-4 mt-6">
          <label htmlFor="tarih" className="block text-sm font-medium text-[var(--fg)] mb-2">
            Başvuruyu hangi gün yaptın?
          </label>
          <input id="tarih" type="date" value={tarih} onChange={(e) => setTarih(e.target.value)} className={`${alan} sm:w-56`} />
          {sure && (
            <p className="mt-3 text-sm text-[var(--fg-muted)] leading-relaxed" aria-live="polite">
              Kurumun cevap için son günü <strong className="text-[var(--fg)]">{sure.cevapSonGun}</strong>. Cevap
              gelmezse ya da yetersizse Kurula şikâyet için en son gün{" "}
              <strong className="text-[var(--fg)]">{sure.sikayetSonGun}</strong>. Cevap aldıysan süre daha kısa
              olabilir: cevabı öğrendiğin günden itibaren 30 gün.{" "}
              <a href="https://sikayet.kvkk.gov.tr/" target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline">
                KVKK şikâyet sayfası
              </a>
            </p>
          )}
        </div>
      </section>

      <p className="text-xs text-[var(--fg-subtle)] leading-relaxed">
        Bu araç genel bilgilendirme içindir, hukuki danışmanlık değildir. Seçimlerin ve yazdıkların
        kaydedilmez; sayfayı kapatınca silinir.
      </p>
    </div>
  );
}
