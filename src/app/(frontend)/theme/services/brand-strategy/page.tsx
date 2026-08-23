import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Lightbulb,
  Search,
  Sparkles,
  Target,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Brand Strategy | BrandLift",
  description:
    "Build a clear, differentiated brand strategy that gives your business direction, relevance, and room to grow.",
};

const capabilities = [
  {
    number: "01",
    title: "Brand Positioning",
    description:
      "Define where you belong in the market and why your audience should choose you.",
    icon: Target,
  },
  {
    number: "02",
    title: "Brand Messaging",
    description:
      "Create a clear verbal system that makes your value easy to understand and remember.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Naming",
    description:
      "Develop distinctive names that align with your positioning, personality, and ambitions.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Identity Systems",
    description:
      "Build the strategic foundation that guides a consistent and recognizable brand identity.",
    icon: Compass,
  },
  {
    number: "05",
    title: "Market Research",
    description:
      "Turn audience, competitor, and category insights into decisions with real strategic value.",
    icon: Search,
  },
];

const process = [
  {
    number: "01",
    title: "Research",
    description:
      "We study your business, customers, competitors, and the category around you.",
  },
  {
    number: "02",
    title: "Discovery",
    description:
      "We align on your ambitions, challenges, opportunities, and what success should look like.",
  },
  {
    number: "03",
    title: "Positioning",
    description:
      "We define the strategic space your brand can own and the value it should communicate.",
  },
  {
    number: "04",
    title: "Brand Framework",
    description:
      "We turn strategy into a practical framework for messaging, identity, and future growth.",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "You receive a clear, usable strategic foundation your team can put into action.",
  },
];

const deliverables = [
  "Brand audit and opportunity analysis",
  "Audience and competitor insights",
  "Brand positioning strategy",
  "Value proposition",
  "Brand purpose and principles",
  "Messaging architecture",
  "Voice and tone guidelines",
  "Brand naming exploration",
  "Strategic brand framework",
  "Implementation recommendations",
];

const projects = [
  {
    category: "Brand Strategy",
    title: "Repositioning a growing technology company for its next chapter.",
    result: "+68% stronger brand recall",
  },
  {
    category: "Strategy + Identity",
    title: "Creating a new category position for a modern consumer brand.",
    result: "3× faster market adoption",
  },
];

const faqs = [
  {
    question: "Who is brand strategy for?",
    answer:
      "Brand strategy is valuable for new businesses, companies entering a new market, brands going through a repositioning, or teams that need greater clarity and consistency.",
  },
  {
    question: "What does a typical brand strategy project include?",
    answer:
      "The scope can include research, positioning, audience definition, messaging, value proposition development, naming, and a strategic framework for future identity and communication work.",
  },
  {
    question: "How long does a brand strategy engagement take?",
    answer:
      "Timelines depend on research depth and project complexity, but most focused engagements are structured into clear phases so decisions can move forward without unnecessary delays.",
  },
  {
    question: "Can you also design the visual identity?",
    answer:
      "Yes. Brand strategy can become the foundation for a broader creative and design engagement, ensuring the visual identity is connected directly to the strategic direction.",
  },
];

export default function BrandStrategyPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.14),transparent_32%)]" />

        <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 md:pb-28 md:pt-32 lg:px-8">
          <div className="max-w-5xl">
            <div className="mb-8 flex items-center gap-3 text-sm font-medium text-muted-foreground">
              <Link
                href="/services"
                className="transition-colors hover:text-foreground"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-foreground">Brand Strategy</span>
            </div>

            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background">
                <Compass className="size-5" />
              </span>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Brand Strategy
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              Build a brand people{" "}
              <span className="text-primary">remember.</span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.5fr_1fr]">
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                We help ambitious businesses find clarity before they chase
                attention. Through research, positioning, and messaging, we
                build strategic foundations designed to make every future
                decision stronger.
              </p>

              <div className="flex items-start md:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1"
                >
                  Start a conversation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What we do
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Strategy that gives your brand direction.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            Good branding starts before colors, type, and visuals. We uncover
            the decisions that make your business distinct, then create a
            framework your entire brand can grow from.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group min-h-70 bg-background p-7 transition-colors hover:bg-muted/50 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm text-muted-foreground">
                    {item.number}
                  </span>
                  <Icon className="size-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                </div>

                <div className="mt-20">
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Our process
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              From uncertainty to a clear point of view.
            </h2>
          </div>

          <div className="mt-16">
            {process.map((item, index) => (
              <div
                key={item.title}
                className="grid gap-5 border-t border-border py-8 md:grid-cols-[100px_1fr_1.2fr] md:items-start"
              >
                <span className="font-mono text-sm text-muted-foreground">
                  {item.number}
                </span>

                <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                  {item.title}
                </h3>

                <p className="max-w-xl leading-7 text-muted-foreground">
                  {item.description}
                </p>

                {index === process.length - 1 && (
                  <div className="col-span-full h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Deliverables
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Built for decisions, not just presentations.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {deliverables.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-border p-5"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-3.5" />
                </span>
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Selected work
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Strategy made visible.
              </h2>
            </div>

            <Link
              href="/insights/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-semibold"
            >
              View all case studies
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-3xl border border-border bg-background"
              >
                <div className="aspect-16/10 bg-linear-to-br from-primary/20 via-muted to-background p-7 sm:p-10">
                  <div className="flex h-full items-end">
                    <span className="rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium backdrop-blur">
                      Project 0{index + 1}
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <p className="text-sm font-medium text-primary">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                    {project.title}
                  </h3>
                  <p className="mt-5 text-sm font-medium text-muted-foreground">
                    {project.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              FAQs
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Common questions.
            </h2>
          </div>

          <div className="mt-14 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {faq.question}
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pt-4 leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground sm:px-10 md:px-16 md:py-24">
          <div className="absolute -right-20 -top-20 size-80 rounded-full border border-primary-foreground/20" />
          <div className="absolute -bottom-32 right-24 size-72 rounded-full border border-primary-foreground/10" />

          <div className="relative max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
              Build with clarity
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Your next chapter deserves a stronger foundation.
            </h2>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-1"
            >
              Book a strategy call
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}