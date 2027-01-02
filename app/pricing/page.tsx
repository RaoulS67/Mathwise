import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { businessJsonLd, faqJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing – MathWise maths tutoring Years 3–12",
  description:
    "MathWise pricing: Primary $50, High School $60, HSC $70 per hour. Free diagnostic trial, no lock-in. Pay as you go or save with term upfront.",
  openGraph: {
    title: "Pricing – MathWise maths tutoring Years 3–12",
    description:
      "Primary $50, High School $60, HSC $70 per hour. Free diagnostic trial. Online or in person on Sydney’s North Shore.",
    url: "/pricing",
  },
};

const PLANS = [
  {
    name: "Primary School",
    price: "$50",
    href: "/enrol?plan=primary",
    featured: false,
    items: [
      "Years 3–6",
      "60‑minute lesson",
      "Personalised learning plan",
      "Homework & feedback",
      "Free diagnostic trial",
    ],
  },
  {
    name: "High School",
    price: "$60",
    href: "/enrol?plan=high-school",
    featured: true,
    items: [
      "Years 7–10",
      "60‑minute lesson",
      "Exam‑style practice",
      "Targeted feedback",
      "Free diagnostic trial",
    ],
  },
  {
    name: "HSC",
    price: "$70",
    href: "/enrol?plan=hsc",
    featured: false,
    items: [
      "Years 11–12 (incl. Extension)",
      "60‑minute lesson",
      "HSC past paper practice",
      "Exam strategy & marking",
      "Free diagnostic trial",
    ],
  },
] as const;

const FAQS = [
  {
    q: "What is the free diagnostic trial?",
    a: "The free diagnostic trial is a one-hour, one-to-one session. We assess your child’s current level and put together a plan for future lessons.",
  },
  {
    q: "What happens after I submit the form?",
    a: "A member of our team will be in touch shortly to confirm a few details and book a time with a matched tutor.",
  },
  {
    q: "Do you offer online and in-person lessons?",
    a: "Yes. In-person sessions can be at home or a library, depending on what suits you and the tutor. We travel to every suburb listed on this site. If you live outside that area, please ask — we’ll let you know whether we can help.",
  },
  {
    q: "How do you match a tutor?",
    a: "Tutors are matched by proximity and year-group expertise. If you have someone in mind from our team, we’ll consider the request where it’s a suitable fit.",
  },
  {
    q: "Are lessons one-to-one?",
    a: "Yes. All sessions are currently one-to-one.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancel with more than 24 hours’ notice and there is no charge. Makeup lessons are arranged subject to your tutor’s availability. Cancellations within 24 hours, without a valid reason, are charged at half the lesson price.",
  },
  {
    q: "Is homework set, and can students ask questions between lessons?",
    a: "Homework is set and marked to check understanding from the previous lesson. If it isn’t completed, we let the parent know. Tutors aim to reply to student questions within a day, and more quickly during exam periods.",
  },
  {
    q: "How do I pay?",
    a: "Pay as you go by card on file, or in cash immediately before or after an in-person lesson. Pay for the term upfront to receive one lesson free (pay for 9, receive 10). There are no lock-in contracts.",
  },
] as const;

export default function PricingPage() {
  return (
    <div className="page-pricing">
      <JsonLd data={businessJsonLd} />
      <JsonLd data={faqJsonLd} />

      <div className="pricing-header">
        <h1>Simple, transparent pricing</h1>
        <p>
          Choose the plan that fits your child’s year level. No lock‑in
          contracts, just great maths support.
        </p>
      </div>

      <div className="pricing-grid">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={
              plan.featured ? "pricing-card pricing-card--featured" : "pricing-card"
            }
          >
            <h2>{plan.name}</h2>
            <div className="price">
              {plan.price} <span>/ session</span>
            </div>
            <div className="offer-badge">
              <span className="mw-icon mw-icon--gift" aria-hidden="true"></span> 1
              lesson free when you pay upfront for the term
            </div>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>
                  <span className="mw-icon mw-icon--check" aria-hidden="true"></span>{" "}
                  {item}
                </li>
              ))}
            </ul>
            <Link href={plan.href} className="btn">
              Book a free trial{" "}
              <span
                className="mw-icon mw-icon--arrow-right"
                aria-hidden="true"
              ></span>
            </Link>
          </div>
        ))}
      </div>

      <div className="footnote">
        <span className="mw-icon mw-icon--star" aria-hidden="true"></span> All
        sessions are 1 hour, available online or in‑person across the North Shore
        (Chatswood to Hornsby, including St Ives).
        <br />
        The term upfront payment option saves you one full lesson (pay for 9
        lessons, receive 10).
        <br />
        No upfront term fees required – pay as you go is also available.
      </div>

      <section className="faq" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
