import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Lock, Mail, MessageCircle, Phone, Smartphone } from "lucide-react";
import { applicationTemplate, content, courierCount, pricing, type Lang } from "@/content/site";
import { demoSites, allDemosUrl } from "@/data/en-demos";
import { storeApps } from "@/data/en-apps";
import { Caption, Chapter, Panel, StoryFilm } from "./StoryFilm";
import { contactLinks, profile } from "@/data/profile";
import { sectionIds } from "./ids";

/**
 * TR ve EN ana sayfa: aynı tasarım, aynı bölümler, içerik src/content/site.ts'den.
 * Yapı (2026-11-29): sitenin tamamı tek film. Arkada sabit, kaydırmayla oynayan video (StoryFilm); içerik bölümleri
 * film üstünde kayan paneller. 5 sahne = 5 bölüm: mağaza, sipariş, kurye, restoran (POS/QR), kapıda teslim.
 * prefers-reduced-motion'da video oynamaz, sahne posteri sabit durur.
 */

const tokenClass: Record<string, string> = {
  c: "text-[#7d8799]",
  k: "text-[#c792ea]",
  v: "text-[#82aaff]",
  p: "text-[#d6deeb]",
  i: "text-[#addb67]",
  s: "text-[#ecc48d]",
  f: "text-[#82aaff]",
};

