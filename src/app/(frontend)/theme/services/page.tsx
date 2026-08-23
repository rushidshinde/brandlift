import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Code2,
  Compass,
  Lightbulb,
  MonitorSmartphone,
  Palette,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services | BrandLift",
  description:
    "Explore BrandLift's brand strategy, creative design, digital experiences, and growth marketing services built for ambitious businesses.",
};

const services = [
  {
    number: "01",
    title: "Brand Strategy",
    description:
      "Build the strategic foundation that gives your business clarity, differentiation, and a stronger direction for growth.",
    icon: Compass,
    href: "/services/brand-strategy",
    capabilities: [
      "Brand Positioning",
      "Messaging",
      "Naming",
      "Identity Systems",
      "Market Research",
    ],
  },
  {
    number: "02",
    title: "Creative & Design",
    description:
      "Create distinctive identities, interfaces, and creative systems that turn attention into meaningful connection.",
    icon: Palette,
    href: "/services/creative-design",
    capabilities: [
      "UI Design",
      "UX Design",
      "Branding",
      "Motion Graphics",
      "Social Creatives",
    ],
  },
  {
    number: "03",
    title: "Digital Experiences",
    description:
      "Design and build high-performing websites, platforms, and digital products that work beautifully and scale confidently.",
    icon: MonitorSmartphone,
    href: "/services/digital-experiences",
    capabilities: [
      "Websites",
      "Landing Pages",
      "Web Apps",
      "Ecommerce",
      "CMS Platforms",
    ],
  },
  {
    number: "04",
    title: "Growth Marketing",
    description:
      "Connect strategy, campaigns, content, and data to create sustainable growth that compounds over time.",
    icon: TrendingUp,
    href: "/services/growth-marketing",
    capabilities: [
      "SEO",
      "Performance Marketing",
      "Content",
      "CRO",
      "Analytics",
    ],
  },
];

const industries = [
  "Technology & SaaS",
  "Professional Services",
  "Ecommerce",
  "Startups",
  "Healthcare",
  "Finance",
  "Real Estate",
  "Consumer Brands",
];

const workflow = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start by understanding your business, audience, goals, challenges, and opportunities.",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We turn insights into a clear direction with priorities, recommendations, and measurable goals.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our strategists, designers, and developers bring the strongest ideas into focused execution.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We refine the details, prepare for launch, and make sure everything is ready to perform.",
    icon: Target,
  },
  {
    number: "05",
    title: "Scale",
    description:
      "We use data, feedback, and continuous improvement to create momentum beyond launch.",
    icon: BarChart3,
  },
];

