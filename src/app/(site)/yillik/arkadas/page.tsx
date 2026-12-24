import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo/metadata";
import { PageShell } from "@/components/layout/PageShell";
import { yearbookOpen } from "@/lib/yillik";
import { Aydinlatma } from "../Aydinlatma";
import { ArkadasForm } from "./ArkadasForm";

export const metadata: Metadata = seoMeta({
  path: "/yillik/arkadas",
  title: "Arkadaşına Yaz",
  description: "Büyük Veri Analistliği Programı yıllığında arkadaşının sayfasına not bırak.",
  noindex: true,
});

export const revalidate = 300;

export default function ArkadasPage() {
  return (
    <PageShell
      eyebrow="Büyük Veri Analistliği yıllığı"
      title="Arkadaşına yaz."
      subtitle="Notun, arkadaşının sayfasından hemen sonra senin adınla yer alır. İstediğin kadar arkadaşına yazabilirsin."
    >
      <div className="max-w-2xl">
        <div className="card rounded-lg p-6 md:p-8">
          {yearbookOpen() ? (
            <ArkadasForm />
          ) : (
            <p className="text-center py-10 text-[var(--fg)]">Yıllık formu kapandı.</p>
          )}
        </div>
        <Aydinlatma data="adınız, not yazdığınız arkadaşınızın adı, notunuz ile onayınızın tarihi ve saati" />
      </div>
    </PageShell>
  );
}
