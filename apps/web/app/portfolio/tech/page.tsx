import Link from "next/link"
import { Metadata } from "next"
import { Suspense } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ExplorationAreaCard } from "@/components/exploration-area-card"
import { areas } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Tech Portfolio · DarakuTech",
  description:
    "Explore intelligent systems, software engineering, and robotics & mechatronics projects.",
}

export default function TechHub() {
  return (
    <Suspense fallback={<p>Loading tech portfolio...</p>}>
      <TechHubContent />
    </Suspense>
  )
}

async function TechHubContent() {
  return (
    <main className="portal portal-tech">
      <div className="portal-atmosphere" aria-hidden="true" />
      <div className="portal-grain" aria-hidden="true" />

      <header className="portal-header">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>
            Daraku<span className="wordmark-light">Tech</span>
          </span>
        </Link>
        <Link className="portal-back" href="/portfolio">
          <span aria-hidden="true">←</span> All worlds
        </Link>
        <ThemeToggle />
      </header>

      <section className="portal-main">
        <div className="section-kicker">[ LEVEL 1 · TECH PORTFOLIO HUB ]</div>
        <h1 className="portal-heading">
          Tech Portfolio<span>.</span>
        </h1>
        <p className="portal-description">
          Choose a field of exploration. Each area opens a category of
          engineered projects with full overview pages.
        </p>

        <div
          className="world-grid"
          aria-label="Tech portfolio exploration areas"
        >
          {areas.map((area) => (
            <ExplorationAreaCard key={area.slug} area={area} />
          ))}
        </div>

        <div className="portal-footer">
          <span>THREE DOMAINS · ONE PORTFOLIO</span>
          <span className="accent-period">✳</span>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>
            Daraku<span className="wordmark-light">Tech</span>
          </span>
        </Link>
        <span>BUILT WITH CURIOSITY. POWERED BY POSSIBILITY.</span>
        <Link href="/portfolio">ALL WORLDS ↗</Link>
      </footer>
    </main>
  )
}
