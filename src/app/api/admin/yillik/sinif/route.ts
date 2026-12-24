import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { nameKey, newClassCode } from "@/lib/yillik";
import { CLASS_CODE_SETTING } from "@/lib/yillikSinif";

const unauthorized = () => NextResponse.json({ error: "unauthorized" }, { status: 401 });

const NamesSchema = z.object({
  names: z.array(z.string().trim().min(3).max(80)).min(1).max(200),
});

/** Sınıf listesine ad ekler; zaten listede olanlar atlanır. */
export async function POST(req: Request) {
  if (!(await isAuthenticated())) return unauthorized();
  const parsed = NamesSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Her satıra bir ad soyad yazın" }, { status: 400 });
  }
  const have = new Set(
    (await prisma.yearbookStudent.findMany({ select: { fullName: true } })).map((s) =>
      nameKey(s.fullName)
    )
  );
  const fresh: string[] = [];
  for (const n of parsed.data.names) {
    const k = nameKey(n);
    if (have.has(k)) continue;
    have.add(k);
    fresh.push(n.replace(/\s+/g, " "));
  }
  await prisma.yearbookStudent.createMany({
    data: fresh.map((fullName) => ({ fullName })),
    skipDuplicates: true,
  });
  return NextResponse.json({ added: fresh.length });
}

/** Yeni sınıf kodu üretir; eski kod o anda geçersiz olur. */
export async function PUT() {
  if (!(await isAuthenticated())) return unauthorized();
  const value = newClassCode();
  await prisma.siteSetting.upsert({
    where: { key: CLASS_CODE_SETTING },
    create: { key: CLASS_CODE_SETTING, value },
    update: { value },
  });
  return NextResponse.json({ code: value });
}
