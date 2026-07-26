import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    number: "01",
    title: "Brand Strategy",
    description:
      "Build a clear, differentiated brand strategy that gives your business a stronger position and a sharper point of view.",
    tags: ["Positioning", "Messaging", "Brand Architecture"],
  },
  {
    number: "02",
    title: "Creative & Design",
    description:
      "Create memorable visual identities and digital experiences that turn attention into lasting brand recognition.",
    tags: ["Visual Identity", "Web Design", "Creative Direction"],
  },
  {
    number: "03",
    title: "Digital Experiences",
    description:
      "Design and build high-performing websites and digital products that make your brand impossible to ignore.",
    tags: ["Web Development", "UX/UI", "Development"],
  },
  {
    number: "04",
    title: "Growth Marketing",
    description:
      "Connect your brand with the right audience through data-driven campaigns designed to create sustainable growth.",
    tags: ["SEO", "Paid Media", "Content"],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn your business, your audience, your challenges, and the opportunities hiding in plain sight.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We turn insights into a clear strategy, positioning, creative direction, and measurable goals.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We bring the strategy to life through compelling creative concepts and purposeful digital experiences.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We launch, measure, optimize, and keep improving your brand so it continues to move forward.",
  },
];

const caseStudies = [
  {
    category: "Brand Strategy",
    title: "Building a brand people remember.",
    result: "+184%",
    resultLabel: "Brand engagement",
    className: "bg-neutral-900 text-white",
  },
  {
    category: "Digital Experience",
    title: "Turning a complex product into a simple experience.",
    result: "+72%",
    resultLabel: "Conversion rate",
    className: "bg-neutral-100 text-neutral-950",
  },
  {
    category: "Growth Marketing",
    title: "From overlooked to impossible to ignore.",
    result: "3.4x",
    resultLabel: "Return on ad spend",
    className: "bg-neutral-200 text-neutral-950",
  },
];

const testimonials = [
  {
    quote:
      "BrandLift helped us turn a complicated idea into a brand that people instantly understood. The difference was remarkable.",
    name: "Alex Morgan",
    role: "Founder, Northstar",
  },
  {
    quote:
      "They don't just make things look good. They understand the business behind the brand, and that changed the entire direction of our growth.",
    name: "Sarah Williams",
    role: "Marketing Director, Vanta",
  },
  {
    quote:
      "The team brought clarity, creativity, and momentum to every stage of the project. BrandLift became an extension of our team.",
    name: "Daniel Carter",
    role: "CEO, Lumio",
  },
];

