import type { Metadata } from "next";
import Link from "next/link";
import "../blog/blog.css";
import "./youtube.css";
import { ASSET_PREFIX } from "@/components/sites/shreyasraj-os/data";

export const metadata: Metadata = {
  title: "Shreyas Raj | AI YouTuber and AI Builder in India",
  description:
    "Watch Shreyas Raj build AI voice agents, Vapi alternatives, WhatsApp agents, workflow automation, ecommerce systems and AI websites on camera.",
};

const selectedUploads = [
  {
    id: "XIL_XqQAu0s",
    kicker: "VOICE AI / VAPI ALTERNATIVE",
    title: "I Built an AI Voice Agent for ₹2/Min",
    copy: "Full voice stack, working demo and deployment decisions.",
    alt: "AI voice agent without Vapi tutorial by Shreyas Raj",
    eager: true,
  },
  {
    id: "w8kkTvdxRu8",
    kicker: "VOICE INFRASTRUCTURE",
    title: "I Reverse-Engineered Vapi",
    copy: "Cost, control and architecture tradeoffs behind a Vapi replacement.",
    alt: "Reverse engineering Vapi tutorial by Shreyas Raj",
  },
  {
    id: "66AOlrySxJA",
    kicker: "WHATSAPP AGENT",
    title: "I Created a WhatsApp Chatbot That Sells Itself",
    copy: "Conversation design, product interaction and the connected selling flow.",
    alt: "WhatsApp chatbot selling workflow tutorial by Shreyas Raj",
  },
  {
    id: "SVIqQDZwres",
    kicker: "RETAIL / SHOPIFY",
    title: "Build Ecommerce Sites That Sell",
    copy: "An AI-assisted storefront with a real Shopify purchase path.",
    alt: "AI ecommerce website and Shopify tutorial by Shreyas Raj",
  },
  {
    id: "H3A086pOL3w",
    kicker: "WORKFLOW AUTOMATION",
    title: "Business Automation System with n8n and Bolt",
    copy: "A long-form build of the connected business workflow.",
    alt: "n8n business workflow automation tutorial by Shreyas Raj",
  },
  {
    id: "krBzfkpFPP8",
    kicker: "AI WEB DESIGN",
    title: "An Animated Product Website Built with AI",
    copy: "Motion, product storytelling and the finished interactive page.",
    alt: "AI animated product website tutorial by Shreyas Raj",
  },
  {
    id: "WD1ldbZkGHM",
    kicker: "STEP-BY-STEP WEBSITE",
    title: "Clone an Award-Winning Website with AI",
    copy: "The reference, build decisions and final interaction recreated on camera.",
    alt: "AI website recreation tutorial by Shreyas Raj",
  },
  {
    id: "iuZeXR6bgGc",
    kicker: "AI CODING",
    title: "Build an AI OS with Claude Code",
    copy: "A complete implementation workflow for builders and operators.",
    alt: "Claude Code AI operating system tutorial by Shreyas Raj",
  },
];

