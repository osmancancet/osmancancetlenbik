import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

type Ctx = { params: Promise<{ id: string }> };

/** Öğrenciyi, yazdığı ve aldığı notlarla birlikte siler. */
export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  await prisma.yearbookStudent.deleteMany({ where: { id } });
  return NextResponse.json({ ok: true });
}
