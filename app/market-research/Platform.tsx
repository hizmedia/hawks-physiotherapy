"use client";

import { useState } from "react";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./platform.css";

// Hawkes Physiotherapy's brand type: Inter in place of the site's Nimbus Sans, and
// Barlow Condensed for the bold condensed capitals used on the clinic's YouTube thumbnails.
const ncSans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-nc-sans" });
const ncSerif = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--font-nc-serif" });

const LOCATIONS = [
  { id: "talke", name: "Talke clinic", addr: "113 Chester Road, ST7 1SB" },
  { id: "stoke", name: "Stoke clinic", addr: "Samien Fitness, 38 Yeaman Street, ST4 4AP" },
] as const;

// Prices exactly as published on hawkesphysiotherapy.co.uk/pricing (December 2026).
const SERVICES = [
  { id: "pia", name: "Physio initial assessment, 45 min", price: "£45", online: true },
  { id: "pfu", name: "Physio follow-up, 30 min", price: "£45", online: true },
  { id: "m30", name: "Sports massage, 30 min", price: "£25", online: false },
  { id: "m45", name: "Sports massage, 45 min", price: "£35", online: false },
  { id: "bio", name: "Biomechanical assessment, 60 min", price: "£100", online: false },
] as const;

const DAYS = [
  { id: "thu", d: "Thu", n: "3", m: "Dec" },
  { id: "fri", d: "Fri", n: "4", m: "Dec" },
  { id: "sat", d: "Sat", n: "5", m: "Dec" },
  { id: "mon", d: "Mon", n: "7", m: "Dec" },
  { id: "tue", d: "Tue", n: "8", m: "Dec" },
] as const;

const SLOTS: Record<string, string[]> = {
  thu: ["09:30", "12:00", "17:30", "19:00"],
  fri: ["07:30", "09:00", "16:30", "18:45"],
  sat: ["10:00", "11:15", "12:30"],
  mon: ["10:30", "13:00", "18:30", "19:30"],
  tue: ["09:30", "14:15", "17:00", "20:00"],
};

