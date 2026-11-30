"use client"

import { SectionWrapper, SectionHead } from "@/components/home/section"

const PHILOSOPHY = [
  {
    title: "Understand the system before building it",
    body:
      "I'd rather read the paper, trace the data flow, or probe the hardware than " +
      "guess at a solution. A system you don't understand is a system you can't maintain.",
  },
  {
    title: "Sound architecture over unnecessary complexity",
    body:
      "Complexity should be earned, not defaulted to. I prefer a simple, well-boundaryed " +
      "design that can grow over a clever one that can't be touched.",
  },
  {
    title: "Learn by building real things",
    body:
      "Reading is useful, but nothing teaches like a system that breaks in production. " +
      "I build end-to-end projects — backend, frontend, embedded — to test what I know.",
  },
  {
    title: "Mathematics, software, and physical systems together",
    body:
      "My interest isn't in any single layer. It's in the relationship between them: " +
      "how a neural model becomes code, how code moves a motor, how a motor changes the world.",
  },
  {
    title: "Experimentation is engineering",
    body:
      "Not every idea needs to ship. Some exist to prove a point or rule out a path. " +
      "I treat prototypes as legitimate engineering work.",
  },
]

export function EngineeringPhilosophy() {
  return (
    <SectionWrapper id="philosophy" variant="accent">
      <SectionHead
        kicker="engineering philosophy"
        title="How I<span> work.</span>"
        description={
          "A few principles that shape how I approach problems and build systems."
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {PHILOSOPHY.map((item, index) => (
          <div
            key={item.title}
            className="rounded-xl border border-border/50 bg-surface/50 p-6 group"
          >
            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full border border-border/40 bg-surface/80 text-lilac/60 group-hover:border-primary/50 group-hover:text-lilac transition-colors">
              <span className="text-xs font-mono font-medium">{index + 1}</span>
            </div>
            <h3 className="mb-2 text-lg font-heading font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="leading-relaxed text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
