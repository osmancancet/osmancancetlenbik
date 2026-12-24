import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { yearbookOpen } from "@/lib/yillik";
import { classCodeMatches } from "@/lib/yillikSinif";

/** Doğru sınıf kodu karşılığında sınıf listesini verir. */
export async function POST(req: Request) {
  if (!yearbookOpen()) {
    return NextResponse.json({ error: "Yıllık formu kapandı." }, { status: 403 });
  }
  const rl = checkRateLimit(`yillik-kod:${getClientIp(req)}`, {
    max: 100,
    windowMs: 10 * 60_000,
  });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Çok fazla deneme. Lütfen biraz sonra tekrar deneyin." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }
  const body = (await req.json().catch(() => null)) as { code?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code.slice(0, 40) : "";
  try {
    if (!(await classCodeMatches(code))) {
      return NextResponse.json({ error: "Sınıf kodu yanlış." }, { status: 401 });
    }
    const students = await prisma.yearbookStudent.findMany({
      select: { id: true, fullName: true },
    });
    students.sort((a, b) => a.fullName.localeCompare(b.fullName, "tr"));
    return NextResponse.json({ students }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[yillik/sinif] db error", e);
    return NextResponse.json({ error: "Liste açılamadı. Tekrar deneyin." }, { status: 500 });
  }
}
