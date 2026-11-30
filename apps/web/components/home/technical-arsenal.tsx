"use client"

import { SectionWrapper, SectionHead } from "@/components/home/section"

type TechCategory = {
  group: string
  items: {
    name: string
    level: "working" | "familiar"
    verified: boolean
  }[]
}

const ARSENAL: TechCategory[] = [
  {
    group: "Programming Languages",
    items: [
      { name: "Python", level: "working", verified: true },
      { name: "Rust", level: "working", verified: true },
      { name: "TypeScript", level: "working", verified: true },
      { name: "Go", level: "familiar", verified: true },
    ],
  },
  {
    group: "AI & Machine Learning",
    items: [
      { name: "Ollama (local LLMs)", level: "working", verified: true },
      { name: "Whisper (speech-to-text)", level: "working", verified: true },
      { name: "librosa (audio features)", level: "working", verified: true },
    ],
  },
  {
    group: "Backend & Web Development",
    items: [
      { name: "Next.js", level: "working", verified: true },
      { name: "Rust / Axum", level: "working", verified: true },
      { name: "TypeScript", level: "working", verified: true },
      { name: "Soroban / Stellar", level: "familiar", verified: true },
    ],
  },
  {
    group: "Embedded Systems & Robotics",
    items: [
      { name: "Python (embedded tooling)", level: "working", verified: true },
      { name: "IoT communication", level: "familiar", verified: false },
      { name: "WebRTC VAD", level: "familiar", verified: true },
    ],
  },
  {
    group: "Engineering & Design Tools",
    items: [
      { name: "Git", level: "working", verified: true },
      { name: "Linux", level: "working", verified: true },
    ],
  },
]

export function TechnicalArsenal() {
  return (
    <SectionWrapper id="arsenal" variant="raised">
      <SectionHead
        kicker="technical arsenal"
        title="Tools I<span> work with.</span>"
        description={
          "Technologies I've actually used across my projects, grouped by how I " +
          "apply them. I list only what I've worked with — nothing I haven't touched."
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {ARSENAL.map((category) => (
          <div
            key={category.group}
            className="rounded-xl border border-border/50 bg-surface/50 p-6"
          >
            <h3 className="mb-4 text-sm font-mono font-semibold uppercase tracking-wider text-lilac">
              {category.group}
            </h3>
            <ul className="space-y-3">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {item.name}
                    </span>
                    {!item.verified && (
                      <span className="h-2 w-2 rounded-full bg-muted/50" />
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-mono ${
                      item.level === "working"
                        ? "text-lilac"
                        : "text-muted-foreground"
                    }`}
                  >
                    {item.level === "working" ? "Working" : "Familiar"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-muted-foreground max-w-xl">
        Verified against project source where accessible. Unverified entries are
        based on project documentation only.
      </p>
    </SectionWrapper>
  )
}
