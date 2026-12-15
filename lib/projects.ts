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

export type Beat = { label: string; title?: string; body: string[]; list?: string[] };

export type Swatch = { hex: string; name?: string };

/** The brand's own kit, shown only on its own page: the one place its colours are used. */
export type Kit = {
  /** Plate ground and the colour the logo is drawn in. */
  bg: string;
  ink: string;
  palette: Swatch[];
  fonts?: { name: string; role: string }[];
  /** Short line under the logo, e.g. the brand attributes. */
  note?: string;
};

/** A titled run of gallery images. */
export type Chapter = { title: string; body?: string; items: Media[] };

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
  /** Key into public/logos (lib/logos.ts). */
  logo?: string;
  kit?: Kit;
  /** The previous logo, for a before/after (a logo mask key or an image). */
  before?: Media;
  link?: { label: string; href: string };
  gallery: Media[];
  /** Titled gallery sections; shown after `gallery`. */
  chapters?: Chapter[];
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
    project: "Rebrand, chemicals packaging, social media and founder-led content",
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
      "India's No. 1 swimming pool manufacturer, with a new wave mark, a chemicals sub-brand and an audience: real sites, real mistakes and a founder who got comfortable on camera.",
    role: [
      "Logo redesign",
      "Brand identity",
      "Chemicals packaging",
      "Product range branding",
      "Content strategy",
      "Art direction",
      "Photography",
      "Videography",
      "Community management",
    ],
    logo: "atlantis-pool",
    kit: {
      bg: "#F7DB5F",
      ink: "#1467B0",
      note: "Pool blue, sky, sand and sun.",
      palette: [
        { hex: "#1467B0", name: "Pool blue" },
        { hex: "#74C7DD", name: "Shallow end" },
        { hex: "#F5E9D6", name: "Sand" },
        { hex: "#EDEAE4", name: "Stone" },
        { hex: "#F7DB5F", name: "Sun" },
      ],
    },
    stats: [
      { value: "200 → 50K+", label: "Instagram followers" },
      { value: "8.2M", label: "views on a single reel" },
      { value: "183K", label: "likes on that reel" },
    ],
    beats: [
      {
        label: "The company",
        title: "India's No. 1 pool manufacturer, in India and Dubai.",
        body: [
          "Atlantis builds swimming pools and everything around them: FRP pools, chlorine-free pool systems under Claryx, pool liners and PVC membranes with a 10-year warranty. The range had grown faster than the brand holding it together.",
        ],
      },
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
        label: "Identity",
        title: "Water you can recognise from across the street.",
        body: [
          "We redesigned the logo around a stack of waves that reads as water at any size, and set it in a palette of pool blue, sand and sun. The same waves, folded into a shield, became the mark for Atlantis Pool Chemicals, and carried the branding across the chemicals packaging and the wider product range.",
        ],
        list: ["Logo redesign", "Brand identity refinement", "Chemicals sub-brand and packaging", "Product range branding"],
      },
      {
        label: "Outcome",
        body: [
          "From roughly 200 to more than 50,000 followers. One reel reached 8.2 million views, 183,000 likes and 2,587 shares; others reached 182,000 and 269,000 views. Enquiries started arriving in the DMs before the first meeting.",
        ],
      },
    ],
    gallery: [],
    chapters: [
      {
        title: "The wave mark",
        body: "Stacked waves, one rhythm, built to hold up at the size of a sticker or a pool wall.",
        items: [
          g("/work/atlantis-pool/id-logo.jpg", "Atlantis Pool logo in white on pool blue"),
          g("/work/atlantis-pool/mark.jpg", "The Atlantis wave mark in two blues on white"),
          g("/work/atlantis-pool/id-mark.jpg", "The wave mark alone, white on blue"),
          g("/work/atlantis-pool/id-type.jpg", "Atlantis Pool type specimen in blue on white"),
          g("/work/atlantis-pool/id-palette.jpg", "The brand palette: pool blue, shallow blue, sand, stone and sun yellow"),
        ],
      },
      {
        title: "Out in the sun",
        body: "The mark tried on the things a pool summer is made of.",
        items: [
          g("/work/atlantis-pool/id-umbrella.jpg", "The wave mark on a yellow-and-white beach umbrella against blue sky"),
          g("/work/atlantis-pool/id-surfboard.jpg", "A striped surfboard against a wall printed with the waves"),
          g("/work/atlantis-pool/id-shutter.jpg", "The waves painted across a blue and yellow roller shutter"),
          g("/work/atlantis-pool/id-float.jpg", "A yellow pool float drifting over the waves in the water"),
        ],
      },
      {
        title: "Atlantis Pool Chemicals",
        body: "The same waves, folded into a shield, for the chemicals range.",
        items: [
          g("/work/atlantis-pool/chem-logo.jpg", "Atlantis Pool Chemicals logo: the wave shield above the wordmark"),
          g("/work/atlantis-pool/chem-shield.jpg", "The wave shield in white on pool blue"),
          g("/work/atlantis-pool/chem-shield-yellow.jpg", "The wave shield in blue on sun yellow"),
        ],
      },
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
    project: "Logo, packaging, labels and brand book",
    oneLiner: "A fragrance that whispers rather than shouts.",
    services: ["branding"],
    industry: "Fragrance",
    format: "showcase",
    tint: "sand",
    cover: img("/work/neelow/cover.jpg", "Neelow Smoked Amber bottle beside its orange box with coconut artwork, in warm window light"),
    summary:
      "A fragrance house built on quiet luxury: a wordmark that flows like scent, three boxes with their own notes artwork and a brand book to keep it all hushed and consistent.",
    role: ["Logo", "Fragrance packaging", "Product labels", "Brand book", "Fragrance, gift and thank-you cards"],
    logo: "neelow",
    kit: {
      bg: "#201712",
      ink: "#FAF0D6",
      note: "Quiet luxury · Natural essence · Modern elegance · Original wear",
      palette: [
        { hex: "#53392A" },
        { hex: "#956F4B" },
        { hex: "#201712" },
        { hex: "#FAF0D6" },
      ],
      fonts: [
        { name: "Baskervville", role: "Headlines" },
        { name: "Poppins", role: "Text" },
      ],
    },
    beats: [
      {
        label: "The brand",
        title: "Natural inspiration, modern luxury.",
        body: [
          "Neelow makes fragrances that reflect individuality and leave a lasting impression. It is built on quiet luxury, timeless elegance and personal expression: a refined fragrance experience that still feels accessible.",
        ],
      },
      {
        label: "The brief",
        body: [
          "Logo design, fragrance packaging, product labels, and a brand book defining Neelow's visual identity, typography, colour palette, personality and design language.",
        ],
      },
      {
        label: "The idea",
        title: "Let the name unfold slowly, like a scent.",
        body: [
          "Like fragrance itself, the wordmark reveals its character gradually. The flowing connection between the letterforms captures the movement of scent: soft, continuous and enduring. It is elegant in its simplicity, a luxury that whispers rather than shouts.",
          "Each of the three scents, Marine Voltage, Smoked Amber and Velvet Whisper, got its own box built from its notes: citrus and shells, coconut and amber, lavender and magnolia.",
        ],
      },
      {
        label: "What we made",
        body: [],
        list: ["Wordmark", "Colour palette and typography", "Packaging for three scents", "Product labels", "Fragrance note cards", "Gift card and envelope", "Thank-you card", "Brand book"],
      },
    ],
    gallery: [],
    chapters: [
      {
        title: "Three scents",
        items: [
          g("/work/neelow/marine-voltage.jpg", "Marine Voltage bottle and citrus-print box"),
          g("/work/neelow/velvet-whisper.jpg", "Velvet Whisper bottle and lavender box"),
          g("/work/neelow/notes.jpg", "Marine Voltage notes artwork: citrus, shells and wood"),
          g("/work/neelow/card-velvet.jpg", "Velvet Whisper note card: lavender, magnolia and pine"),
          g("/work/neelow/card-amber.jpg", "Smoked Amber note card: coconut, vanilla and amber"),
          g("/work/neelow/card-marine.jpg", "Marine Voltage note card: shell, lime and orange"),
        ],
      },
      {
        title: "The brand book",
        body: "Cream, espresso and amber, with Baskervville doing the talking.",
        items: [
          g("/work/neelow/book-cover.jpg", "Neelow brand guidelines cover: the wordmark over a warm, blurred bottle"),
          g("/work/neelow/book-wordmark.jpg", "Brand overview page explaining the flowing wordmark"),
          g("/work/neelow/book-logo.jpg", "Logo page: the wordmark in cream on espresso and in espresso on cream"),
          g("/work/neelow/book-imagery-1.jpg", "Brand imagery: the wordmark beside a bottle on a gold plinth"),
          g("/work/neelow/book-imagery-2.jpg", "Brand imagery: a hand holding a bottle in amber light"),
          g("/work/neelow/book-imagery-3.jpg", "Brand imagery: the Velvet Bloom bottle on dark stone"),
        ],
      },
      {
        title: "Little things in the box",
        items: [
          g("/work/neelow/gift-card.jpg", "Neelow gift card envelope in a bronze gradient"),
          g("/work/neelow/gift-card-front.jpg", "Gift card: 'A little something for you'"),
          g("/work/neelow/thanks-front.jpg", "Thank-you card with the wordmark in cream on brown"),
          g("/work/neelow/thanks-back.jpg", "Back of the thank-you card: 'It was refined for you. Now, it's yours to wear.'"),
        ],
      },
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
    project: "Rebrand: logo, identity, company profile and website",
    oneLiner: "Fifty years of trust, redrawn as one mark.",
    services: ["branding"],
    industry: "Real estate",
    year: "2026",
    format: "showcase",
    tint: "sand",
    cover: img("/work/vakratunda/skyline.jpg", "The new Vakratunda emblem in white over the Mumbai skyline at night"),
    summary:
      "A complete brand transformation for a Mumbai developer founded in 1973: a new emblem drawn from Lord Ganesha and the letter V, carried from letterheads to hard hats.",
    role: ["Logo redesign", "Visual identity", "Company profile", "Business cards", "Letterheads", "Site & social collateral", "Website"],
    logo: "vakratunda",
    before: g("/work/vakratunda/old-logo.jpg", "The previous Vakratunda logo: a multicoloured building icon with the tagline 'Dedicated To Build Value'"),
    link: { label: "vakratundagroup.com", href: "https://vakratundagroup.com/" },
    kit: {
      bg: "#0B2142",
      ink: "#E6A3A0",
      note: "Premium · Trustworthy · Progressive · Human-centric · Enduring",
      palette: [
        { hex: "#0B2142", name: "Himalayan Midnight" },
        { hex: "#CC6666", name: "Coral Sandstone" },
        { hex: "#E6A3A0", name: "Coral, light" },
        { hex: "#FFFFFF", name: "Snow White" },
      ],
      fonts: [
        { name: "DM Serif", role: "Headlines" },
        { name: "Montserrat", role: "Text" },
      ],
    },
    beats: [
      {
        label: "The group",
        title: "Five decades of addresses across Mumbai.",
        body: [
          "Established in 1973, Vakratunda Group is an MCHI-CREDAI member with residential, commercial and redevelopment projects across Mumbai City, the Western Suburbs and Thane. Built on integrity and timely delivery, it turns spaces into modern experiences and addresses into aspirations.",
        ],
      },
      {
        label: "The brief",
        title: "Modernise it. Keep every bit of the trust.",
        body: [
          "We led a complete brand transformation: a redesigned logo and a cohesive identity across the touchpoints a developer lives on, from business cards, letterheads and the company profile to site boards, vehicles and the website.",
        ],
      },
      {
        label: "The idea",
        title: "Ganesha, abstracted. A V, hidden in plain sight.",
        body: [
          "Vakratunda is a name for Lord Ganesha. The emblem abstracts the iconic elements of Ganesha's face into a minimal, stylised form, a quiet homage to the brand's roots rather than a literal one.",
          "The letter V is built into that form. Turned in a spiral, it locks into one standalone symbol, versatile enough for digital, print and architectural spaces. It is more than a mark: form and function, and a bolder, forward-looking presence for the group.",
        ],
      },
      {
        label: "What we made",
        body: [],
        list: [
          "Logo",
          "Colour palette and typography",
          "Company profile",
          "Business cards, letterheads and envelopes",
          "Identity cards",
          "T-shirts, caps and tote bags",
          "Safety vests and helmets",
          "Truck branding",
          "Billboards and site signage",
          "Social media and website creatives",
          "Website",
        ],
      },
    ],
    gallery: [],
    chapters: [
      {
        title: "The emblem",
        body: "The letter V, Ganesha's form, a spiral, one emblem.",
        items: [
          g("/work/vakratunda/meaning.jpg", "Logo construction: the letter V, the Ganesha-inspired form, the spiral and the final emblem"),
          g("/work/vakratunda/construction.jpg", "The emblem in white line on navy over its construction grid"),
          g("/work/vakratunda/emblem-coral.jpg", "The emblem and wordmark in coral on dark stone"),
          g("/work/vakratunda/emblem-navy.jpg", "The emblem and wordmark in coral on navy with the brand pattern"),
          g("/work/vakratunda/lockup.jpg", "Horizontal lockup with the line 'Opening New Doors to Your Future'"),
          g("/work/vakratunda/scale.jpg", "The logo at decreasing sizes and as app icons in white, coral and navy"),
        ],
      },
      {
        title: "On site",
        body: "A developer's brand spends most of its life outdoors.",
        items: [
          g("/work/vakratunda/billboard.jpg", "A Vakratunda billboard against a sunset sky"),
          g("/work/vakratunda/site-sign.jpg", "A 'Site under development' sign beside construction barriers"),
          g("/work/vakratunda/safety.jpg", "An orange safety vest and a white helmet carrying the emblem"),
          g("/work/vakratunda/truck.jpg", "A navy truck with the emblem and wordmark on its side"),
        ],
      },
      {
        title: "At the office",
        items: [
          g("/work/vakratunda/letterhead.jpg", "Vakratunda letterhead on a desk with a pen and notebook"),
          g("/work/vakratunda/envelope.jpg", "A dark envelope with the emblem on navy and grey paper"),
          g("/work/vakratunda/id-card.jpg", "An identity card and lanyard with the emblem pattern"),
          g("/work/vakratunda/tote.jpg", "A navy tote bag with the coral emblem on a cane chair"),
          g("/work/vakratunda/polo.jpg", "Navy polo shirts with the emblem on the chest and back"),
          g("/work/vakratunda/cap.jpg", "A navy cap with the emblem in white"),
        ],
      },
      {
        title: "On screens",
        items: [
          g("/work/vakratunda/phones.jpg", "Instagram stories: 'Better lives' and 'Spaces that belong to you'"),
          g("/work/vakratunda/social.jpg", "Three Instagram posts of residential towers with the coral wordmark"),
        ],
      },
    ],
  },
  {
    slug: "pioneer-realty",
    client: "Pioneer Realty",
    project: "Brand identity, logo and brand book",
    oneLiner: "Nature homes, with a century behind them.",
    services: ["branding"],
    industry: "Real estate",
    format: "showcase",
    tint: "blush",
    cover: img("/work/pioneer-realty/cover.jpg", "Pioneer Realty brand book cover: the gold monogram and wordmark on deep nightshade purple"),
    summary:
      "An identity for a villa developer making contemporary nature homes: a gold monogram, a nightshade palette, a brand pattern and a coffee table book to carry them.",
    role: ["Primary and secondary logo", "Brand pattern", "Colour and typography", "Brand book", "Corporate deck template", "Coffee table book"],
    logo: "pioneer-realty",
    kit: {
      bg: "#2D2152",
      ink: "#F4D99E",
      note: "Second homes in the sweet embrace of nature.",
      palette: [
        { hex: "#2D2152", name: "Nightshade" },
        { hex: "#F4D99E", name: "Gold" },
        { hex: "#A48948", name: "Gold, deep" },
        { hex: "#E8E5FB", name: "Lilac" },
        { hex: "#EDE5DA", name: "Ivory" },
        { hex: "#000005", name: "Ebony" },
      ],
      fonts: [
        { name: "Inlander", role: "Display" },
        { name: "Gill Sans", role: "Text" },
      ],
    },
    beats: [
      {
        label: "The brand",
        title: "A century of legacy, applied to second homes.",
        body: [
          "Pioneer Realty develops villas that specialise in contemporary nature homes. Backed by more than a hundred years of family legacy, it brings together modern architecture, scenic locations, sustainable living and hospitality to create premium second-home experiences.",
        ],
      },
      {
        label: "The brief",
        body: [
          "Brand identity and logo design, with a brand book that defines the brand's vision, positioning, visual language and identity.",
        ],
      },
      {
        label: "The idea",
        title: "Quiet gold on deep nightshade.",
        body: [
          "A monogram of interlocking forms turning around a single point, set in gold against a deep nightshade purple, with lilac and ivory to soften it. Repeated, the monogram becomes the brand pattern: lattice-like on ebony, tonal on nightshade.",
          "The coffee table book puts it all to work, from the founder's story in Amba Ghat to the villas themselves.",
        ],
      },
      {
        label: "What we made",
        body: [],
        list: ["Primary logo", "Secondary logo", "Brand pattern", "Brand colours", "Typography", "Corporate deck and company profile template", "Coffee table book"],
      },
    ],
    gallery: [],
    chapters: [
      {
        title: "The marks",
        items: [
          g("/work/pioneer-realty/primary.jpg", "Primary logo: the gold monogram above the wordmark on nightshade"),
          g("/work/pioneer-realty/secondary.jpg", "Secondary logo: monogram and wordmark side by side in gold on nightshade"),
          g("/work/pioneer-realty/logo-colours.jpg", "The logo across the six brand colours"),
          g("/work/pioneer-realty/palette.jpg", "Brand colours: lilac, gold, nightshade, seashell, ivory and ebony"),
          g("/work/pioneer-realty/typography.jpg", "Typography: Inlander for display and Gill Sans for text"),
          g("/work/pioneer-realty/pattern-ebony.jpg", "Brand pattern in ivory on ebony"),
          g("/work/pioneer-realty/pattern-nightshade.jpg", "Brand pattern, tonal on nightshade"),
        ],
      },
      {
        title: "The coffee table book",
        body: "Square, pattern-lined and told in the brand's own voice.",
        items: [
          g("/work/pioneer-realty/booklet-pattern.jpg", "Endpaper printed with the gold brand pattern on cream"),
          g("/work/pioneer-realty/booklet-journey.jpg", "'The Journey' spread: the founder's story beside a villa bedroom"),
          g("/work/pioneer-realty/booklet-vision.jpg", "Vision and mission cards above a glass-walled villa living room"),
          g("/work/pioneer-realty/booklet-about.jpg", "'About Us' page: 'Nature is not a place to visit. It is home.'"),
          g("/work/pioneer-realty/booklet-homes.jpg", "'Our Homes' page with the luxury and premium villas"),
          g("/work/pioneer-realty/booklet-pool.jpg", "A villa pool at dusk with a pull quote on sustainability"),
          g("/work/pioneer-realty/booklet-legacy.jpg", "'Our Legacy' page beside a villa lounge"),
          g("/work/pioneer-realty/booklet-back.jpg", "Back cover with the monogram pattern on nightshade"),
        ],
      },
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
    project: "Logo, brand identity, stationery and social",
    oneLiner: "Stop running. Start running.",
    services: ["branding", "social", "campaigns"],
    industry: "Community",
    format: "showcase",
    tint: "paper",
    cover: img("/work/mostly-run-club/cover.jpg", "Round Mostly Run Club coaster: red script logo on pale blue"),
    summary:
      "A Gen Z running community that's as much about the coffee after as the kilometres before, with an identity that's bold, bright and a little unruly.",
    role: ["Logo", "Brand identity", "Branding stationery", "Coasters and menus", "Social media creatives"],
    logo: "mostly-run-club",
    kit: {
      bg: "#BFE3E3",
      ink: "#C8232A",
      note: "Bold · Bright · Energetic · Unconventional",
      palette: [
        { hex: "#C8232A" },
        { hex: "#BFE3E3" },
        { hex: "#FFFFFF" },
      ],
    },
    beats: [
      {
        label: "The club",
        title: "Movement, energy and self-expression.",
        body: [
          "Mostly Run Club is a running community with a fresh, Gen Z personality. It brings a fun, vibrant and inclusive approach to running, and it wanted to look like it: loud, bright and never too serious.",
        ],
      },
      {
        label: "The brief",
        body: ["Logo design, branding stationery, social media creatives and a complete brand identity for a new-generation running community."],
      },
      {
        label: "The idea",
        title: "Mostly running. Partly hydrating.",
        body: [
          "A fast, hand-written 'Mostly' over a chunky RUN CLUB, with the tagline crossed out and corrected on the fly: stop running, start hydrating. Track red and a cool-down blue keep it energetic, on a coaster or a phone screen.",
        ],
      },
    ],
    gallery: [
      g("/work/mostly-run-club/wordmark.jpg", "The Mostly Run Club logo in red: 'stop running start running.'"),
      g("/work/mostly-run-club/coaster.jpg", "Red coaster with 'Mostly' and 'hydrating' in pale blue"),
      g("/work/mostly-run-club/coaster-hydrating.jpg", "Pale blue coaster with 'Mostly' and 'hydrating' in red"),
      g("/work/mostly-run-club/coaster-red.jpg", "Red coaster with the full logo in pale blue"),
      g("/work/mostly-run-club/menu.jpg", "Post-run menu cover: 'Mostly' on an arched red card"),
      g("/work/mostly-run-club/menu-inside.jpg", "Post-run menu: hydration and nibbles, any one of each"),
    ],
  },
  {
    slug: "tasmmay",
    client: "Tasmmay",
    project: "Logo, mascot and branding stationery",
    oneLiner: "A turtle called Tara, for children who grow at their own pace.",
    services: ["branding"],
    industry: "Education & care",
    format: "showcase",
    tint: "sand",
    cover: img("/work/tasmmay/cover.jpg", "Tasmmay flyer: turtle wordmark, services list and children playing with blocks"),
    summary:
      "A warm, playful identity for a child development and therapy centre: a turtle wordmark, a mascot with her own story, and print that parents actually read.",
    role: ["Logo", "Mascot and mascot story", "Brand story, colours and type", "Business cards", "Brochure", "Launch invite", "Outdoor boards and signage"],
    logo: "tasmmay",
    kit: {
      bg: "#FFF8EC",
      ink: "#F2853A",
      note: "Warm · Playful · Nurturing",
      palette: [
        { hex: "#F2853A" },
        { hex: "#5FD3E0" },
        { hex: "#8EE08A" },
        { hex: "#F7D56A" },
        { hex: "#5BB6EA" },
      ],
    },
    beats: [
      {
        label: "The centre",
        title: "Early intervention, with parents in the room.",
        body: [
          "Tasmmay supports children through early intervention, developmental assessments and personalised care: speech and language therapy, occupational therapy, behavioural support and parent guidance. Every child grows at their own pace, and parents get counselling, training and family support along the way.",
        ],
      },
      {
        label: "The brief",
        body: [
          "Logo design, mascot development and branding stationery, with an identity that feels warm, playful and nurturing: friendly enough for children, reassuring enough for parents.",
        ],
      },
      {
        label: "The idea",
        title: "Slow and steady is the point.",
        body: [
          "A turtle swims through the middle of the wordmark, bubbles rising off the end. She became Tara, the mascot with her own story, who turns up on the invite, the brochure and the boards outside, so a child recognises the place before they walk in.",
        ],
      },
      {
        label: "What we made",
        body: [],
        list: ["Logo", "Brand story, colours and typography", "Mascot and mascot story (Tara)", "Business cards", "Brochure", "Launch invite", "Outdoor branding boards", "School signage"],
      },
    ],
    gallery: [
      g("/work/tasmmay/logo.jpg", "The Tasmmay wordmark in pastel colours with the turtle swimming through it"),
      g("/work/tasmmay/board.jpg", "Outdoor board: the wordmark with 'Child development school & day care'"),
      g("/work/tasmmay/invite.jpg", "Illustrated inauguration invite with Tara the turtle walking a garden path"),
      g("/work/tasmmay/brochure.jpg", "Tasmmay tri-fold brochure, outside, with Tara at the front"),
      g("/work/tasmmay/brochure-inside.jpg", "Inside the brochure: the developmental pathway, infrastructure and promise"),
      g("/work/tasmmay/card-front.jpg", "Business card front: the wordmark with pastel rings"),
      g("/work/tasmmay/card-back.jpg", "Business card back in orange with contact details"),
    ],
  },
  {
    slug: "wowel-tours",
    client: "Wowel Tours",
    project: "Logo redesign and brand stationery",
    oneLiner: "A W that takes off.",
    services: ["branding"],
    industry: "Travel",
    format: "showcase",
    tint: "lime",
    cover: img("/work/wowel-tours/cover.jpg", "The Wowel Tours logo in orange on pale sky blue, a flight path drawn off the W"),
    summary:
      "A refreshed identity for a travel company that plans trips people remember: a hand-drawn W with a flight path, and stationery that keeps every touchpoint on the same itinerary.",
    role: ["Logo redesign", "Brand stationery", "Business cards"],
    logo: "wowel-tours",
    kit: {
      bg: "#086868",
      ink: "#DCE020",
      note: "Fresh · Modern · Made for exploring",
      palette: [
        { hex: "#F07020" },
        { hex: "#CDE8F2" },
        { hex: "#086868" },
        { hex: "#DCE020" },
      ],
    },
    beats: [
      {
        label: "The company",
        body: [
          "Wowel Tours creates memorable travel experiences, helping people explore destinations through thoughtfully planned trips. The aim: travel that's more accessible, more enjoyable and hassle-free.",
        ],
      },
      {
        label: "The brief",
        body: [
          "Redesign the logo into a refreshed, distinctive identity, and design the stationery so the brand stays consistent across its communication and official materials.",
        ],
      },
      {
        label: "The idea",
        title: "The excitement of the trip, in one stroke.",
        body: [
          "A loose, brush-written W whose last stroke lifts off into a flight path and an arrow, paired with a sturdy WOWEL TOURS. Orange on sky blue or lime on deep teal, so it stays recognisable on a card, a bag tag or a screen.",
        ],
      },
    ],
    gallery: [
      g("/work/wowel-tours/logo-teal.jpg", "The logo in lime on deep teal"),
      g("/work/wowel-tours/card-front.jpg", "Business card front: the logo in orange on pale blue"),
      g("/work/wowel-tours/card-back.jpg", "Business card back with the W mark and the founder's details"),
      g("/work/wowel-tours/mark-light.jpg", "The W mark alone in orange on pale blue"),
      g("/work/wowel-tours/mark-teal.jpg", "The W mark alone in lime on teal"),
    ],
  },
  {
    slug: "rishumi",
    client: "Rishumi",
    project: "Logo redesign and brand guideline",
    oneLiner: "Sushi, smoothies and salads, in one bowl.",
    services: ["branding"],
    industry: "Food & drink",
    format: "showcase",
    tint: "paper",
    cover: img("/work/rishumi/cover.jpg", "Rishumi takeaway bowls with olive-green bowl icons on cream sleeves"),
    summary:
      "A redesigned logo, a bowl-shaped icon and a short brand guideline for a sushi, smoothie and salad brand, tried out on bowls, chopsticks and bottles.",
    role: ["Logo redesign", "Icon mark", "Colours and typography", "Brand guideline", "Packaging mockups"],
    logo: "rishumi",
    kit: {
      bg: "#F7DFBE",
      ink: "#5D672D",
      palette: [
        { hex: "#5D672D" },
        { hex: "#E75E25" },
        { hex: "#F7DFBE" },
      ],
      fonts: [
        { name: "Surgena", role: "Logo & headlines" },
        { name: "Acumin", role: "Text" },
      ],
    },
    beats: [
      {
        label: "The work",
        title: "A bowl hidden in the name.",
        body: [
          "The 'u' in Rishumi became a bowl, with a small spiral of salmon sitting in it. It works as the full wordmark, as an icon on its own and reversed out of matcha green, and it fits on a chopstick sleeve as easily as a bottle label.",
        ],
        list: ["Logo redesign", "Icon mark", "Colours and typography", "Brand guideline", "Packaging mockups"],
      },
    ],
    gallery: [
      g("/work/rishumi/guide-cover.jpg", "Rishumi brand guideline cover in olive green on cream"),
      g("/work/rishumi/guide-logo.jpg", "Logo page: the bowl-shaped u and the spiral mark annotated"),
      g("/work/rishumi/guide-system.jpg", "Logo, icon mark and reversed versions"),
      g("/work/rishumi/guide-colours.jpg", "Colours used: matcha green, salmon orange and rice paper"),
      g("/work/rishumi/guide-fonts.jpg", "Fonts: Surgena SemiBold and Acumin Variable Concept"),
      g("/work/rishumi/bowl.jpg", "A ceramic bowl, spoon and chopsticks with the wordmark on an olive tray"),
      g("/work/rishumi/chopsticks.jpg", "Two chopstick sleeves printed with the logo"),
      g("/work/rishumi/bottle.jpg", "A smoothie bottle with a cream Rishumi label"),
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

/** Brands named in the copy doc's work list and the Portfolio Building Document. `logo` is a key into
    public/logos (lib/logos.ts); brands without a logo file yet fall back to their name in type. */
export const CLIENTS: { name: string; sector: string; slug?: string; logo?: string }[] = [
  { name: "Atlantis Pool", sector: "Pools", slug: "atlantis-pool", logo: "atlantis-pool" },
  { name: "Vakratunda Group", sector: "Real estate", slug: "vakratunda", logo: "vakratunda" },
  { name: "Pioneer Realty", sector: "Real estate", slug: "pioneer-realty", logo: "pioneer-realty" },
  { name: "Neelow", sector: "Fragrance", slug: "neelow", logo: "neelow" },
  { name: "Tasmmay", sector: "Education", slug: "tasmmay", logo: "tasmmay" },
  { name: "Mostly Run Club", sector: "Community", slug: "mostly-run-club", logo: "mostly-run-club" },
  { name: "Wowel Tours", sector: "Travel", slug: "wowel-tours", logo: "wowel-tours" },
  { name: "Etherreal", sector: "Fashion", slug: "etherreal", logo: "etherreal" },
  { name: "Acadzo", sector: "Education", slug: "acadzo", logo: "acadzo" },
  { name: "With Love, Lila", sector: "Beauty", slug: "with-love-lila", logo: "with-love-lila" },
  { name: "Niche Tea", sector: "Food & drink", slug: "niche-tea", logo: "niche-tea" },
  { name: "Rishumi", sector: "Food & drink", slug: "rishumi", logo: "rishumi" },
  // TBC: logo files still needed for the brands below (they show as type until then).
  { name: "Atharva Realty", sector: "Real estate", slug: "atharva-realty" },
  { name: "Coco Marina", sector: "Real estate", slug: "coco-marina" },
  { name: "August Villas", sector: "Real estate", slug: "august-villas" },
  { name: "Duke & D'or", sector: "Fragrance", slug: "duke-and-dor" },
  { name: "Energise", sector: "Hospitality", slug: "energise" },
  { name: "Waywell", sector: "Events" },
  { name: "Raju ki Chai", sector: "Food & drink" },
  { name: "Nirali NG", sector: "Social" },
  { name: "Zanuff", sector: "Social" },
];

export const countFor = (s: Service | "all") =>
  s === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.services.includes(s)).length;