function BookingWidget() {
  const [loc, setLoc] = useState<string>("talke");
  const [mode, setMode] = useState<"clinic" | "online">("clinic");
  const [svc, setSvc] = useState<string>("pia");
  const [day, setDay] = useState<string>("thu");
  const [slot, setSlot] = useState<string>("17:30");
  const [booked, setBooked] = useState(false);

  const service = SERVICES.find((s) => s.id === svc)!;
  const location = LOCATIONS.find((l) => l.id === loc)!;
  const dayObj = DAYS.find((d) => d.id === day)!;
  const who = svc.startsWith("m") ? "Jo Hawkes" : "Mathew Hawkes";
  const reset = () => setBooked(false);

  return (
    <div className="nc-booking">
      <div className="nc-booking-head">
        <div className="nc-kicker">Book online</div>
        <h4 className="nc-serif">Pick a time. <em>Done in a minute.</em></h4>
      </div>

      <div className="nc-step">
        <div className="nc-step-label"><span>01</span> Where would you like to be seen?</div>
        <div className="nc-seg" role="group" aria-label="Appointment format">
          <button type="button" className={mode === "clinic" ? "on" : ""} onClick={() => { setMode("clinic"); reset(); }}>In clinic</button>
          <button type="button" className={mode === "online" ? "on" : ""} onClick={() => { setMode("online"); reset(); if (!SERVICES.find((s) => s.id === svc)?.online) setSvc("pia"); }}>Online physio</button>
        </div>
        {mode === "clinic" && (
          <div className="nc-locs">
            {LOCATIONS.map((l) => (
              <button type="button" key={l.id} className={`nc-loc${loc === l.id ? " on" : ""}`} onClick={() => { setLoc(l.id); reset(); }}>
                <span className="nc-loc-name">{l.name}</span>
                <span className="nc-loc-addr">{l.addr}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="nc-step">
        <div className="nc-step-label"><span>02</span> Treatment</div>
        <div className="nc-svc-list">
          {SERVICES.filter((s) => mode === "clinic" || s.online).map((s) => (
            <button type="button" key={s.id} className={`nc-svc${svc === s.id ? " on" : ""}`} onClick={() => { setSvc(s.id); reset(); }}>
              <span>{s.name}</span><b>{s.price}</b>
            </button>
          ))}
        </div>
      </div>

      <div className="nc-step">
        <div className="nc-step-label"><span>03</span> Day and time · with {who}</div>
        <div className="nc-days">
          {DAYS.map((d) => (
            <button type="button" key={d.id} className={`nc-day${day === d.id ? " on" : ""}`} onClick={() => { setDay(d.id); setSlot(SLOTS[d.id][0]); reset(); }}>
              <span>{d.d}</span><b>{d.n}</b><span>{d.m}</span>
            </button>
          ))}
        </div>
        <div className="nc-slots">
          {SLOTS[day].map((t) => (
            <button type="button" key={t} className={`nc-slot${slot === t ? " on" : ""}`} onClick={() => { setSlot(t); reset(); }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="nc-summary">
        <div>
          <div className="nc-summary-line">{service.name} · {who}</div>
          <div className="nc-summary-sub">
            {dayObj.d} {dayObj.n} {dayObj.m}, {slot} · {mode === "online" ? "Secure video link" : location.name}
          </div>
        </div>
        <div className="nc-summary-price">{service.price}</div>
      </div>
      <button type="button" className={`nc-btn nc-btn-full${booked ? " done" : ""}`} onClick={() => setBooked(true)}>
        {booked ? "Booked. Confirmation sent by email" : "Confirm booking"}
      </button>
      <p className="nc-fine">Sample availability for illustration. In the live system, times come straight from Matt&apos;s and Jo&apos;s calendars, so nothing is double booked, and insurance patients add their policy details.</p>
    </div>
  );
}

export default function Platform() {
  return (
    <div className={`nc-root ${ncSans.variable} ${ncSerif.variable}`}>
      {/* ---------- BEFORE / AFTER: HOMEPAGE ---------- */}
      <section style={{ borderTop: "none" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Current site vs. the Hizmedia platform</div>
            <h2>The same clinic, with booking, video and your YouTube channel working together.</h2>
            <p>Everything on this tab uses Hawkes Physiotherapy&apos;s own photos, logo, navy and raspberry, taken from the current site. These are working examples of what we would build, not final designs.</p>
          </div>

          <div className="nc-compare">
            <div className="nc-panel nc-before">
              <div className="nc-panel-tag">Today · hawkesphysiotherapy.co.uk</div>
              <div className="nc-browser">
                <div className="nc-browser-bar"><i /><i /><i /><span>hawkesphysiotherapy.co.uk</span></div>
                <div className="nc-before-body">
                  <div className="nc-before-h1">Physio</div>
                  <div className="nc-before-h1">Sports Massage</div>
                  <div className="nc-before-h1">Acupuncture</div>
                  <div className="nc-before-h2 dim">Rated 5 stars on Google…</div>
                  <div className="nc-before-btn">Click here to book <span>→ an enquiry form</span></div>
                </div>
              </div>
              <ul className="nc-facts">
                <li><b>13.4s and 14.1s</b> before the first byte on the first visit to /acupuncture/ and /pricing/ (0.6 to 1.8s once cached)</li>
                <li><b>28</b> scripts and <b>48</b> stylesheets load on the homepage</li>
                <li><b>Three H1 headings</b> on the homepage: &quot;Physio&quot;, &quot;Sports Massage&quot;, &quot;Acupuncture&quot;</li>
                <li><b>No online booking</b>: &quot;The easiest way to book an appointment is over the phone&quot;</li>
                <li><b>Online physio</b> still described as running over &quot;Skype and FaceTime&quot;</li>
              </ul>
            </div>

            <div className="nc-panel nc-after">
              <div className="nc-panel-tag gold">After · Hizmedia platform</div>
              <div className="nc-hero" style={{ backgroundImage: "url(/hawkes/physio-treatment.jpg)" }}>
                <div className="nc-hero-shade" />
                <div className="nc-hero-nav">
                  <img src="/hawkes/logo.png" alt="Hawkes Physiotherapy" className="nc-wordmark" />
                  <div className="nc-hero-links"><span>Treatments</span><span>Prices</span><span>Exercises</span><span>Blog</span><span className="nc-hero-acc">My account</span></div>
                </div>
                <div className="nc-hero-copy">
                  <div className="nc-kicker light">Physio &amp; sports massage · Talke &amp; Stoke-on-Trent</div>
                  <h3 className="nc-serif">Back in the game, <em>faster.</em></h3>
                  <div className="nc-hero-ctas">
                    <span className="nc-btn">Book online</span>
                    <span className="nc-btn ghost">Online physio</span>
                  </div>
                  <div className="nc-hero-trust">HCPC-registered physio · Physio from £45 · Evenings six days a week</div>
                </div>
              </div>
              <ul className="nc-facts gold">
                <li><b>Under 0.8s</b> first byte target, server-rendered pages</li>
                <li><b>Book, pay, video and message</b> on your own site, 24 hours a day</li>
                <li><b>One heading per page</b>, written for patients first</li>
                <li><b>Every YouTube upload</b> becomes a full blog post with transcript and video schema</li>
                <li><b>Prices, hours and services</b> edited once in your CMS, updated everywhere</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SYSTEM MAP ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">How the pieces connect</div>
            <h2>From seven separate channels to one patient record.</h2>
            <p>Today a patient can reach you by landline, mobile, text, Gmail, an enquiry form or social media, and online physio runs on someone else&apos;s app. After the rebuild, each step stays on one platform and is saved to one record.</p>
          </div>

          <div className="nc-map">
            <div className="nc-map-col">
              <div className="nc-map-title">Today</div>
              <div className="nc-node"><b>WordPress + Elementor</b><span>Website and enquiry form, managed and hosted by a third party</span></div>
              <div className="nc-node"><b>Landline</b><span>01782 771861, &quot;the easiest way to book&quot;</span></div>
              <div className="nc-node"><b>Mobile, calls and texts</b><span>07866 195914</span></div>
              <div className="nc-node"><b>Gmail</b><span>mathewhawkesphysiotherapy@gmail.com</span></div>
              <div className="nc-node"><b>Social media messages</b><span>&quot;book via text, email or social media&quot;</span></div>
              <div className="nc-node"><b>Skype or FaceTime</b><span>Online physio, as described on the site</span></div>
              <div className="nc-node"><b>YouTube, two channels</b><span>Videos copied to the blog by hand; last post January 2025</span></div>
            </div>
            <div className="nc-map-arrow" aria-hidden="true"><span>→</span></div>
            <div className="nc-map-col after">
              <div className="nc-map-title">With Hizmedia</div>
              <div className="nc-hub">
                <img src="/hawkes/logo.png" alt="" className="nc-wordmark dark" />
                <div className="nc-hub-sub">One platform, on hawkesphysiotherapy.co.uk</div>
                <div className="nc-hub-grid">
                  <span>Website and CMS</span>
                  <span>Online booking</span>
                  <span>Online physio (video)</span>
                  <span>Secure messaging</span>
                  <span>Payments</span>
                  <span>Patient account</span>
                  <span>Exercise programmes</span>
                  <span>YouTube to blog</span>
                </div>
                <div className="nc-hub-foot">Every booking, call, message and exercise programme saved to the patient&apos;s record, with a log of which staff member viewed it</div>
              </div>
            </div>
          </div>

          <table className="data nc-journey">
            <thead>
              <tr><th>Patient step</th><th>Today</th><th>With the Hizmedia platform</th></tr>
            </thead>
            <tbody>
              <tr><td>Find the right treatment</td><td>Service pages exist, but the homepage has three H1s and no priced Book button</td><td>A service page per treatment, with the price, what to expect and a Book button</td></tr>
              <tr><td>Choose a time</td><td>Phone, text, email, social media or an enquiry form, then wait for a reply</td><td>Live slots at Talke or Stoke from Matt&apos;s and Jo&apos;s calendars, any time of day</td></tr>
              <tr><td>Online physio</td><td>Arranged by phone; the site says it runs on Skype or FaceTime</td><td>&quot;Online physio&quot; in the booking panel, a secure browser link by email and in the account, with reminders</td></tr>
              <tr><td>Reschedule</td><td>Call or text the clinic</td><td>One click in the account; the calendar updates itself</td></tr>
              <tr><td>Home exercises</td><td>Patient searches the 394-video library</td><td>Their own programme in the account, each exercise linked to its video, ticked off day by day</td></tr>
              <tr><td>Follow-up question</td><td>Text to a mobile, Gmail or a social media DM</td><td>Secure message thread, saved to the patient&apos;s record</td></tr>
              <tr><td>New YouTube video</td><td>Copied into a blog post by hand, usually as a video and one sentence</td><td>Arrives in the CMS as a full draft article: summary, transcript, chapters, video schema</td></tr>
              <tr><td>Staff change a price or hours</td><td>Edit Elementor pages; prices appear on the pricing page and every service page</td><td>Change it once in the CMS; every page and Google&apos;s data update together</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- YOUTUBE TO BLOG ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Your YouTube channel, working for your website</div>
            <h2>Every upload becomes a blog post, automatically.</h2>
            <p>You already film more than most clinics write: 7.1k subscribers on Hawkes Physiotherapy, 40 videos on The Mountain Biking Physio, and 394 exercise videos on the site. Today most video posts are an embed and one or two sentences, so Google has almost nothing to read. The platform watches your channels and turns each new video into a full article for you to check and publish.</p>
          </div>

          <div className="nc-pipe">
            <div className="nc-pipe-card">
              <div className="nc-pipe-step">01 · You upload</div>
              <div className="nc-pipe-thumb" style={{ backgroundImage: "url(/hawkes/exercise-video.jpg)" }} />
              <div className="nc-pipe-title">Foot strengthening exercises</div>
              <div className="nc-pipe-meta">Hawkes Physiotherapy · uploaded 4 May 2026 · real video from your channel</div>
            </div>
            <div className="nc-pipe-arrow" aria-hidden="true">→</div>
            <div className="nc-pipe-card dark nc-stripes">
              <div className="nc-pipe-step">02 · The platform drafts the post</div>
              <span className="nc-pipe-tag">Within the hour</span>
              <ul className="nc-pipe-list">
                <li>Plain-English summary written from the video&apos;s transcript</li>
                <li>Full transcript and chapter timestamps, so Google can read what you say</li>
                <li>VideoObject and Article schema, with you named as the physiotherapist</li>
                <li>Links to matching exercises in your library and a Book button for the right treatment</li>
                <li>Rules you set: physio videos always, mountain biking only when tagged #physio, Shorts skipped</li>
              </ul>
            </div>
            <div className="nc-pipe-arrow" aria-hidden="true">→</div>
            <div className="nc-pipe-card">
              <div className="nc-pipe-step">03 · You check and publish</div>
              <div className="nc-pipe-serp">
                <div className="nc-serp-url">hawkesphysiotherapy.co.uk › blog › foot-strengthening-exercises</div>
                <div className="nc-serp-title">Foot Strengthening Exercises | Hawkes Physiotherapy</div>
                <div className="nc-serp-desc">Video and step-by-step guide from Stoke-on-Trent physiotherapist Mathew Hawkes, with the exercises to try next.</div>
              </div>
              <div className="nc-pipe-meta">Nothing goes live without your say-so. Optional: email it to your newsletter list in the same click.</div>
            </div>
          </div>
          <div className="scope-note">To confirm at scoping: which of your two channels feed the blog, whether the 20-plus older video posts get rewritten from their transcripts, and whether summaries are written by you or drafted for you to edit.</div>
        </div>
      </section>

      {/* ---------- EXAMPLE COMPONENTS ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Example components, in your brand</div>
            <h2>What your patients would actually see.</h2>
            <p>Try the booking panel: it responds as the real one would. The prices shown are the ones published on your site today.</p>
          </div>

          <div className="nc-showcase">
            <div className="nc-frame nc-frame-booking">
              <div className="nc-frame-label">Online booking · replaces phone, text and enquiry form</div>
              <BookingWidget />
            </div>

            <div className="nc-stack">
              <div className="nc-frame">
                <div className="nc-frame-label">Online physio · replaces Skype and FaceTime</div>
                <div className="nc-video" style={{ backgroundImage: "url(/hawkes/mathew-hawkes.jpg)" }}>
                  <div className="nc-video-shade" />
                  <div className="nc-video-top"><span className="nc-live"><i />Ready to join</span><span>Starts in 4 min</span></div>
                  <div className="nc-video-body">
                    <div className="nc-kicker light">Your online physio session</div>
                    <div className="nc-serif nc-video-title">Mathew Hawkes</div>
                    <div className="nc-video-meta">Thursday 3 December · 18:30 · 30 minutes</div>
                    <div className="nc-video-ctas">
                      <span className="nc-btn">Join securely</span>
                      <span className="nc-btn ghost">Reschedule</span>
                    </div>
                    <div className="nc-video-fine">Opens in your browser. No app to download.</div>
                  </div>
                </div>
              </div>

              <div className="nc-frame">
                <div className="nc-frame-label">Secure messages · replaces texts, Gmail and DMs</div>
                <div className="nc-thread">
                  <div className="nc-thread-head">
                    <div><b>Knee after Sunday&apos;s run</b><span>Conversation with Hawkes Physiotherapy</span></div>
                    <span className="nc-lock">Secure</span>
                  </div>
                  <div className="nc-msg me">
                    <p>Did a gentle 3k on Sunday. Knee was fine but a bit achy on the stairs. Should I keep going?</p>
                    <span>You · 08:12</span>
                  </div>
                  <div className="nc-msg them">
                    <p>Normal at this stage. Keep runs to 3k this week and add the calf raises on rest days. I&apos;ve updated your programme.</p>
                    <span>Mathew Hawkes · 12:40</span>
                  </div>
                  <div className="nc-doc"><span className="nc-doc-ico">PDF</span><div><b>Knee rehab: phase 2</b><span>Updated programme · 4 exercise videos</span></div></div>
                  <div className="nc-reply"><span>Write a reply…</span><span className="nc-btn small">Send</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="nc-showcase two">
            <div className="nc-frame">
              <div className="nc-frame-label">Patient account · sample patient</div>
              <div className="nc-account">
                <div className="nc-account-side" style={{ backgroundImage: "url(/hawkes/knee-assessment.jpg)" }}>
                  <div className="nc-account-shade" />
                  <img src="/hawkes/logo.png" alt="" className="nc-wordmark" />
                </div>
                <div className="nc-account-main">
                  <div className="nc-kicker">Evening</div>
                  <div className="nc-serif nc-account-name">Daniel</div>
                  <div className="nc-acc-card">
                    <div className="nc-acc-label">Next appointment</div>
                    <b>Physio follow-up · Mathew Hawkes</b>
                    <span>Thursday 3 December, 18:30 · Online</span>
                  </div>
                  <div className="nc-acc-row"><span>My exercises</span><b>37 of 56 sessions done</b></div>
                  <div className="nc-acc-row"><span>Pain on the stairs</span><b>6 → 3 out of 10</b></div>
                  <div className="nc-acc-row"><span>Messages</span><b>1 new reply</b></div>
                  <div className="nc-acc-row"><span>Payments</span><b>£45 paid · Receipt</b></div>
                </div>
              </div>
            </div>

            <div className="nc-frame">
              <div className="nc-frame-label">Hizmedia CMS · staff view</div>
              <div className="nc-cms">
                <div className="nc-cms-side">
                  <div className="nc-cms-brand">Staff portal</div>
                  <span>Today</span><span>Bookings</span><span>Online physio</span><span>Messages</span><span>Patients</span><span className="on">Services &amp; prices</span><span>YouTube to blog</span><span>Pages</span><span>Access log</span><span>Settings</span>
                </div>
                <div className="nc-cms-main">
                  <div className="nc-cms-title">Services &amp; prices</div>
                  <div className="nc-cms-row active"><span>Physio initial assessment</span><b>£45</b><em>Editing</em></div>
                  <div className="nc-cms-row"><span>Physio home visit</span><b>£75</b><em>Edit</em></div>
                  <div className="nc-cms-row"><span>Sports massage, 45 min</span><b>£35</b><em>Edit</em></div>
                  <div className="nc-cms-row"><span>Biomechanical assessment</span><b>£100</b><em>Edit</em></div>
                  <div className="nc-cms-serp">
                    <div className="nc-serp-label">How Google will show it</div>
                    <div className="nc-serp-url">hawkesphysiotherapy.co.uk › physiotherapy</div>
                    <div className="nc-serp-title">Physiotherapy in Talke &amp; Stoke-on-Trent from £45 | Hawkes</div>
                    <div className="nc-serp-desc">HCPC-registered physio for back pain, neck pain, sciatica and sports injuries. No waiting list, evenings six days a week. Book online.</div>
                  </div>
                  <div className="nc-cms-actions"><span className="nc-btn small ghost-dark">Preview</span><span className="nc-btn small">Publish</span></div>
                  <div className="nc-cms-note">Publishing updates the prices page, every service page, the booking panel and the clinic&apos;s structured data together.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PROOF: LONGTON ---------- */}
      <section style={{ borderBottom: "none" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Already built and running, down the road</div>
            <h2>This is the platform we built for Longton Pharmacy, adapted for a physio clinic.</h2>
            <p>Longton Pharmacy, also in Stoke-on-Trent, runs its site, staff portal and CMS on a system we built and maintain. For Hawkes Physiotherapy the same core is reworked around two clinics, online physio, exercise programmes and your YouTube channel, with a sporty front end in your brand.</p>
          </div>
          <div className="nc-proof">
            <div className="nc-proof-img" style={{ backgroundImage: "url(/hawkes/sports-massage.jpg)" }} />
            <ul className="fix-list in-view nc-proof-list">
              <li>Video calls booked against each clinician&apos;s real Google Calendar availability, with Meet links, rescheduling, cancellation and reminder emails built in</li>
              <li>Secure message threads attached to the patient&apos;s record, answerable from any booking or patient page in the staff portal</li>
              <li>Patient accounts with optional two-step sign-in, documents and payment history; staff sign in with a one-time code every time</li>
              <li>An access log recording which staff member viewed or changed each patient record</li>
              <li>Staff edit opening hours, contact details, prices and the catalogue themselves, without a developer</li>
              <li>Email marketing campaigns sent from the same portal, for newsletters and new-video announcements</li>
            </ul>
          </div>
          <div className="scope-note">To confirm at scoping: whether you keep any existing clinical notes system alongside the platform; how insurance-funded sessions are booked and invoiced; whether patients pay online, in clinic or both; and the travel area for home visits.</div>
        </div>
      </section>
    </div>
  );
}
