"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, KeyRound, Send } from "lucide-react";
import { LIMITS } from "@/lib/yillik";
import { Consent, Count, Field, inputCls, type FormError } from "../YillikForm";

type Student = { id: string; fullName: string };

const primaryBtn =
  "inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-[var(--bg)] font-medium rounded-md hover:opacity-90 transition-opacity disabled:opacity-50";

async function post(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok, json };
}

export function ArkadasForm() {
  const [code, setCode] = useState("");
  const [students, setStudents] = useState<Student[] | null>(null);
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [publish, setPublish] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [written, setWritten] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<FormError>(null);
  const toRef = useRef<HTMLSelectElement>(null);

  async function enter(value: string) {
    setBusy(true);
    setError(null);
    try {
      const { ok, json } = await post("/api/yillik/sinif", { code: value });
      if (ok) setStudents(json.students);
      else setError({ msg: json.error || "Liste açılamadı.", field: "code" });
    } catch {
      setError({ msg: "Bağlantı hatası. Lütfen tekrar deneyin.", field: "code" });
    } finally {
      setBusy(false);
    }
  }

  // Panelden kopyalanan bağlantı kodu # sonrasında taşır; bu kısım sunucu kayıtlarına düşmez.
  useEffect(() => {
    const fromLink = decodeURIComponent(location.hash.slice(1));
    if (!/^[A-Za-z0-9]{8}$/.test(fromLink)) return;
    setCode(fromLink);
    void enter(fromLink);
  }, []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { ok, json } = await post("/api/yillik/not", {
        code, fromId, toId, message, consent, publish, website,
      });
      if (!ok) {
        return setError({ msg: json.error || "Gönderilemedi. Tekrar deneyin.", field: json.field ?? undefined });
      }
      setWritten((w) => (w.includes(toId) ? w : [...w, toId]));
      setToId("");
      setMessage("");
      toRef.current?.focus();
    } catch {
      setError({ msg: "Bağlantı hatası. Lütfen tekrar deneyin." });
    } finally {
      setBusy(false);
    }
  }

  if (!students) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void enter(code);
        }}
        className="space-y-6"
      >
        <Field label="Sınıf kodu" hint="Sınıf grubunda paylaşılan kod" htmlFor="n-code" field="code" error={error}>
          <input
            id="n-code"
            type="text"
            required
            maxLength={20}
            autoComplete="off"
            autoCapitalize="characters"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`${inputCls} font-mono uppercase tracking-widest`}
          />
        </Field>
        <button type="submit" disabled={busy} className={primaryBtn}>
          <KeyRound className="w-4 h-4" />
          {busy ? "Açılıyor..." : "Devam et"}
        </button>
      </form>
    );
  }

  const nameOf = (id: string) => students.find((s) => s.id === id)?.fullName ?? "";

  return (
    <form onSubmit={send} className="space-y-7">
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div role="status">
        {written.length > 0 && (
          <p className="flex gap-2 rounded-md border border-[var(--accent)] px-3 py-2 text-sm text-[var(--fg)]">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" />
            <span>
              Notun ulaştı. Yazdıkların: {written.map(nameOf).join(", ")}. Sıradaki arkadaşını
              seçebilirsin.
            </span>
          </p>
        )}
      </div>

      <Field label="Sen kimsin?" htmlFor="n-from" field="fromId" error={error}>
        <select
          id="n-from"
          required
          value={fromId}
          onChange={(e) => {
            setFromId(e.target.value);
            setWritten([]);
            if (e.target.value === toId) setToId("");
          }}
          className={inputCls}
        >
          <option value="">Adını seç</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>{s.fullName}</option>
          ))}
        </select>
      </Field>

      <Field label="Kime yazıyorsun?" htmlFor="n-to" field="toId" error={error}>
        <select
          id="n-to"
          ref={toRef}
          required
          value={toId}
          onChange={(e) => setToId(e.target.value)}
          className={inputCls}
        >
          <option value="">Arkadaşını seç</option>
          {students
            .filter((s) => s.id !== fromId)
            .map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName}
                {written.includes(s.id) ? " (yazdın)" : ""}
              </option>
            ))}
        </select>
      </Field>

      <Field
        label="Notun"
        hint="Aynı kişiye yeniden yazarsan son notun geçerli olur"
        htmlFor="n-message"
        field="message"
        error={error}
      >
        <textarea
          id="n-message"
          required
          rows={4}
          maxLength={LIMITS.note}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputCls}
        />
        <Count n={message.length} max={LIMITS.note} />
      </Field>

      <fieldset className="space-y-4 rounded-md border border-[var(--border-strong)] p-4">
        <legend className="px-2 text-sm font-medium text-[var(--fg)]">KVKK açık rıza onayı</legend>
        <Consent field="consent" checked={consent} onChange={setConsent}>
          <a href="#aydinlatma-metni" className="text-[var(--accent)] hover:underline">
            Aydınlatma metnini
          </a>{" "}
          okudum. Verilerimin yıllığın hazırlanması için işlenmesine ve yurt dışında
          bulunabilen sunucularda saklanmasına açık rıza veriyorum.
        </Consent>
        <Consent field="publish" checked={publish} onChange={setPublish}>
          Adımın ve notlarımın okulun internet sitesinde herkese açık yıllıkta
          yayınlanmasına açık rıza veriyorum.
        </Consent>
      </fieldset>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-md px-3 py-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error.msg}
        </div>
      )}

      <button type="submit" disabled={busy} className={primaryBtn}>
        <Send className="w-4 h-4" />
        {busy ? "Gönderiliyor..." : "Notu gönder"}
      </button>
    </form>
  );
}
