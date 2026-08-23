import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clapperboard,
  Layers3,
  MousePointer2,
  Palette,
  PenTool,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Creative & Design | BrandLift",
  description:
    "Create distinctive visual systems, digital interfaces, and creative experiences built to make your brand impossible to ignore.",
};

const services = [
  {
    number: "01",
    title: "UI Design",
    description:
      "Interfaces that balance visual character with clarity, usability, and conversion.",
    icon: MousePointer2,
  },
  {
    number: "02",
    title: "UX Design",
    description:
      "Thoughtful user journeys designed around real behaviors, needs, and business goals.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Branding",
    description:
      "Distinctive visual identities and flexible systems built to grow with your brand.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Graphic Design",
    description:
      "Campaigns, presentations, collateral, and visual assets that stay unmistakably on-brand.",
    icon: PenTool,
  },
  {
    number: "05",
    title: "Motion Graphics",
    description:
      "Movement and storytelling that give your identity more energy and expression.",
    icon: Clapperboard,
  },
  {
    number: "06",
    title: "Social Creatives",
    description:
      "Creative systems and content that help your brand show up consistently across channels.",
    icon: Palette,
  },
];

const process = [
  {
    number: "01",
    title: "Explore",
    description:
      "We collect references, understand the brief, and identify the visual territory worth exploring.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "We develop creative directions that connect strategy with a clear visual point of view.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "The strongest direction becomes a detailed system across the experiences and assets you need.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We test, improve, and sharpen the details until every element feels intentional.",
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "You receive organized, usable assets and guidelines designed for real-world implementation.",
  },
];

const testimonials = [
  {
    quote:
      "BrandLift gave us a visual language that finally matched the quality of what we were building.",
    name: "Alex Morgan",
    role: "Founder, Northstar",
  },
  {
    quote:
      "The process felt collaborative from day one. Every design decision had a clear reason behind it.",
    name: "Maya Patel",
    role: "Marketing Director, Forma",
  },
];

const faqs = [
  {
    question: "Can you work from an existing brand strategy?",
    answer:
      "Absolutely. We can use an existing strategy as the foundation or help identify the strategic gaps that need to be resolved before creative development begins.",
  },
  {
    question: "Do you design both digital and brand assets?",
    answer:
      "Yes. Our creative work spans visual identity, websites, interfaces, campaigns, motion, social assets, and other brand touchpoints.",
  },
  {
    question: "How involved will our team be?",
    answer:
      "Collaboration is built into the process. We create clear review points so your team can provide feedback while keeping the project focused and moving forward.",
  },
  {
    question: "Can you continue supporting us after launch?",
    answer:
      "Yes. We can extend the engagement into ongoing creative support, design systems, campaign work, and optimization.",
  },
];

export default function CreativeDesignPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--primary)/0.16),transparent_30%)]" />

        <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 md:pb-28 md:pt-32 lg:px-8">
          <div className="max-w-6xl">
            <div className="mb-8 flex items-center gap-3 text-sm font-medium text-muted-foreground">
              <Link
                href="/services"
                className="transition-colors hover:text-foreground"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-foreground">Creative & Design</span>
            </div>

            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background">
                <Palette className="size-5" />
              </span>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Creative & Design
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              Design that turns attention into{" "}
              <span className="text-primary">connection.</span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.4fr_0.6fr]">
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                We combine strategic thinking with strong creative execution to
                build identities, interfaces, and campaigns that feel distinct,
                useful, and impossible to mistake for anyone else.
              </p>

              <div className="flex items-start md:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1"
                >
                  Start a creative project
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Creative capabilities
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
            One creative system. Every important touchpoint.
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group min-h-75 bg-background p-7 transition-all hover:bg-muted/40 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-muted-foreground">
                    {service.number}
                  </span>
                  <Icon className="size-5 text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
                </div>

                <div className="mt-24">
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Selected portfolio
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Creative work built to be remembered.
              </h2>
            </div>

            <Link
              href="/insights/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-semibold"
            >
              Explore our work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <article
                key={item}
                className={`group overflow-hidden rounded-3xl border border-border bg-background ${
                  item === 1 || item === 4 ? "md:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-linear-to-br from-primary/20 via-muted to-background ${
                    item === 1 || item === 4
                      ? "aspect-21/9"
                      : "aspect-4/3"
                  }`}
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <div className="absolute left-[10%] top-[18%] size-[32%] rounded-full border border-primary/30 bg-background/30" />
                    <div className="absolute bottom-[10%] right-[12%] size-[40%] rounded-[2rem] border border-border bg-background/40 backdrop-blur-sm" />
                  </div>

                  <div className="absolute bottom-6 left-6 rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium backdrop-blur">
                    Project 0{item}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Design process
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Creative freedom with a clear framework.
            </h2>
          </div>

          <div>
            {process.map((item) => (
              <div
                key={item.title}
                className="grid gap-5 border-t border-border py-7 sm:grid-cols-[80px_1fr]"
              >
                <span className="font-mono text-sm text-muted-foreground">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 max-w-xl leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="border-t border-border" />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What clients say
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Great design should make people feel something.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-3xl border border-border bg-background p-7 sm:p-10"
              >
                <p className="text-2xl font-medium leading-relaxed tracking-[-0.03em] sm:text-3xl">
                  “{testimonial.quote}”
                </p>

                <footer className="mt-10 border-t border-border pt-6">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </footer>
              </blockquote>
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
              A few useful answers.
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
        <div className="overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground sm:px-10 md:px-16 md:py-24">
          <div className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
              Make it distinct
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Let&apos;s create something your audience won&apos;t scroll past.
            </h2>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-1"
            >
              Start your project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}