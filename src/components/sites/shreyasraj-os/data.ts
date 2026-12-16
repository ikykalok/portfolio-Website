export type AppId =
  | "projects"
  | "revenue"
  | "process"
  | "achievements"
  | "testimonials"
  | "journey"
  | "founder"
  | "files"
  | "blog"
  | "whiteboard"
  | "socials"
  | "updates"
  | "about"
  | "contact"
  | "voice"
  | "browser"
  | "music"
  | "games"
  | "learn"
  | "keys"
  | "prank"
  | "hack"
  | "emergency"
  | "rickroll"
  | "run";

export interface ProofVideo {
  id: string;
  label: string;
  type: string;
  duration: string;
  url: string;
  story: string;
}

export interface ClientCase {
  id: string;
  company: string;
  sector: string;
  metric: string;
  metricLabel: string;
  summary: string;
  outcome: string;
  image: string;
  color: string;
}

export interface CaseFileNode {
  name: string;
  type: "folder" | "case" | "document" | "link" | "video";
  caseId?: string;
  title?: string;
  copy?: string;
  url?: string;
  videoId?: string;
  children?: CaseFileNode[];
}

export interface LearningVideo {
  id: string;
  title: string;
  url: string;
}

export interface MusicTrack {
  title: string;
  artist: string;
  duration: string;
  src: string;
}

export interface PortraitPose {
  src: string;
  label: string;
}

export interface PrankFile {
  id: string;
  name: string;
  kind: string;
  status: string;
  size: string;
  icon: string;
  preview: string;
}

export interface ProjectItem {
  index: string;
  title: string;
  category: string;
  copy: string;
  proofA: string;
  proofB: string;
  color: string;
  url: string;
}

export interface DesktopItem {
  kind: "app" | "external" | "route";
  id?: AppId;
  href?: string;
  title: string;
  subtitle: string;
  icon: string;
  appColor: string;
  featured?: boolean;
  lab?: boolean;
  badge?: string;
  ariaLabel?: string;
}

export interface DockItem {
  kind: "home" | "app" | "music" | "divider";
  id?: AppId;
  label?: string;
  ariaLabel?: string;
  icon?: string;
}

export const ASSET_PREFIX = "/sites/shreyasraj-os/assets";

export const proofVideos: ProofVideo[] = [
  {
    id: "Oe2s8j6JomQ",
    label: "AI Deployment",
    type: "Vertical testimonial",
    duration: "00:39",
    url: "https://youtube.com/shorts/Oe2s8j6JomQ",
    story:
      "A client describes the moment an AI deployment moved from a promising demo into a usable operating workflow.",
  },
  {
    id: "ktfwr3nOFeU",
    label: "ROI Consulting",
    type: "Vertical testimonial",
    duration: "00:59",
    url: "https://youtube.com/shorts/ktfwr3nOFeU",
    story:
      "A concise account of the strategy, decisions, and commercial thinking behind a consulting engagement.",
  },
  {
    id: "IIjhViAlMTA",
    label: "AI Services",
    type: "Vertical testimonial",
    duration: "01:05",
    url: "https://youtube.com/shorts/IIjhViAlMTA",
    story:
      "A client voice on delivery quality, responsiveness, and turning a requested AI service into something practical.",
  },
  {
    id: "9OCD3Udnfs8",
    label: "Client Voice 04",
    type: "Client testimonial",
    duration: "00:44",
    url: "https://youtu.be/9OCD3Udnfs8",
    story:
      "A first-person testimonial preserved as source evidence so visitors can judge the work in the client's own voice.",
  },
  {
    id: "mtmHkGaE0r0",
    label: "Client Voice 05",
    type: "Client testimonial",
    duration: "01:30",
    url: "https://youtu.be/mtmHkGaE0r0",
    story:
      "A longer client account of the engagement, outcome, and experience of working with the team.",
  },
];

