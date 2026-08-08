import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Gem,
  Globe,
  HeartHandshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const timeline = [
  {
    year: "2020",
    title: "BrandLift was founded",
    description:
      "Started with a simple vision of helping businesses build meaningful brands that stand apart.",
  },
  {
    year: "2021",
    title: "First 20 clients",
    description:
      "Expanded from branding into complete digital experience and website design.",
  },
  {
    year: "2022",
    title: "Creative Expansion",
    description:
      "Added UI/UX, development, and marketing specialists to become a full-service partner.",
  },
  {
    year: "2023",
    title: "Growth Division",
    description:
      "Introduced SEO, paid media, analytics, and CRO services.",
  },
  {
    year: "Today",
    title: "Scaling Brands Worldwide",
    description:
      "Helping ambitious businesses grow through strategy, creativity, and technology.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "Honest advice, transparent communication, and long-term relationships over short-term wins.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace curiosity and challenge assumptions to uncover better solutions.",
  },
  {
    icon: Users2,
    title: "Collaboration",
    description:
      "Great work happens when clients become partners throughout the process.",
  },
  {
    icon: Gem,
    title: "Excellence",
    description:
      "Every interaction, every pixel, and every strategy deserves exceptional attention.",
  },
  {
    icon: Globe,
    title: "Global Thinking",
    description:
      "Designing brands ready to compete in an increasingly connected world.",
  },
  {
    icon: TrendingUp,
    title: "Growth Mindset",
    description:
      "Continuous learning and improvement are built into everything we create.",
  },
];

const process = [
  {
    icon: Compass,
    title: "Discovery",
    description:
      "Understanding your business, customers, competitors, and opportunities.",
  },
  {
    icon: Target,
    title: "Strategy",
    description:
      "Creating a roadmap that aligns business goals with creative direction.",
  },
  {
    icon: Sparkles,
    title: "Build",
    description:
      "Designing and developing experiences people genuinely enjoy using.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description:
      "Deploying confidently with testing, optimization, and quality assurance.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description:
      "Helping brands continuously improve through insights and iteration.",
  },
];

const stats = [
  {
    number: "120+",
    label: "Projects Delivered",
  },
  {
    number: "40+",
    label: "Brands Built",
  },
  {
    number: "15+",
    label: "Industries",
  },
  {
    number: "98%",
    label: "Client Satisfaction",
  },
];

