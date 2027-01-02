import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactBoxes } from "@/components/contact-boxes";
import { SetupPaymentForm } from "@/components/setup-payment-form";

export const metadata: Metadata = {
  title: "Set up payment details – MathWise",
  description:
    "Save a card or bank account with MathWise. Stripe hosts the page, and the free trial is not charged.",
  robots: { index: false },
  openGraph: {
    title: "Set up payment details – MathWise",
    description: "Save a card or bank account for later lessons. Stripe hosts the page.",
    url: "/setup-payment",
  },
};

export default function SetupPaymentPage() {
  return (
    <div className="page-enrol">
      <div className="enrol-form-wrapper">
        <Suspense fallback={<p className="description">Loading payment form…</p>}>
          <SetupPaymentForm />
        </Suspense>
      </div>
      <ContactBoxes />
    </div>
  );
}