export const clientCases: ClientCase[] = [
  {
    id: "uk-realty",
    company: "UK Realty",
    sector: "REAL ESTATE / INDIA",
    metric: "₹80Cr+",
    metricLabel: "PIPELINE INFLUENCED IN ONE MONTH",
    summary:
      "A real-estate growth engagement designed to help move premium inventory through a faster, more systematic sales pipeline.",
    outcome:
      "Shreyas reports that the engagement influenced more than ₹80 crore of property pipeline in one month. This is presented as pipeline influenced - not audited realized revenue.",
    image: `${ASSET_PREFIX}/case-studies/uk-realty.png`,
    color: "#f3aaa8",
  },
  {
    id: "investors-propmart",
    company: "Investors Propmart",
    sector: "PARTNER SALES / REAL ESTATE",
    metric: "₹50Cr",
    metricLabel: "PARTNER-CHANNEL PROPERTY PIPELINE",
    summary:
      "A partner-led distribution system for routing high-value real-estate opportunities through a wider sales network.",
    outcome:
      "Shreyas reports approximately ₹50 crore of flats were channelled through partner relationships. The figure is a client-case claim pending independent audit.",
    image: `${ASSET_PREFIX}/case-studies/investors-propmart.png`,
    color: "#b9dfe8",
  },
  {
    id: "imperium-marketing",
    company: "Imperium Marketing",
    sector: "AI COLD CALLING / UNITED KINGDOM",
    metric: "UK",
    metricLabel: "LOCAL-NUMBER AI OUTBOUND",
    summary:
      "An AI cold-calling deployment using UK phone numbers to reach, qualify, and route prospective leads.",
    outcome:
      "The system generated lead conversations for the UK marketing operation. No invented lead count or revenue attribution is shown.",
    image: `${ASSET_PREFIX}/case-studies/imperium-marketing.png`,
    color: "#c7f36b",
  },
  {
    id: "cpaas-voice-layer",
    company: "Pan-India CPaaS Platform",
    sector: "AI VOICE INFRASTRUCTURE / INDIA",
    metric: "PAID",
    metricLabel: "DELIVERED + PAID VOICE LAYER",
    summary:
      "A multi-provider AI voice layer for a national CPaaS platform: voice cloning, Gemini and Cartesia integration, prompt hardening, and voicemail handling.",
    outcome:
      "Delivered and paid. The client is anonymized by agreement; the work shipped into their production platform and dashboard.",
    image: `${ASSET_PREFIX}/case-studies/systems-map.png`,
    color: "#c2b2e9",
  },
];

