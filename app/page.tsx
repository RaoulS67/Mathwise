import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PathDraw } from "@/components/path-draw";
import { HERO_IMAGE, tutorPhoto } from "@/lib/images";
import { businessJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "MathWise – Maths tutoring on Sydney’s North Shore",
  description:
    "One-to-one maths tutoring for Years 3–12 on Sydney’s North Shore. Recent HSC tutors, online or in person, with a free diagnostic trial.",
  openGraph: {
    title: "MathWise – Maths tutoring on Sydney’s North Shore",
    description:
      "One-to-one maths tutoring for Years 3–12. Recent HSC tutors, online or in person, with a free diagnostic trial.",
    url: "/",
  },
};

const TUTORS = [
  {
    name: "Alex Chan",
    image: tutorPhoto("alex.jpeg"),
    years: "Year 7-12",
    bio: "UNSW | B. Engineering (Electrical) | ATAR 99.25",
  },
  {
    name: "Raoul Sohal",
    image: tutorPhoto("raoul.jpeg"),
    years: "Year 7-12",
    bio: "UNSW | B. Engineering (Chemical) | ATAR 96.50",
  },
  {
    name: "Jack Moon",
    image: tutorPhoto("jack.jpeg"),
    years: "Year 10-12",
    bio: "UNSW | B. Engineering (Electrical) | ATAR 99.25",
  },
  {
    name: "Eyal Tsafnat",
    image: tutorPhoto("eyal.jpeg"),
    years: "Year 7-11",
    bio: "USYD | B. Science | ATAR 94.45",
  },
  {
    name: "Siyuan Qiu",
    image: tutorPhoto("siyuan.jpeg"),
    years: "Year 7-12",
    bio: "UNSW | B. Engineering (Civil) / B. Commerce | ATAR 97.80",
  },
] as const;

function TutorCard({
  tutor,
  clone = false,
}: {
  tutor: (typeof TUTORS)[number];
  clone?: boolean;
}) {
  return (
    <div className="tutor-card" aria-hidden={clone ? true : undefined}>
      <div className="tutor-image">
        <Image
          src={tutor.image}
          alt={clone ? "" : tutor.name}
          width={520}
          height={693}
        />
      </div>
      <div className="tutor-info">
        <p className="tutor-name">{tutor.name}</p>
        <div className="tutor-year">
          <span className="mw-icon mw-icon--calendar" aria-hidden="true"></span>{" "}
          {tutor.years}
        </div>
        <p className="tutor-bio">{tutor.bio}</p>
      </div>
    </div>
  );
}

