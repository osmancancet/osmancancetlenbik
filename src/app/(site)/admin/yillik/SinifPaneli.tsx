"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, RefreshCw, Trash2, UserPlus } from "lucide-react";

export type StudentRow = { id: string; fullName: string };
export type NoteRow = {
  id: string;
  fromId: string;
  toId: string;
  message: string;
  consentAt: string;
};

const btn =
  "inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-strong)] text-sm hover:border-[var(--accent)] disabled:opacity-50";

/** Sınıf kodu, sınıf listesi ve arkadaş notlarının denetimi. */
export function SinifPaneli({
  students,
  notes,
  current,
  initialCode,
  onNoteDeleted,
  onError,
}: {
  students: StudentRow[];
  notes: NoteRow[];
  /** Yıllığa gidecek olanlar: her yazan-alan çifti için en son not. */
  current: NoteRow[];
  initialCode: string | null;
  onNoteDeleted: (id: string) => void;
  onError: (msg: string | null) => void;
}) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [names, setNames] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const nameOf = (id: string) => students.find((s) => s.id === id)?.fullName ?? "?";
  const currentIds = new Set(current.map((n) => n.id));

  async function call(url: string, init: RequestInit) {
    setBusy(true);
    onError(null);
    setInfo("");
    try {
      const res = await fetch(url, init);
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error);
      return json;
    } catch (e) {
      onError((e as Error).message || "İşlem yapılamadı. Yeniden deneyin.");
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function renewCode() {
    if (code && !confirm("Eski kod ve bağlantı artık çalışmayacak. Yeni kod üretilsin mi?")) return;
    const j = await call("/api/admin/yillik/sinif", { method: "PUT" });
    if (j) setCode(j.code);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${location.origin}/yillik/arkadas#${code}`);
      setInfo("Bağlantı kopyalandı.");
    } catch {
      onError("Kopyalanamadı.");
    }
  }

  async function addNames() {
    const list = names.split("\n").map((n) => n.trim()).filter(Boolean);
    const j = await call("/api/admin/yillik/sinif", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ names: list }),
    });
    if (!j) return;
    setNames("");
    setInfo(`${j.added} kişi eklendi.`);
    router.refresh();
  }

  async function removeStudent(s: StudentRow) {
    const n = notes.filter((x) => x.fromId === s.id || x.toId === s.id).length;
    if (!confirm(`${s.fullName} listeden çıkarılsın mı? Yazdığı ve aldığı ${n} not da kalıcı olarak silinir.`)) return;
    if (!(await call(`/api/admin/yillik/sinif/${s.id}`, { method: "DELETE" }))) return;
    notes.filter((x) => x.fromId === s.id || x.toId === s.id).forEach((x) => onNoteDeleted(x.id));
    router.refresh();
  }

  async function removeNote(n: NoteRow) {
    if (!confirm(`${nameOf(n.fromId)} adlı öğrencinin notu kalıcı olarak silinsin mi?`)) return;
    if (await call(`/api/admin/yillik/not/${n.id}`, { method: "DELETE" })) onNoteDeleted(n.id);
  }

  return (
    <section className="mb-12">
      <h2 className="text-lg font-semibold mb-4">Arkadaş notları</h2>

      <div className="card rounded-lg p-4 mb-4 flex flex-wrap items-center gap-3">
        <span className="text-sm text-[var(--fg-muted)]">Sınıf kodu</span>
        <code className="text-lg tracking-widest">{code ?? "henüz yok"}</code>
        {code && (
          <button type="button" onClick={copyLink} className={btn}>
            <Copy className="w-4 h-4" /> Kodlu bağlantıyı kopyala
          </button>
        )}
        <button type="button" onClick={renewCode} disabled={busy} className={btn}>
          <RefreshCw className="w-4 h-4" /> {code ? "Kodu değiştir" : "Kod üret"}
        </button>
        <span role="status" className="text-sm text-[var(--accent)]">{info}</span>
      </div>

      <p className="text-sm text-[var(--fg-muted)] mb-3">
        {students.length} öğrenci, {current.length} not.{" "}
        {students.filter((s) => !current.some((n) => n.toId === s.id)).length} kişi henüz not
        almadı. Uygunsuz notları indirmeden önce silin.
      </p>

      <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {students.map((s) => {
          const got = notes.filter((n) => n.toId === s.id);
          const count = got.filter((n) => currentIds.has(n.id)).length;
          return (
            <li key={s.id}>
              <details>
                <summary className="flex items-center gap-3 py-2.5 cursor-pointer text-sm">
                  <span className="flex-1">{s.fullName}</span>
                  <span className={count ? "text-[var(--fg-muted)]" : "text-red-400"}>
                    {count ? `${count} not aldı` : "Not almadı"}
                  </span>
                </summary>
                <ul className="pb-3 space-y-3">
                  {got.map((n) => (
                    <li
                      key={n.id}
                      className={`flex gap-3 text-sm ${currentIds.has(n.id) ? "" : "opacity-60"}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="break-words">{n.message}</p>
                        <p className="text-xs text-[var(--fg-subtle)] mt-1">
                          {nameOf(n.fromId)}, KVKK onayı{" "}
                          {new Date(n.consentAt).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}
                          {!currentIds.has(n.id) && " (eski not, aktarılmaz)"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeNote(n)}
                        disabled={busy}
                        aria-label={`${nameOf(n.fromId)} notunu sil`}
                        className="p-2 text-[var(--fg-subtle)] hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => removeStudent(s)}
                      disabled={busy}
                      className="text-xs text-[var(--fg-subtle)] hover:text-red-400"
                    >
                      {s.fullName} adını listeden çıkar
                    </button>
                  </li>
                </ul>
              </details>
            </li>
          );
        })}
      </ul>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-[var(--fg-muted)]">Listeye öğrenci ekle</summary>
        <label htmlFor="sinif-adlar" className="block mt-3 mb-2">Her satıra bir ad soyad</label>
        <textarea
          id="sinif-adlar"
          rows={5}
          value={names}
          onChange={(e) => setNames(e.target.value)}
          className="w-full max-w-md px-3 py-2 rounded-md bg-[var(--bg-card)] border border-[var(--border-strong)]"
        />
        <div className="mt-2">
          <button type="button" onClick={addNames} disabled={busy || !names.trim()} className={btn}>
            <UserPlus className="w-4 h-4" /> Ekle
          </button>
        </div>
      </details>
    </section>
  );
}
