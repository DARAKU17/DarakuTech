
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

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
    "A space for songs, vocal experiments, production, and the ongoing search for my own sound as Kaxxy.",
    areas: [
      "Original music & remixes",
      "Vocal production",
      "Sound experiments",
    ],
    number: "02",
  },
  graphics: {
    title: "Graphics",
    heading: "Make the invisible visible.",
    intro:
    "Visual exploration through graphic design, identity, composition, and digital art.",
    areas: [
      "Visual identity",
      "Digital compositions",
      "Creative direction",
    ],
    number: "03",
  },
};

type Slug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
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

    <p className="detail-note">
    Projects and case studies will appear here as this portfolio grows.
    </p>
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
