import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  YEARBOOK_CONSENT_VERSION,
  YearbookSchema,
  photoBase64,
  yearbookOpen,
} from "@/lib/yillik";

export async function POST(req: Request) {
  if (!yearbookOpen()) {
    return NextResponse.json({ error: "Yıllık formu kapandı." }, { status: 403 });
  }

  // Bütün sınıf okul ağından (tek IP) aynı anda gönderebilsin diye sınır geniş.
  const rl = checkRateLimit(`yillik:${getClientIp(req)}`, {
    max: 80,
    windowMs: 10 * 60_000,
  });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Çok fazla istek. Lütfen biraz sonra tekrar deneyin." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  const parsed = YearbookSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { error: issue?.message ?? "Geçersiz veri", field: issue?.path[0] ?? null },
      { status: 400 }
    );
  }

  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });

  const photo = photoBase64(d.photo);
  if (!photo) {
    return NextResponse.json(
      { error: "Fotoğraf okunamadı. Başka bir fotoğraf deneyin.", field: "photo" },
      { status: 400 }
    );
  }

  try {
    await prisma.yearbookEntry.create({
      data: {
        fullName: d.fullName,
        shortLine: d.shortLine ?? null,
        message: d.message,
        thanks: d.thanks,
        photo,
        consentAt: new Date(),
        consentVersion: YEARBOOK_CONSENT_VERSION,
      },
      select: { id: true },
    });
  } catch (e) {
    console.error("[yillik] db error", e);
    return NextResponse.json(
      { error: "Kaydedilemedi. Lütfen daha sonra tekrar deneyin." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
