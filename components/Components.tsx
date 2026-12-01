import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { SERVICES } from "@/lib/services";

function Panel({
  title,
  contentClassName = "flex flex-wrap items-center gap-4 p-6",
  children,
}: {
  title: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-background">
      <div className="border-b border-border bg-secondary px-6 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
        {title}
      </div>
      <div className={contentClassName}>{children}</div>
    </div>
  );
}

function SpineIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5c-1.5 2-1.5 4 0 6s1.5 4 0 6-1.5 4 0 6.5" />
      <path d="M8.5 5.5h7M8 11.5h8M8.5 17.5h7" />
    </svg>
  );
}

function HandsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 14c2-1 4-1 6 0l4 2a2 2 0 0 1-1 3.5H9" />
      <path d="M3 12.5V20h3" />
      <path d="M14 15l4.5-2.5a1.6 1.6 0 0 1 2 2.4L15 19.5" />
      <path d="M9 4.5c1.5-1.5 4.5-1.5 6 0" />
    </svg>
  );
}

function NeedleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 20 15.5 8.5" />
      <path d="m14 7 3 3" />
      <circle cx="18.5" cy="5.5" r="2.5" />
    </svg>
  );
}

function RunIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="15" cy="4.5" r="2" />
      <path d="m7 21 3.5-5.5 3 2.5 1-5" />
      <path d="M6 11.5 9 8.5l4 .5 2 3 3.5 1" />
    </svg>
  );
}

function PlayIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9v6l5-3-5-3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <circle cx="12" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.3 6.6L12 16.9 6.1 20.4l1.3-6.6-4.9-4.5 6.6-.7L12 2.5Z" />
    </svg>
  );
}

const ICON_SET = [SpineIcon, HandsIcon, NeedleIcon, RunIcon, PlayIcon, CalendarIcon];

const CARD_ICONS: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  physiotherapy: SpineIcon,
  "sports-massage": HandsIcon,
  "biomechanical-assessment": RunIcon,
};

const SERVICE_CARDS = SERVICES.filter((s) => s.slug in CARD_ICONS).map((s) => ({
  slug: s.slug,
  category: s.category,
  title: s.title,
  price: s.cardPrice,
  image: s.image,
  alt: s.imageAlt,
  Icon: CARD_ICONS[s.slug],
}));

