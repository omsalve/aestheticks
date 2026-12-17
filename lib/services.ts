/* Services page copy, verbatim from "Website FINAL.pdf" pp. 25–30 (OUR SERVICES, the ten categories,
   WAYS TO WORK TOGETHER, FAQs and the closing CTA). The client's "(Edit: …)" alternates in the doc are
   not used. `work` links each category to case studies that show it; TBC with the client. */

export type ServiceCategory = {
  id: string;
  name: string;
  tagline: string;
  body: string;
  items: string[];
  note?: string;
  work: string[];
};

export const SERVICES_INTRO = {
  title: "What does your brand need next?",
  lede: "A clearer story? A new identity? A campaign you're excited to put your name on? We can help with a specific brief or work with you across the bigger picture.",
  body: "We find the direction, develop the ideas and bring them to life through branding, content, campaigns and the marketing your business needs. Whether you're starting from scratch or ready to do things differently, we'll give you plenty to work with.",
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "brand-strategy",
    name: "Brand Strategy & Messaging",
    tagline: "Before we tell your story, let's find the interesting part.",
    body: "We get to know your business, your customers and what you're trying to build. Then we define what your brand stands for, why people should care and how to communicate it.",
    items: [
      "Brand research and positioning",
      "Naming and taglines",
      "Brand story and key messages",
      "Tone of voice",
      "Brand purpose, vision and values",
      "Product and sub-brand structure",
      "Launch strategy and marketing direction",
    ],
    work: ["coco-marina", "august-villas", "atlantis-pool"],
  },
  {
    id: "visual-identity",
    name: "Visual Identity & Brand Design",
    tagline: "A brand people recognise before they read the name.",
    body: "We give your brand a visual identity with a point of view, then carry it through the things people actually see, hold, open and share.",
    items: [
      "Logo and visual identity",
      "Colours, typography and brand guidelines",
      "Packaging and label design",
      "Company profiles, brochures and presentations",
      "Corporate welcome kits and stationery",
      "Social media templates and festive creatives",
      "Signage, branded spaces and event graphics",
      "Illustrations, icons and graphic elements",
    ],
    work: ["vakratunda", "pioneer-realty", "neelow", "rishumi", "wowel-tours"],
  },
  {
    id: "social-media",
    name: "Social Media Strategy & Management",
    tagline: "Give people a reason to stop. And a reason to stay.",
    body: "We build a direction for your social presence, find stories worth sharing and keep the day-to-day moving. Each platform gets content that makes sense for the people using it.",
    items: [
      "Account audits and platform strategy",
      "Content pillars and calendars",
      "Ideas, copy and scripts",
      "Posts, carousels, stories and video content",
      "Publishing and scheduling",
      "Comment and DM management",
      "Reporting and recommendations",
    ],
    note: "Platforms: Instagram, LinkedIn, YouTube, WhatsApp and Pinterest.",
    work: ["atlantis-pool", "student-housing", "coco-marina", "atharva-realty"],
  },
  {
    id: "shoots",
    name: "Shoots & Content Production",
    tagline: "There's a good story here. Let's get it on camera.",
    body: "From a product detail to a founder with something to say, we find the idea and plan the production around it. That could mean a full campaign shoot or picking up a phone to capture something in the moment.",
    items: [
      "Product and lifestyle photography",
      "Brand films and campaign videos",
      "Reels and phone-shot content",
      "Founder interviews and testimonials",
      "Event photography and video coverage",
      "Editing, sound and motion graphics",
      "AI-assisted images and videos",
      "Production coordination, including models, locations, styling, hair and makeup, and props",
    ],
    work: ["coco-marina", "duke-and-dor", "energise", "august-villas"],
  },
  {
    id: "performance",
    name: "Performance Creative & Paid Campaigns",
    tagline: "Give your ad budget something good to work with.",
    body: "A good product still needs a convincing reason to click. We develop the campaign thinking, messages and content, with specialist partners handling ad setup, media buying and optimisation.",
    items: [
      "Campaign strategy and creative direction",
      "Ad concepts, copy and scripts",
      "Photography and video for ads",
      "Creative variations for testing",
      "Coordinated paid campaigns across Meta, Google and YouTube",
    ],
    work: ["august-villas"],
  },
  {
    id: "websites",
    name: "Websites & Digital Experiences",
    tagline: "They've found you. What happens next?",
    body: "We help visitors understand your business, find what they need and take the next step. We lead the website's direction, messaging and copy, working with specialist partners on design and development.",
    items: [
      "Website planning and page structure",
      "Messaging and website copy",
      "Visual direction and UI/UX design",
      "Business and e-commerce websites",
      "Campaign landing pages",
      "SEO, maintenance and updates through specialist partners",
    ],
    work: ["vakratunda"],
  },
  {
    id: "influencer",
    name: "Influencer Marketing & Partnerships",
    tagline: "The right people can bring a whole new audience.",
    body: "We work with specialist partners to find creators and collaborators who make sense for your brand, develop the idea and coordinate the campaign.",
    items: [
      "Creator research and shortlisting",
      "Collaboration ideas and campaign briefs",
      "Outreach, negotiations and coordination",
      "Paid and barter collaborations",
      "Creator-made content for brand use",
      "Brand-to-brand partnerships",
      "Launch and event collaborations",
      "Campaign tracking and reporting",
    ],
    work: ["student-housing"],
  },
  {
    id: "pr",
    name: "PR & Media Outreach",
    tagline: "What's happening in your business that people should hear about?",
    body: "We help identify the stories worth telling and work with PR partners to bring them to relevant publications and audiences. The story stays connected to what the brand is building everywhere else.",
    items: [
      "PR direction and story development",
      "Press releases and media materials",
      "Media outreach",
      "Founder interviews and expert commentary",
      "Launch and event publicity",
      "Media coverage reporting",
    ],
    work: [],
  },
  {
    id: "events",
    name: "Events & Brand Activations",
    tagline: "Some things are better experienced in person.",
    body: "We develop events that give people a reason to participate and a reason to remember the brand afterwards. We lead the concept, communication and coordination, with on-ground delivery handled by your team or an event partner.",
    items: [
      "Product launches and brand experiences",
      "Community events and engagement programmes",
      "Event branding and promotional content",
      "Venue, vendor and production coordination",
      "Guest, creator and partner coordination",
      "Event content and social coverage",
    ],
    work: ["student-housing", "mostly-run-club"],
  },
  {
    id: "founder-branding",
    name: "Founder & Personal Branding",
    tagline: "There's a person behind the business. Let's hear from them.",
    body: "We help B2B and D2C founders turn their experience, opinions and personality into a presence people can connect with. We also help make the camera feel a little less like a camera.",
    items: [
      "Personal positioning and content direction",
      "LinkedIn profile development",
      "Posts, articles and newsletters",
      "Instagram strategy and management",
      "Founder interviews and story development",
      "Video concepts, shoots and camera guidance",
      "Publishing, engagement and reporting",
      "Coordination with PR opportunities",
    ],
    work: ["atlantis-pool", "student-housing"],
  },
];

