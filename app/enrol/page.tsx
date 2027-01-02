import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactBoxes } from "@/components/contact-boxes";
import { EnrolForm } from "@/components/enrol-form";
import { JsonLd } from "@/components/json-ld";
import { businessJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a free trial – MathWise",
  description:
    "Book a free one-hour diagnostic trial with MathWise. We’ll match a tutor and find a time — online or in person across Sydney’s North Shore.",
  openGraph: {
    title: "Book a free trial – MathWise",
    description:
      "Book a free one-hour diagnostic trial. We’ll match a tutor and find a time — online or in person on the North Shore.",
    url: "/enrol",
  },
};

export default function EnrolPage() {
  return (
    <div className="page-enrol">
      <JsonLd data={businessJsonLd} />
      <div className="enrol-form-wrapper">
        <Suspense fallback={<p className="description">Loading booking form…</p>}>
          <EnrolForm />
        </Suspense>
      </div>
      <ContactBoxes showTalkLine />
    </div>
  );
}
