"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, Barlow_Condensed, Barlow_Semi_Condensed, JetBrains_Mono, Permanent_Marker } from "next/font/google";
import Spotlight from "@/components/Spotlight";
import "./report.css";
import Platform from "./Platform";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-report-body" });
// Hawkes Physiotherapy's brand type, so the proposal matches the clinic: condensed italic
// capitals for headlines (as on the clinic's YouTube thumbnails), a semi-condensed label face,
// and a marker-pen flourish.
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700", "800"], style: ["normal", "italic"], variable: "--font-report-display" });
const bricolage = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-report-label" });
const marker = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--font-report-script" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-report-mono" });

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function CountUp({ value, suffix = "", className, duration = 1200 }: { value: number; suffix?: string; className: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [display, setDisplay] = useState(0);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    if (!inView) {
      setDisplay(0);
      setLanded(false);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      setLanded(true);
      return;
    }

    let raf: number;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLanded(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <div className={`${className}${landed ? " landed" : ""}`} ref={ref}>
      {display.toLocaleString()}{suffix}
    </div>
  );
}

function RingGauge({ score, max = 5, color, duration = 1000 }: { score: number; max?: number; color: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [deg, setDeg] = useState(0);
  const target = (score / max) * 360;

  useEffect(() => {
    if (!inView) {
      setDeg(0);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDeg(target);
      return;
    }

    let raf: number;
    const startDelay = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDeg(eased * target);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 250);

    return () => {
      clearTimeout(startDelay);
      cancelAnimationFrame(raf);
    };
  }, [inView, target, duration]);

  return (
    <div
      className="pscore-ring"
      ref={ref}
      style={{ background: `conic-gradient(${color} ${deg}deg, rgba(29,39,39,0.1) 0)` }}
    >
      <div className="pscore-ring-inner">{score}<small>/{max}</small></div>
    </div>
  );
}

function DonutChart({ segments, duration = 1100 }: { segments: { pct: number; color: string }[]; duration?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) {
      setProgress(0);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, duration]);

  const sweep = progress * 100;
  let acc = 0;
  let remaining = sweep;
  const stops = segments.map((seg) => {
    const len = Math.max(0, Math.min(seg.pct, remaining));
    const from = acc;
    const to = acc + len;
    acc = to;
    remaining -= len;
    return `${seg.color} ${from}% ${to}%`;
  });
  stops.push(`rgba(29, 39, 39, 0.06) ${acc}% 100%`);

  return <div className="donut" ref={ref} style={{ background: `conic-gradient(${stops.join(", ")})` }} />;
}

let mrRippleId = 0;

