import type { Faq } from "@/lib/services";

/**
 * Yıl ve proje sayısı doğrulanmadan yazılmadı.
 * Rakam netleşince value alanını değiştirmek yeterli:
 * { value: "15 yıl", label: "Sektör tecrübesi" }
 */
export const trustItems = [
  { value: "Ücretsiz", label: "Yerinde keşif ve ölçü" },
  { value: "Yazılı", label: "Kalemli, net teklif" },
  { value: "Garantili", label: "Montaj ve işçilik" },
  { value: "Pendik", label: "Anadolu Yakası’nda hizmet" },
];

export const reasons = [
  {
    title: "Önce ölçü, sonra fiyat",
    text: "Balkon eni, kat ve cam cinsi fiyatı değiştirir. Telefonda yuvarlak rakam vermek yerine yerinde ölçüp kalem kalem yazarız.",
  },
  {
    title: "Stok cam yok, ölçüye üretim",
    text: "Hazır ölçü sıkıştırmayız. Kanat, cam ve profil o açıklığa göre hazırlanır. Bu yüzden keşif atlanmaz.",
  },
  {
    title: "Montajı kendi ekibimiz yapar",
    text: "Keşfe gelenle montaja gelen aynı firmadır. Söküm varsa planda yazar, alan süpürülmüş teslim edilir.",
  },
  {
    title: "Dört iş, tek randevu",
    text: "Cam balkon, alüminyum, PVC ve sineklik aynı keşifte konuşulur. İki ekip çağırmanıza gerek kalmaz.",
  },
];

export const steps = [
  {
    title: "Keşif",
    text: "Ücretsiz gelir, ölçer, parapet ve rüzgârı yerinde görürüz. Semtinizi ve istediğiniz sistemi söymeniz yeterli.",
  },
  {
    title: "Teklif",
    text: "Cam, profil, işçilik ve varsa söküm ayrı satırdadır. Onaylamadığınız kalem üretime girmez.",
  },
  {
    title: "Üretim",
    text: "Onaydan sonra ölçüye göre hazırlanır. Süre, sisteme ve mevsime göre teklifte yazar.",
  },
  {
    title: "Montaj",
    text: "Gün önceden netleşir. İş bitince kanatlar çalışır halde teslim edilir, kullanım kısaca anlatılır.",
  },
];