export const projectItems: ProjectItem[] = [
  {
    index: "01",
    title: "RapidX Voice Studio",
    category: "AI Voice Product",
    copy: "A studio for building personas, testing conversations, generating speech, and launching outbound calls. The former public host is offline, so this opens as a documented case file instead of a dead link.",
    proofA: "ARCHIVED HOST",
    proofB: "VOICE INFRASTRUCTURE",
    color: "#b9dfe8",
    url: "",
  },
  {
    index: "02",
    title: "Kawsaypac Preview 3",
    category: "Premium Commerce",
    copy: "The final cinematic Shopify preview, moving from Cotopaxi to the living forest across a 17-product catalog.",
    proofA: "FINAL PREVIEW 3",
    proofB: "17 PRODUCT FLOWS",
    color: "#e3b5a3",
    url: "https://toprmrproducer.github.io/kawsaypac-preview3/",
  },
  {
    index: "03",
    title: "EXTNGO",
    category: "Headless Commerce",
    copy: "A Shopify-backed storefront for a retractable flat CAT6 cable, from product states through purchasing flow.",
    proofA: "SHOPIFY BACKED",
    proofB: "LIVE DEPLOYMENT",
    color: "#c7f36b",
    url: "https://www.extngo.com/",
  },
  {
    index: "04",
    title: "Pan-India CPaaS Voice Layer",
    category: "Delivered AI Voice Infrastructure",
    copy: "Delivered voice cloning and a multi-provider AI voice layer: Gemini and Cartesia integration, prompt hardening, voicemail handling, and dashboard work.",
    proofA: "DELIVERED + PAID",
    proofB: "ANONYMIZED CASE",
    color: "#c2b2e9",
    url: "",
  },
  {
    index: "05",
    title: "V2U Stocks Operations",
    category: "Platform Infrastructure",
    copy: "Operate and maintain backend infrastructure for a stocks-research platform on an ongoing retainer; its public dashboard expansion is scoped, not claimed as shipped.",
    proofA: "ONGOING RETAINER",
    proofB: "STATUS: OPERATING",
    color: "#ffd95a",
    url: "",
  },
  {
    index: "06",
    title: "Dental Voice Agent",
    category: "US Practice Workflow Demo",
    copy: "Built and iterated a dental voice-agent demo for a US practice workflow; final client sign-off remains pending.",
    proofA: "LIVE DEMO",
    proofB: "SIGN-OFF PENDING",
    color: "#a8d7e8",
    url: "https://voicedemo.rapidx-ai.org",
  },
  {
    index: "07",
    title: "SimpliiGood",
    category: "Consumer Brand Website",
    copy: "A retail-first spirulina experience rebuilt around product education and cinematic storytelling.",
    proofA: "LIVE WEBSITE",
    proofB: "MOBILE QA",
    color: "#a9e1d2",
    url: "https://www.simpliigood.com/",
  },
  {
    index: "08",
    title: "Pawd Store",
    category: "Commerce Website",
    copy: "A live pet-commerce storefront and Shopify implementation from the RapidXAI web portfolio.",
    proofA: "LIVE STORE",
    proofB: "SHOPIFY BUILD",
    color: "#f5c5a9",
    url: "https://pawdstore.com",
  },
  {
    index: "09",
    title: "Try Nokt",
    category: "Product Website",
    copy: "A live product website shipped inside the RapidXAI web portfolio.",
    proofA: "LIVE WEBSITE",
    proofB: "PUBLIC BUILD",
    color: "#d9edc0",
    url: "https://trynokt.com",
  },
  {
    index: "10",
    title: "Fastcreek AI Studio",
    category: "Creative AI Website",
    copy: "A live creative-studio web experience combining conversion structure with a distinctive AI-native visual system.",
    proofA: "LIVE WEBSITE",
    proofB: "PUBLIC BUILD",
    color: "#f6c1d0",
    url: "https://fastcreek-creatives.vercel.app",
  },
];

