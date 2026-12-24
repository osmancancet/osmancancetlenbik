import { prisma } from "@/lib/prisma";
import { YillikAdminClient } from "./YillikAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminYearbookPage() {
  const rows = await prisma.yearbookEntry.findMany({
    orderBy: { createdAt: "desc" },
    omit: { photo: true },
  });

  return (
    <YillikAdminClient
      initial={rows.map((r) => ({
        id: r.id,
        fullName: r.fullName,
        shortLine: r.shortLine,
        message: r.message,
        thanks: r.thanks,
        consentAt: r.consentAt.toISOString(),
        consentVersion: r.consentVersion,
        createdAt: r.createdAt.toISOString(),
      }))}
    />
  );
}
