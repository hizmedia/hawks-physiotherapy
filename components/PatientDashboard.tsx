"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { APPOINTMENTS, DOCUMENTS, PATIENT, PAYMENTS, PROGRAMME, THREADS } from "@/lib/portal-demo";
import { PHONE } from "@/lib/services";

type Tab = "overview" | "appointments" | "programme" | "messages" | "documents" | "payments" | "profile";

const TABS: { key: Tab; label: string; count?: number }[] = [
  { key: "overview", label: "Overview" },
  { key: "appointments", label: "Appointments", count: APPOINTMENTS.upcoming.length },
  { key: "programme", label: "My exercises" },
  { key: "messages", label: "Messages", count: THREADS.filter((t) => t.unread).length },
  { key: "documents", label: "Documents" },
  { key: "payments", label: "Payments" },
  { key: "profile", label: "Profile" },
];

function Card({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-background">
      <div className="flex items-center justify-between gap-4 border-b border-border bg-secondary px-5 py-3">
        <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{title}</h3>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

const pill = "rounded-full px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.06em]";

export default function PatientDashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const [threadId, setThreadId] = useState(THREADS[0].id);
  const [threads, setThreads] = useState(THREADS);
  const [draft, setDraft] = useState("");
  const [ticks, setTicks] = useState<Record<string, boolean>>({});

  const thread = threads.find((t) => t.id === threadId)!;
  const next = APPOINTMENTS.upcoming[0];
  const doneToday = Object.values(ticks).filter(Boolean).length;
  const totalDone = PROGRAMME.exercises.reduce((n, e) => n + e.done, 0) + doneToday;
  const totalTarget = PROGRAMME.exercises.reduce((n, e) => n + e.target, 0);

  const send = () => {
    if (!draft.trim()) return;
    setThreads((ts) =>
      ts.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, { from: "you", text: draft.trim(), time: "Just now" }] } : t))
    );
    setDraft("");
  };

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-10 sm:px-10 min-[1000px]:grid-cols-[230px_1fr]">
      {/* SIDEBAR */}
      <aside>
        <p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-accent">Patient account</p>
        <p className="mt-2 font-display text-3xl font-bold uppercase text-foreground">
          {PATIENT.firstName} {PATIENT.lastName}
        </p>
        <p className="font-sans text-xs text-muted">{PATIENT.patientId} · {PATIENT.clinician}</p>
        <nav className="mt-6 flex gap-1 overflow-x-auto min-[1000px]:flex-col" aria-label="Account sections">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              aria-current={tab === t.key ? "page" : undefined}
              className={`flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left font-sans text-sm transition-colors duration-200 ${
                tab === t.key ? "bg-primary font-bold text-on-dark" : "text-muted hover:bg-secondary hover:text-foreground"
              }`}
            >
              {t.label}
              {t.count ? <span className="rounded-full bg-energy px-1.5 py-0.5 font-sans text-[10px] font-bold text-primary">{t.count}</span> : null}
            </button>
          ))}
        </nav>
        <Link href="/services/physiotherapy#book" className={`mt-6 block bg-gold text-center text-on-dark transition-colors duration-200 hover:bg-[#a8355a] ${pill}`}>
          Book an appointment
        </Link>
      </aside>

      <div className="min-w-0 space-y-6">
        {/* OVERVIEW */}
        {tab === "overview" && (
          <>
            <div className="relative overflow-hidden rounded-3xl bg-primary">
              <Image src="/clinic-images/exercise-video.jpg" alt="" fill sizes="80vw" className="object-cover opacity-35" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(37,43,76,0.96),rgba(37,43,76,0.55))]" />
              <div className="track-stripes absolute inset-0" />
              <div className="relative p-8">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-energy">Next appointment</p>
                <p className="mt-2 font-display text-4xl font-bold uppercase italic text-on-dark">{next.service}</p>
                <p className="mt-1 font-sans text-sm text-on-dark/85">
                  {next.when} · {next.who} · {next.where}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#" className={`bg-gold text-on-dark hover:bg-[#a8355a] ${pill}`}>Join video call</a>
                  <button type="button" onClick={() => setTab("appointments")} className={`cursor-pointer border-2 border-on-dark/50 text-on-dark hover:border-energy hover:text-energy ${pill}`}>
                    Reschedule
                  </button>
                </div>
                <p className="mt-3 font-sans text-xs text-on-dark/70">The join button goes live 10 minutes before your appointment. No Skype or app needed.</p>
              </div>
            </div>
            <div className="grid gap-6 min-[800px]:grid-cols-3">
              <Card title="This fortnight" action={<button type="button" onClick={() => setTab("programme")} className="cursor-pointer font-sans text-xs font-bold text-accent">Open</button>}>
                <p className="font-display text-xl font-bold uppercase text-foreground">{PROGRAMME.title}</p>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-pitch" style={{ width: `${Math.round((totalDone / totalTarget) * 100)}%` }} />
                </div>
                <p className="mt-2 font-sans text-xs text-muted">{totalDone} of {totalTarget} sessions done · pain down from 6 to 3</p>
              </Card>
              <Card title="Messages" action={<button type="button" onClick={() => setTab("messages")} className="cursor-pointer font-sans text-xs font-bold text-accent">Open</button>}>
                <p className="font-sans text-sm font-bold text-foreground">{THREADS[0].subject}</p>
                <p className="mt-1 line-clamp-2 font-sans text-sm text-muted">{THREADS[0].messages[THREADS[0].messages.length - 1].text}</p>
                <p className="mt-2 font-sans text-xs text-accent">1 new reply from {THREADS[0].with}</p>
              </Card>
              <Card title="Your clinic">
                <p className="font-sans text-sm font-bold text-foreground">{PATIENT.location}</p>
                <p className="mt-1 font-sans text-sm text-muted">113 Chester Road, Talke ST7 1SB · free parking</p>
                <p className="mt-3 font-sans text-sm text-foreground">{PHONE.display}</p>
              </Card>
            </div>
          </>
        )}

        {/* APPOINTMENTS */}
        {tab === "appointments" && (
          <>
            <Card title="Upcoming">
              <ul className="divide-y divide-border">
                {APPOINTMENTS.upcoming.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="font-sans text-sm font-bold text-foreground">{a.service}</p>
                      <p className="font-sans text-sm text-muted">{a.when} · {a.who} · {a.where}</p>
                    </div>
                    <div className="flex gap-2">
                      {a.where === "Online" && <a href="#" className={`bg-gold text-on-dark hover:bg-[#a8355a] ${pill}`}>Join</a>}
                      <a href="#" className={`border border-border text-foreground hover:border-primary ${pill}`}>Reschedule</a>
                      <a href="#" className={`border border-border text-muted hover:border-primary hover:text-foreground ${pill}`}>Cancel</a>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
            <Card title="Past">
              <ul className="divide-y divide-border">
                {APPOINTMENTS.past.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="font-sans text-sm font-bold text-foreground">{a.service}</p>
                      <p className="font-sans text-sm text-muted">{a.when} · {a.who} · {a.where}</p>
                    </div>
                    <span className="font-sans text-xs text-muted">{a.status}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </>
        )}

        {/* PROGRAMME */}
        {tab === "programme" && (
          <>
            <div className="rounded-3xl border border-border bg-background p-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-accent">Sample programme</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase italic text-foreground">{PROGRAMME.title}</h2>
              <p className="mt-1 font-sans text-sm text-muted">
                Set by {PROGRAMME.setBy} · updated {PROGRAMME.updated} · goal: {PATIENT.goal}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                {PROGRAMME.pain.map((p) => (
                  <div key={p.week} className="rounded-2xl border border-border bg-secondary px-4 py-3">
                    <p className="font-display text-3xl font-bold text-foreground">{p.score}<span className="text-base text-muted">/10</span></p>
                    <p className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-muted">Pain · w/c {p.week}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border-l-4 border-gold bg-gold/10 p-4">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent">From your physio</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-foreground">{PROGRAMME.note}</p>
                <p className="mt-3 font-script text-2xl text-foreground">Matt</p>
              </div>
            </div>
            <Card title="Today's exercises" action={<span className="font-sans text-xs font-bold text-accent">{doneToday} of {PROGRAMME.exercises.length} done today</span>}>
              <ul className="divide-y divide-border">
                {PROGRAMME.exercises.map((e) => (
                  <li key={e.name} className="grid items-center gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[auto_1.4fr_1fr_auto]">
                    <button
                      type="button"
                      aria-pressed={!!ticks[e.name]}
                      aria-label={`Mark ${e.name} as done`}
                      onClick={() => setTicks((t) => ({ ...t, [e.name]: !t[e.name] }))}
                      className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 transition-colors ${ticks[e.name] ? "border-pitch bg-pitch text-on-dark" : "border-border text-transparent hover:border-pitch"}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-4 w-4" aria-hidden><path d="M4 12.5l5 5L20 6.5" /></svg>
                    </button>
                    <div>
                      <p className="font-sans text-sm font-bold text-foreground">{e.name}</p>
                      <p className="font-sans text-xs text-muted">{e.dose} · {e.note}</p>
                    </div>
                    <div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-border">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${Math.round(((e.done + (ticks[e.name] ? 1 : 0)) / e.target) * 100)}%` }} />
                      </div>
                      <p className="mt-1.5 font-sans text-[11px] text-muted">{e.done + (ticks[e.name] ? 1 : 0)} of {e.target} days</p>
                    </div>
                    <a href={e.href} target="_blank" rel="noopener noreferrer" className={`justify-self-start border border-border text-foreground hover:border-gold hover:text-accent sm:justify-self-end ${pill}`}>
                      Watch video
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
            <p className="font-sans text-xs text-muted">Videos open the clinic&apos;s own technique pages. Ticks are saved to your record so your physio can see how the week went.</p>
          </>
        )}

        {/* MESSAGES */}
        {tab === "messages" && (
          <div className="grid overflow-hidden rounded-3xl border border-border bg-background min-[800px]:grid-cols-[260px_1fr]">
            <ul className="divide-y divide-border border-b border-border min-[800px]:border-b-0 min-[800px]:border-r">
              {threads.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => setThreadId(t.id)}
                    className={`w-full cursor-pointer px-4 py-4 text-left transition-colors ${t.id === threadId ? "bg-secondary" : "hover:bg-secondary"}`}
                  >
                    <span className="flex items-center gap-2 font-sans text-sm font-bold text-foreground">
                      {t.unread && <span className="h-2 w-2 rounded-full bg-gold" />}
                      {t.subject}
                    </span>
                    <span className="block font-sans text-xs text-muted">{t.with}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex min-h-[420px] flex-col">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <p className="font-sans text-sm font-bold text-foreground">{thread.subject}</p>
                <span className="rounded-full border border-gold/60 px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-accent">Secure</span>
              </div>
              <div className="flex-1 space-y-4 p-5">
                {thread.messages.map((m, i) => (
                  <div key={i} className={`max-w-[85%] ${m.from === "you" ? "ml-auto text-right" : ""}`}>
                    <p className={`inline-block rounded-2xl px-4 py-3 text-left font-sans text-sm leading-relaxed ${m.from === "you" ? "bg-primary text-on-dark" : "bg-secondary text-foreground"}`}>
                      {m.text}
                    </p>
                    <p className="mt-1 font-sans text-[11px] text-muted">
                      {m.from === "you" ? "You" : "by" in m ? m.by : thread.with} · {m.time}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 border-t border-border p-3">
                <label className="sr-only" htmlFor="reply">Write a reply</label>
                <input
                  id="reply"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Write a reply…"
                  className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 font-sans text-sm text-foreground outline-none focus:border-primary"
                />
                <button type="button" onClick={send} className={`cursor-pointer bg-gold text-on-dark hover:bg-[#a8355a] ${pill}`}>Send</button>
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENTS */}
        {tab === "documents" && (
          <Card title="Documents">
            <ul className="divide-y divide-border">
              {DOCUMENTS.map((d) => (
                <li key={d.name} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-primary px-1.5 py-1 font-sans text-[9px] font-bold tracking-[0.1em] text-energy">PDF</span>
                    <div>
                      <p className="font-sans text-sm font-bold text-foreground">{d.name}</p>
                      <p className="font-sans text-xs text-muted">{d.type} · {d.date}</p>
                    </div>
                  </div>
                  <a href="#" className="font-sans text-xs font-bold text-accent hover:text-foreground">Download</a>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* PAYMENTS */}
        {tab === "payments" && (
          <Card title="Payments">
            <table className="w-full font-sans text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-[0.1em] text-muted">
                  <th className="pb-3 font-bold">Item</th><th className="pb-3 font-bold">Date</th><th className="pb-3 font-bold">Amount</th><th className="pb-3 text-right font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PAYMENTS.map((p) => (
                  <tr key={p.item + p.date}>
                    <td className="py-3 text-foreground">{p.item}</td>
                    <td className="py-3 text-muted">{p.date}</td>
                    <td className="py-3 text-foreground">{p.amount}</td>
                    <td className="py-3 text-right text-muted">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* PROFILE */}
        {tab === "profile" && (
          <Card title="Profile">
            <dl className="grid gap-5 sm:grid-cols-2">
              {[
                ["Name", `${PATIENT.firstName} ${PATIENT.lastName}`],
                ["Date of birth", PATIENT.dob],
                ["Email", PATIENT.email],
                ["Mobile", PATIENT.phone],
                ["Your physio", PATIENT.clinician],
                ["Preferred clinic", PATIENT.location],
                ["What we're treating", PATIENT.condition],
                ["Two-step sign-in", "On"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-muted">{k}</dt>
                  <dd className="mt-1 font-sans text-sm text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        )}
      </div>
    </div>
  );
}
