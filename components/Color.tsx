import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import ColorSwatch from "@/components/ColorSwatch";

const DOS = [
  "Use raspberry only for the one action you want taken: book, call, or similar. White text on it.",
  "Let white and blue-grey carry most of the page, with navy text and one bold navy section.",
  "Use orange as a flash of energy on navy: a dot, a tag, a price, a progress bar.",
];

const DONTS = [
  "Don't set small text in raspberry #C04365 on blue-grey; it drops to 4.2:1. Use deep raspberry #A8355A.",
  "Don't put white text on orange or pitch green: 1.87:1 and 3.43:1. Navy text on orange reads at 7.36:1.",
  "Don't use the light grey body text from the current site (#7A7A7A is 4.29:1 on white). Use slate #535A75.",
];

const SWATCHES = [
  {
    role: "Primary",
    name: "Hawkes Navy",
    hex: "#252B4C",
    desc: "Headlines, body copy, the dark section and the footer. The clinic's steady voice.",
  },
  {
    role: "CTA",
    name: "Raspberry",
    hex: "#C04365",
    desc: "The site's button colour, reserved for booking. Always with white text (4.96:1).",
  },
  {
    role: "Accent",
    name: "Deep Raspberry",
    hex: "#A8355A",
    desc: "Raspberry for small text: eyebrows, links and labels. Readable on every light surface.",
  },
  {
    role: "Energy",
    name: "Matchday Orange",
    hex: "#FFAC4C",
    desc: "From the site's menu underline. Highlights on navy only, never text on white.",
  },
  {
    role: "Background",
    name: "Track Blue-Grey",
    hex: "#F7F8FC",
    desc: "Page background, with #E6ECFA for quiet panels. Cool, clean and clinical.",
    border: true,
  },
];

export default function Color() {
  return (
    <section id="color" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        03 &middot; Colour
      </span>

      <h2 className="mt-4 font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-foreground">
        Navy to train in. Raspberry to book.
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        These are the clinic&apos;s own colours, taken from the Elementor kit on
        hawkesphysiotherapy.co.uk: navy, raspberry, orange and pitch green.
        Raspberry is the one thing you want a patient to press. Orange and green
        bring the sporty energy, but only on navy, where they stay readable.
      </p>
      </Reveal>

      {/* SWATCHES */}
      <div className="mt-10 grid gap-4 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-5">
        {SWATCHES.map(({ role, name, hex, desc, border }, i) => (
          <Reveal
            key={hex}
            delay={i * 70}
            className="overflow-hidden rounded-3xl border border-border bg-secondary"
          >
            <ColorSwatch role={role} name={name} hex={hex} desc={desc} border={border} />
          </Reveal>
        ))}
      </div>

      {/* CTA DEMO */}
      <Reveal className="mt-6 flex flex-wrap items-center gap-6 rounded-3xl border border-border bg-secondary px-6 py-6">
        <Button variant="gold" href="/services/physiotherapy#book">
          Book an Appointment
          <span aria-hidden>&rarr;</span>
        </Button>
        <p className="font-sans text-sm leading-relaxed text-muted">
          Raspberry is reserved for booking, exactly as on the current site, with
          white text. On hover it deepens to #A8355A rather than the site&apos;s
          lighter #D52D5B, so the label stays readable. Nothing else gets raspberry.
        </p>
      </Reveal>

      {/* USAGE HIERARCHY */}
      <Reveal className="mt-6 rounded-3xl border border-border bg-secondary px-6 py-6">
        <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent">
          How to split the palette
        </p>
        <div className="grid gap-5 font-sans text-sm leading-relaxed text-foreground min-[700px]:grid-cols-4">
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Navy, the coach
            </span>
            Headlines, body text, the one dark section and the footer. Lead
            with it wherever text and structure matter.
          </div>
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Orange and green, the energy
            </span>
            Small bursts on navy: a live dot, a price tag, a progress bar, a
            &quot;new video&quot; badge. Never body text on light backgrounds.
          </div>
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Raspberry, the ask
            </span>
            The main call to action only: book, call, or similar. Raspberry
            means go. Never use it for anything else on the page.
          </div>
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Blue-grey, the pitch
            </span>
            Not filler. It is the open space that lets navy and raspberry
            land, like a clean treatment room. Protect it.
          </div>
        </div>
      </Reveal>

      {/* DO / DON'T */}
      <div className="mt-6 grid gap-4 min-[700px]:grid-cols-2">
        <Reveal className="rounded-3xl border border-border p-8">
          <p className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-accent">
            Do
          </p>
          <ul className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-foreground">
            {DOS.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="rounded-3xl border border-border p-8">
          <p className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            Don&apos;t
          </p>
          <ul className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-foreground">
            {DONTS.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
