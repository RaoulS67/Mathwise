import { SITE_LOGO } from "@/lib/images";

export const SITE_URL = "https://mathwise.com.au";

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EducationalOrganization"],
  name: "MathWise",
  url: `${SITE_URL}/`,
  logo: SITE_LOGO,
  image: SITE_LOGO,
  email: "info@mathwise.com.au",
  telephone: "+61481414923",
  taxID: "ABN 29 697 768 294",
  priceRange: "$50–$70",
  description:
    "One-to-one maths tutoring for Years 3–12 on Sydney’s North Shore, online or in person.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  areaServed: [
    "Chatswood",
    "Roseville",
    "Lindfield",
    "Killara",
    "Gordon",
    "Pymble",
    "Turramurra",
    "Warrawee",
    "Wahroonga",
    "Waitara",
    "Hornsby",
    "Normanhurst",
    "Thornleigh",
    "St Ives",
  ],
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the free diagnostic trial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The free diagnostic trial is a one-hour, one-to-one session. We assess your child’s current level and put together a plan for future lessons.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after I submit the form?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A member of our team will be in touch shortly to confirm a few details and book a time with a matched tutor.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer online and in-person lessons?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. In-person sessions can be at home or a library, depending on what suits you and the tutor. We travel to every suburb listed on this site. If you live outside that area, please ask and we will let you know whether we can help.",
      },
    },
    {
      "@type": "Question",
      name: "How do you match a tutor?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tutors are matched by proximity and year-group expertise. If you have someone in mind from our team, we will consider the request where it is a suitable fit.",
      },
    },
    {
      "@type": "Question",
      name: "Are lessons one-to-one?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. All sessions are currently one-to-one.",
      },
    },
    {
      "@type": "Question",
      name: "What is your cancellation policy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cancel with more than 24 hours’ notice and there is no charge. Makeup lessons are arranged subject to your tutor’s availability. Cancellations within 24 hours, without a valid reason, are charged at half the lesson price.",
      },
    },
    {
      "@type": "Question",
      name: "Is homework set, and can students ask questions between lessons?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Homework is set and marked to check understanding from the previous lesson. If it is not completed, we let the parent know. Tutors aim to reply to student questions within a day, and more quickly during exam periods.",
      },
    },
    {
      "@type": "Question",
      name: "How do I pay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pay as you go by card on file, or in cash immediately before or after an in-person lesson. Pay for the term upfront to receive one lesson free (pay for 9, receive 10). There are no lock-in contracts.",
      },
    },
  ],
};

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
