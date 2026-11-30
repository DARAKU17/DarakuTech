"use client"

import { SectionWrapper, SectionHead } from "@/components/home/section"

export function About() {
  return (
    <SectionWrapper id="about" variant="default">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <SectionHead
            kicker="about me"
            title="Who am I<span>?</span>"
            description={
              "I'm a mechatronics engineering student, software developer, and " +
              "AI enthusiast. I work at the intersection of intelligent systems, " +
              "software, and robotics — turning complex ideas into working systems."
            }
          />

          <p className="mb-6 leading-relaxed text-muted-foreground max-w-lg">
            My background is in mechatronics engineering, which means I&apos;m equally
            comfortable thinking about software, electronics, and physical systems.
            I&apos;m drawn to problems where these domains overlap: embedded systems that
            sense the world, AI that makes sense of data, and platforms that tie it
            all together.
          </p>

          <p className="leading-relaxed text-muted-foreground max-w-lg">
            I don&apos;t build for the sake of building. I want to understand how a system
            works before I change it, then build real things to test my understanding.
            My long-term interest is in intelligent machines and engineering innovation
            that actually works in the physical world.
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
                Computational neuroscience, neural dynamics, and local AI assistants.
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
