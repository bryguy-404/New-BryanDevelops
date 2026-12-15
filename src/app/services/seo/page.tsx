import type { Metadata } from "next";
import SeoPageContent, { seoFaqs } from "@/components/SeoPageContent";
import Navbar from "@/components/Navbar";

const title = "SEO Services in South Bend, IN | Bryan Develops";
const description =
  "Local SEO for small businesses in South Bend and Michiana. Get more website traffic and leads from Google, with plain-English monthly reports. No contracts.";
const url = "https://bryandevelops.com/services/seo";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: "SEO Services",
    serviceType: "Search engine optimization",
    description,
    url,
    provider: {
      "@type": "ProfessionalService",
      name: "Bryan Develops",
      url: "https://bryandevelops.com",
    },
    areaServed: [
      ...["South Bend", "Mishawaka", "Granger", "Elkhart"].map((name) => ({
        "@type": "City",
        name,
        containedInPlace: { "@type": "State", name: "Indiana" },
      })),
      { "@type": "Country", name: "United States" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: seoFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

export default function SeoPage() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans selection:bg-indigo-500/30 pt-28">
      {jsonLd.map((entry) => (
        <script
          key={entry["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}
      <Navbar variant="dark" />
      <SeoPageContent />
    </div>
  );
}
