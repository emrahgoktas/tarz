import { notFound } from "next/navigation";
import { LandingPage, type LandingView } from "@/components/LandingPage";
import { getLandingTopic, landingTopics } from "@/lib/landing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ konu: string }> };

export function generateStaticParams() {
  return landingTopics.map((topic) => ({ konu: topic.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { konu } = await params;
  const topic = getLandingTopic(konu);
  if (!topic) return {};
  return pageMetadata({
    title: { absolute: topic.metaTitle },
    description: topic.metaDescription,
    path: `/cam-balkon/${topic.slug}`,
  });
}

export default async function CamBalkonTopicPage({ params }: Props) {
  const { konu } = await params;
  const topic = getLandingTopic(konu);
  if (!topic) notFound();

  const path = `/cam-balkon/${topic.slug}`;
  const view: LandingView = {
    path,
    h1: topic.h1,
    lead: topic.lead,
    heading: topic.heading,
    paragraphs: topic.paragraphs,
    points: topic.points,
    faqs: topic.faqs,
    whatsappMessage: topic.whatsappMessage,
    photos: topic.photos,
    heroImage: topic.heroImage,
    heroAlt: topic.heroAlt,
    crumbs: [
      { label: "Ana Sayfa", href: "/" },
      { label: "Cam Balkon", href: "/cam-balkon" },
      { label: topic.h1 },
    ],
    jsonCrumbs: [
      { name: "Ana Sayfa", path: "/" },
      { name: "Cam Balkon", path: "/cam-balkon" },
      { name: topic.h1, path },
    ],
    links: topic.related
      .map((slug) => getLandingTopic(slug))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((item) => ({
        href: `/cam-balkon/${item.slug}`,
        title: item.h1,
        text: item.lead.split(".")[0] + ".",
      })),
  };

  return <LandingPage view={view} />;
}
