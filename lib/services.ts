// Hawkes Physiotherapy services used by the brand guide and the example service pages.
// Fees are as published on hawkesphysiotherapy.co.uk/pricing (December 2026).
// Anything the site doesn't publish is labelled "to confirm", never guessed.

export type BookingFormat = "clinic" | "video" | "home";

export type AppointmentOption = {
  id: string;
  name: string;
  price: string;
  note?: string;
};

export type Practitioner = {
  name: string;
  role: string;
  credentials: string;
};

export type Service = {
  slug: string;
  category: string;
  title: string;
  menuName: string;
  cardPrice: string;
  image: string;
  imageAlt: string;
  intro: string;
  whatToExpect: string[];
  formats: BookingFormat[];
  options: AppointmentOption[];
  practitioners: Practitioner[];
  feeNote: string;
};

export const LOCATIONS = [
  { id: "talke", name: "Talke clinic", address: "113 Chester Road, Talke, Stoke-on-Trent ST7 1SB" },
  { id: "stoke", name: "Stoke clinic", address: "Inside Samien Fitness, 38 Yeaman Street, Stoke-on-Trent ST4 4AP" },
] as const;

export const MATHEW: Practitioner = {
  name: "Mathew Hawkes",
  role: "Physiotherapist, Clinical Director",
  credentials: "BSc (Hons) Physiotherapy · MCSP · HCPC registered (number to add) · AACP",
};

export const JO: Practitioner = {
  name: "Jo Hawkes",
  role: "Sports Massage Therapist",
  credentials: "BSc (Hons) Sport and Exercise Science · VTCT Level 3 Sports Massage",
};

export const PRACTITIONERS = [MATHEW, JO] as const;

export const PHONE = { display: "01782 771861", tel: "+441782771861" };
export const MOBILE = { display: "07866 195914", tel: "+447866195914" };

