/**
 * TR ve EN sitenin ortak içeriği (aynı tasarım, aynı bölümler). Güncelleme: 2026-11-28.
 * Ana teklif: yurt dışındaki küçük işletmeler için online mağaza. Site İngilizce açılır (/), Türkçe /tr.
 *
 * KURALLAR
 * - Müşterilerle gizlilik sözleşmeleri var: hiçbir yerde müşteri marka/ürün adı yazılmaz.
 *   Kurye uygulamalarının mağaza linkleri kullanıcı onayıyla (2026-11-28) adsız butonlarla verilir.
 * - Sitede ülke adı geçmez. Uydurma rakam/yorum yok ("1,000 couriers" kullanıcının verdiği rakam).
 * - Ödeme: yalnızca Garanti BBVA hesabına banka havalesi (kullanıcı kararı 2026-11-28). IBAN sitede yok.
 * - Başvuru formu yok: müşteri WhatsApp veya telefonla ulaşır; WhatsApp mesajı hazır şablonla açılır.
 */
export type Lang = "tr" | "en";

/** Tek fiyat kaynağı (USD). Sayfa, JSON-LD ve WhatsApp şablonu buradan okur. */
export const pricing = {
  diy: { id: "diy", start: 10, monthly: 12 },
  done: { id: "done", start: 10, onDelivery: 89, total: 99, monthly: 12 },
} as const;

/** "1,000 couriers work in our courier panel" — kullanıcının verdiği rakam (2026-11-28). */
export const courierCount = "1,000";

