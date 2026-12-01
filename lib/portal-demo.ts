// Sample data for the patient and staff portal demos. Every patient here is
// fictional; Mathew and Jo Hawkes are the clinic's real practitioners.
// Exercise names and links are real videos from hawkesphysiotherapy.co.uk/exercises.
// Nothing is stored or sent.

export const PATIENT = {
  firstName: "Daniel",
  lastName: "Corbett",
  email: "daniel.corbett@example.com",
  phone: "07700 900456",
  dob: "2 August 1988",
  patientId: "HP-20418",
  clinician: "Mathew Hawkes",
  location: "Talke clinic",
  condition: "Right knee pain when running (patellar tendon)",
  goal: "Back to 10k by March",
};

export const APPOINTMENTS = {
  upcoming: [
    { id: "a1", service: "Physio follow-up, 30 minutes", who: "Mathew Hawkes", when: "Thursday 3 December, 18:30", where: "Online", status: "Confirmed" },
    { id: "a2", service: "45-minute sports massage", who: "Jo Hawkes", when: "Saturday 12 December, 10:00", where: "Stoke clinic", status: "Confirmed" },
  ],
  past: [
    { id: "p1", service: "Physio follow-up, 30 minutes", who: "Mathew Hawkes", when: "Thursday 19 November, 19:00", where: "Talke clinic", status: "Completed" },
    { id: "p2", service: "Physio initial assessment, 45 minutes", who: "Mathew Hawkes", when: "Thursday 5 November, 18:00", where: "Talke clinic", status: "Completed" },
  ],
};

export type Exercise = {
  name: string;
  href: string;
  dose: string;
  note: string;
  done: number;
  target: number;
};

export const PROGRAMME = {
  title: "Knee rehab: phase 2, loading",
  setBy: "Mathew Hawkes",
  updated: "Thursday 19 November 2026",
  note:
    "Sample note for illustration. Good progress: your pain on the stairs has dropped from 6 to 3. Keep the tempo slow on the Spanish squats, and only start the hops if today's pain stays at 3 or below. We'll check your single-leg control on Thursday.",
  exercises: [
    { name: "Terminal knee control", href: "https://hawkesphysiotherapy.co.uk/exercise/terminal-knee-control/", dose: "3 sets of 15, daily", note: "Squeeze and hold for 2 seconds at the top", done: 11, target: 14 },
    { name: "Single-leg calf raises on a step", href: "https://hawkesphysiotherapy.co.uk/exercise/single-leg-calf-raises-on-a-step/", dose: "3 sets of 12 each side", note: "Slow down, 3 seconds lowering", done: 9, target: 14 },
    { name: "Wall squats to squats progressions", href: "https://hawkesphysiotherapy.co.uk/exercise/wall-squats-to-squats-progressions/", dose: "4 sets of 30 seconds hold", note: "Pain up to 3 out of 10 is fine", done: 10, target: 14 },
    { name: "Lateral band walks", href: "https://hawkesphysiotherapy.co.uk/exercise/lateral-band-walks-with-band-around-feet/", dose: "3 sets of 10 steps each way", note: "Keep your toes pointing forwards", done: 7, target: 14 },
  ] as Exercise[],
  pain: [
    { week: "5 Nov", score: 6 },
    { week: "12 Nov", score: 5 },
    { week: "19 Nov", score: 4 },
    { week: "26 Nov", score: 3 },
  ],
};

export const THREADS = [
  {
    id: "t1",
    subject: "Knee after Sunday's run",
    with: "Mathew Hawkes",
    unread: true,
    messages: [
      { from: "you", text: "Did a gentle 3k on Sunday. Knee was fine during but a bit achy on the stairs on Monday. Should I keep going?", time: "Tue 1 Dec, 08:12" },
      { from: "clinic", text: "That sounds normal for this stage. Keep the runs to 3k this week and add the calf raises on non-run days. Let's look at it properly on Thursday.", time: "Tue 1 Dec, 12:40", by: "Mathew Hawkes" },
    ],
  },
  {
    id: "t2",
    subject: "Massage booking",
    with: "Hawkes Physiotherapy",
    unread: false,
    messages: [
      { from: "you", text: "Could I book a massage at the Stoke clinic on a Saturday?", time: "Fri 27 Nov, 16:02" },
      { from: "clinic", text: "Of course. Jo has 10:00 on Saturday 12 December at Samien Fitness. It's now in your appointments.", time: "Fri 27 Nov, 17:15", by: "Jo Hawkes" },
    ],
  },
];

export const DOCUMENTS = [
  { name: "Your exercise programme, knee rehab phase 2", type: "Programme", date: "19 Nov 2026" },
  { name: "Assessment summary, 5 November 2026", type: "Letter", date: "5 Nov 2026" },
  { name: "Receipt HP-2611-0187", type: "Receipt", date: "19 Nov 2026" },
];

