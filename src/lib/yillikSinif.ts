import { prisma } from "@/lib/prisma";
import { safeEqualString } from "@/lib/password";
import { normalizeCode } from "@/lib/yillik";

export const CLASS_CODE_SETTING = "yillik.sinifKodu";

export async function getClassCode(): Promise<string | null> {
  const row = await prisma.siteSetting.findUnique({ where: { key: CLASS_CODE_SETTING } });
  return row?.value ?? null;
}

/** Kod hiç belirlenmediyse kimse giremez. */
export async function classCodeMatches(input: string): Promise<boolean> {
  const code = await getClassCode();
  return Boolean(code) && safeEqualString(normalizeCode(input), code!);
}