const tr = {
  meta: {
    title: "Tunahan ŞİRİN — Küçük işletmeler için online mağaza",
    description:
      "Online mağazanı 10 $ ile başlat: ister site editörüyle kendin kur, ister ben kurayım. Önce demoyu gör, beğenince öde. Aylık 12 $ barındırma ve bakım.",
  },
  nav: [
    { href: "#fiyat", label: "Fiyat" },
    { href: "#nasil", label: "Nasıl çalışır" },
    { href: "#ornekler", label: "Örnekler" },
    { href: "#hakkimda", label: "Hakkımda" },
  ],
  cta: "WhatsApp'tan yaz",
  hero: {
    kicker: "Tunahan ŞİRİN · Yazılım geliştirici",
    title: "Küçük işletmen için online mağaza. 10 $ ile başla.",
    lead: "Mağazanı ister site editörüyle kendin kur, ister ben senin için kurayım. Önce demoyu kendi adresinde görürsün, beğenirsen kalanını ödersin. Kodu, sunucuyu ve bakımı tek kişi olarak ben yürütürüm.",
    primary: "Fiyatları gör",
    secondary: "WhatsApp'tan yaz",
    code: [
      ["c", "// senin mağazan"],
      ["k", "const ", "v", "magaza", "p", " = {"],
      ["i", "  baslangic: ", "s", "\"10 $\","],
      ["i", "  teslimde: ", "s", "\"89 $\", ", "c", "// demoyu beğenirsen"],
      ["i", "  aylik: ", "s", "\"12 $\", ", "c", "// barındırma + bakım"],
      ["i", "  demo: ", "s", "\"magazan.tunahansirin.com\","],
      ["i", "  alanAdi: ", "s", "\"A + CNAME\","],
      ["p", "};"],
      ["f", "yayinla", "p", "(magaza); ", "c", "// ✓ canlıda"],
    ] as string[][],
  },
  /** Kaydırmalı film sahneleri (sırayla: mağaza, sipariş, kurye, kapı). */
  films: {
    store: { label: "Kaydırdıkça ilerleyen film: mağaza", lines: ["Köşedeki dükkan.", "Artık internette de açık.", "Siparişler sen uyurken de gelir."] },
    order: { label: "Kaydırdıkça ilerleyen film: sipariş", lines: ["Telefona yeni sipariş düşer.", "Özenle paketlenir."] },
    courier: { label: "Kaydırdıkça ilerleyen film: kurye", lines: ["Kurye paketi alır.", "Yolda, haritada canlı."] },
    restaurant: { label: "Kaydırdıkça ilerleyen film: restoran", lines: ["Yol üstündeki restoranda", "masadaki QR menüden sipariş, kasada POS."] },
    door: { label: "Kaydırdıkça ilerleyen film: teslimat", lines: ["Ve kapıda.", "Sıradaki mağaza seninki olsun."] },
  },
  pricing: {
    eyebrow: "Fiyat",
    title: "İki paket, net fiyat.",
    intro: "Fiyatlar ABD doları cinsindendir. İki pakette de mağaza yayına girdikten sonra aylık 12 $ barındırma ve bakım ücreti vardır.",
    diy: {
      name: "Kendin kur",
      tagline: "Site editörüyle mağazanı kendin kurarsın.",
      priceNote: "başlangıç",
      points: ["Hazır mağaza ve site editörü", "Ürün, fiyat ve görsellerini kendin eklersin", "Kendi alan adınla yayına alırsın"],
    },
    done: {
      name: "Senin için kurayım",
      tagline: "Mağazanı ben kurarım. Önce demoyu görürsün, beğenince kalanını ödersin.",
      priceNote: "başlangıç",
      onDelivery: "+ teslimde 89 $",
      total: "toplam 99 $",
      points: ["Ürünlerin, logon ve fotoğraflarınla kurulur", "Demo kendi alt adresinde yayınlanır", "Beğenmezsen kalan 89 $'ı ödemezsin"],
    },
    monthly: "sonrası aylık 12 $",
    monthlyNote: "barındırma + bakım",
    choose: "Bu paketi seç",
    refund: "Ödemeler iade edilmez. Ödeme yaparak bu şartı kabul etmiş olursun.",
    platform: {
      tag: "Kurye ve sipariş platformu",
      title: "Kendi kurye ve sipariş sistemin mi lazım?",
      text: "Müşteri uygulaması, kurye uygulaması ve operasyon paneliyle teslimat platformu. Her işletmenin ihtiyacı farklı olduğu için fiyatı görüşerek belirleriz.",
      cta: "Teklif al",
    },
  },
  steps: {
    eyebrow: "Nasıl çalışır",
    title: "Dört adımda yayında.",
    items: [
      { title: "WhatsApp'tan yaz, 10 $ öde", text: "Aşağıdaki bilgileri gönder, başlangıç ücretini öde." },
      { title: "Demoyu gör", text: "Mağazan kendi alt adresinde açılır, istediğin kadar gez." },
      { title: "Beğenince kalanını öde", text: "Beğenirsen teslimde kalan 89 $'ı ödersin." },
      { title: "Alan adını yönlendir", text: "Ana adres için A kaydı, www için CNAME. Değerleri ben gönderirim." },
    ],
    send: {
      title: "WhatsApp'tan göndermen gerekenler",
      fields: [
        "İşletme adı",
        "Yetkili adı",
        "Ülke",
        "E-posta",
        "WhatsApp numarası",
        "Ne satıyorsun",
        "Alan adın var mı? (varsa adresi / yoksa ben alayım)",
        "Logo ve fotoğraflar (isteğe bağlı)",
        "Paket: Kendin kur / Senin için kurayım",
      ],
      cta: "Bilgileri WhatsApp'tan gönder",
    },
    dns: {
      title: "Alan adı ayarı",
      rows: [
        ["A", "@", "sunucu IP adresi"],
        ["CNAME", "www", "ana alan adın"],
      ],
      note: "Kesin değerleri mağazan hazır olunca yazılı olarak gönderirim.",
    },
  },
  examples: {
    eyebrow: "Örnek siteler",
    title: "Hazırladığım örnek siteler.",
    intro: "Bağımsız işletmeler için hazırladığım konsept siteler. Menüler, ürünler ve fiyatlar örnektir.",
    concept: "Konsept site",
    open: "Siteyi aç",
    all: "Tüm örnekleri gör",
    categories: { Cafe: "Kafe", Restaurant: "Restoran", "Pet shop": "Pet shop" } as Record<string, string>,
  },
  proof: {
    eyebrow: "Canlıda çalışan iş",
    stat: "1,000 kurye, kurye panelimizde çalışıyor.",
    text: "Sipariş ve kurye platformunun mobil uygulamaları App Store ve Google Play'de yayında. Gizlilik sözleşmesi nedeniyle uygulama adlarını burada yazmıyorum.",
    app: "Kurye uygulaması",
    appStore: "App Store",
    googlePlay: "Google Play",
  },
  payment: {
    eyebrow: "Ödeme",
    title: "Banka havalesiyle, faturalı.",
    intro: "Ödemeler Garanti BBVA hesabıma banka havalesiyle yapılır. Hesap bilgileri faturayla birlikte yazılı olarak gönderilir.",
    methods: [
      { title: "Uluslararası havale", text: "USD veya EUR ile banka transferi (SWIFT)." },
      { title: "Yurt içi havale", text: "TL ile havale, EFT veya FAST." },
    ],
    refund: "Ödemeler iade edilmez.",
  },
  about: {
    eyebrow: "Hakkımda",
    title: "Merhaba, ben Tunahan.",
    story: [
      "Yıllardır işletmeler için yazılım geliştiriyorum: ERP sistemleri, pazaryeri entegrasyonları, restoran POS'ları ve App Store ile Google Play'de yayında olan kurye uygulamaları.",
      "Tasarımdan koda, sunucudan alan adı ayarına kadar her katmanı kendim kuruyor ve yayında tutuyorum.",
      "Küçük işletmelerin de bu kalitede bir mağazaya, anlaşılır bir fiyatla sahip olabilmesini istiyorum. Mağazanı kuran kişiyle doğrudan konuşursun, arada kimse yok.",
    ],
    photoAlt: "Tunahan Şirin",
    links: { linkedin: "LinkedIn", instagram: "Instagram" },
  },
  other: {
    eyebrow: "Diğer işler",
    title: "Online mağaza dışında yaptıklarım.",
    nda: "Gizlilik sözleşmeleri nedeniyle marka ve müşteri adı paylaşmıyorum.",
    items: [
      { tag: "ERP", text: "Satış, stok, finans, üretim ve İK modülleriyle işletme yönetim sistemi." },
      { tag: "Entegrasyon", text: "Farklı sipariş platformlarını tek panelde toplayan entegrasyon." },
      { tag: "POS", text: "Restoran POS'u ve mali cihaz entegrasyonu." },
      { tag: "QR menü", text: "Masadaki QR kodla menü ve masadan sipariş." },
      { tag: "Servis", text: "Bakım ve saha servisi takip sistemi." },
      { tag: "Araç teşhis", text: "Araçtan canlı veri okuyan ve kodlama yapan teşhis paneli." },
    ],
  },
  contact: {
    title: "Mağazanı konuşalım. WhatsApp'tan yaz ya da ara.",
    lead: "Form doldurmak yok. Mesajını doğrudan ben okurum, genelde aynı gün dönerim.",
    whatsapp: "WhatsApp'tan yaz",
    call: "Ara",
    email: "E-posta gönder",
    instagram: "Instagram",
    whatsappText: "Merhaba Tunahan, online mağaza hakkında bilgi almak istiyorum.",
    quoteText: "Merhaba Tunahan, kurye ve sipariş platformu için teklif almak istiyorum.",
    templateIntro: "Merhaba Tunahan, online mağaza başvurusu:",
  },
  footer: { nda: "Projeler gizlilik sözleşmeleri kapsamındadır; marka ve müşteri adları paylaşılmaz." },
};

