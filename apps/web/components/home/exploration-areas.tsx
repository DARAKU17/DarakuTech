"use client"

import { ExplorationAreaCard } from "@/components/exploration-area-card"
import { areas } from "@/lib/projects"
import { SectionWrapper, SectionHead } from "@/components/home/section"

export function ExplorationAreas() {
  return (
    <SectionWrapper id="exploration" variant="accent">
      <SectionHead
        kicker="disciplines"
        title="Areas of<span> exploration.</span>"
        description={
          "My work spans three disciplines, each connecting software with the " +
          "physical world in different ways."
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {areas.map((area) => (
          <ExplorationAreaCard key={area.slug} area={area} className="min-h-[380px]" />
        ))}
      </div>
    </SectionWrapper>
  )
}
