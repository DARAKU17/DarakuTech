import Link from "next/link"
import { Metadata } from "next"
import { ThemeToggle } from "@/components/theme-toggle"
import { Hero } from "@/components/home/hero"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { ExplorationAreas } from "@/components/home/exploration-areas"
import { About } from "@/components/home/about"
import { TechnicalArsenal } from "@/components/home/technical-arsenal"
import { EngineeringPhilosophy } from "@/components/home/engineering-philosophy"
import { Contact } from "@/components/home/contact"

export const metadata: Metadata = {
  title: "DarakuTech | Engineering ideas into reality",
  description:
    "A mechatronics engineering student, software developer, and AI enthusiast exploring the intersection of intelligent systems, software, and robotics.",
}

export default function Home() {
  return (
    <main className="site-shell" id="top">
      <nav className="topbar">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>Daraku<span className="wordmark-light">Tech</span></span>
        </Link>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#disciplines">Disciplines</a>
          <Link className="nav-cta" href="/portfolio">
            Enter portfolio <span aria-hidden="true">↗</span>
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      <Hero />
      <FeaturedProjects />
      <ExplorationAreas />
      <About />
      <TechnicalArsenal />
      <EngineeringPhilosophy />
      <Contact />

      <footer className="site-footer">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>
            Daraku<span className="wordmark-light">Tech</span>
          </span>
        </Link>
        <span>BUILT WITH CURIOSITY. POWERED BY POSSIBILITY.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  )
}
