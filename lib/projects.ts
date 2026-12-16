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

export type Video = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  /** Short name for reel cards and the film viewer. */
  title?: string;
  /** Seconds. */
  duration?: number;
};

/** One picture (or film) shown beside a beat or on its own between beats. */
export type Shot = ({ kind: "image" } & Media) | ({ kind: "video" } & Video);

/** A row of vertical films that scrolls sideways; each opens in the film viewer. */
export type Rail = { title: string; body?: string; items: Video[] };

/** A 720×1280 film in public/work: `<path>.mp4` with its `<path>-poster.jpg`. */
export const film = (path: string, title: string, label: string, duration: number): { kind: "video" } & Video => ({
  kind: "video",
  src: `${path}.mp4`,
  poster: `${path}-poster.jpg`,
  width: 720,
  height: 1280,
  title,
  label,
  duration,
});

export type Beat = {
  label: string;
  title?: string;
  body: string[];
  list?: string[];
  /** The picture that sits beside this beat's text. */
  shot?: Shot;
  /** Further pictures shown one at a time, captioned, right after this beat. */
  extra?: Shot[];
  /** A sideways row of films, after this beat's pictures. */
  rail?: Rail;
};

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
  /** Who the work speaks to (case studies). */
  audience?: string;
  /** The last line of a case study. */
  closing?: string;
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
    project: "Launch campaign, social media strategy, content production, design and hoardings for Atharva Realty",
    oneLiner: "How do you launch a home that doesn't exist yet?",
    services: ["campaigns", "shoots", "social"],
    industry: "Real estate",
    year: "2026",
    format: "case",
    tint: "green",
    metric: "888K views",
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
    summary: "888K views across seven campaign videos, before construction had even begun.",
    audience:
      "Affluent couples and families from Mumbai and Navi Mumbai, business owners, second-home buyers, investors and NRIs who want a home by the sea.",
    role: ["Launch campaign", "Social media strategy", "Concept", "Art direction", "Photography", "Film & reels", "Design", "Hoardings"],
    stats: [
      { value: "888K", label: "views across seven campaign videos, before construction began" },
      { value: "339K", label: "views on the best performer, Don't Just Buy Land, Buy the Horizon" },
      { value: "314K", label: "views on the launch film, We Took the Walls Down" },
    ],
    beats: [
      {
        label: "About the brand",
        title: "An ocean-view high-rise in Kihim.",
        body: [
          "Coco Marina is Atharva Realty's ocean-view high-rise in Kihim, Alibag: two- and three-bedroom apartments with resort-style amenities, sea views and Kihim Beach and Mandwa Jetty close by.",
          "Atharva had already seen what we did with August Villas. For their next launch, they came back.",
        ],
        shot: img("/work/coco-marina/blanket-wide.jpg", "A woman on a picnic blanket on a wide, empty stretch of Kihim beach"),
      },
      {
        label: "The opportunity",
        title: "Everyone else was selling buildings.",
        body: [
          "Alibag was getting crowded. Big developers with bigger budgets and better-known names had already moved in, and most were marketing the same way: renders, floor plans and amenity lists. Most of them were also selling villas and plots on the ground.",
          "Coco Marina had none of their advantages. Construction hadn't started. There was no sample flat and no experience centre. Nothing to film.",
          "We saw the opening. We could sell the one thing people in Mumbai actually dream about: waking up to the sea.",
        ],
        shot: img("/work/coco-marina/into-the-sea.jpg", "A woman in a blue dress walks out of the sea, laughing"),
      },
      {
        label: "The brief",
        body: [
          "What they thought they needed: Social media management and regular posting.",
          "What they actually needed: A launch. Before a content calendar, Coco Marina needed a reason to care, a clear position in a crowded market and an identity people would remember.",
        ],
      },
      {
        label: "The challenge",
        title: "Make people want a home they couldn't see, in a market full of homes they could.",
        body: [
          "The client was understandably nervous. A big campaign with nothing to show felt like a risk, and our ideas raised fair questions, including the obvious one: couldn't AI just fake it?",
          "We believed people would feel the difference between a real moment and a generated one. The client trusted us enough to find out.",
        ],
        shot: img("/work/coco-marina/armchair-detail.jpg", "Close-up of the leather armchair leg in the surf"),
      },
      {
        label: "Our approach",
        title: "If we couldn't show people their future home, we'd show them their future life.",
        body: [
          "We studied how international developers sell before construction, and how coastal resorts build desire without a floor plan in sight. Then we built the campaign on three moves: ride the growing belief that Alibag is the next South Mumbai, make the sea the hero of every frame, and let luxury be felt through art direction and styling rather than announced in copy.",
        ],
        shot: film(
          "/work/coco-marina/alibag-growth-story",
          "Alibag Growth Story",
          "Alibag Growth Story: a campaign film on Atal Setu, Mandwa Jetty and why Alibag is next",
          50,
        ),
        rail: {
          title: "The talking series",
          body: "Four more films from Campaign 2: one host, straight to camera, on why Alibag and why now.",
          items: [
            film("/work/coco-marina/talk-boom", "Alibag's Boom", "Why Alibag's coastal real estate is moving, and who is buying", 65),
            film("/work/coco-marina/talk-celebrities", "Celebrities & Industrialists", "Why Alibag has always drawn India's celebrities and decision makers", 40),
            film("/work/coco-marina/talk-opportunity", "The Opportunity in Alibag", "The opportunity most people don't think about yet, filmed on the ferry and at the site", 52),
            film("/work/coco-marina/talk-escape", "A Home You Don't Want to Escape From", "The residential wings, the amenities and a ten-minute commute, from the host's point of view", 56),
          ],
        },
      },
      {
        label: "The work · 01",
        title: "We Took the Walls Down: the launch film",
        body: [
          "What if your living room opened straight onto the ocean? We put a real sofa, a floor lamp and the comforts of home on the sand, with the sea as the only wall, and dressed it to feel lived-in, as if this had always been home.",
          "With no production base in Alibag, our car became the studio. We scouted beach after beach, and a crew of eight and two models built a full living room on the sand, racing the sunset. We had minutes to get the shot.",
          "Why it mattered: it turned the lack of a building into the whole idea. No walls, no limits, just the life Coco Marina promised.",
          "What it did: 314K views, and a visual identity so strong the client still uses these images on its hoardings today.",
        ],
        shot: film("/work/coco-marina/launch-film", "We Took the Walls Down", "We Took the Walls Down, the Coco Marina launch film", 28),
        extra: [img("/work/coco-marina/bts-night.jpg", "Behind the scenes: lighting the living-room set on the beach at night")],
      },
      {
        label: "The work · 02",
        title: "Don't Just Buy Land, Buy the Horizon: the reframe",
        body: [
          "In a market selling plots and ground-level villas, a high-rise could look like the compromise. We flipped it.",
          "The teaser opens at ground level with “Don't just buy land.” Then the drone rockets 160 feet up, as if you'd taken the lift to the 16th floor, the sound drops to wind and the ocean fills the frame: “Buy the Horizon.”",
          "Why it mattered: it turned Coco Marina's biggest difference from its competitors into its strongest argument. The best views in Alibag are vertical.",
          "What it did: 339K views, the best-performing video of the launch, from an idea the client wasn't sure about.",
        ],
        shot: film("/work/coco-marina/buy-the-horizon", "Buy the Horizon", "Don't Just Buy Land, Buy the Horizon: the Coco Marina teaser", 18),
      },
      {
        label: "The work · 03",
        title: "Closer Than You Think: the journey",
        body: [
          "The biggest doubt about a home in Alibag is the distance. So we filmed the trip itself: from Mumbai to the jetty, then a private yacht across the water. The commute became part of the lifestyle.",
          "Why it mattered: it answered the objection before buyers could raise it, and made the escape feel easy.",
        ],
        shot: film("/work/coco-marina/the-journey", "Closer Than You Think", "Closer Than You Think: from the jetty to a private yacht across the water", 25),
        extra: [
          img("/work/coco-marina/ferry.jpg", "On the ferry out of Mumbai, the skyline behind"),
          film(
            "/work/coco-marina/connectivity",
            "Part of Your Everyday",
            "Atal Setu, the Revas–Karanja bridge, RORO to Mandwa and private speedboats: the commute, in one reel",
            39,
          ),
          img("/work/coco-marina/yacht-deck.jpg", "Stretched out on the yacht's deck on the way across"),
        ],
      },
      {
        label: "The work · 04",
        title: "After the launch: keeping the promise",
        body: [
          "The campaign set the tone, and everything after it carried that tone forward: a social media strategy built on coastal living, up to 8 reels and 8 posts a month, daily stories, post designs and hoardings.",
        ],
        shot: img("/work/coco-marina/post-horizons.jpg", "A Coco Marina post: “Beyond New Horizons” over a golden sunset at sea"),
        rail: {
          title: "From the feed",
          body: "Reels from the months after the launch, each one built around the same idea: life by the sea.",
          items: [
            film("/work/coco-marina/sound-of-coco-marina", "The Sound of Coco Marina", "Slow mornings, birdsong and the pool, set against the sound of the city", 34),
            film("/work/coco-marina/nine-am", "9 AM Mumbai vs 9 AM Alibag", "The same hour, two very different mornings", 16),
            film("/work/coco-marina/monday-blues", "Monday Blues", "They say Monday blues are tough. We say they're beautiful.", 30),
            film("/work/coco-marina/roro", "Within Reach", "The Alibag life, finally within reach: across the water on the RORO", 26),
            film("/work/coco-marina/key", "Your Key to Slowing Down", "One key, five moments: the sea, the pool, the courts and the garden", 9),
            film("/work/coco-marina/yacht", "Your Private Horizon", "Your private horizon awaits: a morning on the yacht", 15),
            film("/work/coco-marina/slow-down-here", "Slow Down Here", "Waves, gulls, palms and the pickleball court, in nine seconds", 9),
            film("/work/coco-marina/dropping-anchor", "Dropping Our Anchor", "The world's most beautiful commute leads straight to your door", 15),
          ],
        },
      },
      {
        label: "The impact",
        body: [
          "Coco Marina entered a market dominated by bigger names and gave people a reason to remember it. The campaign set an identity the brand still uses today, on social media and on its hoardings. And the two ideas the client was most unsure about became the two best-performing videos of the launch.",
        ],
        shot: img("/work/coco-marina/car-palms.jpg", "A woman leans out of a car window under the palms, on the road to the beach"),
      },
      {
        label: "How we work",
        body: [],
        list: [
          "We see possibilities. No building became the creative brief, not the obstacle.",
          "We give marketing a clear direction. One idea, coastal living, ran from the launch film to the monthly feed to the hoardings.",
          "We take initiative and ownership. They asked for posts. We proposed a launch, then produced it on a beach with no base and a sunset deadline.",
          "We build close relationships. Atharva came back after August Villas and trusted ideas that felt risky at first.",
        ],
      },
    ],
    closing: "We didn't need a building to build desire for it.",
    gallery: [],
  },
  {
    slug: "atlantis-pool",
    client: "Atlantis Pool Solutions",
    project:
      "Content strategy, art direction, content production, founder-led marketing, rebranding and community management",
    oneLiner: "Who follows a pool company on Instagram? 55,000 people, it turns out.",
    services: ["social", "shoots", "branding"],
    industry: "Pools & construction",
    format: "case",
    tint: "sand",
    metric: "6.2M views",
    cover: img(
      "/work/atlantis-pool/cover.jpg",
      "Poster for Atlantis Pool: palm trees reflected in deep blue pool water with the wave mark below",
    ),
    summary:
      "From 200 to 55,000+ Instagram followers, a 6.2M-view reel that brought in 100+ enquiry calls a day, and a new identity for a 35-year-old brand.",
    audience:
      "Homeowners, villa and farmhouse owners, architects, designers, developers, hotels, resorts and commercial property owners.",
    role: [
      "Content strategy",
      "Art direction",
      "Content production",
      "Founder-led marketing",
      "Rebranding",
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
      { value: "200 → 55K+", label: "Instagram followers" },
      { value: "100+", label: "enquiry calls a day after a single reel" },
      { value: "6.6M+", label: "video views, led by a single video with 6.2M" },
    ],
    beats: [
      {
        label: "About the brand",
        title: "Custom pools across India since 1988.",
        body: [
          "Atlantis Pool Solutions has been designing, engineering, building and maintaining custom swimming pools across India since 1988, and is now expanding to Dubai.",
          "In more than 35 years, it has built for homes, hotels and commercial projects, working with names like Taj Hotels, Oberoi Hotels, The Westin, Marriott, Sobha Realty, DAMAC, L&T, Lodha, Godrej, Mahindra Lifespaces, Kalpataru and Dosti Group.",
        ],
      },
      {
        label: "The opportunity",
        title: "A legacy most brands would kill for, and almost none of it was online.",
        body: [
          "The question in the room was a fair one: would anyone follow a pool company on Instagram? Would anyone make a decision this big through social media?",
          "We thought the answer was yes. Pools are beautiful to look at, fascinating to watch being built and a serious investment. The industry had everything it needed for a great digital presence, and nobody was using it.",
        ],
      },
      {
        label: "The brief",
        body: [
          "What they thought they needed: Social media management.",
          "What they actually needed: A brand people could learn from, engage with and trust. That meant content strategy, art direction, production, a refreshed identity and a community to look after.",
        ],
      },
      {
        label: "The challenge",
        title: "Make a technical industry interesting without losing the credibility behind it.",
        body: [
          "Atlantis had more than three decades of expertise, but the engineering, the decisions on site, the scale of its projects and the people behind them were invisible to anyone outside the business.",
          "And the brand's biggest untapped asset was its people. A founder with decades of stories and a personality made for the camera. A team that turned every site visit into a good time. None of it was online yet. Our job was to give them the platform, and the confidence, to share it.",
        ],
      },
      {
        label: "Our approach",
        title: "Show the work behind the water.",
        body: [
          "A pool is a high-value purchase with a long decision cycle. Nobody buys one from an ad. They buy from the company they already trust. So we built a content-first strategy designed to earn that trust long before the first sales call.",
        ],
        list: [
          "Familiarity before the sale. Consistent organic content keeps Atlantis in front of buyers for the months they spend deciding.",
          "Two audiences, one feed. Homeowners get the aspiration. Architects, developers and hotels get the expertise. Every pillar serves at least one of them.",
          "People as the proof. Founder-led content gives a technical brand a face, a voice and a reason to believe it.",
          "Reach beyond followers. Short-form video built for discovery puts Atlantis in front of people who aren't searching for a pool yet.",
        ],
      },
      {
        label: "The work · 01",
        title: "Behind the Build",
        body: [
          "Active sites, engineering details, progress updates and the problems solved along the way. The finished pool is only the last chapter. We showed everything that comes before it.",
          "Why it mattered: it turned expertise into something people could see, and gave buyers a reason to trust Atlantis before the first meeting.",
        ],
      },
      {
        label: "The work · 02",
        title: "The Founder Speaks",
        body: [
          "We put the founders in front of the camera to share their knowledge, opinions and experience in their own words. Episode by episode, the founder's creativity and sense of humour came through, and the camera became one of his favourite tools.",
          "Why it mattered: nobody explains a pool better than someone who has built them for 35 years. A real face made a technical brand feel human.",
        ],
      },
      {
        label: "The work · 03",
        title: "Suit Up, Dive In",
        body: [
          "We were convinced from day one that the founder's personality was the brand's biggest marketing asset. When his talking videos started gaining traction, we pushed further and told him, “The day you walk into a pool in your suit, you'll go viral.” So he did, formal shoes and all. We took a trending format, gave it Atlantis' personality and made the product the centre of the joke.",
          "Why it worked: it was unexpected, it was entirely him, and the pool was the hero of every second.",
          "What it did: 6.2 million views, a flood of Instagram DMs and at least 100 enquiry calls a day after the reel went live. The right personality with a strong idea turns attention into business.",
        ],
      },
      {
        label: "The work · 04",
        title: "Legacy, Reimagined",
        body: [
          "Online, Atlantis was becoming known as approachable, fun and unconventional. Its visual identity didn't show that yet. The rebrand had to balance a 35-year legacy with this new character.",
          "We kept blue for recognition and its natural link to water, and refined it for a more contemporary look. Then we brought in yellow, a deliberate contrast in an industry that is almost entirely blue. Yellow carries sunshine, leisure and outdoor living, and moved the story from building pools to the experience of owning one. Together, the two colours give Atlantis one system that works across digital, photography and printed collaterals.",
          "Why it mattered: a pool is a big investment, and people judge the work by how a brand presents itself. The new identity finally matched the brand Atlantis was becoming, without losing the recognition it had built over 35 years.",
        ],
        shot: img("/work/atlantis-pool/id-shutter.jpg", "The waves painted across a blue and yellow roller shutter"),
      },
      {
        label: "The work · 05",
        title: "Three Days, Three Months",
        body: [
          "With the founder often travelling and sites spread across India, regular shoots were getting harder to plan. So we changed how we produce. In three days at a single location, we shot 24 videos covering the brand relaunch, the Dubai expansion, founder-led stories, team content and industry insights. We also edited on set, so the client watched the content come together in real time.",
          "Why it mattered: one shoot gave Atlantis three months of consistent, varied content. It saved production time and the founder's calendar, with no compromise on quality.",
          "Content pillars: Founder-led insights · Brand legacy · Project showcases · Work in progress · Behind the scenes · Team-led content · Pool ownership and lifestyle · Education and FAQs",
        ],
      },
      {
        label: "The impact",
        body: [
          "Atlantis went from a page with a few hundred followers to a community of more than 55,000. One reel brought in at least 100 enquiry calls a day, and enquiries now arrive organically through Instagram DMs. People know the brand before the first conversation, and its videos regularly reach well beyond its own followers.",
        ],
      },
      {
        label: "How we work",
        body: [],
        list: [
          "We see possibilities. Where others saw a niche B2B category, we saw a brand people would want to follow.",
          "Our ideas have a business purpose. One reel brought in at least 100 enquiry calls a day. Attention turned into business.",
          "We take initiative and ownership. A social media brief grew into strategy, production, a rebrand and a new way of shooting: 24 videos in three days.",
          "We build close relationships. We helped a founder become the face, and the voice, of his brand. He trusted us enough to walk into a pool in a suit.",
        ],
      },
    ],
    closing: "They asked if anyone would follow a pool company. Now they have to answer the DMs.",
    // Identity work, spread through the story. TBC: stock pool photography (client's visual direction).
    gallery: [
      g("/work/atlantis-pool/id-float.jpg", "A yellow pool float drifting over the waves in the water"),
      g("/work/atlantis-pool/id-umbrella.jpg", "The wave mark on a yellow-and-white beach umbrella against blue sky"),
      g("/work/atlantis-pool/id-surfboard.jpg", "A striped surfboard against a wall printed with the waves"),
      g("/work/atlantis-pool/id-type.jpg", "Atlantis Pool type specimen in blue on white"),
      g("/work/atlantis-pool/chem-logo.jpg", "Atlantis Pool Chemicals logo: the wave shield above the wordmark"),
    ],
  },
  {
    slug: "august-villas",
    client: "August Villas, Karjat",
    project: "Social media strategy, content direction, production and lead-generation creative for Atharva Realty",
    oneLiner: "Everyone was selling square feet. We sold Saturdays.",
    services: ["campaigns", "shoots", "social"],
    industry: "Real estate",
    year: "2023",
    format: "case",
    tint: "green",
    metric: "CPL −91%",
    cover: img(
      "/work/august-villas/aerial-mountains.jpg",
      "Aerial view of a villa at August Villas, Karjat: lawn, plunge pool and the hills behind",
    ),
    summary: "Cost per lead down 91%, from ₹1,750 to ₹150. All 80 villas sold out ahead of schedule.",
    audience: "Mumbai couples and families looking for a weekend escape, second-home buyers and investors.",
    role: ["Social media strategy", "Content direction", "Scripts", "Production", "Lead-generation creative"],
    stats: [
      { value: "91%", label: "drop in cost per lead, from ₹1,750 to ₹150" },
      { value: "11x", label: "more leads for the same ad spend" },
      { value: "80 of 80", label: "villas sold out ahead of schedule, within two years, opening the way for Phase 2" },
    ],
    beats: [
      {
        label: "About the brand",
        title: "80 luxury villas with the mountains for neighbours.",
        body: [
          "Atharva Realty is a Mumbai developer, founded in 2014, known for premium homes and second homes in Karjat and Alibag. August Villas is its 16-acre township in Karjat: 80 luxury villas with the mountains for neighbours, a short drive from the city.",
        ],
        shot: {
          kind: "video",
          src: "/work/august-villas/township.mp4",
          poster: "/work/august-villas/township-poster.jpg",
          width: 720,
          height: 1280,
          label: "The 16-acre township in Karjat, from the air",
          title: "The Township",
          duration: 58,
        },
      },
      {
        label: "The opportunity",
        title: "Nobody buys a second home for its square footage.",
        body: [
          "In 2023, real estate marketing in India had one setting: sell hard. Renders, drone sweeps, “luxury living” in gold lettering and a Book Now button. Buyers had learned to scroll straight past.",
          "We visited the site and saw the gap. People buy a second home for who they get to be on a Saturday morning. If we could make people feel that weekend, the villa would sell itself.",
        ],
        shot: img("/work/august-villas/sofa-reading.jpg", "A woman curled up with a book on a villa sofa in the morning light"),
      },
      {
        label: "The brief",
        body: [
          "What they thought they needed: Good content for their Instagram feed.",
          "What they actually needed: A marketing direction that sold the life before the property, carried through organic content, ads and every shoot, and looked nothing like the rest of the market.",
        ],
      },
      {
        label: "The challenge",
        title: "Make people want a place they'd never visited.",
        body: [
          "August Villas had low visibility, sales-heavy ads, a feed nobody watched and high lead costs. The founder was as done with conventional real estate marketing as we were, and gave us room to try something different. The test was simple: make people want a place they'd never visited, and make the numbers move.",
        ],
        shot: img("/work/august-villas/villa-exterior.jpg", "A two-storey villa at August Villas behind a wide green lawn"),
      },
      {
        label: "Our approach",
        title: "Sell the life, not the villa.",
        body: [
          "Organic and paid worked as one system. Ads pulled people to Instagram, and the feed had to deliver on the ad's promise. A specialist partner ran the ad accounts; we owned the strategy, ideas, scripts, shoots and content behind them.",
          "And we never let one winning format turn into a habit. The creative moved in three deliberate stages: first make the brand relatable, then make people feel something, then show them the scale of what they'd be buying into.",
        ],
        shot: img("/work/august-villas/poolside.jpg", "A woman sits on the edge of a villa pool with a glass of juice, hills behind"),
      },
      {
        label: "The work · 01",
        title: "The Unscripted Pitch",
        body: [
          "Nobody asked for this one. Real estate ads back then meant a suited presenter reading out amenities, so we did the opposite. A young host in resort wear, an iPhone, and a script that sounded like a friend telling you about their weekend getaway. The host covered the essentials, area included, but the real pitch was how it feels to wake up there.",
          "Why it worked: in a feed full of polished real estate ads, the one that felt real was the one people stopped for.",
          "What it did: dropped cost per lead by 91%, from ₹1,750 to ₹150. Same budget, more than ten times the leads.",
        ],
      },
      {
        label: "The work · 02",
        title: "Slow Sundays",
        body: [
          "A couple on the villa lawn, painting, sharing a long lunch and drifting indoors as the afternoon goes on. The shoot never told anyone how big the lawn was. It showed them how they'd spend a day on it.",
          "Why it worked: it turned amenities into memories, and gave the talking videos an emotional layer to build on.",
        ],
        shot: img("/work/august-villas/living-room.jpg", "A villa living room at August Villas: armchairs, a fluted pink wall and soft curtains"),
      },
      {
        label: "The work · 03",
        title: "Room for Everyone",
        body: [
          "Real pet parents, their own dog, and a villa lawn with room to run. A second home isn't just a getaway for two. It's somewhere the whole family gets to breathe.",
          "Why it worked: it widened the audience from couples to families, and made a pet-friendly property a reason to buy, not a line in a brochure.",
        ],
        shot: img("/work/august-villas/kitchen.jpg", "A woman in the open kitchen of an August Villas home"),
      },
      {
        label: "The work · 04",
        title: "The Bigger Picture",
        body: [
          "Once buyers were emotionally in, we widened the frame. Cinematic drone films and high-end editing showed the whole township: the architecture, the scale and the mountains behind it.",
          "Why it worked: emotion got people interested. Scale gave them confidence they were buying into something substantial.",
          "Always on: monthly social shoots and separate ad shoots, up to 8 reels and 8 posts a month, daily stories and real-time construction updates that kept buyers confident as the project grew.",
        ],
        shot: {
          kind: "video",
          src: "/work/august-villas/bigger-picture.mp4",
          poster: "/work/august-villas/bigger-picture-host.jpg",
          width: 720,
          height: 1280,
          label: "August Villas film: the villas, the lawns and the mountains around them",
          title: "The Bigger Picture",
          duration: 64,
        },
        extra: [
          {
            kind: "video",
            src: "/work/august-villas/villa-reel.mp4",
            poster: "/work/august-villas/villa-reel-poster.jpg",
            width: 720,
            height: 1280,
            label: "A slower cut: a morning walk past the pool, the gardens and the villa",
            title: "A Slower Cut",
            duration: 30,
          },
        ],
      },
      {
        label: "The impact",
        body: [
          "One video we weren't asked to make changed the economics of the whole campaign. It changed the relationship too. Atharva went from seeing us as the team that made their feed look good to bringing us into lead generation and campaigns. When they launched their next project, Coco Marina, they came straight back.",
          "The market noticed. Developers across Karjat started copying our video strategy. We took it as a compliment, mostly.",
        ],
      },
      {
        label: "How we work",
        body: [],
        list: [
          "We see possibilities. A social media brief became a new way to market second homes.",
          "Our ideas have a business purpose. The most creative video we made was also the one that cut lead costs by 91%.",
          "We take initiative. The format that changed everything was one nobody asked for.",
          "We build relationships that last. Atharva trusted us with more after August Villas, and came back for its next launch.",
        ],
      },
    ],
    closing:
      "You can't optimise your way out of a boring ad. We weren't selling a villa in Karjat. We were selling the life you could live there.",
    // From the two public Drive files (interior reel, villa film). TBC: photoshoot folder and three
    // video links are still private.
    gallery: [],
  },
  {
    slug: "student-housing",
    client: "Student Housing, Mumbai",
    project:
      "Social media, content, community building, a Student Ambassador Programme, events, brand partnerships and founder branding",
    oneLiner: "They hired us to post. We built them a community.",
    services: ["social", "campaigns", "shoots"],
    industry: "Student living",
    year: "2025–26",
    format: "case",
    tint: "blush",
    metric: "42.97M views",
    cover: { kind: "type", big: "42.97M", small: "Views across seven reels", alt: "42.97 million views across seven standout reels" },
    summary:
      "42.97M views across seven standout reels, 68.1% follower growth, four events with about 750 student attendees in total, and seven brand partners, in just over a year.",
    audience: "Students moving to Mumbai for college, and the parents who want them safe and looked after.",
    role: [
      "Brand and marketing strategy",
      "Social media",
      "Content production",
      "Community building",
      "Student Ambassador Programme",
      "Events",
      "Brand partnerships",
      "Founder branding",
    ],
    stats: [
      { value: "42.97M", label: "views across seven standout reels" },
      { value: "17.2M", label: "views on the top-performing reel" },
      { value: "68.1%", label: "follower growth, from 6.9K to 11.6K, October 2025 to December 2026" },
      { value: "~750", label: "student attendees across four events" },
      { value: "7", label: "brand partners brought in" },
    ],
    beats: [
      {
        label: "About the brand",
        title: "Home Away From Home.",
        body: [
          "Student Housing was founded in 2015 by Kamlesh Bhathena with a single 30-bed hostel in Vile Parle West. Today it runs 20+ premium hostels for 4,000+ students near colleges like NMIMS, Mithibai and Atlas, with infinity pools, pickleball courts, gyms and in-house dining.",
          "Its promise sits in its tagline: Home Away From Home.",
        ],
      },
      {
        label: "The opportunity",
        title: "Every brand says safe and comfortable. Very few make students feel anything.",
        body: [
          "Hostel marketing usually sounds the same: rooms, amenities, distance from campus.",
          "Student Housing had thousands of students under one name and nothing bringing them together. And the business question that mattered most wasn't being answered by marketing at all: will this year's students choose Student Housing again next year?",
          "We saw a brand that could own something competitors can't copy quickly: a community.",
        ],
      },
      {
        label: "The brief",
        body: [
          "What they thought they needed: An active Instagram and consistent posting.",
          "What they actually needed: A reason for students to feel they belonged, and to come back.",
        ],
      },
      {
        label: "The challenge",
        title: "Sell something infrastructure can't: belonging.",
        body: [
          "Rooms and amenities were already strong. What we had to sell was belonging. And once the client said yes to its first-ever event, we had three days to deliver it.",
        ],
      },
      {
        label: "Our approach",
        title: "Don't just say Home Away From Home. Let students feel it.",
        body: [
          "We turned a social media brief into a full student experience strategy. Content that students share. A Student Ambassador Programme that gives them a role, not just a room. Events that become part of their college memories, and feed the content engine. Brand partners that make every experience bigger.",
          "And the founder and director's voices on LinkedIn, so parents and the industry can see the people behind the promise.",
        ],
      },
      {
        label: "The work · 01",
        title: "The White Affair: the first-ever event, built in three days",
        body: [
          "November 2025. An all-white evening with an illusionist, dinner and a poolside DJ, with beverages from Valencia Drinks. It also launched the Student Ambassador Programme, with the first ambassadors recognised on stage.",
          "Why it mattered: Student Housing had wanted an event at this scale for a long time. We proved it could happen, and that students would show up.",
          "What it did: 350+ students, and the start of a community that kept growing with every event.",
        ],
      },
      {
        label: "The work · 02",
        title: "The Sunday Banger: wellness, the fun way",
        body: [
          "November 2025. A Sunday morning that started with a 3K community run with Mostly Run Club, moved to an ice plunge with Raw Recovery Ice Bath and ended in a morning pool party inspired by coffee raves, with Aquatein Protein Water keeping everyone hydrated.",
          "Why it mattered: it showed a side of student life parents love and students actually enjoy. Healthy, social and nothing like a hostel notice board.",
          "What it did: up to 100 students, and three wellness brands introduced to a young, engaged audience.",
        ],
      },
      {
        label: "The work · 03",
        title: "Sleigh the Night: a send-off before going home",
        body: [
          "December 2025. A Christmas rooftop evening with live music, games and a hot chocolate counter, timed just before students left for the New Year break.",
          "Why it mattered: a home-away-from-home brand should feel like home right before students head back to theirs.",
          "What it did: about 100 students, and a festive moment that made the brand promise personal.",
        ],
      },
      {
        label: "The work · 04",
        title: "Noor & Noir: Diwali, casino-style",
        body: [
          "November 2026. A casino-inspired Diwali night with gaming zones, installations and a student DJ. We designed the event branding, interactive photo booths and a cash-free Baazi Card system that students played with instead of money.",
          "Why it mattered: a year in, the events had become something students looked forward to. This one had to raise the bar, and it did.",
          "What it did: about 200 students, and a wall of handwritten notes. One read: “Best party ever.”",
        ],
      },
      {
        label: "One team, every touchpoint",
        body: [],
        list: [
          "Brand and marketing strategy",
          "Social media strategy and management",
          "Monthly content strategy and production",
          "Photography and videography",
          "Creative direction and graphic design",
          "Campaign ideas and execution",
          "Community-building strategy",
          "Student Ambassador Programme",
          "Event concepts, management and branding",
          "Brand partnerships and sponsorships",
          "Founder and director personal branding on LinkedIn",
          "Influencer marketing and user-generated content",
          "Public relations",
          "Brand communication strategy",
          "Marketing and promotional collaterals",
          "In-centre branding and signage",
        ],
      },
      {
        label: "The impact",
        body: [
          "Student Housing now has something most hostel brands don't: a community. Students look forward to the next event, ambassadors run parts of them alongside our team, and the brand promise is something residents live, not just read on a poster.",
          "The partnership grew the same way. What started as a social media retainer is now an ongoing role across marketing, branding and communication, and most of that growth came from ideas we brought to the table.",
        ],
      },
      {
        label: "How we work",
        body: [],
        list: [
          "We see possibilities. We looked at a hostel brand and saw a community waiting to happen.",
          "Our ideas have a business purpose. Every event was built to make students want to stay, the question that matters most to the business.",
          "We take initiative and ownership. The events, the ambassadors and the partnerships were all ideas we brought, then delivered, starting with one built in three days.",
          "We give marketing a clear direction. Online and offline worked as one: every event fed the feed, and every reel gave students a reason to show up to the next one.",
        ],
      },
    ],
    closing: "They hired us to post. We helped them build a place students want to come back to.",
    // TBC: event photography and reels (no Drive folder shared for this project yet).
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
      "A Mumbai developer, founded in 2014, known for premium homes and second homes in Karjat and Alibag. Since 2023 we have run its social media, launches and lead generation: August Villas in Karjat, then Coco Marina in Alibag.",
    role: ["Social media strategy", "Content strategy", "Creative direction", "Photography", "Videography", "Launch & lead campaigns"],
    beats: [
      {
        label: "The work",
        body: [
          "Since 2023 we have run Atharva Realty's social media, launches and lead generation: August Villas in Karjat, then Coco Marina in Alibag.",
        ],
        rail: {
          title: "Monthly reels",
          body: "Ads, sample-flat tours, site walks, creators and slow mornings: a month of the feed.",
          items: [
            film("/work/atharva-realty/reside-in-paradise", "#ResideInParadise", "Alibag is no longer a weekend away: an ad for Coco Marina", 61),
            film("/work/atharva-realty/sample-flat", "Seedhi Baat Aapke Saath", "A walk through the sample flat, room by room", 76),
            film("/work/atharva-realty/breathe", "Breathe In", "Yoga on the beach: breathe out the chaos", 18),
            film("/work/atharva-realty/creator-journey", "The Creator's Trip", "A creator documents the trip from Mumbai to Coco Marina, by sea", 61),
            film("/work/atharva-realty/resort-you-check-into", "Not a Resort You Check Into", "Residences with the soul of a luxury resort: an ad for Coco Marina", 61),
            film("/work/atharva-realty/progress", "I Thought Progress Meant…", "From the Mumbai rush to a slower morning by the sea", 47),
            film("/work/atharva-realty/site-walk", "The Site Walk", "From the main road to the finished flat: the site, then the rooms", 77),
            film("/work/atharva-realty/pause", "Pause.", "A quiet reel for the feed: leaves, a sunset and nothing else", 22),
          ],
        },
      },
    ],
    gallery: [
      g("/work/august-villas/villa-garden.jpg", "August Villas, Karjat: a villa and its garden, from a campaign reel"),
      g("/work/coco-marina/ferry-seats.jpg", "Coco Marina, Alibag: on the ferry across, from the lifestyle shoot"),
    ],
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
  { name: "Student Housing", sector: "Student living", slug: "student-housing" },
  { name: "Duke & D'or", sector: "Fragrance", slug: "duke-and-dor" },
  { name: "Energise", sector: "Hospitality", slug: "energise" },
  { name: "Waywell", sector: "Events" },
  { name: "Raju ki Chai", sector: "Food & drink" },
  { name: "Nirali NG", sector: "Social" },
  { name: "Zanuff", sector: "Social" },
];

export const countFor = (s: Service | "all") =>
  s === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.services.includes(s)).length;
