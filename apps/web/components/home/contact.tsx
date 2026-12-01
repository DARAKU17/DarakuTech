"use client"

import { GitBranch, Mail, X } from "lucide-react"
import { SectionWrapper, SectionHead } from "@/components/home/section"

const CONTACTS = [
  {
    label: "Email",
    href: "mailto:theintrxvert366@gmail.com",
    icon: Mail,
    text: "theintrxvert366@gmail.com",
  },
  {
    label: "X",
    href: "https://x.com/dxrxku",
    icon: X,
    text: "@dxrxku",
  },
  {
    label: "GitHub",
    href: "https://github.com/DARAKU17",
    icon: GitBranch,
    text: "github.com/DARAKU17",
  },
]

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
          {CONTACTS.map(({ label, href, icon: Icon, text }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-surface/60 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:text-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={label}
            >
              <Icon className="size-5" />
              <span>{text}</span>
            </a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
