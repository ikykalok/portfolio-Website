"use client";

import React from "react";
import Link from "next/link";
import {
  ASSET_PREFIX,
  clientCases,
  projectItems,
  type AppId,
} from "../data";

interface AppNavProps {
  onOpenApp: (id: AppId) => void;
  onToast: (title: string, message: string) => void;
}

export function ProjectsApp({ onToast }: Pick<AppNavProps, "onToast">) {
  return (
    <div className="app-content projects-app">
      <span className="app-kicker">SELECTED WORK / 2024 - 2026</span>
      <h2 className="app-heading">
        Things that
        <br />
        <em>actually shipped.</em>
      </h2>
      <p className="app-deck">
        The portfolio is the point of this operating system: consulting,
        websites, AI voice infrastructure, operational platforms, and the proof
        behind them.
      </p>
      <section className="case-study-overview">
        <img
          src={`${ASSET_PREFIX}/case-studies/systems-map.png`}
          alt="Pixel-art systems map connecting consulting, websites, AI voice agents, deployment infrastructure, and analytics"
        />
        <div className="service-matrix">
          <article>
            <span>01</span>
            <strong>CONSULTING</strong>
            <p>
              Find the expensive constraint and turn it into an executable
              system.
            </p>
          </article>
          <article>
            <span>02</span>
            <strong>WEBSITES</strong>
            <p>
              Premium interfaces built to explain, convert, and survive real
              users.
            </p>
          </article>
          <article>
            <span>03</span>
            <strong>AI VOICE</strong>
            <p>
              Voice agents, cloning, telephony, prompts, analytics, and
              operational handoff.
            </p>
          </article>
          <article>
            <span>04</span>
            <strong>DEPLOYMENT</strong>
            <p>
              Infrastructure, integrations, monitoring, and the last mile from
              demo to use.
            </p>
          </article>
        </div>
      </section>
      <div className="project-list">
        {projectItems.map((item) => (
          <article
            key={item.index}
            className="project-card"
            style={{ ["--card" as string]: item.color }}
            data-project-url={item.url}
            onClick={() => {
              if (item.url) {
                window.open(item.url, "_blank", "noopener,noreferrer");
              } else {
                onToast(
                  "CASE FILE",
                  "This system is documented internally. Public deployment pending."
                );
              }
            }}
          >
            <span className="project-index">{item.index} / SYSTEM</span>
            <h3>{item.title}</h3>
            <strong>{item.category}</strong>
            <p>{item.copy}</p>
            <div className="proof-chips">
              <span>{item.proofA}</span>
              <span>{item.proofB}</span>
            </div>
            <span className="open-project">
              {item.url ? "OPEN ↗" : "CASE FILE"}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ClientResultsApp({ onOpenApp }: Pick<AppNavProps, "onOpenApp">) {
  return (
    <div className="app-content client-results-app">
      <span className="app-kicker">CLIENT RESULTS / COMMERCIAL CASE FILES</span>
      <h2 className="app-heading">
        Outcomes for
        <br />
        <em>the companies.</em>
      </h2>
      <p className="app-deck">
        These are client engagements, not Shreyas OS revenue. Every number is
        labelled by what it represents so pipeline, sales, leads, and public
        proof do not get mixed together.
      </p>
      <div className="client-case-grid">
        {clientCases.map((item) => (
          <article
            key={item.id}
            className="client-case-card"
            style={{ ["--case" as string]: item.color }}
            data-case-id={item.id}
          >
            <div className="client-case-art">
              <img
                src={item.image}
                alt={`Editorial pixel-art illustration for the ${item.company} case study`}
                loading="lazy"
              />
            </div>
            <div className="client-case-copy">
              <small>{item.sector}</small>
              <h3>{item.company}</h3>
              <div className="client-case-metric">
                <strong>{item.metric}</strong>
                <span>{item.metricLabel}</span>
              </div>
              <p>{item.summary}</p>
              <details>
                <summary>READ THE OUTCOME</summary>
                <p>{item.outcome}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
      <section
        className="public-proof-strip"
        aria-label="Public portfolio evidence"
      >
        <article
          className="metric-card"
          style={{ ["--metric" as string]: "#d8efaf" }}
        >
          <strong>10</strong>
          <span>SELECTED CASE FILES</span>
          <p>
            AI voice, websites, operations, consulting, and deployment work.
          </p>
        </article>
        <article
          className="metric-card"
          style={{ ["--metric" as string]: "#f8dfa2" }}
        >
          <strong>5</strong>
          <span>PLAYABLE VIDEOS</span>
          <p>Client testimonial videos with direct YouTube sources.</p>
        </article>
        <article
          className="metric-card"
          style={{ ["--metric" as string]: "#c4e5ed" }}
        >
          <strong>1.81M</strong>
          <span>YOUTUBE VIEWS</span>
          <p>Recorded channel reach at the latest saved audit.</p>
        </article>
      </section>
      <p className="source-note">
        DISCLOSURE: ₹80Cr+ and ₹50Cr are founder/client-case reports supplied
        for this portfolio. They describe pipeline or channelled property value,
        not independently audited realized revenue. Open Case Files for the
        complete wording.
      </p>
      <div className="results-archives">
        <span>GO DEEPER</span>
        <button type="button" onClick={() => onOpenApp("journey")}>
          THE FULL JOURNEY ↗
        </button>
        <button type="button" onClick={() => onOpenApp("blog")}>
          AI FIELD NOTES ↗
        </button>
        <button type="button" onClick={() => onOpenApp("testimonials")}>
          CLIENT VIDEOS ↗
        </button>
      </div>
    </div>
  );
}

const processSteps = [
  {
    title: "Find the leverage",
    copy: "We isolate the one business constraint worth attacking: cost, speed, conversion, capacity, or attention.",
    color: "#f5a39c",
  },
  {
    title: "Lock the system",
    copy: "Scope, proof criteria, visual direction, data boundaries, and failure paths become one written contract.",
    color: "#ffd95a",
  },
  {
    title: "Build the sharp edge",
    copy: "The differentiating interaction or technical risk gets built first. No polishing a weak core.",
    color: "#a8d7e8",
  },
  {
    title: "Test the full loop",
    copy: "Real-browser QA, mobile behavior, edge cases, and the actual end-user outcome. “It compiled” means nothing.",
    color: "#c7f36b",
  },
  {
    title: "Ship, measure, improve",
    copy: "Production verification, evidence, handoff, then iteration from real usage instead of opinions.",
    color: "#b8a7e8",
  },
];

export function SystemsApp() {
  return (
    <div className="app-content">
      <span className="app-kicker">THE RAPIDXAI OPERATING LOOP</span>
      <h2 className="app-heading">
        Fast, but never
        <br />
        <em>careless.</em>
      </h2>
      <p className="app-deck">
        Every serious build moves through the same five stages. The point is not
        more meetings. The point is fewer surprises.
      </p>
      <div className="process-list">
        {processSteps.map((s) => (
          <article
            key={s.title}
            className="process-step"
            style={{ ["--step" as string]: s.color }}
          >
            <div>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="app-scene-grid">
        <figure>
          <img
            src={`${ASSET_PREFIX}/raj-fitness.webp`}
            alt="Shreyas training in a pixel-art kickboxing gym"
          />
          <figcaption>A weak operator builds a weak business.</figcaption>
        </figure>
        <figure>
          <img
            src={`${ASSET_PREFIX}/raj-systems.webp`}
            alt="Shreyas inside a pixel-art systems control room"
          />
          <figcaption>
            Your business is not strong if it needs you awake.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

const achievementBadges = [
  {
    glyph: "100K",
    title: "Audience Engine",
    copy: "Built a six-figure community around practical AI building.",
    color: "#f5a39c",
  },
  {
    glyph: "1.8M",
    title: "Attention Earned",
    copy: "Crossed 1.81 million recorded YouTube views.",
    color: "#a8d7e8",
  },
  {
    glyph: "CEO",
    title: "Founder Mode",
    copy: "Built RapidXAI into a real commercial operation.",
    color: "#c7f36b",
  },
  {
    glyph: "05",
    title: "Client Proof",
    copy: "Archived five real video testimonials.",
    color: "#ffd95a",
  },
  {
    glyph: "18",
    title: "Young Operator",
    copy: "Turned 18 while running an AI systems company.",
    color: "#b8a7e8",
  },
  {
    glyph: "LIVE",
    title: "Ship Streak",
    copy: "Multiple production websites and AI systems launched.",
    color: "#a9e1d2",
  },
];

export function AchievementsApp() {
  return (
    <div className="app-content">
      <span className="app-kicker">ACHIEVEMENT VAULT</span>
      <h2 className="app-heading">
        Proof,
        <br />
        <em>pixelated.</em>
      </h2>
      <p className="app-deck">
        Not trophies for showing up. Milestones that changed the operating
        system.
      </p>
      <div className="badge-grid">
        {achievementBadges.map((b) => (
          <article
            key={b.title}
            className="badge-card"
            style={{ ["--badge" as string]: b.color }}
          >
            <span className="badge-glyph">{b.glyph}</span>
            <h3>{b.title}</h3>
            <p>{b.copy}</p>
          </article>
        ))}
      </div>
      <div className="quote">
        “My word is iron. I do what I say, I say what I do.”
      </div>
    </div>
  );
}

const milestones = [
  {
    year: "2015",
    title: "THE FIRST CHAPTER",
    copy: "The public journey file begins here. The exact early archive is still being reconstructed.",
    color: "#f5d56e",
  },
  {
    year: "AGE 15",
    title: "FIRST MONEY / 10TH GRADE",
    copy: "Teaching people and babysitting kids while still in school. Not glamorous. First earned money, first taste of being paid to be useful.",
    color: "#ffd95a",
  },
  {
    year: "2023",
    title: "RED RANGERS PUNE",
    copy: "The first real venture with a name on it. It taught more about running something than any course ever did.",
    color: "#f5a39c",
  },
  {
    year: "2024",
    title: "SCAMMED. TWICE.",
    copy: "Lost real money to people who talked well and delivered nothing. Both losses got turned into written rules so they can never happen the same way again.",
    color: "#e8a49c",
  },
  {
    year: "2024",
    title: "RAPIDXAI / OPERATOR MODE",
    copy: "AI systems, automations, voice infrastructure, and commercial delivery became the operating focus.",
    color: "#c2b2e9",
  },
  {
    year: "2025",
    title: "100K+ COMMUNITY",
    copy: "The recorded YouTube and Instagram audience crossed six figures across the saved channel audit.",
    color: "#a8d7e8",
  },
  {
    year: "2026",
    title: "SHREYAS OS ONLINE",
    copy: "Six selected systems, five client videos, and the operating playbook became one interactive public portfolio.",
    color: "#c7f36b",
  },
  {
    year: "NEXT",
    title: "THE UNREASONABLE TARGET",
    copy: "Keep shipping real businesses, durable systems, and work that produces measurable leverage.",
    color: "#b8a7e8",
  },
];

export function JourneyApp() {
  return (
    <div className="app-content journey-app">
      <span className="app-kicker">MY JOURNEY / PUBLIC FILE</span>
      <h2 className="app-heading">
        Built in chapters.
        <br />
        <em>Still becoming.</em>
      </h2>
      <p className="app-deck">
        A deliberately honest public timeline. The wins, the ventures that died,
        and the money lost learning who not to trust. Where the archive is
        incomplete, it says so instead of inventing a cleaner story.
      </p>
      <div className="journey-polaroids" aria-label="Real photos from the journey">
        <figure>
          <img
            src={`${ASSET_PREFIX}/photos/candid-laugh.jpg`}
            alt="Shreyas laughing candidly in a garden"
            loading="lazy"
          />
          <figcaption>When the invoice clears.</figcaption>
        </figure>
        <figure>
          <img
            src={`${ASSET_PREFIX}/photos/deadpan.jpg`}
            alt="Shreyas staring deadpan at the camera"
            loading="lazy"
          />
          <figcaption>&ldquo;AI is just a fad,&rdquo; they said.</figcaption>
        </figure>
        <figure>
          <img
            src={`${ASSET_PREFIX}/photos/office-tree.jpg`}
            alt="Shreyas working on a laptop under a tree"
            loading="lazy"
          />
          <figcaption>HQ, some days.</figcaption>
        </figure>
        <figure>
          <img
            src={`${ASSET_PREFIX}/photos/tower-stare.jpg`}
            alt="Shreyas standing beneath a tall tower"
            loading="lazy"
          />
          <figcaption>Sizing up the next one.</figcaption>
        </figure>
      </div>
      <div className="journey-list">
        {milestones.map((m) => (
          <article
            key={`${m.year}-${m.title}`}
            className="journey-entry"
            style={{ ["--milestone" as string]: m.color }}
          >
            <time>{m.year}</time>
            <div>
              <h3>{m.title}</h3>
              <p>{m.copy}</p>
            </div>
          </article>
        ))}
      </div>
      <figure className="journey-map">
        <img
          src={`${ASSET_PREFIX}/case-studies/systems-map.png`}
          alt="Pixel-art map connecting consulting, websites, AI voice agents, deployment infrastructure, and analytics"
        />
        <figcaption>THE SYSTEMS MAP / CONSULTING → BUILD → DEPLOY → PROVE</figcaption>
      </figure>
    </div>
  );
}

export function FounderApp() {
  return (
    <div className="notepad-app">
      <header>
        <span>FOUNDER.TXT</span>
        <small>SHREYASRAJ.COM</small>
      </header>
      <p className="notepad-lead">
        Building systems
        <br />
        that make money
        <br />
        while I sleep.
      </p>
      <p>
        I am Shreyas Raj - founder, operator, and AI builder. I care about
        commercially useful systems: products that ship, automations that remove
        expensive work, and interfaces people remember.
      </p>
      <p>
        The main folders on this desktop are Projects and Results. Start there.
        The rest explains how the machine works.
      </p>
      <blockquote>My word is iron. I do what I say, I say what I do.</blockquote>
      <footer>AVAILABLE FOR SELECT BUILDS · LAST PATCHED 29 JUL 2026</footer>
    </div>
  );
}

const blogCards = [
  {
    title: "AI Specialist in India",
    copy: "A practical framework for evaluating an AI specialist in India - technical depth, deployment ownership, proof, and commercial outcomes.",
    url: "/blog/ai-specialist-india",
    color: "#f3aaa8",
  },
  {
    title: "AI Specialist in Pune",
    copy: "What Pune companies should look for in an applied AI partner, from discovery through voice, automation, integrations, and handoff.",
    url: "/blog/ai-specialist-pune",
    color: "#b9dfe8",
  },
  {
    title: "AI Agency in Pune",
    copy: "A buyer's guide to selecting an AI agency in Pune without confusing demos, automations, or vanity metrics for production systems.",
    url: "/blog/ai-agency-pune",
    color: "#c7f36b",
  },
];

export function BlogApp() {
  return (
    <div className="app-content blog-app">
      <span className="app-kicker">SHREYAS RAJ / AI FIELD NOTES</span>
      <h2 className="app-heading">
        Useful answers.
        <br />
        <em>Built from the work.</em>
      </h2>
      <p className="app-deck">
        No one can honestly guarantee a “number one” Google ranking. This
        library targets the questions buyers actually ask and backs every claim
        with projects, methods, and clearly labelled case evidence.
      </p>
      <div className="blog-card-grid">
        {blogCards.map((card) => (
          <article
            key={card.url}
            className="blog-card"
            style={{ ["--blog" as string]: card.color }}
          >
            <small>AI FIELD NOTE / SHREYAS RAJ</small>
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
            <Link href={card.url} target="_blank" rel="noreferrer">
              READ ARTICLE ↗
            </Link>
          </article>
        ))}
      </div>
      <Link
        className="blog-index-link"
        href="/blog/"
        target="_blank"
        rel="noreferrer"
      >
        OPEN THE COMPLETE AI FIELD NOTES INDEX ↗
      </Link>
      <p className="source-note">
        SEO NOTE: the pages are static, crawlable, internally linked, authored
        by Shreyas Raj, and written for humans first. Search position still
        depends on authority, competition, technical health, and external
        corroboration.
      </p>
    </div>
  );
}

const socialItems = [
  {
    mark: "YT",
    name: "YouTube",
    copy: "AI tutorials · production builds",
    url: "https://www.youtube.com/@AIwithShreyasRaj",
    color: "#ffb2ae",
    sprite: `${ASSET_PREFIX}/premium-dock/voices.png`,
  },
  {
    mark: "IG",
    name: "Instagram",
    copy: "AI builds and founder updates",
    url: "https://www.instagram.com/shreyasrajthegr8/",
    color: "#f3b8db",
    sprite: `${ASSET_PREFIX}/premium-apps/socials.png`,
  },
  {
    mark: "X",
    name: "X / Twitter",
    copy: "Daily experiments and operator notes",
    url: "https://x.com/TopR9595",
    color: "#b9dfe8",
    sprite: `${ASSET_PREFIX}/premium-world/data-beacon.png`,
  },
  {
    mark: "GH",
    name: "GitHub",
    copy: "Products, experiments, and shipped code",
    url: "https://github.com/TopR9595",
    color: "#d4c7ed",
    sprite: `${ASSET_PREFIX}/premium-world/data-modules.png`,
  },
];

export function SocialsApp() {
  return (
    <div className="app-content">
      <span className="app-kicker">THE DISTRIBUTION LAYER</span>
      <h2 className="app-heading">
        Build in public.
        <br />
        <em>Learn in public.</em>
      </h2>
      <p className="app-deck">
        I document the tools, decisions, failures, and systems behind the work
        for builders who want usable signal.
      </p>
      <p className="source-note">
        AI builds, business lessons, and behind-the-scenes work from Shreyas
        Raj.
      </p>
      <div className="social-list">
        {socialItems.map((s) => (
          <a
            key={s.mark}
            className="social-link"
            href={s.url}
            target="_blank"
            rel="noreferrer"
            style={{ ["--social" as string]: s.color }}
          >
            <span className="social-monogram">
              <img src={s.sprite} alt="" />
            </span>
            <span>
              <strong>{s.name}</strong>
              <small>{s.copy}</small>
            </span>
            <b>↗</b>
          </a>
        ))}
      </div>
      <div className="social-garden" aria-hidden="true">
        <img src={`${ASSET_PREFIX}/premium-world/potted-plant.png`} alt="" />
        <span>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <p>DISTRIBUTION GARDEN · GROWING AGAIN</p>
      </div>
    </div>
  );
}

const changelogEntries = [
  {
    title: "v5.0.0 · Personal World",
    copy: "Added Music Deck, Garage Mail, video suggestions, Game Room, hidden Learn and prank folders, portrait pose switching, a visible SOS channel, and original day/night ambient events.",
    color: "#f4b6cf",
  },
  {
    title: "v4.1.0 · Video Proof",
    copy: "Embedded five real YouTube testimonials with actual audio, thumbnails, playlist selection, cinema expansion, and direct source fallbacks.",
    color: "#ffd95a",
  },
  {
    title: "v4.0.0 · Homepage Mode",
    copy: "Restored the original desktop composition, removed the game world, added Day/Night/Dark themes, professional iconography, honest activity, Founder.txt, and Journey.app.",
    color: "#f5a39c",
  },
  {
    title: "v3.2.0 · Night + Voice",
    copy: "Added a safe browser-native voice concierge and appearance controls.",
    color: "#a9e1d2",
  },
  {
    title: "v3.0.0 · Desktop Mode",
    copy: "One-screen desktop, working browser, emergency channel, movable windows, and a moving Raj.",
    color: "#c7f36b",
  },
  {
    title: "v1.2.0 · Proof Vault",
    copy: "Source-backed metrics and five canonical client testimonial links added.",
    color: "#ffd95a",
  },
  {
    title: "v1.0.0 · First Boot",
    copy: "Desktop OS, draggable windows, command search, projects, revenue, process, achievements, socials, and contact.",
    color: "#f5a39c",
  },
];

export function UpdatesApp() {
  return (
    <div className="app-content">
      <span className="app-kicker">PUBLIC CHANGELOG</span>
      <h2 className="app-heading">
        A portfolio that
        <br />
        <em>keeps shipping.</em>
      </h2>
      <p className="app-deck">
        RAJ OS gets patched as the business changes. Projects, proof, lessons,
        and experiments become visible updates instead of stale résumé bullets.
      </p>
      <div className="process-list">
        {changelogEntries.map((entry) => (
          <article
            key={entry.title}
            className="process-step"
            style={{ ["--step" as string]: entry.color }}
          >
            <div>
              <h3>{entry.title}</h3>
              <p>{entry.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function AboutApp() {
  return (
    <div className="app-content">
      <span className="app-kicker">USER PROFILE</span>
      <div className="profile-hero">
        <div className="profile-portrait">
          <img src={`${ASSET_PREFIX}/raj-avatar.png`} alt="" />
        </div>
        <div>
          <h2 className="app-heading">
            Shreyas
            <br />
            <em>Raj.</em>
          </h2>
          <div className="tag-row">
            <span className="tag">PUNE, INDIA</span>
            <span className="tag">FOUNDER &amp; CEO</span>
            <span className="tag">18</span>
          </div>
        </div>
      </div>
      <div className="hairline" />
      <p className="app-deck">
        I run RapidXAI, where we build AI voice agents, revenue automations, and
        premium digital products for real businesses. I also break down the
        systems, tools, and operating playbooks behind the work for a global
        audience of builders.
      </p>
      <p className="app-deck">
        The mission is simple and difficult: become a self-made millionaire
        before 19 through real businesses, not theatre. Every project here is
        another subsystem toward that goal.
      </p>
      <div className="quote">
        Founder. Operator. Builder.
        <br />
        Still loading.
      </div>
      <div className="tag-row">
        <span className="tag">AI VOICE</span>
        <span className="tag">REVENUE AUTOMATION</span>
        <span className="tag">PREMIUM WEB</span>
        <span className="tag">CONTENT SYSTEMS</span>
      </div>
    </div>
  );
}

export function EmergencyApp() {
  return (
    <div className="app-content emergency-content">
      <span className="app-kicker">URGENT BUSINESS IMPLEMENTATION</span>
      <h2 className="app-heading">
        Need it fixed
        <br />
        <em>right now?</em>
      </h2>
      <p className="app-deck">
        For urgent AI implementation, broken revenue systems, or a high-speed
        build, reach Shreyas directly. Please use this for genuine business
        emergencies.
      </p>
      <div className="emergency-actions">
        <a
          className="emergency-primary"
          href="https://wa.me/919307512816?text=Hey%20Shreyas%2C%20I%20have%20an%20urgent%20business%20implementation."
          target="_blank"
          rel="noreferrer"
        >
          WHATSAPP NOW ↗<small>+91 93075 12816</small>
        </a>
        <a className="emergency-secondary" href="tel:+919307512816">
          CALL SHREYAS ↗<small>Tap to call</small>
        </a>
        <a
          className="emergency-secondary"
          href="https://calendly.com/shreyasrajsony11/30min"
          target="_blank"
          rel="noreferrer"
        >
          BOOK 30 MIN ↗<small>For non-emergency builds</small>
        </a>
      </div>
    </div>
  );
}

export function KeysApp({ onOpenApp }: Pick<AppNavProps, "onOpenApp">) {
  return (
    <div className="fake-keys">
      <header>
        <span>API_KEYS.env</span>
        <strong>SAFE DEMO</strong>
      </header>
      <pre>
        <code>{`# If you found this, congratulations.
# Every value below is intentionally fake.

OPENAI_API_KEY=DEMO_KEY_NOT_REAL
GEMINI_API_KEY=DEMO_KEY_NOT_REAL
STRIPE_SECRET_KEY=DEMO_KEY_NOT_REAL
SUPABASE_SERVICE_ROLE=DEMO_KEY_NOT_REAL

MESSAGE="Nice try. Real secrets never ship to the browser."`}</code>
      </pre>
      <button type="button" onClick={() => onOpenApp("learn")}>
        FINE. TEACH ME SOMETHING ↗
      </button>
    </div>
  );
}

export function RickrollApp({ label }: { label: string }) {
  return (
    <div className="rickroll-app">
      <div className="rickroll-fakebar">
        <span data-rickroll-label>
          {label ? `now playing: ${label}` : "opening your file..."}
        </span>
        <small>0:00 / 3:33</small>
      </div>
      <div className="rickroll-frame">
        <iframe
          data-rickroll-frame
          src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
          title="Now playing"
          allow="autoplay; encrypted-media"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <p className="rickroll-caption">
        You have been rickrolled by a 17 year old&apos;s portfolio website.
        Close the window and pretend this never happened.
      </p>
    </div>
  );
}
