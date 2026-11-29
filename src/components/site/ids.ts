import type { Lang } from "@/content/site";

export const sectionIds = {
  tr: { pricing: "fiyat", steps: "nasil", examples: "ornekler", about: "hakkimda", payment: "odeme", other: "diger-isler", contact: "iletisim" },
  en: { pricing: "pricing", steps: "how", examples: "examples", about: "about", payment: "payment", other: "other-work", contact: "contact" },
} satisfies Record<Lang, Record<string, string>>;
