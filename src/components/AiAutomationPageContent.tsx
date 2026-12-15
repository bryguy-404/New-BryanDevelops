import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, MessageSquare, Star, Workflow } from "lucide-react";
import OperatorDisclosure from "@/components/OperatorDisclosure";
import FloatingDots from "./CursorDots";
import FadeIn from "./FadeIn";

// Questions and answers are exported so the page's FAQ structured data
// always matches the text a visitor can read.
export const aiFaqs = [
  {
    question: "What is AI automation?",
    answer:
      "It means using an AI model, like the ones behind ChatGPT or Claude, to handle a step in your work that used to need a person to read, write, or decide: answering a question, reading a form, drafting a reply. I build that step into your existing process and connect it to the tools you already use.",
  },
  {
    question: "Do you offer AI consulting, or only development?",
    answer:
      "Both. Many projects start as a consultation: we look at one workflow and decide whether AI fits, or whether an existing product would do the job. If a custom build makes sense, I'm the developer who builds it, so nothing is lost in a handoff.",
  },
  {
    question: "How much does an AI project cost?",
    answer:
      "It depends on the task, the tools involved, and how much human review you want. There are two parts: the cost to build and connect it, and the usage fees charged by the AI provider, which grow with volume. You get a quote after we walk through the workflow, and the first consultation is free.",
  },
  {
    question: "Which AI models do you use?",
    answer:
      "I'm not tied to one provider. Most of what I've built so far runs on the OpenAI and Anthropic (Claude) APIs, and I choose per project based on the task, the cost, and your data requirements. That can also mean Google's Gemini, an open-source model, or a model running on your own hardware when information shouldn't leave your business. I build so the model can be swapped later as better or cheaper options come out.",
  },
  {
    question: "Do I have to replace the software I use now?",
    answer:
      "Usually not. Most projects connect AI to tools you already have through their APIs or exports. If a tool has no way to connect, we look at the alternatives before anything is built.",
  },
  {
    question: "What happens when the AI gets something wrong?",
    answer:
      "AI makes mistakes, so every project includes review steps, limits on what the AI can do on its own, and a manual fallback. We test with your real examples before launch and decide together which actions need a person's approval.",
  },
];

const intakeSteps = [
  { title: "A request comes in", text: "A customer submits your service form with a few photos." },
  { title: "AI reads it", text: "It pulls out the name, address, service needed, and urgency." },
  { title: "Unclear ones wait for you", text: "Anything it isn't sure about is set aside for a person." },
  { title: "It lands in your system", text: "The job is created and the customer gets a confirmation." },
];

const examples = [
  {
    id: "ai-chat-assistants",
    icon: MessageSquare,
    title: "AI Chat Assistants",
    description:
      "Website chat and text-message assistants that answer from your services, hours, and FAQs, then hand the conversation to a person when it needs one.",
    today: "Questions wait until someone is free to answer them.",
    withAi: "Customers get an answer right away, and you can read the whole conversation.",
  },
  {
    id: "document-processing",
    icon: FileText,
    title: "Form & Document Processing",
    description:
      "AI that reads submitted forms, PDFs, and emails, pulls out the details you need, and enters them where they belong. Unclear entries are flagged for review.",
    today: "Someone retypes each submission into another system.",
    withAi: "The details are filled in for you, with exceptions set aside for a person.",
  },
  {
    id: "review-replies",
    icon: Star,
    title: "Review Analysis & Replies",
    description:
      "AI that reads your customer reviews, sums up what people praise and complain about, and drafts replies in your voice for you to approve.",
    today: "Reviews pile up and replies get written when there's time.",
    withAi: "Each review has a drafted reply waiting for your edit and approval.",
  },
  {
    id: "ai-integration",
    icon: Workflow,
    title: "AI in Your Existing Software",
    description:
      "Connect an AI model to the tools you already use, such as your CRM, scheduling, email, or spreadsheets, where their APIs and permissions allow it.",
    today: "Information gets copied between tools by hand.",
    withAi: "One step triggers the next, and the AI handles the reading and writing in between.",
  },
];

