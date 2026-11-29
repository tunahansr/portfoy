import { SiteHome } from "@/components/site/SiteHome";
import { absoluteUrl, serializeJsonLd } from "@/lib/seo";
import { profile } from "@/data/profile";
import { content, pricing } from "@/content/site";

function jsonLd() {
  const t = content.en;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": absoluteUrl("/#service"),
    name: t.meta.title,
    description: t.meta.description,
    url: absoluteUrl("/"),
    email: `mailto:${profile.contact.businessEmail}`,
    areaServed: "Worldwide",
    inLanguage: "en",
    makesOffer: [
      { "@type": "Offer", name: t.pricing.diy.name, description: t.pricing.diy.tagline, price: pricing.diy.start, priceCurrency: "USD" },
      { "@type": "Offer", name: t.pricing.done.name, description: t.pricing.done.tagline, price: pricing.done.total, priceCurrency: "USD" },
    ],
  };
}

export default function EnglishHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd()) }} />
      <SiteHome lang="en" />
    </>
  );
}
