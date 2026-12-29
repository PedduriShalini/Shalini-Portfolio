import { useRef, useState } from "react";
import "./App.css";

const skillGroups = [
  {
    title: "Full-Stack Development",
    skills: [
      "HTML5",
      "CSS3",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "REST APIs",
      "Bootstrap",
    ],
  },
  {
    title: "Testing and Tools",
    skills: [
      "Jest",
      "Supertest",
      "Postman",
      "Git",
      "GitHub",
      "Docker",
    ],
  },
  {
    title: "Programming",
    skills: [
      "JavaScript",
      "TypeScript",
      "Java",
      "SQL",
      "OOP",
    ],
  },
];

const experience = [
  {
    role: "MIL-STD-1553 Bus Monitor",
    company: "Defence Research and Development Laboratory (DRDL), DRDO",
    duration: "May 2025 – Oct 2025",
    location: "Hyderabad, Telangana",
    points: [
      "Contributed to a C++ and Qt bus monitor that displayed real-time messages across 31 remote terminals.",
      "Worked on terminal and subaddress selection, message display and automated logging.",
    ],
  },
  {
    role: "Front End Development Intern (Virtual)",
    company: "IBM SkillsBuild",
    duration: "Jun 2024 – Aug 2024",
    location: "",
    points: [
      "Explored front-end development fundamentals using HTML, CSS and JavaScript.",
      "Developed an understanding of responsive web design, page structure and interactive user interfaces.",
    ],
  },
];

