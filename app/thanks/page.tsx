import type { Metadata } from "next";
import Link from "next/link";
import { ContactBoxes } from "@/components/contact-boxes";

export const metadata: Metadata = {
  title: "Trial request received – MathWise",
  description:
    "We’ve received your MathWise trial request and will be in touch shortly to match a tutor and book the free diagnostic lesson.",
  robots: { index: false },
  openGraph: {
    title: "Trial request received – MathWise",
    description:
      "We’ve received your trial request and will be in touch shortly.",
    url: "/thanks",
  },
};

export default function ThanksPage() {
  return (
    <div className="page-enrol">
      <div className="enrol-form-wrapper">
        <div className="thanks-card">
          <h1>We’ve got your trial request</h1>
          <p className="description">
            Thanks — we’ll be in touch to match a tutor and book the free
            diagnostic lesson.
          </p>
          <ol className="next-steps">
            <li>Check your inbox for a confirmation</li>
            <li>We’ll match a tutor to your child</li>
            <li>We’ll lock in the free diagnostic trial</li>
          </ol>
          <Link href="/" className="thanks-home">
            Back to home{" "}
            <span className="mw-icon mw-icon--arrow-right" aria-hidden="true"></span>
          </Link>
        </div>
      </div>
      <ContactBoxes />
    </div>
  );
}
