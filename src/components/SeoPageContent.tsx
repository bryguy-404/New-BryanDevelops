import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, BarChart3, FileText, Gauge, MapPin, PenLine, Search } from "lucide-react";
import OperatorDisclosure from "@/components/OperatorDisclosure";
import FloatingDots from "./CursorDots";
import FadeIn from "./FadeIn";

// Questions and answers are exported so the page's FAQ structured data
// always matches the text a visitor can read.
export const seoFaqs = [
  {
    question: "What does SEO stand for?",
    answer:
      "Search engine optimization. In plain English, it's the work of helping your website show up on Google when someone searches for what you sell, so more of the right people find you without you paying for each click.",
  },
  {
    question: "How long does SEO take to work?",
    answer:
      "Usually a few months, not a few days. Google needs time to notice changes and to trust a site. Small fixes can show up within weeks, while steady growth in traffic and leads builds over several months. Nobody can honestly promise you the number one spot by a certain date.",
  },
  {
    question: "How much does SEO cost?",
    answer:
      "It depends on how many pages you have, how much competition there is in your area, and how much new content you need. You get a quote after a free audit of your site, and the work is month-to-month with no long contract.",
  },
  {
    question: "What is local SEO?",
    answer:
      "Local SEO helps you show up when someone nearby searches, like \"roofer in South Bend\" or \"dentist near me.\" It covers your Google Business Profile, the map results, your reviews, and making sure your name, address, and phone number match everywhere online.",
  },
  {
    question: "Do I need a new website to do SEO?",
    answer:
      "Usually not. Most of the time I improve the site you already have: clearer pages, better titles, faster loading, and content that answers what people search for. If the site itself is holding you back, I'll tell you and explain why.",
  },
  {
    question: "Should I do SEO or run Google Ads?",
    answer:
      "Ads bring visitors right away, and they stop the day you stop paying. SEO takes longer, and the traffic keeps coming after the work is done. Many businesses use ads for quick results while SEO builds in the background. I can help you decide based on your budget.",
  },
];

const searchSteps = [
  { title: "Someone searches", text: "A person nearby types \"roof repair near me\" into Google." },
  { title: "Google picks who to show", text: "It compares every roofer's website and business profile." },
  { title: "Your business appears", text: "A clear, trusted site lands near the top of the results." },
  { title: "They call you", text: "The visitor reads your page, then calls or fills out your form." },
];

const signParts = [
  {
    title: "Google has to understand you",
    text: "Your pages need to say clearly what you do and where you do it, in the same words your customers type into Google.",
  },
  {
    title: "Google has to trust you",
    text: "Fast pages, a site that works on a phone, real reviews, and other sites that mention you all tell Google you're a real business worth showing.",
  },
  {
    title: "People have to choose you",
    text: "Showing up is half of it. Your page also has to answer the question well enough that the visitor calls you and not the next result.",
  },
];

const problems = [
  {
    id: "not-showing-up",
    question: "Why doesn't my website show up on Google?",
    answer:
      "A website without SEO is like a billboard in the desert. If Google doesn't know what your site is about, your customers will never find it. I fix that with proper structure, content, and optimization.",
  },
  {
    id: "more-traffic",
    question: "How do I get more traffic to my website?",
    answer:
      "By having pages that match what people search for. I find the words your customers type into Google, then build or improve the pages that answer them, so more of the right visitors arrive every month.",
  },
  {
    id: "more-leads",
    question: "How do I get more leads without raising my ad budget?",
    answer:
      "SEO is the long game that pays off. Instead of paying more for each click, you invest in content and optimization that compounds over time. Six months from now, the same pages bring you traffic for free.",
  },
  {
    id: "seo-reporting",
    question: "What is my current SEO person even doing?",
    answer:
      "This is more common than you'd think. Every month I send you a clear, plain-English report showing exactly what was changed, what's working, what isn't, and what we're doing next. No mystery, no jargon.",
  },
];