export const caseFileSystem: CaseFileNode = {
  name: "Shreyas OS",
  type: "folder",
  children: [
    {
      name: "Case Studies",
      type: "folder",
      children: [
        {
          name: "Real Estate",
          type: "folder",
          children: clientCases
            .slice(0, 2)
            .map((item) => ({
              name: `${item.company}.case`,
              type: "case" as const,
              caseId: item.id,
            })),
        },
        {
          name: "Voice AI",
          type: "folder",
          children: [
            {
              name: "Imperium Marketing.case",
              type: "case",
              caseId: "imperium-marketing",
            },
            {
              name: "Pan-India CPaaS.case",
              type: "document",
              title: "Pan-India CPaaS Voice Layer",
              copy: "Delivered voice cloning and a multi-provider voice layer with Gemini and Cartesia integration, prompt hardening, voicemail handling, and dashboard work.",
            },
            {
              name: "Dental Voice Agent.case",
              type: "document",
              title: "Dental Voice Agent",
              copy: "A US-practice workflow demo built and iterated for appointment and enquiry handling. Final client sign-off remains pending.",
            },
          ],
        },
        {
          name: "Websites",
          type: "folder",
          children: [
            {
              name: "Kawsaypac Preview 3.case",
              type: "link",
              url: "https://toprmrproducer.github.io/kawsaypac-preview3/",
              copy: "Final cinematic commerce preview across a 17-product catalog.",
            },
            {
              name: "EXTNGO.case",
              type: "link",
              url: "https://www.extngo.com/",
              copy: "Shopify-backed product site for a retractable flat CAT6 cable.",
            },
            {
              name: "SimpliiGood.case",
              type: "link",
              url: "https://www.simpliigood.com/",
              copy: "Retail-first spirulina experience and education system.",
            },
            {
              name: "Pawd Store.case",
              type: "link",
              url: "https://pawdstore.com",
              copy: "Live pet-commerce storefront and Shopify implementation.",
            },
            {
              name: "Try Nokt.case",
              type: "link",
              url: "https://trynokt.com",
              copy: "Live product website from the RapidXAI web portfolio.",
            },
            {
              name: "Fastcreek AI Studio.case",
              type: "link",
              url: "https://fastcreek-creatives.vercel.app",
              copy: "AI-native creative studio website and conversion system.",
            },
          ],
        },
        {
          name: "Consulting",
          type: "folder",
          children: [
            {
              name: "Revenue System Audit.read",
              type: "document",
              title: "Revenue System Audit",
              copy: "Constraint discovery, leverage mapping, proof criteria, automation boundaries, and an executable build plan.",
            },
            {
              name: "Deployment Playbook.read",
              type: "document",
              title: "Deployment Playbook",
              copy: "A five-stage loop: find leverage, lock the system, build the sharp edge, test the full loop, then ship and measure.",
            },
          ],
        },
      ],
    },
    {
      name: "Client Videos",
      type: "folder",
      children: proofVideos.map((video, index) => ({
        name: `${String(index + 1).padStart(2, "0")}  -  ${video.label}.story`,
        type: "video",
        videoId: video.id,
        title: video.label,
        copy: video.story,
        url: video.url,
      })),
    },
    {
      name: "AI Field Notes",
      type: "folder",
      children: [
        {
          name: "AI Specialist in India.article",
          type: "link",
          url: "/blog/ai-specialist-india",
          copy: "How to evaluate an applied AI specialist in India.",
        },
        {
          name: "AI Specialist in Pune.article",
          type: "link",
          url: "/blog/ai-specialist-pune",
          copy: "A local buyer's guide to applied AI delivery in Pune.",
        },
        {
          name: "AI Agency in Pune.article",
          type: "link",
          url: "/blog/ai-agency-pune",
          copy: "What separates a production AI agency from a demo shop.",
        },
      ],
    },
    {
      name: "Services",
      type: "folder",
      children: [
        {
          name: "AI Voice Agents.service",
          type: "document",
          title: "AI Voice Agents",
          copy: "Conversation design, telephony, prompts, voice, integrations, testing, analytics, and operational handoff.",
        },
        {
          name: "Premium Websites.service",
          type: "document",
          title: "Premium Websites",
          copy: "Distinctive, responsive systems that explain, convert, and remain maintainable after launch.",
        },
        {
          name: "AI Consulting.service",
          type: "document",
          title: "AI Consulting",
          copy: "Find the expensive business constraint and turn it into a testable implementation plan.",
        },
        {
          name: "Production Deployment.service",
          type: "document",
          title: "Production Deployment",
          copy: "Infrastructure, integrations, failure paths, monitoring, and the final mile from prototype to daily use.",
        },
      ],
    },
  ],
};

export const learningVideos: LearningVideo[] = [
  {
    id: "iuZeXR6bgGc",
    title: "Build & Sell Your Own AI OS With Claude Code (Free Full Build)",
    url: "https://www.youtube.com/watch?v=iuZeXR6bgGc",
  },
  {
    id: "P9A8a9-fZ48",
    title: "Vapi Made Me Broke. This Made It Free.",
    url: "https://www.youtube.com/watch?v=P9A8a9-fZ48",
  },
  {
    id: "k8F-jAggcBA",
    title: "I Copied Top AI Gurus' Personal Brand Playbook",
    url: "https://www.youtube.com/watch?v=k8F-jAggcBA",
  },
  {
    id: "lWiesgoPekU",
    title: "I'm 17 and I Charge $5,000 a Project. Here's How.",
    url: "https://www.youtube.com/watch?v=lWiesgoPekU",
  },
  {
    id: "4IWr1Orc0tQ",
    title: "Get Your First Client in 14 Days With This AI Website System",
    url: "https://www.youtube.com/watch?v=4IWr1Orc0tQ",
  },
  {
    id: "4HJRVXCg2Wc",
    title:
      "How I Got My First Client with 3,600 Cold Calls | AI Agency Uncut Ep. 01",
    url: "https://www.youtube.com/watch?v=4HJRVXCg2Wc",
  },
];

