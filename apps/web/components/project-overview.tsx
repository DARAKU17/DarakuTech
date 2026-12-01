import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Layers3,
  Shield,
  Terminal,
} from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { TechnologyTag } from "@/components/portfolio-ui"
import { ProjectGallery } from "@/components/project-gallery"
import { ThemeToggle } from "@/components/theme-toggle"
import { STATUS_LABEL, categoryBySlug } from "@/lib/projects"
import type { Project, ProjectStatus } from "@/lib/projects"

interface ProjectOverviewProps {
  project: Project
  categorySlug: string
}

const statusStyles: Record<ProjectStatus, string> = {
  planning: "border-silver/40 bg-silver/10 text-silver",
  development: "border-lilac/40 bg-lilac/10 text-lilac",
  active: "border-lilac/40 bg-lilac/10 text-lilac",
  maintenance: "border-violet/40 bg-violet/10 text-violet",
  archived: "border-mist/40 bg-mist/10 text-mist",
  completed: "border-success/40 bg-success/10 text-success",
}

export function ProjectOverview({ project, categorySlug }: ProjectOverviewProps) {
  const category = categoryBySlug[categorySlug]
  const status = STATUS_LABEL[project.status]
  const backHref = `/portfolio/tech/${categorySlug}`
  const heroImage = project.gallery.find((item) => !item.placeholder)
  const galleryItems = project.gallery.filter((item) => item !== heroImage)
  const hasFeatures = project.features.length > 0
  const technologyNumber = hasFeatures ? "05" : "04"
  const architectureNumber = hasFeatures ? "06" : "05"

  return (
    <main className="detail-page">
      <header className="portal-header project-overview-header">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>Daraku<span className="wordmark-light">Tech</span></span>
        </Link>
        <Link className="portal-back" href={backHref}>
          <ArrowLeft className="mr-2 inline size-4" aria-hidden="true" />
          {category?.name || "Tech Portfolio"}
        </Link>
        <ThemeToggle />
      </header>

      <div className="detail-content project-overview-content">
        <section className="relative overflow-hidden rounded-[28px] border border-border/60 bg-card/40 p-5 shadow-sm sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="relative grid items-center gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,.9fr)] lg:gap-14">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-lilac" />
                  {category?.name || "Technology"}
                </span>
                <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider", statusStyles[project.status])}>
                  <span className="size-1.5 rounded-full bg-current" />
                  {status.label}
                </span>
              </div>

              <p className="mb-3 text-[10px] font-mono uppercase tracking-[.22em] text-muted-foreground">
                Project / {project.categories.map((slug) => categoryBySlug[slug]?.name || slug).join(" · ")}
              </p>
              <h1 className="m-0 max-w-3xl font-heading text-[clamp(42px,7vw,82px)] font-semibold leading-[.94] tracking-[-.075em] text-foreground">
                {project.name}<span className="text-lilac">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                {project.short}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.github && <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <GitBranch className="size-4" /> Source code <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>}
                {project.liveDemo && <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/70 bg-background/60 px-5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Globe className="size-4" /> Live demo <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>}
              </div>

              <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/50 pt-5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                <span>{project.technologies.length} technologies</span>
                <span>{project.features.length} key features</span>
                <span>{project.gallery.filter((item) => !item.placeholder).length} documented visuals</span>
              </div>
            </div>

            <div className="relative mx-auto aspect-[4/3] w-full max-w-[600px] overflow-hidden rounded-2xl border border-border/60 bg-background/70 p-3 lg:aspect-square">
              {heroImage ? (
                <img src={heroImage.src} alt={heroImage.alt} className="size-full rounded-xl object-contain p-5 sm:p-8" decoding="async" />
              ) : (
                <div className="flex size-full flex-col items-center justify-center rounded-xl border border-dashed border-border/70 bg-card/40 p-8 text-center">
                  <span className="font-heading text-[clamp(90px,18vw,190px)] font-semibold leading-none tracking-[-.1em] text-primary/20" aria-hidden="true">
                    {project.name.slice(0, 1)}
                  </span>
                  <span className="mt-2 text-[10px] font-mono uppercase tracking-[.2em] text-muted-foreground">{project.name}</span>
                </div>
              )}
              {heroImage?.caption && <p className="absolute inset-x-3 bottom-3 rounded-b-xl bg-background/85 px-4 py-3 text-center text-[10px] text-muted-foreground backdrop-blur-sm">
                {heroImage.caption}
              </p>}
            </div>
          </div>
        </section>

        <nav className="my-8 flex gap-2 overflow-x-auto border-b border-border/50 pb-4" aria-label="On this page">
          <SectionLink href="#overview">Overview</SectionLink>
          <SectionLink href="#problem">Problem</SectionLink>
          <SectionLink href="#approach">Approach</SectionLink>
          {hasFeatures && <SectionLink href="#features">Features</SectionLink>}
          <SectionLink href="#technologies">Technology</SectionLink>
          {project.architecture && <SectionLink href="#architecture">Architecture</SectionLink>}
          {galleryItems.length > 0 && <SectionLink href="#gallery">Gallery</SectionLink>}
        </nav>

        <section id="overview" className="scroll-mt-8 border-b border-border/50 py-10 sm:py-14">
          <SectionHeading number="01" title="Overview" icon={FileText} />
          <p className="mt-6 max-w-4xl text-base leading-8 text-muted-foreground sm:text-lg">{project.overview}</p>
        </section>

        <div className="grid gap-5 border-b border-border/50 py-8 sm:grid-cols-2 sm:gap-8 sm:py-12">
          <section id="problem" className="scroll-mt-8 rounded-2xl border border-border/50 bg-card/30 p-5 sm:p-7">
            <SectionHeading number="02" title="The challenge" icon={AlertTriangle} />
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{project.problem}</p>
          </section>
          <section id="approach" className="scroll-mt-8 rounded-2xl border border-border/50 bg-card/30 p-5 sm:p-7">
            <SectionHeading number="03" title="Approach & implementation" icon={Terminal} />
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{project.approach}</p>
          </section>
        </div>

        {hasFeatures && <section id="features" className="scroll-mt-8 border-b border-border/50 py-10 sm:py-14">
          <SectionHeading number="04" title="Key features" icon={CheckCircle} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature) => <li key={feature} className="flex items-start gap-3 rounded-xl border border-border/50 bg-card/30 p-4 text-sm leading-6 text-muted-foreground transition-colors hover:border-primary/30">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Check className="size-3.5" /></span>
              {feature}
            </li>)}
          </ul>
        </section>}

        <section id="technologies" className="scroll-mt-8 border-b border-border/50 py-10 sm:py-14">
          <SectionHeading number={technologyNumber} title="Technology & tools" icon={Shield} />
          <p className="mt-3 max-w-2xl text-xs leading-6 text-muted-foreground">
            Technologies are marked as verified when repository evidence is available.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.technologies.map((tech) => <div key={tech.name} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-card/30 p-3 transition-colors hover:border-primary/30">
              <TechnologyTag label={tech.name} className="border-border/50 bg-border/30 text-silver" />
              <span className={cn("shrink-0 text-[9px] font-mono uppercase tracking-wider", tech.verified ? "text-lilac" : "text-muted-foreground")}>
                {tech.verified ? "Verified" : "Awaiting docs"}
              </span>
            </div>)}
          </div>
        </section>

        {project.architecture && <section id="architecture" className="scroll-mt-8 border-b border-border/50 py-10 sm:py-14">
          <SectionHeading number={architectureNumber} title="Architecture" icon={Layers3} />
          <div className="mt-6 rounded-2xl border border-border/50 bg-card/30 p-5 sm:p-7">
            <p className="max-w-4xl text-sm leading-7 text-muted-foreground">{project.architecture}</p>
          </div>
        </section>}

        {galleryItems.length > 0 && <div id="gallery" className="scroll-mt-8 pt-10 sm:pt-14">
          <ProjectGallery items={galleryItems} columns={2} />
        </div>}

        <div className="mt-10 flex flex-col gap-4 border-t border-border/50 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <Link href={backHref} className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="size-4" /> Back to {category?.name || "Tech Portfolio"}
          </Link>
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">DarakuTech / {project.name}</span>
        </div>
      </div>

      <footer className="site-footer">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>Daraku<span className="wordmark-light">Tech</span></span>
        </Link>
        <span>BUILT WITH CURIOSITY. POWERED BY POSSIBILITY.</span>
        <Link href="/portfolio">ALL WORLDS ↗</Link>
      </footer>
    </main>
  )
}

function SectionLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="shrink-0 rounded-full border border-border/50 bg-card/30 px-3.5 py-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    {children}
  </a>
}

function SectionHeading({
  number,
  title,
  icon: Icon,
}: {
  number: string
  title: string
  icon: typeof FileText
}) {
  return <div className="flex items-center gap-3">
    <span className="text-[10px] font-mono tracking-wider text-primary/80">{number}</span>
    <span className="grid size-9 place-items-center rounded-xl border border-primary/20 bg-primary/5 text-primary">
      <Icon className="size-4" aria-hidden="true" />
    </span>
    <h2 className="m-0 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
  </div>
}
