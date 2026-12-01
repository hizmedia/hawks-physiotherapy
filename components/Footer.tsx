import Image from "next/image";
import Reveal from "@/components/Reveal";
import Spotlight from "@/components/Spotlight";
import { MOBILE, PHONE } from "@/lib/services";

const QUICK_LINKS = [
  { label: "Physiotherapy", href: "/services/physiotherapy" },
  { label: "Sports Massage", href: "/services/sports-massage" },
  { label: "Acupuncture", href: "/services/acupuncture" },
  { label: "Biomechanics", href: "/services/biomechanical-assessment" },
  { label: "Online Physio", href: "/services/online-physiotherapy" },
  { label: "Patient Login", href: "/account/login" },
];

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9v6l5-3-5-3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <section id="footer" className="border-t border-on-dark/10 bg-primary">
      <Spotlight className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
        <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-energy eyebrow-line">
          08 &middot; Footer
        </span>

        <h2 className="mt-4 font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-on-dark">
          Everything, in one place.
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-on-dark/75">
          Quick links, both clinics, both phone numbers and a map, all in the
          same navy footer that closes out every page.
        </p>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-on-dark/10 pt-10 lg:grid-cols-[1.1fr_0.8fr_1fr_1.2fr]">
          {/* BRAND + SOCIAL */}
          <Reveal>
            <Image
              src="/hawkes/logo.png"
              alt="Hawkes Physiotherapy"
              width={1294}
              height={476}
              className="h-auto w-40 brightness-0 invert"
            />
            <p className="mt-4 font-sans text-sm leading-relaxed text-on-dark/70">
              Physio, sports massage, acupuncture and biomechanics in Talke and
              Stoke-on-Trent. Evenings six days a week.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.instagram.com/hawkesphysiotherapy/"
                aria-label="Hawkes Physiotherapy on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-on-dark/25 text-on-dark transition-colors duration-200 hover:border-energy hover:text-energy"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/user/hawkesphysiotherapy/"
                aria-label="Hawkes Physiotherapy on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-on-dark/25 text-on-dark transition-colors duration-200 hover:border-energy hover:text-energy"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* QUICK LINKS */}
          <Reveal delay={80}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-energy">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="link-draw font-sans text-sm text-on-dark/75 transition-colors duration-200 hover:text-energy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CONTACT */}
          <Reveal delay={160}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-energy">
              Visit Us
            </p>
            <address className="mt-4 font-sans text-sm not-italic leading-relaxed text-on-dark/75">
              <b className="text-on-dark">Talke clinic</b>
              <br />
              113 Chester Road, Talke
              <br />
              Stoke-on-Trent ST7 1SB
              <br />
              <br />
              <b className="text-on-dark">Stoke clinic</b>
              <br />
              Inside Samien Fitness, 38 Yeaman Street
              <br />
              Stoke-on-Trent ST4 4AP
            </address>
            <a
              href={`tel:${PHONE.tel}`}
              className="mt-3 block font-sans text-sm font-bold text-on-dark transition-colors duration-200 hover:text-energy"
            >
              {PHONE.display}
            </a>
            <a
              href={`tel:${MOBILE.tel}`}
              className="mt-1 block font-sans text-sm text-on-dark/75 transition-colors duration-200 hover:text-energy"
            >
              Mobile {MOBILE.display}
            </a>
          </Reveal>

          {/* MAP */}
          <Reveal delay={240}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-energy">
              Find Us
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-on-dark/10">
              <iframe
                src="https://www.google.com/maps?q=113%20Chester%20Road%2C%20Talke%2C%20Stoke-on-Trent%20ST7%201SB&output=embed"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Hawkes Physiotherapy, Talke clinic"
              />
            </div>
          </Reveal>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-on-dark/10 pt-6 font-sans text-xs text-on-dark/60 sm:flex-row">
          <p>&copy; 2026 Hawkes Physiotherapy. All rights reserved.</p>
          <p>Built by Hizmedia</p>
        </div>
      </Spotlight>
    </section>
  );
}
