import { LandingPage, type LandingView } from "@/components/LandingPage";
import { landingHub, landingTopics } from "@/lib/landing";
import { pageMetadata } from "@/lib/seo";

const path = "/cam-balkon";

export const metadata = pageMetadata({
  title: { absolute: landingHub.metaTitle },
  description: landingHub.metaDescription,
  path,
});

const view: LandingView = {
  path,
  h1: landingHub.h1,
  lead: landingHub.lead,
  heading: "İstanbul'da cam balkon: hangi sistem size uygun?",
  paragraphs: [
    "Cam balkon, mevcut balkonu rüzgâr ve yağmurdan kapatır. Doğru sistem balkonun enine, parapet yüksekliğine ve katın rüzgârına göre seçilir. Dört ana seçeneğimiz var: katlanır, sürme, ısıcamlı ve giyotin.",
    "Her balkon ayrı ölçülür. Ücretsiz keşifte ölçüyü alır, sistemi birlikte seçer ve kalem kalem yazılı teklif veririz. Montajı kendi ekibimiz yapar.",
  ],
  points: [
    { title: "Katlanır cam balkon", text: "Kanatlar yana toplanır; yazın balkonu açmak isteyenler için." },
    { title: "Sürme cam balkon", text: "Kanatlar rayda yürür; geniş ve düz cephelerde rahat açılım." },
    { title: "Isıcamlı cam balkon", text: "Çift camlı kanat; kışın balkonu kullanmak isteyenler için." },
    { title: "Giyotin cam balkon", text: "Camlar dikey toplanır; geniş açıklıklarda sorulur." },
  ],
  faqs: [
    {
      q: "İstanbul'un hangi bölgelerine hizmet veriyorsunuz?",
      a: "Atölyemiz Pendik Çınardere'de. Keşif hattımız İstanbul Anadolu Yakası ve Gebze'dir. Avrupa Yakası için önce arayın; işin ölçüsüne göre gün ayırırız.",
    },
    {
      q: "Keşif ücretli mi?",
      a: "Hayır. Hizmet bölgemizdeki konutlarda yerinde ölçü ve teklif ücretsizdir.",
    },
    {
      q: "Cam balkon fiyatını nasıl öğrenirim?",
      a: "Fiyat balkonun ölçüsüne, sisteme ve cam cinsine göre değişir. Ücretsiz keşifte ölçü alıp kalem kalem yazılı teklif veririz.",
    },
    {
      q: "Montaj ne kadar sürer?",
      a: "Tek balkon çoğu dairede bir günde biter. Söküm varsa ya da tüm pencereler yapılıyorsa süre uzar. Süreyi teklifte yazarız.",
    },
  ],
  whatsappMessage: "Merhaba, cam balkon için ücretsiz keşif almak istiyorum.",
  photos: [
    { src: "/images/referanslar/cam-balkon-kose-cam-01.webp", alt: "Köşe balkona siyah profilli cam balkon montajı, İstanbul" },
    { src: "/images/referanslar/cam-balkon-kose-bina-05.webp", alt: "Apartman cephesinde iki katlı cam balkon uygulaması, İstanbul" },
    { src: "/images/referanslar/cam-balkon-tavan-ahsap-06.webp", alt: "Ahşap tavanlı balkonda cam balkon ve mahalle manzarası, İstanbul" },
  ],
  heroImage: "/images/referanslar/cam-balkon-kose-cam-01.webp",
  heroAlt: "Köşe balkonda cam balkon montajı, Tarz Yapı İstanbul",
  crumbs: [{ label: "Ana Sayfa", href: "/" }, { label: "Cam Balkon" }],
  jsonCrumbs: [
    { name: "Ana Sayfa", path: "/" },
    { name: "Cam Balkon", path },
  ],
  links: landingTopics
    .filter((topic) => ["fiyatlari", "katlanir", "surme"].includes(topic.slug))
    .map((topic) => ({
      href: `${path}/${topic.slug}`,
      title: topic.h1,
      text: topic.lead.split(".")[0] + ".",
    })),
};

export default function CamBalkonPage() {
  return <LandingPage view={view} />;
}