export const SERVICES: Service[] = [
  {
    slug: "physiotherapy",
    category: "Physio",
    title: "Physiotherapy",
    menuName: "Physiotherapy",
    cardPrice: "From £45",
    image: "/clinic-images/physio-treatment.jpg",
    imageAlt: "Mathew Hawkes treating a patient's arm at the clinic",
    intro:
      "Back pain, neck pain, sciatica, sprains, strains, tendon and joint problems. No waiting list and no GP referral needed: a thorough assessment, a clear diagnosis and a hands-on, evidence-based plan, at Talke or Stoke.",
    whatToExpect: [
      "Questions about your problem and your medical history",
      "A movement assessment and orthopaedic tests to find the cause",
      "Hands-on treatment: massage, mobilisations, stretches and sometimes acupuncture",
      "A home exercise plan with video guidance from our library of over 390 exercise videos",
    ],
    formats: ["clinic"],
    options: [
      { id: "ia", name: "Initial assessment, 45 minutes", price: "£45" },
      { id: "fu", name: "Follow-up session, 30 minutes", price: "£45" },
    ],
    practitioners: [MATHEW],
    feeNote: "Fees as published on hawkesphysiotherapy.co.uk. Insurance and self-pay both accepted.",
  },
  {
    slug: "sports-massage",
    category: "Massage",
    title: "Sports Massage",
    menuName: "Sports Massage",
    cardPrice: "From £25",
    image: "/clinic-images/sports-massage.jpg",
    imageAlt: "Jo Hawkes giving a sports massage at the clinic",
    intro:
      "Deep tissue massage for tension, pain, headaches and recovery. Not just for sports people: it helps with the aches from work and everyday life as much as training and competition.",
    whatToExpect: [
      "A quick check of where you're tight, sore or recovering",
      "Massage at the depth and pressure you prefer, so you leave feeling better, not worse",
      "Preventative, remedial, pre-event or recovery massage, matched to your goal",
      "A referral to physio if something needs more than massage",
    ],
    formats: ["clinic"],
    options: [
      { id: "m30", name: "30-minute sports massage", price: "£25" },
      { id: "m45", name: "45-minute sports massage", price: "£35" },
    ],
    practitioners: [JO],
    feeNote: "Fees as published. A loyalty discount is mentioned on the site: terms to confirm.",
  },
  {
    slug: "acupuncture",
    category: "Physio",
    title: "Acupuncture",
    menuName: "Acupuncture",
    cardPrice: "From £45",
    image: "/clinic-images/acupuncture.jpg",
    imageAlt: "Acupuncture needles placed in a patient's shoulder",
    intro:
      "Acupuncture from a chartered physiotherapist and AACP member, for chronic pain, headaches and migraines, tendon injuries and neck and back pain. Fine, sterile, single-use needles, used alongside your rehab.",
    whatToExpect: [
      "A physio assessment first, so acupuncture is used where it will help",
      "A slight scratch as the needle goes in, then a dull ache while it works",
      "Safety checks first: not suitable if you take anticoagulants or are allergic to metals",
      "Exercises and advice to keep the progress going between sessions",
    ],
    formats: ["clinic"],
    options: [
      { id: "aia", name: "Initial assessment, 45 minutes", price: "£45" },
      { id: "afu", name: "Follow-up session, 30 minutes", price: "£45" },
    ],
    practitioners: [MATHEW],
    feeNote: "Fees as published on hawkesphysiotherapy.co.uk.",
  },
  {
    slug: "biomechanical-assessment",
    category: "Performance",
    title: "Biomechanical Assessment & Orthotics",
    menuName: "Biomechanics",
    cardPrice: "£100",
    image: "/clinic-images/biomechanics.jpg",
    imageAlt: "A biomechanical assessment of foot and lower leg alignment",
    intro:
      "A one-hour look at how you're aligned and how you move, from your feet to your spine. Ideal for runners, stubborn knee and tendon problems, and anyone who wants to cut their injury risk before it bites.",
    whatToExpect: [
      "Pelvic symmetry, foot, knee and spinal position assessed",
      "How you move under load, including running if that's your sport",
      "Corrective exercises, and custom orthotics (insoles) if you need them",
      "A written plan you can take back to training",
    ],
    formats: ["clinic"],
    options: [
      { id: "bio", name: "Biomechanical assessment, 60 minutes", price: "£100" },
      { id: "orth", name: "Custom orthotics (insoles), per pair", price: "£200", note: "Made to your prescription after assessment" },
    ],
    practitioners: [MATHEW],
    feeNote: "Fees as published on hawkesphysiotherapy.co.uk.",
  },
  {
    slug: "online-physiotherapy",
    category: "Physio",
    title: "Online Physiotherapy",
    menuName: "Online Physio",
    cardPrice: "From £45",
    image: "/clinic-images/exercise-video.jpg",
    imageAlt: "Mathew Hawkes demonstrating an exercise on video",
    intro:
      "A full physio assessment and treatment plan by secure video, from home, work or on the road. Effective for disc problems, tennis elbow, neck pain and much more, with your exercises filmed and sent to your account.",
    whatToExpect: [
      "A secure video link by email and in your account, with reminders",
      "Joins in the browser: no Skype, FaceTime or app download",
      "Movement tests talked through on camera",
      "Your exercise programme and videos waiting in your account afterwards",
    ],
    formats: ["video"],
    options: [
      { id: "oia", name: "Online initial assessment, 45 minutes", price: "£45" },
      { id: "ofu", name: "Online follow-up, 30 minutes", price: "£45" },
    ],
    practitioners: [MATHEW],
    feeNote: "Fees as published for telephone or online physio on hawkesphysiotherapy.co.uk.",
  },
  {
    slug: "home-visit-physiotherapy",
    category: "Physio",
    title: "Home Visit Physiotherapy",
    menuName: "Home Visits",
    cardPrice: "£75",
    image: "/clinic-images/knee-assessment.jpg",
    imageAlt: "Mathew Hawkes assessing a patient's knee",
    intro:
      "The same assessment and hands-on treatment as in clinic, in the comfort of your own home. Useful after surgery, for older patients, or when getting to a clinic isn't easy.",
    whatToExpect: [
      "A visit at a time agreed with you",
      "Assessment, treatment and exercises set up for your home",
      "Advice for family members or carers if helpful",
      "Notes and your programme saved to your account",
    ],
    formats: ["home"],
    options: [
      { id: "hia", name: "Home visit, initial assessment, 45 minutes", price: "£75" },
      { id: "hfu", name: "Home visit, follow-up, 30 minutes", price: "£75" },
    ],
    practitioners: [MATHEW],
    feeNote: "Fees as published. Travel area to confirm with the clinic.",
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
