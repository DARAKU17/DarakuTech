"use client"

import { SectionWrapper, SectionHead } from "@/components/home/section"

export function About() {
  return (
    <SectionWrapper id="about" variant="default">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <SectionHead
            kicker="about me"
            title="Kazahyet<span> Astro Bitrus.</span>"
            description={
              "I'm a mechatronics engineering student, software developer, AI " +
              "&ML engineer, experimental builder, music artist and producer. I explore the space " +
              "where intelligence meets the physical world."
            }
          />

          <p className="mb-6 leading-relaxed text-muted-foreground max-w-lg">
            I study mechatronics engineering, which means I&apos;m comfortable thinking
            across software, electronics, and mechanics. I&apos;m drawn to problems
            where these domains overlap — embedded systems that sense the world,
            AI that makes sense of data, and platforms that tie everything together.
          </p>

          <p className="leading-relaxed text-muted-foreground max-w-lg">
            Outside of engineering, I make digital art, produce music, watch anime,
            play games, and practice martial arts. These aren&apos;t separate from my
            engineering — they shape how I think about systems, patterns, and
            discipline.
          </p>

          <p className="leading-relaxed text-muted-foreground max-w-lg">
            I don&apos;t build for the sake of building. I want to understand how a
            system works before I change it, then build real things to test my
            understanding. My long-term ambition is to explore advanced AI and
            robotics — systems that combine intelligence with the physical world.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-4">
            <div
              className="rounded-xl border border-border/50 bg-surface/50 p-6"
            >
              <h3 className="mb-2 text-lg font-heading font-semibold text-foreground">
                Mechatronics Engineering
              </h3>
              <p className="text-sm text-muted-foreground">
                Systems thinking across software, electronics, and mechanics.
              </p>
            </div>
            <div
              className="rounded-xl border border-border/50 bg-surface/50 p-6"
            >
              <h3 className="mb-2 text-lg font-heading font-semibold text-foreground">
                Artificial Intelligence
              </h3>
              <p className="text-sm text-muted-foreground">
                Computational neuroscience, neural dynamics, local AI assistants.
              </p>
            </div>
            <div
              className="rounded-xl border border-border/50 bg-surface/50 p-6"
            >
              <h3 className="mb-2 text-lg font-heading font-semibold text-foreground">
                Software Engineering
              </h3>
              <p className="text-sm text-muted-foreground">
                Scalable systems, developer tools, and blockchain infrastructure.
              </p>
            </div>
            <div
              className="rounded-xl border border-border/50 bg-surface/50 p-6"
            >
              <h3 className="mb-2 text-lg font-heading font-semibold text-foreground">
                Robotics &amp; Mechatronics
              </h3>
              <p className="text-sm text-muted-foreground">
                Embedded systems, IoT, and intelligent physical computing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
