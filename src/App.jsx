
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

const SERVICE_ID = "service_5xaxst9";
const TEMPLATE_ID = "template_q1szsoh";
const PUBLIC_KEY = "PwdGEd1FKsRvujaPO";

const chapters = [
  { id: "home", number: "00", label: "INTRO" },
  { id: "about", number: "01", label: "ABOUT" },
  { id: "skills", number: "02", label: "SKILLS" },
  { id: "experience", number: "03", label: "EXPERIENCE" },
  { id: "projects", number: "04", label: "PROJECTS" },
  { id: "interests", number: "05", label: "INTERESTS" },
  { id: "contact", number: "06", label: "CONTACT" },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Vite",
  "REST APIs",
  "Git",
  "GitHub",
  "Responsive Design",
  "Supabase",
];

const projects = [
  {
    number: "01",
    name: "MediCart+",
    tech: "REACT · CSS · SUPABASE · VITE",
    description:
      "A modern medicine e-commerce demo featuring product browsing, cart, wishlist, order tracking and an admin dashboard.",
    link: "https://github.com/vishal301206-dot/medicart",
    label: "VIEW SOURCE CODE ↗",
  },
  {
    number: "02",
    name: "Daily News App",
    tech: "HTML · CSS · JAVASCRIPT · NEWS API",
    description:
      "A responsive news application designed to explore headlines and discover news through search.",
    link: "https://github.com/vishal301206-dot/NEWS-APP",
    label: "VIEW SOURCE CODE ↗",
  },
  {
    number: "03",
    name: "My Social Links",
    tech: "HTML · CSS · JAVASCRIPT",
    description:
      "A personal social links page with QR code and visitor counter features.",
    link: "https://vishal301206-dot.github.io/my-social-links/",
    label: "LIVE PROJECT ↗",
  },
];

