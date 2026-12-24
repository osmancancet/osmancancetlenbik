import { prisma } from "@/lib/prisma";
import { getClassCode } from "@/lib/yillikSinif";
import { YillikAdminClient } from "./YillikAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminYearbookPage() {
  const [rows, students, notes, code] = await Promise.all([
    prisma.yearbookEntry.findMany({ orderBy: { createdAt: "desc" }, omit: { photo: true } }),
    prisma.yearbookStudent.findMany({ select: { id: true, fullName: true } }),
    prisma.yearbookNote.findMany({ orderBy: { createdAt: "desc" } }),
    getClassCode(),
  ]);
  students.sort((a, b) => a.fullName.localeCompare(b.fullName, "tr"));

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
      students={students}
      initialNotes={notes.map((n) => ({
        id: n.id,
        fromId: n.fromId,
        toId: n.toId,
        message: n.message,
        consentAt: n.consentAt.toISOString(),
      }))}
      initialCode={code}
    />
  );
}
