import dims from "./image-dims.json";

/* Project content. Copy is drawn from the Aestheticks brief, the founders' interview and the
   website copy doc. Anything the client still has to confirm is marked TBC in comments. */

export type Service = "branding" | "social" | "shoots" | "campaigns";

export const SERVICES: { id: Service; label: string }[] = [
  { id: "branding", label: "Branding" },
  { id: "social", label: "Social" },
  { id: "shoots", label: "Shoots" },
  { id: "campaigns", label: "Campaigns & events" },
];

export type Tint = "green" | "lime" | "blush" | "sand" | "paper";

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/** A cover is either an image or a typographic plate (used where final assets are still pending). */
export type Cover =
  | ({ kind: "image" } & Media)
  | { kind: "type"; big: string; small: string; alt: string };

export type Beat = { label: string; title?: string; body: string[] };

export type Project = {
  slug: string;
  client: string;
  /** Short project name shown in meta (campaign / scope). */
  project: string;
  oneLiner: string;
  services: Service[];
  industry: string;
  /** Only set where confirmed (Drive file dates); TBC for the rest. */
  year?: string;
  format: "case" | "showcase";
  tint: Tint;
  metric?: string;
  /** Feature projects take a full-width row on the work grid. */
  feature?: boolean;
  cover: Cover;
  video?: { src: string; poster: string; width: number; height: number };
  summary: string;
  role: string[];
  stats?: { value: string; label: string }[];
  beats?: Beat[];
  gallery: Media[];
};

export function img(path: string, alt: string): Media & { kind: "image" } {
  const d = (dims as Record<string, number[]>)[path];
  if (!d) throw new Error(`Missing image dims for ${path}`);
  return { kind: "image", src: path, width: d[0], height: d[1], alt };
}
const g = (path: string, alt: string): Media => {
  const { src, width, height } = img(path, alt);
  return { src, width, height, alt };
};

