import Reveal from "@/components/Reveal";

const RHYTHM = ["Hero", "Services", "Prices", "Exercise videos", "Team", "Reviews"];

const PILLARS = [
  {
    num: "01",
    title: "Hands-on, not hands-off",
    desc: "Every session includes real treatment: massage, mobilisation, acupuncture where it helps. Exercises back it up, they don't replace it.",
    tag: "Done with you, not to you",
  },
  {
    num: "02",
    title: "Evidence, not hype",
    desc: "Matt reads the research so patients don't have to, and the blog and videos show it. Say what the evidence says, never promise a cure.",
    tag: "Evidence-based physio",
  },
  {
    num: "03",
    title: "Sporty, not just for sports people",
    desc: "The energy of a sports clinic, open to everyone: desk workers, parents, pensioners and weekend riders. Plain words, fair prices, evenings that fit.",
    tag: "From £25 · six days a week",
  },
];

export default function Positioning() {
  return (
    <section id="positioning" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        05 &middot; Positioning
      </span>

      <h2 className="mt-4 max-w-3xl font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-foreground">
        Hands-on. Evidence-based. Back in the game.
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        Hawkes Physiotherapy is the local clinic that trains like a sports
        team: two clinics, evenings six days a week, and a coach&apos;s library of
        exercise videos. Every touchpoint should feel energetic, direct and expert,
        never clinical and cold, never salesy.
      </p>
      </Reveal>

      {/* PROMISE PILLS */}
      <div className="mt-5 flex flex-wrap gap-3">
        {["Hands-on", "Evidence-based", "Affordable"].map((label, i) => (
          <Reveal
            key={label}
            delay={i * 60}
            className="flex items-center gap-3 rounded-full border border-border bg-secondary px-4 py-2"
          >
            <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary font-sans text-[10px] font-bold text-on-dark">
              {i + 1}
            </span>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-foreground">
              {label}
            </span>
          </Reveal>
        ))}
      </div>

      {/* PILLAR CARDS */}
      <div className="mt-10 grid gap-4 min-[900px]:grid-cols-3">
        {PILLARS.map(({ num, title, desc, tag }, i) => (
          <Reveal
            key={num}
            delay={i * 90}
            className="flex min-h-[220px] flex-col gap-3 rounded-3xl border border-border bg-secondary p-6"
          >
            <div className="font-display text-4xl font-bold italic text-accent">
              {num}
            </div>
            <h3 className="font-display text-2xl font-bold uppercase leading-tight text-foreground">
              {title}
            </h3>
            <p className="font-sans text-sm leading-relaxed text-foreground">
              {desc}
            </p>
            <div className="mt-auto font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-accent">
              {tag}
            </div>
          </Reveal>
        ))}
      </div>

      {/* SECTION RHYTHM */}
      <Reveal className="mt-6 rounded-3xl border border-border bg-secondary px-6 py-6">
        <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent">
          One navy moment per page
        </p>
        <p className="max-w-2xl font-sans text-sm leading-relaxed text-foreground">
          Pages stay light, white handing off to blue-grey, section after
          section. Pick exactly one section, usually the exercise videos, to flip
          to navy with track stripes and an orange highlight. Never stack two
          dark sections back to back. The footer is always navy regardless,
          that is a constant, not one of the choices.
        </p>
        <div className="mt-5 flex gap-2">
          {RHYTHM.map((label, i) => (
            <div key={label} className="flex-1">
              <div
                className={`rhythm-bar h-10 origin-left rounded-xl ${
                  i === 3
                    ? "bg-primary"
                    : "border border-border bg-background"
                }`}
                style={{ transitionDelay: `${300 + i * 60}ms` }}
              />
              <p className="mt-2 text-center font-sans text-[10px] uppercase tracking-[0.08em] text-muted">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
      </div>
    </section>
  );
}
