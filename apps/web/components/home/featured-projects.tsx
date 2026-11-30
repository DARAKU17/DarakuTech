"use client"

import Link from "next/link"
import { ProjectCard } from "@/components/project-card"
import { projectBySlug } from "@/lib/projects"
import { SectionWrapper, SectionHead } from "@/components/home/section"

const FEATURED_SLUGS = [
  "campushive",
  "nexwad",
  "astroneural",
  "astinel",
  "kaizen",
  "aquasafe-backend",
  "studygee",
]

export function FeaturedProjects() {
  const featured = FEATURED_SLUGS
    .map((slug) => projectBySlug[slug])
    .filter((p): p is (typeof p) => Boolean(p))

  return (
    <SectionWrapper id="featured" variant="raised">
      <SectionHead
        kicker="portfolio"
        title="Featured<span> projects.</span>"
        description={
          "A selection of systems I've built — from learning platforms and AI " +
          "experiments to social and aquaculture infrastructure."
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {featured.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            categorySlug={project.categories[0]}
            className="min-h-[340px]"
          />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/portfolio/tech"
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/50 px-5 py-2 text-[10px] font-mono font-medium text-muted-foreground transition-all hover:border-primary/40 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        >
          Explore all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
    </SectionWrapper>
  )
}
