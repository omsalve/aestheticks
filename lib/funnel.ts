/* Ad funnel (/audit) content and settings, following the client's "Landing Page Structure.pdf":
   opt-in → VSL → apply (+ calendar) → thank you. Proof points are the documented results from the
   brief; nothing here is invented. Lines marked TBC need the client's sign-off before ads go live. */

export const FUNNEL = {
  base: "/audit",
  /** TBC: offer name. The template's "C-Suite Presence Audit" is replaced with an Aestheticks offer. */
  offer: "Brand Direction Audit",
  /** VSL: an .mp4 URL, or a YouTube / Vimeo link. Empty = poster with "video coming soon". */
  videoUrl: process.env.NEXT_PUBLIC_VSL_URL ?? "",
  /** Calendly scheduling link for the apply page. Empty = placeholder panel. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  poster: { src: "/work/coco-marina/cover.jpg", width: 2400, height: 1600 },
};

export const ROUTES = {
  optin: "/audit",
  watch: "/audit/watch",
  apply: "/audit/apply",
  booked: "/audit/booked",
} as const;

/** Opt-in "profession" field, as a quick select (faster than typing on a phone). */
export const ROLES = [
  "Founder, launching a brand",
  "Founder or owner, established business",
  "Marketing lead at a business",
  "Something else",
] as const;

/** The two problems the founders most want to be trusted with (interview Q11), plus three we see in ads. */
export const CHALLENGES = [
  "We have a strong product, but people don't see why they should care.",
  "We're doing lots of marketing, but it isn't moving in one clear direction.",
  "We're launching a new brand and need to build it from scratch.",
  "Our content and ads get views, but not enough enquiries or sales.",
  "Something else (tell us below).",
] as const;

export const REVENUE_NOW = [
  "Not trading yet (launching)",
  "Under ₹50K",
  "₹50K – ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹5L",
  "₹5L – ₹10L",
  "Over ₹10L",
] as const;

export const REVENUE_GOAL = ["₹1L – ₹5L", "₹5L – ₹10L", "₹10L – ₹25L", "₹25L – ₹50L", "Over ₹50L"] as const;

/** TBC: the ₹1 lakh threshold comes from the template; confirm it suits Aestheticks' minimum engagement. */
export const BUDGET = [
  { value: "ready", label: "I have budget set aside to invest in my brand's marketing (₹1 lakh or more)." },
  { value: "stretch", label: "Budget is tight. Investing in marketing would be a stretch, but possible if the business needs it." },
  { value: "none", label: "I don't have a marketing budget right now, and I'm not planning to set one aside." },
] as const;

export const TIMELINE = [
  { value: "now", label: "Right now. I'm ready to get started." },
  { value: "30d", label: "Within 30 days. I have other priorities, but want to start soon." },
  { value: "later", label: "More than 30 days. I'm interested, but not sure when I'll be ready." },
] as const;

/** Who gets the calendar straight away. Everyone else still lands on "application under review". */
export const isQualified = (budget: string, timeline: string) => budget !== "none" && timeline !== "later";

/** Documented results only (brief + Atlantis case study). */
export const PROOF = [
  { value: "₹1,750 → ₹150", label: "cost per lead after the lifestyle films", client: "August Villas" },
  { value: "80 / 80", label: "villas sold, ahead of schedule", client: "August Villas" },
  { value: "200 → 55K+", label: "Instagram followers, for a pool company", client: "Atlantis Pool" },
  { value: "6.2M", label: "views on a single reel", client: "Atlantis Pool" },
];

export const PAINS = [
  "We have a strong product, but we're struggling to communicate why people should care.",
  "We're doing different marketing activities, but they don't seem to be moving in one clear direction.",
  "The content looks good. It just doesn't bring in the enquiries.",
];

export type CaseStory = {
  slug: string;
  client: string;
  place: string;
  title: string;
  brief: string;
  saw: string;
  result: string;
  stat?: string;
};

export const CASES: CaseStory[] = [
  {
    slug: "august-villas",
    client: "August Villas",
    place: "Karjat",
    title: "The videos nobody asked for.",
    brief: "Find buyers for 80 luxury villas on 16 acres. Each lead was costing around ₹1,750.",
    saw: "People needed to picture living there, not read about it. So we made lifestyle films, even though video was never part of the brief.",
    result: "Cost per lead fell to around ₹150. Lead volume rose sharply, and all 80 villas sold out ahead of schedule, opening the way for Phase 2.",
    stat: "₹1,750 → ₹150",
  },
  {
    slug: "atlantis-pool",
    client: "Atlantis Pool Solutions",
    place: "Pan-India",
    title: "Would anyone follow a pool company?",
    brief: "Build a credible social presence for a company with 35 years of work and almost none of it visible online.",
    saw: "The category was either flashy renders or price lists. Nobody showed the work itself. So we did, with the founder explaining it in his own words.",
    result: "From about 200 to over 55,000 followers. One reel reached 6.2 million views and brought in at least 100 enquiry calls a day.",
    stat: "200 → 55K+",
  },
  {
    slug: "coco-marina",
    client: "Coco Marina",
    place: "Alibag",
    title: "We took the walls down.",
    brief: "Give buyers a reason to remember one project in a market where large developers sell homes from ₹3 to ₹10 crore.",
    saw: "The sea was the selling point, so we put the living room on the beach: a sofa, a floor lamp and home comforts, with nothing between them and the water.",
    result: "The client had doubts about the idea and its cost. The launch response changed their mind, and Atharva Realty came back to us after August Villas to do it.",
  },
];

/** FAQ answers come from the client's copy doc where one exists. */
export const FAQS = [
  {
    q: "Is the training really free?",
    a: "Yes. Watch it, and if what we say makes sense for your business, apply for a free 1:1 audit. No card, no catch.",
  },
  {
    q: "What happens on the audit call?",
    a: "We look at your brand, content and marketing as it is today, tell you honestly where it's losing people, and point you to the direction we'd take. You leave with that whether or not we work together.",
  },
  {
    q: "Do you work with businesses outside Mumbai or India?",
    a: "Yes. We work with businesses across India and internationally. For shoots, events and other in-person work, we'll discuss the arrangements with you.",
  },
  {
    q: "Do you have experience in our industry?",
    a: "We've worked across real estate, hospitality, student housing, beauty, fragrance and home products. If your category is new to us, we'll say so and explain how we'd approach it.",
  },
  {
    q: "Can we hire you for one thing, like a shoot or a rebrand?",
    a: "Yes. You can come to us for a single project or service, or bring us in as your outsourced marketing team. We'll talk about what makes sense for your business.",
  },
];

/** What the free session covers (proposed copy, TBC with the founders). */
export const AUDIT_STEPS = [
  {
    title: "We look at what you have",
    body: "Your brand, your content, your ads and the point where people lose interest. Bring the numbers if you have them.",
    tone: "lime",
  },
  {
    title: "We find the gap",
    body: "The reason people aren't choosing you yet, said plainly. Usually it's one thing, not ten.",
    tone: "blush",
  },
  {
    title: "You leave with a direction",
    body: "The idea we'd build your marketing around and the next steps we'd take. Yours to keep, whether or not we work together.",
    tone: "green",
  },
] as const;

/* ── Opt-in page (v4): one linear story. Problem → what the training teaches → proof → fit → who →
   what happens next → objections → ask. Every in-page CTA uses the same label. ── */

export const OPTIN_CTA = "Click here to get access";
export const OPTIN_MICRO = "Free · Takes 20 seconds · No spam";

/** Hero trust line: a few recognisable logos, not the full list (keys into public/logos). */
export const TRUST_LOGOS = [
  { name: "Atlantis Pool", logo: "atlantis-pool" },
  { name: "Vakratunda Group", logo: "vakratunda" },
  { name: "Pioneer Realty", logo: "pioneer-realty" },
  { name: "Neelow", logo: "neelow" },
  { name: "Niche Tea Blends", logo: "niche-tea" },
  { name: "With Love, Lila", logo: "with-love-lila" },
  { name: "Mostly Run Club", logo: "mostly-run-club" },
];

/** The reframe that follows the pains: the cause is direction, not the product or the spend. */
export const REFRAME = {
  title: "It usually isn't the product. And more ads won't fix it.",
  body: "When marketing has no single idea holding it together, every post, shoot and campaign pulls a slightly different way. People see the activity, but they never get a reason to choose you. Spending more just makes the noise louder.",
};

/** Template formula: why {audience} aren't getting {outcome} · the mistakes causing {problem} · the system. */
export const LEARN = [
  {
    title: "Why founders with good products still get ignored",
    body: "And why spending more on ads rarely changes it.",
  },
  {
    title: "The mistakes that keep marketing busy but going nowhere",
    body: "How to spot them in your own posts, shoots and campaigns.",
  },
  {
    title: "The exact way we find the idea that makes people choose you",
    body: "Then build the content, campaigns and ads around it.",
  },
];

/** One proof block: documented results only. */
export const RESULTS = [
  {
    stat: "₹1,750 → ₹150",
    what: "cost per lead",
    client: "August Villas, Karjat",
    story: "80 luxury villas to sell. We made lifestyle films nobody had asked for. Leads became more than 10× cheaper and all 80 villas sold ahead of schedule.",
  },
  {
    stat: "200 → 55K+",
    what: "Instagram followers",
    client: "Atlantis Pool Solutions",
    story: "35 years of work, almost none of it visible. We showed the work itself, in the founder's words. One reel reached 6.2 million views and brought in 100+ enquiry calls a day.",
  },
  {
    stat: "Repeat client",
    what: "they came back after August Villas",
    client: "Atharva Realty · Coco Marina, Alibag",
    story: "We put a living room on the beach to sell homes by the sea. The client doubted the idea, until the launch response changed their mind.",
  },
];

export const FOR_YOU = [
  "You're a founder or owner with a product you believe in.",
  "You're launching a brand, or your established business needs a fresh direction.",
  "You see marketing as an investment, not a cost to cut.",
];

export const NOT_FOR_YOU = [
  "You want the cheapest posting package in town.",
  "You want guaranteed overnight results.",
  "You're not ready to put time or budget behind your brand.",
];

/** What happens after the form (the funnel itself, so nothing feels like a trap). */
export const NEXT_STEPS = [
  { title: "Watch the free training", body: "A short, to-the-point video. Watch it straight after you enter your details." },
  { title: "Apply if it makes sense", body: "A few quick questions about your business, so we come to the call prepared." },
  {
    title: "Get your free 1:1 audit",
    body: "We look at your brand as it is today, show you where it's losing people, and give you the direction we'd take. Yours to keep, either way.",
  },
];

export const FAQS_OPTIN = [
  {
    q: "Is the training really free?",
    a: "Yes. No card, no catch. Enter your details and the video opens on the next page.",
  },
  {
    q: "Is this a sales pitch?",
    a: "The training teaches. At the end we invite you to apply for a free 1:1 audit, and only if what you've seen makes sense for your business.",
  },
  FAQS[1],
  FAQS[3],
  FAQS[2],
];