const services = [
  {
    icon: Search,
    title: "Keyword Research & Strategy",
    desc: "I find exactly what your potential customers are typing into Google and build a plan to get you in front of them.",
  },
  {
    icon: PenLine,
    title: "On-Page Optimization",
    desc: "Improving your existing pages (titles, headings, content, images) so Google understands what you offer and ranks you higher.",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: "Google Business Profile optimization, local directories, and map results so people in your area find you first.",
  },
  {
    icon: FileText,
    title: "Content Strategy",
    desc: "Blog posts, landing pages, and service pages designed to attract the right traffic and convert visitors into customers.",
  },
  {
    icon: Gauge,
    title: "Technical SEO",
    desc: "Site speed, mobile optimization, structured data, and crawlability. The behind-the-scenes work that helps Google read your site.",
  },
  {
    icon: BarChart3,
    title: "Monthly Reporting",
    desc: "Every month you get a clear report: what changed, what's working, what isn't, and the plan for next month. Full transparency, always.",
  },
];

const reportItems = [
  "Which pages are ranking and which need work",
  "What changes were made and why",
  "Traffic and lead numbers in plain English",
  "The plan for next month based on real data",
];

const reportRows = [
  { label: "Visitors from Google", note: "How many people found you through search" },
  { label: "Search terms you rank for", note: "The words that bring people to your site" },
  { label: "Calls and form leads", note: "What those visitors turned into" },
  { label: "Work done this month", note: "Every change, listed in plain English" },
];

const processSteps = [
  {
    title: "Audit",
    desc: "I analyze your current site, your competitors, and your rankings to find the biggest opportunities.",
  },
  {
    title: "Strategy",
    desc: "Based on real data, I build a custom SEO plan targeting the search terms and pages that matter most to your business.",
  },
  {
    title: "Execute",
    desc: "Every month I implement optimizations, create content, and make the changes that improve your rankings.",
  },
  {
    title: "Report",
    desc: "You get a transparent monthly report showing exactly what happened, what's working, and what's next.",
  },
];

const eyebrow = "text-[#a594ff] text-sm font-semibold tracking-widest uppercase";
const textLink = "text-[#a594ff] underline underline-offset-4 hover:text-white transition-colors";

