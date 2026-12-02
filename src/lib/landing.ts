import type { Faq } from "@/lib/services";

/**
 * Google Ads reklam grupları için açılış sayfaları.
 * Her kayıt bir reklam grubuna karşılık gelir; H1, açıklama ve SSS
 * reklam metni ve anahtar kelimelerle aynı dili konuşur (kalite skoru).
 * Fiyat, yıl veya proje sayısı gibi doğrulanmamış rakam yazılmaz.
 */
export type LandingTopic = {
  slug: string;
  /** Reklam grubundaki ana anahtar kelime. */
  keyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  heading: string;
  paragraphs: string[];
  points: { title: string; text: string }[];
  faqs: Faq[];
  whatsappMessage: string;
  /** Referans fotoğrafları (public yolu). */
  photos: { src: string; alt: string }[];
  heroImage: string;
  heroAlt: string;
  related: string[];
};

const photoCorner = {
  src: "/images/referanslar/cam-balkon-kose-cam-01.webp",
  alt: "Köşe balkona siyah profilli cam balkon montajı, İstanbul",
};
const photoRoof = {
  src: "/images/referanslar/cam-balkon-tavan-ahsap-06.webp",
  alt: "Ahşap tavanlı balkonda cam balkon ve mahalle manzarası, İstanbul",
};
const photoBuilding = {
  src: "/images/referanslar/cam-balkon-kose-bina-05.webp",
  alt: "Apartman cephesinde iki katlı cam balkon uygulaması, İstanbul",
};
const photoGarden = {
  src: "/images/referanslar/cam-balkon-bahce-cephe-02.webp",
  alt: "Zemin kat balkonda bahçeye bakan şeffaf cam balkon, İstanbul",
};
const photoHigh = {
  src: "/images/referanslar/cam-balkon-sokak-cephe-03.webp",
  alt: "Yüksek katta siyah profilli cam balkon, İstanbul",
};
const photoSide = {
  src: "/images/referanslar/cam-balkon-yan-aci-07.webp",
  alt: "Yan açıdan cam balkon sistemi ve şehir manzarası, İstanbul",
};
const photoLiving = {
  src: "/images/referanslar/cam-balkon-oturma-alani-09.webp",
  alt: "Oturma alanı olarak kullanılan camla kapatılmış balkon, İstanbul",
};

