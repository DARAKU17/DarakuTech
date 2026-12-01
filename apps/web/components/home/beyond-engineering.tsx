"use client"

import { SectionWrapper, SectionHead } from "@/components/home/section"

const INTERESTS = [
  {
    title: "Digital Art",
    body:
      "Visual experimentation is how I process ideas that don't fit in code. " +
      "Color, composition, and motion as their own language.",
  },
  {
    title: "Music",
    body:
      "Listening, producing, and exploring sound. Music is pattern recognition " +
      "with emotion — close to engineering, but with feeling.",
  },
  {
    title: "Anime & Gaming",
    body:
      "Worlds built from imagination. I appreciate the craft of storytelling, " +
      "system design, and interactive experiences.",
  },
  {
    title: "Martial Arts",
    body:
      "Discipline, repetition, and physical intelligence. A different kind of " +
      "systems thinking — one that happens in the body.",
  },
  {
    title: "Experimental Building",
    body:
      "Prototypes that may never ship. Ideas tested just to see if they're possible. " +
      "Not everything needs a purpose to be worth building.",
  },
]

export function BeyondEngineering() {
  return (
    <SectionWrapper id="beyond" variant="accent">
      <SectionHead
        kicker="beyond engineering"
        title="The person<span> behind the code.</span>"
        description={
          "Engineering is a big part of who I am, but not all of it. These are " +
          "the things that shape how I think and create."
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {INTERESTS.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-border/50 bg-surface/50 p-6 group"
          >
            <h3 className="mb-2 text-lg font-heading font-semibold text-foreground group-hover:text-lilac transition-colors">
              {item.title}
            </h3>
            <p className="leading-relaxed text-muted-foreground text-sm">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