export const musicTracks: MusicTrack[] = [
  {
    title: "Tomb of Death",
    artist: "Braiz · Super Slowed",
    duration: "1:53",
    src: `${ASSET_PREFIX}/music/tomb-of-death-super-slowed.mp3`,
  },
  {
    title: "Encanto",
    artist: "KIT",
    duration: "2:08",
    src: `${ASSET_PREFIX}/music/encanto-kit.mp3`,
  },
  {
    title: "Lina Colina",
    artist: "blueberry · DJ KHRLP",
    duration: "1:40",
    src: `${ASSET_PREFIX}/music/lina-colina-blueberry.mp3`,
  },
  {
    title: "Flutuar",
    artist: "Sped Up",
    duration: "2:15",
    src: `${ASSET_PREFIX}/music/flutuar-sped-up.mp3`,
  },
];

export const portraitPoses: PortraitPose[] = [
  { src: `${ASSET_PREFIX}/raj-avatar.png`, label: "FOUNDER MODE" },
  { src: `${ASSET_PREFIX}/raj-wave.png`, label: "HELLO MODE" },
  { src: `${ASSET_PREFIX}/raj-builder.png`, label: "BUILDER MODE" },
];

export const prankFiles: PrankFile[] = [
  {
    id: "keys",
    name: "api_keys.env",
    kind: "Env File",
    status: "DEFINITELY REAL",
    size: "1 KB",
    icon: "▣",
    preview:
      "Oh you sweet summer child. You think the real keys are just sitting in a folder called DO_NOT_OPEN? Double-click it. See what happens to people who go looking.",
  },
  {
    id: "xxx",
    name: "definitely_not_xxx.mp4",
    kind: "Video",
    status: "18+ ??",
    size: "0 KB",
    icon: "▶",
    preview:
      "Why are you here? Genuinely. It is a portfolio website. What did you think this was. Double-click if you have truly abandoned all shame.",
  },
  {
    id: "pokemon",
    name: "pokemon_emerald_ROM_legit.gba",
    kind: "ROM",
    status: "TOTALLY LEGAL",
    size: "8 MB",
    icon: "◈",
    preview:
      "A totally legal, definitely-purchased copy of a game from 2004. Nintendo's lawyers are already in the car. Double-click and find out.",
  },
  {
    id: "feelings",
    name: "my_actual_feelings",
    kind: "Folder",
    status: "0 ITEMS",
    size: "empty",
    icon: "▤",
    preview:
      "Why do you care? It is empty. It has always been empty. A founder does not keep those on disk, they keep them in the pricing.",
  },
  {
    id: "mixtape",
    name: "mixtape_FINAL_v2_REAL_final.mp3",
    kind: "Audio",
    status: "CERTIFIED FIRE",
    size: "4.2 MB",
    icon: "♪",
    preview:
      "Seventeen tracks. Zero skips. The filename alone is a red flag and a promise. Double-click it. You are so ready. You are not ready.",
  },
  {
    id: "sys32",
    name: "delete_system32.bat",
    kind: "Script",
    status: "DO NOT RUN",
    size: "0 KB",
    icon: "!",
    preview:
      "One job. The filename is a warning, a dare, and a personality test. Double-clicking this is a choice you make completely alone.",
  },
];

export const dailyQuotes: string[] = [
  "BUILD THE THING YOU KEEP WISHING EXISTED.",
  "YOUR NEXT CLIENT NEEDS PROOF, NOT ANOTHER PROMISE.",
  "SHIP THE HARD PART FIRST. POLISH WHAT SURVIVES.",
  "LEVERAGE BEGINS WHERE REPETITIVE WORK ENDS.",
  "MAKE THE SYSTEM STRONG ENOUGH TO WORK WITHOUT YOU.",
  "THE PORTFOLIO IS THE RECEIPT. KEEP SHIPPING.",
  "CONSISTENCY LOOKS BORING UNTIL IT BECOMES UNFAIR.",
];

