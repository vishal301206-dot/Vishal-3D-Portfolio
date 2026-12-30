import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "MediCart",
    desc: "Healthcare e-commerce platform",
    link: "https://medicart-web.vercel.app/",
    number: "01",
    tech: "REACT • WEB",
    symbol: "✚",
  },
  {
    title: "Weather App",
    desc: "Live weather using API integration",
    link: "https://vishal301206-dot.github.io/weather-app/",
    number: "02",
    tech: "JAVASCRIPT • API",
    symbol: "☼",
  },
  {
    title: "GitHub Explorer",
    desc: "Explore GitHub profiles and repositories",
    link: "https://vishal301206-dot.github.io/github-explorer/",
    number: "03",
    tech: "API • JAVASCRIPT",
    symbol: "⌘",
  },
  {
    title: "My Social Links",
    desc: "All my social links in one place",
    link: "https://vishal301206-dot.github.io/my-social-links/",
    number: "04",
    tech: "WEB DESIGN",
    symbol: "↗",
  },
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "React.js", "API Integration",
  "Async/Await", "Git", "GitHub", "Responsive Design", "Vite",
];

function App() {
  const heroRef = useRef(null);
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        opacity: 0,
        y: 45,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(".hero-visual", {
        opacity: 0,
        x: 100,
        rotateY: -25,
        duration: 1.4,
        ease: "power3.out",
      });

      gsap.to(".hero-visual", {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.utils.toArray(".section").forEach((section) => {
        const items = section.querySelectorAll(
          ".eyebrow, h2, .section-text, .stats, .skill-list, .project-card, .contact-email, .socials"
        );

        gsap.from(items, {
          opacity: 0,
          y: 55,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const rect = mainRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mainRef.current.style.setProperty("--mouse-x", `${x}px`);
    mainRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const moveCard = (e, ref) => {
    const card = ref.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform =
      `perspective(900px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) translateY(-5px)`;
  };

  const resetCard = (ref) => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <main ref={mainRef} onMouseMove={handleMouseMove}>
      <div className="mouse-glow"></div>
      <div className="background-grid"></div>

      <nav className="navbar">
        <a className="logo" href="#home">VK<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:vishal301206@gmail.com">
          Let's Talk ↗
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-glow"></div>

        <div className="hero-copy">
          <p className="eyebrow">✦ AVAILABLE FOR INTERNSHIPS</p>

          <h1>
            CREATIVE<br />
            <span>FRONTEND</span><br />
            DEVELOPER<span className="dot">.</span>
          </h1>

          <p className="intro">
            Hi, I'm <b>Vishal Kumar Prasad</b>. I build modern,
            interactive and beautiful web experiences.
          </p>

          <div className="hero-actions">
            <a className="primary-btn" href="#projects">Explore Projects ↗</a>
            <a className="text-btn" href="#contact">Let's connect</a>
          </div>

          <div className="hero-meta">
            <span>BASED IN INDIA</span>
            <span>REACT.JS DEVELOPER</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          <div
            className="profile-card"
            ref={heroRef}
            onMouseMove={(e) => moveCard(e, heroRef)}
            onMouseLeave={() => resetCard(heroRef)}
          >
            <div className="card-top">
              <span>PORTFOLIO / 2026</span>
              <span>✳</span>
            </div>

            <img src="/vishal.jpg" alt="Vishal Kumar Prasad" />

            <div className="profile-caption">
              <span>DESIGN • DEVELOP • CREATE</span>
              <h2>VISHAL KUMAR</h2>
              <p>Frontend Developer</p>
            </div>
          </div>

          <div className="floating-tag tag-one">✦ React.js</div>
          <div className="floating-tag tag-two">✧ Creative Mind</div>
          <div className="floating-tag tag-three">{"<"} Code / {">"}</div>
        </div>

        <a className="scroll-down" href="#about">SCROLL TO EXPLORE ↓</a>
      </section>

      <section className="about section" id="about">
        <p className="eyebrow">01 / ABOUT ME</p>
        <h2>Turning ideas into<br /><span>digital experiences.</span></h2>
        <p className="section-text">
          I'm a BCA student and aspiring Frontend Developer passionate
          about creating responsive websites and interactive user experiences.
          I enjoy learning new technologies and building projects that solve real problems.
        </p>

        <div className="stats">
          <div><strong>04+</strong><span>PROJECTS</span></div>
          <div><strong>10+</strong><span>TECH SKILLS</span></div>
          <div><strong>100%</strong><span>PASSION</span></div>
        </div>
      </section>

      <section className="skills section" id="skills">
        <p className="eyebrow">02 / MY TOOLKIT</p>
        <h2>Skills & <span>Technologies.</span></h2>

        <div className="skill-list">
          {skills.map((skill) => (
            <span key={skill}>{skill} ↗</span>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <p className="eyebrow">03 / SELECTED WORK</p>
        <h2>Things I've <span>built.</span></h2>

        <div className="project-grid">
          {projects.map((project) => {
            const cardRef = { current: null };

            return (
              <a
                className="project-card"
                href={project.link}
                target="_blank"
                rel="noreferrer"
                key={project.number}
                onMouseMove={(e) => {
                  const card = e.currentTarget;
                  const rect = card.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  card.style.transform =
                    `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-7px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
              >
                <div className="project-number">
                  {project.number} / 04 <span>↗</span>
                </div>
                <div className="project-art">{project.symbol}</div>
                <span className="project-tech">{project.tech}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <span className="view-project">VIEW PROJECT ↗</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">04 / GET IN TOUCH</p>
        <h2>Have a project<br />in <span>mind?</span></h2>

        <a className="contact-email" href="mailto:vishal301206@gmail.com">
          vishal301206@gmail.com ↗
        </a>

        <div className="socials">
          <a href="https://github.com/vishal301206-dot" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/vishal-kumar-prasad-8b305643b/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </section>

      <footer>
        © 2026 VISHAL KUMAR PRASAD
        <span>CRAFTED WITH PASSION ✦</span>
      </footer>
    </main>
  );
}

export default App;