function App() {
  const [activeChapter, setActiveChapter] = useState("home");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      chapters.forEach((chapter) => {
        const section = document.getElementById(chapter.id);

        if (section && window.scrollY >= section.offsetTop - 180) {
          current = chapter.id;
        }
      });

      setActiveChapter(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleStageMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({ x: y * -12, y: x * 14 });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    setSending(true);
    setFormStatus("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          title: formData.subject,
          subject: formData.subject,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        PUBLIC_KEY
      );

      setFormStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      setFormStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="portfolio">
      <div className="background-grid" />

      <header className="topbar">
        <a href="#home" className="brand">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>Vishal Kumar</span>
        </a>

        <nav className="top-links">
          <a href="mailto:vishal301206@gmail.com">Email</a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/vishal301206-dot"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href="#contact" className="contact-pill">
            Contact <span>●</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">CHAPTER 00 — INTRO</p>

            <h1>
              VISHAL
              <br />
              KUMAR
            </h1>

            <h2>
              BCA Student <span>·</span> Frontend Developer
            </h2>

            <p className="hero-description">
              I build modern, responsive web experiences with a passion for
              technology, creative interfaces and continuous learning.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                VIEW MY WORK ↗
              </a>

              <a href="#contact" className="secondary-button">
                CONTACT ME
              </a>

              <a
                href="/resume.pdf"
                download="Vishal_Kumar_Prasad_Resume.pdf"
                className="secondary-button"
              >
                DOWNLOAD RESUME ↓
              </a>
            </div>

            <a href="#about" className="scroll-hint">
              SCROLL TO EXPLORE ↓
            </a>
          </div>

          <div
            className="hero-stage"
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="stage-glow" />
            <div className="stage-grid" />
            <div className="outer-orbit" />
            <div className="portrait-orbit" />

            <div className="stage-particles">
              {Array.from({ length: 12 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>

            <div
              className="portrait-3d"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="portrait-frame">
                <img src="/vishal.jpg" alt="Vishal Kumar" />
              </div>
            </div>

            <div className="platform">
              <div className="platform-top" />
              <div className="platform-name">VISHAL KUMAR</div>
            </div>

            <div className="stage-coordinate">
              22°34' N — 88°22' E
            </div>
          </div>

          <aside className="profile-index">
            <p className="eyebrow">PROFILE INDEX</p>

            <strong>BCA STUDENT</strong>
            <strong>FRONTEND DEVELOPER</strong>
            <strong>WEB DEVELOPMENT ENTHUSIAST</strong>
            <strong>TECH LOVER</strong>
            <strong>OPEN TO OPPORTUNITIES</strong>

            <div className="profile-rule" />

            <p className="education">
              <span>⌂</span> BCA Student
              <br />
              <small>Building skills through projects</small>
            </p>
          </aside>
        </section>

        <nav className="chapter-nav">
          {chapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={activeChapter === chapter.id ? "active" : ""}
            >
              <span>{chapter.number}</span> {chapter.label}
            </a>
          ))}
        </nav>

        <section className="content-section about-section" id="about">
          <p className="eyebrow">CHAPTER 01 — ABOUT ME</p>

          <h2>
            BEHIND THE
            <br />
            <em>INTERFACE.</em>
          </h2>

          <p className="section-copy">
            I'm Vishal Kumar Prasad, a BCA student and aspiring Frontend
            Developer. I enjoy creating clean, responsive and user-friendly
            websites. I work with HTML, CSS, JavaScript and React, and keep
            learning new technologies by building practical projects.
          </p>

          <div className="stat-row">
            <div>
              <b>10+</b>
              <span>TECHNOLOGIES</span>
            </div>

            <div>
              <b>05</b>
              <span>PORTFOLIO PROJECTS</span>
            </div>

            <div>
              <b>100%</b>
              <span>LEARNING MODE</span>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <p className="eyebrow">CHAPTER 02 — MY TOOLKIT</p>

          <h2>
            TECHNICAL
            <br />
            <em>SKILLS.</em>
          </h2>

          <p className="section-copy">
            Technologies and tools I use to build responsive and interactive
            web experiences.
          </p>

          <div className="skill-list">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {skill}
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section
          className="content-section experience-section"
          id="experience"
        >
          <p className="eyebrow">CHAPTER 03 — EXPERIENCE</p>

          <h2>
            WHERE I'VE
            <br />
            <em>WORKED.</em>
          </h2>

          <article className="experience-card">
            <div>
              <span className="experience-year">2025 — 2026</span>
              <h3>ESTREE</h3>
              <p>Designer Clothing Store</p>
            </div>

            <div className="experience-details">
              <h4>Customer Handling & Stock Management</h4>
              <p>Kolkata, West Bengal</p>
              <p>
                One year of experience assisting customers, supporting product
                selection, managing stock and helping with day-to-day store
                operations.
              </p>
            </div>
          </article>

          <article className="experience-card">
            <div>
              <span className="experience-year">6 MONTHS</span>
              <h3>AKSHARUM</h3>
              <p>Web Development Intern · Work From Home</p>
            </div>

            <div className="experience-details">
              <h4>Web Development Internship</h4>
              <p>EdTech / School ERP</p>
              <p>
                Internship experience with a company developing a cloud-based
                School ERP platform.
              </p>
            </div>
          </article>
        </section>

        <section className="content-section projects-section" id="projects">
          <p className="eyebrow">CHAPTER 04 — SELECTED WORK</p>

          <h2>
            DIGITAL
            <br />
            <em>PROJECTS.</em>
          </h2>

          <p className="section-copy">
            A selection of projects built while exploring frontend development
            and practical web technologies.
          </p>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-meta">
                  <b>{project.number}</b>
                  <span>FEATURED PROJECT</span>
                </div>

                <div className="project-visual">
                  <span>{project.number}</span>
                  <div className="project-orbit" />
                  <div className="project-cross">✳</div>
                </div>

                <p className="project-tech">{project.tech}</p>
                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.label}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section interests-section" id="interests">
          <p className="eyebrow">CHAPTER 05 — BEYOND CODE</p>

          <h2>
            ALWAYS
            <br />
            <em>EXPLORING.</em>
          </h2>

          <p className="section-copy">
            Interested in frontend development, creative UI design, emerging
            technologies, problem solving and learning through real-world
            projects.
          </p>

          <div className="interest-list">
            <span>01 / WEB DEVELOPMENT</span>
            <span>02 / CREATIVE DESIGN</span>
            <span>03 / NEW TECHNOLOGIES</span>
            <span>04 / CONTINUOUS LEARNING</span>
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <p className="eyebrow">CHAPTER 06 — LET'S CONNECT</p>

          <h2>
            HAVE A
            <br />
            <em>PROJECT?</em>
          </h2>

          <p className="section-copy">
            Have an opportunity or project in mind? Send me a message directly
            through this form.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              YOUR NAME
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </label>

            <label>
              YOUR EMAIL
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </label>

            <label>
              SUBJECT
              <input
                type="text"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
              />
            </label>

            <label>
              MESSAGE
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
              />
            </label>

            <button
              type="submit"
              className="primary-button"
              disabled={sending}
            >
              {sending ? "SENDING..." : "SEND MESSAGE ↗"}
            </button>

            {formStatus === "success" && (
              <p className="form-success">
                Message sent successfully! Thank you for contacting me.
              </p>
            )}

            {formStatus === "error" && (
              <p className="form-error">
                Message could not be sent. Please try again or email me
                directly.
              </p>
            )}
          </form>

          <a
            className="contact-email"
            href="mailto:vishal301206@gmail.com"
          >
            vishal301206@gmail.com ↗
          </a>

          <div className="social-row">
            <a
              href="https://github.com/vishal301206-dot"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>
          </div>

          <a
            href="/resume.pdf"
            download="Vishal_Kumar_Prasad_Resume.pdf"
            className="primary-button"
          >
            DOWNLOAD MY RESUME ↓
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 VISHAL KUMAR PRASAD</span>
        <span>DESIGNED & BUILT WITH PASSION</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;