"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPref } from "@/components/motion/MotionProvider";

/**
 * Kaydırmalı film sahnesi: gerçekçi video (Higgsfield ile üretildi) sayfa kaydırıldıkça ileri/geri oynar.
 * Sitede 4 sahne var (mağaza, sipariş, kurye, kapı). Bölüm varsayılan 300svh yüksekliğinde; video yapışkan (sticky) kalır, kaydırma oranı videonun zamanına çevrilir.
 * Videolar her karesi anahtar kare olacak şekilde kodlandı (-g 1) ki geri sarma da akıcı olsun.
 * Hareket azaltılmışsa video oynatılmaz; poster ve metinler sabit gösterilir.
 */
type Props = {
  lines: readonly string[];
  label: string;
  /** public/videos altındaki dosya adı: <name>.mp4, <name>-mobile.mp4 ve aynı adlı .jpg posterler. */
  name: string;
  /** Bölüm yüksekliği (svh). Uzun = daha yavaş ilerleyen film. */
  length?: number;
};

export function ScrollFilm({ lines, label, name, length = 300 }: Props) {
  const SRC = { desktop: `/videos/${name}.mp4`, mobile: `/videos/${name}-mobile.mp4` };
  const POSTER = { desktop: `/videos/${name}.jpg`, mobile: `/videos/${name}-mobile.jpg` };
  const { reduced } = useMotionPref();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [mobile, setMobile] = useState(false);
  // Videolar ağırdır: yalnızca bölüm ekrana yaklaşınca yüklenir.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: "150% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced || !near) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    let target = 0;
    let current = 0;
    let raf = 0;
    let lastShown = -1;

    const measure = () => {
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    };
    const loop = () => {
      // Yumuşak takip: kaydırma tekerleğindeki sıçramalar videoda titreme yapmasın.
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      const d = video.duration;
      if (d && Number.isFinite(d)) {
        const t = current * (d - 0.05);
        if (Math.abs(video.currentTime - t) > 1 / 60) video.currentTime = t;
      }
      const shown = Math.round(current * 200) / 200;
      if (shown !== lastShown) {
        lastShown = shown;
        setProgress(shown);
      }
      raf = requestAnimationFrame(loop);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduced, mobile, near]);

  const key = mobile ? "mobile" : "desktop";

  if (reduced) {
    return (
      <section aria-label={label} className="relative bg-[#070a14]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={POSTER[key]} alt="" className="h-[70svh] w-full object-cover opacity-80" />
        <div className="container-x absolute inset-x-0 bottom-10 max-w-[1240px]">
          {lines.map((l) => (
            <p key={l} className="text-[clamp(1.4rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-white">{l}</p>
          ))}
        </div>
      </section>
    );
  }

  // Her satır kaydırmanın bir dilimine denk gelir; dilimin ortasında tam görünür.
  const slice = 1 / lines.length;
  return (
    <section ref={sectionRef} aria-label={label} className="relative bg-[#070a14]" style={{ height: `${length}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <video
          key={key}
          ref={videoRef}
          src={near ? SRC[key] : undefined}
          poster={POSTER[key]}
          muted
          playsInline
          preload="auto"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,20,0.55)_0%,rgba(7,10,20,0)_30%,rgba(7,10,20,0)_55%,rgba(7,10,20,0.85)_100%)]" />
        <div className="container-x absolute inset-x-0 bottom-[12svh] max-w-[1240px]">
          <div className="relative h-[6.5rem] sm:h-[8rem]">
            {lines.map((l, i) => {
              const center = slice * i + slice / 2;
              const dist = Math.abs(progress - center) / (slice / 2);
              const o = Math.max(0, Math.min(1, 1.6 - dist * 1.4));
              return (
                <p
                  key={l}
                  className="absolute bottom-0 left-0 max-w-3xl text-[clamp(1.8rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.45)]"
                  style={{ opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}
                >
                  {l}
                </p>
              );
            })}
          </div>
          <div aria-hidden className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/20">
            <div className="h-full bg-white" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
        <p className="sr-only">{lines.join(" ")}</p>
      </div>
    </section>
  );
}
