"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useMotionPref } from "@/components/motion/MotionProvider";

/**
 * Sitenin tamamı tek bir film: arka planda sabit duran gerçekçi video (Higgsfield, Kling 4.0, 5 bağlı sahne)
 * sayfa kaydırıldıkça ileri/geri oynar. Sayfa "bölümlere" (chapter) ayrılır; her bölüm videonun bir sahnesine denk gelir
 * ve bölümün içindeki kaydırma oranı o sahnenin zamanına çevrilir. Böylece hangi içerik ekrandaysa arkada onun sahnesi akar.
 *
 * Video tek dosya (story.mp4 / story-mobile.mp4), her karesi anahtar kare (-g 1) → geri sarma da akıcı.
 * Hareket azaltılmışsa video oynatılmaz; her bölümün posteri sabit arka plan olur.
 */
export const storyScenes = [
  // Sahne süreleri (sn): mağaza 10, sipariş 10, kurye 12, restoran 10, kapı 12 → story.mp4 toplam ~54 sn.
  { id: "store", start: 0, end: 10 },
  { id: "order", start: 10, end: 20 },
  { id: "courier", start: 20, end: 32 },
  { id: "restaurant", start: 32, end: 42 },
  { id: "door", start: 42, end: 54 },
] as const;
export type SceneId = (typeof storyScenes)[number]["id"];

const VIDEO = { desktop: "/videos/story.mp4", mobile: "/videos/story-mobile.mp4" };
const poster = (id: string, mobile: boolean) => `/videos/scene-${id}${mobile ? "-mobile" : ""}.jpg`;

const StoryContext = createContext<{ reduced: boolean }>({ reduced: false });

export function StoryFilm({ children }: { children: React.ReactNode }) {
  const { reduced } = useMotionPref();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mobile, setMobile] = useState(false);
  const [scene, setScene] = useState<SceneId>("store");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    let target = 0;
    let current = 0;
    let raf = 0;
    let lastScene = "";

    const measure = () => {
      const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
      const mid = window.innerHeight * 0.5;
      let found: HTMLElement | undefined;
      for (const el of chapters) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) found = el;
      }
      if (!found) found = mid < (chapters[0]?.getBoundingClientRect().top ?? 0) ? chapters[0] : chapters[chapters.length - 1];
      if (!found) return;
      const s = storyScenes.find((x) => x.id === found!.dataset.scene) ?? storyScenes[0];
      const r = found.getBoundingClientRect();
      // Bölümün üstü ekranın ortasına geldiğinde sahne başlar, altı ortadan çıkınca biter.
      const frac = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
      target = s.start + (s.end - s.start - 0.04) * frac;
      if (s.id !== lastScene) {
        lastScene = s.id;
        setScene(s.id);
      }
    };
    const loop = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.002) current = target;
      if (video && video.readyState >= 1 && Math.abs(video.currentTime - current) > 1 / 60) video.currentTime = current;
      raf = requestAnimationFrame(loop);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduced, mobile]);

  const key = mobile ? "mobile" : "desktop";
  return (
    <StoryContext.Provider value={{ reduced }}>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 bg-[#070a14]">
        {reduced ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster(scene, mobile)} alt="" className="h-full w-full object-cover" />
        ) : (
          <video
            key={key}
            ref={videoRef}
            src={VIDEO[key]}
            poster={poster("store", mobile)}
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,rgba(7,10,20,0)_0%,rgba(7,10,20,0.35)_70%,rgba(7,10,20,0.6)_100%)]" />
      </div>
      <div className="relative z-10">{children}</div>
    </StoryContext.Provider>
  );
}

export const useStory = () => useContext(StoryContext);

/** Bir sahneye bağlı sayfa bölümü. İçindeki kaydırma, o sahnenin zamanını ilerletir. */
export function Chapter({ scene, children }: { scene: SceneId; children: React.ReactNode }) {
  return <div data-scene={scene}>{children}</div>;
}

/** Filmin göründüğü boşluk: kısa bir cümle, arkada sahne akar. */
export function Caption({ lines, label }: { lines: readonly string[]; label?: string }) {
  return (
    <div aria-label={label} className="container-x max-w-[1240px]">
      {lines.map((l) => (
        <p
          key={l}
          className="flex min-h-[75svh] items-end pb-[12svh] text-[clamp(1.9rem,4.8vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.55)]"
        >
          <span className="max-w-3xl">{l}</span>
        </p>
      ))}
    </div>
  );
}

/** İçerik kartı: film üstünde kayan, yuvarlatılmış açık zemin. */
export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="px-3 sm:px-6">
      <div className={`mx-auto max-w-[1320px] overflow-hidden rounded-[28px] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)] ${className}`}>{children}</div>
    </div>
  );
}
