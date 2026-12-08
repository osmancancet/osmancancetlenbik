"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, RotateCcw, UserX, Users, X } from "lucide-react";

/**
 * Oyunu baştan başlatma onayı. İki seçenek:
 *  - oyuncular kalır, yalnız puanlar ve yanıtlar sıfırlanır (aynı sınıfla
 *    ikinci tur),
 *  - her şey sıfırlanır, oyuncu listesi de silinir (yeni sınıf / yeni grup).
 * Geri alınamaz; bu yüzden tek tıkla değil, bu pencereden geçerek yapılıyor.
 */
export function RestartDialog({
  players,
  onConfirm,
  onClose,
}: {
  players: number;
  onConfirm: (keepPlayers: boolean) => Promise<void>;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState<null | "keep" | "all">(null);
  const [error, setError] = useState<string | null>(null);
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  async function run(keep: boolean) {
    setBusy(keep ? "keep" : "all");
    setError(null);
    try {
      await onConfirm(keep);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "İşlem yapılamadı.");
      setBusy(null);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[140] grid place-items-center bg-black/60 backdrop-blur-sm px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="restart-title"
        className="w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl p-6"
      >
        <div className="flex items-start justify-between gap-4 mb-2">
          <h2 id="restart-title" className="text-lg font-semibold inline-flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-[var(--accent)]" />
            Oyunu yeniden başlat
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={!!busy}
            aria-label="Kapat"
            className="p-1 rounded text-[var(--fg-subtle)] hover:text-[var(--fg)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-[var(--fg-muted)] mb-5">
          Bütün yanıtlar silinir, sorular baştan sorulur ve ders lobiye döner.
          Bu işlem geri alınamaz.
        </p>

        <div className="space-y-3">
          <Choice
            ref={first}
            icon={Users}
            title="Oyuncular kalsın"
            body={`Puanlar sıfırlanır. ${players} katılımcı yeniden katılmadan lobide bekler.`}
            loading={busy === "keep"}
            disabled={!!busy}
            onClick={() => run(true)}
          />
          <Choice
            icon={UserX}
            title="Her şeyi sıfırla"
            body="Oyuncu listesi de silinir. Telefonlarda “Katıl” düğmesi çıkar; aynı adla tek dokunuşla geri girerler."
            loading={busy === "all"}
            disabled={!!busy}
            danger
            onClick={() => run(false)}
          />
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-5 text-end">
          <button
            type="button"
            onClick={onClose}
            disabled={!!busy}
            className="px-4 py-2 text-sm rounded-md text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            Vazgeç
          </button>
        </div>
      </div>
    </div>
  );
}

function Choice({
  ref,
  icon: Icon,
  title,
  body,
  loading,
  disabled,
  danger = false,
  onClick,
}: {
  ref?: React.Ref<HTMLButtonElement>;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  loading: boolean;
  disabled: boolean;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full text-start flex gap-3 rounded-lg border px-4 py-3 transition-colors disabled:opacity-60 ${
        danger
          ? "border-[var(--border-strong)] hover:border-red-400 focus-visible:border-red-400"
          : "border-[var(--border-strong)] hover:border-[var(--accent)] focus-visible:border-[var(--accent)]"
      }`}
    >
      <span className={`mt-0.5 shrink-0 ${danger ? "text-red-400" : "text-[var(--accent)]"}`}>
        {loading ? (
          <LoaderCircle className="w-5 h-5 animate-spin" />
        ) : (
          <Icon className="w-5 h-5" />
        )}
      </span>
      <span>
        <span className="block font-medium">{title}</span>
        <span className="block text-sm text-[var(--fg-muted)] mt-0.5">{body}</span>
      </span>
    </button>
  );
}
