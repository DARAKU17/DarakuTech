"use client"

import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"
import Link from "next/link"
import { TechnologyTag, useReducedMotion } from "@/components/portfolio-ui"
import { motion } from "motion/react"
import { Project } from "@/lib/projects"
import { STATUS_LABEL } from "@/lib/projects"

interface ProjectCardProps {
  project: Project
  categorySlug: string
  className?: string
}

export function ProjectCard({
  project,
  categorySlug,
  className,
}: ProjectCardProps) {
  const reduced = useReducedMotion()
  const status = STATUS_LABEL[project.status]
  const image = project.gallery.find((item) => !item.placeholder)

  return (
    <Link
      href={`/portfolio/tech/${categorySlug}/${project.slug}`}
      className={cn(
        "group relative flex flex-col min-h-[320px] overflow-hidden rounded-xl border border-border/50 bg-gradient-to-b from-surface/60 to-surface/30 p-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 hover:border-primary/50 hover:bg-gradient-to-b hover:from-surface/80 hover:to-surface/50",
        className,
      )}
    >
      <div className="relative aspect-square w-full items-end justify-between rounded-lg border border-border/40 bg-border/30 p-1 mb-4 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {image ? (
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-border/50 bg-gradient-to-b from-border/30 to-transparent">
              <span className="text-2xl text-border/40">{project.icon}</span>
            </div>
          )}
        </div>
        <div className="absolute top-2 right-2 flex h-6 items-center rounded-full border border-border/60 bg-surface/80 px-2 py-0.5 text-[9px] font-medium text-muted-foreground backdrop-blur-sm">
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="mr-1 last:mr-0">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="mb-1 text-lg font-heading font-semibold tracking-tight text-foreground group-hover:text-lilac transition-colors">
            {project.name}
          </h3>
          {project.collaboration && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-lilac/50 bg-lilac/15 px-2.5 py-1 text-[10px] font-mono font-medium text-lilac">
              Collaboration · {project.collaboration}
            </span>
          )}
        </div>
        <p className="mb-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.short}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.slice(0, 4).map((tag) => (
            <TechnologyTag key={tag} label={tag} size="sm" />
          ))}
        </div>
      </div>

      <div className="mt-auto pt-3 border-t border-border/40 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-medium border-transparent"
            style={{
              borderColor:
                status.color === "text-primary"
                  ? "rgba(182,156,255,0.4)"
                  : status.color === "text-secondary"
                  ? "rgba(168,160,181,0.4)"
                  : "rgba(234,229,245,0.4)",
              color:
                status.color === "text-primary"
                  ? "var(--dt-lilac)"
                  : status.color === "text-secondary"
                  ? "var(--dt-silver)"
                  : "var(--dt-mist)",
            }}
          >
            {status.label}
          </span>
        </div>
        <motion.span
          initial={reduced ? false : { opacity: 0, x: -6 }}
          animate={reduced ? {} : { opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.2 }}
          className="flex items-center gap-1 text-[9px] text-muted-foreground group-hover:text-lilac transition-colors"
        >
          <ChevronRight className="size-3.5" /> Overview
        </motion.span>
      </div>
    </Link>
  )
}