function Stars() {
  return (
    <div className="mw-review-stars" aria-label="5 out of 5 stars">
      <span className="mw-icon mw-icon--star" aria-hidden="true"></span>
      <span className="mw-icon mw-icon--star" aria-hidden="true"></span>
      <span className="mw-icon mw-icon--star" aria-hidden="true"></span>
      <span className="mw-icon mw-icon--star" aria-hidden="true"></span>
      <span className="mw-icon mw-icon--star" aria-hidden="true"></span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="page-home">
      <JsonLd data={businessJsonLd} />
      <div className="mw-deco-wrap">
        <section className="mw-hero mw-flow-block mw-flow-block--full">
          <div className="mw-hero-shell">
            <span className="mw-path-origin" aria-hidden="true"></span>
            <div className="mw-hero-inner">
              <div className="mw-hero-content">
                <h1 className="mw-hero-title">
                  One-to-one maths, with a tutor who just sat the HSC.
                </h1>
                <p className="mw-hero-sub">
                  Years 3 to 12, at home or online, from Chatswood to Hornsby.
                  The first hour is a free diagnostic.
                </p>
                <Link href="/enrol" className="mw-hero-cta">
                  Book a free trial{" "}
                  <span
                    className="mw-icon mw-icon--arrow-right"
                    aria-hidden="true"
                  ></span>
                </Link>
              </div>
              <div className="mw-hero-media">
                <Image
                  className="mw-hero-img"
                  src={HERO_IMAGE}
                  width={1200}
                  height={800}
                  preload
                  fetchPriority="high"
                  alt="MathWise tutoring session"
                />
              </div>
            </div>
          </div>
        </section>

        <svg
          className="mw-deco-path"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="mwDecoStroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(47,127,196,0.85)" />
              <stop offset="100%" stopColor="rgba(47,127,196,0.85)" />
            </linearGradient>
          </defs>
          <path
            className="mw-deco-line mw-deco-line-desktop"
            stroke="url(#mwDecoStroke)"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="mw-deco-line mw-deco-line-mobile"
            stroke="url(#mwDecoStroke)"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="mw-deco-segment-glow mw-deco-segment-glow-desktop"
            stroke="rgba(47,127,196,0.95)"
            vectorEffect="non-scaling-stroke"
            d=""
          />
          <path
            className="mw-deco-segment-glow mw-deco-segment-glow-mobile"
            stroke="rgba(47,127,196,0.95)"
            vectorEffect="non-scaling-stroke"
            d=""
          />
        </svg>

        <div className="mw-flow">
          <div className="mw-flow-block mw-flow-block--full mw-team-preview">
            <div className="mw-team-shell">
              <h2 className="mw-team-title">Meet the team behind MathWise</h2>
              <div className="gallery-container">
                <div className="gallery">
                  {TUTORS.map((tutor) => (
                    <TutorCard key={tutor.name} tutor={tutor} />
                  ))}
                  {TUTORS.map((tutor) => (
                    <TutorCard key={`${tutor.name}-clone`} tutor={tutor} clone />
                  ))}
                </div>
              </div>
              <p className="mw-team-tagline">
                Meet our high-achieving tutors who have recently completed the
                HSC and understand what students are going through right now.
              </p>
              <span
                className="mw-path-anchor mw-path-anchor--team-bottom"
                aria-hidden="true"
              ></span>
            </div>
          </div>

          <div className="mw-flow-block mw-review-row mw-review-row--about">
            <article className="mw-about-card">
              <span
                className="mw-path-anchor mw-path-anchor--top"
                aria-hidden="true"
              ></span>
              <h3 className="mw-about-card-title">About MathWise</h3>
              <p className="mw-about-lead">
                MathWise is a small, specialised tutoring team dedicated to
                helping students move from{" "}
                <span className="mw-em">“I kind of get it”</span> to{" "}
                <span className="mw-em">“I can do this on my own.”</span>
              </p>
              <p className="mw-about-card-body">
                We focus on mathematics from primary foundations through to
                senior courses, with targeted support for class work, exam
                technique and long-term confidence. Sessions are practical,
                conversational and tailored to the student in front of us.{" "}
                <strong>
                  We’re based on Sydney’s North Shore, with in‑person sessions
                  available across the region.
                </strong>
              </p>
              <span
                className="mw-path-anchor mw-path-anchor--bottom"
                aria-hidden="true"
              ></span>
            </article>
            <aside className="mw-review-card">
              <span
                className="mw-icon mw-icon--quote mw-review-quote-icon"
                aria-hidden="true"
              ></span>
              <blockquote className="mw-review-text">
                The tutor has been fantastic for my daughter’s maths learning.
                Her confidence and understanding has improved significantly, and
                the tutoring has been both professional and effective.
              </blockquote>
              <Stars />
              <footer className="mw-review-by">Parent of Year 9 student</footer>
            </aside>
          </div>

          <div className="mw-flow-block mw-flow-block--center">
            <article className="mw-about-card">
              <span
                className="mw-path-anchor mw-path-anchor--top"
                aria-hidden="true"
              ></span>
              <h3 className="mw-about-card-title">How a lesson works</h3>
              <ol className="mw-step-list">
                <li className="mw-step">
                  <span className="mw-step-num" aria-hidden="true">
                    1
                  </span>
                  <div>
                    <span className="mw-step-label">Understand</span>
                    <p className="mw-step-text">
                      The concept is taught until the logic feels natural, rather
                      than memorised.
                    </p>
                  </div>
                </li>
                <li className="mw-step">
                  <span className="mw-step-num" aria-hidden="true">
                    2
                  </span>
                  <div>
                    <span className="mw-step-label">Practise</span>
                    <p className="mw-step-text">
                      The student works questions with the tutor there, so
                      mistakes get caught immediately.
                    </p>
                  </div>
                </li>
                <li className="mw-step">
                  <span className="mw-step-num" aria-hidden="true">
                    3
                  </span>
                  <div>
                    <span className="mw-step-label">Reinforce</span>
                    <p className="mw-step-text">
                      Homework is marked with notes on exactly what to change.
                    </p>
                  </div>
                </li>
                <li className="mw-step">
                  <span className="mw-step-num" aria-hidden="true">
                    4
                  </span>
                  <div>
                    <span className="mw-step-label">Check</span>
                    <p className="mw-step-text">
                      The next session starts with a short quiz, to find what
                      didn’t stick.
                    </p>
                  </div>
                </li>
              </ol>
              <span
                className="mw-path-anchor mw-path-anchor--bottom"
                aria-hidden="true"
              ></span>
            </article>
          </div>

          <div className="mw-flow-block mw-review-row mw-review-row--why">
            <article className="mw-about-card">
              <span
                className="mw-path-anchor mw-path-anchor--top"
                aria-hidden="true"
              ></span>
              <h3 className="mw-about-card-title">What Makes Us Different</h3>
              <ul className="mw-reason-list">
                <li className="mw-reason">
                  <span className="mw-reason-label">Recent experience</span>
                  <p className="mw-reason-text">
                    Tutors who have very recently completed the HSC and
                    understand current exam trends.
                  </p>
                </li>
                <li className="mw-reason">
                  <span className="mw-reason-label">Curriculum-aligned</span>
                  <p className="mw-reason-text">
                    Content tuned to NESA outcomes, school pacing and internal
                    assessment styles.
                  </p>
                </li>
                <li className="mw-reason">
                  <span className="mw-reason-label">Clarity first</span>
                  <p className="mw-reason-text">
                    We avoid random tricks and focus on patterns, structure and
                    reasoning, so students can adapt to unfamiliar questions.
                  </p>
                </li>
                <li className="mw-reason">
                  <span className="mw-reason-label">Always available</span>
                  <p className="mw-reason-text">
                    Our tutors go the extra mile to help between sessions, so you
                    never get stuck alone.
                  </p>
                </li>
                <li className="mw-reason">
                  <span className="mw-reason-label">
                    <span
                      className="mw-icon mw-icon--location"
                      aria-hidden="true"
                    ></span>{" "}
                    Local presence
                  </span>
                  <p className="mw-reason-text">
                    We serve Chatswood, Roseville, Lindfield, Killara, Gordon,
                    Pymble, Turramurra, Warrawee, Wahroonga, Waitara, Hornsby,
                    Normanhurst, Thornleigh, St Ives.
                  </p>
                </li>
              </ul>
              <span
                className="mw-path-anchor mw-path-anchor--bottom"
                aria-hidden="true"
              ></span>
            </article>
            <aside className="mw-review-card">
              <span
                className="mw-icon mw-icon--quote mw-review-quote-icon"
                aria-hidden="true"
              ></span>
              <blockquote className="mw-review-text">
                Found a tutor who actually remembers what the HSC is like right
                now, not ten years ago. Made a real difference to my exam
                confidence in Year 12.
              </blockquote>
              <Stars />
              <footer className="mw-review-by">Year 12 student</footer>
            </aside>
          </div>

          <div className="mw-flow-block mw-flow-block--cta">
            <section className="mw-pricing-cta">
              <div className="mw-pricing-shell">
                <span className="mw-path-end" aria-hidden="true"></span>
                <div className="mw-pricing-inner">
                  <h2 className="mw-pricing-title">
                    See transparent pricing for Year&nbsp;3–12.
                  </h2>
                  <p className="mw-pricing-sub">
                    Compare options, choose the right level of support, and lock
                    in a free diagnostic trial before committing.
                  </p>
                  <p className="mw-pricing-sub mw-pricing-faq-link">
                    <Link href="/pricing#faq">
                      Questions about lessons, cancellations or payment? See our
                      FAQs.
                    </Link>
                  </p>
                  <Link href="/pricing" className="mw-pricing-btn" data-path-target>
                    VIEW PRICING &amp; BOOK A FREE TRIAL{" "}
                    <span
                      className="mw-icon mw-icon--arrow-right"
                      aria-hidden="true"
                    ></span>
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <PathDraw />
    </div>
  );
}
