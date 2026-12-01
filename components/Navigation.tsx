"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import Image from "next/image";

const LINKS = ["Blog", "Prices", "Team", "Contact"];

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

function VideoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="6.5" width="12.5" height="11" rx="2" />
      <path d="M15.5 10.5 21 7.5v9l-5.5-3" />
    </svg>
  );
}

function BriefcaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 12.5h18" />
    </svg>
  );
}

function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

function HeartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 20s-7-4.35-9.5-8.5C1 8.5 2.5 5 6 5c2 0 3.5 1.2 4 2.5C10.5 6.2 12 5 14 5c3.5 0 5 3.5 3.5 6.5C15 15.65 12 20 12 20Z" />
    </svg>
  );
}

function LeafIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 20c0-9 6-15 16-15-1 10-7 16-16 16Z" />
      <path d="M4 20c3-3 6-6 9-11" />
    </svg>
  );
}

function HandIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 12V4.5a1.5 1.5 0 0 1 3 0V12M14 12.5V6a1.5 1.5 0 0 1 3 0v8" />
      <path d="M17 11a1.5 1.5 0 0 1 3 0v3c0 3.5-2.5 6.5-6.5 6.5h-1C9 20.5 7 18.5 6 16.5L4.4 13a1.4 1.4 0 0 1 2.4-1.4L8 13" />
    </svg>
  );
}

function DropletIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3s6 7 6 11.5a6 6 0 1 1-12 0C6 10 12 3 12 3Z" />
    </svg>
  );
}

function EyeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function GridIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

type MenuItem = { name: string; href: string; Icon: React.ComponentType<React.SVGProps<SVGSVGElement>> };

const TREATMENTS: MenuItem[] = [
  { name: "Physiotherapy", href: "/services/physiotherapy", Icon: HandIcon },
  { name: "Sports Massage", href: "/services/sports-massage", Icon: HeartIcon },
  { name: "Acupuncture", href: "/services/acupuncture", Icon: DropletIcon },
  { name: "Biomechanics", href: "/services/biomechanical-assessment", Icon: EyeIcon },
  { name: "Online Physio", href: "/services/online-physiotherapy", Icon: VideoIcon },
  { name: "Home Visits", href: "/services/home-visit-physiotherapy", Icon: HomeIcon },
];

const EXERCISES: MenuItem[] = [
  { name: "Knee", href: "#", Icon: LeafIcon },
  { name: "Lower Back", href: "#", Icon: BriefcaseIcon },
  { name: "Shoulder", href: "#", Icon: HandIcon },
  { name: "Neck", href: "#", Icon: EyeIcon },
  { name: "Hip", href: "#", Icon: HeartIcon },
  { name: "Ankle & Foot", href: "#", Icon: CalendarIcon },
];

type DropdownKey = "treatments" | "exercises";

const MENUS: Record<DropdownKey, { label: string; items: MenuItem[] }> = {
  treatments: { label: "Treatments", items: TREATMENTS },
  exercises: { label: "Exercise Videos", items: EXERCISES },
};

