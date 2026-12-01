
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const techProjects = [
  {
    name: "Verdant Chain",
    description: "A blockchain-focused project building decentralized technology solutions.",
    link: "https://github.com/VerdAnt-Chain",
    tags: ["Blockchain", "Web3", "Software"],
  },
  {
    name: "Astinel",
    description: "An AI-powered security solution for the Soroban smart contract ecosystem.",
    link: "https://github.com/Astinel-Org",
    tags: ["AI", "Cybersecurity", "Soroban", "Web3"],
  },
  {
    name: "Astro Orbit",
    description: "A developer platform for building and working with Soroban smart contracts.",
    link: "https://github.com/Astro-Orbit",
    tags: ["Developer Tools", "Soroban", "Blockchain", "Web3"],
  },
  {
    name: "Campus Hive",
    description: "A university social platform connecting students through communities, feeds, messaging, and campus activities.",
    link: "https://github.com/CampushiveAFIT",
    tags: ["Full Stack", "Django", "Social Platform", "Web Development"],
  },
  {
    name: "AstroNeural",
    description: "A computational neuroscience research project exploring dendritic computation, neural dynamics, and plasticity.",
    link: "https://github.com/DARAKU17/AstroNeural",
    tags: ["Neuroscience", "AI", "Mathematics", "Python", "Rust"],
  },
  {
    name: "AquaSafe Backend",
    description: "Backend infrastructure for an aquaculture platform integrating IoT communication and monitoring services.",
    link: "https://github.com/TechSharksAquaSafe/backend",
    tags: ["Backend Development", "Python", "IoT", "Mechatronics"],
  },
  {
    name: "Kaizen AI",
    description: "A locally hosted personal AI assistant integrating language models, speech recognition, and text-to-speech.",
    link: "https://github.com/DARAKU17/kaizen",
    tags: ["AI", "Python", "Ollama", "Speech Recognition", "Automation"],
  },
];

const pages = {
  tech: {
    title: "Engineering",
    heading: "Ideas into systems.",
    intro:
    "A growing collection of experiments in software, artificial intelligence, mechatronics, and robotics.",
    areas: [
      "Artificial intelligence",
      "Software engineering",
      "Robotics & embedded systems",
    ],
    number: "01",
  },
  music: {
    title: "Music",
    heading: "Sound with a pulse.",
    intro:
    "A space for songs, vocal experiments, production, and the evolving sound of Kaxxy_naero.",
    areas: [
      "Original music & remixes",
      "Vocal production",
      "Sound experiments",
    ],
    number: "02",
  },
};

type Slug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "music") {
    return {
      title: "Music | DarakuTech — Kaxxy_naero",
      description:
        "Discover Kaxxy_naero, the music identity of Kazahyet Astro Bitrus. A curated entry point to releases, vocals, and production.",
    };
  }
  return { title: "Portfolio | DarakuTech" };
}

export default function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
    fallback={
      <main className="detail-page">
      <p>Loading portfolio...</p>
      </main>
    }
    >
    <PortfolioDetails params={params} />
    </Suspense>
  );
}

async function PortfolioDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(pages, slug)) {
    notFound();
  }

  const page = pages[slug as Slug];

  return (
    <main className={`detail-page detail-${slug}`}>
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
    </header>

    <section className="detail-content">
    <div className="section-kicker">
    [ WORLD {page.number} / DARAKUTECH ]
    </div>

    <h1>{page.heading}</h1>
    <p className="detail-intro">{page.intro}</p>

    <div className="detail-panel">
    {slug === "tech" && (
      <>
        <span className="detail-panel-label">
          AREAS OF EXPLORATION
        </span>

        {page.areas.map((area, index) => (
          <div className="detail-area" key={area}>
            <span>0{index + 1}</span>
            <span>{area}</span>
            <span aria-hidden="true">↗</span>
          </div>
        ))}
      </>
    )}

    {slug === "tech" && (
      <div className="projects-grid">
      <span className="detail-panel-label">
      PROJECTS
      </span>
      {techProjects.map((project) => (
      <Link
      key={project.name}
      href={project.link}
      className="project-card"
      target="_blank"
      rel="noopener noreferrer"
      >
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
      {project.tags.map((tag) => (
      <span key={tag}>{tag}</span>
      ))}
      </div>
      </Link>
      ))}
      </div>
    )}
    {slug === "music" && (
      <div className="music-feature">
        <div className="music-art" aria-hidden="true">
          <span className="music-art-orbit music-art-orbit-one" />
          <span className="music-art-orbit music-art-orbit-two" />
          <svg viewBox="0 0 320 120" fill="none">
            <path d="M8 60h34l13-25 20 52 22-72 23 98 21-82 19 55 17-34 17 19h26l15-31 22 43 19-23h36" />
          </svg>
          <span className="music-art-name">KAXXY_NAERO</span>
          <span className="music-art-caption">SOUND IN PROGRESS · LAGOS</span>
        </div>

        <div className="music-feature-copy">
          <span className="detail-panel-label">ARTIST / PRODUCER</span>
          <h2>Kaxxy_naero</h2>
          <p>
            Songs, vocal experiments, and production shaped by whatever
            catches the mind. Each release follows its own feeling, without
            a fixed genre or formula.
          </p>
          <div className="music-feature-links">
            <a
              className="button-primary"
              href="https://kaxxynaero.darakutech.name.ng/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the Kaxxy_naero artist website"
            >
              Enter the artist site <span aria-hidden="true">↗</span>
            </a>
            <span className="music-note">Original music · Production · Collaborations</span>
          </div>
        </div>
      </div>
    )}

    {slug !== "tech" && slug !== "music" && (
      <p className="detail-note">
      Projects and case studies will appear here as this portfolio grows.
      </p>
    )}
    </div>

    <Link
    className="button-primary detail-return"
    href="/portfolio"
    >
    Explore another world <span aria-hidden="true">↗</span>
    </Link>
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
  );
}
