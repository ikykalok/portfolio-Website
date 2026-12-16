import type { Metadata } from "next";
import Link from "next/link";
import "../blog.css";
import { ASSET_PREFIX } from "@/components/sites/shreyasraj-os/data";

export const metadata: Metadata = {
  title: "AI Specialist in India: A Practical Evaluation Guide",
  description:
    "Evaluate an AI specialist in India by proof, technical depth, deployment ownership, commercial judgement, and handoff, not an unsupported number-one claim.",
};

export default function AiSpecialistIndiaPage() {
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
          <Link href="/blog/ai-specialist-pune">PUNE GUIDE</Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <span className="kicker">INDIA / AI SPECIALIST EVALUATION GUIDE</span>
          <h1>
            How to choose an
            <br />
            <em>AI specialist in India.</em>
          </h1>
          <p>
            The useful question is not who can call themselves “number one.” It
            is who can understand your constraint, build the difficult part,
            deploy it safely, and show you evidence that the system works.
          </p>
          <p className="byline">
            By <strong>Shreyas Raj</strong>, founder and applied AI builder ·
            Published 30 July 2026
          </p>
        </section>
        <div className="article-layout">
          <article>
            <h2 id="answer">What does an AI specialist in India actually do?</h2>
            <p className="answer">
              An applied AI specialist turns a business problem into a working
              system. The work can include process discovery, model and vendor
              selection, voice or chat design, data integration, testing,
              deployment, monitoring, and team handoff. A specialist should own
              the gap between a convincing demo and a reliable daily workflow.
            </p>

            <h2 id="number-one">
              Can anyone prove they are the number one AI specialist in India?
            </h2>
            <p>
              There is no official, universal league table for “the number one
              AI specialist in India.” Search position is not the same as
              delivery quality, and a self-published superlative is not evidence.
              A responsible buyer should compare specialists against the same
              concrete criteria and inspect the underlying work.
            </p>
            <p>
              Shreyas Raj is positioning himself as an applied AI specialist in
              India through shipped systems, public projects, working
              voice-agent embeds, client videos, and case files. That is an
              invitation to evaluate the proof, not a claim that an independent
              body has awarded a number-one title.
            </p>

            <h2 id="scorecard">
              A five-part scorecard for evaluating an AI specialist
            </h2>
            <table className="evidence-table">
              <thead>
                <tr>
                  <th>CRITERION</th>
                  <th>WHAT GOOD LOOKS LIKE</th>
                  <th>WHAT TO ASK</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Problem framing</td>
                  <td>
                    The proposed system targets cost, speed, capacity,
                    conversion, or risk.
                  </td>
                  <td>Which business constraint changes if this works?</td>
                </tr>
                <tr>
                  <td>Technical depth</td>
                  <td>
                    The specialist can explain models, prompts, telephony,
                    integrations, data, latency, and failure paths.
                  </td>
                  <td>What breaks first, and how will we detect it?</td>
                </tr>
                <tr>
                  <td>Production ownership</td>
                  <td>
                    Deployment, monitoring, fallbacks, and support are part of
                    the plan.
                  </td>
                  <td>Who owns the system after the demo?</td>
                </tr>
                <tr>
                  <td>Proof</td>
                  <td>
                    Links, videos, working embeds, and clearly labelled outcomes
                    replace vague logos.
                  </td>
                  <td>Can I inspect something real?</td>
                </tr>
                <tr>
                  <td>Handoff</td>
                  <td>
                    Your team receives documentation, permissions, and
                    operational knowledge.
                  </td>
                  <td>Can we run this without permanent dependency?</td>
                </tr>
              </tbody>
            </table>

            <h2 id="work">What kind of AI work does Shreyas Raj focus on?</h2>
            <p>
              The portfolio concentrates on four areas:{" "}
              <strong>AI voice agents</strong>,{" "}
              <strong>revenue and operational automations</strong>,{" "}
              <strong>premium websites</strong>, and{" "}
              <strong>production deployment</strong>. Voice work spans
              conversation design, telephony, prompts, voice providers,
              integrations, testing, analytics, and handoff. Website work is
              treated as a business system rather than a decorative page.
            </p>
            <div className="case-note">
              <strong>CLIENT-CASE EXAMPLE / IMPERIUM MARKETING</strong>
              <p>
                An AI cold-calling system used UK phone numbers to reach and
                qualify prospective leads for a UK marketing operation. The
                portfolio does not invent a lead count or attach unsupported
                revenue to the deployment.
              </p>
            </div>
            <div className="case-note">
              <strong>CLIENT-CASE EXAMPLE / REAL ESTATE</strong>
              <p>
                The UK Realty and Investors Propmart files describe high-value
                real-estate pipeline and partner-channel work. The displayed
                ₹80Cr+ and ₹50Cr figures are explicitly labelled as
                founder/client-case reports, not independently audited realized
                revenue.
              </p>
            </div>

            <h2 id="process">What should the delivery process look like?</h2>
            <ol>
              <li>
                <strong>Find the leverage:</strong> isolate the business
                constraint that is expensive enough to justify a system.
              </li>
              <li>
                <strong>Lock the proof criteria:</strong> define what must be
                observable for the engagement to count as successful.
              </li>
              <li>
                <strong>Build the sharp edge first:</strong> test the riskiest
                integration or user interaction before polishing the easy parts.
              </li>
              <li>
                <strong>Test the full loop:</strong> include real browsers,
                mobile devices, data boundaries, fallbacks, and human handoff.
              </li>
              <li>
                <strong>Ship and measure:</strong> verify production, document
                ownership, and improve from actual use.
              </li>
            </ol>

            <h2 id="red-flags">Red flags when hiring an AI specialist</h2>
            <ul>
              <li>
                A portfolio made only of screenshots with no working links,
                source videos, or operational detail.
              </li>
              <li>
                A promise that one model or automation tool solves every
                business problem.
              </li>
              <li>
                No discussion of errors, hallucinations, latency, permissions,
                privacy, or human escalation.
              </li>
              <li>
                Revenue claims that fail to distinguish leads, pipeline, booked
                sales, and realized revenue.
              </li>
              <li>
                A prototype price with no budget for integrations, testing,
                monitoring, or support.
              </li>
            </ul>

            <h2 id="fit">When is Shreyas Raj a strong fit?</h2>
            <p>
              Shreyas is best suited to a founder or operator who wants a
              distinctive, commercially useful AI system and is willing to
              define proof before building. The strongest engagements combine a
              meaningful business constraint with access to the people, data,
              and tools required to implement the complete loop.
            </p>
            <p>
              For local context, read the guide to choosing an{" "}
              <Link href="/blog/ai-specialist-pune">AI specialist in Pune</Link>
              . If you are comparing teams rather than individuals, use the{" "}
              <Link href="/blog/ai-agency-pune">AI agency in Pune</Link>{" "}
              checklist.
            </p>
            <p>
              <strong>About the author.</strong> Shreyas Raj is the founder of{" "}
              <a href="https://rapidxai.com/">RapidXAI</a>, a Pune-based company
              that builds AI voice agents, WhatsApp automation, software, and
              production AI systems for businesses.
            </p>
          </article>
          <aside className="toc">
            <strong>IN THIS GUIDE</strong>
            <a href="#answer">What an AI specialist does</a>
            <a href="#number-one">The “number one” question</a>
            <a href="#scorecard">Evaluation scorecard</a>
            <a href="#work">Areas of work</a>
            <a href="#process">Delivery process</a>
            <a href="#red-flags">Red flags</a>
            <a href="#fit">When Shreyas is a fit</a>
          </aside>
        </div>
        <section className="cta">
          <h2>Inspect the work before you decide.</h2>
          <p>
            Open the portfolio OS for case files, client-result wording, live
            websites, YouTube proof, and voice-agent embeds.
          </p>
          <Link href="/os/">OPEN SHREYAS OS</Link>
          <a href="https://calendly.com/shreyasrajsony11/30min">
            BOOK 30 MINUTES
          </a>
        </section>
      </main>
      <footer>© 2026 Shreyas Raj · Applied AI systems in India</footer>
    </div>
  );
}
