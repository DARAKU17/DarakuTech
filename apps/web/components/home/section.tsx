"use client"

import { cn } from "@/lib/utils"
import { Fragment } from "react"

function renderTitle(title: string) {
  return title.split(/(<span>[\s\S]*?<\/span>)/g).map((part, index) => {
    const match = part.match(/^<span>([\s\S]*)<\/span>$/)
    if (match) {
      return (
        <span key={index} className="text-lilac">
          {match[1]}
        </span>
      )
    }
    return <Fragment key={index}>{part}</Fragment>
  })
}

interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  variant?: "default" | "raised" | "accent"
}

export function SectionWrapper({
  children,
  id,
  className,
  variant = "default",
}: SectionWrapperProps) {
  const base = cn(
    "relative py-20 lg:py-28 border-y border-border/40",
    variant === "raised" && "bg-surface/40",
    variant === "accent" && "bg-surface/30 border-border/30",
    className,
  )
  return (
    <section id={id} className={base}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {children}
      </div>
    </section>
  )
}

interface SectionHeadProps {
  kicker?: string
  title: string
  description?: string
  className?: string
  textAlign?: "left" | "center"
}

export function SectionHead({
  kicker,
  title,
  description,
  className,
  textAlign = "left",
}: SectionHeadProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16 text-left",
        textAlign === "center" ? "mx-auto max-w-2xl text-center" : "",
        className,
      )}
    >
      {kicker && (
        <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-mono font-semibold tracking-widest uppercase text-lilac">
          <span
            className="h-1 w-3 rounded-full bg-primary"
            aria-hidden="true"
          />
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          "mb-4 text-[clamp(32px,6vw,56px)] font-heading font-semibold tracking-tight text-foreground",
          textAlign === "center" ? "" : "",
        )}
      >
        {renderTitle(title)}
      </h2>
      {description && (
        <p className="text-lg leading-relaxed text-muted-foreground max-w-xl">
          {description}
        </p>
      )}
    </div>
  )
}