export const PAYMENTS = [
  { item: "Physio follow-up", amount: "£45.00", date: "19 Nov 2026", status: "Paid" },
  { item: "Physio initial assessment", amount: "£45.00", date: "5 Nov 2026", status: "Paid" },
  { item: "45-minute sports massage", amount: "£35.00", date: "12 Dec 2026", status: "Pay in clinic" },
];

// ---------- Staff portal ----------

export const TODAY = "Thursday 3 December 2026";

export const SCHEDULE = [
  { time: "09:30", patient: "Margaret Ellis", service: "Physio follow-up", who: "Mathew Hawkes", where: "Talke", status: "Arrived" },
  { time: "10:15", patient: "Ryan Bailey", service: "Biomechanical assessment", who: "Mathew Hawkes", where: "Talke", status: "In session" },
  { time: "11:30", patient: "Home visit", service: "Physio follow-up", who: "Mathew Hawkes", where: "Kidsgrove", status: "Booked" },
  { time: "14:00", patient: "Priya Nair", service: "Acupuncture follow-up", who: "Mathew Hawkes", where: "Talke", status: "Booked" },
  { time: "17:00", patient: "Tom Whitehouse", service: "45-min sports massage", who: "Jo Hawkes", where: "Talke", status: "Booked" },
  { time: "17:30", patient: "Leanne Price", service: "30-min sports massage", who: "Jo Hawkes", where: "Talke", status: "Booked" },
  { time: "18:30", patient: "Daniel Corbett", service: "Physio follow-up", who: "Mathew Hawkes", where: "Online", status: "Booked" },
  { time: "19:30", patient: "Sam Okafor", service: "Physio initial assessment", who: "Mathew Hawkes", where: "Online", status: "Booked" },
];

export const INBOX = [
  { patient: "Daniel Corbett", subject: "Knee after Sunday's run", preview: "Did a gentle 3k on Sunday. Knee was fine during but a bit achy on the stairs…", time: "08:12", assigned: "Mathew Hawkes", unread: false },
  { patient: "Margaret Ellis", subject: "Parking", preview: "Is there parking at the Talke clinic for my appointment this morning?", time: "07:41", assigned: "Reception", unread: true },
  { patient: "Ryan Bailey", subject: "What to bring", preview: "Should I bring my running shoes to the biomechanics assessment?", time: "Yesterday", assigned: "Mathew Hawkes", unread: true },
];

export const PATIENTS = [
  { name: "Daniel Corbett", id: "HP-20418", clinician: "Mathew Hawkes", last: "19 Nov 2026", next: "Today 18:30, online" },
  { name: "Margaret Ellis", id: "HP-20377", clinician: "Mathew Hawkes", last: "26 Nov 2026", next: "Today 09:30" },
  { name: "Ryan Bailey", id: "HP-20442", clinician: "Mathew Hawkes", last: "First visit", next: "Today 10:15" },
  { name: "Tom Whitehouse", id: "HP-19921", clinician: "Jo Hawkes", last: "5 Nov 2026", next: "Today 17:00" },
  { name: "Priya Nair", id: "HP-20310", clinician: "Mathew Hawkes", last: "19 Nov 2026", next: "Today 14:00" },
];

export const ACCESS_LOG = [
  { who: "Mathew Hawkes", action: "Updated exercise programme", patient: "Daniel Corbett", time: "19 Nov 19:34" },
  { who: "Reception", action: "Checked in", patient: "Margaret Ellis", time: "Today 09:24" },
  { who: "Mathew Hawkes", action: "Replied to message", patient: "Daniel Corbett", time: "Tue 12:40" },
  { who: "Jo Hawkes", action: "Booked appointment", patient: "Daniel Corbett", time: "27 Nov 17:15" },
  { who: "Mathew Hawkes", action: "Viewed notes", patient: "Ryan Bailey", time: "Today 08:50" },
];

// ---------- YouTube to blog ----------
// Real titles and dates from the clinic's channels (public YouTube feeds, pulled December 2026).

export const VIDEO_QUEUE = [
  { id: "v1", title: "Foot Strengthening Exercises", channel: "Hawkes Physiotherapy", published: "4 May 2026", status: "Draft ready", words: 640 },
  { id: "v2", title: "Does your work life balance affect your injury and pain?", channel: "Hawkes Physiotherapy", published: "28 Jan 2025", status: "Published", words: 820 },
  { id: "v3", title: "Kidsgrove pump track: Jump track!", channel: "The Mountain Biking Physio", published: "8 Oct 2026", status: "Skipped", words: 0 },
  { id: "v4", title: "Sketchy steep rock roller at Hanchurch Woods", channel: "The Mountain Biking Physio", published: "26 Sep 2026", status: "Draft ready", words: 410 },
];
