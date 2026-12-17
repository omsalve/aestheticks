import Link from "next/link";
import { getProject, img, PROJECTS, CLIENTS } from "@/lib/projects";
import { ProjectGrid } from "@/components/ProjectGrid";
import { HeroReel } from "@/components/home/HeroReel";
import { Clock } from "@/components/Clock";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Marquee } from "@/components/home/Marquee";
import { LogoMark } from "@/components/LogoMark";

/* Landing page. Order follows the brief: hero → intro → selected work → services → how we work →
   clients → principles → numbers → closing CTA. Copy comes from the brief and the homepage copy doc.
   Testimonials are left out until the client supplies real quotes. */

// Eight projects across the four services, as small uniform tiles.
const SELECTED = [
  "coco-marina",
  "atlantis-pool",
  "vakratunda",
  "august-villas",
  "duke-and-dor",
  "neelow",
  "energise",
  "pioneer-realty",
].map((s) => getProject(s)!);
// The hero already shows the Coco Marina armchair still, so its tile uses another frame from the shoot.
const HOME_IMAGES = {
  "coco-marina": { ...img("/work/coco-marina/reading.jpg", "A woman in a blue dress reads on a picnic blanket on Kihim beach"), pos: "28% 50%" },
};

// Services: the copy doc's nine, wording kept (one banned word replaced).
const SERVICES_COPY = [
  ["New age media marketing", "Brands aren't built on billboards anymore. They're built in feeds, conversations, communities and culture. We help you show up where today's audience is paying attention."],
  ["Branding", "Brands aren't built by accident. We define what your business stands for, how it should be perceived, and why people should choose you over everyone else."],
  ["Graphic design", "Every visual tells a story. From identities and packaging to digital experiences, we create design systems that are consistent, memorable and built to last."],
  ["Creative consultation", "Sometimes the best creative starts with the right conversation. We help brands find direction, uncover opportunities and make smarter marketing decisions before execution begins."],
  ["Marketing campaigns", "Great campaigns don't just grab attention. They create momentum. We develop ideas that connect with people, spark conversations and move your brand forward."],
  ["Event strategy", "An event lasts a day. The experience should last much longer. From launches to brand experiences, we design moments people remember long after they leave."],
  ["Content creation", "Content isn't about posting more. It's about saying the right thing, in the right way, to the right audience. We create stories that build brands, not just feeds."],
  ["Professional shoots", "Every frame should have a purpose. Whether it's products, people or spaces, we produce visuals that capture attention and reflect your brand at its best."],
  ["Influencer marketing", "The right voice carries more weight than the loudest one. We partner with creators who genuinely align with your brand to build trust, reach and meaningful engagement."],
] as const;

// How we work: drawn from the founders' interview. Parentheticals are TBC with the client.
const STEPS = [
  {
    title: "Listen",
    aside: "we ask the awkward questions first",
    body: "Every project starts with where your brand is today and where it needs to go. We talk to the people who know the business best, and we don't sell you a package before we understand the problem.",
    tone: "green",
  },
  {
    title: "Dig",
    aside: "the homework nobody sees",
    body: "Market, audience, competitors and the habits of the category. We look for the gap nobody is speaking to, like the empty middle of the Alibag market that Coco Marina now owns.",
    tone: "blush",
  },
  {
    title: "Define",
    aside: "one idea, said simply",
    body: "Positioning, the core message and the idea everything hangs on. If it can't be said in a sentence, it isn't ready to be designed.",
    tone: "lime",
  },
  {
    title: "Make",
    aside: "the bit everyone sees",
    body: "Identity, shoots, films, content and campaigns, made by the right team for the brief. Sometimes that includes the thing you didn't ask for: August Villas never briefed us for video.",
    tone: "paper",
  },
  {
    title: "Keep going",
    aside: "projects become partnerships",
    body: "We watch the numbers, learn from them and adjust. When Atharva Realty launched Coco Marina after August Villas, they came back.",
    tone: "green",
  },
] as const;

// Principles: the copy doc's five, verbatim.
const PRINCIPLES = [
  ["Rooted in truth", "Every great brand begins with honesty. We ask the difficult questions, challenge assumptions and build from what's real, because authenticity outlasts trends."],
  ["Strategy with soul", "Data tells us where to look. Human stories tell us why people care. We believe the strongest brands balance thoughtful strategy with genuine emotion."],
  ["Never standing still", "Markets evolve. Culture shifts. Audiences change. So do we. Every brand we build is designed to adapt, grow and stay relevant over time."],
  ["Stories with substance", "Anyone can tell a story. We create stories with purpose, stories that spark emotion, build trust and stay with people long after they've been told."],
  ["Guided by instinct", "Not every meaningful decision fits inside a spreadsheet. Experience, curiosity and instinct often reveal what metrics can't. We know when to trust both."],
] as const;