export default function Components() {
  return (
    <section id="components" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
        <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
          06 &middot; Components
        </span>

        <h2 className="mt-4 font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-foreground">
          The kit bag.
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
          A small set of reusable pieces so buttons, tags and cards look the
          same wherever they show up, from the homepage to an exercise video.
        </p>
        </Reveal>

        {/* BUTTONS */}
        <Reveal className="mt-10">
          <Panel title="Buttons">
            <Button variant="gold" href="/services/physiotherapy#book">Book an Appointment</Button>
            <Button variant="primary" href="/services/physiotherapy">View Prices</Button>
            <Button variant="outline" href="#footer">Find a Clinic</Button>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Pill shaped and in bold capitals, as on the current site. Raspberry
            with white text is for every booking button, wherever it shows up.
            Navy is for everything else that needs a solid button; the outline
            style is for a lower-priority second option next to it.
          </p>
        </Reveal>

        {/* TAGS */}
        <Reveal className="mt-6">
          <Panel title="Tags">
            {["Back Pain", "Running", "Knee", "Shoulder"].map((tag) => (
              <button
                key={tag}
                type="button"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground transition-colors duration-200 ease-out hover:border-primary hover:bg-primary hover:text-on-dark"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent transition-colors duration-200 group-hover:bg-energy" />
                {tag}
              </button>
            ))}
            <button
              type="button"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-energy bg-primary px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-energy transition-colors duration-200 ease-out hover:bg-energy hover:text-primary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-energy transition-colors duration-200 group-hover:bg-primary" />
              New Video
            </button>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Used to label body parts, filter the exercise library, or flag the
            latest upload. Navy and blue-grey by default; the orange-on-navy tag
            is only for something new.
          </p>
        </Reveal>

        {/* CARD */}
        <Reveal className="mt-6">
          <Panel
            title="Service Card"
            contentClassName="grid gap-4 p-6 min-[700px]:grid-cols-3"
          >
            {SERVICE_CARDS.map(({ slug, category, title, price, image, alt, Icon }) => (
              <TiltCard
                key={title}
                className="group overflow-hidden rounded-3xl border border-on-dark/10 bg-primary"
              >
                {/* IMAGE */}
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 700px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-energy px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-primary">
                    {price}
                  </span>
                </div>

                {/* WATERMARK */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-8 -right-1 select-none font-display text-[140px] font-bold italic leading-none text-on-dark/[0.06]"
                >
                  H
                </span>

                <div className="relative z-10 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-energy/40 bg-energy/10 text-energy">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-on-dark/60">
                        {category}
                      </p>
                      <p className="font-display text-xl font-bold uppercase leading-tight text-on-dark">
                        {title}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end">
                    <Button variant="gold" size="sm" href={`/services/${slug}#book`}>
                      Book
                    </Button>
                  </div>
                </div>
              </TiltCard>
            ))}
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            A navy card with a faint H watermark, one of the clinic&apos;s own
            photos with the price in an orange tag, an icon for the service,
            and a raspberry button that opens that service&apos;s booking panel.
          </p>
        </Reveal>

        {/* SERVICE PAGES WITH BOOKING */}
        <Reveal className="mt-6">
          <Panel
            title="Service Pages With Booking"
            contentClassName="grid gap-3 p-6 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-3"
          >
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-secondary p-4 transition-colors duration-200 hover:border-gold"
              >
                <span>
                  <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                    {s.category}
                  </span>
                  <span className="mt-0.5 block font-display text-xl font-bold uppercase leading-snug text-foreground">
                    {s.title}
                  </span>
                  <span className="mt-1 block font-sans text-xs font-bold text-accent">{s.cardPrice}</span>
                </span>
                <span aria-hidden className="font-sans text-lg text-accent transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            ))}
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Every service gets its own page, with the price, what to expect, and
            a booking panel already set to that service: Talke or Stoke, online
            or at home, practitioner, day and time. Open one to try it.
          </p>
        </Reveal>

        {/* PORTALS + YOUTUBE */}
        <Reveal className="mt-6">
          <Panel
            title="Patient Account, Staff Portal & Video Blog"
            contentClassName="grid gap-3 p-6 min-[700px]:grid-cols-3"
          >
            {[
              { href: "/account/login", kicker: "Patient login", title: "Patient account", desc: "Appointments, online physio calls, your exercise programme with videos, secure messages, documents and payments." },
              { href: "/admin/login", kicker: "Staff login", title: "Staff portal and CMS", desc: "Today's diary at both clinics, video calls, inbox, patients, prices, pages and an access log." },
              { href: "/admin/login", kicker: "YouTube to blog", title: "Every upload becomes a post", desc: "New videos on the channel arrive in the CMS as a draft article with transcript, chapters and video schema, ready to publish." },
            ].map((c) => (
              <a key={c.title} href={c.href} className="track-stripes group flex flex-col rounded-3xl border border-on-dark/10 bg-primary p-5 transition-colors duration-200 hover:border-energy">
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-energy">{c.kicker}</span>
                <span className="mt-1 font-display text-2xl font-bold uppercase leading-tight text-on-dark">{c.title}</span>
                <span className="mt-2 font-sans text-sm leading-relaxed text-on-dark/75">{c.desc}</span>
                <span aria-hidden className="mt-4 font-sans text-sm text-energy transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </a>
            ))}
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Working demos with sample data and a fictional patient. Any details work on the sign-in pages, and nothing
            typed is sent or stored.
          </p>
        </Reveal>

        {/* TESTIMONIAL */}
        <Reveal className="mt-6">
          <Panel title="Testimonial" contentClassName="p-6 sm:p-8">
            <div className="mx-auto max-w-xl">
              <div className="flex gap-1 text-energy">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className="star-pop h-5 w-5"
                    style={{ animationDelay: `${300 + i * 90}ms` }}
                  />
                ))}
              </div>
              <p className="mt-4 font-display text-2xl font-bold uppercase italic leading-tight text-foreground sm:text-3xl">
                &quot;Placeholder: swap in a recent Google review, quoted with the
                patient&apos;s permission.&quot;
              </p>
              <p className="mt-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted">
                Patient first name &middot; Treatment &middot; Month and year
              </p>
            </div>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            One bold card, not a widget of seven-year-old reviews. Orange stars,
            the quote in condensed capitals so it reads like a headline, then the
            treatment and date underneath. Only real, recent reviews, used with
            permission.
          </p>
        </Reveal>

        {/* ICONS */}
        <Reveal className="mt-6">
          <Panel title="Icons" contentClassName="flex flex-wrap gap-4 p-6">
            {ICON_SET.map((Icon, i) => (
              <span
                key={i}
                className="icon-wiggle flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-accent"
              >
                <Icon className="h-5 w-5" />
              </span>
            ))}
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            One weight of line, round ends, no fill except a play triangle or
            a dot. Every icon sits in the same round chip: raspberry on light
            sections, orange on navy.
          </p>
        </Reveal>

        {/* BACKGROUNDS */}
        <Reveal className="mt-6">
          <Panel
            title="Backgrounds"
            contentClassName="grid gap-4 p-6 min-[600px]:grid-cols-2 min-[900px]:grid-cols-5"
          >
            <div
              className="flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ backgroundColor: "#f7f8fc", borderColor: "#dce2f0" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "#535a75" }}>
                Blue-Grey
              </p>
            </div>
            <div
              className="flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{
                borderColor: "#dce2f0",
                background:
                  "radial-gradient(120% 120% at 0% 0%, rgba(192,67,101,0.16), transparent 60%), linear-gradient(160deg, #ffffff, #e6ecfa)",
              }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "#535a75" }}>
                Warm-Up Gradient
              </p>
            </div>
            <div
              className="flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ borderColor: "#dce2f0", background: "linear-gradient(160deg, #e6ecfa, #ffac4c)" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "#252b4c" }}>
                Blue-Grey to Orange
              </p>
            </div>
            <div
              className="track-stripes flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ backgroundColor: "#252b4c", borderColor: "rgba(255,255,255,0.1)" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "rgba(255,255,255,0.8)" }}>
                Navy Track Stripes
              </p>
            </div>
            <div
              className="gold-glitter flex h-40 flex-col justify-end overflow-hidden rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ backgroundColor: "#252b4c", borderColor: "rgba(255,255,255,0.1)" }}
            >
              <p className="relative z-10 font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "rgba(255,255,255,0.8)" }}>
                Floodlight Glow
              </p>
            </div>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Five backgrounds to build with: blue-grey and a warm-up gradient for
            most sections, blue-grey to orange for a burst of energy, and plain
            navy with track stripes or a floodlight glow for the one dark moment.
            Used sparingly, never as the whole page.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
