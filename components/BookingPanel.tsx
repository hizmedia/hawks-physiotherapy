"use client";

import { useState } from "react";
import Button from "@/components/Button";
import { LOCATIONS, type BookingFormat, type Service } from "@/lib/services";

// Sample availability for the demo. In the live system these come from each
// practitioner's calendar, so a slot shown is a slot that can be booked.
// Times follow the published hours: Talke weekdays 9:30 to 20:30, Stoke early
// mornings, evenings and Saturday morning.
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

const FORMAT_LABEL: Record<BookingFormat, string> = {
  clinic: "In clinic",
  video: "Online, by video",
  home: "At your home",
};

function chip(on: boolean) {
  return `cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-bold transition-colors duration-200 ${
    on
      ? "border-primary bg-primary text-on-dark"
      : "border-border bg-background text-foreground hover:border-gold"
  }`;
}

export default function BookingPanel({ service }: { service: Service }) {
  const [format, setFormat] = useState<BookingFormat>(service.formats[0]);
  const [option, setOption] = useState(service.options[0].id);
  const [loc, setLoc] = useState<string>(LOCATIONS[0].id);
  const [who, setWho] = useState<string>(service.practitioners[0].name);
  const [day, setDay] = useState<string>("thu");
  const [slot, setSlot] = useState("17:30");
  const [booked, setBooked] = useState(false);

  const opt = service.options.find((o) => o.id === option)!;
  const dayObj = DAYS.find((d) => d.id === day)!;
  const location = LOCATIONS.find((l) => l.id === loc)!;
  const reset = () => setBooked(false);

  const where =
    format === "video" ? "Secure video link" : format === "home" ? "Your home" : location.name;

  return (
    <div id="book" className="rounded-3xl border border-border bg-background p-6 shadow-[0_24px_60px_-40px_rgba(37,43,76,0.6)] sm:p-8">
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Book online</p>
      <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-foreground sm:text-4xl">
        {service.title}
      </h2>

      {/* 01 FORMAT + LOCATION */}
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-sans text-xs font-bold text-foreground">
          <span className="mr-2 text-accent">01</span>Where would you like to be seen?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {service.formats.map((f) => (
            <button key={f} type="button" className={chip(format === f)} onClick={() => { setFormat(f); reset(); }}>
              {FORMAT_LABEL[f]}
            </button>
          ))}
        </div>
        {format === "clinic" && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {LOCATIONS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => { setLoc(l.id); reset(); }}
                className={`cursor-pointer rounded-2xl border p-3 text-left transition-colors duration-200 ${
                  loc === l.id ? "border-gold bg-gold/10" : "border-border bg-background hover:border-gold"
                }`}
              >
                <span className="block font-sans text-sm font-bold text-foreground">{l.name}</span>
                <span className="block font-sans text-xs text-muted">{l.address}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 02 APPOINTMENT */}
      <div className="mt-5 border-t border-border pt-5">
        <p className="font-sans text-xs font-bold text-foreground">
          <span className="mr-2 text-accent">02</span>Appointment
        </p>
        <div className="mt-3 grid gap-2">
          {service.options.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => { setOption(o.id); reset(); }}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-left transition-colors duration-200 ${
                option === o.id ? "border-gold bg-gold/10" : "border-border bg-background hover:border-gold"
              }`}
            >
              <span>
                <span className="block font-sans text-sm text-foreground">{o.name}</span>
                {o.note && <span className="block font-sans text-xs text-muted">{o.note}</span>}
              </span>
              <span className="whitespace-nowrap font-sans text-sm font-bold text-foreground">{o.price}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 03 PRACTITIONER + TIME */}
      <div className="mt-5 border-t border-border pt-5">
        <p className="font-sans text-xs font-bold text-foreground">
          <span className="mr-2 text-accent">03</span>Who and when
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {service.practitioners.map((p) => (
            <button key={p.name} type="button" className={chip(who === p.name)} onClick={() => { setWho(p.name); reset(); }}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {DAYS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => { setDay(d.id); setSlot(SLOTS[d.id][0]); reset(); }}
              className={`flex cursor-pointer flex-col items-center rounded-2xl border py-2 font-sans text-[10px] uppercase tracking-[0.1em] transition-colors duration-200 ${
                day === d.id ? "border-primary bg-primary text-on-dark" : "border-border bg-background text-foreground hover:border-gold"
              }`}
            >
              <span>{d.d}</span>
              <span className="font-display text-xl font-bold normal-case tracking-normal">{d.n}</span>
              <span>{d.m}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SLOTS[day].map((t) => (
            <button key={t} type="button" className={chip(slot === t)} onClick={() => { setSlot(t); reset(); }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* SUMMARY */}
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
        <div>
          <p className="font-sans text-sm font-bold text-foreground">
            {opt.name} · {who}
          </p>
          <p className="font-sans text-xs text-muted">
            {dayObj.d} {dayObj.n} {dayObj.m}, {slot} · {where}
          </p>
        </div>
        <p className="whitespace-nowrap font-display text-3xl font-bold text-foreground">{opt.price}</p>
      </div>
      <div className="mt-4">
        <Button
          variant={booked ? "primary" : "gold"}
          className="w-full justify-center"
          onClick={(e) => { e.preventDefault(); setBooked(true); }}
          href="#book"
        >
          {booked ? "Booked. Confirmation sent by email" : "Confirm booking"}
        </Button>
      </div>
      <p className="mt-3 font-sans text-xs leading-relaxed text-muted">
        Sample availability for illustration. In the live system, times come from each practitioner&apos;s calendar,
        insurance patients add their policy details, and self-pay patients can pay online or in clinic.
      </p>
    </div>
  );
}