export const WAYS_TO_WORK = {
  title: "One brief or the bigger picture.",
  ways: [
    {
      name: "Ongoing partnerships",
      body: "For brands that need consistent thinking and execution. Work with us on a specific service or bring us in as your outsourced marketing team.",
    },
    {
      name: "Projects",
      body: "For a defined piece of work: a brand identity, packaging, a website, a shoot or a strategy assignment. We shape the engagement around what you need.",
    },
    {
      name: "Campaigns & launches",
      body: "For something new you're putting into the world. We develop the idea and coordinate the work across the channels that matter.",
    },
  ],
  team: {
    name: "One team to coordinate it.",
    body: "Where specialist partners are involved, we bring them into the plan and keep the work aligned. You stay connected to the people responsible for the overall direction.",
  },
};

export const SERVICE_FAQS = [
  {
    q: "Can we hire you for one service?",
    a: "Yes. You can come to us for a specific project or service, or involve us across your marketing. We'll discuss what makes sense for your business.",
  },
  {
    q: "Can you help if we're starting from scratch?",
    a: "Absolutely. We can help define the brand, develop its identity and plan how it enters the market. You don't need to arrive with everything figured out.",
  },
  {
    q: "Do you work with businesses outside Mumbai or India?",
    a: "Yes. We work with businesses across India and internationally. For shoots, events and other in-person requirements, we'll discuss the arrangements with you.",
  },
  {
    q: "Do you have experience in our industry?",
    a: "We've worked across sectors including real estate, hospitality, student housing, beauty and home products. Tell us about your business and we'll share relevant examples. If your category is new to us, we'll be upfront about it and explain how we'd approach the brief.",
  },
  {
    q: "Who will we coordinate with?",
    a: "Your team depends on the engagement. It can include an account manager, strategist and account executive for day-to-day work, with the founders involved in the overall direction. We also coordinate specialist partners where needed.",
  },
  {
    q: "How do we get started?",
    a: "Fill in our short enquiry form. Tell us what you're building, what you need help with and what you'd like to achieve. We'll take the conversation from there.",
  },
];

export const SERVICES_CLOSING = {
  title: "What are you working on?",
  sub: "A new brand, a launch, or something you know could be better? Tell us about it. We'll bring questions. Probably a few ideas too.",
  button: "Tell us about your project",
};