function CodePanel({ lines, file }: { lines: string[][]; file: string }) {
  return (
    <div className="hero-rise overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-[0_40px_120px_-40px_rgba(31,94,255,0.55)]" style={{ ["--d" as string]: 200 }}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/50">{file}</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.9] sm:text-[13.5px]" aria-hidden>
        {lines.map((line, i) => (
          <div key={i} className="code-line flex" style={{ ["--d" as string]: 400 + i * 140 }}>
            <span className="mr-5 w-4 shrink-0 select-none text-right text-white/25">{i + 1}</span>
            <span className="whitespace-pre">
              {Array.from({ length: line.length / 2 }, (_, j) => (
                <span key={j} className={tokenClass[line[j * 2]]}>{line[j * 2 + 1]}</span>
              ))}
              {i === lines.length - 1 && <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-[#82aaff]" />}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
}

function Title({ id, eyebrow, children, dark = false }: { id: string; eyebrow: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`font-mono text-xs uppercase tracking-[0.16em] ${dark ? "text-[#82aaff]" : "text-brand"}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-3 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.025em] text-balance-safe ${dark ? "text-white" : "text-ink"}`}>
        {children}
      </h2>
    </div>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function LinkedinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z" />
    </svg>
  );
}

const btnLight = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition-colors hover:bg-[#dbe6ff]";
const btnGhostDark = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-medium text-white transition-colors hover:border-white/50";
const btnInk = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-paper transition-colors hover:bg-brand";
const btnOutline = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-6 font-medium text-ink transition-colors hover:border-ink/40";

export function SiteHome({ lang }: { lang: Lang }) {
  const t = content[lang];
  const ids = sectionIds[lang];
  const wa = contactLinks.whatsappWithText(t.contact.whatsappText);
  const email = lang === "tr" ? contactLinks.mailto : contactLinks.businessMailto;
  const template = applicationTemplate(lang);
  const choose = (pkg: string) => contactLinks.whatsappWithText(template.replace(/(Paket|Package): $/m, `$1: ${pkg}`));
  const quote = contactLinks.whatsappWithText(t.contact.quoteText);
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  const { instagram, linkedin } = profile.social;
  const examples = demoSites.slice(0, 8);
  const apps = storeApps.filter((a) => a.appStore || a.googlePlay);

  return (
    <StoryFilm>
      <Chapter scene="store">
    {/* 1 · Giriş (koyu, kod paneli) */}
          <section className="relative overflow-hidden text-white">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,20,0.92)_0%,rgba(7,10,20,0.7)_45%,rgba(7,10,20,0.35)_100%)]" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_20%,rgba(31,94,255,0.18),transparent_70%)]" />
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]" />
            <div className="container-x relative grid max-w-[1240px] items-center gap-12 min-h-[calc(100svh-var(--header-h))] pb-20 pt-16 sm:pb-28 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <p className="hero-rise font-mono text-xs uppercase tracking-[0.16em] text-[#82aaff]" style={{ ["--d" as string]: 0 }}>
                  {t.hero.kicker}
                </p>
                <h1 className="hero-rise mt-5 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance-safe" style={{ ["--d" as string]: 80 }}>
                  {t.hero.title}
                </h1>
                <p className="hero-rise mt-6 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-white/70" style={{ ["--d" as string]: 160 }}>
                  {t.hero.lead}
                </p>
                <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: 240 }}>
                  <a href={`#${ids.pricing}`} className={`group ${btnLight}`}>
                    {t.hero.primary}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                  <a href={wa} {...ext} className={btnGhostDark}>
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t.hero.secondary}
                  </a>
                </div>
              </div>
              <CodePanel lines={t.hero.code} file={lang === "tr" ? "magaza.ts" : "store.ts"} />
            </div>
          </section>
        <Caption {...t.films.store} />
        <Panel>
        {/* 3 · Fiyat */}
              <section id={ids.pricing} aria-labelledby="pricing-title" className="bg-paper py-20 sm:py-28">
                <div className="container-x max-w-[1240px]">
                  <Title id="pricing-title" eyebrow={t.pricing.eyebrow}>{t.pricing.title}</Title>
                  <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t.pricing.intro}</p>
                  <div className="mt-12 grid gap-4 lg:grid-cols-2">
                    {/* Kendin kur */}
                    <article className="flex flex-col rounded-2xl border border-ink/10 bg-card p-6 sm:p-8">
                      <h3 className="text-xl font-semibold text-ink">{t.pricing.diy.name}</h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">{t.pricing.diy.tagline}</p>
                      <p className="mt-6 flex items-baseline gap-2">
                        <span className="text-5xl font-semibold tracking-tight text-ink">${pricing.diy.start}</span>
                        <span className="text-ink-dim">{t.pricing.diy.priceNote}</span>
                      </p>
                      <p className="mt-2 font-mono text-sm text-ink-soft">{t.pricing.monthly} · {t.pricing.monthlyNote}</p>
                      <ul className="mt-6 grid flex-1 gap-2.5 border-t border-ink/10 pt-6 text-ink-soft">
                        {t.pricing.diy.points.map((x) => (
                          <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />{x}</li>
                        ))}
                      </ul>
                      <a href={choose(t.pricing.diy.name)} {...ext} className={`mt-8 w-full sm:w-fit ${btnOutline}`}>
                        <MessageCircle className="h-4 w-4" aria-hidden /> {t.pricing.choose}
                      </a>
                    </article>
                    {/* Senin için kurayım */}
                    <article className="relative flex flex-col rounded-2xl border border-brand bg-card p-6 shadow-[0_20px_50px_-30px_rgba(31,94,255,0.6)] sm:p-8">
                      <h3 className="text-xl font-semibold text-ink">{t.pricing.done.name}</h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">{t.pricing.done.tagline}</p>
                      <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="text-5xl font-semibold tracking-tight text-ink">${pricing.done.start}</span>
                        <span className="text-ink-dim">{t.pricing.done.priceNote}</span>
                        <span className="text-lg font-semibold text-ink">{t.pricing.done.onDelivery}</span>
                        <span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-sm text-ink-soft">{t.pricing.done.total}</span>
                      </p>
                      <p className="mt-2 font-mono text-sm text-ink-soft">{t.pricing.monthly} · {t.pricing.monthlyNote}</p>
                      <ul className="mt-6 grid flex-1 gap-2.5 border-t border-ink/10 pt-6 text-ink-soft">
                        {t.pricing.done.points.map((x) => (
                          <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />{x}</li>
                        ))}
                      </ul>
                      <a href={choose(t.pricing.done.name)} {...ext} className={`mt-8 w-full sm:w-fit ${btnInk}`}>
                        <MessageCircle className="h-4 w-4" aria-hidden /> {t.pricing.choose}
                      </a>
                    </article>
                  </div>
                  <p className="mt-4 flex items-start gap-3 rounded-xl border border-ink/10 bg-paper-2 px-4 py-3.5 text-sm font-medium text-ink">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    {t.pricing.refund}
                  </p>
                  {/* Kurye/sipariş platformu: fiyat yok, teklif */}
                  <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-ink/10 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div className="max-w-2xl">
                      <span className="w-fit rounded-md bg-ink px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-paper">{t.pricing.platform.tag}</span>
                      <h3 className="mt-3 text-lg font-semibold text-ink">{t.pricing.platform.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-ink-soft">{t.pricing.platform.text}</p>
                    </div>
                    <a href={quote} {...ext} className={`shrink-0 ${btnOutline}`}>
                      {t.pricing.platform.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                </div>
              </section>
        </Panel>
        <div className="h-[18svh]" />
        <Panel>
        {/* 5 · Örnek siteler */}
              <section id={ids.examples} aria-labelledby="examples-title" className="bg-paper py-20 sm:py-28">
                <div className="container-x max-w-[1240px]">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <Title id="examples-title" eyebrow={t.examples.eyebrow}>{t.examples.title}</Title>
                      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t.examples.intro}</p>
                    </div>
                    <a href={allDemosUrl} {...ext} className={`shrink-0 ${btnOutline}`}>
                      {t.examples.all} <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                  <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {examples.map((d) => (
                      <li key={d.slug}>
                        <a href={d.url} {...ext} className="group block overflow-hidden rounded-2xl border border-ink/10 bg-card transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(17,21,28,0.45)]">
                          <div className="aspect-[16/10] overflow-hidden bg-paper-2">
                            <Image src={d.image} width={960} height={600} alt="" sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                          </div>
                          <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                            <div>
                              <p className="font-semibold text-ink">{t.examples.categories[d.category] ?? d.category}</p>
                              <p className="text-sm text-ink-dim">{t.examples.concept}</p>
                            </div>
                            <span className="flex items-center gap-1 text-sm font-medium text-brand">
                              {t.examples.open} <ArrowUpRight className="h-4 w-4" aria-hidden />
                            </span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
        </Panel>
      </Chapter>

      <Chapter scene="order">
        <Caption {...t.films.order} />
        <Panel>
        {/* 4 · Nasıl çalışır */}
              <section id={ids.steps} aria-labelledby="steps-title" className="bg-card py-20 sm:py-28">
                <div className="container-x max-w-[1240px]">
                  <Title id="steps-title" eyebrow={t.steps.eyebrow}>{t.steps.title}</Title>
                  <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {t.steps.items.map((s, i) => (
                      <li key={s.title} className="border-t-2 border-ink pt-5">
                        <span className="font-mono text-xs text-ink-dim">0{i + 1}</span>
                        <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-ink-soft">{s.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-14 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                    <div className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
                      <h3 className="text-lg font-semibold text-ink">{t.steps.send.title}</h3>
                      <ul className="mt-5 grid gap-x-6 gap-y-2.5 text-ink-soft sm:grid-cols-2">
                        {t.steps.send.fields.map((f) => (
                          <li key={f} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />{f}</li>
                        ))}
                      </ul>
                      <a href={contactLinks.whatsappWithText(template)} {...ext} className={`mt-7 w-full sm:w-fit ${btnInk}`}>
                        <MessageCircle className="h-4 w-4" aria-hidden /> {t.steps.send.cta}
                      </a>
                    </div>
                    {/* Alan adı ayarı: terminal görünümlü küçük tablo */}
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] text-white">
                      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                        <span className="ml-3 font-mono text-xs text-white/50">dns.zone</span>
                      </div>
                      <div className="p-5 sm:p-6">
                        <h3 className="font-semibold">{t.steps.dns.title}</h3>
                        <table className="mt-4 w-full font-mono text-[13px]">
                          <tbody>
                            {t.steps.dns.rows.map(([type, host, value]) => (
                              <tr key={type} className="border-t border-white/10">
                                <td className="py-2.5 pr-3 text-[#c792ea]">{type}</td>
                                <td className="py-2.5 pr-3 text-[#82aaff]">{host}</td>
                                <td className="py-2.5 text-[#ecc48d]">{value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-4 text-sm leading-relaxed text-white/60">{t.steps.dns.note}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
        </Panel>
      </Chapter>

      <Chapter scene="courier">
        <Caption {...t.films.courier} />
        <Panel>
        {/* 6 · Kanıt (koyu) */}
              <section aria-labelledby="proof-title" className="bg-[#070a14]/85 py-20 text-white backdrop-blur-md sm:py-24">
                <div className="container-x grid max-w-[1240px] gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#82aaff]">{t.proof.eyebrow}</p>
                    <h2 id="proof-title" className="mt-4 text-[clamp(1.9rem,4.2vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance-safe">
                      <span className="font-mono text-[#addb67]">{courierCount}</span> {t.proof.stat.replace(courierCount, "").trim()}
                    </h2>
                    <p className="mt-5 max-w-xl leading-relaxed text-white/65">{t.proof.text}</p>
                  </div>
                  <ul className="grid gap-3">
                    {apps.map((a, i) => (
                      <li key={i} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
                        <span className="flex items-center gap-2 text-white/80">
                          <Smartphone className="h-4 w-4" aria-hidden /> {t.proof.app}{apps.length > 1 ? ` ${i + 1}` : ""}
                        </span>
                        <span className="flex gap-2">
                          {a.appStore && (
                            <a href={a.appStore} {...ext} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-ink hover:bg-[#dbe6ff]">
                              {t.proof.appStore} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                            </a>
                          )}
                          {a.googlePlay && (
                            <a href={a.googlePlay} {...ext} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 px-4 text-sm font-medium hover:border-white/60">
                              {t.proof.googlePlay} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                            </a>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
        </Panel>
      </Chapter>

      <Chapter scene="restaurant">
        <Caption {...t.films.restaurant} />
        <Panel>
        {/* 9 · Diğer işler (küçük) */}
              <section id={ids.other} aria-labelledby="other-title" className="bg-paper py-16 sm:py-20">
                <div className="container-x max-w-[1240px]">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">{t.other.eyebrow}</p>
                      <h2 id="other-title" className="mt-2 text-xl font-semibold tracking-tight text-ink">{t.other.title}</h2>
                    </div>
                    <p className="flex items-center gap-2 text-sm text-ink-dim"><Lock className="h-3.5 w-3.5" aria-hidden />{t.other.nda}</p>
                  </div>
                  <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
                    {t.other.items.map((o) => (
                      <li key={o.tag} className="bg-card p-5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-dim">{o.tag}</span>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{o.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
        </Panel>
      </Chapter>

      <Chapter scene="door">
        <Caption {...t.films.door} />
        <Panel>
        {/* 7 · Hakkımda */}
              <section id={ids.about} aria-labelledby="about-title" className="bg-paper py-20 sm:py-28">
                <div className="container-x grid max-w-[1240px] items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
                  <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-ink/10 bg-paper-2">
                    <Image src="/about/tunahan.jpg" width={480} height={600} alt={t.about.photoAlt} sizes="320px" className="h-auto w-full" />
                  </div>
                  <div>
                    <Title id="about-title" eyebrow={t.about.eyebrow}>{t.about.title}</Title>
                    <div className="mt-6 grid max-w-2xl gap-4 text-[1.05rem] leading-relaxed text-ink-soft">
                      {t.about.story.map((p) => <p key={p}>{p}</p>)}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {linkedin && (
                        <a href={linkedin} {...ext} className={btnOutline}>
                          <LinkedinIcon className="h-4 w-4" /> {t.about.links.linkedin}
                        </a>
                      )}
                      <a href={instagram} {...ext} className={btnOutline}>
                        <InstagramIcon className="h-4 w-4" /> {t.about.links.instagram}
                      </a>
                      <a href={wa} {...ext} className={btnInk}>
                        <MessageCircle className="h-4 w-4" aria-hidden /> {t.contact.whatsapp}
                      </a>
                    </div>
                  </div>
                </div>
              </section>
        </Panel>
        <div className="h-[18svh]" />
        <Panel>
        {/* 8 · Ödeme */}
              <section id={ids.payment} aria-labelledby="payment-title" className="bg-card py-20 sm:py-24">
                <div className="container-x grid max-w-[1240px] gap-10 lg:grid-cols-[1fr_1.2fr]">
                  <div>
                    <Title id="payment-title" eyebrow={t.payment.eyebrow}>{t.payment.title}</Title>
                    <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{t.payment.intro}</p>
                    <p className="mt-4 text-sm font-semibold text-ink">{t.payment.refund}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:self-end">
                    {t.payment.methods.map((m) => (
                      <div key={m.title} className="rounded-2xl bg-paper-2 p-6">
                        <p className="font-semibold text-ink">{m.title}</p>
                        <p className="mt-1 text-ink-soft">{m.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
        </Panel>
        <div className="h-[18svh]" />
        <Panel>
        {/* 10 · İletişim (form yok: WhatsApp, telefon, e-posta) */}
              <section id={ids.contact} aria-labelledby="contact-title" className="bg-[#070a14]/85 py-20 text-white backdrop-blur-md sm:py-28">
                <div className="container-x max-w-[1240px]">
                  <h2 id="contact-title" className="max-w-3xl text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-[-0.03em] text-balance-safe">
                    {t.contact.title}
                  </h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-white/65">{t.contact.lead}</p>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href={wa} {...ext} className={btnLight}>
                      <MessageCircle className="h-4 w-4" aria-hidden /> {t.contact.whatsapp}
                    </a>
                    <a href={contactLinks.tel} className={btnGhostDark}>
                      <Phone className="h-4 w-4" aria-hidden /> {profile.contact.phoneDisplayIntl}
                    </a>
                    <a href={email} className={btnGhostDark}>
                      <Mail className="h-4 w-4" aria-hidden /> {t.contact.email}
                    </a>
                    <a href={instagram} {...ext} className={btnGhostDark}>
                      <InstagramIcon className="h-4 w-4" /> {t.contact.instagram}
                    </a>
                  </div>
                </div>
              </section>
        </Panel>
        <div className="h-[10svh]" />
      </Chapter>
    </StoryFilm>
  );
}