export const wallpaperNames = [
  "cotton-candy-dawn",
  "anime-sky",
  "deep-space",
  "founder-window",
] as const;

export const desktopApps: DesktopItem[] = [
  {
    kind: "app",
    id: "projects",
    title: "Projects",
    subtitle: "10 selected case files",
    icon: `${ASSET_PREFIX}/icons-v4/projects.png`,
    appColor: "#f5a39c",
    featured: true,
    badge: "MAIN DRIVE",
  },
  {
    kind: "app",
    id: "revenue",
    title: "Results",
    subtitle: "Evidence, not claims",
    icon: `${ASSET_PREFIX}/icons-v4/revenue.png`,
    appColor: "#c7f36b",
    featured: true,
    badge: "PROOF VAULT",
  },
  {
    kind: "app",
    id: "process",
    title: "Systems",
    subtitle: "How the work ships",
    icon: `${ASSET_PREFIX}/icons-v4/systems.png`,
    appColor: "#a8d7e8",
  },
  {
    kind: "app",
    id: "testimonials",
    title: "Proof",
    subtitle: "5 client videos",
    icon: `${ASSET_PREFIX}/icons-v4/proof.png`,
    appColor: "#ffd95a",
  },
  {
    kind: "app",
    id: "journey",
    title: "Journey",
    subtitle: "2015 → now",
    icon: `${ASSET_PREFIX}/icons-v4/journey.png`,
    appColor: "#b8a7e8",
  },
  {
    kind: "app",
    id: "socials",
    title: "Socials",
    subtitle: "100K+ community",
    icon: `${ASSET_PREFIX}/icons-v4/socials.png`,
    appColor: "#f4b6cf",
  },
  {
    kind: "app",
    id: "voice",
    title: "AI Voice Agent",
    subtitle: "Talk to the AI voice agent",
    icon: `${ASSET_PREFIX}/icons-v4/voice.png`,
    appColor: "#a9e1d2",
    lab: true,
  },
  {
    kind: "app",
    id: "games",
    title: "Play Games",
    subtitle: "Viper Arena + Fangs.io",
    icon: `${ASSET_PREFIX}/icons-v4/games.svg`,
    appColor: "#c7f36b",
  },
  {
    kind: "app",
    id: "founder",
    title: "Founder.txt",
    subtitle: "Read the note",
    icon: `${ASSET_PREFIX}/icons-v4/founder.png`,
    appColor: "#e6e35f",
  },
  {
    kind: "app",
    id: "whiteboard",
    title: "Whiteboard",
    subtitle: "Add + arrange notes",
    icon: `${ASSET_PREFIX}/premium-world/update-terminal.png`,
    appColor: "#fff8dc",
  },
  {
    kind: "app",
    id: "browser",
    title: "Browser",
    subtitle: "Open RajNet",
    icon: `${ASSET_PREFIX}/icons-v4/browser.png`,
    appColor: "#b9dfe8",
  },
  {
    kind: "external",
    href: "https://rapidxai.com/",
    title: "RapidXAI",
    subtitle: "AI voice + automation",
    icon: `${ASSET_PREFIX}/icons-v4/systems.png`,
    appColor: "#a9e1d2",
    ariaLabel: "Visit RapidXAI, founded by Shreyas Raj",
  },
  {
    kind: "external",
    href: "https://educatexai.com/",
    title: "EducateX AI",
    subtitle: "Practical AI learning",
    icon: `${ASSET_PREFIX}/icons-v4/learn.svg`,
    appColor: "#e6e35f",
    ariaLabel: "Visit EducateX AI, founded by Shreyas Raj",
  },
  {
    kind: "app",
    id: "contact",
    title: "Leave a Message",
    subtitle: "Open a channel",
    icon: `${ASSET_PREFIX}/icons-v4/contact.png`,
    appColor: "#e9d19d",
  },
  {
    kind: "app",
    id: "files",
    title: "Case Files",
    subtitle: "Folders + client stories",
    icon: `${ASSET_PREFIX}/premium-dock/proof.png`,
    appColor: "#ffd95a",
  },
  {
    kind: "app",
    id: "blog",
    title: "AI Field Notes",
    subtitle: "Pune + India blog",
    icon: `${ASSET_PREFIX}/icons-v4/journey.png`,
    appColor: "#8d78d8",
  },
  {
    kind: "app",
    id: "learn",
    title: "Learn",
    subtitle: "Real YouTube uploads",
    icon: `${ASSET_PREFIX}/icons-v4/learn.svg`,
    appColor: "#e6e35f",
  },
  {
    kind: "route",
    href: "/youtube/",
    title: "YouTube",
    subtitle: "AI builds by Shreyas Raj",
    icon: `${ASSET_PREFIX}/icons-v4/learn.svg`,
    appColor: "#ffb2ae",
    ariaLabel: "Open Shreyas Raj AI YouTube video library",
  },
  {
    kind: "app",
    id: "emergency",
    title: "Emergency",
    subtitle: "Reach Shreyas now",
    icon: `${ASSET_PREFIX}/icons-v4/sos.svg`,
    appColor: "#f5a39c",
  },
];