const builtFacts = [
  {
    title: "It knows the business",
    text: "Replies draw on each business's own profile, services, FAQs, and hours.",
  },
  {
    title: "One inbox for every channel",
    text: "Text messages and website chat lead into a shared inbox, so a person can step in.",
  },
  {
    title: "More than the AI reply",
    text: "Accounts, onboarding, billing, email, and booking are all part of the product around it.",
  },
];

const safeguards = [
  {
    title: "It answers from your information",
    text: "The AI is given your services, policies, and documents to work from, and is told what to do when the answer isn't there.",
  },
  {
    title: "A person stays in the loop",
    text: "You decide which steps run on their own and which wait for approval. Unclear cases go to a person.",
  },
  {
    title: "You know where your data goes",
    text: "Before anything is built, we go over what information is sent to the AI provider, which accounts it runs under, and what should stay out.",
  },
];

const processSteps = [
  {
    title: "Pick one task",
    desc: "We talk through a task that eats your time: what starts it, who handles it, and what a good result looks like.",
  },
  {
    title: "Test with real examples",
    desc: "I build a small version and run it on your actual forms, messages, or reviews so you can judge the output yourself.",
  },
  {
    title: "Connect your tools",
    desc: "The working version is connected to your software, with review steps and a manual fallback if something fails.",
  },
  {
    title: "Launch and adjust",
    desc: "Your team starts using it. We watch the results, fix what it misses, and agree on support and running costs.",
  },
];

const eyebrow = "text-[#a594ff] text-sm font-semibold tracking-widest uppercase";
const textLink = "text-[#a594ff] underline underline-offset-4 hover:text-white transition-colors";