function MiniCard({
  name,
  Icon,
  href = "#",
  featured = false,
}: {
  name: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href?: string;
  featured?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group relative w-36 shrink-0 overflow-hidden rounded-2xl border p-4 text-center transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg ${
        featured ? "border-gold/40 bg-gold/10" : "track-stripes border-on-dark/10 bg-primary"
      }`}
    >
      {!featured && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-3 -right-1 select-none font-display text-[46px] font-bold italic leading-none text-on-dark/[0.08]"
        >
          H
        </span>
      )}
      <span
        className={`relative z-10 mx-auto flex h-9 w-9 items-center justify-center rounded-full border ${
          featured ? "border-gold/50 bg-gold/20 text-accent" : "border-energy/40 bg-energy/10 text-energy"
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span
        className={`relative z-10 mt-2 block font-sans text-xs font-bold ${featured ? "text-foreground" : "text-on-dark"}`}
      >
        {name}
      </span>
    </a>
  );
}

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"root" | DropdownKey>("root");
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [renderedKey, setRenderedKey] = useState<DropdownKey>("treatments");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobilePanel("root");
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const openNow = (key: DropdownKey) => {
    cancelClose();
    setOpenDropdown(key);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  useEffect(() => {
    if (openDropdown) setRenderedKey(openDropdown);
  }, [openDropdown]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const menu = MENUS[renderedKey];

  return (
    <section id="navigation" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
        <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
          07 &middot; Navigation
        </span>

        <h2 className="mt-4 font-display text-[clamp(40px,6vw,72px)] font-bold uppercase italic leading-[0.95] tracking-tight text-foreground">
          One bar, two sizes.
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
          Same logo, same links, same raspberry booking button, whether it is
          a full row on desktop or a menu tucked behind an icon on mobile. The
          Treatments and Exercise Videos menus pull the full width of the bar
          straight down like a drawer. Every treatment opens its own page with
          booking built in, and the exercise library is grouped by body part.
        </p>
        </Reveal>

        {/* DESKTOP MOCK: stacked above the mobile mock so its drawer menu isn't hidden behind it */}
        <Reveal delay={100} className="relative z-30 mt-10">
          <p className="mb-3 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
            Desktop
          </p>
          <div className="relative">
            <div className="relative z-30 flex items-center justify-between gap-6 rounded-full border border-border bg-primary px-8 py-3">
              <Image
                src="/hawkes/logo.png"
                alt="Hawkes Physiotherapy"
                width={1294}
                height={476}
                className="h-auto w-32 brightness-0 invert"
              />
              <nav className="hidden items-center gap-8 min-[800px]:flex">
                {(Object.keys(MENUS) as DropdownKey[]).map((key) => (
                  <div
                    key={key}
                    onMouseEnter={() => openNow(key)}
                    onMouseLeave={scheduleClose}
                    onFocus={() => openNow(key)}
                    onBlur={scheduleClose}
                  >
                    <a
                      href="#"
                      aria-haspopup="true"
                      aria-expanded={openDropdown === key}
                      className="flex items-center gap-1 font-sans text-sm font-bold uppercase tracking-[0.06em] text-on-dark/80 transition-colors duration-200 hover:text-energy"
                    >
                      <span className={openDropdown === key ? "text-energy" : ""}>
                        {MENUS[key].label}
                      </span>
                      <svg
                        viewBox="0 0 10 6"
                        className={`h-[7px] w-[10px] transition-transform duration-300 ease-out ${openDropdown === key ? "rotate-180 text-energy" : ""}`}
                      >
                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                ))}

                {LINKS.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="link-draw font-sans text-sm font-bold uppercase tracking-[0.06em] text-on-dark/80 transition-colors duration-200 hover:text-energy"
                  >
                    {link}
                  </a>
                ))}
              </nav>
              <Button variant="gold" size="sm" href="/services/physiotherapy#book">
                Book Appointment
              </Button>
            </div>

            {/* FULL-WIDTH DRAWER MEGA MENU */}
            <div className="pointer-events-none absolute inset-x-0 top-full z-20 overflow-hidden">
              <div
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className={`pt-3 transition-transform duration-300 ease-out ${
                  openDropdown ? "pointer-events-auto translate-y-0" : "-translate-y-full"
                }`}
              >
                <div className="overflow-hidden rounded-3xl border border-border bg-background p-6 shadow-xl">
                  <div className="flex flex-wrap gap-3">
                    <MiniCard name="All Services" Icon={GridIcon} featured />
                    {menu.items.map((item) => (
                      <MiniCard key={item.name} name={item.name} Icon={item.Icon} href={item.href} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* MOBILE MOCK */}
        <Reveal delay={200} className="relative z-10 mt-10">
          <p className="mb-3 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
            Mobile
          </p>
          <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[2.25rem] border-[6px] border-primary bg-background">
            {/* SCREEN: header + content together, so the drawer can cover the whole frame */}
            <div className="relative h-[480px] overflow-hidden">
              <div className="flex items-center justify-between bg-primary px-5 py-4">
                <Image
                  src="/hawkes/logo.png"
                  alt="Hawkes Physiotherapy"
                  width={1294}
                  height={476}
                  className="h-auto w-28 brightness-0 invert"
                />
                <button
                  type="button"
                  onClick={() => (mobileOpen ? closeMobileMenu() : setMobileOpen(true))}
                  aria-label="Toggle menu"
                  aria-expanded={mobileOpen}
                  className="flex cursor-pointer flex-col items-center justify-center gap-[5px] p-1"
                >
                  <span
                    className={`h-[2px] w-5 bg-on-dark transition-transform duration-200 ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`}
                  />
                  <span
                    className={`h-[2px] w-5 bg-on-dark transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}
                  />
                  <span
                    className={`h-[2px] w-5 bg-on-dark transition-transform duration-200 ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-center p-6 text-center font-sans text-xs text-muted">
                Tap the menu icon to preview the drawer
              </div>

              {/* BACKDROP */}
              <div
                aria-hidden
                onClick={closeMobileMenu}
                className={`absolute inset-0 bg-primary/50 backdrop-blur-[1px] transition-opacity duration-300 ${
                  mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />

              {/* DRAWER: slides in from the right, covers the full frame height */}
              <div
                className={`absolute inset-y-0 right-0 flex w-[82%] flex-col bg-background shadow-2xl transition-transform duration-300 ease-out ${
                  mobileOpen ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <div className="flex shrink-0 items-center justify-between bg-primary px-4 py-3">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-energy">
                    Menu
                  </span>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={closeMobileMenu}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-on-dark/10 text-on-dark transition-colors hover:bg-on-dark/20"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>

                <div className="relative min-h-0 flex-1 overflow-hidden">
                  {/* ROOT PANEL */}
                  <nav
                    className={`absolute inset-0 overflow-y-auto p-4 transition-transform duration-300 ease-out ${
                      mobilePanel === "root" ? "translate-x-0" : "-translate-x-full"
                    }`}
                  >
                    <Button variant="gold" size="sm" className="w-full justify-center" href="/services/physiotherapy#book">
                      Book Appointment
                    </Button>
                    <ul className="mt-4 divide-y divide-border">
                      {(Object.keys(MENUS) as DropdownKey[]).map((key) => (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => setMobilePanel(key)}
                            className="flex w-full cursor-pointer items-center justify-between py-3 text-left"
                          >
                            <span className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-foreground">
                              {MENUS[key].label}
                            </span>
                            <svg viewBox="0 0 10 6" className="h-[7px] w-[10px] -rotate-90 text-muted">
                              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </li>
                      ))}
                      {LINKS.map((link) => (
                        <li key={link}>
                          <a
                            href="#"
                            className="block py-3 font-sans text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors duration-200 hover:text-accent"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* DETAIL PANELS */}
                  {(Object.keys(MENUS) as DropdownKey[]).map((key) => (
                    <div
                      key={key}
                      className={`absolute inset-0 flex flex-col bg-background transition-transform duration-300 ease-out ${
                        mobilePanel === key ? "translate-x-0" : "translate-x-full"
                      }`}
                    >
                      <div className="flex shrink-0 items-center gap-2 border-b border-border bg-secondary px-4 py-3">
                        <button
                          type="button"
                          aria-label="Back to menu"
                          onClick={() => setMobilePanel("root")}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground"
                        >
                          <svg viewBox="0 0 10 6" className="h-[7px] w-[10px] rotate-90">
                            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                          {MENUS[key].label}
                        </p>
                      </div>
                      <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
                        {MENUS[key].items.map(({ name, href, Icon }) => (
                          <li key={name}>
                            <a
                              href={href}
                              className="flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-secondary"
                            >
                              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-accent">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="font-sans text-sm font-bold text-foreground">
                                {name}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