const projects = [
  {
    name: "ApplyMate",
    category: "Job Application Tracker",
    description:
      "A MERN-stack application that helps users organize and track their job applications.",
    features: [
      "Search by company or role and filter by stage",
      "Track interviews, offers and response rates",
      "Keep records private with JWT authentication and user-specific queries",
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github:
      "https://github.com/PedduriShalini/ApplyMate--Job-Tracker-Application",
    image: "/images/applymate.png",
  },
  {
    name: "FreshMart",
    category: "E-commerce Web Application",
    description:
      "A grocery store that connects product browsing and cart management with order processing.",
    features: [
      "Separate customer and admin workflows",
      "Stock checks and order totals at checkout",
      "Inventory updates and cancellation handling with MongoDB transactions",
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github: "https://github.com/PedduriShalini/FreshMart",
    image: "/images/freshmart.png",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const preview = useRef(null);

  const [selected, setSelected] = useState(projects[0]);

  function showProject(project) {
    setSelected(project);
    preview.current.showModal();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* NAVIGATION BAR */}

      <header
        className="navbar"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            closeMenu();

            event.currentTarget
              .querySelector(".menu-toggle")
              .focus();
          }
        }}
      >
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          <span aria-hidden="true">✳</span> Shalini
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="site-navigation"
          aria-label="Main"
          className={
            menuOpen ? "nav-links open" : "nav-links"
          }
        >
          {[
            "About",
            "Projects",
            "Experience",
            "Skills",
            "Education",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>

          <a
            onClick={closeMenu}
            className="nav-resume"
            href="/Pedduri_Shalini_Resume.pdf"
            download
          >
            Resume ↓
          </a>
        </nav>
      </header>

      <main>
        {/* HOME SECTION */}

        <section
          id="home"
          className="hero section"
        >
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              Available immediately
            </p>

            <h1>
              Shalini Pedduri<span>.</span>
            </h1>

            <h2>Full Stack Developer</h2>

            <p className="hero-description">
              I build web applications with React, Node.js
              and MongoDB, from job tracking dashboards
              to online stores.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#projects"
              >
                View projects ↓
              </a>

              <a
                className="button button-secondary"
                href="#contact"
              >
                Get in touch ↗
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/PedduriShalini"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/pedduri-shalini-39338b2bb/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}

        <section
          id="about"
          className="section"
        >
          <div className="section-heading">
            <p className="eyebrow">
              01 / BACKGROUND
            </p>

            <h2>About me</h2>
          </div>

          <div className="about-content">
            <p>
              I’m a 2026 Information Technology graduate.
              I built ApplyMate to keep track of job
              applications across portals and FreshMart
              to explore how an online store manages
              inventory.
            </p>

            <p>
              I use Postman to check API responses and
              Git to track changes. I’m especially
              interested in how applications handle
              changing data, such as a product selling
              out during checkout.
            </p>
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section
          id="projects"
          className="section section-tinted"
        >
          <div className="section-heading">
            <p className="eyebrow">
              02 / PORTFOLIO
            </p>

            <h2>Projects</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                id={project.name.toLowerCase()}
                className="project-card"
                key={project.name}
              >
                <button
                  className="project-visual"
                  onClick={() => showProject(project)}
                  aria-label={`Enlarge ${project.name} screenshot`}
                >
                  <span className="window">
                    <span
                      aria-hidden="true"
                      className="bar"
                    >
                      <i />
                      <i />
                      <i />
                    </span>

                    <img
                      loading="lazy"
                      src={project.image}
                      alt={`${project.name} application screenshot`}
                      className="project-image"
                    />
                  </span>
                </button>

                <div className="project-body">
                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul className="feature-list">
                    {project.features.map((feature) => (
                      <li key={feature}>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} source code on GitHub`}
                    >
                      GitHub ↗
                    </a>

                    <button
                      onClick={() => showProject(project)}
                    >
                      View screenshot ⤢
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}

        <section
          id="experience"
          className="section section-tinted"
        >
          <div className="section-heading">
            <p className="eyebrow">
              03 / EXPERIENCE
            </p>

            <h2>Industry project &amp; internship</h2>
          </div>

          <div className="internship-list">
            {experience.map((entry) => (
              <article
                className="internship-card"
                key={entry.company}
              >
                <h3>{entry.company}</h3>

                <p className="internship-role">
                  {entry.role}
                </p>

                <p className="education-meta">
                  {entry.duration}
                </p>

                {entry.location && (
                  <p className="internship-location">
                    {entry.location}
                  </p>
                )}

                {entry.points && (
                  <ul className="internship-points">
                    {entry.points.map((point, index) => (
                      <li key={index}>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}

        <section
          id="skills"
          className="section"
        >
          <div className="section-heading">
            <p className="eyebrow">
              04 / TOOLKIT
            </p>

            <h2>Skills &amp; tools</h2>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div
                className="skill-group"
                key={group.title}
              >
                <h3>{group.title}</h3>

                <div className="skills-grid">
                  {group.skills.map((skill) => (
                    <div
                      className="skill-chip"
                      key={skill}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}

        <section
          id="education"
          className="section"
        >
          <div className="section-heading">
            <p className="eyebrow">
              05 / EDUCATION
            </p>

            <h2>Education</h2>
          </div>

          <div className="education-list">
            <article className="education-card">
              <div className="education-icon">
                B.Tech
              </div>

              <div>
                <h3>
                  Bachelor of Technology — Information Technology
                </h3>

                <p>
                  Malla Reddy College of Engineering for Women
                </p>

                <p className="education-meta">
                  2023–2026 · CGPA: 9.40 / 10.0
                </p>
              </div>
            </article>

            <article className="education-card">
              <div className="education-icon">
                Diploma
              </div>

              <div>
                <h3>
                  Diploma in Electronics and Communication Engineering
                </h3>

                <p>
                  Central Institute of Tool Design
                </p>

                <p className="education-meta">
                  2020–2023 · CGPA: 8.90 / 10.0
                </p>
              </div>
            </article>

            <article className="education-card">
              <div className="education-icon">
                SSC
              </div>

              <div>
                <h3>Secondary School Certificate</h3>

                <p>Krishnaveni Talent School</p>

                <p className="education-meta">
                  2019–2020 · CGPA: 10.0 / 10.0
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CONTACT SECTION */}

        <section
          id="contact"
          className="section contact-section"
        >
          <p className="eyebrow">
            LET'S CONNECT
          </p>

          <h2>Let’s talk about opportunities.</h2>

          <p>
            I’m available immediately for full-stack,
            frontend and software engineering roles
            across India. I’m open to relocation and
            remote work.
          </p>

          <a
            className="button button-primary"
            href="mailto:peddurishalini2005@gmail.com"
          >
            Email Me
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/PedduriShalini"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pedduri-shalini-39338b2bb/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="/Pedduri_Shalini_Resume.pdf"
              download
            >
              Download Resume
            </a>
          </div>
        </section>
      </main>

      {/* PROJECT SCREENSHOT POPUP */}

      <dialog
        ref={preview}
        aria-label={selected.name + " screenshot"}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            preview.current.close();
          }
        }}
      >
        <div>
          <strong>{selected.name}</strong>

          <button
            onClick={() => preview.current.close()}
          >
            Close ×
          </button>
        </div>

        <img
          src={selected.image}
          alt={selected.name + " interface"}
        />
      </dialog>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo">
          <span aria-hidden="true">✳</span> Shalini
        </a>

        <p>Built by Shalini Pedduri.</p>

        <a href="#home">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}

export default App;