export const homeFaqs: Faq[] = [
  {
    q: "Keşif ücretli mi?",
    a: "Hayır. Pendik ve hizmet bölgemizdeki konutlarda yerinde ölçü ve teklif ücretsizdir. Bölge dışındaki adresler için önce telefonla bakalım.",
  },
  {
    q: "Fiyatı telefonda söyleyebilir misiniz?",
    a: "Yaklaşık aralık konuşulur, net rakam ölçüsüz yazılmaz. En, boy, cam cinsi ve söküm fiyatı değiştirir. Teklif yazılı gelir.",
  },
  {
    q: "Hangi ilçelere geliyorsunuz?",
    a: "Atölye Pendik Çınardere’de. Keşif hattımız Anadolu Yakası ve Gebze’dir. İlçe sayfalarında hizmetleri ayrı ayrı açtık.",
  },
  {
    q: "Montaj ne kadar sürer?",
    a: "Tek balkon çoğu dairede bir günde biter. Evin tüm pencereleri veya sökümlü işler daha uzun sürer. Süreyi teklifte yazarız, sözlü tahmin bırakmayız.",
  },
  {
    q: "Garanti neyi kapsar?",
    a: "İşçilik ve montaj garantilidir. Süre, kullanılan profil ve cama göre teklif sayfasında yazar. Cam kırığı ve kullanım hatası garanti dışıdır.",
  },
  {
    q: "Teklif için ne yazmam yeterli?",
    a: "Ad, telefon ve hizmet. Balkonun kabaca eni, kat ve ilçe mesajda olursa dönüş daha net olur. Ölçü için yine de geliriz.",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  /** Hizmet slug'ı veya "dus-kabini". Referanslar sayfasındaki filtreyi belirler. */
  service: string;
  /** Kare oranı: land 4:3, port 4:5, square 1:1. Varsayılan land. */
  ratio?: "land" | "port" | "square";
};

/**
 * Gerçek iş fotoğrafları. Yüz, plaka, başka firma adı ve müşteri bilgisi
 * içeren kareler çıkarıldı veya kırpıldı. Alt metinler hizmet ve bölge odaklıdır.
 * İlçe adı kesinleşen karelerde alt metne ilçe eklenebilir.
 */
export const gallery: GalleryItem[] = [
  {
    src: "/images/referanslar/cam-balkon-kose-cam-01.webp",
    alt: "İstanbul'da köşe balkona siyah profilli cam balkon montajı, iç görünüm",
    title: "Köşe cam balkon",
    service: "cam-balkon",
    ratio: "land",
  },
  {
    src: "/images/referanslar/cam-balkon-tavan-ahsap-06.webp",
    alt: "Ahşap tavanlı balkonda sürme cam balkon ve mahalle manzarası, İstanbul",
    title: "Ahşap tavanlı balkon",
    service: "cam-balkon",
    ratio: "land",
  },
  {
    src: "/images/referanslar/cam-balkon-kose-bina-05.webp",
    alt: "Apartman cephesinde iki katlı cam balkon uygulaması, Pendik ve İstanbul Anadolu Yakası",
    title: "Apartman cephesi",
    service: "cam-balkon",
    ratio: "square",
  },
  {
    src: "/images/referanslar/cam-balkon-yan-aci-07.webp",
    alt: "Yan açıdan cam balkon sistemi ve İstanbul manzarası",
    title: "Yan açıdan cam balkon",
    service: "cam-balkon",
    ratio: "square",
  },
  {
    src: "/images/referanslar/cam-balkon-ahsap-tavan-08.webp",
    alt: "Cam balkon kanatları ve ahşap tavan detayı, İstanbul",
    title: "Ahşap tavan detayı",
    service: "cam-balkon",
    ratio: "square",
  },
  {
    src: "/images/referanslar/cam-balkon-bahce-cephe-02.webp",
    alt: "Zemin kat balkonda bahçeye bakan şeffaf cam balkon montajı, İstanbul",
    title: "Bahçeye bakan balkon",
    service: "cam-balkon",
    ratio: "port",
  },
  {
    src: "/images/referanslar/cam-balkon-sokak-cephe-03.webp",
    alt: "Yüksek katta siyah profilli cam balkon, kat ve rüzgâra göre cam seçimi, İstanbul",
    title: "Yüksek kat cam balkon",
    service: "cam-balkon",
    ratio: "port",
  },
  {
    src: "/images/referanslar/cam-balkon-acilir-panel-04.webp",
    alt: "Kenar kanadı açılabilen cam balkon sistemi, siyah profil, İstanbul",
    title: "Açılır kanat detayı",
    service: "cam-balkon",
    ratio: "port",
  },
  {
    src: "/images/referanslar/cam-balkon-oturma-alani-09.webp",
    alt: "Oturma alanı olarak kullanılan camla kapatılmış balkon, İstanbul",
    title: "Oturma alanı balkon",
    service: "cam-balkon",
    ratio: "port",
  },
  {
    src: "/images/referanslar/aluminyum-kapi-buzlu-cam-11.webp",
    alt: "Antrasit alüminyum doğrama kapı, buzlu cam dolgu, İstanbul Anadolu Yakası",
    title: "Alüminyum kapı",
    service: "aluminyum-dograma",
    ratio: "port",
  },
  {
    src: "/images/referanslar/dus-kabini-siyah-profil-10.webp",
    alt: "Siyah profilli buzlu camlı köşe duş kabini montajı, İstanbul",
    title: "Köşe duş kabini",
    service: "dus-kabini",
    ratio: "port",
  },
];

/**
 * Örnek metin. Yayından önce gerçek müşteri cümleleriyle değiştirin.
 * İsim uydurmamak için bölüm, reviews doluysa gösterilir.
 */
export const reviews: {
  quote: string;
  name: string;
  detail: string;
}[] = [
  {
    quote:
      "Keşifte ölçüyü alıp fiyatı kalem kalem ilettiler. Cam balkon, söyledikleri günde takıldı.",
    name: "Ayşe K.",
    detail: "Pendik · Cam balkon",
  },
  {
    quote:
      "PVC pencerede ses farkını ilk hafta duyduk. Ekip çıkarken ortalığı toplamıştı.",
    name: "Mehmet D.",
    detail: "Kartal · PVC pencere",
  },
  {
    quote:
      "Kapıya plise sineklik istedik. Ölçü yerinde alındı, kanatla çakışmadan kapandı.",
    name: "Selin A.",
    detail: "Tuzla · Sineklik",
  },
];
