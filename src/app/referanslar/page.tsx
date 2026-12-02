import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { gallery } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Referanslar",
  description:
    "Tarz Yapı'nın İstanbul'da yaptığı cam balkon, alüminyum doğrama ve duş kabini işlerinden gerçek iş fotoğrafları. Pendik.",
  path: "/referanslar",
});

export default function ReferencesPage() {
  return (
    <>
      <PageHero
        title="Referanslar"
        description="Tarz Yapı ekibinin İstanbul'da yaptığı cam balkon, alüminyum doğrama ve duş kabini işlerinden kareler."
        image="/images/referanslar/cam-balkon-kose-cam-01.webp"
        alt="Köşe balkonda cam balkon montajı, Tarz Yapı İstanbul"
        crumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Referanslar" },
        ]}
      />
      <Section>
        <GalleryGrid items={gallery} />
      </Section>
      <CtaBand title="Kendi balkonunuz için ölçü alalım" />
    </>
  );
}
