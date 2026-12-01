"use client"

import Link from "next/link"
import { GitBranch, Mail, X } from "lucide-react"
import { useReducedMotion } from "@/components/portfolio-ui"
import { motion } from "motion/react"
import { SectionWrapper, SectionHead } from "@/components/home/section"

const LILAC = "#b69cff"
const LILAC_DARK = "#100c1b"

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/DARAKU17", icon: GitBranch },
  { label: "X", href: "https://x.com/dxrxku", icon: X },
  { label: "Email", href: "mailto:theintrxvert366@gmail.com", icon: Mail },
]

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <SectionWrapper id="hero" variant="default">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <SectionHead
            kicker="darakutech · kazahyet astro bitrus"
            title="Engineer the<span> impossible.</span>"
            description={
              "I'm Kazahyet — a mechatronics engineering student, software developer, " +
              "AI&ML engineer, experimental builder, music artist and producer,  I explore the space " +
              "where intelligence meets the physical world: software platforms, AI " +
              "experiments, robotics, digital art, and music. I build things to understand " +
              "them, and I share what I learn along the way."
            }
            textAlign="left"
          />

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/portfolio/tech"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-transparent px-6 py-3 text-sm font-medium transition-all hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              style={{
                backgroundColor: LILAC,
                color: LILAC_DARK,
                borderColor: LILAC,
              }}
            >
              Explore my work <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-border/60 bg-surface/60 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 rounded-full border border-border/60 bg-surface/50 px-3 py-1.5 text-[10px] font-mono text-muted-foreground transition-all hover:border-primary/40 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                aria-label={label}
              >
                <Icon className="size-3.5" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative hidden lg:block">
          <HeroVisual />
          <div className="absolute -inset-px rounded-3xl border border-border/30 bg-gradient-to-br from-surface/40 to-surface/20 blur pointer-events-none" />
        </div>
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={reduced ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-16 lg:mt-20 border-t border-border/40 pt-8 lg:pt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-[10px] font-mono text-muted-foreground uppercase tracking-wider"
      >
        <div>
          <span className="block text-sm text-foreground font-semibold">Kazahyet Astro Bitrus</span>
          Mechatronics engineering student
        </div>
        <div>
          <span className="block text-sm text-foreground font-semibold">AI · Software · Robotics</span>
          Intelligent systems
        </div>
        <div>
          <span className="block text-sm text-foreground font-semibold">Python · Rust · Go · TypeScript</span>
          Languages
        </div>
        <div>
          <span className="block text-sm text-foreground font-semibold">Art · Music </span>
          Beyond engineering
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

function HeroVisual() {
  return (
    <div className="relative w-full h-[420px] md:h-[520px] rounded-3xl border border-border/50 bg-gradient-to-b from-surface/70 to-surface/40 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={LILAC} stopOpacity="0.35" />
            <stop offset="100%" stopColor={LILAC} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="110" stroke="url(#heroGlow)" strokeWidth="1" />
        <circle cx="200" cy="200" r="160" stroke="url(#heroGlow)" strokeWidth="1" strokeDasharray="6 4" />

        <circle cx="200" cy="200" r="14" fill={LILAC} />
        <circle cx="200" cy="200" r="6" fill="#ffffff" />

        <circle cx="310" cy="200" r="6" fill="#8057e8" />
        <circle cx="90" cy="200" r="5" fill="#a8a0b5" />
        <circle cx="200" cy="90" r="5" fill="#a8a0b5" />
        <circle cx="200" cy="310" r="5" fill="#a8a0b5" />

        <path d="M200 200 L310 200" stroke="url(#heroGlow)" strokeWidth="1" />
        <path d="M200 200 L90 200" stroke="url(#heroGlow)" strokeWidth="1" />
        <path d="M200 200 L200 90" stroke="url(#heroGlow)" strokeWidth="1" />
        <path d="M200 200 L200 310" stroke="url(#heroGlow)" strokeWidth="1" />
      </svg>

      <div className="absolute bottom-8 left-8 flex items-end gap-2">
        <div className="w-px h-12 bg-border/50" />
        <div className="flex flex-col">
          <span className="text-xs font-mono text-muted-foreground">system</span>
          <span className="text-xs font-mono" style={{ color: LILAC }}>
            status: active
          </span>
        </div>
      </div>

      <div className="absolute top-8 right-8 flex flex-col items-end gap-1">
        <span className="text-[10px] font-mono text-muted-foreground">intelligent.systems</span>
        <span className="text-[10px] font-mono text-muted-foreground">software.robotics</span>
      </div>
    </div>
  )
}
