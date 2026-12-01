import Image from "next/image";
import Reveal from "@/components/Reveal";

const DOS = [
  "Use the full-colour logo on white and light surfaces: navy HAWKES, red PHYSIOTHERAPY.",
  "On navy or over a darkened photo, use it in solid white, or sit the colour version on a white chip.",
  "Keep clear space around it at least equal to the height of the H in HAWKES on every side.",
];

const DONTS = [
  "Don't put the colour logo straight on navy or raspberry: the navy wordmark disappears.",
  "Don't stretch it, crop the swoosh or the spine dots, or retype the wordmark in another font.",
  "Don't shrink it below about 110px wide on screen; the spine dots and swoosh fill in.",
];

export default function Logo() {
  return (
    <section id="logo" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        02 &middot; Logo
      </span>

      <h2 className="mt-4 font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-foreground">
        The logo
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        The Hawkes Physiotherapy logo is fixed and not up for a redesign: a navy
        serif HAWKES under a sweeping arc, with a red spine running through
        PHYSIOTHERAPY. It already sits on the team&apos;s kit and every YouTube
        thumbnail, so this page shows how to use it consistently everywhere else.
      </p>
      </Reveal>

      {/* PRIMARY SHOWCASE */}
      <Reveal
        delay={100}
        className="mt-10 flex items-center justify-center rounded-3xl border px-10 py-20"
        style={{ backgroundColor: "#ffffff", borderColor: "#dce2f0" }}
      >
        <Image
          src="/hawkes/logo.png"
          alt="Hawkes Physiotherapy logo"
          width={1294}
          height={476}
          className="h-auto w-72 sm:w-[26rem]"
        />
      </Reveal>

      {/* OFFICIAL MARK, AS SUPPLIED */}
      <Reveal delay={150} className="mt-6 flex flex-col items-center gap-6 rounded-3xl border border-border bg-background p-8 sm:flex-row">
        <Image
          src="/hawkes/logo.png"
          alt="Hawkes Physiotherapy logo, as published on hawkesphysiotherapy.co.uk"
          width={1294}
          height={476}
          className="h-32 w-32 flex-shrink-0 rounded-2xl border border-border bg-white object-contain p-3 shadow-sm sm:h-40 sm:w-40"
        />
        <div>
          <p className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-accent">
            The official logo, as published
          </p>
          <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-muted">
            Taken from hawkesphysiotherapy.co.uk as a 1294 by 476 pixel PNG with a transparent background, in navy (#000080) and red (#B80000). There&apos;s no white or vector file on the site, so the white version on this page is the same file turned white with a filter. Ask the clinic for the original SVG or EPS before anything goes to print or onto kit.
          </p>
        </div>
      </Reveal>

      {/* BACKGROUNDS */}
      <div className="mt-6 grid gap-4 min-[700px]:grid-cols-2">
        <Reveal
          className="rounded-3xl border p-8"
          style={{ backgroundColor: "#ffffff", borderColor: "#dce2f0" }}
        >
          <div className="flex items-center justify-center py-8">
            <Image
              src="/hawkes/logo.png"
              alt="Hawkes Physiotherapy logo on a light background"
              width={1294}
              height={476}
              className="h-auto w-56"
            />
          </div>
          <p className="mt-4 text-center font-sans text-sm font-bold text-primary">
            Works well: white and light blue-grey
          </p>
        </Reveal>
        <Reveal delay={100} className="rounded-3xl border border-border bg-primary p-8">
          <div className="flex items-center justify-center py-8">
            <Image
              src="/hawkes/logo.png"
              alt="Hawkes Physiotherapy logo, white version, on navy"
              width={1294}
              height={476}
              className="h-auto w-56 brightness-0 invert"
            />
          </div>
          <p className="mt-4 text-center font-sans text-sm font-bold text-on-dark">
            Also works: navy, solid white version
          </p>
        </Reveal>
      </div>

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
