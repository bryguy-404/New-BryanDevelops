import type { Metadata } from "next";
import AiAutomationPageContent, { aiFaqs } from "@/components/AiAutomationPageContent";
import Navbar from "@/components/Navbar";

const title = "AI Automation & Integration in South Bend | Bryan Develops";
const description =
  "AI chat assistants, form and document processing, and workflow automation built by Bryan Arambula in South Bend. See examples and plan a first AI project.";
const url = "https://bryandevelops.com/services/ai-automation";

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
    name: "AI Automation & Integration",
    serviceType: "AI automation and integration",
    description,
    url,
    provider: {
      "@type": "ProfessionalService",
      name: "Bryan Develops",
      url: "https://bryandevelops.com",
    },
    areaServed: [
      { "@type": "City", name: "South Bend", containedInPlace: { "@type": "State", name: "Indiana" } },
      { "@type": "Country", name: "United States" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: aiFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

export default function AiAutomationPage() {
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
      <AiAutomationPageContent />
    </div>
  );
}
