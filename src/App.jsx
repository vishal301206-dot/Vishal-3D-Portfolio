
import React, { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "MediCart",
    category: "E-Commerce",
    description:
      "A modern medicine e-commerce application built with React, featuring a clean shopping experience.",
    tech: ["React.js", "CSS", "JavaScript"],
    link: "https://medicart-web.vercel.app/",
  },
  {
    number: "02",
    name: "Weather App",
    category: "Web Application",
    description:
      "A weather application displaying live weather information through API integration.",
    tech: ["HTML", "CSS", "JavaScript", "Weather API"],
    link: "https://vishal301206-dot.github.io/weather-app/",
  },
  {
    number: "03",
    name: "GitHub Explorer",
    category: "API Project",
    description:
      "Explore GitHub profiles and repositories using the GitHub API.",
    tech: ["HTML", "CSS", "JavaScript", "GitHub API"],
    link: "https://vishal301206-dot.github.io/github-explorer/",
  },
  {
    number: "04",
    name: "My Social Links",
    category: "Personal Project",
    description:
      "A personal social links page with QR code functionality.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://vishal301206-dot.github.io/my-social-links/",
  },
];

const skills = [
  { name: "HTML5", symbol: "HTML", type: "Frontend" },
  { name: "CSS3", symbol: "CSS", type: "Frontend" },
  { name: "JavaScript", symbol: "JS", type: "Language" },
  { name: "React.js", symbol: "⚛", type: "Frontend" },
  { name: "API Integration", symbol: "API", type: "Development" },
  { name: "Async / Await", symbol: "↗", type: "JavaScript" },
  { name: "Git", symbol: "GIT", type: "Tools" },
  { name: "GitHub", symbol: "GH", type: "Tools" },
  { name: "Responsive Design", symbol: "▣", type: "Design" },
  { name: "Vite", symbol: "V", type: "Tools" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="portfolio">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="noise-overlay" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          VISHAL<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
          {["Home", "About", "Skills", "Projects", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <a href="#contact" className="nav-cta">
          Let's Talk <span>↗</span>
        </a>
      </header>

      {/* HERO */}
      <section className="hero section-wrap" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            AVAILABLE FOR INTERNSHIP OPPORTUNITIES
          </div>

          <p className="hero-overline">HELLO, WORLD! I'M</p>

          <h1>
            Vishal
            <br />
            <span>Kumar Prasad.</span>
          </h1>

          <div className="role-line">
            <span className="role-bar" />
            FRONTEND DEVELOPER
          </div>

          <p className="hero-description">
            I transform creative ideas into beautiful, responsive
            and interactive digital experiences using modern web
            technologies.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="button-outline">
              Let's Connect
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/vishal301206-dot"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <span />
            <a
              href="https://www.linkedin.com/in/vishal-kumar-prasad-8b305643b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* PROFILE */}
        <div className="hero-visual">
          <div className="visual-label label-top">
            <span>✦</span> CREATIVE DEVELOPER
          </div>

          <div className="orbit orbit-large" />
          <div className="orbit orbit-small" />

          <div className="profile-aura" />

          <div className="profile-card">
            <img
              src="/vishal.jpg"
              alt="Vishal Kumar Prasad"
              className="profile-photo"
            />
            <div className="profile-shade" />
            <div className="profile-caption">
              <span>VISHAL KUMAR PRASAD</span>
              <small>Building digital experiences.</small>
            </div>
          </div>

          <div className="floating-badge badge-code">
            <span>〈/〉</span>
            <div>
              <strong>Clean Code</strong>
              <small>Creative solutions</small>
            </div>
          </div>

          <div className="floating-badge badge-role">
            <span className="status-dot" />
            Frontend Developer
          </div>

          <div className="visual-label label-bottom">
            <span>✦</span> ALWAYS LEARNING
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>

      {/* ABOUT */}
      <section className="section-wrap content-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">01 / ABOUT ME</span>
          <h2>
            A little about <span>myself.</span>
          </h2>
          <p>Passion, curiosity and a love for building things.</p>
        </div>

        <div className="about-layout">
          <div className="about-main glass-panel">
            <span className="about-icon">✦</span>
            <h3>Creating digital experiences with passion.</h3>
            <p>
              Hello! I'm Vishal Kumar Prasad, a BCA student and
              aspiring Frontend Developer passionate about creating
              modern websites and web applications.
            </p>
            <p>
              I enjoy learning new technologies, solving problems
              and turning ideas into functional digital experiences.
              My goal is to keep improving and build products that
              people love to use.
            </p>
            <a href="#contact" className="text-link">
              Let's build something together ↗
            </a>
          </div>

          <div className="about-stats">
            {[
              ["04+", "Projects built"],
              ["10+", "Technologies"],
              ["100%", "Learning mindset"],
              ["24/7", "Curiosity"],
            ].map(([number, label]) => (
              <div className="stat-card glass-panel" key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section-wrap content-section" id="skills">
        <div className="section-heading">
          <span className="eyebrow">02 / MY TOOLKIT</span>
          <h2>
            Technologies I <span>work with.</span>
          </h2>
          <p>Tools and technologies I use to bring ideas to life.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card glass-panel" key={skill.name}>
              <span className="skill-index">
                0{index + 1}
              </span>
              <div className="skill-symbol">{skill.symbol}</div>
              <h3>{skill.name}</h3>
              <p>{skill.type}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-wrap content-section" id="projects">
        <div className="section-heading">
          <span className="eyebrow">03 / SELECTED WORK</span>
          <h2>
            Things I've <span>created.</span>
          </h2>
          <p>A collection of projects I've built while learning.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card glass-panel" key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-decoration">
                <span>✳</span>
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="tech-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explore Project <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section-wrap content-section" id="contact">
        <div className="contact-box glass-panel">
          <span className="eyebrow">04 / GET IN TOUCH</span>
          <div className="contact-spark">✳</div>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it real.</span>
          </h2>

          <p>
            Looking for a frontend developer intern or someone
            passionate about building for the web? I'd love to
            connect and hear from you.
          </p>

          <a
            href="mailto:vishal301206@gmail.com"
            className="button-primary"
          >
            Send Me an Email <span>↗</span>
          </a>

          <div className="contact-email">
            vishal301206@gmail.com
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          VISHAL<span>.</span>
        </a>
        <p>Designed & built with passion by Vishal.</p>
        <span>© 2026 All rights reserved.</span>
      </footer>
    </main>
  );
}

export default App;
