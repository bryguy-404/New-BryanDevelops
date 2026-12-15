import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import WebsiteAnalytics from "@/components/WebsiteAnalytics";
import { MEASUREMENT_ID } from "@/lib/analytics/website";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bryan Develops | Websites & Custom Software — South Bend, IN",
  description:
    "Custom websites and software by Bryan Arambula in South Bend, Indiana. Website design, web applications, integrations, and ongoing support for businesses nationwide.",
  keywords: [
    "web design south bend",
    "custom software development",
    "web developer indiana",
    "small business website",
    "custom web apps",
    "Bryan Develops",
  ],
  openGraph: {
    title: "Bryan Develops | Websites & Custom Software",
    description:
      "Websites, business applications, and integrations built by Bryan Arambula. Based in South Bend, Indiana, working with businesses nationwide.",
    type: "website",
    locale: "en_US",
    siteName: "Bryan Develops",
  },
  // Bing Webmaster Tools ownership check. Removing this un-verifies the site.
  verification: {
    other: { "msvalidate.01": "A7738DCC44525FED9A7DFEE7E1AA38A9" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Bryan Develops",
  url: "https://bryandevelops.com",
  description:
    "Website design, custom software development, and AI automation for businesses in South Bend and nationwide.",
  telephone: "+1-574-323-6945",
  // Towns match the service area on the Google Business Profile.
  areaServed: [
    ...["South Bend", "Mishawaka", "Granger", "Elkhart", "Goshen"].map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Indiana" },
    })),
    { "@type": "Country", name: "United States" },
  ],
  serviceType: [
    "Web Design",
    "Custom Software Development",
    "Web Development",
    "AI Automation",
    "Search Engine Optimization",
    "Branding",
  ],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "South Bend",
    addressRegion: "IN",
    addressCountry: "US",
  },
  // The business's own profiles elsewhere: Google listing, Clutch, LinkedIn, Facebook, Instagram.
  sameAs: [
    "https://www.google.com/maps?cid=6601475118070880466",
    "https://clutch.co/profile/bryan-develops",
    "https://www.linkedin.com/company/bryandevelops/",
    "https://www.facebook.com/BryanDevelops/",
    "https://www.instagram.com/vinda_lavida/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
        <WebsiteAnalytics measurementId={MEASUREMENT_ID} />
        <Script
          src="https://simplassist.com/widget/embed.js"
          data-business-id="0e2bf188-ab53-4d3b-8e1a-7aac49125811"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
