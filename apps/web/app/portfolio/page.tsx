"use client";

import Link from "next/link";
import { useState } from "react";

const worlds = [
  {
    id: "tech",
    number: "01",
    title: "Tech",
    subtitle: "Build the future.",
    description: "Intelligent systems, robotics, software, and experiments that make ideas real.",
    tags: "AI / MECHATRONICS / SOFTWARE",
  },
  {
    id: "music",
    number: "02",
    title: "Music",
    subtitle: "Make it felt.",
    description: "Melodies, vocal experiments, production, and the evolving sound of Kaxxy.",
    tags: "VOCALS / PRODUCTION / SOUND",
  },
  {
    id: "graphics",
    number: "03",
    title: "Graphics",
    subtitle: "Give ideas a form.",
    description: "Visual identities, digital compositions, and design with a point of view.",
    tags: "IDENTITY / ART / DESIGN",
  },
];

export default function PortfolioPortal() {
  const [active, setActive] = useState("tech");

  return (
    <main className={`portal portal-${active}`}>
      <div className="portal-atmosphere" aria-hidden="true" />
      <div className="portal-grain" aria-hidden="true" />

      <header className="portal-header">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>Daraku<span className="wordmark-light">Tech</span></span>
        </Link>
        <Link className="portal-back" href="/">
          <span aria-hidden="true">←</span> Back to home
        </Link>
      </header>

      <section className="portal-main">
        <div className="section-kicker">[ SELECT YOUR DIMENSION ]</div>
        <h1 className="portal-heading">
          Different worlds.
          <br />
          <span>One creative mind.</span>
        </h1>
        <p className="portal-description">
          Choose a world to explore. Each one reveals a different
          side of what I make.
        </p>

        <div className="world-grid" aria-label="Portfolio categories">
          {worlds.map((world) => (
            <Link
              key={world.id}
              href={`/portfolio/${world.id}`}
              className={`world-card ${active === world.id ? "world-card-active" : ""}`}
              onMouseEnter={() => setActive(world.id)}
              onFocus={() => setActive(world.id)}
              onClick={() => setActive(world.id)}
              aria-label={`Explore ${world.title} portfolio`}
            >
              <div className="world-card-top">
                <span>{world.number} / WORLD</span>
                <span className="world-card-arrow" aria-hidden="true">↗</span>
              </div>

              <div className={`world-symbol symbol-${world.id}`} aria-hidden="true">
                {world.id === "tech" && (
                  <svg viewBox="0 0 180 180" fill="none">
                    <circle cx="90" cy="90" r="58" />
                    <circle cx="90" cy="90" r="37" />
                    <path d="M90 12V49 M90 131V168 M12 90H49 M131 90H168 M35 35L61 61 M119 119L145 145 M145 35L119 61 M61 119L35 145" />
                    <rect x="73" y="73" width="34" height="34" rx="8" />
                    <path d="M81 90H99 M90 81V99" />
                  </svg>
                )}
                {world.id === "music" && (
                  <svg viewBox="0 0 180 180" fill="none">
                    <path d="M24 91H43L54 58L70 123L86 39L102 140L117 70L130 105L141 91H157" />
                    <circle cx="90" cy="90" r="66" />
                    <circle cx="90" cy="90" r="48" />
                  </svg>
                )}
                {world.id === "graphics" && (
                  <svg viewBox="0 0 180 180" fill="none">
                    <rect x="34" y="34" width="80" height="80" rx="3" />
                    <circle cx="112" cy="104" r="34" />
                    <path d="M55 145L145 55 M34 128L128 34" />
                    <path d="M58 58H90V90H58Z" />
                  </svg>
                )}
              </div>

              <div className="world-card-bottom">
                <h2>{world.title}<span>.</span></h2>
                <p className="world-subtitle">{world.subtitle}</p>
                <p className="world-description">{world.description}</p>
                <span className="world-tags">{world.tags}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="portal-footer">
          <span>HOVER TO PREVIEW · SELECT TO ENTER</span>
          <span>DESIGNED TO EVOLVE <span className="accent-period">✳</span></span>
        </div>
      </section>
    </main>
  );
}
