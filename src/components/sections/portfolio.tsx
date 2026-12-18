"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Reveal, SectionHeading } from "@/components/reveal";

const TAGS = ["All", "Web", "Design", "Branding", "Automation"] as const;
type Tag = (typeof TAGS)[number];

type Project = {
  title: string;
  kicker: string;
  summary: string;
  tags: Tag[];
  images?: string[];
  details: { challenge: string; solution: string; impact: string };
  stack: string[];
  year?: string;
  client: string;
  outcome?: string;
  url?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Ecowood Creations",
    kicker: "WordPress website",
    summary:
      "Site and shop for a Nairobi timber merchant — rescued hardwood, one-off pieces, and a way for trade clients to enquire.",
    tags: ["Web", "Design"],
    stack: ["WordPress", "WooCommerce"],
    images: ["/projects/ecowood.jpg"],
    client: "Ecowood Creations",
    url: "https://ecowoodcreationsltd.com/",
    details: {
      challenge:
        "The studio needed one place for timber supply, finished pieces, and a shop people could actually use.",
      solution:
        "A WordPress site with the workshop story, product categories, and a shop for boards, bowls, and one-off work.",
      impact:
        "Buyers and trade clients can see the material, the process, and how to order from Nairobi.",
    },
  },
  {
    title: "Salma Samu",
    kicker: "WordPress website",
    summary: "Beauty brand site — identity carried through to a public WordPress presence.",
    tags: ["Web", "Branding", "Design"],
    stack: ["WordPress", "Brand Identity", "Graphic Design"],
    year: "2023",
    client: "Salma Samu",
    url: "https://salmasamu.com/",
    details: {
      challenge: "A new beauty brand needed a public site that matched the identity, not a generic storefront.",
      solution: "Brand direction carried into a WordPress website for the product line.",
      impact: "The brand has a single address for the work, instead of living only in print and social posts.",
    },
  },
  {
    title: "Ohana Swimwear",
    kicker: "WordPress website",
    summary:
      "Shop for a Kenyan swimwear label — women, men, kids, and modest collections, with worldwide shipping.",
    tags: ["Web", "Design"],
    stack: ["WordPress", "WooCommerce"],
    images: ["/projects/ohana.jpg"],
    client: "Ohana Family Wear",
    url: "https://ohanaswimwear.com/",
    details: {
      challenge:
        "The label needed a shop that could carry several collections without burying the modest and kids ranges.",
      solution:
        "A WordPress shop organised by who it is for, with collection stories and a direct path to checkout.",
      impact: "Customers can browse the range and buy, including from outside Kenya.",
    },
  },
  {
    title: "Cerny Bureau",
    kicker: "WordPress website",
    summary:
      "Public site for a logistics firm — transport, warehousing, and freight — with the corporate identity behind it.",
    tags: ["Web", "Branding", "Design"],
    stack: ["WordPress", "Brand Identity", "Graphic Design"],
    images: ["/projects/cerny.jpg"],
    year: "2023",
    client: "Cerny Bureau Enterprises",
    url: "https://www.cernybureau.com/",
    details: {
      challenge: "The firm needed a serious public site for supply-chain services, not only printed collateral.",
      solution: "Corporate identity extended into a WordPress site covering transport, warehousing, and freight.",
      impact: "Prospects can read the services, the locations, and how to get in touch.",
    },
  },
  {
    title: "Dry Associates",
    kicker: "WordPress website",
    summary:
      "Public site for the investment bank — private wealth, corporate finance, products, and company news.",
    tags: ["Web"],
    stack: ["WordPress"],
    images: ["/projects/dry-web.jpg"],
    client: "Dry Associates Investment Bank",
    url: "https://www.dryassociates.com/",
    details: {
      challenge: "The bank’s public site had to explain regulated services clearly to private and corporate clients.",
      solution:
        "A WordPress site organised around private wealth, corporate finance, investment products, and news.",
      impact: "Clients and prospects have a current public reference for the firm and its services.",
    },
  },
  {
    title: "Dry Associates CDS System",
    kicker: "Internal operations software",
    summary:
      "Trading workflow system that connected prospecting, administration, and settlement into one operational flow.",
    tags: ["Web", "Automation"],
    stack: ["Python", "Django", "PostgreSQL", "REST APIs"],
    year: "2024",
    client: "Dry Associates Investment Bank",
    outcome: "60% less processing time",
    details: {
      challenge: "Manual CDS trading processes were slow, error-prone, and lacked a reliable audit trail.",
      solution: "A web-based operations system with automated workflows, real-time processing, and compliance tracking.",
      impact:
        "Processing time dropped by 60%, manual errors were removed from the core path, and reporting became consistent.",
    },
  },
  {
    title: "Bush Bristles",
    kicker: "Studio",
    summary: "Creative technology studio for branding, websites, and digital systems.",
    tags: ["Branding", "Web"],
    stack: ["Brand Strategy", "WordPress", "Graphic Design"],
    year: "2024",
    client: "Bush Bristles",
    outcome: "15+ client projects",
    details: {
      challenge: "Clients were splitting creative work and technical work across different people.",
      solution: "A studio that delivers brand, websites, and systems from one place.",
      impact: "15+ projects delivered across both sides of the work.",
    },
  },
  {
    title: "Infrastructure Automation",
    kicker: "ICT operations",
    summary: "Backup and monitoring automation that took routine maintenance off the critical path.",
    tags: ["Automation"],
    stack: ["PowerShell", "Python", "Veeam", "Zabbix"],
    year: "2022",
    client: "Dry Associates",
    outcome: "75% fewer manual tasks",
    details: {
      challenge: "Manual backups, monitoring, and reporting were consuming the IT team's week.",
      solution: "Automated backup, monitoring, and reporting across the environment.",
      impact: "Manual task time dropped by 75%, with 99.8% uptime through automated watch.",
    },
  },
];

