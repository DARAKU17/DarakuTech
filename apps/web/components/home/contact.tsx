"use client"

import { GitBranch } from "lucide-react"
import { SectionWrapper, SectionHead } from "@/components/home/section"

export function Contact() {
  return (
    <SectionWrapper id="contact" variant="default">
      <div className="max-w-3xl mx-auto text-center">
        <SectionHead
          kicker="get in touch"
          title="Let's build<span> something.</span>"
          description={
            "Open to collaboration, engineering conversations, and opportunities " +
            "at the intersection of AI, software, and robotics."
          }
          textAlign="center"
        />

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://github.com/DARAKU17"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-surface/60 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="GitHub"
          >
            <GitBranch className="size-5" /> github.com/DARAKU17
          </a>
        </div>

        <p className="mt-10 text-sm text-muted-foreground max-w-lg mx-auto">
          No public email is listed yet — reach me via GitHub, or I&apos;ll add a direct
          contact address here soon.
        </p>
      </div>
    </SectionWrapper>
  )
}
