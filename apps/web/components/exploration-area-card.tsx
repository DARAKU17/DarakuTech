"use client"

import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useReducedMotion } from "@/components/portfolio-ui"
import { motion } from "motion/react"
import { Area } from "@/lib/projects"

const ICON_MAP: Record<string, string> = {
  Brain: "🧠",
  Code2: "💻",
  Robot: "🤖",
}

interface ExplorationAreaCardProps {
  area: Area
  className?: string
}

export function ExplorationAreaCard({
  area,
  className,
}: ExplorationAreaCardProps) {
  const reduced = useReducedMotion()
  const icon = ICON_MAP[area.icon] || "◆"

  return (
    <Link
      href={area.route}
      className={cn(
        "group relative flex flex-col justify-between min-h-[360px] rounded-2xl border border-border/60 bg-gradient-to-b from-surface/70 to-surface/40 p-8 shadow-lg transition-all duration-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30 focus-visible:ring-offset-2 hover:border-primary/60 hover:bg-gradient-to-b hover:from-surface/90 hover:to-surface/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(182,156,255,0.25)]",
        className,
      )}
    >
      <div className="relative z-10">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-border/50 bg-surface/80 text-4xl">
          {icon}
        </div>
        <h2 className="mb-2 text-2xl font-heading font-semibold tracking-tight text-foreground group-hover:text-lilac transition-colors">
          {area.name}
        </h2>
        <p className="mb-3 text-sm leading-relaxed text-muted-foreground line-clamp-3 group-hover:text-silver transition-colors">
          {area.description}
        </p>
      </div>

      <div className="mt-auto pt-6 border-t border-border/40 flex items-center justify-between">
        <span className="text-[10px] font-mono text-lilac/70 tracking-wider uppercase">
          Enter {area.name.toLowerCase()}
        </span>
        <motion.span
          initial={reduced ? false : { opacity: 0, x: -8 }}
          animate={reduced ? {} : { opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="flex items-center gap-1 text-[11px] font-medium text-lilac group-hover:text-lilac transition-colors"
        >
          <ArrowRight className="size-4" /> Explore
        </motion.span>
      </div>
    </Link>
  )
}
