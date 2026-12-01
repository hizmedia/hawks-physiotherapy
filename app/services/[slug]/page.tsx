import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import BookingPanel from "@/components/BookingPanel";
import { LOCATIONS, PHONE, SERVICES, getService } from "@/lib/services";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.title} in Talke & Stoke-on-Trent | Hawkes Physiotherapy`,
    description: service.intro.slice(0, 155),
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <main className="flex-1 bg-background">
      <Navbar />

      {/* EXAMPLE BANNER */}
      <div className="border-b border-border bg-secondary">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-4 gap-y-1 px-6 py-2.5 font-sans text-[11px] uppercase tracking-[0.14em] text-muted sm:px-10">
          <Link href="/#components" className="link-draw font-bold text-foreground">
            Brand Guide
          </Link>
          <span aria-hidden>/</span>
          <span>Example service page with booking</span>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-primary">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(37,43,76,0.95)_0%,rgba(37,43,76,0.6)_60%,rgba(37,43,76,0.25)_100%)]" />
        <div className="track-stripes pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1400px] px-6 py-20 sm:px-10 sm:py-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-energy eyebrow-line">
              {service.category} · Talke &amp; Stoke-on-Trent
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-[clamp(48px,7vw,92px)] font-bold uppercase italic leading-[0.92] tracking-tight text-on-dark">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl font-sans text-[clamp(15px,1.5vw,18px)] leading-relaxed text-on-dark/85">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#book" variant="gold">
                Book online <span aria-hidden>&rarr;</span>
              </Button>
              <Button href={`tel:${PHONE.tel}`} variant="outlineLight">
                Call {PHONE.display}
              </Button>
              <span className="rounded-full bg-energy px-3 py-1 font-sans text-sm font-bold text-primary">{service.cardPrice}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BODY + BOOKING */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 sm:px-10 sm:py-20 min-[1000px]:grid-cols-[1fr_480px]">
          <div className="space-y-6">
            <Reveal className="rounded-3xl border border-border bg-secondary p-6 sm:p-8">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-accent">What to expect</p>
              <ul className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-foreground">
                {service.whatToExpect.map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-on-dark">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold/50 bg-gold/10 p-6">
              <div>
                <p className="font-display text-2xl font-bold uppercase text-foreground">Your exercises, on video</p>
                <p className="mt-1 font-sans text-sm text-muted">
                  Every plan links to the clinic&apos;s own technique videos, so you can check your form at home or in the gym.
                </p>
              </div>
              <Button href="/account/login" variant="primary">See a patient account &rarr;</Button>
            </Reveal>

            <Reveal delay={80} className="overflow-hidden rounded-3xl border border-border bg-background">
              <div className="border-b border-border bg-secondary px-6 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Prices
              </div>
              <div className="divide-y divide-border">
                {service.options.map((o) => (
                  <div key={o.id} className="flex items-center justify-between gap-4 px-6 py-4">
                    <div>
                      <p className="font-sans text-sm font-bold text-foreground">{o.name}</p>
                      {o.note && <p className="font-sans text-xs text-muted">{o.note}</p>}
                    </div>
                    <p className="whitespace-nowrap font-display text-2xl font-bold text-foreground">{o.price}</p>
                  </div>
                ))}
              </div>
              <p className="border-t border-border px-6 py-3 font-sans text-xs text-muted">{service.feeNote}</p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal className="rounded-3xl border border-border p-6">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-accent">Where</p>
                <ul className="mt-3 space-y-3">
                  {service.formats.includes("clinic") ? (
                    LOCATIONS.map((l) => (
                      <li key={l.id}>
                        <p className="font-sans text-sm font-bold text-foreground">{l.name}</p>
                        <p className="font-sans text-xs text-muted">{l.address}</p>
                      </li>
                    ))
                  ) : (
                    <li className="font-sans text-sm text-foreground">
                      {service.formats.includes("video") ? "By secure video, wherever you are" : "At your home, across Stoke-on-Trent (area to confirm)"}
                    </li>
                  )}
                </ul>
                <p className="mt-4 font-sans text-xs text-muted">Free parking at both clinics. Evening appointments six days a week.</p>
              </Reveal>
              <Reveal delay={80} className="rounded-3xl border border-border p-6">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-accent">Your clinician</p>
                <ul className="mt-3 space-y-3">
                  {service.practitioners.map((p) => (
                    <li key={p.name}>
                      <p className="font-sans text-sm font-bold text-foreground">{p.name}</p>
                      <p className="font-sans text-xs text-muted">{p.role}</p>
                      <p className="font-sans text-xs text-muted">{p.credentials}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          <div className="min-[1000px]:sticky min-[1000px]:top-24 min-[1000px]:self-start">
            <BookingPanel service={service} />
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent">Other services</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 min-[1000px]:grid-cols-5">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl border border-border bg-background p-5 transition-colors duration-200 hover:border-gold"
              >
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{s.category}</p>
                <p className="mt-1 font-display text-xl font-bold uppercase leading-snug text-foreground">{s.title}</p>
                <p className="mt-3 font-sans text-xs font-bold text-accent">
                  {s.cardPrice} <span aria-hidden>&rarr;</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SLIM FOOTER */}
      <footer className="bg-primary">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-8 font-sans text-xs text-on-dark/70 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <Image
            src="/hawkes/logo.png"
            alt="Hawkes Physiotherapy"
            width={1294}
            height={476}
            className="h-auto w-36 brightness-0 invert"
          />
          <p>113 Chester Road, Talke ST7 1SB · Samien Fitness, 38 Yeaman Street, Stoke ST4 4AP</p>
          <a href={`tel:${PHONE.tel}`} className="font-bold text-on-dark hover:text-energy">
            {PHONE.display}
          </a>
        </div>
      </footer>
    </main>
  );
}