export const PROJECTS: Project[] = [
  {
    slug: "coco-marina",
    client: "Coco Marina, Alibag",
    project: "Launch campaign for Atharva Realty",
    oneLiner: "We took the walls down.",
    services: ["campaigns", "shoots", "social"],
    industry: "Real estate",
    year: "2026",
    format: "case",
    tint: "green",
    metric: "New category",
    feature: true,
    cover: img(
      "/work/coco-marina/cover.jpg",
      "A man reads in a leather armchair on Kihim beach at sunset while a woman stands beside him, the sea washing around the chair legs",
    ),
    video: {
      src: "/work/coco-marina/teaser.mp4",
      poster: "/work/coco-marina/teaser-poster.jpg",
      width: 720,
      height: 1280,
    },
    summary:
      "A launch for sea-facing residences in Alibag, positioned between a city apartment and a private villa: Lock-and-Leave Luxury.",
    role: ["Campaign strategy", "Concept", "Art direction", "Photography", "Film & reels", "Copy"],
    stats: [
      { value: "₹1–1.5 Cr", label: "the empty middle of the Alibag market we aimed at" },
      { value: "1 armchair", label: "on Kihim beach at low tide" },
      { value: "0 walls", label: "between the living room and the sea" },
    ],
    beats: [
      {
        label: "Challenge",
        title: "Alibag only had two ways to buy.",
        body: [
          "The market was split between budget homes and private villas priced above ₹5 crore. Atharva Realty wanted Coco Marina to be more than another second home, and the campaign had to explain a sea-facing, resort-style address at a price the villa crowd would call sensible.",
        ],
      },
      {
        label: "Observation",
        title: "The middle was empty.",
        body: [
          "With new connectivity to Mumbai, Alibag was starting to behave like a coastal extension of the city. Buyers wanted the views and the lifestyle without the upkeep of a villa. Nobody was speaking to them.",
        ],
      },
      {
        label: "Idea",
        title: "Lock-and-Leave Luxury.",
        body: [
          "We put a Chesterfield armchair and a floor lamp on Kihim beach at low tide. A man reads the paper, a woman pours wine, and the waves move around the chair legs. It looks like a living room. The walls are the ocean.",
          "Campaign line: “We took the walls down.” Tagline: “Coco Marina. Nature is your new interior.”",
        ],
      },
      {
        label: "Execution",
        body: [
          "A teaser film with nothing but the sound of waves, a lifestyle shoot across ferry, yacht and beach, and a run of reels on coastal living, connectivity and the resort-style amenities.",
        ],
      },
      {
        label: "Outcome",
        body: [
          "The campaign gave Coco Marina a position beyond conventional second-home marketing and a category name buyers could repeat. The client had doubts about the idea and its cost; the launch response settled them.",
        ],
      },
    ],
    gallery: [
      g("/work/coco-marina/sunset-portrait.jpg", "The armchair set on the beach at sunset, shot vertically"),
      g("/work/coco-marina/armchair-detail.jpg", "Close-up of the leather armchair leg in the surf"),
      g("/work/coco-marina/reading.jpg", "A woman reads on a picnic blanket on the sand"),
      g("/work/coco-marina/shoreline.jpg", "A woman in a blue dress walks along the waterline"),
      g("/work/coco-marina/ferry.jpg", "A couple on the ferry deck with the Mumbai skyline behind"),
      g("/work/coco-marina/yacht.jpg", "A speedboat cutting across the bay"),
      g("/work/coco-marina/bts-night.jpg", "Behind the scenes: lighting the living-room set on the beach at night"),
      g("/work/coco-marina/bts-dusk.jpg", "Behind the scenes: crew and lights on the beach at dusk"),
    ],
  },
  {
    slug: "atlantis-pool",
    client: "Atlantis Pool Solutions",
    project: "Social media, content and founder-led marketing",
    oneLiner: "A pool company people actually follow.",
    services: ["social", "shoots", "branding"],
    industry: "Pools & construction",
    format: "case",
    tint: "sand",
    metric: "8.2M views",
    cover: img(
      "/work/atlantis-pool/cover.jpg",
      "Poster for Atlantis Pool: palm trees reflected in deep blue pool water with the wave mark below",
    ),
    summary:
      "Thirty-five years of pool engineering, made visible online: real sites, real mistakes and a founder who got comfortable on camera.",
    role: ["Content strategy", "Art direction", "Photography", "Videography", "Rebranding", "Community management"],
    stats: [
      { value: "200 → 50K+", label: "Instagram followers" },
      { value: "8.2M", label: "views on a single reel" },
      { value: "183K", label: "likes on that reel" },
    ],
    beats: [
      {
        label: "Challenge",
        title: "Would anyone follow a pool company?",
        body: [
          "Atlantis asked for a credible social presence. Their doubt was fair: a swimming pool is a big, considered purchase, and nobody in the category had built an audience online.",
          "Three decades of work for names like Taj Hotels, Marriott, Lodha and Godrej were barely visible. The job was to make a technical industry interesting without losing the credibility behind it.",
        ],
      },
      {
        label: "Observation",
        title: "The category was either flashy or transactional.",
        body: [
          "Grand renders on one side, pricing on the other. What Atlantis had, and nobody showed, was the work itself: active sites, engineering decisions and a founder with strong opinions.",
        ],
      },
      {
        label: "Idea",
        title: "Show the work behind the work.",
        body: [
          "Capture the sites as they are. Let the founder explain it in his own words. Answer the questions customers actually ask, including the mistakes most companies won't admit to.",
        ],
      },
      {
        label: "Execution",
        body: [
          "A monthly content system across founder-led insights, brand legacy, project showcases, work in progress, behind the scenes, team-led content, pool ownership and FAQs, carried by a refreshed visual identity.",
        ],
      },
      {
        label: "Outcome",
        body: [
          "From roughly 200 to more than 50,000 followers. One reel reached 8.2 million views, 183,000 likes and 2,587 shares; others reached 182,000 and 269,000 views. Enquiries started arriving in the DMs before the first meeting.",
        ],
      },
    ],
    gallery: [
      g("/work/atlantis-pool/mark.jpg", "The Atlantis wave mark in blue on black"),
      g("/work/atlantis-pool/logo-blue.jpg", "Atlantis Pool logo, white on blue"),
    ],
  },
  {
    slug: "august-villas",
    client: "August Villas, Karjat",
    project: "Sales campaign for Atharva Realty",
    oneLiner: "80 villas. Sold out ahead of schedule.",
    services: ["campaigns", "shoots", "social"],
    industry: "Real estate",
    format: "case",
    tint: "green",
    metric: "CPL −91%",
    cover: { kind: "type", big: "₹1,750 → ₹150", small: "Cost per lead", alt: "Cost per lead fell from ₹1,750 to ₹150" },
    summary:
      "A 16-acre development of 80 luxury villas. We made lifestyle videos nobody had asked for, and they changed the numbers.",
    role: ["Campaign strategy", "Lifestyle films", "Reels", "Social media"],
    stats: [
      { value: "₹1,750 → ₹150", label: "cost per lead" },
      { value: "80 / 80", label: "villas sold, ahead of schedule" },
      { value: "Phase 2", label: "opened on the back of it" },
    ],
    beats: [
      {
        label: "Challenge",
        title: "Leads were expensive.",
        body: ["When we came in, the cost per lead was around ₹1,750 for a 16-acre development with 80 luxury villas."],
      },
      {
        label: "Idea",
        title: "Show what living there feels like.",
        body: [
          "The brief didn't include video. We made lifestyle-led films anyway, built around experiences buyers could picture themselves having.",
        ],
      },
      {
        label: "Outcome",
        body: [
          "Cost per lead dropped to around ₹150, lead volumes rose significantly and all 80 villas sold out ahead of schedule, opening the way for Phase 2. When Atharva launched Coco Marina, they came back.",
        ],
      },
    ],
    gallery: [],
  },
  {
    slug: "duke-and-dor",
    client: "Duke & D'or",
    project: "Fragrance campaigns: Checkmate Affair, Valentine's, GRWM",
    oneLiner: "A fragrance launch played like a chess match.",
    services: ["shoots", "campaigns", "social"],
    industry: "Fragrance",
    format: "showcase",
    tint: "blush",
    cover: img(
      "/work/duke-and-dor/cover.jpg",
      "A woman in white rests her chin on her hands behind a chessboard with a red Duke & D'or bottle among the pieces",
    ),
    summary:
      "Campaign shoots and films for a fragrance house: a chess-themed hero campaign, a Valentine's edit and get-ready-with-me content.",
    role: ["Concept", "Art direction", "Photography", "Film", "Styling coordination"],
    gallery: [
      g("/work/duke-and-dor/chess.jpg", "A man in black studies a chessboard with the Noir bottle in play"),
      g("/work/duke-and-dor/royale.jpg", "A model holds the Royale box in a warm, mirrored dressing room"),
      g("/work/duke-and-dor/red.jpg", "A model in a red dress holds a bottle to her eye against red curtains"),
      g("/work/duke-and-dor/valentine.jpg", "A couple embraces with a gift box against a red backdrop"),
      g("/work/duke-and-dor/noir.jpg", "A couple in black lean close, the blue Noir bottle between them"),
    ],
  },
  {
    slug: "neelow",
    client: "Neelow",
    project: "Brand identity and packaging",
    oneLiner: "Three scents, three moods, one shelf.",
    services: ["branding"],
    industry: "Fragrance",
    format: "showcase",
    tint: "sand",
    cover: img("/work/neelow/cover.jpg", "Neelow Smoked Amber bottle beside its orange box with coconut artwork, in warm window light"),
    summary:
      "Naming, identity and packaging for a fragrance line: Marine Voltage, Smoked Amber and Velvet Whisper, each with its own notes artwork.",
    role: ["Brand identity", "Packaging", "Label design", "Collaterals"],
    gallery: [
      g("/work/neelow/marine-voltage.jpg", "Marine Voltage bottle and citrus-print box"),
      g("/work/neelow/velvet-whisper.jpg", "Velvet Whisper bottle and lavender box"),
      g("/work/neelow/notes.jpg", "Marine Voltage notes card: citrus, shells and wood"),
      g("/work/neelow/wordmark.jpg", "The Neelow wordmark in black on white"),
    ],
  },
  {
    slug: "energise",
    client: "Energise Boutique Resorts",
    project: "Promotional campaign",
    oneLiner: "A weekend with friends, shot as the ad.",
    services: ["shoots", "social", "campaigns"],
    industry: "Hospitality",
    year: "2025",
    format: "showcase",
    tint: "lime",
    cover: img("/work/energise/cover.jpg", "Two friends float on a pink flamingo ring in the resort pool"),
    summary:
      "We brought a group of friends to the resort and let the stay become the campaign: yoga on the lawn, brunch by the pool, a ride at sunset.",
    role: ["Concept", "Photography", "Reels", "Social posts"],
    gallery: [
      g("/work/energise/horse.jpg", "A rider and horse silhouetted at sunset by the gazebo"),
      g("/work/energise/brunch.jpg", "Brunch spread with mimosas by the pool"),
      g("/work/energise/yoga.jpg", "Morning yoga on the resort lawn"),
      g("/work/energise/poolside.jpg", "Friends talking at a poolside table"),
    ],
  },
  {
    slug: "etherreal",
    client: "Etherreal by Jahanavi Singh",
    project: "Brand identity and collaterals",
    oneLiner: "A fashion label dressed in its own prints.",
    services: ["branding"],
    industry: "Fashion",
    format: "showcase",
    tint: "blush",
    cover: img("/work/etherreal/print.jpg", "Etherreal printed collateral on a table: cards with the swirl mark and lotus pattern"),
    summary:
      "Identity, patterns and print for a fashion label: invitations, tags, stickers, bags and a welcome standee, all in a hand-drawn Indian palette.",
    role: ["Logo", "Patterns", "Invitations", "Tags & labels", "Packaging"],
    gallery: [
      g("/work/etherreal/cover.jpg", "Etherreal bag print with palace and garden illustration"),
      g("/work/etherreal/tag.jpg", "Woven Etherreal label on blush fabric"),
      g("/work/etherreal/sticker.jpg", "Round sticker with the swirl mark in white on deep rose"),
      g("/work/etherreal/box.jpg", "An open shipping box lined with Etherreal tissue"),
    ],
  },
  {
    slug: "acadzo",
    client: "Acadzo",
    project: "Brand identity and stationery",
    oneLiner: "A learning brand kids would wear on a hoodie.",
    services: ["branding"],
    industry: "Education",
    format: "showcase",
    tint: "paper",
    cover: img("/work/acadzo/cover.jpg", "Acadzo stationery set in teal and orange: letterhead, envelopes, cards and a phone"),
    summary:
      "An identity for a learning programme, from the arrow mark and patterns to books, certificates, merch and report cards.",
    role: ["Logo", "Patterns", "Stationery", "Books", "Merchandise"],
    gallery: [
      g("/work/acadzo/patterns.jpg", "Acadzo arrow patterns in teal and orange"),
      g("/work/acadzo/book.jpg", "The Root level workbook cover"),
      g("/work/acadzo/hoodie.jpg", "Teal hoodies with the mascot and 'First learn, then conquer'"),
      g("/work/acadzo/guide.jpg", "Brand guide page: logo, colours, type and app icons"),
    ],
  },
  {
    slug: "vakratunda",
    client: "Vakratunda Group",
    project: "Brand identity and company profile",
    oneLiner: "A redevelopment brand that holds up on a building site.",
    services: ["branding"],
    industry: "Real estate",
    format: "showcase",
    tint: "sand",
    cover: img("/work/vakratunda/cover.jpg", "Vakratunda navy stationery with gold pattern on a grey desk"),
    summary: "A mark, a navy-and-gold system and patterns that work on letterheads, hoardings and safety helmets.",
    role: ["Logo", "Patterns", "Stationery", "Company profile", "Site branding"],
    gallery: [
      g("/work/vakratunda/site.jpg", "Vakratunda banner on a building under construction"),
      g("/work/vakratunda/helmet.jpg", "Black safety helmet with the gold mark"),
      g("/work/vakratunda/pattern.jpg", "Pattern construction in gold on navy"),
    ],
  },
  {
    slug: "with-love-lila",
    client: "With Love, Lila",
    project: "Brand identity and packaging",
    oneLiner: "Lipstick-red, start to finish.",
    services: ["branding"],
    industry: "Beauty",
    format: "showcase",
    tint: "blush",
    cover: img("/work/with-love-lila/cover.jpg", "A red With Love, Lila shopping bag on a red stage with velvet curtains"),
    summary: "A heart mark, a script wordmark and packaging in one confident red.",
    role: ["Logo", "Packaging", "Business cards", "Thank-you cards"],
    gallery: [
      g("/work/with-love-lila/lipstick.jpg", "Red lipstick with the heart mark on the cap"),
      g("/work/with-love-lila/logo.jpg", "The Lila wordmark and heart mark"),
      g("/work/with-love-lila/cards.jpg", "Business card options in red and pink"),
    ],
  },
  {
    slug: "niche-tea",
    client: "Niche Tea Blends",
    project: "Brand identity",
    oneLiner: "A tea brand with a face you remember.",
    services: ["branding"],
    industry: "Food & drink",
    format: "showcase",
    tint: "lime",
    cover: img("/work/niche-tea/cover.jpg", "Niche Tea mark: a woman holding a cup inside an arched window, line art on orange"),
    summary: "An illustrated mark, palette and stationery for a tea brand selling to cafés and homes.",
    role: ["Logo", "Colour", "Typography", "Stationery"],
    gallery: [
      g("/work/niche-tea/green.jpg", "Niche Tea mark in white on green"),
      g("/work/niche-tea/guide.jpg", "Niche Tea brand sheet with palette and type"),
      g("/work/niche-tea/card.jpg", "Niche Tea business card"),
    ],
  },
  {
    slug: "mostly-run-club",
    client: "Mostly Run Club",
    project: "Brand identity and community events",
    oneLiner: "Stop running. Start running.",
    services: ["branding", "campaigns"],
    industry: "Community",
    format: "showcase",
    tint: "paper",
    cover: img("/work/mostly-run-club/cover.jpg", "Round Mostly Run Club coaster: red script logo on pale blue"),
    summary: "A loud script identity for a run club that's as much about the coffee after as the kilometres before.",
    role: ["Logo", "Coasters", "Menus", "Event communication"],
    gallery: [
      g("/work/mostly-run-club/coaster.jpg", "Red coaster with the Mostly Run Club logo"),
      g("/work/mostly-run-club/menu.jpg", "Post-run menu: hydration and nibbles"),
    ],
  },
  {
    slug: "tasmmay",
    client: "Tasmmay",
    project: "Brand identity and print",
    oneLiner: "Bright, kind and clear, for parents who need it to be.",
    services: ["branding"],
    industry: "Education & care",
    format: "showcase",
    tint: "sand",
    cover: img("/work/tasmmay/cover.jpg", "Tasmmay branding board: turtle wordmark, colourful circles and a child development school sign"),
    summary: "A friendly turtle mark and a soft palette for a child development school, carried through brochures and invitations.",
    role: ["Logo", "Brochure", "Invitations", "Visiting cards"],
    gallery: [
      g("/work/tasmmay/invite.jpg", "Illustrated inauguration invite with the turtle mascot"),
      g("/work/tasmmay/brochure.jpg", "Tasmmay tri-fold brochure"),
    ],
  },
  {
    slug: "atharva-realty",
    client: "Atharva Realty",
    project: "Social media, launches and lead generation",
    oneLiner: "Real estate content people stay for.",
    services: ["social", "shoots", "campaigns"],
    industry: "Real estate",
    format: "showcase",
    tint: "lime",
    cover: { kind: "type", big: "Monthly reels", small: "Real places, real people", alt: "Monthly short-form video for Atharva Realty" },
    summary:
      "A monthly short-form strategy for a Maharashtra developer: real locations, lifestyle stories and clear project communication instead of offer-led ads.",
    role: ["Social media strategy", "Content strategy", "Creative direction", "Photography", "Videography", "Launch & lead campaigns"],
    gallery: [],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** Brands named in the copy doc's work list (some have no website assets yet). */
export const CLIENTS: { name: string; sector: string; slug?: string }[] = [
  { name: "Atlantis Pool", sector: "Pools", slug: "atlantis-pool" },
  { name: "Atharva Realty", sector: "Real estate", slug: "atharva-realty" },
  { name: "Coco Marina", sector: "Real estate", slug: "coco-marina" },
  { name: "August Villas", sector: "Real estate", slug: "august-villas" },
  { name: "Duke & D'or", sector: "Fragrance", slug: "duke-and-dor" },
  { name: "Energise", sector: "Hospitality", slug: "energise" },
  { name: "Neelow", sector: "Fragrance", slug: "neelow" },
  { name: "Etherreal", sector: "Fashion", slug: "etherreal" },
  { name: "Acadzo", sector: "Education", slug: "acadzo" },
  { name: "Vakratunda", sector: "Real estate", slug: "vakratunda" },
  { name: "With Love, Lila", sector: "Beauty", slug: "with-love-lila" },
  { name: "Niche Tea", sector: "Food & drink", slug: "niche-tea" },
  { name: "Mostly Run Club", sector: "Community", slug: "mostly-run-club" },
  { name: "Tasmmay", sector: "Education", slug: "tasmmay" },
  { name: "Waywell", sector: "Events" },
  { name: "Raju ki Chai", sector: "Food & drink" },
  { name: "Wowel Tours", sector: "Travel" },
  { name: "Nirali NG", sector: "Social" },
  { name: "Zanuff", sector: "Social" },
];

export const countFor = (s: Service | "all") =>
  s === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.services.includes(s)).length;
