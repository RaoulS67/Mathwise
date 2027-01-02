import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { businessJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy – MathWise",
  description:
    "How MathWise collects and uses your information when you enquire about maths tutoring on Sydney’s North Shore.",
  openGraph: {
    title: "Privacy Policy – MathWise",
    description:
      "How MathWise collects and uses your information when you enquire about maths tutoring.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="page-privacy">
      <JsonLd data={businessJsonLd} />
      <div className="privacy-content">
        <h1>Privacy Policy</h1>
        <p>
          <strong>Effective date:</strong> October 2026
        </p>

        <h2>1. Who we are</h2>
        <p>
          MathWise (ABN 29 697 768 294) (we, us or our) is a maths tutoring
          service based in Sydney’s North Shore. We provide tutoring for Years
          3–12, online and in‑person.
        </p>

        <h2>2. What personal data we collect</h2>
        <p>When you use our “Enrol Now” form, we collect:</p>
        <ul>
          <li>Your name, email address, and phone number</li>
          <li>Your child’s first name and year level</li>
          <li>Session preference (online, in person, or either)</li>
          <li>Suburb or nearest station, if you provide it</li>
          <li>Preferred days or times</li>
          <li>
            Any extra notes you choose to include (for example topics,
            assessments, or Extension maths)
          </li>
          <li>
            The pricing plan you selected, if you arrived from the Pricing page
          </li>
        </ul>
        <p>
          If you choose to save payment details, you enter your card or bank
          account on a page hosted by Stripe. We do not see or store the full
          card or account number.
        </p>
        <p>
          After a lesson, the tutor may submit a confirmation that includes the
          student’s first name, year level, lesson date, whether the lesson
          happened, and any notes about the session.
        </p>

        <h2>3. How we collect your data</h2>
        <p>
          You provide this data directly by filling out the enrolment form. We
          also collect basic technical data (e.g., IP address, browser type) via
          our hosting provider for security and performance monitoring, but this
          is not used to identify you personally.
        </p>

        <h2>4. How we use your data</h2>
        <p>We use your information only to:</p>
        <ul>
          <li>Respond to your enquiry about tutoring</li>
          <li>Schedule a free diagnostic trial</li>
          <li>
            Send you follow‑up information about our services (with your consent)
          </li>
          <li>Charge a saved payment method for lessons after a free trial</li>
        </ul>
        <p>We will never sell or rent your personal data to third parties.</p>

        <h2>5. Where your data is stored</h2>
        <p>
          Your form submissions are processed by <strong>Formspree</strong>, a
          third‑party form processor. Formspree stores your data on secure
          servers in the United States. You can read Formspree’s privacy policy{" "}
          <a
            href="https://formspree.io/legal/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
        <p>
          Saved payment details are collected and stored by <strong>Stripe</strong>.
          Stripe keeps the card or bank account, and we keep your name, email,
          and a reference to that saved method so we can charge it after lessons.
          You can read Stripe’s privacy policy{" "}
          <a
            href="https://stripe.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
        <p>
          We also store your contact details locally (in our email inbox and/or
          customer management system) for the purpose of providing tutoring
          services. We keep this data for as long as we have an ongoing
          relationship with you, or as required by law.
        </p>
        <p>
          Lesson timetable records, tutor confirmations, and tutor login
          accounts are stored in Supabase, a hosted database used only by
          MathWise. Tutors can see the lessons assigned to them. These records
          are not sent through the enrolment form processor.
        </p>

        <h2>6. Your rights</h2>
        <p>Under the Australian Privacy Act 1988, you have the right to:</p>
        <ul>
          <li>Request access to the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data (subject to legal obligations)</li>
        </ul>
        <p>
          To exercise these rights, contact us at{" "}
          <a href="mailto:info@mathwise.com.au">info@mathwise.com.au</a>.
        </p>

        <h2>7. Cookies and analytics</h2>
        <p>
          Our website does not currently use tracking cookies or analytics
          scripts. Tutor login uses a necessary session cookie so a tutor can
          stay signed in while confirming lessons. If we add Google Analytics or
          similar in the future, this policy will be updated to reflect that.
        </p>

        <h2>8. Children’s privacy</h2>
        <p>
          Our services are directed toward parents and guardians of school‑aged
          children. We do not knowingly collect personal information directly
          from children. If you are a parent or guardian and believe your child
          has provided us with personal data, please contact us and we will
          delete it.
        </p>

        <h2>9. Changes to this policy</h2>
        <p>
          We may update this privacy policy from time to time. Any changes will
          be posted on this page, and the effective date will be updated.
        </p>

        <h2>10. Contact us</h2>
        <p>
          If you have any questions about this privacy policy or how we handle
          your data, please contact us:
        </p>
        <ul>
          <li>
            Email: <a href="mailto:info@mathwise.com.au">info@mathwise.com.au</a>
          </li>
          <li>
            Phone: <a href="tel:+61481414923">0481 414 923</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