export const dockItems: DockItem[] = [
  {
    kind: "home",
    label: "Desktop",
    ariaLabel: "Show desktop",
    icon: `${ASSET_PREFIX}/icons-v4/home.svg`,
  },
  {
    kind: "app",
    id: "projects",
    label: "Projects",
    ariaLabel: "Open projects",
    icon: `${ASSET_PREFIX}/icons-v4/projects.png`,
  },
  {
    kind: "app",
    id: "revenue",
    label: "Results",
    ariaLabel: "Open public results",
    icon: `${ASSET_PREFIX}/icons-v4/revenue.png`,
  },
  {
    kind: "app",
    id: "journey",
    label: "Journey",
    ariaLabel: "Open journey",
    icon: `${ASSET_PREFIX}/icons-v4/journey.png`,
  },
  {
    kind: "app",
    id: "voice",
    label: "AI Voice Agent",
    ariaLabel: "Talk to the AI voice agent",
    icon: `${ASSET_PREFIX}/icons-v4/voice.png`,
  },
  {
    kind: "app",
    id: "games",
    label: "Play Games",
    ariaLabel: "Play games",
    icon: `${ASSET_PREFIX}/icons-v4/games.svg`,
  },
  {
    kind: "music",
    label: "Music",
    ariaLabel: "Open music player",
  },
  {
    kind: "app",
    id: "founder",
    label: "Founder.txt",
    ariaLabel: "Open Founder.txt",
    icon: `${ASSET_PREFIX}/icons-v4/founder.png`,
  },
  {
    kind: "app",
    id: "whiteboard",
    label: "Whiteboard",
    ariaLabel: "Open sticky-note whiteboard",
    icon: `${ASSET_PREFIX}/premium-world/update-terminal.png`,
  },
  {
    kind: "app",
    id: "contact",
    label: "Contact",
    ariaLabel: "Open contact",
    icon: `${ASSET_PREFIX}/icons-v4/contact.png`,
  },
  {
    kind: "app",
    id: "files",
    label: "Case Files",
    ariaLabel: "Open case files",
    icon: `${ASSET_PREFIX}/premium-world/data-modules.png`,
  },
  {
    kind: "app",
    id: "blog",
    label: "Blog",
    ariaLabel: "Open AI field notes",
    icon: `${ASSET_PREFIX}/icons-v4/journey.png`,
  },
  { kind: "divider" },
  {
    kind: "app",
    id: "browser",
    label: "Browser",
    ariaLabel: "Open browser",
    icon: `${ASSET_PREFIX}/icons-v4/browser.png`,
  },
];

export interface AppMeta {
  title: string;
  chrome: string;
  subtitle: string;
}