const en: typeof tr = {
  meta: {
    title: "Tunahan Şirin — Online stores for small businesses",
    description:
      "Start your online store for $10: build it yourself with the site editor, or I build it for you. See the demo first, pay the rest when you like it. $12/month hosting and care.",
  },
  nav: [
    { href: "#pricing", label: "Pricing" },
    { href: "#how", label: "How it works" },
    { href: "#examples", label: "Examples" },
    { href: "#about", label: "About" },
  ],
  cta: "Chat on WhatsApp",
  hero: {
    kicker: "Tunahan Şirin · Software developer",
    title: "An online store for your small business. Start for $10.",
    lead: "Build it yourself with the site editor, or let me build it for you. You see the demo on its own address first and pay the rest only if you like it. I write the code, run the server and look after it myself.",
    primary: "See pricing",
    secondary: "Chat on WhatsApp",
    code: [
      ["c", "// your store"],
      ["k", "const ", "v", "store", "p", " = {"],
      ["i", "  start: ", "s", "\"$10\","],
      ["i", "  onDelivery: ", "s", "\"$89\", ", "c", "// if you like the demo"],
      ["i", "  monthly: ", "s", "\"$12\", ", "c", "// hosting + care"],
      ["i", "  demo: ", "s", "\"yourshop.tunahansirin.com\","],
      ["i", "  domain: ", "s", "\"A + CNAME\","],
      ["p", "};"],
      ["f", "deploy", "p", "(store); ", "c", "// ✓ live"],
    ],
  },
  films: {
    store: { label: "A film that plays as you scroll: the shop", lines: ["The shop on the corner.", "Now open online too.", "Orders keep coming while you sleep."] },
    order: { label: "A film that plays as you scroll: the order", lines: ["A new order comes in.", "Packed with care."] },
    courier: { label: "A film that plays as you scroll: the courier", lines: ["A courier picks it up.", "On its way, live on the map."] },
    restaurant: { label: "A film that plays as you scroll: the restaurant", lines: ["At the restaurant down the road,", "orders from the QR menu, payments on the POS."] },
    door: { label: "A film that plays as you scroll: the delivery", lines: ["And at the door.", "Let's make the next store yours."] },
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Two packages, clear prices.",
    intro: "Prices are in US dollars. With both packages, hosting and care is $12 a month once your store is live.",
    diy: {
      name: "Build it yourself",
      tagline: "You set up your store yourself with the site editor.",
      priceNote: "to start",
      points: ["Ready-made store and site editor", "Add your own products, prices and photos", "Go live on your own domain"],
    },
    done: {
      name: "We build it for you",
      tagline: "I build your store. You see the demo first and pay the rest when you like it.",
      priceNote: "to start",
      onDelivery: "+ $89 on delivery",
      total: "$99 in total",
      points: ["Built with your products, logo and photos", "Demo published on its own sub-address", "Don't like it? You don't pay the $89"],
    },
    monthly: "then $12 / month",
    monthlyNote: "hosting + care",
    choose: "Choose this package",
    refund: "Payments are non-refundable. By paying, you accept this.",
    platform: {
      tag: "Courier and ordering platform",
      title: "Need your own courier and ordering system?",
      text: "A delivery platform with a customer app, a courier app and an operations panel. Every business needs something different, so we agree on the price together.",
      cta: "Get a quote",
    },
  },
  steps: {
    eyebrow: "How it works",
    title: "Live in four steps.",
    items: [
      { title: "Message me and pay $10", text: "Send the details below on WhatsApp and pay the starting fee." },
      { title: "See your demo", text: "Your store opens on its own sub-address. Look around as much as you like." },
      { title: "Like it? Pay the rest", text: "If you like it, you pay the remaining $89 on delivery." },
      { title: "Point your domain", text: "An A record for the main address, a CNAME for www. I send you the values." },
    ],
    send: {
      title: "What to send me on WhatsApp",
      fields: [
        "Business name",
        "Your name",
        "Country",
        "Email",
        "WhatsApp number",
        "What you sell",
        "Do you have a domain? (yes: the address / no: I'll get one for you)",
        "Logo and photos (optional)",
        "Package: Build it yourself / We build it for you",
      ],
      cta: "Send the details on WhatsApp",
    },
    dns: {
      title: "Domain settings",
      rows: [
        ["A", "@", "server IP address"],
        ["CNAME", "www", "your main domain"],
      ],
      note: "I send you the exact values in writing when your store is ready.",
    },
  },
  examples: {
    eyebrow: "Example sites",
    title: "Example sites I've built.",
    intro: "Concept sites I designed for independent businesses. Menus, products and prices are examples.",
    concept: "Concept site",
    open: "Open site",
    all: "See all examples",
    categories: { Cafe: "Café", Restaurant: "Restaurant", "Pet shop": "Pet shop" },
  },
  proof: {
    eyebrow: "Live work",
    stat: "1,000 couriers work in our courier panel.",
    text: "The mobile apps of the ordering and courier platform are live on the App Store and Google Play. I don't name the apps here because of a confidentiality agreement.",
    app: "Courier app",
    appStore: "App Store",
    googlePlay: "Google Play",
  },
  payment: {
    eyebrow: "Payment",
    title: "Bank transfer, with an invoice.",
    intro: "Payments are made by bank transfer to my Garanti BBVA account. Bank details are sent in writing with the invoice.",
    methods: [
      { title: "International transfer", text: "Bank transfer (SWIFT) in USD or EUR." },
      { title: "Local transfer (TRY)", text: "Havale, EFT or FAST in TRY." },
    ],
    refund: "Payments are non-refundable.",
  },
  about: {
    eyebrow: "About",
    title: "Hi, I'm Tunahan.",
    story: [
      "I've been building software for businesses for years: ERP systems, marketplace integrations, restaurant POS and courier apps that are live on the App Store and Google Play.",
      "I build and run every layer myself, from design and code to the server and your domain settings.",
      "I want small businesses to have a store of the same quality, at a price that makes sense. You talk directly to the person who builds your store, nobody in between.",
    ],
    photoAlt: "Tunahan Şirin",
    links: { linkedin: "LinkedIn", instagram: "Instagram" },
  },
  other: {
    eyebrow: "Other work",
    title: "What else I build.",
    nda: "I work under confidentiality agreements, so I don't share brand or client names.",
    items: [
      { tag: "ERP", text: "Business management system with sales, stock, finance, production and HR modules." },
      { tag: "Integration", text: "One panel for orders coming from different ordering platforms." },
      { tag: "POS", text: "Restaurant POS with fiscal device integration." },
      { tag: "QR menu", text: "QR code menus and ordering from the table." },
      { tag: "Service", text: "Maintenance and field service tracking." },
      { tag: "Diagnostics", text: "Vehicle diagnostics panel with live data and coding." },
    ],
  },
  contact: {
    title: "Let's talk about your store. Message me on WhatsApp or call.",
    lead: "No forms. I read every message myself and usually reply the same day.",
    whatsapp: "Chat on WhatsApp",
    call: "Call",
    email: "Send an email",
    instagram: "Instagram",
    whatsappText: "Hi Tunahan, I'd like to know more about an online store.",
    quoteText: "Hi Tunahan, I'd like a quote for a courier and ordering platform.",
    templateIntro: "Hi Tunahan, here are my details for an online store:",
  },
  footer: { nda: "Projects are covered by confidentiality agreements; brand and client names are not shared." },
};

export const content = { tr, en };
export type SiteContent = typeof tr;

/** WhatsApp'a hazır başvuru şablonu: form yerine müşteri bu alanları doldurup gönderir. */
export function applicationTemplate(lang: Lang) {
  const t = content[lang];
  return [t.contact.templateIntro, "", ...t.steps.send.fields.map((f) => `${f.replace(/ \(.*\)$/, "")}: `)].join("\n");
}
