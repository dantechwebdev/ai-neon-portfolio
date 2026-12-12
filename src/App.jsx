import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "TailorBook",
    kind: "Mobile product · In development",
    description:
      "An offline-first workspace for tailors to manage customers, measurements, fitting details and delivery dates. Built around the realities of small fashion businesses.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Node.js"],
    href: "https://github.com/dantechwebdev/TailorBook",
    mark: "TB",
    tone: "mint",
    featured: true,
    screenshots: [
      {
        src: "https://i.ibb.co/n8tpgcx4/Screenshot-20261212-192113.png",
        alt: "TailorBook new-order measurements screen",
        label: "Measurements",
      },
      {
        src: "https://i.ibb.co/wNF54Sgv/Screenshot-20261212-192121.png",
        alt: "TailorBook delivery scheduling screen",
        label: "Delivery",
      },
      {
        src: "https://i.ibb.co/7tfzJjpP/Screenshot-20261212-192310.png",
        alt: "TailorBook TailorStudio garment concept screen",
        label: "TailorStudio",
      },
    ],
  },
  {
    number: "02",
    name: "Velora",
    kind: "Commerce platform · In development",
    description:
      "A storefront and operations architecture connecting a Next.js shopping experience with a WordPress and WooCommerce fulfilment backend.",
    stack: ["Next.js", "WordPress", "WooCommerce", "PHP", "Paystack integration plan"],
    href: "https://github.com/dantechwebdev/velora-store",
    mark: "V",
    tone: "blue",
  },
  {
    number: "03",
    name: "Divine Grace Montessori",
    kind: "Website concept · Demonstration",
    description:
      "A responsive, multi-page school website concept prepared to demonstrate how a school could present its identity, facilities and admissions information online.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive design"],
    href: "https://github.com/dantechwebdev/divinegracemontessori",
    mark: "DG",
    tone: "peach",
  },
  {
    number: "04",
    name: "Inspira",
    kind: "AI product concept",
    description:
      "An exploration of AI-assisted content discovery, focused on helping people find useful ideas and inspiration.",
    stack: ["HTML", "CSS", "JavaScript", "AI product exploration"],
    href: "https://github.com/dantechwebdev/inspira",
    mark: "I",
    tone: "lilac",
  },
  {
    number: "05",
    name: "HotelDesk",
    kind: "Web application",
    description:
      "A hotel-focused web application project in the portfolio, built as part of a broader exploration of practical business software.",
    stack: ["Next.js", "React", "Web development"],
    href: "https://github.com/dantechwebdev/HotelDesk-App",
    mark: "HD",
    tone: "sand",
  },
];

const capabilities = [
  ["01", "Web applications", "Responsive interfaces, dashboards and business tools."],
  ["02", "Mobile applications", "Practical mobile experiences with offline-first thinking."],
  ["03", "Backend systems", "APIs, data models, integrations and application logic."],
  ["04", "ICT education", "Teaching programming, digital technologies and practical computing."],
];

function ArrowUpRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? "project-featured" : ""}`}>
      {project.featured ? (
        <div className={`project-art project-showcase art-${project.tone}`}>
          <span className="project-index">{project.number} / SELECTED WORK</span>
          <div className="screen-gallery">
            {project.screenshots.map((screen) => (
              <figure className="screen-preview" key={screen.label}>
                <div className="screen-device">
                  <img src={screen.src} alt={screen.alt} loading="lazy" />
                </div>
                <figcaption>{screen.label}</figcaption>
              </figure>
            ))}
          </div>
          <span className="art-caption">REAL PRODUCT SCREENS</span>
        </div>
      ) : (
        <div className={`project-art art-${project.tone}`}>
          <span className="project-index">{project.number} / SELECTED WORK</span>
          <span className="project-monogram">{project.mark}</span>
          <span className="art-caption">BUILT WITH INTENTION</span>
        </div>
      )}
      <div className="project-content">
        <div className="project-meta">{project.kind}</div>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <a className="icon-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
            <ArrowUpRight size={19} />
          </a>
        </div>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
        <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
          Explore repository <ArrowUpRight size={14} />
        </a>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Daniel home">
          <span className="wordmark-symbol">D.</span>
          <span>DANIEL <i>DEV</i></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#approach" onClick={closeMenu}>What I do</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER · ICT EDUCATOR</div>
            <h1>Thoughtful software.<br /><span>Useful by design.</span></h1>
            <p className="hero-intro">
              I'm Daniel, a developer and ICT educator building practical digital products, business tools and mobile experiences that solve everyday problems.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={16} /></a>
              <a className="button button-light" href="https://github.com/dantechwebdev" target="_blank" rel="noreferrer"><GithubMark /> GitHub profile</a>
            </div>
            <div className="hero-footnote"><span>BASED IN NIGERIA</span><span>OPEN TO MEANINGFUL WORK</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract illustration of software building blocks">
            <div className="visual-grid" />
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core"><span>D</span><small>IDEAS → SYSTEMS</small></div>
            <div className="floating-chip chip-top">01 <b>THINK</b></div>
            <div className="floating-chip chip-right">02 <b>BUILD</b></div>
            <div className="floating-chip chip-bottom">03 <b>REFINE</b></div>
            <div className="visual-note">A little curiosity<br />goes a long way.</div>
          </div>
        </section>

        <section className="ticker" aria-label="Areas of work">
          <div className="ticker-track">
            <span>WEB DEVELOPMENT</span><b>✳</b><span>MOBILE APPS</span><b>✳</b><span>BACKEND SYSTEMS</span><b>✳</b><span>AI INTEGRATION</span><b>✳</b><span>ICT EDUCATION</span><b>✳</b><span>WEB DEVELOPMENT</span><b>✳</b><span>MOBILE APPS</span><b>✳</b><span>BACKEND SYSTEMS</span><b>✳</b>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><div className="eyebrow">01 / SELECTED WORK</div><h2>Projects with a<br /><span>purpose.</span></h2></div>
            <p>A selection of products, prototypes and web experiences. Each project is labelled honestly so you can see what is in development and what is a demonstration.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div>
              <div className="eyebrow">02 / A LITTLE ABOUT ME</div>
              <h2>I like building things that make <span>life work better.</span></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">I care about the space where technology meets ordinary human needs.</p>
              <p>My work moves between software development and ICT education. I enjoy understanding a problem from the ground up, designing a clear solution, and turning it into something people can actually use.</p>
              <p>That means practical interfaces, dependable application logic, thoughtful data handling and a healthy respect for the people on the other side of the screen.</p>
              <a className="text-link" href="https://github.com/dantechwebdev" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-wrap" id="approach">
          <div className="section-heading compact-heading">
            <div><div className="eyebrow">03 / WHAT I DO</div><h2>From first idea<br />to <span>working product.</span></h2></div>
            <p>I bring a practical, systems-minded approach to the whole build: the user experience, the underlying logic and the details that make software dependable.</p>
          </div>
          <div className="capability-list">
            {capabilities.map(([number, title, description]) => (
              <div className="capability-row" key={number}>
                <span className="capability-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="capability-arrow"><ArrowUpRight size={18} /></span>
              </div>
            ))}
          </div>
          <div className="toolkit">
            <span className="toolkit-label">TOOLS I WORK WITH</span>
            <div className="toolkit-tags">
              {["JavaScript", "TypeScript", "React", "React Native", "Expo", "Node.js", "Express", "SQL", "PHP", "Laravel", "WordPress", "HTML & CSS"].map((tool) => <span key={tool}>{tool}</span>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="eyebrow">04 / HAVE A GOOD PROBLEM?</div>
            <h2>Let's make<br /><span>something useful.</span></h2>
            <p>Have a project, collaboration or teaching opportunity in mind? I'd be glad to hear about it.</p>
            <a className="button button-paper" href="https://github.com/dantechwebdev" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={16} /></a>
            <div className="contact-orbit" aria-hidden="true">D.</div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home"><span className="wordmark-symbol">D.</span><span>DANIEL <i>DEV</i></span></a>
        <span>Built with care, curiosity and a little stubbornness.</span>
        <div><a href="https://github.com/dantechwebdev" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><span>© {new Date().getFullYear()} Daniel</span></div>
      </footer>
    </div>
  );
}
