import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, type Crumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactPanel } from "@/components/ContactPanel";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Section, SectionTitle } from "@/components/Section";
import { steps, trustItems } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { getService, type Faq } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

export type LandingView = {
  path: string;
  h1: string;
  lead: string;
  heading: string;
  paragraphs: string[];
  points: { title: string; text: string }[];
  faqs: Faq[];
  whatsappMessage: string;
  photos: { src: string; alt: string }[];
  heroImage: string;
  heroAlt: string;
  crumbs: Crumb[];
  jsonCrumbs: { name: string; path: string }[];
  links: { href: string; title: string; text: string }[];
  formService?: string;
};

/**
 * Google Ads açılış sayfası şablonu: H1 + hızlı arama/WhatsApp, güven şeridi,
 * konu anlatımı, gerçek iş fotoğrafları, süreç, SSS, form.
 */
export function LandingPage({ view }: { view: LandingView }) {
  const service = getService("cam-balkon");
  const wa = whatsappHref(view.whatsappMessage);

  return (
    <>
      {service ? <JsonLd data={serviceJsonLd(service, view.path)} /> : null}
      <JsonLd data={faqJsonLd(view.faqs)} />
      <JsonLd data={breadcrumbJsonLd(view.jsonCrumbs)} />

      <section className="relative flex min-h-[420px] items-end bg-dark text-white sm:min-h-[480px]">
        <Image src={view.heroImage} alt={view.heroAlt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <Breadcrumb items={view.crumbs} />
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{view.h1}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{view.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.phoneHref}>Hemen Ara: {site.phone}</ButtonLink>
            <ButtonLink href={wa} variant="outline">
              WhatsApp’tan Yaz
            </ButtonLink>
            <ButtonLink href="#form" variant="outline">
              Ücretsiz Keşif Al
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-6 sm:px-6 lg:grid-cols-4">
          {trustItems.map((item) => (
            <li key={item.label} className="py-2 pr-4">
              <p className="text-lg font-bold text-dark">{item.value}</p>
              <p className="text-sm text-muted">{item.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="max-w-3xl lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-dark">{view.heading}</h2>
            <span className="mt-4 block h-0.5 w-12 bg-gold" aria-hidden />
            {view.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="space-y-4 lg:col-span-5">
            {view.points.map((point) => (
              <li key={point.title} className="border-t-2 border-gold bg-soft p-5">
                <p className="text-sm font-bold text-dark">{point.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section soft>
        <SectionTitle eyebrow="Yaptığımız işler" title="Gerçek iş fotoğrafları" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {view.photos.map((photo) => (
            <li key={photo.src} className="relative aspect-[4/3] bg-white">
              <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 640px) 33vw, 100vw" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Daha fazla kare için{" "}
          <Link href="/referanslar" className="font-semibold text-dark underline decoration-gold decoration-2 underline-offset-4">
            referanslar sayfasına
          </Link>{" "}
          bakabilirsiniz.
        </p>
      </Section>

      <Section>
        <SectionTitle eyebrow="Süreç" title="Keşiften montaja dört adım" />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-gold bg-soft p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Adım {index + 1}</p>
              <h3 className="mt-2 text-lg font-bold text-dark">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section soft>
        <SectionTitle eyebrow="SSS" title="Kısa cevaplar" />
        <div className="mt-10">
          <FaqList items={view.faqs} />
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {view.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block h-full border border-black/10 bg-white p-5 hover:border-gold">
                <p className="text-sm font-bold text-dark">{link.title}</p>
                <p className="mt-1 text-sm text-muted">{link.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <ContactPanel
          defaultService={view.formService ?? "Cam Balkon"}
          source={view.h1}
          heading="Ücretsiz keşif için yazın"
        />
      </Section>
    </>
  );
}
