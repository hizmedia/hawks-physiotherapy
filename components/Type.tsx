import Reveal from "@/components/Reveal";

const SCALE: [string, string, string, string][] = [
  [
    "Display",
    "72 / 0.9",
    "Back in the game",
    "font-display text-[clamp(40px,7vw,80px)] font-bold uppercase italic leading-[0.9] tracking-tight",
  ],
  [
    "H1",
    "48 / 0.95",
    "Physio in Talke & Stoke",
    "font-display text-[clamp(30px,4.5vw,48px)] font-bold uppercase leading-[0.95] tracking-tight",
  ],
  [
    "H2",
    "30 / 1.05",
    "Evening appointments, six days a week",
    "font-display text-[clamp(22px,3vw,30px)] font-bold uppercase leading-tight",
  ],
  [
    "Body",
    "16 / 1.6",
    "Book a 45-minute initial assessment at Talke or Stoke. No waiting list, no GP referral, and your exercises on video afterwards.",
    "font-sans text-base leading-relaxed",
  ],
  [
    "Caption",
    "11 / 1.4",
    "Evenings & Saturdays available",
    "font-sans text-[11px] font-bold uppercase tracking-[0.2em]",
  ],
];

export default function Type() {
  return (
    <section id="type" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        04 &middot; Type
      </span>

      <h2 className="mt-4 font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-foreground">
        Two faces, one team.
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        The site is set in Nimbus Sans, a Helvetica-style grotesque from Adobe
        Fonts; Inter is its closest free match and does the everyday work.
        Barlow Condensed brings in the bold, condensed capitals already used on
        the clinic&apos;s YouTube thumbnails, so the site and the channel finally
        look like one brand. The serif HAWKES wordmark lives only in the logo file.
      </p>
      </Reveal>

      {/* SPECIMENS */}
      <div className="mt-10 grid gap-4 min-[800px]:grid-cols-2">
        <Reveal className="rounded-3xl border border-border bg-background p-6">
          <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
            <span>Barlow Condensed &middot; Display</span>
            <span>700 italic</span>
          </div>
          <div className="mt-6 font-display text-[clamp(44px,8vw,76px)] font-bold uppercase italic leading-[0.88] tracking-tight text-foreground">
            Stronger.
            <br />
            Faster back.
          </div>
          <div className="mt-6 border-t border-dashed border-border pt-4">
            <div className="font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
              Headlines &middot; always capitals &middot; 28 to 128px
            </div>
            <div className="mt-3 font-display text-base font-bold uppercase tracking-[0.02em] text-foreground">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="rounded-3xl border border-border bg-background p-6">
          <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
            <span>Inter &middot; Body &amp; UI</span>
            <span>400 / 700</span>
          </div>
          <div className="mt-6 font-sans text-[clamp(24px,5vw,40px)] font-bold leading-tight text-foreground">
            Clear at every size.
          </div>
          <div className="mt-6 border-t border-dashed border-border pt-4">
            <div className="font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
              Body &middot; buttons &middot; forms &middot; 13 to 18px &middot; never below 400 for body text
            </div>
            <div className="mt-3 font-sans text-sm tracking-[0.02em] text-foreground">
              The quick brown fox jumps over the lazy dog 0123456789
            </div>
          </div>
        </Reveal>
      </div>

      {/* SCALE TABLE */}
      <Reveal className="mt-6 overflow-hidden rounded-3xl border border-border bg-background">
        {SCALE.map(([label, size, sample, cls]) => (
          <div
            key={label}
            className="grid border-b border-border last:border-b-0 min-[800px]:grid-cols-[220px_1fr]"
          >
            <div className="flex items-center gap-6 border-b border-border bg-secondary px-6 py-5 min-[800px]:border-b-0 min-[800px]:border-r">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
                {label}
              </span>
              <span className="font-sans text-[11px] tracking-[0.06em] text-foreground">
                {size}
              </span>
            </div>
            <div className={`px-6 py-5 text-foreground sm:px-8 ${cls}`}>
              {sample}
            </div>
          </div>
        ))}
      </Reveal>

      {/* SIGNATURE ACCENT */}
      <Reveal delay={100} className="mt-6 rounded-3xl border border-border bg-background p-6">
        <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>Permanent Marker &middot; Coach&apos;s note</span>
          <span>400</span>
        </div>
        <div className="mt-6 font-script text-[clamp(30px,5vw,46px)] text-foreground">
          Matt Hawkes
        </div>
        <div className="mt-6 border-t border-dashed border-border pt-4">
          <p className="font-sans text-sm leading-relaxed text-muted">
            A marker-pen touch, like the chalkboard on the clinic&apos;s video
            thumbnails. Use it once per page at most: a sign-off under a welcome
            note, or a scribble on an exercise card. Never for headlines, prices,
            exercise instructions or anything a patient needs to read quickly.
          </p>
        </div>
      </Reveal>
      </div>
    </section>
  );
}