const NUMBERS = [
  { value: "6.2M", label: "views on a single reel", client: "Atlantis Pool", slug: "atlantis-pool" },
  { value: "200 → 55K+", label: "Instagram followers, from a pool company", client: "Atlantis Pool", slug: "atlantis-pool" },
  { value: "₹1,750 → ₹150", label: "cost per lead after the lifestyle films", client: "August Villas", slug: "august-villas" },
  { value: "80 / 80", label: "villas sold, ahead of schedule", client: "August Villas", slug: "august-villas" },
];

const ROUTES = [
  { label: "See the work", href: "#work" },
  { label: "What we do", href: "#services" },
  { label: "How we work", href: "#approach" },
  { label: "Who we've worked with", href: "#clients" },
  { label: "Start a project", href: "#start" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const coco = getProject("coco-marina")!;
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero__meta mono hero-in" style={{ "--d": "350ms" } as React.CSSProperties}>
          <span>Branding · Social · Campaigns · Shoots</span>
          <span className="muted">
            Mumbai · <Clock />
          </span>
        </div>
        <div className="hero__top">
        <h1 id="hero-title" className="d1 hero__title hero-rise" style={{ "--d": "100ms" } as React.CSSProperties}>
          <span className="line" style={{ "--i": 0 } as React.CSSProperties}>
            <span>Good business.</span>
          </span>
          <span className="line" style={{ "--i": 1 } as React.CSSProperties}>
            <span>Let&apos;s make sure</span>
          </span>
          <span className="line" style={{ "--i": 2 } as React.CSSProperties}>
            <span>
              people <span className="script">get it.</span>
            </span>
          </span>
        </h1>
        <div className="hero__support hero-in" style={{ "--d": "450ms" } as React.CSSProperties}>
          <p className="lede hero__lede">
            You know what makes your business worth building. We help people see it too.
          </p>
          <p className="body muted hero__who">
            A boutique branding and marketing studio in Mumbai, run by Mallika and Chaitali.
          </p>
          <div className="hero__ctas">
            <Link href="#start" className="btn">
              Start a project <span className="arrow">→</span>
            </Link>
            <Link href="#work" className="text-link">
              See the work ↓
            </Link>
          </div>
        </div>
        </div>
        <div className="hero__plate hero-in" style={{ "--d": "300ms" } as React.CSSProperties}>
          <HeroReel project={coco} />
        </div>
      </section>

      <Marquee />

      {/* ── Intro / manifesto ─────────────────────────────── */}
      <section id="intro" className="section wrap intro" data-pip="ok" aria-labelledby="intro-title">
        <p className="mono eyebrow" data-reveal>
          01 — Who we are
        </p>
        <div className="intro__grid grid12">
          <div className="intro__text">
            <h2 id="intro-title" className="d3 intro__manifesto" data-reveal>
              We build the <span className="script">thinking</span> before we build the brand.{" "}
              <span className="intro__tone">Before the logo. Before the campaign. Before the content. There&apos;s strategy.</span>
            </h2>
            <p className="body muted intro__body" data-reveal>
              Before we create what people see, we define what they should remember. Because the strongest brands
              aren&apos;t built on aesthetics alone. They&apos;re built on clarity, conviction and a point of view.
            </p>
          </div>
          <nav className="routes" aria-label="On this page">
            <ul>
              {ROUTES.map((r, i) => (
                <li key={r.href} data-reveal style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <Link href={r.href} className="route">
                    <span className="underline-draw">{r.label}</span>
                    <span className="route__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ── Selected work ─────────────────────────────────── */}
      <section id="work" className="section wrap" aria-labelledby="work-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              02 — Selected work
            </p>
            <h2 id="work-title" className="d2" data-reveal>
              Brands we&apos;ve been proud to lose sleep over.
            </h2>
          </div>
          <div className="sec-head__b" data-reveal>
            <p className="body muted">
              Every project starts with a different challenge. The outcome is always the same: brands people notice,
              remember and choose.
            </p>
            <Link href="/work" className="btn btn--outline btn--sm">
              All work <span className="mono">({pad(PROJECTS.length)})</span> <span className="arrow">→</span>
            </Link>
          </div>
        </div>
        <ProjectGrid projects={SELECTED} variant="home" override={HOME_IMAGES} />
      </section>

      {/* ── Services ──────────────────────────────────────── */}
      <section id="services" className="section wrap services" aria-labelledby="services-title">
        <div className="services__grid grid12">
          <div className="services__aside">
            <p className="mono eyebrow" data-reveal>
              03 — What we do
            </p>
            <h2 id="services-title" className="d2" data-reveal>
              Built around your brand, not our <span className="script">services.</span>
            </h2>
            <p className="body muted" data-reveal>
              We don&apos;t sell packages. We solve problems. Every project starts with where your brand is today and where
              it needs to go. Then we build the right team around it.
            </p>
            <div className="services__more" data-reveal>
              <Link href="/services" className="btn btn--outline btn--sm">
                All services <span className="arrow">→</span>
              </Link>
            </div>
          </div>
          <ol className="services__list">
            {SERVICES_COPY.map(([name, body], i) => (
              <li key={name} className="svc" data-reveal>
                <span className="mono svc__n">{pad(i + 1)}</span>
                <h3 className="h3 svc__name">{name}</h3>
                <p className="body muted svc__body">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── How we work: sticky deck ──────────────────────── */}
      <section id="approach" className="section wrap approach" aria-labelledby="approach-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              04 — How we work
            </p>
            <h2 id="approach-title" className="d2" data-reveal>
              Five steps. No <span className="script">shortcuts.</span>
            </h2>
          </div>
          <div className="sec-head__b" data-reveal>
            <p className="body muted">
              The same five beats run through every case study on this site, from a single identity to a full launch.
            </p>
          </div>
        </div>
        <ol className="deck">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={`deck__card deck__card--${s.tone}`}
              data-theme={s.tone === "green" ? "green" : undefined}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="deck__top mono">
                <span>Step {pad(i + 1)} / 05</span>
                <span aria-hidden="true">Aestheticks</span>
              </div>
              <div className="deck__body">
                <div className="deck__left">
                  <h3 className="deck__title">{s.title}</h3>
                  <p className="deck__aside">({s.aside})</p>
                </div>
                <p className="deck__text lede">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Clients ───────────────────────────────────────── */}
      <section id="clients" className="section wrap clients" data-pip="ok" aria-labelledby="clients-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              05 — Clients
            </p>
            <h2 id="clients-title" className="d2" data-reveal>
              Founders, family businesses and growing brands.
            </h2>
          </div>
          <div className="sec-head__b" data-reveal>
            <p className="body muted">
              What connects them isn&apos;t what they sell. It&apos;s their ambition to build something people remember.
            </p>
            <p className="mono eyebrow">{CLIENTS.length} brands and counting</p>
          </div>
        </div>
        <ul className="lattice" style={{ "--n": CLIENTS.length } as React.CSSProperties}>
          {CLIENTS.map((c, i) => {
            const inner = (
              <>
                <span className="lattice__logo">
                  <LogoMark logoKey={c.logo} name={c.name} base={150} className="lattice__name" trueColor />
                </span>
                <span className="lattice__sector mono">
                  {c.sector}
                  {c.slug ? " →" : ""}
                </span>
              </>
            );
            return (
              <li key={c.name} className="lattice__cell" data-reveal style={{ "--d": `${(i % 5) * 30 + Math.floor(i / 5) * 30}ms` } as React.CSSProperties}>
                {c.slug ? (
                  <Link href={`/work/${c.slug}`} prefetch={true} className="lattice__link">
                    {inner}
                  </Link>
                ) : (
                  <div className="lattice__link">{inner}</div>
                )}
              </li>
            );
          })}
          <li className="lattice__cell lattice__cell--you" data-reveal>
            <Link href="#start" className="lattice__link">
              <span className="lattice__name">Your brand here?</span>
              <span className="lattice__sector mono">Let&apos;s talk →</span>
            </Link>
          </li>
        </ul>
      </section>

      {/* ── Principles ────────────────────────────────────── */}
      <section id="values" className="section wrap values" data-pip="ok" aria-labelledby="values-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              06 — Principles
            </p>
            <h2 id="values-title" className="d2" data-reveal>
              The principles behind every brand we build.
            </h2>
          </div>
          <div className="sec-head__b" data-reveal>
            <p className="body muted">
              Great work isn&apos;t a happy accident. It&apos;s the result of a way of thinking that shapes every strategy,
              every conversation and every creative decision we make.
            </p>
          </div>
        </div>
        <ol className="values__list">
          {PRINCIPLES.map(([name, body], i) => (
            <li key={name} className="value" data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              <span className="mono value__n">{pad(i + 1)}</span>
              <h3 className="value__name">{name}</h3>
              <p className="body muted value__body">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Numbers ───────────────────────────────────────── */}
      <section id="proof" className="section wrap proof" aria-labelledby="proof-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              07 — Proof
            </p>
            <h2 id="proof-title" className="d2" data-reveal>
              Every number has a name behind it.
            </h2>
          </div>
          <div className="sec-head__b" data-reveal>
            <p className="body muted">
              Numbers matter, but only because they represent businesses that trusted us to build something meaningful.
            </p>
          </div>
        </div>
        <ul className="numbers">
          {NUMBERS.map((n, i) => (
            <li key={n.value} className="number" data-reveal style={{ "--d": `${(i % 2) * 120}ms` } as React.CSSProperties}>
              <Link href={`/work/${n.slug}`} prefetch={true} className="number__link">
                <span className="stat number__value">
                  <span className="sr-only">{n.value}</span>
                  <span aria-hidden="true" data-count>
                    {n.value}
                  </span>
                </span>
                <span className="lede number__label">{n.label}</span>
                <span className="mono eyebrow number__client">
                  {n.client} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCTA />
    </>
  );
}
