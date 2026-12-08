"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  LoaderCircle,
  MessageSquare,
  Send,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { ACTIVITY_LABELS, type ActivityType } from "@/lib/live";
import { optionColor } from "@/lib/liveColors";
import { readKey } from "../storage";

type Option = { id: string; label: string; correct?: boolean };

type State = {
  code: string;
  title: string;
  status: "LOBBY" | "LIVE" | "ENDED";
  participants: number;
  activityCount: number;
  me: {
    nickname: string;
    score: number;
    rank?: number;
    ahead?: { nickname: string; gap: number } | null;
  } | null;
  activity: {
    id: string;
    index: number;
    type: ActivityType;
    prompt: string;
    seconds: number;
    state: "IDLE" | "OPEN" | "LOCKED" | "REVEALED";
    openedAt: string | null;
    options: Option[];
    results:
      | { counts: Record<string, number>; total: number }
      | { words: Array<{ word: string; count: number }> }
      | { texts: string[] }
      | null;
  } | null;
  myAnswer: {
    optionId: string | null;
    text: string | null;
    correct: boolean | null;
    points?: number | null;
  } | null;
  streak?: number;
};

/** Bekleme anlarında 2 saniye yeter; yarışma sürerken 1 saniye — 10 saniyelik
 *  soruda şıkları geç gören öğrenci haksız yere puan kaybetmesin. */
const POLL_MS = 2000;
const LIVE_POLL_MS = 1000;

