import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Gauge,
  Globe2,
  Layers,
  ShoppingBag,
  Smartphone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Experiences | BrandLift",
  description:
    "Design and build fast, scalable digital experiences across websites, applications, ecommerce, and content platforms.",
};

const services = [
  {
    number: "01",
    title: "Websites",
    description:
      "High-performance marketing websites built around your brand, audience, and business goals.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Focused digital experiences designed to support campaigns, launches, and conversion.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Web Apps",
    description:
      "Useful, scalable applications designed around complex workflows and real user needs.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Ecommerce",
    description:
      "Commerce experiences that make products easier to discover, understand, and buy.",
    icon: ShoppingBag,
  },
  {
    number: "05",
    title: "CMS Platforms",
    description:
      "Flexible content systems that give teams the freedom to publish without developer dependency.",
    icon: Smartphone,
  },
  {
    number: "06",
    title: "Performance Optimization",
    description:
      "Technical improvements that make digital experiences faster, more stable, and easier to scale.",
    icon: Gauge,
  },
];

const technologies = [
  {
    name: "Next.js",
    description: "Modern full-stack React applications.",
  },
  {
    name: "React",
    description: "Flexible, component-driven interfaces.",
  },
  {
    name: "Payload CMS",
    description: "Structured, extensible content platforms.",
  },
  {
    name: "Shopify",
    description: "Scalable ecommerce experiences.",
  },
  {
    name: "WordPress",
    description: "Flexible publishing and content ecosystems.",
  },
  {
    name: "Webflow",
    description: "Visual development for fast-moving teams.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We define goals, requirements, user needs, technical constraints, and success metrics.",
  },
  {
    number: "02",
    title: "Structure",
    description:
      "We map content, flows, architecture, and interactions before development begins.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We shape a complete interface system that connects your brand with the user experience.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Our team develops the experience with performance, accessibility, and maintainability in mind.",
  },
  {
    number: "05",
    title: "Launch & Scale",
    description:
      "We test, deploy, measure, and continue improving as your business and product evolve.",
  },
];

const projects = [
  {
    title: "A conversion-focused website for a global B2B platform.",
    category: "Website + CMS",
    metric: "+42% qualified leads",
  },
  {
    title: "Rebuilding an ecommerce experience for faster discovery.",
    category: "Ecommerce",
    metric: "+31% conversion rate",
  },
];

const faqs = [
  {
    question: "Which technologies do you use?",
    answer:
      "We select the stack based on project requirements. Our core experience includes Next.js, React, Payload CMS, Shopify, WordPress, Webflow, and supporting modern web technologies.",
  },
  {
    question: "Can you work with our existing design team?",
    answer:
      "Yes. We can collaborate with internal designers, product teams, marketing teams, or other agencies and integrate into an existing workflow.",
  },
  {
    question: "Do you provide CMS implementation?",
    answer:
      "Yes. We design and configure content models and publishing workflows so your team can manage content without unnecessary technical complexity.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We can provide ongoing optimization, feature development, technical support, and performance improvements after launch.",
  },
];

export default function DigitalExperiencesPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_10%,hsl(var(--primary)/0.16),transparent_32%)]" />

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
              <span className="text-foreground">Digital Experiences</span>
            </div>

            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background">
                <Code2 className="size-5" />
              </span>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Digital Experiences
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              Digital experiences built to{" "}
              <span className="text-primary">perform.</span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.4fr_0.6fr]">
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                From the first interaction to the final conversion, we design
                and build digital experiences that feel effortless for users
                and work harder for your business.
              </p>

              <div className="flex items-start md:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1"
                >
                  Discuss your project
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
              What we build
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Designed for the way your business actually works.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            We bring strategy, UX, design, and development together under one
            process, reducing friction between the idea and the finished
            experience.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group min-h-75 bg-background p-7 transition-colors hover:bg-muted/40 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-muted-foreground">
                    {service.number}
                  </span>
                  <Icon className="size-5 text-primary transition-transform duration-300 group-hover:-translate-y-1" />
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
          <div className="mb-14 max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Technology stack
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              The right technology for the job.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {technologies.map((technology, index) => (
              <article
                key={technology.name}
                className="group rounded-3xl border border-border bg-background p-7 transition-transform hover:-translate-y-1 sm:p-8"
              >
                <span className="font-mono text-sm text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="mt-12 text-2xl font-semibold tracking-[-0.03em]">
                  {technology.name}
                </h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {technology.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Development process
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              A smoother path from idea to launch.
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
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Featured projects
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Built for measurable outcomes.
              </h2>
            </div>

            <Link
              href="/insights/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-semibold"
            >
              View all work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="overflow-hidden rounded-3xl border border-border bg-background"
              >
                <div className="aspect-16/10 bg-linear-to-br from-primary/20 via-muted to-background p-7 sm:p-10">
                  <div className="flex h-full items-end">
                    <span className="rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium backdrop-blur">
                      Digital 0{index + 1}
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
                    {project.metric}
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
              Before we start building.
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
              Build what&apos;s next
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Have an ambitious idea? Let&apos;s make it real.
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