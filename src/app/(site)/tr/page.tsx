import type { Metadata } from "next";
import { SiteHome } from "@/components/site/SiteHome";
import { content } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: content.tr.meta.title },
  description: content.tr.meta.description,
  alternates: { canonical: "/tr", languages: { "tr-TR": "/tr", en: "/", "x-default": "/" } },
};

export default function HomePage() {
  return <SiteHome lang="tr" />;
}
