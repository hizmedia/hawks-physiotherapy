import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const HEADLINE_WORDS = "Hawkes Physiotherapy".split(" ");

export default function Hero() {
  let letterIndex = 0;
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="drift-orb -left-16 top-10 h-64 w-64 bg-gold/10"
        aria-hidden
      />
      <div
        className="drift-orb -right-10 top-1/2 h-80 w-80 bg-energy/15"
        style={{ animationDelay: "-6s" }}
        aria-hidden
      />
      <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-10 sm:py-20">
      {/* META ROW */}
      <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-border py-3 font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>
          <b className="mr-1.5 font-bold text-foreground">Clinic</b>
          Physiotherapy &amp; Sports Massage
        </span>
        <span>
          <b className="mr-1.5 font-bold text-foreground">Location</b>
          Talke &amp; Stoke-on-Trent
        </span>
        <span>
          <b className="mr-1.5 font-bold text-foreground">Founder</b>
          Mathew Hawkes MCSP
        </span>
        <span className="ml-auto max-[640px]:hidden">
          <b className="mr-1.5 font-bold text-foreground">Status</b>
          Active
        </span>
      </div>

      {/* HERO GRID */}
      <div className="grid items-end gap-10 min-[900px]:grid-cols-[1.4fr_.6fr]">
        {/* LEFT */}
        <Reveal>
          <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
            Brand Guide
          </span>

          <h1 className="relative mt-4 font-display text-[clamp(52px,9.5vw,128px)] font-bold uppercase italic leading-[0.88] tracking-tight text-foreground">
            {HEADLINE_WORDS.map((word, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {word.split("").map((ch, ci) => {
                  const delay = letterIndex * 32;
                  letterIndex += 1;
                  return (
                    <span key={ci} className="letter" style={{ animationDelay: `${delay}ms` }}>
                      {ch}
                    </span>
                  );
                })}
                {wi < HEADLINE_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
            <span className="shimmer-sweep" aria-hidden />
          </h1>

          <p className="mt-6 max-w-[620px] font-sans text-[clamp(15px,1.6vw,18px)] leading-relaxed text-foreground">
            This guide sets out how Hawkes Physiotherapy looks, sounds and moves: from
            the treatment rooms in Talke and Stoke to every booking, exercise video and
            YouTube upload. Built by Hizmedia to keep the brand consistent as it grows.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#color" variant="primary">
              View the Palette
            </Button>
            <Button href="#logo" variant="outline">
              See the Logo
            </Button>
          </div>
        </Reveal>

        {/* RIGHT CARD */}
        <Reveal delay={150}>
        <TiltCard className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-primary px-7 py-8 shadow-[0_18px_40px_rgba(37,43,76,0.35)] max-[900px]:min-h-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_15%,rgba(192,67,101,0.35),transparent_60%)]" />
          <div className="track-stripes pointer-events-none absolute inset-0" />

          {/* TOP */}
          <div className="relative z-[1] flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.2em] text-on-dark/70">
            <span className="flex items-center">
              <span className="mr-2 inline-block h-[6px] w-[6px] rounded-full bg-energy" />
              Brand System
            </span>
            <span>v1.0</span>
          </div>

          {/* CENTER */}
          <div className="relative z-[1] flex flex-col items-center gap-4 py-10">
            <div className="rounded-2xl bg-white px-6 py-4">
              <Image
                src="/hawkes/logo.png"
                alt="Hawkes Physiotherapy current logo"
                width={1294}
                height={476}
                className="h-auto w-52"
              />
            </div>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-on-dark/70">
              Current Logo
            </span>
          </div>

          {/* BOTTOM */}
          <div className="relative z-[1] grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-on-dark/10">
            <div className="bg-primary/40 p-3">
              <div className="mb-1 font-sans text-[9px] uppercase tracking-[0.16em] text-on-dark/60">
                Primary
              </div>
              <div className="font-display text-base font-bold text-on-dark">
                #252B4C
              </div>
            </div>
            <div className="bg-primary/40 p-3">
              <div className="mb-1 font-sans text-[9px] uppercase tracking-[0.16em] text-on-dark/60">
                CTA
              </div>
              <div className="font-display text-base font-bold text-[#ff8fae]">
                #C04365
              </div>
            </div>
            <div className="bg-primary/40 p-3">
              <div className="mb-1 font-sans text-[9px] uppercase tracking-[0.16em] text-on-dark/60">
                Display
              </div>
              <div className="font-display text-base font-bold text-energy">
                Barlow
              </div>
            </div>
          </div>
        </TiltCard>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
