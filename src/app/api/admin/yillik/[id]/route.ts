import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

type Ctx = { params: Promise<{ id: string }> };

/** Kaydın fotoğrafı. Yalnız yönetici görür. */
export async function GET(_: Request, { params }: Ctx) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const row = await prisma.yearbookEntry.findUnique({
    where: { id },
    select: { photo: true },
  });
  if (!row) return NextResponse.json({ error: "Kayıt bulunamadı" }, { status: 404 });
  return new Response(Buffer.from(row.photo, "base64"), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store" },
  });
}

/** Yanlış gönderimler ve KVKK silme talepleri için. */
export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  await prisma.yearbookEntry.deleteMany({ where: { id } });
  return NextResponse.json({ ok: true });
}