export function LiveStudentClient({ code }: { code: string }) {
  const [state, setState] = useState<State | null>(null);
  const [gone, setGone] = useState(false);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const keyRef = useRef<string | null>(null);

  useEffect(() => {
    keyRef.current = readKey(code);
  }, [code]);

  const [offline, setOffline] = useState(false);
  /** Dokunuş sunucuya ulaşana kadar ekranda "yanıtın alındı" göstermek için. */
  const [pending, setPending] = useState<{
    activityId: string;
    optionId: string;
  } | null>(null);

  const seq = useRef(0);
  const applied = useRef(0);
  const fails = useRef(0);

  /**
   * Durumu çeker. Yanıtlar sırasız dönebiliyor (yavaş bir istek, kendinden
   * sonra atılanın arkasından gelebiliyor); eski yanıt yenisinin üstüne
   * yazılırsa ekran bir önceki soruya geri sıçrıyordu. Her isteğe sıra
   * numarası veriliyor, yalnızca en yenisi uygulanıyor.
   */
  const load = useCallback(async () => {
    const key = keyRef.current;
    const mine = ++seq.current;
    try {
      const res = await fetch(
        `/api/live/${code}${key ? `?key=${encodeURIComponent(key)}` : ""}`,
        { cache: "no-store", signal: AbortSignal.timeout(6000) }
      );
      if (res.status === 404) {
        setGone(true);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const next = (await res.json()) as State;
      if (mine < applied.current) return;
      applied.current = mine;
      fails.current = 0;
      setOffline(false);
      setState(next);
    } catch {
      fails.current += 1;
      if (fails.current >= 3) setOffline(true);
    }
  }, [code]);

  const live = state?.status === "LIVE";
  const liveRef = useRef(live);
  liveRef.current = live;

  // Yoklama: bir istek bitmeden yenisi atılmıyor. Sabit aralıklı sayaç,
  // bağlantı yavaşladığında istekleri üst üste bindirip telefonu ve sunucuyu
  // daha da yavaşlatıyordu.
  useEffect(() => {
    let stop = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = async () => {
      if (stop) return;
      await load();
      if (stop) return;
      const wait = fails.current
        ? Math.min(4000, 1000 * fails.current)
        : liveRef.current
          ? LIVE_POLL_MS
          : POLL_MS;
      timer = setTimeout(tick, wait);
    };
    tick();
    const onVis = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("online", onVis);
    return () => {
      stop = true;
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("online", onVis);
    };
  }, [load]);

  const activityId = state?.activity?.id ?? null;
  // Yeni soruya geçildiğinde önceki sorunun hata mesajı ve bekleyen dokunuşu kalmasın.
  useEffect(() => {
    setError(null);
    setPending((p) => (p && p.activityId !== activityId ? null : p));
  }, [activityId]);

  async function answer(payload: { optionId?: string; text?: string }) {
    const key = keyRef.current;
    const act = state?.activity;
    if (!key || !act || sending) return;
    setSending(true);
    setError(null);
    if (payload.optionId && act.type === "QUIZ") {
      setPending({ activityId: act.id, optionId: payload.optionId });
    }

    // Dokunuş kaybolmasın: bağlantı hatasında iki kez daha deneniyor.
    // Sunucu aynı yanıtın ikinci kez gelmesini sorun etmiyor.
    let res: Response | null = null;
    for (let attempt = 0; attempt < 3 && !res; attempt++) {
      try {
        res = await fetch(`/api/live/${code}/answer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key, activityId: act.id, ...payload }),
          signal: AbortSignal.timeout(6000),
        });
        if (res.status >= 500) res = null;
      } catch {
        res = null;
      }
      if (!res) await new Promise((r) => setTimeout(r, 400));
    }

    if (!res) {
      setPending(null);
      setError("Yanıt gönderilemedi. Bağlantını kontrol edip tekrar dokun.");
    } else if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setPending(null);
      setError(data.error ?? "Gönderilemedi.");
    } else {
      setText("");
    }
    setSending(false);
    load();
  }

  if (gone) {
    return (
      <Centered>
        <X className="w-10 h-10 text-red-400 mx-auto mb-4" />
        <h1 className="text-2xl font-semibold text-[var(--fg)] mb-2">
          Ders bulunamadı
        </h1>
        <p className="text-[var(--fg-muted)] mb-6">
          Kod yanlış olabilir ya da ders kapanmış olabilir.
        </p>
        <Link href="/canli" className="text-[var(--accent)] hover:underline">
          Kodu tekrar gir
        </Link>
      </Centered>
    );
  }

  if (!state) {
    return (
      <Centered>
        <LoaderCircle className="w-6 h-6 animate-spin text-[var(--accent)] mx-auto" />
      </Centered>
    );
  }

  // Anahtar yoksa ya da sunucu bu anahtarı tanımıyorsa (oturum yeniden
  // açılmış, tarayıcı verisi silinmiş) öğrenci boş ekranda kalmasın.
  if (!keyRef.current || (!state.me && state.status !== "ENDED")) {
    return (
      <Centered>
        <h1 className="text-2xl font-semibold text-[var(--fg)] mb-2">
          {state.title}
        </h1>
        <p className="text-[var(--fg-muted)] mb-6">
          Bu derse henüz katılmadınız.
        </p>
        <Link
          href={`/canli?kod=${code}`}
          className="inline-flex px-5 py-2.5 bg-[var(--accent)] text-[var(--bg)] font-semibold rounded-md"
        >
          Katıl
        </Link>
      </Centered>
    );
  }

  const a = state.activity;
  const myAnswer: State["myAnswer"] =
    state.myAnswer ??
    (pending && a && pending.activityId === a.id
      ? { optionId: pending.optionId, text: null, correct: null }
      : null);
  const answered = Boolean(myAnswer);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur px-5 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] font-mono">
              {state.code}
            </div>
            <div className="text-sm text-[var(--fg)] truncate">{state.title}</div>
          </div>
          <div className="flex items-center gap-3 shrink-0 text-xs text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {state.participants}
            </span>
            {state.me && (
              <span className="inline-flex items-center gap-1 text-[var(--accent)] font-mono">
                <Trophy className="w-3.5 h-3.5" />
                {state.me.score}
              </span>
            )}
          </div>
        </div>
      </header>

      {offline && (
        <div
          role="status"
          className="bg-amber-500/15 border-b border-amber-500/30 text-amber-200 text-xs text-center px-4 py-2"
        >
          Bağlantı zayıf — yeniden bağlanmaya çalışıyorum…
        </div>
      )}

      <main className="flex-1 px-5 py-8">
        <div className="max-w-lg mx-auto">
          {state.status === "ENDED" ? (
            state.me?.rank && state.me.score > 0 ? (
              <FinalRank me={state.me} players={state.participants} />
            ) : (
              <Waiting
                title="Ders bitti"
                body={
                  state.me
                    ? `Toplam puanınız: ${state.me.score}. Katıldığınız için teşekkürler.`
                    : "Katıldığınız için teşekkürler."
                }
              />
            )
          ) : !a && state.me ? (
            <div className="text-center py-16">
              <p className="text-3xl font-bold text-[var(--fg)] mb-3">{state.me.nickname}</p>
              <p className="text-[var(--fg-muted)]">
                Katıldın! Adını tahtada görüyor musun?
              </p>
            </div>
          ) : a && a.type === "QUIZ" ? (
            <QuizPlayer
              activity={a}
              total={state.activityCount}
              myAnswer={myAnswer}
              streak={state.streak ?? 0}
              me={state.me}
              sending={sending}
              onAnswer={(optionId) => answer({ optionId })}
            />
          ) : !a ? (
            <Waiting
              title="Ekranı izleyin"
              body="Soru geldiğinde burada belirecek."
              pulse
            />
          ) : a.state === "IDLE" ? (
            <Waiting
              title={a.prompt}
              body="Yanıtlar birazdan açılacak."
              pulse
            />
          ) : (
            <ActivityView
              activity={a}
              answered={answered}
              myAnswer={myAnswer}
              sending={sending}
              text={text}
              setText={setText}
              onAnswer={answer}
            />
          )}

          {error && (
            <p className="mt-4 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-md px-3 py-2">
              {error}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6 text-center">
      <div>{children}</div>
    </div>
  );
}

function Waiting({
  title,
  body,
  pulse = false,
}: {
  title: string;
  body: string;
  pulse?: boolean;
}) {
  return (
    <div className="text-center py-16">
      <div
        className={`w-14 h-14 mx-auto mb-5 rounded-full border-2 border-[var(--accent)]/40 grid place-items-center ${
          pulse ? "animate-pulse" : ""
        }`}
      >
        <Clock className="w-6 h-6 text-[var(--accent)]" />
      </div>
      <h2 className="text-xl font-semibold text-[var(--fg)] mb-2 break-words">{title}</h2>
      <p className="text-[var(--fg-muted)]">{body}</p>
    </div>
  );
}

function ActivityView({
  activity,
  answered,
  myAnswer,
  sending,
  text,
  setText,
  onAnswer,
}: {
  activity: NonNullable<State["activity"]>;
  answered: boolean;
  myAnswer: State["myAnswer"];
  sending: boolean;
  text: string;
  setText: (v: string) => void;
  onAnswer: (p: { optionId?: string; text?: string }) => void;
}) {
  const isText = activity.type === "WORDCLOUD" || activity.type === "QA";
  const open = activity.state === "OPEN";
  const revealed = activity.state === "REVEALED";

  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] font-mono mb-3">
        {ACTIVITY_LABELS[activity.type]}
      </div>
      <h2 className="text-2xl font-semibold text-[var(--fg)] leading-snug mb-7">
        {activity.prompt}
      </h2>

      {isText ? (
        <div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim()) onAnswer({ text: text.trim() });
            }}
            className="flex gap-2"
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={activity.type === "WORDCLOUD" ? 24 : 160}
              disabled={!open || sending}
              placeholder={
                activity.type === "WORDCLOUD"
                  ? "Tek kelime yaz"
                  : "Sorunu yaz"
              }
              className="flex-1 px-4 py-3 rounded-md bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--fg)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!open || sending || !text.trim()}
              className="px-4 rounded-md bg-[var(--accent)] text-[var(--bg)] disabled:opacity-40"
              aria-label="Gönder"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          {answered && (
            <p className="mt-3 text-sm text-[var(--accent)] inline-flex items-center gap-2">
              <Check className="w-4 h-4" />
              Gönderildi{myAnswer?.text ? `: “${myAnswer.text}”` : ""}
              {open && " — değiştirmek için yeniden yazabilirsin."}
            </p>
          )}
          {revealed && "texts" in (activity.results ?? {}) && (
            <ul className="mt-6 space-y-2">
              {(activity.results as { texts: string[] }).texts.map((t, i) => (
                <li
                  key={i}
                  className="text-sm text-[var(--fg-muted)] border border-[var(--border)] rounded-md px-3 py-2 inline-flex gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[var(--fg-subtle)]" />
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {activity.options.map((o) => {
            const mine = myAnswer?.optionId === o.id;
            const counts =
              revealed && activity.results && "counts" in activity.results
                ? activity.results
                : null;
            const pct =
              counts && counts.total > 0
                ? Math.round(((counts.counts[o.id] ?? 0) / counts.total) * 100)
                : 0;

            return (
              <button
                key={o.id}
                type="button"
                disabled={!open || sending}
                onClick={() => onAnswer({ optionId: o.id })}
                aria-pressed={mine}
                className={`relative w-full overflow-hidden text-start px-4 py-4 rounded-md border transition-colors disabled:cursor-default ${
                  revealed && o.correct
                    ? "border-[var(--accent)] text-[var(--fg)]"
                    : mine
                      ? "border-[var(--accent)] text-[var(--fg)]"
                      : "border-[var(--border-strong)] text-[var(--fg-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--fg)]"
                }`}
              >
                {counts && (
                  <span
                    aria-hidden
                    className="absolute inset-y-0 start-0 bg-[var(--accent-soft)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                )}
                <span className="relative flex items-center justify-between gap-3">
                  <span>{o.label}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    {revealed && o.correct && (
                      <Check className="w-4 h-4 text-[var(--accent)]" />
                    )}
                    {mine && !revealed && (
                      <Check className="w-4 h-4 text-[var(--accent)]" />
                    )}
                    {counts && (
                      <span className="font-mono text-xs text-[var(--fg-subtle)]">
                        %{pct}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            );
          })}

          {answered && !revealed && (
            <p className="pt-2 text-sm text-[var(--accent)] inline-flex items-center gap-2">
              <Check className="w-4 h-4" />
              Yanıtınız alındı.
            </p>
          )}
          {revealed && activity.type === "QUIZ" && myAnswer && (
            <p
              className={`pt-2 text-sm font-medium ${
                myAnswer.correct ? "text-[var(--accent)]" : "text-red-400"
              }`}
            >
              {myAnswer.correct ? "Doğru!" : "Bu sefer olmadı."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Yarışma sorusu — Kahoot akışındaki oyuncu ekranları:
 * hazır ol → renkli şıklar → yanıt alındı → doğru/yanlış + puan + sıra.
 */
function QuizPlayer({
  activity,
  total,
  myAnswer,
  streak,
  me,
  sending,
  onAnswer,
}: {
  activity: NonNullable<State["activity"]>;
  total: number;
  myAnswer: State["myAnswer"];
  streak: number;
  me: State["me"];
  sending: boolean;
  onAnswer: (optionId: string) => void;
}) {
  const myIdx = myAnswer?.optionId
    ? activity.options.findIndex((o) => o.id === myAnswer.optionId)
    : -1;

  if (activity.state === "IDLE") {
    return (
      <div className="text-center py-10">
        <p className="text-sm uppercase tracking-[0.25em] text-[var(--fg-subtle)] mb-5">
          Soru {activity.index} / {total}
        </p>
        <h2 className="text-2xl font-semibold text-[var(--fg)] leading-snug mb-8 break-words">
          {activity.prompt}
        </h2>
        <LoaderCircle className="w-7 h-7 animate-spin text-[var(--accent)] mx-auto" />
        <p className="mt-4 text-[var(--fg-muted)]">Hazır ol — şıklar birazdan gelecek.</p>
      </div>
    );
  }

  if (activity.state === "OPEN" || activity.state === "LOCKED") {
    if (myAnswer || activity.state === "LOCKED") {
      return (
        <div className="text-center py-10">
          <QuizPrompt activity={activity} total={total} />
          <LoaderCircle className="w-8 h-8 animate-spin text-[var(--accent)] mx-auto mt-10 mb-5" />
          <h2 className="text-2xl font-bold text-[var(--fg)] mb-2">
            {myAnswer ? "Yanıtın alındı" : "Süre doldu"}
          </h2>
          {myIdx >= 0 && <ChosenOption index={myIdx} label={activity.options[myIdx].label} />}
          <p className="mt-3 text-[var(--fg-muted)]">Diğerleri bekleniyor…</p>
        </div>
      );
    }
    return (
      <div>
        <QuizPrompt activity={activity} total={total} />
        <div className="mt-4 grid grid-cols-2 gap-3">
          {activity.options.map((o, i) => {
            const c = optionColor(i);
            return (
              <button
                key={o.id}
                type="button"
                disabled={sending}
                onClick={() => onAnswer(o.id)}
                className="min-h-[26vh] rounded-xl p-4 flex flex-col items-center justify-center gap-3 text-white active:scale-[0.97] transition-transform disabled:opacity-60"
                style={{ background: c.bg }}
              >
                <span className="text-4xl font-black">{c.letter}</span>
                <span className="text-base font-semibold leading-snug text-center">
                  {o.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // REVEALED
  const correct = myAnswer?.correct === true;
  const title = !myAnswer ? "Süre doldu" : correct ? "Doğru" : "Yanlış";
  const rightIdx = activity.options.findIndex((o) => o.correct);
  return (
    <div
      className={`-mx-5 -my-8 min-h-[calc(100dvh-57px)] flex flex-col items-center justify-center text-center px-6 text-white ${
        correct ? "bg-emerald-700" : "bg-rose-800"
      }`}
    >
      <div className="w-20 h-20 rounded-full bg-white/20 grid place-items-center mb-5">
        {correct ? (
          <Check className="w-12 h-12" strokeWidth={3} />
        ) : (
          <X className="w-12 h-12" strokeWidth={3} />
        )}
      </div>
      <h2 className="text-4xl font-black mb-4">{title}</h2>
      {correct && streak > 1 && (
        <p className="mb-3 text-white/90">Cevap serisi: {streak}</p>
      )}
      <p className="text-3xl font-bold bg-black/25 rounded-lg px-6 py-2 mb-6 tabular-nums">
        +{myAnswer?.points ?? 0}
      </p>
      {me?.rank && <p className="text-lg">{rankLine(me)}</p>}
      <div className="mt-8 max-w-sm text-white/85">
        <p className="text-sm leading-snug break-words">{activity.prompt}</p>
        {!correct && rightIdx >= 0 && (
          <p className="mt-2 font-semibold break-words">
            Doğru cevap: {optionColor(rightIdx).letter} · {activity.options[rightIdx].label}
          </p>
        )}
      </div>
    </div>
  );
}

/** Telefonda da soru görünsün: tahtayı göremeyen (arka sıra, uzaktan
 *  katılan) öğrenci yalnız renklere bakarak cevap vermek zorunda kalmasın. */
function QuizPrompt({
  activity,
  total,
}: {
  activity: NonNullable<State["activity"]>;
  total: number;
}) {
  return (
    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-center">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--fg-subtle)] mb-1.5">
        Soru {activity.index} / {total}
      </p>
      <h2 className="text-lg font-semibold text-[var(--fg)] leading-snug break-words">
        {activity.prompt}
      </h2>
    </div>
  );
}

function ChosenOption({ index, label }: { index: number; label: string }) {
  const c = optionColor(index);
  return (
    <p className="inline-flex items-center gap-2 max-w-full rounded-lg px-3 py-1.5 text-white font-semibold" style={{ background: c.bg }}>
      <span className="font-black">{c.letter}</span>
      <span className="truncate">{label}</span>
    </p>
  );
}

function rankLine(me: NonNullable<State["me"]>): string {
  if (!me.rank) return "";
  if (me.rank <= 3) return `Podyumdasın — ${me.rank}. sıradasın!`;
  return me.ahead
    ? `${me.rank}. sıradasın · ${me.ahead.nickname} ${me.ahead.gap} puan önde`
    : `${me.rank}. sıradasın`;
}

function FinalRank({
  me,
  players,
}: {
  me: NonNullable<State["me"]>;
  players: number;
}) {
  const medal = me.rank === 1 ? "🥇" : me.rank === 2 ? "🥈" : me.rank === 3 ? "🥉" : null;
  return (
    <div className="text-center py-16">
      {medal && <div className="text-7xl mb-4">{medal}</div>}
      <Trophy className={`w-10 h-10 mx-auto mb-4 text-[var(--accent)] ${medal ? "hidden" : ""}`} />
      <h2 className="text-3xl font-black text-[var(--fg)] mb-2">
        {me.rank}. oldun
      </h2>
      <p className="text-[var(--fg-muted)] mb-6">{players} kişi arasında</p>
      <p className="text-2xl font-bold font-mono text-[var(--accent)]">{me.score} puan</p>
      <p className="mt-8 text-sm text-[var(--fg-subtle)]">Katıldığın için teşekkürler!</p>
    </div>
  );
}