const faqs = [
  {
    question: "What does BrandLift do?",
    answer:
      "BrandLift is a strategic creative partner helping ambitious businesses build stronger brands, better digital experiences, and sustainable growth.",
  },
  {
    question: "Do you work with startups and established companies?",
    answer:
      "Yes. We work with businesses at different stages, from early-stage companies building their first brand to established businesses looking to reposition and grow.",
  },
  {
    question: "Can you handle strategy, design, and development?",
    answer:
      "Absolutely. We can support the full journey from strategy and positioning through creative direction, UX/UI, web development, and growth marketing.",
  },
  {
    question: "How do projects typically start?",
    answer:
      "Every project begins with a discovery conversation. We understand your goals, challenges, audience, and timeline before recommending the right approach.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines depend on scope and complexity. Smaller engagements may take a few weeks, while larger branding and digital projects can span several months.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      {/* Announcement Bar */}
      <div className="border-b border-neutral-200 bg-neutral-950 px-4 py-3 text-center text-sm text-white">
        <div className="container">
          <span>
            Ready to build a brand that moves your business forward?
          </span>
          <Link
            href="#contact"
            className="ml-2 font-medium underline underline-offset-4"
          >
            Let&apos;s talk
          </Link>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/90 backdrop-blur-xl">
        <div className="container">
          <div className="flex h-20 items-center justify-between">
            <Link
              href="/"
              className="text-2xl font-bold tracking-[-0.05em]"
            >
              BrandLift<span className="text-neutral-400">.</span>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              <Link
                href="#about"
                className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              >
                About
              </Link>
              <Link
                href="#services"
                className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              >
                Services
              </Link>
              <Link
                href="#work"
                className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              >
                Work
              </Link>
              <Link
                href="#process"
                className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              >
                Process
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Button
                asChild
                className="hidden rounded-full px-6 sm:inline-flex"
              >
                <Link href="#contact">
                  Start a project
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="rounded-full lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="container">
          <div className="py-24 lg:py-36">
            <div className="max-w-5xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                  Strategy · Creativity · Growth
                </span>
              </div>

              <h1 className="max-w-6xl text-[clamp(3.5rem,8vw,8.25rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
                We build brands
                <br />
                <span className="text-neutral-400">that move.</span>
              </h1>

              <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <p className="max-w-xl text-lg leading-8 text-neutral-600 lg:text-xl">
                  BrandLift is a strategic creative partner helping ambitious
                  businesses turn ideas into distinctive brands, meaningful
                  experiences, and measurable growth.
                </p>

                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full px-8"
                >
                  <Link href="#contact">
                    Let&apos;s build something
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Decorative visual */}
          <div className="pb-8">
            <div className="relative h-[320px] overflow-hidden rounded-[2rem] bg-neutral-950 lg:h-[520px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-[420px] w-[420px] rounded-full border border-white/20 lg:h-[650px] lg:w-[650px]" />
                <div className="absolute h-[280px] w-[280px] rounded-full border border-white/20 lg:h-[450px] lg:w-[450px]" />
                <div className="absolute h-[140px] w-[140px] rounded-full bg-white lg:h-[220px] lg:w-[220px]" />
              </div>

              <div className="absolute bottom-6 left-6 text-sm text-white/60">
                Your next chapter starts here.
              </div>

              <div className="absolute right-6 top-6 text-sm text-white/60">
                BL / 01
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-b border-neutral-200">
        <div className="container">
          <div className="py-12">
            <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
              Trusted by ambitious teams
            </p>

            <div className="grid grid-cols-2 gap-8 text-center text-xl font-semibold text-neutral-400 md:grid-cols-5">
              <span>ACME</span>
              <span>NORTHSTAR</span>
              <span>LUMIO</span>
              <span>VANTA</span>
              <span>MONO</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-neutral-200">
        <div className="container">
          <div className="grid gap-16 py-24 lg:grid-cols-2 lg:py-36">
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                What we believe
              </p>

              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
                Great brands don&apos;t just get noticed. They get remembered.
              </h2>
            </div>

            <div className="flex flex-col justify-end">
              <p className="text-xl leading-9 text-neutral-600">
                In a world where everyone is competing for attention, being
                different isn&apos;t enough. Your brand needs clarity, character,
                and a reason for people to care.
              </p>

              <p className="mt-6 text-xl leading-9 text-neutral-600">
                We combine strategy, creativity, technology, and growth to create
                brands that are not only beautiful, but built to perform.
              </p>

              <Link
                href="#services"
                className="mt-8 inline-flex items-center gap-2 font-medium"
              >
                Explore what we do
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-neutral-950 text-white">
        <div className="container">
          <div className="py-24 lg:py-36">
            <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                  What we do
                </p>

                <h2 className="max-w-3xl text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                  Everything your brand needs to move forward.
                </h2>
              </div>

              <p className="max-w-md text-lg leading-8 text-white/50">
                One partner from first idea to final execution — and everything
                in between.
              </p>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {services.map((service) => (
                <div
                  key={service.number}
                  className="group grid gap-8 py-10 transition lg:grid-cols-[100px_1fr_1fr] lg:py-14"
                >
                  <span className="text-sm text-white/40">
                    {service.number}
                  </span>

                  <h3 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
                    {service.title}
                  </h3>

                  <div>
                    <p className="max-w-lg text-base leading-7 text-white/60">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why BrandLift */}
      <section>
        <div className="container">
          <div className="grid gap-16 py-24 lg:grid-cols-2 lg:py-36">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Why BrandLift
              </p>

              <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
                Strategy without creativity is invisible.
                <br />
                <span className="text-neutral-400">
                  Creativity without strategy is noise.
                </span>
              </h2>
            </div>

            <div className="space-y-6">
              {[
                "We think beyond the deliverable.",
                "We connect creative decisions to business outcomes.",
                "We build systems that scale with your brand.",
                "We collaborate like an extension of your team.",
              ].map((item, index) => (
                <div
                  key={item}
                  className="border-t border-neutral-200 py-8"
                >
                  <div className="flex gap-6">
                    <span className="text-sm text-neutral-400">
                      0{index + 1}
                    </span>

                    <div>
                      <h3 className="text-2xl font-medium tracking-tight">
                        {item}
                      </h3>
                      <p className="mt-4 max-w-lg leading-7 text-neutral-500">
                        We combine strategic thinking with thoughtful execution
                        to create work that has both meaning and momentum.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-y border-neutral-200 bg-neutral-50">
        <div className="container">
          <div className="py-24 lg:py-36">
            <div className="mb-20">
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Our process
              </p>

              <h2 className="max-w-3xl text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                Simple process.
                <br />
                Serious results.
              </h2>
            </div>

            <div className="grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-4">
              {process.map((item) => (
                <div
                  key={item.number}
                  className="bg-neutral-50 p-8 lg:p-10"
                >
                  <span className="text-sm text-neutral-400">
                    {item.number}
                  </span>

                  <h3 className="mt-20 text-3xl font-medium tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-7 text-neutral-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section>
        <div className="container">
          <div className="py-24 lg:py-32">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["120+", "Projects delivered"],
                ["32", "Brands launched"],
                ["14", "Markets reached"],
                ["4.8x", "Average growth impact"],
              ].map(([value, label]) => (
                <div key={label} className="border-t border-neutral-200 pt-6">
                  <div className="text-5xl font-semibold tracking-[-0.05em] md:text-6xl">
                    {value}
                  </div>
                  <p className="mt-3 text-neutral-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="work" className="bg-neutral-950 text-white">
        <div className="container">
          <div className="py-24 lg:py-36">
            <div className="mb-20 flex items-end justify-between gap-8">
              <div>
                <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                  Selected work
                </p>

                <h2 className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                  Work that works.
                </h2>
              </div>

              <Link
                href="/work"
                className="hidden items-center gap-2 text-sm md:flex"
              >
                View all work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {caseStudies.map((study) => (
                <Link
                  href="/work"
                  key={study.title}
                  className={`group flex min-h-[550px] flex-col justify-between rounded-3xl p-8 transition-transform hover:-translate-y-2 lg:p-10 ${study.className}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm opacity-60">
                      {study.category}
                    </span>
                    <ArrowUpRight className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-medium leading-tight tracking-[-0.03em]">
                      {study.title}
                    </h3>

                    <div className="mt-10 border-t border-current/20 pt-6">
                      <div className="text-5xl font-semibold tracking-[-0.05em]">
                        {study.result}
                      </div>
                      <div className="mt-2 text-sm opacity-60">
                        {study.resultLabel}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <div className="container">
          <div className="py-24 lg:py-36">
            <div className="mb-20">
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Client stories
              </p>

              <h2 className="max-w-3xl text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                Don&apos;t just take our word for it.
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-3xl border border-neutral-200 p-8 lg:p-10"
                >
                  <div className="mb-12 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>★</span>
                    ))}
                  </div>

                  <blockquote className="text-xl leading-8 tracking-tight">
                    &quot;{testimonial.quote}&quot;
                  </blockquote>

                  <div className="mt-10 border-t border-neutral-200 pt-6">
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="mt-1 text-sm text-neutral-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="container">
          <div className="grid gap-16 py-24 lg:grid-cols-2 lg:py-36">
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                FAQ
              </p>

              <h2 className="text-5xl font-semibold tracking-[-0.05em] md:text-6xl">
                Questions?
                <br />
                We have answers.
              </h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                >
                  <AccordionTrigger className="py-7 text-left text-lg hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-7 text-base leading-7 text-neutral-500">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="bg-neutral-950 text-white">
        <div className="container">
          <div className="py-28 lg:py-44">
            <div className="max-w-5xl">
              <p className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                Start something great
              </p>

              <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
                Ready to lift
                <br />
                your brand?
              </h2>

              <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full bg-white px-8 text-neutral-950 hover:bg-white/90"
                >
                  <Link href="mailto:hello@brandlift.com">
                    Start a conversation
                    <ArrowUpRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <span className="text-white/50">
                  hello@brandlift.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 text-white">
        <div className="container">
          <div className="border-t border-white/10 py-12">
            <div className="grid gap-12 lg:grid-cols-4">
              <div className="lg:col-span-2">
                <Link
                  href="/"
                  className="text-3xl font-bold tracking-[-0.05em]"
                >
                  BrandLift<span className="text-white/30">.</span>
                </Link>

                <p className="mt-6 max-w-sm leading-7 text-white/50">
                  Building brands, digital experiences, and growth systems for
                  ambitious businesses.
                </p>
              </div>

              <div>
                <p className="mb-5 text-sm text-white/40">Explore</p>
                <div className="flex flex-col gap-3">
                  <Link href="#about">About</Link>
                  <Link href="#services">Services</Link>
                  <Link href="#work">Work</Link>
                  <Link href="#process">Process</Link>
                </div>
              </div>

              <div>
                <p className="mb-5 text-sm text-white/40">Connect</p>
                <div className="flex flex-col gap-3">
                  <Link href="mailto:hello@brandlift.com">
                    Email
                  </Link>
                  <Link href="#">Instagram</Link>
                  <Link href="#">LinkedIn</Link>
                  <Link href="#">X / Twitter</Link>
                </div>
              </div>
            </div>

            <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
              <p>© 2026 BrandLift. All rights reserved.</p>

              <div className="flex gap-6">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}