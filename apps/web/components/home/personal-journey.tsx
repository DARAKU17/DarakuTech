"use client"

import { cn } from "@/lib/utils"
import { SectionWrapper, SectionHead } from "@/components/home/section"

const JOURNEY = [
  {
    title: "Mechatronics Engineering",
    body:
      "My foundation is in mechatronics engineering — where software, electronics, " +
      "and mechanics converge. I learned to think in systems, not just code.",
  },
  {
    title: "AI & Computational Neuroscience",
    body:
      "Fascinated by how intelligence works, I dove into neural dynamics, local " +
      "LLMs, and wakeword detection — AI that runs on your own hardware.",
  },
  {
    title: "Software Development",
    body:
      "I started building software to solve problems I actually had. Full-stack " +
      "platforms, developer tools, and blockchain experiments followed naturally.",
  },
  {
    title: "Robotics & Physical Computing",
    body:
      "Code that moves motors and reads sensors. Embedded systems, IoT, and " +
      "intelligent machines that interact with the physical world.",
  },
  {
    title: "Independent Projects",
    body:
      "Campus platforms, AI assistants, security tools, and aquaculture backends. " +
      "Each one built to learn something I didn't already know.",
  },
  {
    title: "What Comes Next",
    body:
      "Advanced AI and robotics — ambitious systems that combine intelligence " +
      "with the physical world. Building what comes next.",
  },
]

export function PersonalJourney() {
  return (
    <SectionWrapper id="journey" variant="default">
      <SectionHead
        kicker="my journey"
        title="How I got<span> here.</span>"
        description={
          "Not a straight line. An exploration across engineering, software, " +
          "and artificial intelligence."
        }
      />

      <div className="relative lg:grid lg:grid-cols-12 gap-16">
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border/50" />

        <div className="lg:col-span-6 space-y-16">
          {JOURNEY.map((item, index) => (
            <div key={item.title} className="relative pl-8 lg:pl-12">
              <div
                className={cn(
                  "absolute left-0 top-3 lg:left-[-8px] w-4 h-4 rounded-full border-2",
                  index === JOURNEY.length - 1
                    ? "bg-transparent border-lilac"
                    : "bg-lilac border-lilac",
                )}
              />
              <div className="lg:pt-1">
                <h3 className="mb-2 text-lg font-heading font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground max-w-lg">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
