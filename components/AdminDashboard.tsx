"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";
import { ACCESS_LOG, INBOX, PATIENTS, SCHEDULE, TODAY, VIDEO_QUEUE } from "@/lib/portal-demo";

type Tab = "today" | "video" | "messages" | "patients" | "youtube" | "services" | "access" | "settings";

const NAV: { key: Tab; label: string; group: string }[] = [
  { key: "today", label: "Today", group: "Clinic" },
  { key: "video", label: "Online physio", group: "Clinic" },
  { key: "messages", label: "Messages", group: "Clinic" },
  { key: "patients", label: "Patients", group: "Clinic" },
  { key: "youtube", label: "YouTube to blog", group: "Website" },
  { key: "services", label: "Services & prices", group: "Website" },
  { key: "access", label: "Access log", group: "Admin" },
  { key: "settings", label: "Settings", group: "Admin" },
];

const STATUS: Record<string, string> = {
  Arrived: "border-pitch bg-pitch/15 text-[#22654f]",
  "In session": "border-gold bg-gold/10 text-accent",
  Booked: "border-border bg-secondary text-muted",
  Published: "border-pitch bg-pitch/15 text-[#22654f]",
  "Draft ready": "border-gold bg-gold/10 text-accent",
  Skipped: "border-border bg-secondary text-muted",
};

