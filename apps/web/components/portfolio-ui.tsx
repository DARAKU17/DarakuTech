"use client"

import { cn } from "@/lib/utils"
import { ExternalLink, Link as LinkIcon } from "lucide-react"
import Link from "next/link"
import React, { useEffect, useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

interface TechnologyTagProps {
  label: string
  size?: "sm" | "md"
  className?: string
}

export function TechnologyTag({
  label,
  size = "md",
  className,
}: TechnologyTagProps) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
  const sizeMap = {
    sm: "h-5 px-2 text-[9px]",
    md: "h-7 px-2.5 text-[10px]",
  }
  return (
    <span
      className={cn(base, sizeMap[size], className)}
      data-size={size}
    >
      {label}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* External link indicator                                            */
/* ------------------------------------------------------------------ */

interface ExternalLinkButtonProps {
  href: string
  label?: string
  className?: string
  size?: "sm" | "md"
}

export function ExternalLinkButton({
  href,
  label = "Open on GitHub",
  className,
  size = "md",
}: ExternalLinkButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full border font-mono text-[10px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    size === "sm" ? "h-6 px-2.5" : "h-8 px-3",
  )
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, className)}
      aria-label={label}
    >
      <LinkIcon className={cn(size === "sm" ? "size-3.5" : "size-4")} />
      {label}
      <ExternalLink className={cn(size === "sm" ? "size-3.5" : "size-4")} aria-hidden="true" />
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* Breadcrumb                                                         */
/* ------------------------------------------------------------------ */

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      className={cn(
        "flex items-center gap-1 text-[10px] font-mono text-muted-foreground",
        className,
      )}
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <React.Fragment key={item.label}>
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-lilac transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground/70">{item.label}</span>
            )}
            {!isLast && <span className="mx-1">/</span>}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Reduced motion hook                                                */
/* ------------------------------------------------------------------ */

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  })
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const handler = () => setReduced(mq.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])
  return reduced
}

/* ------------------------------------------------------------------ */
/* Shared page wrapper (portal header + footer)                       */
/* ------------------------------------------------------------------ */

interface PortfolioPageShellProps {
  children: React.ReactNode
  title?: string
  description?: string
  backHref?: string
  backLabel?: string
  contentClassName?: string
}

export function PortfolioPageShell({
  children,
  title,
  description,
  backHref = "/portfolio/tech",
  backLabel = "Back to Tech Portfolio",
  contentClassName,
}: PortfolioPageShellProps) {
  return (
    <main className="detail-page">
      <header className="portal-header">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>
            Daraku<span className="wordmark-light">Tech</span>
          </span>
        </Link>
        {backHref && (
          <Link className="portal-back" href={backHref}>
            <span aria-hidden="true">←</span> {backLabel}
          </Link>
        )}
        <ThemeToggle />
      </header>

      <section className={cn("detail-content", contentClassName)}>
        {title && (
          <>
            <h1 className="portal-heading">{title}</h1>
            {description && <p className="portal-description">{description}</p>}
          </>
        )}
        {children}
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

export { cn }
