import type { Metadata } from "next";
import Link from "next/link";
import "./blog.css";
import { ASSET_PREFIX } from "@/components/sites/shreyasraj-os/data";

export const metadata: Metadata = {
  title: "AI Field Notes | Shreyas Raj",
  description:
    "Practical field notes from Shreyas Raj on selecting and deploying AI specialists, AI agencies, voice agents, automation, and websites in Pune and India.",
};

export default function BlogIndexPage() {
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
          <Link href="/blog/">FIELD NOTES</Link>
          <Link href="/os/">CONTACT</Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <span className="kicker">SHREYASRAJ.COM / AI FIELD NOTES</span>
          <h1>
            Applied AI,
            <br />
            <em>without theatre.</em>
          </h1>
          <p>
            Clear buyer guides and field notes about AI voice agents,
            automation, premium websites, and production deployment, written
            from the work rather than copied from a keyword list.
          </p>
          <p className="byline">
            Written and reviewed by <strong>Shreyas Raj</strong> · Pune, India ·
            Updated 30 July 2026
          </p>
        </section>
        <section className="index-grid" aria-label="AI field notes">
          <article className="index-card">
            <small>INDIA / EVALUATION GUIDE</small>
            <h2>AI Specialist in India</h2>
            <p>
              How to evaluate technical depth, proof, commercial judgement,
              deployment ownership, and handoff before hiring an AI specialist.
            </p>
            <Link href="/blog/ai-specialist-india">READ THE GUIDE ↗</Link>
          </article>
          <article className="index-card">
            <small>PUNE / LOCAL BUYER GUIDE</small>
            <h2>AI Specialist in Pune</h2>
            <p>
              What a Pune business should expect from an applied AI partner,
              from discovery and prototype through integration and support.
            </p>
            <Link href="/blog/ai-specialist-pune">READ THE GUIDE ↗</Link>
          </article>
          <article className="index-card">
            <small>PUNE / AGENCY SELECTION</small>
            <h2>AI Agency in Pune</h2>
            <p>
              A practical way to separate a production AI agency from a demo
              shop, with questions, red flags, and a deliverable checklist.
            </p>
            <Link href="/blog/ai-agency-pune">READ THE GUIDE ↗</Link>
          </article>
        </section>
        <section className="cta">
          <h2>Want to see the receipts?</h2>
          <p>
            Open Shreyas OS for client case files, public projects, video
            testimonials, and working voice-agent embeds.
          </p>
          <Link href="/os/">OPEN SHREYAS OS</Link>
          <a href="https://calendly.com/shreyasrajsony11/30min">
            BOOK 30 MINUTES
          </a>
        </section>
      </main>
      <footer>
        © 2026 Shreyas Raj · AI systems, voice agents, websites, and deployment
        · Pune, India
      </footer>
    </div>
  );
}
