import type { Metadata } from "next";
import { ToolShell } from "@/components/tools/ToolShell";
import { getTool } from "@/data/tools";
import { seoMeta } from "@/lib/seo/metadata";
import { VerimSizdiClient } from "./VerimSizdiClient";

const tool = getTool("verim-sizdi")!;

export const metadata: Metadata = seoMeta({
  path: "/araclar/verim-sizdi",
  title: `${tool.title} Kişiye Özel Yapılacaklar Listesi`,
  description: tool.description,
  keywords: tool.keywords,
});

export default function Page() {
  return (
    <ToolShell slug="verim-sizdi">
      <VerimSizdiClient />
    </ToolShell>
  );
}