function Pill({ s }: { s: string }) {
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 font-sans text-[11px] font-bold ${STATUS[s] ?? "border-border text-muted"}`}>{s}</span>;
}

function Panel({ title, action, children, flush }: { title: string; action?: React.ReactNode; children: React.ReactNode; flush?: boolean }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-background">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
        <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{title}</h3>
        {action}
      </div>
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  );
}

const th = "px-5 py-3 text-left font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-muted";
const td = "px-5 py-3 font-sans text-sm text-foreground";
const cta = "cursor-pointer rounded-full bg-gold px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.06em] text-on-dark hover:bg-[#a8355a]";

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("today");
  const [fees, setFees] = useState(() =>
    SERVICES.flatMap((s) => s.options.map((o) => ({ key: `${s.slug}:${o.id}`, service: s.title, name: o.name, price: o.price })))
  );
  const [editing, setEditing] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const [videos, setVideos] = useState(VIDEO_QUEUE);
  const [preview, setPreview] = useState<string | null>("v1");

  const online = SCHEDULE.filter((s) => s.where === "Online");
  const drafts = videos.filter((v) => v.status === "Draft ready").length;
  const current = videos.find((v) => v.id === preview);

  return (
    <div className="grid min-h-[calc(100vh-73px)] min-[1000px]:grid-cols-[240px_1fr]">
      {/* SIDEBAR */}
      <aside className="track-stripes bg-primary px-3 py-6 text-on-dark">
        {["Clinic", "Website", "Admin"].map((g) => (
          <div key={g} className="mb-5">
            <p className="px-3 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-energy">{g}</p>
            <nav className="mt-2 flex flex-wrap gap-1 min-[1000px]:flex-col">
              {NAV.filter((n) => n.group === g).map((n) => (
                <button
                  key={n.key}
                  type="button"
                  onClick={() => setTab(n.key)}
                  aria-current={tab === n.key ? "page" : undefined}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-full px-3 py-2 text-left font-sans text-sm transition-colors duration-200 ${
                    tab === n.key ? "bg-on-dark/15 font-bold text-on-dark" : "text-on-dark/75 hover:text-on-dark"
                  }`}
                >
                  {n.label}
                  {n.key === "youtube" && drafts > 0 && <span className="rounded-full bg-energy px-1.5 font-sans text-[10px] font-bold text-primary">{drafts}</span>}
                  {n.key === "messages" && <span className="rounded-full bg-energy px-1.5 font-sans text-[10px] font-bold text-primary">{INBOX.filter((m) => m.unread).length}</span>}
                </button>
              ))}
            </nav>
          </div>
        ))}
      </aside>

      <div className="min-w-0 space-y-6 bg-surface px-6 py-8 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-accent">{TODAY}</p>
            <h1 className="mt-1 font-display text-4xl font-bold uppercase italic text-foreground">{NAV.find((n) => n.key === tab)?.label}</h1>
          </div>
          <p className="font-sans text-xs text-muted">Signed in as Reception · Talke clinic</p>
        </div>

        {/* TODAY */}
        {tab === "today" && (
          <>
            <div className="grid gap-4 sm:grid-cols-4">
              {[
                ["Appointments today", SCHEDULE.length],
                ["Online sessions", online.length],
                ["New video drafts", drafts],
                ["Unread messages", INBOX.filter((m) => m.unread).length],
              ].map(([k, v]) => (
                <div key={k} className="rounded-3xl border border-border bg-background p-5">
                  <p className="font-display text-5xl font-bold text-foreground">{v}</p>
                  <p className="mt-1 font-sans text-xs font-bold uppercase tracking-[0.12em] text-muted">{k}</p>
                </div>
              ))}
            </div>
            <Panel title="Diary · both clinics" flush action={<a href="#" className={cta}>New booking</a>}>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px]">
                  <thead className="border-b border-border bg-secondary"><tr><th className={th}>Time</th><th className={th}>Patient</th><th className={th}>Appointment</th><th className={th}>With</th><th className={th}>Where</th><th className={th}>Status</th></tr></thead>
                  <tbody className="divide-y divide-border">
                    {SCHEDULE.map((s) => (
                      <tr key={s.time + s.patient}>
                        <td className={`${td} font-bold`}>{s.time}</td><td className={td}>{s.patient}</td><td className={td}>{s.service}</td>
                        <td className={td}>{s.who}</td><td className={td}>{s.where}</td><td className={td}><Pill s={s.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </>
        )}

        {/* ONLINE PHYSIO */}
        {tab === "video" && (
          <Panel title="Today's online sessions">
            <ul className="divide-y divide-border">
              {online.map((v) => (
                <li key={v.time} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-sans text-sm font-bold text-foreground">{v.time} · {v.patient}</p>
                    <p className="font-sans text-sm text-muted">{v.service} · {v.who}</p>
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className={cta}>Start call</a>
                    <a href="#" className="rounded-full border border-border px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground hover:border-primary">Message patient</a>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 font-sans text-xs text-muted">
              Calls are created in Matt&apos;s own calendar, so booked times never clash with clinic sessions or home visits. Patients get the link by email and in their account, with reminders. No Skype or FaceTime.
            </p>
          </Panel>
        )}

        {/* MESSAGES */}
        {tab === "messages" && (
          <Panel title="Inbox" flush>
            <ul className="divide-y divide-border">
              {INBOX.map((m) => (
                <li key={m.subject} className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-sans text-sm font-bold text-foreground">
                      {m.unread && <span className="h-2 w-2 rounded-full bg-gold" />}{m.patient} · {m.subject}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-sm text-muted">{m.preview}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-xs text-muted">{m.time}</p>
                    <p className="font-sans text-xs text-accent">{m.assigned}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="border-t border-border px-5 py-3 font-sans text-xs text-muted">
              Replaces texts to the clinic mobile, the Gmail inbox and social media DMs: every conversation is kept with the patient&apos;s record.
            </p>
          </Panel>
        )}

        {/* PATIENTS */}
        {tab === "patients" && (
          <Panel title="Patients" flush action={<input placeholder="Search by name or ID" className="rounded-full border border-border bg-background px-3 py-1.5 font-sans text-xs outline-none focus:border-primary" aria-label="Search patients" />}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead className="border-b border-border bg-secondary"><tr><th className={th}>Name</th><th className={th}>Patient ID</th><th className={th}>Clinician</th><th className={th}>Last visit</th><th className={th}>Next</th></tr></thead>
                <tbody className="divide-y divide-border">
                  {PATIENTS.map((p) => (
                    <tr key={p.id}><td className={`${td} font-bold`}>{p.name}</td><td className={td}>{p.id}</td><td className={td}>{p.clinician}</td><td className={td}>{p.last}</td><td className={td}>{p.next}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        )}

        {/* YOUTUBE TO BLOG */}
        {tab === "youtube" && (
          <>
            <Panel title="New uploads from your channels" flush action={<span className="font-sans text-xs text-muted">Checked every hour</span>}>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px]">
                  <thead className="border-b border-border bg-secondary"><tr><th className={th}>Video</th><th className={th}>Channel</th><th className={th}>Uploaded</th><th className={th}>Status</th><th className={th}></th></tr></thead>
                  <tbody className="divide-y divide-border">
                    {videos.map((v) => (
                      <tr key={v.id} className={preview === v.id ? "bg-gold/5" : ""}>
                        <td className={`${td} font-bold`}>{v.title}</td>
                        <td className={td}>{v.channel}</td>
                        <td className={td}>{v.published}</td>
                        <td className={td}><Pill s={v.status} /></td>
                        <td className={`${td} text-right`}>
                          {v.status !== "Skipped" && (
                            <button type="button" onClick={() => setPreview(v.id)} className="cursor-pointer font-sans text-xs font-bold text-accent hover:text-foreground">
                              {v.status === "Published" ? "View" : "Review draft"}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-border px-5 py-3 font-sans text-xs text-muted">
                Real titles from your two channels. Rules decide what becomes a post: physio videos always, mountain biking videos only when tagged #physio. Shorts are skipped.
              </p>
            </Panel>

            {current && (
              <div className="grid gap-6 min-[1100px]:grid-cols-[1.2fr_1fr]">
                <Panel title="Draft article, written from the video">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{current.channel} · {current.published}</p>
                  <h2 className="mt-1 font-display text-3xl font-bold uppercase italic text-foreground">{current.title}</h2>
                  <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-primary">
                    <div className="track-stripes flex h-full items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-on-dark">
                        <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                      </span>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 font-sans text-sm text-foreground">
                    <li><b>Summary</b> · plain-English intro written from the transcript, for you to check</li>
                    <li><b>Chapters</b> · timestamps pulled from the video, linked to each moment</li>
                    <li><b>Full transcript</b> · {current.words ? `${current.words} words` : "pending"} of searchable text, so Google can read what you say</li>
                    <li><b>Related exercises</b> · links to matching videos in your exercise library</li>
                    <li><b>Book button</b> · to the service the video is about</li>
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <p className="font-sans text-xs text-muted">Nothing publishes without your say-so. Edit anything first.</p>
                    {current.status === "Published" ? (
                      <Pill s="Published" />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setVideos((all) => all.map((v) => (v.id === current.id ? { ...v, status: "Published" } : v)))}
                        className={cta}
                      >
                        Publish to the blog
                      </button>
                    )}
                  </div>
                </Panel>
                <Panel title="How Google will show it">
                  <div className="rounded-2xl border border-border bg-white p-4">
                    <p className="font-[Arial] text-xs text-[#4d5156]">hawkesphysiotherapy.co.uk › blog › {current.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}</p>
                    <p className="mt-1 font-[Arial] text-lg leading-snug text-[#1a0dab]">{current.title} | Hawkes Physiotherapy</p>
                    <p className="mt-1 font-[Arial] text-[13px] leading-relaxed text-[#4d5156]">
                      Video and full guide from Stoke-on-Trent physiotherapist Mathew Hawkes, with step-by-step instructions and the exercises to try next.
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2 font-sans text-xs text-muted">
                    <li>VideoObject, Article and author (Physiotherapist) structured data added automatically</li>
                    <li>Video thumbnail, upload date and length sent to Google for video results</li>
                    <li>Shared to the newsletter list if you tick &quot;email subscribers&quot;</li>
                  </ul>
                </Panel>
              </div>
            )}
          </>
        )}

        {/* SERVICES & PRICES (CMS) */}
        {tab === "services" && (
          <Panel
            title="Services & prices"
            flush
            action={
              <button type="button" onClick={() => setPublished(true)} className={cta}>
                {published ? "Published" : "Publish changes"}
              </button>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead className="border-b border-border bg-secondary"><tr><th className={th}>Service</th><th className={th}>Appointment</th><th className={th}>Price</th><th className={th}></th></tr></thead>
                <tbody className="divide-y divide-border">
                  {fees.map((f) => (
                    <tr key={f.key} className={editing === f.key ? "bg-gold/5" : ""}>
                      <td className={td}>{f.service}</td><td className={td}>{f.name}</td>
                      <td className={td}>
                        {editing === f.key ? (
                          <input
                            autoFocus
                            value={f.price}
                            aria-label={`Price for ${f.name}`}
                            onChange={(e) => { setPublished(false); setFees((all) => all.map((x) => (x.key === f.key ? { ...x, price: e.target.value } : x))); }}
                            className="w-32 rounded-full border border-primary bg-background px-3 py-1 font-sans text-sm outline-none"
                          />
                        ) : (
                          <span className="font-bold">{f.price}</span>
                        )}
                      </td>
                      <td className={`${td} text-right`}>
                        <button type="button" onClick={() => setEditing(editing === f.key ? null : f.key)} className="cursor-pointer font-sans text-xs font-bold text-accent hover:text-foreground">
                          {editing === f.key ? "Done" : "Edit"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-border px-5 py-3 font-sans text-xs text-muted">
              Publishing updates the service pages, the booking panels, the prices page and Google&apos;s structured data together. Demo: changes reset on reload.
            </p>
          </Panel>
        )}

        {/* ACCESS LOG */}
        {tab === "access" && (
          <Panel title="Who viewed or changed patient records" flush>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="border-b border-border bg-secondary"><tr><th className={th}>Staff member</th><th className={th}>Action</th><th className={th}>Patient</th><th className={th}>When</th></tr></thead>
                <tbody className="divide-y divide-border">
                  {ACCESS_LOG.map((a, i) => (
                    <tr key={i}><td className={`${td} font-bold`}>{a.who}</td><td className={td}>{a.action}</td><td className={td}>{a.patient}</td><td className={`${td} text-muted`}>{a.time}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <div className="grid gap-6 min-[800px]:grid-cols-2">
            <Panel title="Opening hours · Talke">
              <dl className="space-y-2 font-sans text-sm">
                {[["Monday to Wednesday", "9:30 to 20:30"], ["Thursday", "9:00 to 20:30"], ["Friday", "9:30 to 20:30"], ["Saturday and Sunday", "Closed"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-border pb-2"><dt className="text-muted">{k}</dt><dd className="text-right text-foreground">{v}</dd></div>
                ))}
              </dl>
            </Panel>
            <Panel title="Opening hours · Stoke (Samien Fitness)">
              <dl className="space-y-2 font-sans text-sm">
                {[["Monday", "18:30 to 20:30"], ["Wednesday", "8:00 to 10:30 and 17:30 to 20:30"], ["Friday", "7:30 to 11:00"], ["Saturday", "10:00 to 14:00"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-border pb-2"><dt className="text-muted">{k}</dt><dd className="text-right text-foreground">{v}</dd></div>
                ))}
              </dl>
            </Panel>
            <Panel title="Calendars and channels">
              <ul className="space-y-2 font-sans text-sm">
                <li className="flex justify-between"><span className="text-foreground">Mathew Hawkes</span><span className="text-accent">Calendar connected</span></li>
                <li className="flex justify-between"><span className="text-foreground">Jo Hawkes</span><span className="text-accent">Calendar connected</span></li>
                <li className="flex justify-between"><span className="text-foreground">YouTube: Hawkes Physiotherapy</span><span className="text-accent">Watching</span></li>
                <li className="flex justify-between"><span className="text-foreground">YouTube: The Mountain Biking Physio</span><span className="text-accent">Tagged only</span></li>
              </ul>
            </Panel>
            <Panel title="Security">
              <ul className="space-y-2 font-sans text-sm text-foreground">
                <li>Two-step sign-in required for all staff</li>
                <li>Patient notes and files stored encrypted</li>
                <li>Every record view and change written to the access log</li>
              </ul>
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}
