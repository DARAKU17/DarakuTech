import Link from "next/link";

const disciplines = [
  {
    number: "01",
    name: "Engineering",
    detail: "AI · Robotics · Software",
    href: "/portfolio/tech",
  },
  {
    number: "02",
    name: "Music",
    detail: "Sound · Production · Kaxxy",
    href: "/portfolio/music",
  },
  {
    number: "03",
    name: "Visuals",
    detail: "Graphic design · Art · Identity",
    href: "/portfolio/graphics",
  },
];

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
        </div>
      </nav>

      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            INDEPENDENT ENGINEER & CREATOR
          </div>

          <h1>
            Engineer the
            <br />
            impossible<span className="accent-period">.</span>
            <br />
            <span className="hero-outline">Build what&apos;s next.</span>
          </h1>

          <p className="hero-copy">
            Where engineering meets imagination. I build intelligent
            systems, create sound, and explore ideas that refuse to
            stay inside one discipline.
          </p>

          <div className="hero-actions">
            <Link className="button-primary" href="/portfolio">
              Explore my world <span aria-hidden="true">↗</span>
            </Link>
            <a className="button-secondary" href="#about">
              Get to know me <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-footnote">
            <span>MECHATRONICS × AI × CREATIVE TECHNOLOGY</span>
            <span className="hero-index">01 / 03</span>
          </div>
        </div>

        <div className="orbit-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-core">
            <span>D</span>
          </div>
          <span className="orbit-label orbit-label-top">IDEA → SYSTEM</span>
          <span className="orbit-label orbit-label-bottom">IMAGINATION / EXECUTION</span>
          <span className="orbit-cross cross-one">+</span>
          <span className="orbit-cross cross-two">+</span>
        </div>

        <div className="scroll-cue">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">[ THE BIGGER PICTURE ]</div>
        <div className="intro-layout">
          <h2>
            One mind.
            <br />
            <span className="muted-heading">Multiple dimensions.</span>
          </h2>
          <div className="intro-text">
            <p>
              I&apos;m building at the intersection of machines,
              intelligence, and art. From software that solves real
              problems to music that carries a feeling, the medium
              changes. The curiosity doesn&apos;t.
            </p>
            <p className="intro-small">
              This is a living archive of things imagined, engineered,
              and brought to life.
            </p>
          </div>
        </div>
      </section>

      <section className="disciplines-section" id="disciplines">
        <div className="section-heading-row">
          <div>
            <div className="section-kicker">[ EXPLORE THE UNIVERSE ]</div>
            <h2 className="section-title">Three ways to create.</h2>
          </div>
          <Link className="text-link" href="/portfolio">
            Enter the portal <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="discipline-list">
          {disciplines.map((item) => (
            <Link
              className="discipline-row"
              href={item.href}
              key={item.number}
            >
              <span className="discipline-number">{item.number}</span>
              <span className="discipline-name">{item.name}</span>
              <span className="discipline-detail">{item.detail}</span>
              <span className="discipline-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" href="/">
          <span className="wordmark-symbol">D.</span>
          <span>Daraku<span className="wordmark-light">Tech</span></span>
        </Link>
        <span>BUILT WITH CURIOSITY. POWERED BY POSSIBILITY.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
