import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { NOTE_CONSENT_VERSION, NoteSchema, yearbookOpen } from "@/lib/yillik";
import { classCodeMatches } from "@/lib/yillikSinif";

export async function POST(req: Request) {
  if (!yearbookOpen()) {
    return NextResponse.json({ error: "Yıllık formu kapandı." }, { status: 403 });
  }
  // Bütün sınıf aynı okul ağından, kişi başı onlarca not yazabilsin.
  const rl = checkRateLimit(`yillik-not:${getClientIp(req)}`, {
    max: 600,
    windowMs: 10 * 60_000,
  });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Çok fazla istek. Lütfen biraz sonra tekrar deneyin." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  const parsed = NoteSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { error: issue?.message ?? "Geçersiz veri", field: issue?.path[0] ?? null },
      { status: 400 }
    );
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });

  try {
    if (!(await classCodeMatches(d.code))) {
      return NextResponse.json(
        { error: "Sınıf kodu değişmiş. Sayfayı yenileyip yeni kodla girin." },
        { status: 401 }
      );
    }
    await prisma.yearbookNote.create({
      data: {
        fromId: d.fromId,
        toId: d.toId,
        message: d.message,
        consentAt: new Date(),
        consentVersion: NOTE_CONSENT_VERSION,
      },
      select: { id: true },
    });
  } catch (e) {
    if ((e as { code?: string })?.code === "P2003") {
      return NextResponse.json(
        { error: "Bu kişi artık sınıf listesinde yok. Sayfayı yenileyin." },
        { status: 400 }
      );
    }
    console.error("[yillik/not] db error", e);
    return NextResponse.json(
      { error: "Kaydedilemedi. Lütfen daha sonra tekrar deneyin." },
      { status: 500 }
    );
  }
  return NextResponse.json({ ok: true });
}
