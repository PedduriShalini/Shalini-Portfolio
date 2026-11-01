import { useState } from "react";
import "./App.css";

const skillGroups = [
  {
    title: "Full-Stack Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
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
    title: "QA Engineering",
    skills: [
      "Manual Testing Basics",
      "Test Case Writing",
      "Functional Testing",
      "Regression Testing",
      "Bug Reporting",
      "API Testing with Postman",
    ],
  },
  {
    title: "Programming and Tools",
    skills: ["Java", "SQL", "OOP", "Git", "GitHub", "VS Code", "Postman"],
  },
];

const internships = [
  {
    role: "Internship Trainee",
    company: "Defence Research and Development Laboratory (DRDL), DRDO",
    duration: "May 2025 – Jun 2025",
    location: "Hyderabad, Telangana",
    points: [
      "Contributed to a real-time Bus Monitor System based on the MIL-STD-1553 protocol, monitoring communication across 31 Remote Terminals.",
      "Used C++ and Qt to build the monitoring interface, real-time message display, and dynamic RT-SA selection, with automated message logging and data capture.",
      "Followed structured documentation, debugging, and reporting workflows in a formal R&D environment.",
    ],
  },
  {
    role: "Front End Development Intern",
    company: "IBM SkillsBuild",
    duration: "Jun 2024 – Aug 2024",
    location: "",
    points: [
      "Developed responsive web pages and UI components using HTML, CSS, JavaScript, and React.",
      "Implemented form validation, debugged front-end issues, and used Git for version control.",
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
      "Manage job application details",
      "Organize application records",
      "Connect the frontend with backend APIs",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    github:
      "https://github.com/PedduriShalini/ApplyMate--Job-Tracker-Application",
    demo: "",
    image: "/images/applymate.png",
  },
  {
    name: "FreshMart",
    category: "E-commerce Web Application",
    description:
      "A full-stack shopping application with product management, category filtering, authentication, and cart functionality.",
    features: [
      "Login and signup",
      "Admin product management",
      "Category filtering and shopping cart",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/PedduriShalini/FreshMart",
    demo: "",
    image: "/images/freshmart.png",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Shalini<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[
            "About",
            "Internships",
            "Skills",
            "Projects",
            "Education",
            "Contact",
          ].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}

          <a className="nav-resume" href="/Pedduri_Shalini_Resume.pdf" download>
            Download Resume
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              FULL-STACK DEVELOPMENT & QA ENGINEERING
            </p>

            <h1>
              Hi, I'm <span>Shalini Pedduri.</span>
            </h1>

            <h2>I enjoy building and improving web applications.</h2>

            <p className="hero-description">
              I'm an Information Technology graduate interested in full-stack
              development and software testing. I enjoy learning how
              applications work, building useful features, and checking that
              they behave as expected.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View My Projects
              </a>

              <a className="button button-secondary" href="#contact">
                Contact Me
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

          <div className="hero-card">
            <p className="hero-card-label">A LITTLE ABOUT MY WORK</p>

            <h3>Building. Testing. Improving.</h3>

            <p>
              I enjoy creating web applications, connecting frontend interfaces
              with backend services, and making sure features work as expected.
            </p>

            <div className="hero-skills">
              <span>React</span>
              <span>Node.js</span>
              <span>Java</span>
              <span>Software Testing</span>
            </div>

            <a href="#about" className="hero-card-link">
              More about me →
            </a>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>About Me</h2>
          </div>

          <div className="about-content">
            <p>
              I'm an Information Technology graduate who enjoys learning how
              software works and building useful applications. I've worked on
              web development projects that helped me understand frontend
              development, backend functionality, and databases.
            </p>

            <p>
              I'm also interested in software testing, finding issues, and
              making applications more reliable. I'm looking forward to starting
              my career, applying my skills to real-world problems, and learning
              from an experienced team.
            </p>
          </div>
        </section>

        <section id="internships" className="section section-tinted">
          <div className="section-heading">
            <p className="eyebrow">EXPERIENCE</p>
            <h2>Internship Experience</h2>
            <p>My practical learning and technical experience.</p>
          </div>

          <div className="internship-list">
            {internships.map((internship) => (
              <article className="internship-card" key={internship.company}>
                <h3>{internship.company}</h3>

                <p className="internship-role">{internship.role}</p>

                <p className="education-meta">{internship.duration}</p>

                {internship.location && (
                  <p className="internship-location">{internship.location}</p>
                )}

                <ul className="internship-points">
                  {internship.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>Skills and Technologies</h2>
            <p>
              Skills related to web development, programming, and software
              testing. Keep this list aligned with what you can explain.
            </p>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>

                <div className="skills-grid">
                  {group.skills.map((skill) => (
                    <div className="skill-chip" key={skill}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section section-tinted">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Projects</h2>
            <p>
              Applications I've worked on while learning and practising
              full-stack development.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={`${project.name} application screenshot`}
                    className="project-image"
                  />
                </div>

                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>

                  <ul className="feature-list">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        View Source Code ↗
                      </a>
                    ) : (
                      <span className="link-placeholder">Add GitHub link</span>
                    )}

                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-heading">
            <p className="eyebrow">EDUCATION</p>
            <h2>Academic Background</h2>
          </div>

          <div className="education-list">
            <article className="education-card">
              <div className="education-icon">B.Tech</div>
              <div>
                <h3>Bachelor of Technology — Information Technology</h3>
                <p>Malla Reddy Engineering College for Women</p>
                <p className="education-meta">2023–2026 · CGPA: 9.40 / 10.0</p>
              </div>
            </article>

            <article className="education-card">
              <div className="education-icon">Diploma</div>
              <div>
                <h3>Diploma in Electronics and Communication Engineering</h3>
                <p>Central Institute of Tool Design</p>
                <p className="education-meta">2020–2023 · CGPA: 8.90 / 10.0</p>
              </div>
            </article>
            <article className="education-card">
              <div className="education-icon">SSC</div>
              <div>
                <h3>Secondary School Certificate</h3>
                <p>Krishnaveni Talent School</p>
                <p className="education-meta">2019–2020 · CGPA: 10.0 / 10.0</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Let's talk about opportunities.</h2>

          <p>
            I'm interested in entry-level opportunities in full-stack
            development and QA engineering where I can contribute, learn, and
            grow as part of a team.
          </p>

          {/* Replace with your professional email address. */}
          <a
            className="button button-primary"
            href="https://mailto:peddurishalini2005@gmail.com"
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

            {/* Replace with your personal LinkedIn profile URL. */}
            <a
              href="https://www.linkedin.com/in/pedduri-shalini-39338b2bb/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a href="/Pedduri_Shalini_Resume.pdf" download>
              Download Resume
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          Shalini<span>.</span>
        </a>
        <p>Built by Shalini Pedduri.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