export default function YoutubePage() {
  return (
    <div className="blog-shell">
      <header className="sitebar">
        <Link href="/os/">
          <b>
            <img src={`${ASSET_PREFIX}/raj-front.png`} alt="" />
          </b>{" "}
          SHREYAS RAJ OS
        </Link>
        <nav>
          <Link href="/os/">PORTFOLIO</Link>
          <a href="https://shreyasraj.com/about/">ABOUT</a>
          <a href="https://shreyasraj.com/contact/">CONTACT</a>
          <Link href="/blog/">FIELD NOTES</Link>
          <a href="https://www.youtube.com/@AIwithShreyasRaj">YOUTUBE CHANNEL</a>
        </nav>
      </header>
      <main>
        <section className="hero youtube-hero">
          <span className="kicker">AI YOUTUBER / PUNE, INDIA</span>
          <h1>
            AI YouTuber in India,
            <br /> <em>building real systems on camera.</em>
          </h1>
          <p>
            Shreyas Raj publishes complete builds across AI voice agents, Vapi
            alternatives, WhatsApp agents, workflow automation, retail ecommerce
            and AI websites. The videos show the implementation, not just the
            finished demo.
          </p>
          <div className="hero-actions">
            <a
              className="primary-action"
              href="https://www.youtube.com/@AIwithShreyasRaj/videos"
            >
              WATCH THE CHANNEL ↗
            </a>
            <a href="https://calendly.com/shreyasrajsony11/30min">
              BOOK A RAPIDXAI CALL ↗
            </a>
          </div>
        </section>

        <section className="topic-grid" aria-label="Shreyas Raj YouTube topics">
          <article>
            <small>01 / VOICE AI</small>
            <h2>AI voice agents and Vapi alternatives</h2>
            <p>
              End-to-end voice builds covering telephony, latency, multilingual
              calls, agent memory, inbound and outbound workflows, and the
              tradeoffs behind replacing hosted platforms.
            </p>
            <a href="https://rapidxai.com/voice-agents/">
              RAPIDXAI VOICE AGENTS ↗
            </a>
          </article>
          <article>
            <small>02 / CONVERSATIONAL COMMERCE</small>
            <h2>WhatsApp agents and retail automation</h2>
            <p>
              Chat-based selling, lead qualification, product discovery, booking,
              CRM capture and human handoff, including Shopify and ecommerce use
              cases when the video supports them.
            </p>
            <a href="https://rapidxai.com/locations/pune/whatsapp-automation/">
              WHATSAPP AUTOMATION ↗
            </a>
          </article>
          <article>
            <small>03 / APPLIED BUILDS</small>
            <h2>Workflow automation, software and AI websites</h2>
            <p>
              Practical builds with n8n, Claude Code, AI design tools and
              production web stacks, with the visible interface connected to the
              work it needs to complete.
            </p>
            <a href="https://rapidxai.com/ai-agency-pune/">
              AI AGENCY IN PUNE ↗
            </a>
          </article>
        </section>

        <section className="video-library" aria-labelledby="selected-videos">
          <div className="section-heading">
            <span className="kicker">SELECTED PUBLIC BUILDS</span>
            <h2 id="selected-videos">Start with the full build.</h2>
            <p>
              Every card opens the original upload on the official Shreyas Raj
              YouTube channel.
            </p>
          </div>
          <div className="video-grid">
            {selectedUploads.map((video) => (
              <a
                key={video.id}
                className="video-card"
                href={`https://www.youtube.com/watch?v=${video.id}`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.alt}
                  width={480}
                  height={360}
                  loading={video.eager ? "eager" : "lazy"}
                />
                <small>{video.kicker}</small>
                <h3>{video.title}</h3>
                <p>{video.copy}</p>
              </a>
            ))}
          </div>
        </section>

        <section
          className="video-library"
          id="all-videos"
          aria-labelledby="all-videos-title"
        >
          <div className="section-heading">
            <span className="kicker">BY TOPIC</span>
            <h2 id="all-videos-title">Find the video you need.</h2>
            <p>
              22 videos from my channel, grouped by subject. The rest are on{" "}
              <a href="https://www.youtube.com/@AIwithShreyasRaj/videos">
                YouTube
              </a>
              .
            </p>
          </div>
          <h3>AI voice agents</h3>
          <ul>
            <li>
              <a href="https://www.youtube.com/watch?v=pucxyDS2lG4">
                Build &amp; Sell AI Voice Agents From Scratch (Free 4 Hour
                Course)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=SzZGtDZ3qLA">
                How I Deploy AI Voice Agents to Replace Vapi (10 Min)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=ti731tVT3u0">
                The 3 Levels of AI Voice Agents (Are You Stuck at Level 1?)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=cf_2bYmx8GA">
                I Replaced Vapi With 1¢ AI Voice Agent
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=P9A8a9-fZ48">
                Vapi Made Me Broke. This Made It Free.
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=XIL_XqQAu0s">
                I Built an AI Voice Agent for ₹2/Min (No Vapi Needed)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=w8kkTvdxRu8">
                I Reverse-Engineered Vapi (And It&apos;s x10 Cheaper)
              </a>
            </li>
          </ul>
          <h3>AI automation and agents</h3>
          <ul>
            <li>
              <a href="https://www.youtube.com/watch?v=iuZeXR6bgGc">
                Build &amp; Sell Your Own AI OS With Claude Code (Free Full
                Build)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=D4wJsCBJ9Vk">
                I Built an AI That Watches Every Desk in Your Office
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=0IkVAYgSf_M">
                I Built an Vision System AI Theft that Catches Thieves (Under 10
                Minutes)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=-Nu3ZB-33JA">
                AI Recruiter for Staffing Agencies: Pre-Screen Every Candidate
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=66AOlrySxJA">
                I Created a WhatsApp Chatbot That Sells Itself
              </a>
            </li>
          </ul>
          <h3>AI websites and builds</h3>
          <ul>
            <li>
              <a href="https://www.youtube.com/watch?v=cggHbOPovJw">
                1,000 Hours of Studying the Best Converting Website in 28 Minutes
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=l3R6l3FAgAE">
                I Cloned an Award-Winning 3D Website in One Prompt (0 Coding)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=25H_tTDSygw">
                I Built an Award-Winning Portfolio with ONE Prompt
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=WD1ldbZkGHM">
                I Cloned This Award-Winning Website Using AI in 15 Minutes
                (Step-by-Step Tutorial)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=krBzfkpFPP8">
                I Built an Animated Product Website in 10 Minutes using AI
                (Google Anti-Gravity)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=SVIqQDZwres">
                Build Ecommerce Sites That SELL in 15 Min (Google Antigravity +
                Shopify)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=sOoei30-6cY">
                How To Hand Off A Website To Clients (3 Models)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=y6AIzw_l448">
                I Rebuilt This Toy Empire With AI (Here&apos;s What Changed)
              </a>
            </li>
          </ul>
          <h3>Running an AI agency</h3>
          <ul>
            <li>
              <a href="https://www.youtube.com/watch?v=8fUDWg84c_c">
                ALL Laws and Rules in 37 Minutes (AI Agency)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=k8F-jAggcBA">
                I Copied Top AI Gurus&apos; Personal Brand Playbook
              </a>
            </li>
          </ul>
        </section>

        <section className="about-creator">
          <img
            src={`${ASSET_PREFIX}/raj-builder.png`}
            alt="Shreyas Raj, founder of RapidXAI and AI YouTuber in Pune"
            width={420}
            height={620}
            loading="lazy"
          />
          <div>
            <span className="kicker">ABOUT THE CREATOR</span>
            <h2>Shreyas Raj builds the systems he teaches.</h2>
            <p>
              Shreyas Raj is a Pune-based AI YouTuber and the founder of
              RapidXAI. His public work covers AI voice agents, WhatsApp
              automation, custom software, AI websites and the commercial
              lessons behind deploying those systems for businesses.
            </p>
            <p>
              The personal site documents the founder and the public learning
              library. RapidXAI owns the service pages, customer proof and
              direct business enquiries.
            </p>
            <div className="hero-actions">
              <a
                className="primary-action"
                href="https://rapidxai.com/blog/best-ai-voice-agency-pune/"
              >
                SEE RAPIDXAI CLIENT PROOF ↗
              </a>
              <Link href="/os/">OPEN THE PORTFOLIO ↗</Link>
            </div>
          </div>
        </section>

        <section className="cta">
          <h2>Watch the build. Then scope yours.</h2>
          <p>
            Use the videos to inspect the approach. If the workflow fits a real
            business problem, book directly with the RapidXAI founder.
          </p>
          <a href="https://www.youtube.com/@AIwithShreyasRaj/videos">
            WATCH ALL VIDEOS
          </a>
          <a href="https://calendly.com/shreyasrajsony11/30min">
            BOOK 30 MINUTES
          </a>
        </section>
      </main>
      <footer>
        © 2026 Shreyas Raj · AI YouTuber and RapidXAI founder · Pune, India ·{" "}
        <a href="https://shreyasraj.com/about/">About</a> ·{" "}
        <a href="https://shreyasraj.com/services/ai-voice-agents/">
          AI voice agents
        </a>{" "}
        ·{" "}
        <a href="https://shreyasraj.com/services/ai-automation/">
          AI automation
        </a>{" "}
        · <a href="https://shreyasraj.com/services/aeo/">AEO</a> ·{" "}
        <a href="https://shreyasraj.com/contact/">Contact</a>
      </footer>
    </div>
  );
}
