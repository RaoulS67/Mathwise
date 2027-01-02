import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { CONSTELLATION_IMAGE, SITE_FAVICON, SITE_LOGO } from "@/lib/images";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MathWise – Maths tutoring on Sydney’s North Shore",
  description:
    "One-to-one maths tutoring for Years 3–12 on Sydney’s North Shore. Recent HSC tutors, online or in person, with a free diagnostic trial.",
  icons: {
    icon: SITE_FAVICON,
  },
  openGraph: {
    type: "website",
    siteName: "MathWise",
    images: [{ url: SITE_LOGO, alt: "MathWise logo" }],
  },
  twitter: {
    card: "summary",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#121820" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${ibmPlexSans.variable}`}
      style={{
        ["--mw-constellation-image" as string]: `url("${CONSTELLATION_IMAGE}")`,
      }}
    >
      <body>
        <div className="container">
          <Suspense fallback={<nav className="navbar" aria-hidden="true" />}>
            <Navbar />
          </Suspense>
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
