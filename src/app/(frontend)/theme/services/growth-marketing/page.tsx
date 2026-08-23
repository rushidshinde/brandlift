import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  LineChart,
  Mail,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Growth Marketing | BrandLift",
  description:
    "Turn strategy, content, campaigns, and data into a measurable growth engine for your business.",
};

const services = [
  {
    number: "01",
    title: "SEO",
    description:
      "Build sustainable organic visibility through technical, content, and search strategy.",
    icon: Search,
  },
  {
    number: "02",
    title: "Performance Marketing",
    description:
      "Create and optimize paid campaigns designed around measurable business outcomes.",
    icon: TrendingUp,
  },
  {
    number: "03",
    title: "Content",
    description:
      "Develop useful content systems that build authority and support the full customer journey.",
    icon: Target,
  },
  {
    number: "04",
    title: "Email Marketing",
    description:
      "Create lifecycle campaigns that nurture relationships beyond the first conversion.",
    icon: Mail,
  },
  {
    number: "05",
    title: "CRO",
    description:
      "Improve the journeys, pages, and experiences that turn interest into action.",
    icon: LineChart,
  },
  {
    number: "06",
    title: "Analytics",
    description:
      "Build a measurement framework that turns activity into useful business insight.",
    icon: BarChart3,
  },
];

const funnel = [
  {
    number: "01",
    title: "Awareness",
    description: "Make the right audience aware that you exist and why you matter.",
  },
  {
    number: "02",
    title: "Traffic",
    description: "Turn attention into qualified visits across the channels that matter.",
  },
  {
    number: "03",
    title: "Conversion",
    description: "Reduce friction and create clearer paths toward meaningful action.",
  },
  {
    number: "04",
    title: "Retention",
    description: "Build stronger relationships that increase repeat engagement and value.",
  },
  {
    number: "05",
    title: "Scale",
    description: "Use what works to create repeatable systems for sustainable growth.",
  },
];

const metrics = [
  {
    value: "42%",
    label: "Average improvement in qualified lead flow",
  },
  {
    value: "3.2×",
    label: "Typical increase in high-intent organic visibility",
  },
  {
    value: "28%",
    label: "Average conversion improvement from focused CRO",
  },
  {
    value: "100%",
    label: "Growth activity connected to measurable goals",
  },
];

const caseStudies = [
  {
    category: "SEO + Content",
    title: "Building an organic growth engine for a competitive B2B category.",
    result: "+214% qualified organic traffic",
  },
  {
    category: "Performance + CRO",
    title: "Turning more campaign attention into measurable pipeline.",
    result: "-34% cost per qualified lead",
  },
];

const faqs = [
  {
    question: "Do you offer one-off marketing services?",
    answer:
      "Yes, depending on the challenge. We can support focused initiatives, but we always start by understanding how that activity connects to the broader growth strategy.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We define meaningful metrics at the beginning of the engagement. Depending on your goals, that can include qualified traffic, leads, conversion rate, customer value, revenue contribution, or other business outcomes.",
  },
  {
    question: "When should we expect to see results?",
    answer:
      "Different channels move at different speeds. Paid campaigns can provide faster signals, while SEO and content typically build momentum over a longer period. We structure reporting around both short-term learning and long-term growth.",
  },
  {
    question: "Can you work with our internal marketing team?",
    answer:
      "Yes. We can operate as an extension of your internal team, provide specialist support, or take ownership of specific growth workstreams.",
  },
];

export default function GrowthMarketingPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_15%,hsl(var(--primary)/0.16),transparent_32%)]" />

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
              <span className="text-foreground">Growth Marketing</span>
            </div>

            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background">
                <TrendingUp className="size-5" />
              </span>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Growth Marketing
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              Growth that&apos;s{" "}
              <span className="text-primary">built to compound.</span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.4fr_0.6fr]">
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                We connect strategy, creative, channels, and data to build
                growth systems that learn, improve, and create momentum over
                time.
              </p>

              <div className="flex items-start md:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1"
                >
                  Talk growth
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
            Growth capabilities
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
            More than traffic. More than campaigns.
          </h2>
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
                  <Icon className="size-5 text-primary transition-transform duration-300 group-hover:scale-110" />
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
          <div className="mb-16 max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              The growth funnel
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Every stage should move the next one forward.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            {funnel.map((stage, index) => (
              <article
                key={stage.title}
                className="relative rounded-3xl border border-border bg-background p-6"
              >
                <span className="font-mono text-sm text-primary">
                  {stage.number}
                </span>
                <h3 className="mt-16 text-2xl font-semibold tracking-[-0.03em]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {stage.description}
                </p>

                {index < funnel.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 rounded-full border border-border bg-background p-2 md:block" />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What we measure
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Activity is not the metric. Progress is.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-muted-foreground">
            Every engagement starts with a measurement framework connected to
            your actual business goals.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-3xl border border-border p-7 sm:p-8"
            >
              <p className="text-5xl font-semibold tracking-tighter text-primary">
                {metric.value}
              </p>
              <p className="mt-6 leading-7 text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Growth stories
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Results with a reason behind them.
              </h2>
            </div>

            <Link
              href="/insights/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-semibold"
            >
              View case studies
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((study, index) => (
              <article
                key={study.title}
                className="overflow-hidden rounded-3xl border border-border bg-background"
              >
                <div className="aspect-16/10 bg-linear-to-br from-primary/20 via-muted to-background p-7 sm:p-10">
                  <div className="flex h-full items-end">
                    <span className="rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium backdrop-blur">
                      Growth 0{index + 1}
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <p className="text-sm font-medium text-primary">
                    {study.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                    {study.title}
                  </h3>
                  <p className="mt-5 text-sm font-medium text-muted-foreground">
                    {study.result}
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
              Let&apos;s talk about growth.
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
          <div className="absolute -right-24 top-1/2 size-96 -translate-y-1/2 rounded-full border border-primary-foreground/10" />

          <div className="relative max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
              Ready to grow
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Let&apos;s turn your next growth challenge into momentum.
            </h2>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-1"
            >
              Start the conversation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}