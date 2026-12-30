import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "MediCart", desc: "Healthcare e-commerce platform", link: "https://medicart-web.vercel.app/", number: "01", tech: "REACT • WEB", symbol: "✚" },
  { title: "Weather App", desc: "Live weather using API integration", link: "https://vishal301206-dot.github.io/weather-app/", number: "02", tech: "JAVASCRIPT • API", symbol: "☼" },
  { title: "GitHub Explorer", desc: "Explore GitHub profiles and repositories", link: "https://vishal301206-dot.github.io/github-explorer/", number: "03", tech: "API • JAVASCRIPT", symbol: "⌘" },
  { title: "My Social Links", desc: "All my social links in one place", link: "https://vishal301206-dot.github.io/my-social-links/", number: "04", tech: "WEB DESIGN", symbol: "↗" },
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "React.js", "API Integration",
  "Async/Await", "Git", "GitHub", "Responsive Design", "Vite",
];

function ThreeScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch (error) {
      console.error("WebGL unavailable:", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );
    camera.position.z = 7;

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.TorusKnotGeometry(1.35, 0.38, 180, 24, 2, 3);
    const material = new THREE.MeshStandardMaterial({
      color: 0x9b63ff,
      metalness: 0.75,
      roughness: 0.22,
      wireframe: true,
    });

    const knot = new THREE.Mesh(geometry, material);
    group.add(knot);

    const innerGeometry = new THREE.IcosahedronGeometry(0.65, 2);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9baff,
      metalness: 0.85,
      roughness: 0.15,
      wireframe: true,
    });

    const inner = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(inner);

    const rings = [];

    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.15 + i * 0.25, 0.008, 8, 160),
        new THREE.MeshBasicMaterial({
          color: 0x9d6bff,
          transparent: true,
          opacity: 0.5,
        })
      );
      ring.rotation.x = Math.PI / 2 + i * 0.35;
      ring.rotation.y = i * 0.7;
      group.add(ring);
      rings.push(ring);
    }

    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xc39aff,
      size: 0.025,
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const purpleLight = new THREE.PointLight(0x9c55ff, 35);
    purpleLight.position.set(3, 3, 4);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x4433ff, 20);
    blueLight.position.set(-4, -2, 2);
    scene.add(blueLight);

    let mouseX = 0;
    let mouseY = 0;
    let frameId;

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.8;
      mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      group.rotation.y += (mouseX * 0.7 - group.rotation.y) * 0.025;
      group.rotation.x += (mouseY * 0.7 - group.rotation.x) * 0.025;

      knot.rotation.x = elapsed * 0.12;
      knot.rotation.z = elapsed * 0.08;
      inner.rotation.x = -elapsed * 0.25;
      inner.rotation.y = elapsed * 0.3;

      rings.forEach((ring, index) => {
        ring.rotation.z = elapsed * (0.1 + index * 0.04);
      });

      particles.rotation.y = elapsed * 0.015;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);

      geometry.dispose();
      material.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      rings.forEach((ring) => {
        ring.geometry.dispose();
        ring.material.dispose();
      });

      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="three-canvas" />;
}

function App() {
  const mainRef = useRef(null);
  const profileRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [cursorActive, setCursorActive] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let frame;

    const updateLoader = (now) => {
      const value = Math.min(100, Math.round((now - start) / 13));
      setProgress(value);

      if (value < 100) {
        frame = requestAnimationFrame(updateLoader);
      } else {
        setTimeout(() => setLoading(false), 350);
      }
    };

    frame = requestAnimationFrame(updateLoader);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    const onOver = (e) => setCursorActive(!!e.target.closest("a, button"));

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  useEffect(() => {
  if (loading) return;

  const ctx = gsap.context(() => {
    // Hero entrance
    gsap.from(".hero-copy > *", {
      opacity: 0,
      y: 60,
      duration: 1.1,
      stagger: 0.16,
      ease: "power4.out",
    });

    gsap.from(".profile-card", {
      opacity: 0,
      scale: 0.75,
      rotateY: -25,
      duration: 1.5,
      ease: "power3.out",
    });

    // Cinematic section reveal
    gsap.utils.toArray(".section").forEach((section) => {
      const elements = section.querySelectorAll(
        ".eyebrow, h2, .section-text, .stats, .skill-list, .project-card, .contact-email, .socials"
      );

      gsap.fromTo(
        elements,
        {
          opacity: 0,
          y: 55,
          rotateX: 5,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Project cards subtle entrance
    gsap.utils.toArray(".project-card").forEach((card, index) => {
      gsap.fromTo(
        card,
        { scale: 0.94 },
        {
          scale: 1,
          duration: 0.8,
          delay: index * 0.08,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    ScrollTrigger.refresh();
  }, mainRef);

  return () => ctx.revert();
}, [loading]);

  const moveProfile = (e) => {
    const card = profileRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform =
      `perspective(900px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  };

  const resetProfile = () => {
    if (profileRef.current) profileRef.current.style.transform = "";
  };

  return (
    <>
      {loading && (
        <div className="loader-screen">
          <div className="loader-logo">VK<span>.</span></div>
          <div className="loader-track"><div style={{ width: `${progress}%` }} /></div>
          <div className="loader-bottom">
            <span>CREATING EXPERIENCE</span>
            <span>{progress}%</span>
          </div>
        </div>
      )}

      <div
        className={`custom-cursor ${cursorActive ? "cursor-active" : ""}`}
        style={{ left: cursor.x, top: cursor.y }}
      />

      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <main ref={mainRef}>
        <div className="mouse-glow"></div>

        <nav className="navbar">
          <a className="logo" href="#home">VK<span>.</span></a>
          <div className="navlinks">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="mailto:vishal301206@gmail.com">Let's Talk ↗</a>
        </nav>

        <section className="hero" id="home">
          <div className="hero-glow"></div>

          <div className="hero-copy">
            <p className="eyebrow">✦ AVAILABLE FOR INTERNSHIPS</p>
            <h1>CREATIVE<br /><span>FRONTEND</span><br />DEVELOPER<span className="dot">.</span></h1>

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
            <div className="three-stage"><ThreeScene /></div>
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div
              className="profile-card"
              ref={profileRef}
              onMouseMove={moveProfile}
              onMouseLeave={resetProfile}
            >
              <div className="card-top">
                <span>PORTFOLIO / 2026</span><span>✳</span>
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
            {skills.map((skill) => <span key={skill}>{skill} ↗</span>)}
          </div>
        </section>

        <section className="projects section" id="projects">
          <p className="eyebrow">03 / SELECTED WORK</p>
          <h2>Things I've <span>built.</span></h2>
          <div className="project-grid">
            {projects.map((project) => (
              <a
                className="project-card"
                href={project.link}
                target="_blank"
                rel="noreferrer"
                key={project.number}
              >
                <div className="project-number">{project.number} / 04 <span>↗</span></div>
                <div className="project-art">{project.symbol}</div>
                <span className="project-tech">{project.tech}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <span className="view-project">VIEW PROJECT ↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <p className="eyebrow">04 / GET IN TOUCH</p>
          <h2>Have a project<br />in <span>mind?</span></h2>
          <a className="contact-email" href="mailto:vishal301206@gmail.com">
            vishal301206@gmail.com ↗
          </a>
          <div className="socials">
            <a href="https://github.com/vishal301206-dot" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/vishal-kumar-prasad-8b305643b/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </section>

        <footer>
          © 2026 VISHAL KUMAR PRASAD
          <span>CRAFTED WITH PASSION ✦</span>
        </footer>
      </main>
    </>
  );
}

export default App;