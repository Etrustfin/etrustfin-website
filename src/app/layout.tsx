import type { Metadata } from "next";
import { Marcellus, Mulish } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import NewsletterPopup from "@/components/NewsletterPopup";
import SiteChrome from "@/components/SiteChrome";
import MetaPixel from "@/components/MetaPixel";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: "400",
  subsets: ["latin"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Wealth Planning and Tax Planning in Newport Beach, CA | Essential Trust Financial",
    template: "%s | Essential Trust Financial",
  },
  description:
    "Wealth planning in Newport Beach, CA with tax planning strategies and tax mitigation built in, plus estate planning support for high earners and families.",
  icons: {
    icon: "/assets/logo.png",
  },
};

// Tells search engines who the firm is, where it is and what it focuses on.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Essential Trust Financial",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.png`,
  image: `${SITE_URL}/assets/newport.jpg`,
  telephone: "+1-949-502-0898",
  email: "Info@etrustfin.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "895 Dove St, 3rd Floor",
    addressLocality: "Newport Beach",
    addressRegion: "CA",
    postalCode: "92660",
    addressCountry: "US",
  },
  areaServed: ["Newport Beach, CA", "Orange County, CA"],
  knowsAbout: [
    "Wealth planning",
    "Holistic wealth planning",
    "Tax planning",
    "Tax mitigation strategies",
    "Estate planning",
    "Legacy planning",
    "Life insurance strategies",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${mulish.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <SiteChrome>
          <Nav />
        </SiteChrome>
        {children}
        <SiteChrome>
          <Footer />
          <NewsletterPopup />
        </SiteChrome>
        <MetaPixel />
      </body>
    </html>
  );
}
