"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, ImagePlus, Send } from "lucide-react";
import { LIMITS, PHOTO_SIDE } from "@/lib/yillik";

const EMPTY = {
  fullName: "",
  shortLine: "",
  message: "",
  thanks: "",
  photo: "",
  consent: false,
  publish: false,
  website: "", // honeypot
};
type FormState = typeof EMPTY;
export type FormError = { msg: string; field?: string } | null;

/** Fotoğrafı tarayıcıda küçültür. Yeniden çizildiği için EXIF (konum vb.) silinir. */
async function shrink(file: File): Promise<string> {
  const img = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, PHOTO_SIDE / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function YillikForm() {
  const [data, setData] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "ok">("idle");
  const [error, setError] = useState<FormError>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof FormState>(key: K, val: FormState[K]) {
    setData((d) => ({ ...d, [key]: val }));
    if (error?.field === key) setError(null);
  }

  function fail(msg: string, field?: string) {
    setError({ msg, field });
    setStatus("idle");
    if (!field) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${field}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
  }

  async function choosePhoto(file: File | undefined) {
    if (!file) return;
    try {
      update("photo", await shrink(file));
    } catch {
      fail("Bu fotoğraf açılamadı. JPG ya da PNG bir fotoğraf seçin.", "photo");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.photo) return fail("Fotoğrafınızı ekleyin", "photo");
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/yillik", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        return fail(j.error || "Gönderilemedi. Tekrar deneyin.", j.field ?? undefined);
      }
      setStatus("ok");
    } catch {
      fail("Bağlantı hatası. Lütfen tekrar deneyin.");
    }
  }

  if (status === "ok") {
    return (
      <div className="text-center py-10" role="status">
        <CheckCircle2 className="w-12 h-12 text-[var(--accent)] mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-[var(--fg)]">Sayfan ulaştı!</h2>
        <p className="text-[var(--fg-muted)] mt-2">
          Bir şeyi değiştirmek istersen aynı adla yeniden gönder, son gönderdiğin geçerli olur.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 px-5 py-2.5 rounded-md border border-[var(--border-strong)] text-[var(--fg)] hover:border-[var(--accent)]"
        >
          Düzeltip yeniden gönder
        </button>
        <p className="mt-6 text-[var(--fg-muted)]">
          Sınıf kodun varsa{" "}
          <Link href="/yillik/arkadas" className="text-[var(--accent)] hover:underline">
            arkadaşlarının sayfasına da not bırak
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
      <input
        type="text"
        name="website"
        value={data.website}
        onChange={(e) => update("website", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <Field label="Ad soyad" htmlFor="y-name" field="fullName" error={error}>
        <input
          id="y-name"
          type="text"
          required
          minLength={3}
          maxLength={80}
          autoComplete="name"
          value={data.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          className={inputCls}
        />
      </Field>

      <Field
        label="Fotoğraf"
        hint="Yüzünün net göründüğü, dikey bir fotoğraf en iyisi"
        field="photo"
        error={error}
      >
        <label className="flex items-center gap-4 cursor-pointer rounded-md border border-dashed border-[var(--border-strong)] p-4 hover:border-[var(--accent)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent)]">
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              choosePhoto(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          {data.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.photo} alt="Seçtiğin fotoğraf" className="w-24 h-28 object-cover rounded-md" />
          ) : (
            <ImagePlus className="w-8 h-8 text-[var(--accent)]" />
          )}
          <span className="text-[var(--fg)]">
            {data.photo ? "Başka fotoğraf seç" : "Fotoğraf seç"}
          </span>
        </label>
      </Field>

      <Field
        label="Lakap, memleket ya da kısa bir söz"
        hint="İsteğe bağlı"
        htmlFor="y-line"
        field="shortLine"
        error={error}
      >
        <input
          id="y-line"
          type="text"
          maxLength={LIMITS.shortLine}
          value={data.shortLine}
          onChange={(e) => update("shortLine", e.target.value)}
          className={inputCls}
        />
      </Field>

      <Field
        label="Yıllık yazın"
        hint="Bir anı, arkadaşlarına bir not"
        htmlFor="y-message"
        field="message"
        error={error}
      >
        <textarea
          id="y-message"
          required
          rows={6}
          maxLength={LIMITS.message}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          className={inputCls}
        />
        <Count n={data.message.length} max={LIMITS.message} />
      </Field>

      <Field label="Hocalarına teşekkür notun" htmlFor="y-thanks" field="thanks" error={error}>
        <textarea
          id="y-thanks"
          required
          rows={3}
          maxLength={LIMITS.thanks}
          value={data.thanks}
          onChange={(e) => update("thanks", e.target.value)}
          className={inputCls}
        />
        <Count n={data.thanks.length} max={LIMITS.thanks} />
      </Field>

      <fieldset className="space-y-4 rounded-md border border-[var(--border-strong)] p-4">
        <legend className="px-2 text-sm font-medium text-[var(--fg)]">KVKK açık rıza onayı</legend>
        <Consent field="consent" checked={data.consent} onChange={(v) => update("consent", v)}>
          <a href="#aydinlatma-metni" className="text-[var(--accent)] hover:underline">
            Aydınlatma metnini
          </a>{" "}
          okudum. Verilerimin yıllığın hazırlanması için işlenmesine ve yurt dışında
          bulunabilen sunucularda saklanmasına açık rıza veriyorum.
        </Consent>
        <Consent field="publish" checked={data.publish} onChange={(v) => update("publish", v)}>
          Adımın, fotoğrafımın ve yazılarımın okulun internet sitesinde herkese açık yıllıkta
          yayınlanmasına açık rıza veriyorum.
        </Consent>
        <p className="text-sm text-[var(--fg-subtle)]">
          Onayın, tarih ve saatiyle birlikte kaydedilir. İstediğin zaman geri alabilirsin.
        </p>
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

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-[var(--bg)] font-medium rounded-md hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        <Send className="w-4 h-4" />
        {status === "sending" ? "Gönderiliyor..." : "Yıllığa gönder"}
      </button>
    </form>
  );
}

export const inputCls =
  "w-full px-4 py-2.5 text-base rounded-md bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none focus:border-[var(--accent)]";

export function Count({ n, max }: { n: number; max: number }) {
  return (
    <div className="text-xs text-[var(--fg-subtle)] mt-1 text-end tabular-nums">
      {n} / {max}
    </div>
  );
}

export function Consent({
  field,
  checked,
  onChange,
  children,
}: {
  field: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <div data-field={field}>
      <label className="flex gap-3 items-start cursor-pointer text-sm text-[var(--fg-muted)] leading-relaxed">
        <input
          type="checkbox"
          required
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 w-4 h-4 accent-[var(--accent)] shrink-0"
        />
        <span>{children}</span>
      </label>
    </div>
  );
}

export function Field({
  label,
  hint,
  htmlFor,
  field,
  error,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  field: string;
  error: FormError;
  children: React.ReactNode;
}) {
  return (
    <div data-field={field}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-[var(--fg)] mb-2">
        {label}
        {hint && <span className="font-normal text-[var(--fg-subtle)]"> · {hint}</span>}
      </label>
      {children}
      {error?.field === field && <div className="text-sm text-red-400 mt-1.5">{error.msg}</div>}
    </div>
  );
}