function hostLabel(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-foreground/[0.02] transition-transform duration-300 md:hover:-translate-y-1">
      <Dialog>
        <DialogTrigger asChild>
          <button type="button" className="group flex flex-1 flex-col text-left">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
              {project.images?.[0] ? (
                <Image
                  src={project.images[0]}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#1c1916] via-[#111] to-[color:var(--accent)]/35">
                  {project.url ? (
                    <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.2em] text-white/60">
                      {hostLabel(project.url)}
                    </span>
                  ) : null}
                </div>
              )}
              <div className="absolute left-4 top-4">
                <span className="rounded-full bg-background/85 px-2.5 py-1 font-mono text-[11px] text-foreground/70 backdrop-blur">
                  {number}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col space-y-4 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-foreground/45">{project.kicker}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {project.title}
                  </h3>
                </div>
                {project.year ? (
                  <span className="shrink-0 pt-1 text-xs text-foreground/40">{project.year}</span>
                ) : null}
              </div>

              <p className="text-[15px] leading-relaxed text-foreground/65">{project.summary}</p>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-foreground/10 px-3 py-1 text-xs text-foreground/60"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 pt-1">
                {project.outcome ? (
                  <span className="text-sm font-medium text-[color:var(--accent)]">{project.outcome}</span>
                ) : (
                  <span />
                )}
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
                  Read the brief
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </button>
        </DialogTrigger>

        <DialogContent className="max-h-[90dvh] w-[min(96vw,920px)] overflow-y-auto rounded-2xl p-5 sm:p-8">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-semibold tracking-tight">
              {project.title}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-foreground/50">
            {project.client}
            {project.year ? ` · ${project.year}` : ""}
          </p>

          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 items-center gap-1.5 rounded-full bg-foreground px-5 text-sm font-medium text-background"
            >
              Visit {hostLabel(project.url)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}

          {project.images?.length ? (
            <Carousel className="mt-4">
              <CarouselContent>
                {project.images.map((src, idx) => (
                  <CarouselItem key={src}>
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-foreground/5">
                      <Image
                        src={src}
                        alt={`${project.title} ${idx + 1}`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {project.images.length > 1 && (
                <>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </>
              )}
            </Carousel>
          ) : null}

          <div className="mt-6 grid gap-5">
            {[
              { label: "Challenge", body: project.details.challenge },
              { label: "Solution", body: project.details.solution },
              { label: "Impact", body: project.details.impact },
            ].map((block) => (
              <div key={block.label}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-foreground/40">{block.label}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/75">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-foreground/10 px-3 py-1 text-xs text-foreground/60"
              >
                {item}
              </span>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {project.url ? (
        <div className="border-t border-foreground/10 px-5 py-3 sm:px-6">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-[color:var(--accent)]"
          >
            {hostLabel(project.url)}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </article>
  );
}

export function PortfolioSection() {
  const [active, setActive] = useState<Tag>("All");
  const visible = PROJECTS.filter((project) => active === "All" || project.tags.includes(active));

  return (
    <section id="work" className="relative py-20 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Websites and systems that are in use."
          description="WordPress sites for businesses, plus the software and ICT work that never had a public URL."
        />

        <Reveal delay={0.1} className="mt-10">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActive(tag)}
                className={`h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${
                  active === tag
                    ? "bg-foreground text-background"
                    : "border border-foreground/12 text-foreground/65 hover:border-foreground/30"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="h-full"
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