const faqs = [
  {
    question: "Do we need all of your services?",
    answer:
      "Not necessarily. Every engagement starts with your actual business challenge. Some clients need a focused service, while others benefit from combining strategy, creative, technology, and growth into one connected engagement.",
  },
  {
    question: "Can we start with one service and expand later?",
    answer:
      "Yes. Many projects begin with a focused challenge such as brand strategy, a website, or growth marketing and expand as the relationship and business needs develop.",
  },
  {
    question: "Do you work with internal teams?",
    answer:
      "Absolutely. We can collaborate closely with your internal marketing, product, creative, or leadership teams and adapt our process to complement your existing capabilities.",
  },
  {
    question: "How do you decide which service is right for us?",
    answer:
      "We begin with a conversation about your goals, current challenges, and priorities. From there, we recommend the smallest meaningful scope that can create real progress.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Depending on the engagement, we can continue with ongoing creative, development, optimization, and growth support after the initial project is complete.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Hero */}
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,hsl(var(--primary)/0.16),transparent_32%)]" />

        <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 md:pb-28 md:pt-32 lg:px-8">
          <div className="max-w-6xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background">
                <Sparkles className="size-5" />
              </span>

              <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Our Services
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              Complete digital growth{" "}
              <span className="text-primary">services.</span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.4fr_0.6fr]">
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                From defining your brand to building digital experiences and
                creating sustainable growth, BrandLift brings the right
                disciplines together to move your business forward.
              </p>

              <div className="flex items-start md:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1"
                >
                  Let&apos;s work together
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Built to work together
            </span>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              One connected partner for what comes next.
            </h2>
          </div>

          <div className="max-w-2xl space-y-6 text-lg leading-8 text-muted-foreground">
            <p>
              The strongest brands do not treat strategy, design, technology,
              and marketing as separate problems. They work together.
            </p>

            <p>
              Our services are designed to connect the big picture with the
              details, helping you make better decisions, build stronger
              experiences, and create growth that lasts.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mb-14 max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What we do
            </span>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              The capabilities to move ambitious brands forward.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-sm text-muted-foreground">
                      {service.number}
                    </span>

                    <span className="flex size-12 items-center justify-center rounded-full border border-border transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                  </div>

                  <div className="mt-16">
                    <h3 className="text-3xl font-semibold tracking-[-0.04em]">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                      {service.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {service.capabilities.map((capability) => (
                        <span
                          key={capability}
                          className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground"
                        >
                          {capability}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={service.href}
                      className="group/link mt-10 inline-flex items-center gap-2 text-sm font-semibold"
                    >
                      Explore {service.title}
                      <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Industries
            </span>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Different industries. Same need for clarity.
            </h2>

            <p className="mt-6 max-w-md leading-7 text-muted-foreground">
              We adapt our approach to your category, audience, and stage of
              growth while keeping the focus on what creates meaningful
              progress.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((industry, index) => (
              <div
                key={industry}
                className="group flex items-center justify-between rounded-2xl border border-border p-5 transition-colors hover:bg-muted/50"
              >
                <span className="font-medium">{industry}</span>

                <span className="font-mono text-xs text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mb-16 max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              How we work
            </span>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              A process built for momentum.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.title}
                  className="relative min-h-70 rounded-3xl border border-border bg-background p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-primary">
                      {step.number}
                    </span>

                    <Icon className="size-5 text-muted-foreground" />
                  </div>

                  <div className="mt-16">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {index < workflow.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 rounded-full border border-border bg-background p-2 lg:block" />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why BrandLift */}
      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Why BrandLift
            </span>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Less fragmentation. More forward motion.
            </h2>

            <p className="mt-6 max-w-xl leading-7 text-muted-foreground">
              Working with multiple disconnected partners can slow everything
              down. BrandLift brings the key disciplines together so strategy,
              creativity, technology, and growth move in the same direction.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {[
              {
                title: "Connected thinking",
                description:
                  "Every discipline works from the same understanding of your business and goals.",
              },
              {
                title: "Senior-level focus",
                description:
                  "Strategic thinking and execution stay close together throughout the project.",
              },
              {
                title: "Built around outcomes",
                description:
                  "We focus on progress that connects directly to meaningful business goals.",
              },
              {
                title: "Designed to evolve",
                description:
                  "Our work creates systems that can adapt as your business, market, and ambitions grow.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="grid gap-4 py-7 sm:grid-cols-[60px_1fr]"
              >
                <span className="font-mono text-sm text-primary">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>

                  <p className="mt-2 max-w-lg leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                FAQs
              </span>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                A few things you might want to know.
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
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground sm:px-10 md:px-16 md:py-24">
          <div className="absolute -right-20 -top-20 size-80 rounded-full border border-primary-foreground/15" />
          <div className="absolute -bottom-32 right-20 size-96 rounded-full border border-primary-foreground/10" />

          <div className="relative max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
              Ready when you are
            </span>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Let&apos;s build what&apos;s next for your brand.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">
              Whether you need clarity, a stronger digital presence, or a more
              effective growth engine, we&apos;re ready to start with the right
              conversation.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-1"
              >
                Book a strategy call
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/insights/case-studies"
                className="inline-flex items-center gap-3 rounded-full border border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                View our work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}