export default function SeoPageContent() {
  return (
    <main className="relative overflow-hidden">
      <FloatingDots variant="dark" />

      {/* ========== HERO ========== */}
      <section className="hero-grid-bg relative bg-black overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <FadeIn className="lg:col-span-7">
              <p className={`${eyebrow} mb-4`}>SEO Services, South Bend, Indiana</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                SEO Services in South Bend to{" "}
                <span className="text-[#8b76ff]">Get Found on Google.</span>
              </h1>
              <p className="text-neutral-400 text-lg sm:text-xl max-w-2xl mb-8 leading-relaxed">
                I&apos;m Bryan Arambula, a developer based in South Bend. I help small businesses
                get more traffic to their website and more leads from Google, with a
                plain-English report every month so you always know what&apos;s working.
                Month-to-month, no contracts.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="header-cta is-large">
                  Get a Free SEO Audit
                </Link>
                <Link
                  href="#what-is-seo"
                  className="px-7 py-3.5 rounded-full border border-white/15 text-white font-semibold text-sm tracking-wide hover:bg-white/10 transition-all"
                >
                  What Is SEO?
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={150} className="lg:col-span-5">
              <figure className="card-dark overflow-hidden">
                <div className="window-bar px-5 py-3 font-code text-xs">
                  <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
                  roof repair near me
                </div>
                <ol className="px-6 py-2">
                  {searchSteps.map((step, i) => (
                    <li
                      key={step.title}
                      className={`flex gap-4 py-4 ${i > 0 ? "border-t border-white/[0.07]" : ""}`}
                    >
                      <span className="font-code text-xs text-[#a594ff] pt-0.5">0{i + 1}</span>
                      <div>
                        <p className="text-white text-sm font-semibold">{step.title}</p>
                        <p className="text-neutral-400 text-sm leading-relaxed mt-1">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <figcaption className="border-t border-white/[0.07] px-6 py-3 text-xs text-neutral-500">
                  Illustrative example of how a search becomes a lead
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ========== WHAT IS SEO ========== */}
      <section id="what-is-seo" className="relative py-24 sm:py-32 bg-neutral-950 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-14 max-w-3xl">
              <p className={`${eyebrow} mb-3`}>SEO in Plain English</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
                What Is SEO?
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-5">
                SEO stands for search engine optimization. It&apos;s the work of helping your
                website show up on Google when someone searches for what you sell.
              </p>
              <p className="text-neutral-400 text-lg leading-relaxed">
                Think of your website as a shop on a back road. The shop can be great, but
                without street signs nobody driving by knows it&apos;s there. SEO puts up the
                signs. It tells Google what you do and where you are, so Google can point
                people who are already looking for it straight to your door.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {signParts.map((item, i) => (
              <FadeIn key={item.title} delay={i * 80}>
                <div className="card-dark p-7 h-full">
                  <p className="font-code text-xs text-[#a594ff] mb-4">0{i + 1}</p>
                  <h3 className="text-white text-lg font-bold mb-3">{item.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROBLEMS ========== */}
      <section id="more-traffic-and-leads" className="relative py-24 sm:py-32 bg-black border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-14 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>Does This Sound Like You?</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                How to Get More Traffic and Leads From Your Website
              </h2>
              <p className="text-neutral-400 text-lg">
                If you&apos;re a business owner dealing with any of these, you&apos;re not
                alone, and I can help.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {problems.map((item, i) => (
              <FadeIn key={item.id} delay={(i % 2) * 100}>
                <article id={item.id} className="card-dark p-7 sm:p-8 h-full scroll-mt-28">
                  <h3 className="text-white text-xl font-bold mb-3">{item.question}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.answer}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHAT'S INCLUDED ========== */}
      <section id="included" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-14 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>What&apos;s Included</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                Monthly SEO Management
              </h2>
              <p className="text-neutral-400 text-lg">
                Every month I work on your site to improve rankings, drive traffic, and bring
                in more customers. Here&apos;s what that looks like.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((item, i) => (
              <FadeIn key={item.title} delay={(i % 3) * 80}>
                <div className="card-dark p-7 h-full">
                  <div className="icon-tile icon-tile-dark mb-5">
                    <item.icon aria-hidden="true" />
                  </div>
                  <h3 className="text-white text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ========== LOCAL SEO ========== */}
      <section id="local-seo" className="relative py-24 sm:py-32 bg-black border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <FadeIn>
              <p className={`${eyebrow} mb-3`}>Local SEO</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
                Local SEO for South Bend and Michiana Businesses
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-5">
                Most of your customers search close to home: &quot;plumber in Mishawaka,&quot;
                &quot;dentist in Granger,&quot; &quot;landscaper near me.&quot; Local SEO is how
                your business shows up in those searches and on the Google map.
              </p>
              <p className="text-neutral-400 leading-relaxed">
                I live and work in South Bend, and I help businesses across Michiana,
                including Mishawaka, Granger, and Elkhart, as well as clients around the
                country. The work is the same wherever you are. Knowing the area helps me
                write pages that sound like they belong here.
              </p>
            </FadeIn>

            <FadeIn delay={150}>
              <dl>
                <div className="border-t border-white/[0.08] py-5">
                  <dt className="text-white font-semibold">Your Google Business Profile</dt>
                  <dd className="text-neutral-400 text-sm leading-relaxed mt-1.5">
                    The listing with your hours, photos, and reviews. I complete it, keep it
                    accurate, and connect it to your website.
                  </dd>
                </div>
                <div className="border-t border-white/[0.08] py-5">
                  <dt className="text-white font-semibold">Reviews</dt>
                  <dd className="text-neutral-400 text-sm leading-relaxed mt-1.5">
                    A simple way to ask happy customers for a Google review, and a place on
                    your site to show the ones you&apos;ve earned.
                  </dd>
                </div>
                <div className="border-t border-white/[0.08] py-5">
                  <dt className="text-white font-semibold">Matching business details</dt>
                  <dd className="text-neutral-400 text-sm leading-relaxed mt-1.5">
                    Your name, address, and phone number listed the same way on your site,
                    Google, and the main directories.
                  </dd>
                </div>
                <div className="border-t border-b border-white/[0.08] py-5">
                  <dt className="text-white font-semibold">Pages for what you do and where</dt>
                  <dd className="text-neutral-400 text-sm leading-relaxed mt-1.5">
                    Service pages that name the towns you actually serve, written for
                    customers first and Google second.
                  </dd>
                </div>
              </dl>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ========== REPORTING ========== */}
      <section id="reporting" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn>
              <p className={`${eyebrow} mb-3`}>What Makes Me Different</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
                Full Transparency. Every Month.
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-4">
                A lot of SEO companies send vague reports full of numbers that don&apos;t
                mean anything. I do the opposite. Every month you get a clear breakdown of
                what happened, what&apos;s working, what isn&apos;t, and exactly what I&apos;m
                doing next.
              </p>
              <p className="text-white font-semibold mb-6">
                You&apos;ll always know exactly where your money is going.
              </p>
              <ul>
                {reportItems.map((item) => (
                  <li key={item} className="border-t border-white/[0.08] py-3 text-neutral-300 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={150}>
              <figure className="card-dark overflow-hidden">
                <div className="window-bar px-5 py-3 font-code text-xs">
                  <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
                  monthly-seo-report
                </div>
                <dl className="px-6 py-2">
                  {reportRows.map((row, i) => (
                    <div
                      key={row.label}
                      className={`py-4 ${i > 0 ? "border-t border-white/[0.07]" : ""}`}
                    >
                      <dt className="text-white text-sm font-semibold">{row.label}</dt>
                      <dd className="text-neutral-400 text-sm leading-relaxed mt-1">{row.note}</dd>
                    </div>
                  ))}
                </dl>
                <figcaption className="border-t border-white/[0.07] px-6 py-3 text-xs text-neutral-500">
                  What each monthly report covers
                </figcaption>
              </figure>
            </FadeIn>
          </div>

          <FadeIn>
            <p className="text-neutral-400 leading-relaxed mt-12 max-w-3xl">
              Want to handle SEO yourself? I built SimplSEO, my own SEO software, which
              explains a site&apos;s Google Search Console data in plain English.{" "}
              <Link href="/services/software#simplseo" className={textLink}>See SimplSEO</Link>{" "}
              or{" "}
              <a
                href="https://simpl-seo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLink} inline-flex items-center gap-1`}
              >
                visit the product site <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              .
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ========== PROCESS ========== */}
      <section id="process" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-16 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>Process</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                How It Works
              </h2>
              <p className="text-neutral-400 text-lg">
                Simple, transparent, and built around your business goals. No mystery, no
                jargon.
              </p>
            </div>
          </FadeIn>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className="process-step pt-8 pr-8"
                style={{ "--step": i } as CSSProperties}
              >
                <p className="font-code text-xs text-[#a594ff] mb-3">Step {i + 1}</p>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section id="faq" className="relative py-24 sm:py-32 bg-black border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-12 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>Questions</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Common Questions About SEO
              </h2>
            </div>
          </FadeIn>

          <FadeIn>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {seoFaqs.map((faq) => (
                <div key={faq.question} className="border-t border-white/[0.1] py-7">
                  <dt>
                    <h3 className="text-white text-lg font-bold mb-3">{faq.question}</h3>
                  </dt>
                  <dd className="text-neutral-400 text-sm leading-relaxed">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn>
            <p className="text-neutral-400 leading-relaxed mt-10 max-w-3xl">
              Need a new site before SEO makes sense? See{" "}
              <Link href="/services/web-development" className={textLink}>website development</Link>.
              You can also look through{" "}
              <Link href="/projects" className={textLink}>websites I&apos;ve built</Link> for
              businesses in South Bend and beyond.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative py-24 sm:py-32 bg-neutral-950 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto">
              <p className={`${eyebrow} mb-4`}>South Bend, Michiana &amp; Nationwide</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                Ready to Get Found on Google?
              </h2>
              <p className="text-neutral-400 text-lg mb-8">
                Whether you&apos;re in South Bend or anywhere in the country, let&apos;s build
                an SEO plan that brings you steady traffic from Google. Free audit, no
                strings attached.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="header-cta is-large">
                  Get a Free SEO Audit
                </Link>
                <Link
                  href="/projects"
                  className="px-8 py-4 rounded-full border border-white/15 text-white font-semibold text-sm tracking-wide hover:bg-white/10 transition-all"
                >
                  See My Work
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 border-t border-white/10 py-12 text-center text-neutral-500">
        <p>&copy; 2026 Bryan Develops. All rights reserved.</p>
        <OperatorDisclosure />
      </footer>
    </main>
  );
}