export default function AiAutomationPageContent() {
  return (
    <main className="relative overflow-hidden">
      <FloatingDots variant="dark" />

      {/* ========== HERO ========== */}
      <section className="hero-grid-bg relative bg-black overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <FadeIn className="lg:col-span-7">
              <p className={`${eyebrow} mb-4`}>AI Automation, South Bend, Indiana</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                AI Automation &amp; Integration for{" "}
                <span className="text-[#8b76ff]">Your Business.</span>
              </h1>
              <p className="text-neutral-400 text-lg sm:text-xl max-w-2xl mb-8 leading-relaxed">
                I&apos;m Bryan Arambula, a developer based in South Bend. I build AI assistants
                and automated workflows that answer customers, read forms and documents, and
                work with the software you already use, for businesses in Granger, across
                Michiana, and around the country.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="header-cta is-large">
                  Start a Project
                </Link>
                <Link
                  href="#examples"
                  className="px-7 py-3.5 rounded-full border border-white/15 text-white font-semibold text-sm tracking-wide hover:bg-white/10 transition-all"
                >
                  See What AI Can Do
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={150} className="lg:col-span-5">
              <figure className="card-dark overflow-hidden">
                <div className="window-bar px-5 py-3 font-code text-xs">
                  <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
                  service-request-form
                </div>
                <ol className="px-6 py-2">
                  {intakeSteps.map((step, i) => (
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
                  Illustrative example of a form-intake workflow
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ========== EXAMPLES ========== */}
      <section id="examples" className="relative py-24 sm:py-32 bg-neutral-950 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-14 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>Examples</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                What I Build With AI
              </h2>
              <p className="text-neutral-400 text-lg">
                AI is most useful on a specific, repeated task. These are the kinds of work
                I connect it to, with a person still in charge of the result.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {examples.map((item, i) => (
              <FadeIn key={item.id} delay={(i % 2) * 100}>
                <article id={item.id} className="card-dark is-interactive group p-7 sm:p-8 h-full scroll-mt-28">
                  <div className="icon-tile icon-tile-dark mb-5">
                    <item.icon aria-hidden="true" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.description}</p>
                  <dl className="mt-6 border-t border-white/[0.07] text-sm">
                    <div className="flex gap-4 py-3 border-b border-white/[0.07]">
                      <dt className="w-16 shrink-0 font-code text-xs uppercase tracking-wider text-neutral-500 pt-0.5">Today</dt>
                      <dd className="text-neutral-400">{item.today}</dd>
                    </div>
                    <div className="flex gap-4 pt-3">
                      <dt className="w-16 shrink-0 font-code text-xs uppercase tracking-wider text-[#a594ff] pt-0.5">With AI</dt>
                      <dd className="text-neutral-200">{item.withAi}</dd>
                    </div>
                  </dl>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <p className="text-neutral-400 leading-relaxed mt-10 max-w-3xl">
              Have a task that isn&apos;t listed? If it involves reading, writing, sorting, or
              answering the same kinds of things over and over, it&apos;s worth a conversation.
              For a full application with accounts, dashboards, or billing, see{" "}
              <Link href="/services/software" className={textLink}>custom software</Link>. For a
              public site or online store, see{" "}
              <Link href="/services/web-development" className={textLink}>website development</Link>.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ========== PROOF ========== */}
      <section id="proof" className="relative py-24 sm:py-32 bg-black border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn>
              <p className={`${eyebrow} mb-3`}>AI I&apos;ve Already Built</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
                SimplAssist: AI That Answers When You Can&apos;t.
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                SimplAssist is a product I designed and built. It texts back missed calls,
                holds AI conversations over text message and website chat, keeps leads in
                one inbox, and books appointments through Google Calendar.
              </p>
              <dl>
                {builtFacts.map((fact) => (
                  <div key={fact.title} className="border-t border-white/[0.08] py-4">
                    <dt className="text-white text-sm font-semibold">{fact.title}</dt>
                    <dd className="text-neutral-400 text-sm leading-relaxed mt-1">{fact.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
                <a
                  href="https://simplassist.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#a594ff] transition-colors"
                >
                  Visit SimplAssist <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link href="/engineering" className={textLink}>
                  Read the engineering case study
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <figure className="card-dark overflow-hidden">
                <div className="window-bar px-5 py-3 font-code text-xs">
                  <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
                  simplassist.com
                </div>
                <Image
                  src="/software/simplassist-inbox.webp"
                  alt="SimplAssist's shared inbox showing a demo missed-call conversation that leads to a booked plumbing appointment."
                  width={1550}
                  height={872}
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="block w-full h-auto"
                />
                <figcaption className="border-t border-white/[0.07] px-6 py-3 text-xs text-neutral-500">
                  SimplAssist inbox, shown with demo data
                </figcaption>
              </figure>
            </FadeIn>
          </div>

          <FadeIn>
            <p className="text-neutral-400 leading-relaxed mt-12 max-w-3xl">
              I also built SimplSEO, which includes an AI mentor that explains a
              site&apos;s Google Search Console data in plain English. Both products are
              on the <Link href="/services/software#featured-software" className={textLink}>custom software page</Link>.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ========== SAFEGUARDS ========== */}
      <section id="approach" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-14 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>Approach</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                How I Keep AI Reliable
              </h2>
              <p className="text-neutral-400 text-lg">
                A demo is easy. A tool your team can trust every day takes a few rules
                that are agreed before it goes live.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {safeguards.map((item, i) => (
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

      {/* ========== PROCESS ========== */}
      <section id="process" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-white/[0.06] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="mb-16 max-w-2xl">
              <p className={`${eyebrow} mb-3`}>Process</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                Start With One Task
              </h2>
              <p className="text-neutral-400 text-lg">
                You don&apos;t need an AI strategy to begin. One well-chosen task shows what
                AI can do for your business, and what it can&apos;t.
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
                Common Questions About AI Projects
              </h2>
            </div>
          </FadeIn>

          <FadeIn>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {aiFaqs.map((faq) => (
                <div key={faq.question} className="border-t border-white/[0.1] py-7">
                  <dt>
                    <h3 className="text-white text-lg font-bold mb-3">{faq.question}</h3>
                  </dt>
                  <dd className="text-neutral-400 text-sm leading-relaxed">{faq.answer}</dd>
                </div>
              ))}
            </dl>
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
                Have a Task AI Could Take Over?
              </h2>
              <p className="text-neutral-400 text-lg mb-8">
                Tell me about one task that takes too much of your time. I&apos;ll tell you
                whether AI is a good fit and what a first version would involve.
                Free consultation, no strings attached.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="header-cta is-large">
                  Get a Free Consultation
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