const team = [
  {
    name: "Alex Carter",
    role: "Founder & Creative Director",
    image: "/images/team/team_a.png",
  },
  {
    name: "Emily Parker",
    role: "Strategy Lead",
    image: "/images/team/team_a.png",
  },
  {
    name: "Daniel Brooks",
    role: "Technical Director",
    image: "/images/team/team_a.png",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-neutral-950">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,.04),transparent_40%)]" />

        <div className="container">
          <div className="py-24 lg:py-36">
            <Badge
              variant="outline"
              className="rounded-full px-5 py-2 text-sm font-medium uppercase tracking-[0.2em]"
            >
              About BrandLift
            </Badge>

            <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
              <div>
                <h1 className="max-w-5xl text-[clamp(3.5rem,8vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
                  BrandLift
                  <br />
                  isn't just
                  <br />
                  <span className="text-neutral-400">another agency.</span>
                </h1>

                <p className="mt-10 max-w-2xl text-lg leading-8 text-neutral-600 lg:text-xl">
                  We're strategists, designers, developers, and marketers
                  united by one goal—helping ambitious companies build brands
                  that people remember and businesses that continue growing.
                </p>

                <div className="mt-12 flex flex-wrap gap-5">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 rounded-full px-8"
                  >
                    <Link href="/contact">
                      Start Your Project
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-14 rounded-full px-8"
                  >
                    <Link href="/services">
                      Our Services
                      <ArrowUpRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div>
                <div className="relative h-full min-h-100 overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-950 lg:min-h-125">
                  <div className="absolute left-1/2 top-1/2 h-112.5 w-112.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 lg:h-125 lg:w-125" />
                  <div className="absolute left-1/2 top-1/2 h-70 w-70 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 lg:h-80 lg:w-[320px]" />
                  <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white lg:h-36 lg:w-36" />

                  <div className="absolute bottom-8 left-8">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                      Since 2020
                    </p>

                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white">
                      Building Brands
                      <br />
                      That Move.
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 lg:py-36">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Our Story
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl lg:text-7xl">
                Great brands
                <br />
                aren't built
                <br />
                <span className="text-neutral-400">by accident.</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-neutral-600 lg:space-y-8 lg:text-xl lg:leading-9">
              <p>
                BrandLift started with a simple belief: businesses deserve more
                than beautiful visuals. They deserve brands with purpose,
                direction, and measurable impact.
              </p>

              <p>
                Over the years we've evolved into a multidisciplinary creative
                studio bringing together branding, digital experiences,
                development, and marketing under one roof.
              </p>

              <p>
                Every project begins with curiosity and ends with a solution
                designed to create meaningful business growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-24 lg:py-36">
        <div className="container">
          <div className="mb-20">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              Journey
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
              Our evolution.
            </h2>
          </div>

          <div className="space-y-10 lg:space-y-12">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="grid gap-6 border-l-2 border-neutral-300 pl-6 sm:pl-8 lg:grid-cols-[180px_1fr] lg:gap-8"
              >
                <div>
                  <span className="text-3xl font-semibold tracking-tight">
                    {item.year}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600 lg:text-lg lg:leading-8">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 lg:py-36">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="rounded-[2rem] border-0 bg-neutral-950 text-white">
              <CardContent className="p-8 lg:p-12">
                <HeartHandshake className="h-10 w-10" />

                <h3 className="mt-8 text-3xl font-semibold tracking-tight md:text-5xl lg:mt-12">
                  Our Mission
                </h3>

                <p className="mt-6 text-base leading-7 text-white/70 lg:mt-8 lg:text-lg lg:leading-9">
                  To empower ambitious businesses through thoughtful strategy,
                  exceptional design, and scalable digital experiences that
                  create long-term success.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border border-neutral-200">
              <CardContent className="p-8 lg:p-12">
                <Rocket className="h-10 w-10 text-neutral-900" />

                <h3 className="mt-8 text-3xl font-semibold tracking-tight md:text-5xl lg:mt-12">
                  Our Vision
                </h3>

                <p className="mt-6 text-base leading-7 text-neutral-600 lg:mt-8 lg:text-lg lg:leading-9">
                  To become the trusted creative and technology partner for
                  businesses that aspire to build meaningful brands and industry
                  leading digital experiences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-24 lg:py-36">
        <div className="container">
          <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Core Values
              </p>

              <h2 className="max-w-3xl text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
                Principles that guide every decision we make.
              </h2>
            </div>

            <p className="max-w-md text-lg leading-8 text-neutral-600">
              These values shape how we collaborate, create, and build
              long-lasting partnerships with every client.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <Card
                  key={value.title}
                  className="group rounded-[2rem] border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-neutral-900"
                >
                  <CardContent className="p-8 lg:p-10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-950 text-white transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-8 text-2xl font-semibold tracking-tight md:text-3xl md:mt-10">
                      {value.title}
                    </h3>

                    <p className="mt-4 leading-7 text-neutral-600 md:mt-5 lg:leading-8">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 lg:py-36">
        <div className="container">
          <div className="mb-20 text-center">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              Our Process
            </p>

            <h2 className="max-w-3xl mx-auto text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
              From first conversation
              <br />
              to long-term growth.
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-neutral-600">
              Every successful partnership follows a structured process
              focused on clarity, collaboration, and measurable outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative bg-white p-8 lg:p-10"
                >
                  {index !== process.length - 1 && (
                    <div className="absolute right-0 top-12 hidden h-px w-10 bg-neutral-300 lg:block" />
                  )}

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-neutral-400 md:mt-10 md:tracking-[0.25em]">
                    0{index + 1}
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-neutral-600 md:mt-5 lg:leading-8">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="overflow-hidden bg-neutral-950 py-24 text-white lg:py-36">
        <div className="container">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                Why Choose Us
              </p>

              <h2 className="text-4xl font-semibold leading-[0.95] tracking-tighter md:text-6xl lg:text-7xl">
                Strategy.
                <br />
                Creativity.
                <br />
                Technology.
                <br />
                <span className="text-white/40">Growth.</span>
              </h2>

              <p className="mt-8 max-w-md text-lg leading-8 text-white/60 md:mt-10 lg:leading-9">
                We don't simply deliver projects.
                We build long-term partnerships that help ambitious businesses
                grow with confidence.
              </p>
            </div>

            <div>
              <div className="grid gap-6 sm:grid-cols-2">
                {stats.map((stat) => (
                  <Card
                    key={stat.label}
                    className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur"
                  >
                    <CardContent className="p-8 lg:p-10">
                      <div className="text-5xl font-semibold tracking-tighter md:text-6xl">
                        {stat.number}
                      </div>

                      <div className="mt-3 text-sm text-white/60 md:text-base">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Separator className="my-10 bg-white/10 lg:my-14" />

              <div className="grid gap-6 md:grid-cols-2">
                {[
                  "Strategy-first approach",
                  "Dedicated project team",
                  "Modern technology stack",
                  "Transparent communication",
                  "Long-term partnerships",
                  "Performance-driven mindset",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-950 shrink-0">
                      <Check className="h-4 w-4" />
                    </div>

                    <span className="text-base text-white/80 md:text-lg">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 lg:py-36">
        <div className="container">
          <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Leadership
              </p>

              <h2 className="text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
                Meet the people
                <br />
                behind BrandLift.
              </h2>
            </div>

            <p className="max-w-md text-lg leading-8 text-neutral-600">
              A multidisciplinary team of strategists, designers,
              developers and marketers committed to helping ambitious
              businesses grow.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {team.map((member) => (
              <Card
                key={member.name}
                className="group overflow-hidden rounded-[2rem] border-0 bg-neutral-100"
              >
                <div className="relative aspect-4/5 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute bottom-8 left-8">
                    <h3 className="text-2xl font-semibold text-white md:text-3xl">
                      {member.name}
                    </h3>

                    <p className="mt-2 text-sm text-white/70 md:text-base">
                      {member.role}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-neutral-950 py-28 text-white lg:py-44">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-225 w-225 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
          <div className="absolute left-1/2 top-1/2 h-162.5 w-162.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
          <div className="absolute left-1/2 top-1/2 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
        </div>

        <div className="container">
          <div className="relative max-w-5xl">
            <p className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
              Ready to start?
            </p>

            <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              Let's build
              <br />
              something
              <br />
              together.
            </h2>

            <p className="mt-10 max-w-2xl text-lg leading-8 text-white/60 lg:text-xl lg:leading-9">
              Whether you're launching a new company,
              refreshing your identity,
              or building your next digital experience,
              we'd love to hear your story.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-full bg-white px-8 text-neutral-950 hover:bg-white/90"
              >
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-white/20 bg-transparent px-8 text-white hover:bg-white hover:text-neutral-950"
              >
                <Link href="/services">
                  Explore Services
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-20 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3 lg:mt-28">
            <div>
              <div className="text-4xl font-semibold md:text-5xl">
                120+
              </div>

              <p className="mt-2 text-sm text-white/50 md:text-base">
                Successful Projects
              </p>
            </div>

            <div>
              <div className="text-4xl font-semibold md:text-5xl">
                98%
              </div>

              <p className="mt-2 text-sm text-white/50 md:text-base">
                Client Satisfaction
              </p>
            </div>

            <div>
              <div className="text-4xl font-semibold md:text-5xl">
                15+
              </div>

              <p className="mt-2 text-sm text-white/50 md:text-base">
                Industries Served
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}