export const appMeta: Record<AppId, AppMeta> = {
  projects: {
    title: "Projects  -  Finder",
    chrome: "#f5a39c",
    subtitle: "10 SELECTED CASE FILES",
  },
  revenue: {
    title: "Client Results  -  Proof.app",
    chrome: "#c7f36b",
    subtitle: "CLIENT-CASE OUTCOMES",
  },
  process: {
    title: "How We Work  -  Systems.app",
    chrome: "#a8d7e8",
    subtitle: "OPERATING LOOP",
  },
  achievements: {
    title: "Achievements  -  Vault.app",
    chrome: "#ffd95a",
    subtitle: "6 / 6 UNLOCKED",
  },
  testimonials: {
    title: "Testimonials  -  Voices.app",
    chrome: "#ffd95a",
    subtitle: "5 REAL VIDEOS",
  },
  journey: {
    title: "Journey  -  Timeline.app",
    chrome: "#b8a7e8",
    subtitle: "2015 → NOW",
  },
  founder: {
    title: "Founder.txt  -  Notepad",
    chrome: "#e6e35f",
    subtitle: "PLAIN TEXT / READ ONLY",
  },
  files: {
    title: "Case Files  -  Finder",
    chrome: "#a8d7e8",
    subtitle: "NESTED FOLDERS / DOUBLE-CLICK",
  },
  blog: {
    title: "AI Field Notes  -  Blog.app",
    chrome: "#b8a7e8",
    subtitle: "PUNE · INDIA · APPLIED AI",
  },
  whiteboard: {
    title: "Whiteboard  -  Notes.app",
    chrome: "#fff8dc",
    subtitle: "DRAG · WRITE · PERSIST",
  },
  socials: {
    title: "Socials  -  Broadcast.app",
    chrome: "#f4b6cf",
    subtitle: "100K+ CONNECTED",
  },
  updates: {
    title: "Updates  -  Changelog.app",
    chrome: "#9ec58f",
    subtitle: "LIVE OS / v5.0.0",
  },
  about: {
    title: "About  -  Raj.app",
    chrome: "#e9d19d",
    subtitle: "PROFILE / ONLINE",
  },
  contact: {
    title: "Contact  -  Mail.app",
    chrome: "#a9e1d2",
    subtitle: "CHANNEL OPEN",
  },
  voice: {
    title: "Talk to the AI Voice Agent  -  Concierge.app",
    chrome: "#9fded4",
    subtitle: "BROWSER VOICE / ONLINE",
  },
  browser: {
    title: "Browser  -  RajNet.app",
    chrome: "#a8d7e8",
    subtitle: "WEB / SECURE",
  },
  music: {
    title: "Music  -  SoundDeck.app",
    chrome: "#f4b6cf",
    subtitle: "4 TRACKS / MANUAL PLAY",
  },
  games: {
    title: "Games  -  Arcade.app",
    chrome: "#8d78d8",
    subtitle: "2 LIVE / LOCAL LEADERBOARDS",
  },
  learn: {
    title: "Learn  -  YouTube.library",
    chrome: "#e6e35f",
    subtitle: "6 VIDEOS / REAL LIBRARY",
  },
  keys: {
    title: "API_KEYS.env  -  TextEdit",
    chrome: "#a9e1d2",
    subtitle: "DEMO FILE / NOT REAL",
  },
  prank: {
    title: "DO_NOT_OPEN  -  Finder",
    chrome: "#ff6b63",
    subtitle: "6 ITEMS / YOU WERE WARNED",
  },
  hack: {
    title: "HACK RAJ OS  -  Terminal.exe",
    chrome: "#17131b",
    subtitle: "UNAUTHORIZED ACCESS MODE",
  },
  emergency: {
    title: "Emergency  -  Hotline.app",
    chrome: "#ff6b63",
    subtitle: "PRIORITY CHANNEL",
  },
  rickroll: {
    title: "media player  -  now playing",
    chrome: "#ff6b63",
    subtitle: "LOADING YOUR FILE...",
  },
  run: {
    title: "Founder Run  -  Arcade.exe",
    chrome: "#c7f36b",
    subtitle: "ONE BUTTON / INFINITE HUSTLE",
  },
};
