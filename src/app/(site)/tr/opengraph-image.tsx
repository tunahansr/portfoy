import { renderOg, ogSize } from "@/lib/og";

export const alt = "Tunahan ŞİRİN — Küçük işletmeler için online mağaza";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    eyebrow: "Tunahan ŞİRİN · Yazılım geliştirici",
    title: "Küçük işletmen için online mağaza. 10 $ ile başla.",
    subtitle: "Kendin kur ya da ben kurayım · Önce demo · Aylık 12 $",
  });
}
