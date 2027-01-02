import type { Metadata } from "next";
import Link from "next/link";
import { ContactBoxes } from "@/components/contact-boxes";

export const metadata: Metadata = {
  title: "Payment details saved – MathWise",
  description:
    "Your MathWise payment details are saved with Stripe. The free trial is not charged.",
  robots: { index: false },
  openGraph: {
    title: "Payment details saved – MathWise",
    description: "Your payment details are saved. The free trial is not charged.",
    url: "/payment-saved",
  },
};

export default function PaymentSavedPage() {
  return (
    <div className="page-enrol">
      <div className="enrol-form-wrapper">
        <div className="thanks-card">
          <h1>Payment details saved</h1>
          <p className="description">
            Thanks. Stripe has your card or bank account, and the free trial is
            not charged.
          </p>
          <ol className="next-steps">
            <li>We’ll charge after each later lesson</li>
            <li>You’ll get a receipt for each payment</li>
            <li>Email us if you want to change or cancel</li>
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