function MagneticLink({
  href,
  className = "",
  solid = true,
  onClick,
  children,
}: {
  href?: string;
  className?: string;
  solid?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; size: number }[]>([]);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty("--btn-gx", `${(px / rect.width) * 100}%`);
    el.style.setProperty("--btn-gy", `${(py / rect.height) * 100}%`);
    const mx = Math.max(-8, Math.min(8, (px / rect.width - 0.5) * 16));
    const my = Math.max(-9, Math.min(4, (py / rect.height - 0.5) * 16 - 2));
    el.style.setProperty("--btn-mx", `${mx}px`);
    el.style.setProperty("--btn-my", `${my}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--btn-mx", "0px");
    el.style.setProperty("--btn-my", "0px");
  };

  const onClickRipple = (e: React.MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const id = mrRippleId++;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      setRipples((r) => [...r, { id, x, y, size }]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650);
    }
    onClick?.();
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag
      ref={ref as never}
      href={href}
      type={href ? undefined : "button"}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClickRipple}
      className={`btn-magnetic ${className}`}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children}
      {solid && <span className="btn-glow" aria-hidden />}
      {ripples.map((r) => (
        <span
          key={r.id}
          className={`ripple ${solid ? "ripple-light" : "ripple-dark"}`}
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          aria-hidden
        />
      ))}
    </Tag>
  );
}

type TabId = "overview" | "reputation" | "audit" | "roadmap" | "platform" | "next" | "summary";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "reputation", label: "Reputation & Rankings" },
  { id: "audit", label: "Site Audit" },
  { id: "roadmap", label: "Local SEO & Roadmap" },
  { id: "platform", label: "Your Platform" },
  { id: "next", label: "Next Steps" },
  { id: "summary", label: "Executive Summary" },
];

const TBR_STOKE = "https://threebestrated.co.uk/physiotherapists-in-stoke-on-trent";
const HAWKES_GOOGLE = "https://maps.google.com/?cid=11227444953368533642";

export default function Report() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

  const chartReveal = useInView<HTMLDivElement>();
  const splitReveal = useInView<HTMLDivElement>();
  const packReveal = useInView<HTMLDivElement>();
  const profilesReveal = useInView<HTMLDivElement>();
  const timelineReveal = useInView<HTMLDivElement>();
  const donutRowReveal = useInView<HTMLDivElement>();
  const issueListReveal = useInView<HTMLDivElement>();
  const tileGridReveal = useInView<HTMLDivElement>();
  const techSeoReveal = useInView<HTMLDivElement>();
  const napReveal = useInView<HTMLDivElement>();
  const compareReveal = useInView<HTMLTableElement>();
  const fixListReveal = useInView<HTMLUListElement>();
  const pkgGridReveal = useInView<HTMLDivElement>();
  const ctaReveal = useInView<HTMLDivElement>();
  const transformReveal = useInView<HTMLDivElement>();
  const faqReveal = useInView<HTMLDivElement>();
  const execHeroReveal = useInView<HTMLDivElement>();
  const execFindingsReveal = useInView<HTMLDivElement>();
  const execPathReveal = useInView<HTMLDivElement>();
  const execFeatureReveal = useInView<HTMLDivElement>();

  const selectTab = (id: TabId) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    const els = document.querySelectorAll(".sec-head, .hz-sec-head, .a11y-table, .scope-note");
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab]);

  return (
    <div className={`mr-report ${inter.variable} ${display.variable} ${bricolage.variable} ${jetbrainsMono.variable} ${marker.variable}`}>
      <div className="topbar">
        <div className="wrap">
          <div className="nav">
            <img className="brand-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
            <Link href="/" className="back-link">
              <span aria-hidden="true">←</span> Hawkes Physiotherapy Brand Guide
            </Link>
            <div className="tag">Market Research &amp; Audit · Hawkes Physiotherapy · Dec 2026</div>
          </div>
          <div className="prepared-for">
            <span className="meta-chip client-chip"><img src="/hawkes/mark.svg" alt="" className="client-mark" /><b>Prepared for</b> Mathew Hawkes, Clinical Director, Hawkes Physiotherapy</span>
            <span className="meta-chip"><b>Scope</b> SEO audit, reputation, website, CMS &amp; YouTube</span>
            <span className="meta-chip"><b>Date</b> December 2026</span>
          </div>
        </div>
        <nav className="tabs" aria-label="Report sections">
          <div className="wrap tabs-row">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`tab-btn${t.id === "summary" ? " tab-hiz" : ""}${activeTab === t.id ? " active" : ""}`}
                onClick={() => selectTab(t.id)}
                aria-current={activeTab === t.id ? "page" : undefined}
              >
                {t.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* ============ PAGE 1: OVERVIEW ============ */}
      <div className={`page${activeTab === "overview" ? " active" : ""}`} id="overview">
        <div className="hero">
          <div className="wrap">
            <div className="eyebrow">The opportunity - Talke, Stoke-on-Trent &amp; Newcastle-under-Lyme</div>
            <h1>Your market, mapped<br />before we spend <em>a pound.</em></h1>
            <p className="lede">Before writing a proposal, we crawled hawkesphysiotherapy.co.uk the way Google reads it, timed it, followed the booking journey end to end, pulled both of your YouTube channels, and looked at the Stoke-on-Trent clinics patients compare you with. Here's exactly where you stand, and where the fastest wins are.</p>
            <div className="hero-cta">
              <MagneticLink className="btn" onClick={() => selectTab("next")}>See the plan &amp; pricing</MagneticLink>
              <span className="hero-cta-note">One platform, one price, full detail inside</span>
            </div>
            <div className="stat-bar">
              <div className="stat"><CountUp value={847} className="num" /><div className="label">URLs in your sitemap</div><div className="foot">61 pages read in full, as Google reads them</div></div>
              <div className="stat"><CountUp value={394} className="num" /><div className="label">Exercise videos</div><div className="foot">A library most clinics would envy</div></div>
              <div className="stat"><CountUp value={0} className="num" /><div className="label">Ways to book online</div><div className="foot">Phone, text, email, social media or a form</div></div>
              <div className="stat"><CountUp value={22} suffix=" mo" className="num" /><div className="label">Since the last blog post</div><div className="foot">28 January 2025, while the videos kept coming</div></div>
            </div>
          </div>
        </div>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Four findings that shape the whole plan</div>
              <h2>Patients rate you highly. The website makes them work to book.</h2>
            </div>
            <div className="findings">
              <div className="finding">
                <div className="who">Patient journey</div>
                <span className="finding-stat">0 online bookings</span>
                <h3>Every appointment starts with a phone call or a form.</h3>
                <p>"The easiest way to book an appointment is over the phone." After hours, patients wait.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("platform")}>See the platform <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Content &amp; YouTube</div>
                <span className="finding-stat">20 of 32 posts</span>
                <h3>Your videos reach YouTube. They barely reach your website.</h3>
                <p>Video posts are an embed and one or two sentences, and the blog stopped in January 2025.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See the full audit <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Speed &amp; structure</div>
                <span className="finding-stat">Up to 14.1s</span>
                <h3>Some pages take 14 seconds to start loading.</h3>
                <p>48 stylesheets and 28 scripts on the homepage, and Google gets no local business data.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See the technical detail <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Reputation</div>
                <span className="finding-stat">#1 of 3</span>
                <h3>Rated top in Stoke. Your site shows 7-year-old reviews.</h3>
                <p>ThreeBestRated lists you first; your homepage widget only shows reviews from seven years ago.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("reputation")}>See where you stand <span aria-hidden="true">→</span></button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 2: REPUTATION & RANKINGS ============ */}
      <div className={`page${activeTab === "reputation" ? " active" : ""}`} id="reputation">
        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The review picture</div>
              <h2>You're already near the top of the table.</h2>
            </div>
            <div className={`chart${chartReveal.inView ? " in-view" : ""}`} ref={chartReveal.ref}>
              <div className="bar-row"><div className="rank-badge">1</div><div className="name">Newcastle Physio Clinic<a className="gmap-link" href="https://www.newcastlephysioclinic.com/testimonials/" target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '100%'}}></div></div><div className="val">200+</div></div>
              <div className="bar-row"><div className="rank-badge">2</div><div className="name">Happy Bod Sports Massage, Kidsgrove<a className="gmap-link" href="https://www.fresha.com/lp/en/tt/sports-massages/in/gb-stoke-on-trent/kidsgrove" target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '72.5%'}}></div></div><div className="val">145</div></div>
              <div className="bar-row hi"><div className="rank-badge">3</div><div className="name">Hawkes Physiotherapy, Talke<span className="you-tag">You</span><a className="gmap-link" href={HAWKES_GOOGLE} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '65.5%'}}></div></div><div className="val">131</div></div>
              <div className="bar-row hi"><div className="rank-badge">4</div><div className="name">Hawkes Physiotherapy, Stoke clinic<span className="you-tag">You</span><a className="gmap-link" href="https://getfitpages.com/stoke-on-trent/hawkes-physiotherapy-stoke-clinic-stoke-on-trent-nc5n" target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '38%'}}></div></div><div className="val">76</div></div>
              <div className="bar-row"><div className="rank-badge">5</div><div className="name">Primus Physio<a className="gmap-link" href="https://www.primusphysio.co.uk/testimonials.html" target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '23%'}}></div></div><div className="val">46</div></div>
              <div className="bar-row"><div className="rank-badge">6</div><div className="name">iQ Therapies, Alsager<a className="gmap-link" href="https://www.whatclinic.com/physiotherapy/uk/staffordshire/stoke-on-trent/iq-therapies-alsager-physio-clinic" target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '2%'}}></div></div><div className="val">3</div></div>
            </div>
            <p className="chart-note">Live Google review counts could not be pulled in this review, so each bar comes from the best public source we found (December 2026): Newcastle Physio Clinic and Primus Physio quote their own Google totals on their sites; Happy Bod's count is on Fresha; iQ Therapies' on WhatClinic. Your figures are directory snapshots of your Google listings: 131 reviews at 5.0 for Talke (MedConnect, about 15 months old) and 76 at 5.0 for the Stoke clinic (GetFitPages). Your own homepage widget shows a 4.9 rating. All counts to confirm on Google before sending.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Where the reputation actually is</div>
              <h2>Two strong Google listings. A homepage stuck in 2019.</h2>
            </div>
            <div className={`split${splitReveal.inView ? " in-view" : ""}`} ref={splitReveal.ref}>
              <div className="split-col">
                <div className="plat">Reviews shown on your homepage</div>
                <div className="split-bar-wrap"><div className="split-bar" style={{height: '14px'}}></div></div>
                <div className="num">9</div>
                <div className="cap">Every one dated "7 years ago", one naming your old practice, Sub-4</div>
              </div>
              <div className="split-col hi">
                <div className="plat">Reviews across your two Google listings</div>
                <div className="split-bar-wrap"><div className="split-bar" style={{height: '200px'}}></div></div>
                <div className="num">207</div>
                <div className="cap">131 for Talke and 76 for Stoke, both at 5.0 in directory snapshots, to confirm live</div>
              </div>
            </div>
            <table className="data">
              <thead>
                <tr><th>Platform</th><th>Reviews</th><th>Rating</th></tr>
              </thead>
              <tbody>
                <tr className="self"><td>Google: Hawkes Physiotherapy (Talke)</td><td>131 (MedConnect snapshot)</td><td>4.9 on your widget · 5.0 in snapshot</td></tr>
                <tr className="self"><td>Google: Hawkes Physiotherapy - Stoke clinic</td><td>76 (GetFitPages snapshot)</td><td>5.0</td></tr>
                <tr><td>ThreeBestRated: Physiotherapists in Stoke on Trent</td><td>Listed #1 of 3</td><td>4.8 score</td></tr>
                <tr><td>Yelp (claimed)</td><td>0</td><td>-</td></tr>
                <tr><td>Bupa Finder (Physiotherapy 80011376)</td><td>Listing, no reviews shown</td><td>-</td></tr>
                <tr><td>Facebook</td><td>Linked from Bupa, not from your site</td><td>Not confirmed in this review</td></tr>
              </tbody>
            </table>
            <p className="chart-note">Name, address and phone are consistent on the directories we checked, but details drift: Arthritis Action still lists an initial assessment at £40 (your site says £45) and describes "a small clinic based in Talke" against the Stoke address; Bupa mentions weekend availability, while Talke is closed at weekends and Stoke opens Saturday mornings only; your contact page writes the mobile as "078661 95914".</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Search positions, one-time snapshot</div>
              <h2>Where you actually show up right now.</h2>
            </div>
            <div className={`pack-grid${packReveal.inView ? " in-view" : ""}`} ref={packReveal.ref}>
              <div className="pack-card">
                <div className="pack-status good">Found</div>
                <div className="kw">Branded - "Hawkes Physiotherapy"</div>
                <div className="headline">Your site shows, among the directories</div>
                <ul className="rank-list">
                  <li className="self">hawkesphysiotherapy.co.uk</li>
                  <li>Arthritis Action, Yelp, Yell, Cylex and Bupa listings</li>
                </ul>
              </div>
              <div className="pack-card">
                <div className="pack-status good">Directory win</div>
                <div className="kw">Directory - "best physiotherapists Stoke on Trent"</div>
                <div className="headline"><span className="rank">#1</span> on ThreeBestRated</div>
                <ul className="rank-list">
                  <li className="self">Hawkes Physiotherapy (4.8)</li>
                  <li>Browns Physiotherapy (4.7)</li>
                  <li>Lakeside Physiotherapy Clinic (4.6)</li>
                </ul>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">Site not found</div>
                <div className="kw">Category - "private physio Stoke-on-Trent"</div>
                <div className="headline">You appear through CSP and Arthritis Action, not your own site</div>
                <p className="miss">WhatClinic, Fresha and Doctify pages lead, naming True Physio Stoke, Freedom Physio, Optimal Rehab and 1st Contact Physiotherapy. Without local business schema, Google has less to tie your pages to Stoke.</p>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">Not found</div>
                <div className="kw">Service + area - "sports massage Newcastle-under-Lyme / Kidsgrove"</div>
                <div className="headline">Talke is next door. You aren't in the list.</div>
                <p className="miss">Fresha listings fill the results (Happy Bod at Kidsgrove Sports Centre, 145 reviews). You have no pages for Kidsgrove, Newcastle-under-Lyme or Alsager, though Talke sits between them.</p>
              </div>
            </div>
            <p className="chart-note">Snapshot taken with web searches in December 2026, not continuous rank tracking or a Google Maps grid. Positions change by device and location; we'll track them monthly once the work starts.</p>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">We graded three online presences</div>
              <h2>You lead on reputation. Browns leads on booking.</h2>
            </div>
            <div className={`profiles${profilesReveal.inView ? " in-view" : ""}`} ref={profilesReveal.ref}>
              <div className="profile self">
                <span className="profile-tag">Your presence</span>
                <div className="pname">Hawkes Physiotherapy<a className="gmap-link" href={HAWKES_GOOGLE} target="_blank" rel="noopener">View live ↗</a></div>
                <RingGauge score={3} max={5} color="var(--hz-danger)" />
                <div className="prating">4.9★ on your widget · 2 Google listings</div>
                <h4>Rank well</h4>
                <ul className="rank-well"><li>#1 of 3 Stoke physios on ThreeBestRated</li><li>Prices published for every service</li><li>394 exercise videos and a 7.1k-subscriber YouTube channel</li></ul>
                <h4>Needs work</h4>
                <ul className="needs-work"><li>No online booking</li><li>Reviews shown on the site are 7 years old</li><li>No local business schema</li></ul>
              </div>
              <div className="profile">
                <div className="pname">Browns Physiotherapy<a className="gmap-link" href="https://brownsphysio.co.uk/" target="_blank" rel="noopener">View live ↗</a></div>
                <RingGauge score={4} max={5} color="var(--hz-teal)" />
                <div className="prating">4.7 ThreeBestRated score</div>
                <h4>Rank well</h4>
                <ul className="rank-well"><li>Book-an-appointment page on its own site</li><li>Local business, Service and Offer schema</li><li>Clinics in Stoke, Congleton and Macclesfield</li></ul>
                <h4>Needs work</h4>
                <ul className="needs-work"><li>78 of 100 homepage images have no alt text</li><li>Two H1 headings on the homepage</li><li>Google review count not confirmed in this review</li></ul>
              </div>
              <div className="profile">
                <div className="pname">Lakeside Physiotherapy Clinic<a className="gmap-link" href={TBR_STOKE} target="_blank" rel="noopener">View live ↗</a></div>
                <RingGauge score={3} max={5} color="var(--hz-teal)" />
                <div className="prating">4.6 ThreeBestRated score</div>
                <h4>Rank well</h4>
                <ul className="rank-well"><li>Established since 1995, Festival Park</li><li>Accepted insurers listed</li></ul>
                <h4>Needs work</h4>
                <ul className="needs-work"><li>Closed at weekends; no evening hours after 7pm</li><li>Site and booking not assessed in this review</li></ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 3: SITE AUDIT ============ */}
      <div className={`page${activeTab === "audit" ? " active" : ""}`} id="audit">
        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Full website &amp; SEO audit</div>
              <h2>Priority summary.</h2>
              <p>Thirteen issues found. SEO Health Score: 53/100. One is critical and affects every patient who wants to book - fix it first.</p>
            </div>
            <div className={`donut-row${donutRowReveal.inView ? " in-view" : ""}`} ref={donutRowReveal.ref}>
              <div className="donut-wrap">
                <DonutChart segments={[
                  { pct: 7.7, color: "var(--hz-teal)" },
                  { pct: 46.2, color: "var(--hz-clay)" },
                  { pct: 46.1, color: "rgba(27, 32, 64, 0.2)" },
                ]} />
                <div className="donut-label"><CountUp value={13} className="n" /><div className="t">Issues found</div></div>
              </div>
              <div className="legend">
                <div className="li"><div className="dot critical"></div><div className="lbl">Critical</div><div className="cnt">1 issue</div></div>
                <div className="li"><div className="dot high"></div><div className="lbl">High priority</div><div className="cnt">6 issues</div></div>
                <div className="li"><div className="dot medium"></div><div className="lbl">Medium priority</div><div className="cnt">6 issues</div></div>
              </div>
            </div>
            <div className={`issue-list${issueListReveal.inView ? " in-view" : ""}`} ref={issueListReveal.ref}>
              <div className="issue-row"><div className="it">No online booking: patients phone, text, email, message on social media or fill in a form</div><span className="pri critical">Critical</span></div>
              <div className="issue-row"><div className="it">Video posts are an embed plus one or two sentences; no new post since 28 January 2025</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">13.4s and 14.1s to first byte on first visits; 44 to 54 stylesheets and 24 to 30 scripts per page</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">No local business, physiotherapist, service or video schema (Organization only)</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Online physio described as running on Skype, which closed in May 2025</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Homepage reviews are all 7 years old; one names the old practice, Sub-4</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">HCPC registration number not shown; AACP described as the regulator</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Three H1s on the homepage; 9 pages without a meta description; thin exercise titles</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">Broken homepage link to /body-part/anlke-foot/ (404)</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">Analytics loads before cookie consent ("We'll assume you're ok with this")</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">Patient enquiries arrive by Gmail, personal mobile texts and social media messages</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">No pages for Kidsgrove, Newcastle-under-Lyme, Alsager or each clinic's location</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">Directory details out of date: £40 assessment on Arthritis Action, weekend hours on Bupa</div><span className="pri medium">Medium</span></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">1. Technical SEO</div>
              <h2>Google can read it all. It just takes too long to arrive.</h2>
              <p>Every page we crawled returned a 200, the copy is in the raw HTML, the sitemaps are valid and robots.txt lets everything in. The problems sit around that content: a heavy page builder, slow first visits and no structured data about the clinic.</p>
            </div>
            <div className={`tile-grid${tileGridReveal.inView ? " in-view" : ""}`} ref={tileGridReveal.ref}>
              <div className="tile"><div className="tl">URLs in sitemaps</div><div className="tv">847</div></div>
              <div className="tile"><div className="tl">Pages read in full</div><div className="tv">61</div></div>
              <div className="tile"><div className="tl">First byte, first visit</div><div className="tv">13.4 to 14.1s</div></div>
              <div className="tile"><div className="tl">First byte, cached</div><div className="tv">0.6 to 1.8s</div></div>
              <div className="tile"><div className="tl">Stylesheets per page</div><div className="tv">44 to 54</div></div>
              <div className="tile"><div className="tl">Scripts per page</div><div className="tv">24 to 30</div></div>
              <div className="tile"><div className="tl">CSS and JS on the homepage</div><div className="tv">315 KB</div></div>
              <div className="tile"><div className="tl">Schema types for the clinic</div><div className="tv">Organization only</div></div>
            </div>

            <div className={`root-cause${techSeoReveal.inView ? " in-view" : ""}`} ref={techSeoReveal.ref}>
              <div className="rc-badge">!</div>
              <div className="rc-body">
                <div className="rc-title">Root cause: a page-builder site that has outgrown its build</div>
                <p className="rc-desc">WordPress, Elementor Pro, FacetWP, two themes and a reviews plugin load the same 44 to 54 stylesheets on every page, and the cache doesn't keep every page warm, so the first visitor to a page waits.</p>
                <ul className="rc-symptoms">
                  <li>/acupuncture/ took 13.4s and /pricing/ 14.1s before the server answered (Google's guide is under 0.8s)</li>
                  <li>Even cached pages answered in 0.6 to 1.8s across 18 timed requests</li>
                  <li>Yoast outputs Organization and Article schema only: nothing tells Google you're a physio clinic with two addresses, hours and prices</li>
                </ul>
                <div className="rc-fix"><b>Fix</b>Rebuild on a fast, server-rendered platform that loads only what each page needs, with Physiotherapy, Person, Service and VideoObject schema generated from your CMS. This fixes all three symptoms and makes room for booking and video on your own domain.</div>
              </div>
            </div>

            <div className="audit-sub">Also missing</div>
            <ul className="quick-checks">
              <li>No llms.txt, so AI search tools get no summary of the clinic (robots.txt allows them, which is good)</li>
              <li>Google PageSpeed lab scores not available in this review (API limit reached); speed was measured with direct requests instead</li>
              <li>No images served in WebP or AVIF; the logo is a 43 KB PNG loaded on every page</li>
              <li>xmlrpc.php is advertised in the page head; worth closing on a WordPress site</li>
            </ul>
            <p className="quick-checks-note">HTTPS, the www and http redirects, canonicals, the sitemap index and the noindexed 404 page are all set up correctly. These are clean-ups, not rebuilds.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">2. On-page SEO</div>
              <h2>Titles, descriptions and page-by-page findings.</h2>
              <p>Your service page titles are good: they name the treatment and Stoke-on-Trent. The gaps are on the homepage, the archives and the thousand-odd pages built from videos.</p>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">Three H1s on the homepage</div><div className="f-ev"><b>Evidence</b>"Physio", "Sports Massage" and "Acupuncture" are all H1s, with no single heading saying who you are and where.</div><div className="f-rec"><b>Fix</b>One H1: "Physio and sports massage in Talke and Stoke-on-Trent".</div></div>
              <div className="fa-item"><div className="f-title">Archive pages without descriptions</div><div className="f-ev"><b>Evidence</b>9 of 61 crawled pages have no meta description, including all body-part pages ("Knee Archives - Hawkes Physiotherapy") and the video archive ("Post Types: Video").</div><div className="f-rec"><b>Fix</b>Proper titles and descriptions, e.g. "Knee rehab exercises, with video | Hawkes Physiotherapy". Drafts are in the Fix Kit.</div></div>
              <div className="fa-item"><div className="f-title">Exercise pages with bare titles</div><div className="f-ev"><b>Evidence</b>"Razor curls" (11 characters), "Handstand press up", "Exercise band bent over row": no brand, no body part.</div><div className="f-rec"><b>Fix</b>"Razor curls: knee and hamstring exercise video | Hawkes Physiotherapy", generated by the CMS.</div></div>
              <div className="fa-item"><div className="f-title">"Click here" calls to action</div><div className="f-ev"><b>Evidence</b>"Click here to book your appointment today" opens a contact form; "CLICK HERE FOR PRICES"; "More Info".</div><div className="f-rec"><b>Fix</b>Specific labels ("Book a physio assessment, £45") that book on the spot.</div></div>
            </div>

            <div className="audit-sub">Page-by-page review</div>
            <details className="acc">
              <summary>Homepage<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Booking button opens an enquiry form</div><div className="f-ev"><b>Evidence</b>The main CTA links to /contact/?service=General%20Enquiry.</div><div className="f-rec"><b>Fix</b>Book online, with the next free slot at each clinic shown on the homepage.</div></div>
                <div className="fa-item"><div className="f-title">Reviews widget shows only old reviews</div><div className="f-ev"><b>Evidence</b>9 reviews, every one "7 years ago"; one says "I got in touch with Mathew at Sub-4".</div><div className="f-rec"><b>Fix</b>Show your latest reviews, refreshed automatically, and ask every patient for one after their session.</div></div>
                <div className="fa-item"><div className="f-title">Broken link</div><div className="f-ev"><b>Evidence</b>The exercises menu links to /body-part/anlke-foot/, which returns a 404.</div><div className="f-rec"><b>Fix</b>Point it to /body-part/ankle-foot/ today.</div></div>
                <div className="fa-item"><div className="f-title">Claims that don't match</div><div className="f-ev"><b>Evidence</b>"Rated 5 stars on Google" beside a 4.9 widget; "well over 500 videos" against 394 exercise pages in the sitemap.</div><div className="f-rec"><b>Fix</b>Use the exact figures, pulled live.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Contact &amp; opening times<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Booking explained as a phone call</div><div className="f-ev"><b>Evidence</b>"The easiest way to book an appointment is over the phone but you can just as easily book … via text, email or social media."</div><div className="f-rec"><b>Fix</b>Online booking first; phone stays for anyone who prefers it.</div></div>
                <div className="fa-item"><div className="f-title">Mobile number written two ways</div><div className="f-ev"><b>Evidence</b>"078661 95914" on the contact page, "07866 195914" everywhere else.</div><div className="f-rec"><b>Fix</b>One format, from one setting in the CMS.</div></div>
                <div className="fa-item"><div className="f-title">A Gmail address for patients</div><div className="f-ev"><b>Evidence</b>mathewhawkesphysiotherapy@gmail.com is the published email.</div><div className="f-rec"><b>Fix</b>A clinic address on your own domain, and secure messages in the patient account.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Physiotherapy &amp; online physio<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Skype is still the online option</div><div className="f-ev"><b>Evidence</b>"Physio done via either telephone or video over the internet. Skype and facetime are examples of this." Skype closed in May 2025.</div><div className="f-rec"><b>Fix</b>Online physio booked in the same panel, joined in the browser from the patient&apos;s account.</div></div>
                <div className="fa-item"><div className="f-title">Strong content, priced clearly</div><div className="f-ev"><b>Evidence</b>1,153 words, what to expect, FAQs and £45 prices for clinic and online; £75 for home visits.</div><div className="f-rec"><b>Fix</b>Keep it; add Service and Offer schema and separate pages for online physio and home visits.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Blog &amp; video posts<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Video posts with almost no text</div><div className="f-ev"><b>Evidence</b>20 of the 32 posts we sampled are a YouTube embed plus one or two sentences, e.g. "Does a lack of sleep make you fat?" has 25 words of its own.</div><div className="f-rec"><b>Fix</b>Rebuild each from its transcript: summary, chapters and full text (see Your Platform).</div></div>
                <div className="fa-item"><div className="f-title">No video schema</div><div className="f-ev"><b>Evidence</b>No VideoObject markup on any video post or exercise page, so Google can't show them as video results.</div><div className="f-rec"><b>Fix</b>VideoObject added automatically to every post and exercise.</div></div>
                <div className="fa-item"><div className="f-title">The blog has stopped</div><div className="f-ev"><b>Evidence</b>Newest post 28 January 2025. The physio channel uploaded "Foot Strengthening Exercises" in May 2026; new videos now go to The Mountain Biking Physio (40 videos).</div><div className="f-rec"><b>Fix</b>Every new upload drafted as a post automatically, with rules for which channel feeds the blog.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Exercise library<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Your biggest asset, underused</div><div className="f-ev"><b>Evidence</b>394 exercise pages, each a video with step-by-step notes, filed under 10 body parts.</div><div className="f-rec"><b>Fix</b>Link each exercise to patient programmes, the conditions it helps and a Book button.</div></div>
                <div className="fa-item"><div className="f-title">Body-part pages read as archives</div><div className="f-ev"><b>Evidence</b>Titles like "Knee Archives - Hawkes Physiotherapy", H1 "Body Parts: Knee", no description, one H3 left empty.</div><div className="f-rec"><b>Fix</b>"Knee rehab exercises" landing pages with an intro, the common conditions and a route to booking.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Acupuncture<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Slowest page in the crawl</div><div className="f-ev"><b>Evidence</b>13.4s to first byte on the first request.</div><div className="f-rec"><b>Fix</b>Server-rendered rebuild; every page served fast on the first visit.</div></div>
                <div className="fa-item"><div className="f-title">Regulator described incorrectly</div><div className="f-ev"><b>Evidence</b>"Hawkes Physiotherapy is regulated by the Acupuncture Association of Chartered Physiotherapists (AACP)."</div><div className="f-rec"><b>Fix</b>"Mathew is registered with the HCPC (number) and a member of the AACP." Worth checking with Mathew.</div></div>
              </div>
            </details>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">3. Trust &amp; compliance</div>
              <h2>Worth checking before patients do.</h2>
              <p>These are trust signals, not legal advice. For a physio clinic, they are often what a patient checks before booking.</p>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">HCPC number not shown</div><div className="f-ev"><b>Evidence</b>The site says you're registered with the HCPC and CSP, with links to their home pages, but no registration number or register link.</div><div className="f-rec"><b>Fix</b>Show Mathew's HCPC number linked to the public register, and mark it up as Person schema.</div></div>
              <div className="fa-item"><div className="f-title">Tracking before consent</div><div className="f-ev"><b>Evidence</b>Google Tag Manager loads in the page head on every visit; the banner says "We'll assume you're ok with this, but you can opt-out".</div><div className="f-rec"><b>Fix</b>Worth checking against UK cookie rules (PECR): analytics only after the visitor says yes.</div></div>
              <div className="fa-item"><div className="f-title">Health details by text, Gmail and DMs</div><div className="f-ev"><b>Evidence</b>Patients are invited to book "via text, email or social media".</div><div className="f-rec"><b>Fix</b>Worth checking against your data protection approach; a secure message thread keeps the conversation with the patient's record.</div></div>
              <div className="fa-item"><div className="f-title">Supplement claims</div><div className="f-ev"><b>Evidence</b>"Turmeric with Black Pepper: gives anti-inflammatory effects, without the side effects of medication."</div><div className="f-rec"><b>Fix</b>Worth checking against UK rules on health claims for food supplements before the new site copies it.</div></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">4. Content &amp; site structure</div>
              <h2>More content than any clinic nearby. Not enough pointing at bookings.</h2>
              <p>414 posts and 394 exercise videos is a serious body of work. The structure doesn't yet turn that attention into appointments, or into searches by town.</p>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">No location or area pages</div><div className="f-ev"><b>Evidence</b>Talke and Stoke appear only on the contact page. Kidsgrove, Newcastle-under-Lyme, Alsager and Biddulph have no page, though Talke sits between them.</div><div className="f-rec"><b>Fix</b>A page per clinic (parking, hours, how to find you inside Samien Fitness) and area pages for the surrounding towns.</div></div>
              <div className="fa-item"><div className="f-title">Videos and services aren't connected</div><div className="f-ev"><b>Evidence</b>Posts end with "Contact Us for More Information"; exercise pages end with related exercises, not a booking route.</div><div className="f-rec"><b>Fix</b>Every post and exercise links to the treatment it relates to, with a Book button.</div></div>
            </div>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">5. Accessibility</div>
              <h2>Some visitors are being locked out without realising it.</h2>
              <p>A few gaps make the site harder to use for patients with visual, motor or cognitive impairments. All of them are fixable in the rebuild.</p>
            </div>
            <table className="data a11y-table">
              <thead>
                <tr><th>Area</th><th>Issue</th><th>Why it matters</th></tr>
              </thead>
              <tbody>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></span>Image alt text</span></td><td>Mostly present; a few blog and archive images have none, and thumbnails carry their titles as baked-in text.</td><td>Screen reader users miss the words inside video thumbnails.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 010 18z" fill="currentColor" stroke="none"/></svg></span>Colour contrast</span></td><td>Body grey #7A7A7A is 4.29:1 on white; green badges with white text are 3.43:1; raspberry text is 4.19:1 on the light blue panels.</td><td>All below the 4.5:1 minimum; the brand guide sets darker, readable shades.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></span>Heading structure</span></td><td>Three H1s on the homepage; phone numbers marked up as H4 headings in the header on every page.</td><td>Screen reader users navigate by heading; phone numbers as headings add noise.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="10" x2="6.01" y2="10"/><line x1="10" y1="10" x2="10.01" y2="10"/><line x1="14" y1="10" x2="14.01" y2="10"/><line x1="18" y1="10" x2="18.01" y2="10"/><line x1="7" y1="14" x2="17" y2="14"/></svg></span>Keyboard navigation</span></td><td>The fly-out enquiry form and FacetWP filters need checking by keyboard alone.</td><td>If the enquiry form can't be reached by keyboard, some patients can't get in touch at all.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></span>Visible focus states</span></td><td>To confirm on a device: focus outlines on the menu and pill buttons.</td><td>Keyboard users can't easily tell what's currently selected.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51z"/><path d="M13 13l6 6"/></svg></span>Clear buttons &amp; links</span></td><td>"Click here", "CLICK HERE FOR PRICES", "More Info" and "Watch Video" repeat with no context.</td><td>Vague labels are harder to follow for screen reader users and people with cognitive impairments.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/></svg></span>Mobile accessibility</span></td><td>Click-to-call works in the header; menu and form touch targets to confirm on a phone.</td><td>Most patients search on mobile, often in pain; small targets cost appointments.</td></tr>
              </tbody>
            </table>
            <div className="scope-note">Fixing these gaps means more patients can independently <b>find a treatment, see the price, choose Talke, Stoke or online, book a time, and follow their exercises</b>.</div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 4: LOCAL SEO & ROADMAP ============ */}
      <div className={`page${activeTab === "roadmap" ? " active" : ""}`} id="roadmap">
        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">3. Local SEO</div>
              <h2>The fastest potential return.</h2>
              <p>You already have two well-reviewed Google listings and the top directory spot in Stoke. Tightening the details and giving Google proper local data turns that into searches for Talke, Kidsgrove and Newcastle-under-Lyme.</p>
            </div>
            <div className={`two-col${napReveal.inView ? " in-view" : ""}`} ref={napReveal.ref}>
              <div>
                <div className="audit-sub">NAP inconsistency</div>
                <ul className="nap-issues">
                  <li>Two Google listings with different names: "Hawkes Physiotherapy" (Talke) and "Hawkes Physiotherapy - Stoke clinic"</li>
                  <li>Arthritis Action lists the Stoke address, a £40 assessment and "a small clinic based in Talke"</li>
                  <li>Bupa describes weekend availability; mobile written "078661 95914" on the contact page</li>
                  <li>Live Google categories, hours and photos not confirmed in this review</li>
                </ul>
              </div>
              <div>
                <div className="audit-sub">Recommendations</div>
                <ul className="recommend-list">
                  <li>One name, address and phone per clinic, used identically on Google, Bupa, CSP, Arthritis Action, Yelp and Yell</li>
                  <li>Physiotherapy schema for each clinic, with hours, geo and both Google profiles in sameAs</li>
                  <li>Ask every patient for a Google review after their session, for the clinic they visited</li>
                  <li>Area pages for Kidsgrove, Newcastle-under-Lyme and Alsager</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Local market &amp; competitor comparison</div>
              <h2>Hawkes Physiotherapy vs. Browns Physiotherapy.</h2>
              <p>Same raw-HTML method applied to Browns Physiotherapy, Heron House on Grove Road, Stoke: the clinic ranked next to you on ThreeBestRated, with clinics in Congleton and Macclesfield too.</p>
            </div>
            <table className={`data wide${compareReveal.inView ? " in-view" : ""}`} ref={compareReveal.ref}>
              <thead>
                <tr><th>Business</th><th>Site crawlable?</th><th>Server response</th><th>On-page SEO</th><th>Booking</th></tr>
              </thead>
              <tbody>
                <tr className="self"><td>Hawkes Physiotherapy<a className="gmap-link" href={HAWKES_GOOGLE} target="_blank" rel="noopener">↗</a></td><td>Yes - 2,355 words in the homepage HTML</td><td>0.7 to 1.6s on the homepage, up to 14.1s on other pages&apos; first visit; 28 scripts</td><td>Three H1s; Organization schema only</td><td>Phone, text, email, social or enquiry form</td></tr>
                <tr><td>Browns Physiotherapy<a className="gmap-link" href="https://brownsphysio.co.uk/" target="_blank" rel="noopener">↗</a></td><td>Yes - 2,059 words in the homepage HTML</td><td>1.2s first byte; 17 scripts</td><td>Two H1s; local business, Service and Offer schema; 78 of 100 images without alt text</td><td>Book-an-appointment page on its own site</td></tr>
              </tbody>
            </table>
            <p className="chart-note">Neither site is fast. The difference is that Browns lets patients book from its own pages and tells Google what it sells and where; you have the stronger reputation and far more content. Online booking and proper local data on a fast site give you a realistic route past Browns on Stoke searches. We also reviewed 15 competitors across Stoke-on-Trent, Newcastle-under-Lyme, Kidsgrove and Alsager, from True Physio and Lakeside to Happy Bod Sports Massage.</p>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Recommended roadmap</div>
              <h2>What happens, and in what order.</h2>
            </div>
            <div className={`timeline${timelineReveal.inView ? " in-view" : ""}`} ref={timelineReveal.ref}>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Immediate - 0 to 2 weeks</h5>
                <ul>
                  <li>Fix the broken anlke-foot link</li>
                  <li>Replace "Skype and FaceTime" on the online physio copy</li>
                  <li>Add Mathew's HCPC number and correct the AACP wording</li>
                  <li>Update Arthritis Action, Bupa and other listings to £45 and the real hours</li>
                  <li>Set analytics to load only after cookie consent</li>
                  <li>Titles and descriptions for the body-part and video archives</li>
                </ul>
              </div>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Short term - 2 to 6 weeks</h5>
                <ul>
                  <li>Server-rendered rebuild in your brand, with the custom CMS</li>
                  <li>All 414 posts and 394 exercises moved across, with redirects</li>
                  <li>Online booking for both clinics, online physio and home visits</li>
                  <li>Patient accounts with exercise programmes and secure messaging</li>
                  <li>YouTube to blog switched on for both channels</li>
                  <li>Clinic pages, area pages and full schema</li>
                </ul>
              </div>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Ongoing</h5>
                <ul>
                  <li>Older video posts rewritten from their transcripts, a batch each month</li>
                  <li>Review request after every session</li>
                  <li>Monitor Search Console and Core Web Vitals monthly</li>
                  <li>Track reviews and rankings vs Browns Physiotherapy and Lakeside Physiotherapy Clinic</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 5: YOUR PLATFORM ============ */}
      <div className={`page${activeTab === "platform" ? " active" : ""}`} id="platform">
        <Platform />
      </div>

      {/* ============ PAGE 6: NEXT STEPS ============ */}
      <div className={`page${activeTab === "next" ? " active" : ""}`} id="next">
        <section className="fix" style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The fix is one platform</div>
              <h2>What we'd actually do.</h2>
            </div>
            <ul className={`fix-list${fixListReveal.inView ? " in-view" : ""}`} ref={fixListReveal.ref}>
              <li>Fix the broken link, the Skype copy, the HCPC number and the out-of-date directory listings in the first two weeks</li>
              <li>Rebuild hawkesphysiotherapy.co.uk server-rendered in your own brand, on the same custom CMS we built for Longton Pharmacy</li>
              <li>Add online booking for Talke, Stoke, online physio and home visits, so patients can book at 11pm without a phone call</li>
              <li>Turn every new YouTube upload into a full blog post automatically, with transcript, chapters and video schema</li>
              <li>Give patients an account with their exercise programme, linked to your own videos, plus secure messages and documents</li>
              <li>Add clinic and area pages, and full schema for the clinic, Mathew, every service and every video</li>
              <li>Ask every patient for a Google review, and track reviews and rankings against Browns and Lakeside monthly</li>
            </ul>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">What actually changes</div>
              <h2>Same clinic, one system your patients never leave.</h2>
            </div>
            <div className={`transform-strip${transformReveal.inView ? " in-view" : ""}`} ref={transformReveal.ref}>
              <div className="transform-tile">
                <div className="transform-label">Booking</div>
                <div className="transform-row"><span className="transform-before">Phone or form</span><span className="transform-arrow">→</span><span className="transform-after">Online, 24/7</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Server response</div>
                <div className="transform-row"><span className="transform-before">Up to 14.1s</span><span className="transform-arrow">→</span><span className="transform-after">Under 0.8s target</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Each new video</div>
                <div className="transform-row"><span className="transform-before">1 or 2 sentences</span><span className="transform-arrow">→</span><span className="transform-after">Full article</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Patient channels</div>
                <div className="transform-row"><span className="transform-before">7 separate</span><span className="transform-arrow">→</span><span className="transform-after">1 platform</span></div>
              </div>
            </div>
          </div>
        </section>

        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="pkg-head">
              <div className="sec-head">
                <div className="eyebrow">The proposal</div>
                <h2>One system, one price.</h2>
                <p>One setup fee covers the build, all in. After that, a monthly fee for hosting, maintenance and SEO, or pay the quarter upfront and save 10%.</p>
              </div>
              <div className="pay-panel">
                <div className="pay-panel-label">How you pay</div>
                <div className="billing-toggle">
                  <button className={`bt${billing === "monthly" ? " active" : ""}`} onClick={() => setBilling("monthly")}>Monthly</button>
                  <button className={`bt${billing === "quarterly" ? " active" : ""}`} onClick={() => setBilling("quarterly")}>Pay quarterly<span className="save-tag">−10%</span></button>
                </div>
              </div>
            </div>

            <div className="scope-note">One system for the whole clinic: the rebuilt website and custom CMS, online booking for both clinics, online physio, secure messaging, patient accounts with exercise programmes, the staff portal and automatic YouTube to blog posts, with hosting, maintenance and SEO every month.</div>

            <div className={`pkg-grid${pkgGridReveal.inView ? " in-view" : ""}`} data-mode={billing} ref={pkgGridReveal.ref} style={{ gridTemplateColumns: "minmax(0, 560px)", justifyContent: "center" }}>
              <Spotlight className="pkg-card popular">
                <div className="pkg-tag">The proposal</div>
                <div className="pkg-name">Complete Platform</div>
                <div className="pkg-title">Website + CMS + Booking + YouTube to Blog</div>
                <div className="pkg-desc">Your own patient platform on hawkesphysiotherapy.co.uk, built in Hawkes Physiotherapy&apos;s brand on the same custom CMS as Longton Pharmacy, and looked after every month.</div>
                <div className="pkg-price-block">
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">Setup - one-time, all in</div>
                    <div className="pkg-price-value">£4,000</div>
                  </div>
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">Then, ongoing</div>
                    <div className="pkg-price-value accent mo-only">£300<small>/mo</small></div>
                    <div className="pkg-price-value accent qtr-only">£810<small>/quarter</small><span className="pkg-save-badge">Save 10%</span></div>
                    <div className="pkg-price-note mo-only">Billed monthly · 12-month minimum commitment</div>
                    <div className="pkg-price-note qtr-only">£900 value - you save £90</div>
                  </div>
                </div>

                <div className="pkg-group">Website &amp; SEO</div>
                <ul className="pkg-check">
                  <li>Fast, server-rendered rebuild in your brand, with a custom CMS your team can edit</li>
                  <li>All 414 posts and 394 exercise videos moved across, with redirects</li>
                  <li>Service pages, a page for each clinic, and area pages for nearby towns</li>
                  <li>Titles, headings, HCPC number and full schema fixed across the site</li>
                </ul>
                <div className="pkg-group">Patient platform</div>
                <ul className="pkg-check">
                  <li>Online booking for Talke, Stoke, online physio and home visits</li>
                  <li>Online physio by secure video from Matt&apos;s calendar, with reminders</li>
                  <li>Patient accounts with exercise programmes, documents and secure messaging</li>
                  <li>Staff portal with an access log, and every YouTube upload drafted as a blog post</li>
                </ul>
                <div className="pkg-group">Ongoing, every month</div>
                <ul className="pkg-check">
                  <li>Hosting, backups, security and maintenance</li>
                  <li>SEO, review requests and rank tracking vs Browns and Lakeside</li>
                  <li>YouTube to blog running for both channels</li>
                  <li>Updates and changes as you need them, with support</li>
                </ul>
                <div className="pkg-btn"><MagneticLink href="#">Accept the proposal</MagneticLink></div>
              </Spotlight>
            </div>
          </div>
        </section>

        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Before you decide</div>
              <h2>FAQs</h2>
            </div>
            <div className={`faq-list${faqReveal.inView ? " in-view" : ""}`} ref={faqReveal.ref}>
              <details className="acc">
                <summary>Why is there a 12-month minimum on the ongoing plan?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Hosting, local SEO, reviews and content build up over months, not days. A 12-month term is what it takes for the ongoing side to show results. The £4,000 setup fee is a one-time cost with no lock-in of its own.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What if we need changes later?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>They're covered. Prices, hours, services and pages are yours to edit in the CMS, and the monthly fee covers maintenance, SEO and the updates you ask us for, from a new treatment page to a new clinic.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What happens to our videos, posts and Google rankings?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Everything moves across: all 414 posts and 394 exercise pages, at the same addresses or with permanent redirects, so the rankings you've built carry over. Your YouTube channels stay exactly as they are; the website simply starts listening to them.</p>
                </div>
              </details>
              <details className="acc">
                <summary>Can patients still phone to book?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Yes. Phone bookings go into the same diary from the staff portal, so online and phone bookings never clash. Insurance patients can add their policy details when they book.</p>
                </div>
              </details>
              <details className="acc">
                <summary>How long does it actually take?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>The quick fixes (the broken link, the Skype wording, your HCPC number, directory listings and cookie consent) happen in the first two weeks. The rebuild, booking, online physio and YouTube to blog follow in the short-term stage, with content and review work ongoing after that. See the full roadmap on the Local SEO &amp; Roadmap tab.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What happens right after we say yes?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>We'll follow up to confirm scope and billing, then start on the immediate fixes while the build is in progress. No separate discovery call needed: this audit is the discovery.</p>
                </div>
              </details>
            </div>
          </div>
        </section>

        <div className={`cta${ctaReveal.inView ? " in-view" : ""}`} ref={ctaReveal.ref}>
          <div className="wrap">
            <div className="cta-flourish">Ready to get going?</div>
            <h2>Let's get you back in the game online.</h2>
            <MagneticLink className="btn" href="#">Accept the proposal</MagneticLink>
            <div className="cta-note">Say yes and we'll follow up to start the build.</div>
          </div>
          <div className="wrap">
            <footer className="meta">Methodology: we read all 847 URLs in hawkesphysiotherapy.co.uk's sitemaps and crawled 61 pages in full (December 2026): every main page, 32 blog posts, 12 exercise pages and the archives, reading the raw HTML as Google receives it. Server response was timed with direct requests (Google PageSpeed was unavailable on the day). YouTube figures come from the public channel feeds. Review figures for Hawkes Physiotherapy come from your homepage widget and directory snapshots of your Google listings; live Google ratings were not confirmed. We reviewed 15 competitors across Stoke-on-Trent, Newcastle-under-Lyme, Kidsgrove and Alsager, using ThreeBestRated, Fresha, WhatClinic and the clinics' own sites. Search positions are a one-time web search snapshot, not continuous rank tracking. The SEO Health Score of 53/100 is Hizmedia's own weighting (content 23%, technical 22%, on-page 20%, schema, performance and AI readiness 10% each, images 5%), not a Google metric. The missing booking system and the YouTube to blog idea came from the Hizmedia team and were confirmed on the live site. Platform features described are those running on the Longton Pharmacy platform built by Hizmedia.</footer>
          </div>
        </div>
      </div>

      {/* ============ PAGE 7: EXECUTIVE SUMMARY ============ */}
      <div className={`page${activeTab === "summary" ? " active" : ""}`} id="summary">

        <div className="hz-header">
          <div className="wrap">
            <div className="hz-brand-row">
              <img className="hz-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
              <span className="hz-x" aria-hidden="true">×</span>
              <img className="hz-client-logo" src="/hawkes/mark.svg" alt="Hawkes Physiotherapy" />
            </div>
            <div className="hz-doc-tag">Executive Summary · Hawkes Physiotherapy · Dec 2026</div>
          </div>
        </div>

        <section className="hz-hero" style={{borderTop: 'none'}}>
          <div className={`wrap${execHeroReveal.inView ? " in-view" : ""}`} ref={execHeroReveal.ref}>
            <div className="hz-eyebrow">The short version</div>
            <h2>Top-rated in Stoke. Now make booking as easy as the treatment.</h2>
            <p className="hz-lede">Hawkes Physiotherapy is listed first among Stoke physios and has a YouTube library most clinics would envy, but patients still have to phone or fill in a form to book, new videos no longer reach the website, and some pages take 14 seconds to start loading. This page is the plain-spoken summary of what we found and what we'd do about it.</p>

            <div className="hz-stat-bar">
              <div className="hz-stat"><CountUp value={847} className="hz-num" /><div className="hz-label">URLs in your sitemap</div><div className="hz-foot">61 pages read in full</div></div>
              <div className="hz-stat"><CountUp value={394} className="hz-num" /><div className="hz-label">Exercise videos</div><div className="hz-foot">Your biggest asset online</div></div>
              <div className="hz-stat"><CountUp value={0} className="hz-num" /><div className="hz-label">Ways to book online</div><div className="hz-foot">Phone, text, email, social or a form</div></div>
              <div className="hz-stat"><CountUp value={14} suffix="s" className="hz-num" /><div className="hz-label">Slowest first load</div><div className="hz-foot">Google&apos;s guide is under 0.8s</div></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="hz-sec-head">
              <div className="hz-eyebrow">Four findings</div>
              <h3>What is actually holding the clinic back.</h3>
              <p>Nothing here is a mystery. It is four specific, fixable gaps between the clinic patients rate so highly and what they find online.</p>
            </div>
            <div className={`hz-findings${execFindingsReveal.inView ? " in-view" : ""}`} ref={execFindingsReveal.ref}>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
                <div className="hz-who">Patient journey</div>
                <h4>No way to book online.</h4>
                <p>Every booking starts with a phone call, a text, an email, a social media message or a form, and online physio is still described as Skype or FaceTime. Seven separate channels sit between a patient and their appointment.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9v6l5-3-5-3Z"/></svg></span>
                <div className="hz-who">YouTube &amp; content</div>
                <h4>Your videos aren't working for the site.</h4>
                <p>20 of 32 posts we sampled are a video and one or two sentences, there's no video schema, and nothing has been posted since January 2025, while your channels kept uploading.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>
                <div className="hz-who">Technical SEO</div>
                <h4>Slow, and invisible as a local clinic.</h4>
                <p>Up to 14.1 seconds before some pages start loading, 44 to 54 stylesheets per page, and no schema telling Google you're a physio clinic in Talke and Stoke.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
                <div className="hz-who">Reputation</div>
                <h4>Great reviews, shown seven years late.</h4>
                <p>You're first on ThreeBestRated in Stoke, yet the homepage shows only reviews from seven years ago, and no HCPC number appears anywhere on the site.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="hz-sec-head">
              <div className="hz-eyebrow">The path</div>
              <h3>Three stages, in order.</h3>
              <p>Clear the quick fixes first. Everything else builds from there.</p>
            </div>
            <div className={`hz-path${execPathReveal.inView ? " in-view" : ""}`} ref={execPathReveal.ref}>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">01 · 0 TO 2 WEEKS</div>
                <h5>Quick fixes</h5>
                <p>Fix the broken link and the Skype wording, add your HCPC number, correct directory listings and set analytics to wait for consent.</p>
              </div>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">02 · 2 TO 6 WEEKS</div>
                <h5>One platform</h5>
                <p>Rebuild the site on a custom CMS in your brand, with online booking, online physio, patient accounts with exercise programmes, and YouTube to blog.</p>
              </div>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">03 · ONGOING</div>
                <h5>Win the local searches</h5>
                <p>Ask every patient for a review, rewrite older video posts from their transcripts, and track rankings against Browns and Lakeside.</p>
              </div>
            </div>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className={`hz-feature${execFeatureReveal.inView ? " in-view" : ""}`} ref={execFeatureReveal.ref}>
              <div className="hz-grid-overlay"></div>
              <div className="hz-glow"></div>
              <div className="hz-feature-inner">
                <div className="hz-flourish">Let's make it official.</div>
                <h3>The proposal: the Complete Platform.</h3>
                <p>A fast rebuild in Hawkes Physiotherapy&apos;s own brand on a custom CMS, with online booking, online physio, patient accounts and every YouTube upload turned into a blog post. Hosting, maintenance, SEO and updates are included every month.</p>
                <div className="hz-price-row">
                  <div>
                    <div className="hz-price-tag">Setup, one time, all in</div>
                    <div className="hz-price">£4,000</div>
                  </div>
                  <div>
                    <div className="hz-price-tag">Then, ongoing</div>
                    <div className="hz-price">£300<small>/mo</small></div>
                  </div>
                </div>
                <button type="button" className="hz-btn" onClick={() => selectTab("next")}>See what&apos;s included</button>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <p className="hz-foot">Methodology: findings drawn from the 847 URLs in hawkesphysiotherapy.co.uk's sitemaps and a full crawl of 61 pages, direct server timing, the public feeds of both YouTube channels, directory review data for Hawkes Physiotherapy and 15 competitors across Stoke-on-Trent, Newcastle-under-Lyme, Kidsgrove and Alsager, and web searches for physio and sports massage terms (December 2026). The SEO Health Score of 53/100 is Hizmedia's own weighting, not a Google metric, and search positions are a one-time snapshot. Live Google ratings were not confirmed. Full detail across every finding sits in the other tabs of this report. Prepared by Hizmedia for Mathew Hawkes, Hawkes Physiotherapy.</p>
        </div>

      </div>

      <footer className="mr-footer">
        <div className="wrap">
          <img className="mr-footer-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
          <div className="mr-footer-text">
            <div className="mr-footer-tagline">Market research &amp; audit, prepared by Hizmedia</div>
            <div className="mr-footer-copy">© 2026 Hizmedia. Findings based on live data pulled December 2026.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