export const landingTopics: LandingTopic[] = [
  {
    slug: "fiyatlari",
    keyword: "cam balkon fiyatları",
    h1: "Cam Balkon Fiyatları",
    metaTitle: "Cam Balkon Fiyatları | Ücretsiz Keşif ve Yazılı Teklif",
    metaDescription:
      "Cam balkon fiyatı balkonun ölçüsüne, cam cinsine ve sisteme göre değişir. Ücretsiz keşif, kalem kalem yazılı teklif, garantili montaj. Tarz Yapı, İstanbul.",
    lead: "Cam balkon fiyatını balkon yerinde ölçülmeden doğru söylemek mümkün değil. Ücretsiz keşifle ölçüyü alır, kalem kalem yazılı teklifi veririz.",
    heading: "Cam balkon fiyatı neye göre değişir?",
    paragraphs: [
      "Aynı büyüklükteki iki balkonun fiyatı farklı çıkabilir. Çünkü fiyatı belirleyen yalnızca metrekare değildir. Sistem seçimi, cam kalınlığı, profil rengi ve balkonun bulunduğu kat teklifin kalemlerini değiştirir.",
      "Telefonda yuvarlak bir rakam söylemek yerine, balkonu görüp ölçtükten sonra cam, profil, işçilik ve varsa söküm kalemlerini ayrı ayrı yazarız. Onaylamadığınız kalem üretime girmez.",
    ],
    points: [
      { title: "Balkonun eni ve boyu", text: "Cam yüzeyi ve profil boyu doğrudan teklife yansır. Ölçüyü biz alırız, üretim bu ölçüye göredir." },
      { title: "Sistem seçimi", text: "Katlanır, sürme, ısıcamlı ve giyotin sistemlerin cam ve profil yapısı farklıdır. Hangisinin size uyduğunu keşifte birlikte seçeriz." },
      { title: "Cam cinsi ve kalınlığı", text: "Kat yüksekliği ve rüzgâr, cam kalınlığını etkiler. Isıcamlı seçenek tek camlıdan ayrı fiyatlanır." },
      { title: "Profil rengi ve söküm", text: "Cephe uyumu için renk seçimi yapılır. Eski balkon kapatması varsa söküm işi teklifte ayrı satırdadır." },
    ],
    faqs: [
      {
        q: "Cam balkon fiyatı metrekare üzerinden mi hesaplanır?",
        a: "Ölçü teklifin temelidir ama tek başına belirleyici değildir. Sistem, cam cinsi, profil rengi ve kat da fiyatı değiştirir. Bu yüzden önce yerinde ölçü alıp yazılı teklif veriyoruz.",
      },
      {
        q: "Fiyatı telefonda öğrenebilir miyim?",
        a: "Balkonun yaklaşık enini, katını ve istediğiniz sistemi söylerseniz telefonda kabaca bir aralık konuşabiliriz. Net rakam ölçüden sonra, yazılı teklifle verilir.",
      },
      {
        q: "Keşif ücretli mi?",
        a: "Hayır. Pendik ve hizmet bölgemizdeki konutlarda yerinde keşif ve ölçü ücretsizdir. Bölge dışındaki adresler için önce telefonla bakalım.",
      },
      {
        q: "Teklifte neler yazar?",
        a: "Cam, profil, işçilik ve varsa söküm ayrı satırlarda yazar. Süre ve garanti koşulları da teklifte bulunur.",
      },
      {
        q: "Fiyat hesaplamak için bana ne gerekir?",
        a: "Balkonun kabaca eni, kat bilgisi, ilçe ve hangi sistemi düşündüğünüz yeterli. WhatsApp'tan balkonun bir fotoğrafını gönderirseniz daha net dönüş yapabiliriz.",
      },
    ],
    whatsappMessage: "Merhaba, cam balkon fiyat teklifi almak istiyorum. Balkonun kabaca eni: ",
    photos: [photoCorner, photoBuilding, photoHigh],
    heroImage: "/images/referanslar/cam-balkon-kose-cam-01.webp",
    heroAlt: "Köşe balkonda cam balkon montajı, Tarz Yapı İstanbul",
    related: ["katlanir", "surme", "isicamli"],
  },
  {
    slug: "katlanir",
    keyword: "katlanır cam balkon",
    h1: "Katlanır Cam Balkon",
    metaTitle: "Katlanır Cam Balkon | Ölçüye Özel, Garantili Montaj",
    metaDescription:
      "Kanatları yana toplanan katlanır cam balkon: yazın balkonu tamamen açın, kışın rüzgârdan korunun. Ücretsiz keşif ve yazılı teklif. Tarz Yapı, İstanbul.",
    lead: "Katlanır cam balkonda kanatlar yana toplanır. Yazın balkon tamamen açılır, hava soğuyunca kapatıp rüzgârdan ve yağmurdan korunursunuz.",
    heading: "Katlanır cam balkon kimler için uygun?",
    paragraphs: [
      "Katlanır sistem, balkonu mevsime göre açıp kapatmak isteyen daireler için en sık seçilen sistemdir. Kanatlar yana toplandığında manzara kesilmez, balkonun açık hali korunur.",
      "Her balkon ayrı ölçülür. Parapet yüksekliği, korkuluk ve süpürgelik keşifte kontrol edilir; kanat sayısı ve toplanma yönü bu ölçüye göre planlanır.",
    ],
    points: [
      { title: "Yazın tamamen açılır", text: "Kanatlar bir yana toplanır, balkon açık balkon gibi kullanılır." },
      { title: "Her balkona ayrı ölçü", text: "Hazır stok cam takmayız. Kanat, cam ve profil açıklığa göre hazırlanır." },
      { title: "Parapet ve korkuluk kontrolü", text: "Alt kısım, korkuluk ve süpürgelik keşifte kontrol edilir; montaj buna göre yapılır." },
      { title: "Montajı kendi ekibimiz yapar", text: "Keşfe gelen ekip montajı da yapar. İş bitince kanatlar çalışır halde teslim edilir." },
    ],
    faqs: [
      {
        q: "Katlanır cam balkon evi ısıtır mı?",
        a: "Tek cam rüzgârı ve yağmuru keser ama odayı ısıtmaz. Balkonu kışın oda gibi kullanacaksanız ısıcamlı seçeneği de konuşuruz.",
      },
      {
        q: "Katlanır cam balkon fiyatı nasıl belirlenir?",
        a: "Balkonun eni, kat, cam cinsi ve profil rengi fiyatı değiştirir. Keşifte ölçü alır, kalem kalem yazılı teklif veririz.",
      },
      {
        q: "Kanatlar rüzgârda sallanır mı?",
        a: "Cam kalınlığı ve kilit sayısı katın rüzgârına göre seçilir. Yüksek katlarda bu kalem keşifte ayrıca konuşulur.",
      },
      {
        q: "Katlanır sistem tüm balkonlara uygun mu?",
        a: "Çoğu balkona uygundur. Çok geniş cephelerde sürme sistem daha rahat olabilir. Keşifte iki seçeneği birlikte değerlendiririz.",
      },
    ],
    whatsappMessage: "Merhaba, katlanır cam balkon için ücretsiz keşif almak istiyorum.",
    photos: [photoGarden, photoCorner, photoSide],
    heroImage: "/images/referanslar/cam-balkon-bahce-cephe-02.webp",
    heroAlt: "Zemin kat balkonda katlanır cam balkon uygulaması, İstanbul",
    related: ["surme", "isicamli", "fiyatlari"],
  },
  {
    slug: "surme",
    keyword: "sürme cam balkon",
    h1: "Sürme Cam Balkon",
    metaTitle: "Sürme Cam Balkon | Sürgülü Sistem, Ücretsiz Keşif",
    metaDescription:
      "Rayda yürüyen sürme (sürgülü) cam balkon: geniş ve düz cephelerde rahat açılım. Ücretsiz keşif, yazılı teklif, garantili montaj. Tarz Yapı, İstanbul.",
    lead: "Sürme cam balkonda kanatlar rayda yürür. Geniş ve düz cephelerde açılım rahat olur, kanatlar yan yana kayar.",
    heading: "Sürme (sürgülü) cam balkon nerede öne çıkar?",
    paragraphs: [
      "Geniş balkon cephelerinde, özellikle yeni sitelerde sürme sistem yaygın seçimdir. Kanatlar rayda ilerlediği için dışarı doğru açılma payı gerekmez.",
      "Alt ray seçimi su tahliyesini etkiler. Bu yüzden ray ve tahliye detayı keşifte yerinde kontrol edilir.",
    ],
    points: [
      { title: "Geniş cephelere uygun", text: "Uzun balkon cephelerinde kanatlar rahat kayar." },
      { title: "Dışarı açılma payı gerekmez", text: "Kanatlar ray üzerinde yan yana yürüdüğü için balkonda ek açılma alanı bırakmanız gerekmez." },
      { title: "Alt ray ve su tahliyesi", text: "Yağmur suyunun tahliyesi için ray tipi yerinde seçilir." },
      { title: "Ölçüye özel üretim", text: "Her balkon ayrı ölçülür, kanat ve cam açıklığa göre hazırlanır." },
    ],
    faqs: [
      {
        q: "Sürme ve katlanır cam balkon arasındaki fark nedir?",
        a: "Sürmede kanatlar rayda yan yana kayar, katlanırda kanatlar yana toplanır. Katlanır sistem balkonu tamamen açar, sürme sistem geniş ve düz cephelerde pratiktir.",
      },
      {
        q: "Sürgülü cam balkon ile sürme cam balkon aynı şey mi?",
        a: "Evet, günlük dilde aynı sistem için iki isim kullanılır. İkisi de rayda yürüyen kanatları anlatır.",
      },
      {
        q: "Sürme cam balkon fiyatı neye göre değişir?",
        a: "Balkonun eni, cam cinsi, ray tipi ve profil rengi fiyatı etkiler. Ölçüyü yerinde alıp yazılı teklif veririz.",
      },
      {
        q: "Keşif ücretli mi?",
        a: "Hayır. Hizmet bölgemizdeki konutlarda yerinde keşif ve ölçü ücretsizdir.",
      },
    ],
    whatsappMessage: "Merhaba, sürme cam balkon için ücretsiz keşif almak istiyorum.",
    photos: [photoRoof, photoBuilding, photoSide],
    heroImage: "/images/referanslar/cam-balkon-tavan-ahsap-06.webp",
    heroAlt: "Ahşap tavanlı balkonda sürme cam balkon, İstanbul",
    related: ["katlanir", "isicamli", "fiyatlari"],
  },
  {
    slug: "isicamli",
    keyword: "ısıcamlı cam balkon",
    h1: "Isıcamlı Cam Balkon",
    metaTitle: "Isıcamlı Cam Balkon | Çift Camlı, Kışın da Kullanın",
    metaDescription:
      "Çift camlı ısıcamlı cam balkon, kışın balkonu odaya katmak isteyenler için. Parapet yalıtımı yerinde konuşulur. Ücretsiz keşif, yazılı teklif. Tarz Yapı, İstanbul.",
    lead: "Isıcamlı cam balkon çift camlı kanatlarla çalışır. Balkonu kışın da oda gibi kullanmak isteyenler için ısı yalıtımını artırır.",
    heading: "Isıcamlı cam balkon ne zaman tercih edilir?",
    paragraphs: [
      "Tek camlı sistem rüzgârı ve yağmuru keser ama odayı ısıtmaz. Balkon çalışma köşesi, oturma alanı ya da oda uzantısı olarak kullanılacaksa ısıcamlı sistem öne çıkar.",
      "Isı kaybının bir kısmı balkonun alt parapetinden olur. Bu yüzden parapet yalıtımı da keşifte ayrıca konuşulur.",
    ],
    points: [
      { title: "Çift camlı kanat", text: "İki cam arasındaki boşluk ısı geçişini azaltır." },
      { title: "Kışın kullanılabilir balkon", text: "Balkonu çalışma, oturma ya da oda uzantısı olarak kullanmak isteyenler için." },
      { title: "Parapet yalıtımı", text: "Alt parapetin yalıtımı keşifte ayrıca değerlendirilir." },
      { title: "Teklifte ayrı kalem", text: "Isıcamlı sistem teklifte ayrıca fiyatlanır; neye ne ödediğiniz açık yazılır." },
    ],
    faqs: [
      {
        q: "Isıcamlı cam balkon evi ısıtır mı?",
        a: "Balkonu odaya katmak istiyorsanız yalıtım ciddi fark yapar ama sihirli bir çözüm değildir. Parapet yalıtımı ve oda ile balkon arasındaki geçiş de önemlidir; bunları keşifte konuşuruz.",
      },
      {
        q: "Isıcamlı katlanır cam balkon yapılır mı?",
        a: "Evet, ısıcamlı kanatla çalışan sistemler vardır. Hangisinin balkonunuza uyduğunu keşifte birlikte seçeriz.",
      },
      {
        q: "Isıcamlı cam balkon fiyatı tek camlıdan farklı mı?",
        a: "Evet, çift camlı kanat ve profil yapısı nedeniyle ayrı fiyatlanır. Teklifte ayrı satır olarak yazar.",
      },
      {
        q: "Keşif ücretli mi?",
        a: "Hayır. Hizmet bölgemizdeki konutlarda yerinde keşif ve ölçü ücretsizdir.",
      },
    ],
    whatsappMessage: "Merhaba, ısıcamlı cam balkon için ücretsiz keşif almak istiyorum.",
    photos: [photoLiving, photoRoof, photoCorner],
    heroImage: "/images/referanslar/cam-balkon-oturma-alani-09.webp",
    heroAlt: "Oturma alanı olarak kullanılan camla kapatılmış balkon, İstanbul",
    related: ["katlanir", "surme", "fiyatlari"],
  },
  {
    slug: "giyotin",
    keyword: "giyotin cam balkon",
    h1: "Giyotin Cam Balkon",
    metaTitle: "Giyotin Cam Balkon | Motorlu Seçenek, Ücretsiz Keşif",
    metaDescription:
      "Camları dikey toplanan giyotin cam balkon: geniş balkon ve açıklıklar için, motorlu seçenek keşifte konuşulur. Ücretsiz keşif ve yazılı teklif. Tarz Yapı, İstanbul.",
    lead: "Giyotin cam sisteminde camlar dikey olarak yukarı toplanır. Geniş balkon ve açıklıklarda tercih edilir; motorlu seçenek keşifte konuşulur.",
    heading: "Giyotin cam balkon hangi açıklıklarda sorulur?",
    paragraphs: [
      "Giyotin sistem, geniş cepheli balkonlarda ve açıklıklarda tercih edilir. Camlar dikey hareket ettiği için yanlarda toplanma alanı gerekmez.",
      "Motorlu seçenek ve kumanda detayları, balkonun yapısına göre keşifte konuşulur. Her açıklık ayrı ölçülür.",
    ],
    points: [
      { title: "Camlar dikey toplanır", text: "Yan tarafta kanat toplanma alanı gerekmez." },
      { title: "Geniş açıklıklara uygun", text: "Geniş balkon ve açıklıklarda sorulan sistemlerden biridir." },
      { title: "Motorlu seçenek", text: "Motorlu kullanım ve kumanda detayı keşifte konuşulur." },
      { title: "Ölçüye özel üretim", text: "Giyotin sistemde cam ve profil açıklığa göre hazırlanır." },
    ],
    faqs: [
      {
        q: "Giyotin cam balkon ile katlanır cam balkon arasındaki fark nedir?",
        a: "Giyotinde camlar dikey yukarı toplanır, katlanırda kanatlar yana toplanır. Hangisinin uygun olduğu balkonun yapısına ve cephe genişliğine bağlıdır.",
      },
      {
        q: "Giyotin cam fiyatı neye göre değişir?",
        a: "Açıklığın ölçüsü, cam cinsi, motor tercihi ve profil rengi fiyatı etkiler. Keşifte ölçü alıp yazılı teklif veririz.",
      },
      {
        q: "Motorlu giyotin cam mümkün mü?",
        a: "Motorlu seçenek vardır. Balkonun yapısına göre uygun olup olmadığı keşifte konuşulur.",
      },
      {
        q: "Keşif ücretli mi?",
        a: "Hayır. Hizmet bölgemizdeki konutlarda yerinde keşif ve ölçü ücretsizdir.",
      },
    ],
    whatsappMessage: "Merhaba, giyotin cam balkon için ücretsiz keşif almak istiyorum.",
    photos: [photoHigh, photoBuilding, photoCorner],
    heroImage: "/images/referanslar/cam-balkon-sokak-cephe-03.webp",
    heroAlt: "Yüksek katta siyah profilli cam balkon, İstanbul",
    related: ["katlanir", "surme", "fiyatlari"],
  },
  {
    slug: "balkon-kapatma",
    keyword: "balkon kapatma",
    h1: "Balkon Kapatma",
    metaTitle: "Balkon Kapatma | Cam Balkon ile Rüzgâr ve Yağmura Karşı",
    metaDescription:
      "Balkonu camla kapatın: katlanır, sürme, ısıcamlı ve giyotin seçenekleri. Her balkon ayrı ölçülür. Ücretsiz keşif, yazılı teklif, garantili montaj. Tarz Yapı, İstanbul.",
    lead: "Balkonu camla kapatmak, balkonu rüzgâr ve yağmurdan korur ve yıl boyu kullanılabilir hale getirir. Her balkon ayrı ölçülür.",
    heading: "Balkon cam kapatma işi nasıl ilerler?",
    paragraphs: [
      "Önce ücretsiz keşifle balkonu yerinde görürüz: ölçü, parapet yüksekliği, korkuluk ve rüzgâr durumu. Sonra size uygun sistemi (katlanır, sürme, ısıcamlı ya da giyotin) birlikte seçeriz.",
      "Teklif yazılı gelir. Onayınızdan sonra ölçüye göre üretim yapılır, montajı kendi ekibimiz bitirir.",
    ],
    points: [
      { title: "Önce ücretsiz keşif", text: "Balkonu yerinde ölçer, parapeti ve korkuluğu kontrol ederiz." },
      { title: "Dört sistem seçeneği", text: "Katlanır, sürme, ısıcamlı ve giyotin sistemleri balkonun yapısına göre karşılaştırılır." },
      { title: "Yazılı, kalemli teklif", text: "Cam, profil, işçilik ve varsa söküm ayrı satırda yazılır." },
      { title: "Garantili montaj", text: "Montajı kendi ekibimiz yapar, iş çalışır halde teslim edilir." },
    ],
    faqs: [
      {
        q: "Balkon kapatmak için izin gerekir mi?",
        a: "Apartman ve site yönetimlerinin cephe kuralları değişebilir. Cam balkon öncesi yönetime sormanızı öneririz; renk ve sistem seçiminde kurala uyarız.",
      },
      {
        q: "Balkon kapatma kaç günde biter?",
        a: "Tek balkon çoğu dairede bir günde biter. Söküm gerekiyorsa ya da evin tüm pencereleri yapılıyorsa süre uzar. Süreyi teklifte yazarız.",
      },
      {
        q: "Balkon kapatma fiyatları nasıl belirlenir?",
        a: "Balkonun ölçüsü, sistem, cam cinsi ve profil rengi fiyatı belirler. Ücretsiz keşifte ölçü alıp kalem kalem yazılı teklif veririz.",
      },
      {
        q: "Hangi sistemi seçmeliyim?",
        a: "Yazın balkonu tamamen açmak istiyorsanız katlanır, geniş cephede rahat açılım için sürme, kışın kullanım için ısıcamlı, geniş açıklıklarda giyotin sorulur. Keşifte birlikte karar veririz.",
      },
    ],
    whatsappMessage: "Merhaba, balkon kapatma için ücretsiz keşif almak istiyorum.",
    photos: [photoBuilding, photoGarden, photoLiving],
    heroImage: "/images/referanslar/cam-balkon-kose-bina-05.webp",
    heroAlt: "Apartman cephesinde camla kapatılmış balkonlar, İstanbul",
    related: ["katlanir", "surme", "fiyatlari"],
  },
];

export function getLandingTopic(slug: string) {
  return landingTopics.find((topic) => topic.slug === slug);
}

export const landingHub = {
  h1: "İstanbul Cam Balkon",
  metaTitle: "İstanbul Cam Balkon | Katlanır, Sürme, Isıcamlı, Giyotin",
  metaDescription:
    "İstanbul'da cam balkon montajı: katlanır, sürme, ısıcamlı ve giyotin sistemler. Ücretsiz yerinde keşif, kalem kalem yazılı teklif, garantili montaj. Tarz Yapı, Pendik.",
  lead: "Katlanır, sürme, ısıcamlı ve giyotin cam balkon sistemleri. Ücretsiz keşifle balkonu ölçer, yazılı teklifi veririz; montajı kendi ekibimiz yapar.",
};
