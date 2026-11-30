"use client"

import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Link as LinkIcon,
  Shield,
  Terminal,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { TechnologyTag } from "@/components/portfolio-ui"
import { ProjectGallery } from "@/components/project-gallery"
import { ThemeToggle } from "@/components/theme-toggle"
import { Project, STATUS_LABEL, categoryBySlug } from "@/lib/projects"

interface ProjectOverviewProps {
  project: Project
  categorySlug: string
}

export function ProjectOverview({
  project,
  categorySlug,
}: ProjectOverviewProps) {
  const router = useRouter()
  const category = categoryBySlug[categorySlug]
  const status = STATUS_LABEL[project.status]
  const backHref = `/portfolio/tech/${categorySlug}`
  const logo = project.gallery.find((item) => !item.placeholder)
  const galleryItems = project.gallery.filter((item) => item !== logo)

  return (
    <main className="detail-page">
      <header className="portal-header project-overview-header">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>
            Daraku<span className="wordmark-light">Tech</span>
          </span>
        </Link>
        <Link className="portal-back" href={backHref}>
          <span aria-hidden="true">←</span> Back to {category?.name || "Category"}
        </Link>
        <ThemeToggle />
      </header>

      <section className="detail-content project-overview-content">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={cn(
                  "inline-flex h-6 w-6 items-center justify-center rounded-full border",
                  "border-border/50 bg-border/30",
                  `text-${status.color.split('/')[0] === 'text' ? status.color : 'text-lilac'}`,
                )}
              >
                <span className="text-[9px]">{project.tags[0]?.charAt(0) || "•"}</span>
              </span>
              <span className="text-[10px] font-mono text-muted-foreground tracking-wider uppercase">
                {project.categories.join(" · ")}
              </span>
            </div>
            <h1 className="mb-2 text-[clamp(40px,7vw,72px)] font-heading font-semibold tracking-tight text-foreground">
              {project.name}
            </h1>
            {logo && (
              <div className="mb-6 aspect-square w-full max-w-[560px] overflow-hidden rounded-xl border border-border/50 bg-card/40">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-full w-full object-contain p-8"
                  decoding="async"
                />
              </div>
            )}
            <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl">
              {project.short}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] font-medium transition-all hover:border-primary/50 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
              aria-label={`View ${project.name} on GitHub`}
            >
              <GitBranch className="size-4" /> View on GitHub
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] font-medium transition-all hover:border-primary/50 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                aria-label={`View ${project.name} live demo`}
              >
                <Globe className="size-4" /> Live Demo
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] font-medium transition-all hover:border-primary/50 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
              aria-label="Go back"
            >
              <LinkIcon className="size-4" /> Back
            </button>
          </div>
        </div>

        <div className="mb-10 border border-border/60 rounded-xl bg-card/40 p-1">
          <div className="grid gap-4 p-4 sm:p-6">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-semibold tracking-wider text-lilac uppercase">
                Status
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-medium",
                  status.color === "text-primary"
                    ? "border-lilac/40 bg-lilac/10 text-lilac"
                    : status.color === "text-secondary"
                    ? "border-silver/40 bg-silver/10 text-silver"
                    : "border-mist/40 bg-mist/10 text-mist",
                )}
                style={{
                  borderColor:
                    status.color === "text-primary"
                      ? "rgba(182,156,255,0.4)"
                      : status.color === "text-secondary"
                      ? "rgba(168,160,181,0.4)"
                      : "rgba(234,229,245,0.4)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor:
                      status.color === "text-primary"
                        ? "var(--dt-lilac)"
                        : status.color === "text-secondary"
                        ? "var(--dt-silver)"
                        : "var(--dt-mist)",
                  }}
                />
                {status.label}
              </span>
            </div>

            <div className="flex flex-col gap-1 border-l border-border/40 pl-4">
              <span className="text-[9px] font-semibold tracking-wider text-lilac uppercase">
                Categories
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <TechnologyTag
                    key={cat}
                    label={cat}
                    className="border-border/50 bg-border/30 text-silver"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Overview / Purpose */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="size-5 text-lilac" />
            <h2 className="text-xl font-heading font-semibold tracking-tight text-foreground">
              Overview
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground max-w-3xl">{project.overview}</p>
        </section>

        {/* Problem */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="size-5 text-lilac" />
            <h2 className="text-xl font-heading font-semibold tracking-tight text-foreground">
              Problem Being Addressed
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground max-w-3xl">
            {project.problem}
          </p>
        </section>

        {/* Approach */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="size-5 text-lilac" />
            <h2 className="text-xl font-heading font-semibold tracking-tight text-foreground">
              Approach & Implementation
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground max-w-3xl">
            {project.approach}
          </p>
        </section>

        {/* Features */}
        {project.features.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="size-5 text-lilac" />
              <h2 className="text-xl font-heading font-semibold tracking-tight text-foreground">
                Key Features
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 p-4 rounded-lg border border-border/40 bg-card/30"
                >
                  <CheckCircle className="size-4 shrink-0 text-lilac" />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Technologies */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="size-5 text-lilac" />
            <h2 className="text-xl font-heading font-semibold tracking-tight text-foreground">
              Technologies & Tools
            </h2>
          </div>
          <p className="mb-4 text-xs text-muted-foreground max-w-3xl">
            Tags verified against the repository where source is accessible.
            Unverified entries are marked accordingly.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.technologies.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-card/30 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <TechnologyTag
                    label={tech.name}
                    className="border-border/50 bg-border/30 text-silver"
                  />
                  {tech.verified ? (
                    <span className="text-[9px] text-lilac">
                      verified
                    </span>
                  ) : (
                    <span className="text-[9px] text-muted-foreground">
                      awaiting docs
                    </span>
                  )}
                </div>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: tech.verified
                      ? "var(--dt-lilac)"
                      : "var(--dt-silver)",
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        {project.architecture && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <LayersIcon className="size-5 text-lilac" />
              <h2 className="text-xl font-heading font-semibold tracking-tight text-foreground">
                Architecture
              </h2>
            </div>
            <div className="rounded-lg border border-border/40 bg-card/30 p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.architecture}
              </p>
            </div>
          </section>
        )}

        {/* Gallery */}
        <ProjectGallery items={galleryItems} columns={2} />

        {/* GitHub / Live Demo card */}
        <section className="mb-10">
          <div className="rounded-xl border border-border/60 bg-gradient-to-b from-surface/70 to-surface/50 p-6">
            <h3 className="mb-3 text-lg font-heading font-semibold text-foreground">
              Repository
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="flex items-center gap-3">
                <GitBranch className="size-5 text-lilac" />
                <div>
                  <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    GitHub Source
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-foreground hover:text-lilac transition-colors"
                  >
                    {project.github}
                  </a>
                </div>
              </div>
              {project.liveDemo && (
                <div className="flex items-center gap-3">
                  <Globe className="size-5 text-lilac" />
                  <div>
                    <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                      Live Demo
                    </div>
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-foreground hover:text-lilac transition-colors"
                    >
                      {project.liveDemo}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="mt-12 flex items-center justify-between border-t border-border/40 pt-8">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-[10px] font-mono text-lilac hover:text-lilac transition-colors"
          >
            <span aria-hidden="true">←</span> Back to {category?.name}
          </Link>
          <span className="text-[9px] text-muted-foreground">
            DarakuTech · {project.name}
          </span>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>
            Daraku<span className="wordmark-light">Tech</span>
          </span>
        </Link>
        <span>BUILT WITH CURIOSITY. POWERED BY POSSIBILITY.</span>
        <Link href="/portfolio">ALL WORLDS ↗</Link>
      </footer>
    </main>
  )
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}
