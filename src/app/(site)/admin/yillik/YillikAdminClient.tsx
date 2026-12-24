"use client";

import { useMemo, useState } from "react";
import { Download, ExternalLink, Trash2 } from "lucide-react";
import { nameKey } from "@/lib/yillik";

export type YearbookRow = {
  id: string;
  fullName: string;
  shortLine: string | null;
  message: string;
  thanks: string;
  consentAt: string;
  consentVersion: string;
  createdAt: string;
};

const photoUrl = (id: string) => `/api/admin/yillik/${id}`;

async function photoAsDataUrl(id: string): Promise<string> {
  const res = await fetch(photoUrl(id));
  if (!res.ok) throw new Error("photo");
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

export function YillikAdminClient({ initial }: { initial: YearbookRow[] }) {
  const [rows, setRows] = useState(initial);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Kayıtlar yeniden eskiye sıralı: her addan ilk görülen en günceldir.
  const latest = useMemo(() => {
    const seen = new Map<string, string>();
    for (const r of rows) {
      const k = nameKey(r.fullName);
      if (!seen.has(k)) seen.set(k, r.id);
    }
    return new Set(seen.values());
  }, [rows]);

  /** Fotoğraflar tek tek çekilir; böylece sunucu yanıt boyutu sınırına takılmaz. */
  async function download() {
    setError(null);
    const list = rows.filter((r) => latest.has(r.id)).reverse();
    const out = [];
    try {
      for (const [i, r] of list.entries()) {
        setProgress(i + 1);
        out.push({
          ad: r.fullName,
          satir: r.shortLine ?? "",
          yazi: r.message,
          tesekkur: r.thanks,
          foto: await photoAsDataUrl(r.id),
        });
      }
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(out)], { type: "application/json" })
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "yillik-gelenler.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch {
      setError("Fotoğraflar indirilemedi. Yeniden deneyin.");
    } finally {
      setProgress(null);
    }
  }

  async function remove(r: YearbookRow) {
    if (!confirm(`${r.fullName} kaydı kalıcı olarak silinsin mi?`)) return;
    setError(null);
    const res = await fetch(photoUrl(r.id), { method: "DELETE" }).catch(() => null);
    if (!res?.ok) return setError("Kayıt silinemedi.");
    setRows((all) => all.filter((x) => x.id !== r.id));
  }

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Yıllık</h1>
          <p className="text-sm text-[var(--fg-muted)] mt-1">
            {latest.size} kişi gönderdi. Yeniden gönderen olursa en son hâli aktarılır.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/yillik"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] text-sm hover:border-[var(--accent)]"
          >
            <ExternalLink className="w-4 h-4" /> Formu aç
          </a>
          <button
            type="button"
            onClick={download}
            disabled={!rows.length || progress !== null}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--bg)] text-sm font-medium disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {progress === null ? "Yıllık için indir" : `${progress} / ${latest.size}`}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400 mb-4">
          {error}
        </p>
      )}

      {rows.length === 0 && (
        <p className="text-[var(--fg-muted)]">Henüz gönderim yok.</p>
      )}

      <ul className="grid lg:grid-cols-2 gap-4">
        {rows.map((r) => (
          <li
            key={r.id}
            className={`card rounded-lg p-4 flex gap-4 ${latest.has(r.id) ? "" : "opacity-60"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl(r.id)}
              alt={r.fullName}
              loading="lazy"
              className="w-24 h-28 object-cover rounded-md shrink-0"
            />
            <div className="min-w-0 flex-1 text-sm">
              <div className="flex justify-between gap-2">
                <h2 className="font-medium text-base">{r.fullName}</h2>
                <button
                  type="button"
                  onClick={() => remove(r)}
                  aria-label={`${r.fullName} kaydını sil`}
                  className="text-[var(--fg-subtle)] hover:text-red-400 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {!latest.has(r.id) && (
                <p className="text-xs text-[var(--accent)]">Eski gönderim, aktarılmaz</p>
              )}
              {r.shortLine && <p className="text-[var(--fg-muted)]">{r.shortLine}</p>}
              <p className="mt-2 whitespace-pre-wrap break-words">{r.message}</p>
              <p className="mt-2 text-[var(--fg-muted)] whitespace-pre-wrap break-words">
                Hocalarına: {r.thanks}
              </p>
              <time dateTime={r.consentAt} className="block mt-2 text-xs text-[var(--fg-subtle)]">
                KVKK onayı ve yayın izni:{" "}
                {new Date(r.consentAt).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })} (metin{" "}
                {r.consentVersion})
              </time>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
