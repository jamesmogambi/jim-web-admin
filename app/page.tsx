const projects = [
  {
    number: "01",
    title: "Creative Studio Website",
    category: "Website Development",
    description:
      "A modern website concept for a creative studio, designed to showcase services, work, and brand identity.",
    tech: ["HTML", "CSS", "Responsive Design"],
    style: "project-one",
  },
  {
    number: "02",
    title: "Lifestyle Blog",
    category: "Content Management",
    description:
      "A content-focused blog with a clean layout, readable typography, and organized articles.",
    tech: ["CMS", "Content Strategy", "SEO"],
    style: "project-two",
  },
  {
    number: "03",
    title: "Business Landing Page",
    category: "Web Development",
    description:
      "A responsive landing page designed to introduce a business, highlight services, and encourage engagement.",
    tech: ["Next.js", "CSS", "UI Design"],
    style: "project-three",
  },
];

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Building clean, responsive, and user-friendly websites with modern web technologies.",
  },
  {
    number: "02",
    title: "Content Management",
    description:
      "Updating website content, uploading images, formatting pages, and keeping information organized.",
  },
  {
    number: "03",
    title: "Website Maintenance",
    description:
      "Helping websites stay fresh, functional, consistent, and easy to navigate.",
  },
  {
    number: "04",
    title: "E-commerce Specialist",
    description:
      "Managing product catalogs, updating prices, optimizing listings, and growing online store traffic.",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "Next.js",
  "Responsive Design",
  "CMS Management",
  "Content Editing",
  "SEO Basics",
  "Website Maintenance",
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          YOUR<span>.</span>NAME
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">What I do</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-contact">
            Let's talk ↗
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero section-padding" id="home">
        <div className="hero-top">
          <span className="availability">
            <span className="availability-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>

          <span className="hero-location">WEB · CONTENT · DIGITAL</span>
        </div>

        <h1>
          I build websites
          <br />& manage <span className="highlight">digital</span>
          <br />
          experiences<span className="period">.</span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            I bring content and code together to create purposeful websites that
            are visually engaging, easy to navigate, and built with the user in
            mind.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              Explore my work <span>↗</span>
            </a>

            <a href="#contact" className="button-secondary">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="decoration-circle">
            <span>DESIGN</span>
            <span>•</span>
            <span>DEVELOP</span>
            <span>•</span>
            <span>MANAGE</span>
            <span>•</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section-padding" id="about">
        <div className="section-label">
          <span>01 / ABOUT ME</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>

        <div className="about-content">
          <h2>
            Bridging the gap between <span>content</span> and
            <span> technology.</span>
          </h2>

          <div className="about-text">
            <p>
              Web content manager working with Next.js, JavaScript, HTML and
              CSS, and Sanity CMS. I optimize pages to be found through SEO, AEO
              and GEO.
            </p>
            <p>
              I've built a 23-product catalog, rebuilt a landing page, and
              written a publishing checklist. I update prices from CSV files,
              compress images for speed, and check pages for accessibility.
            </p>

            <a href="#contact" className="text-link">
              Let's work together →
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services section-padding" id="services">
        <div className="section-label">
          <span>02 / WHAT I DO</span>
          <span>MY SERVICES</span>
        </div>

        <h2 className="section-heading">
          Ideas into digital
          <br />
          <span>experiences.</span>
        </h2>

        <div className="services-list">
          {services.map((service) => (
            <div className="service-item" key={service.number}>
              <span className="service-number">{service.number}</span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <span className="service-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects section-padding" id="projects">
        <div className="section-label">
          <span>03 / SELECTED WORK</span>
          <span>MY PROJECTS</span>
        </div>

        <div className="projects-heading">
          <h2 className="section-heading">
            Things I've <span>worked on.</span>
          </h2>

          <p>
            A collection of projects showcasing my development, content
            management, and creative skills.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.style}`}>
                <div className="mockup-window">
                  <div className="mockup-top">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="mockup-content">
                    <div className="mockup-label">{project.category}</div>

                    <div className="mockup-title">{project.title}</div>

                    <div className="mockup-line"></div>
                    <div className="mockup-line short"></div>

                    <div className="mockup-shape"></div>
                  </div>
                </div>

                <span className="project-visual-number">
                  PROJECT {project.number}
                </span>
              </div>

              <div className="project-info">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span>↗</span>
                </div>

                <span className="project-category">{project.category}</span>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="projects-note">
          These project previews are placeholders. Replace them with screenshots
          and links to your actual work.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills section-padding" id="skills">
        <div className="section-label">
          <span>04 / MY TOOLKIT</span>
          <span>SKILLS & TECHNOLOGIES</span>
        </div>

        <div className="skills-content">
          <h2 className="section-heading">
            Tools I use to
            <br />
            <span>make things happen.</span>
          </h2>

          <p>
            I'm growing my skills across development and content management,
            combining technical knowledge with creativity and attention to
            detail.
          </p>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span>0{index + 1}</span>
                <h3>{skill}</h3>
                <span className="skill-plus">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section-padding" id="contact">
        <div className="section-label">
          <span>05 / GET IN TOUCH</span>
          <span>LET'S CONNECT</span>
        </div>

        <div className="contact-content">
          <span className="contact-small">HAVE A PROJECT OR OPPORTUNITY?</span>

          <h2>
            Let's create
            <br />
            something <span>great.</span>
          </h2>

          <p>
            I'm open to opportunities, collaborations, and projects where I can
            contribute, learn, and grow.
          </p>

          <a href="mailto:mugambijames96@gmail.com" className="contact-button">
            Send me an email <span>↗</span>
          </a>
        </div>

        <div className="contact-socials">
          <a href="https://linkedin.com/" target="_blank">
            LinkedIn ↗
          </a>

          <a href="https://github.com/" target="_blank">
            GitHub ↗
          </a>

          <a href="mailto:mugambijames96@gmail.com">Email ↗</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          YOUR<span>.</span>NAME
        </a>

        <p>Designed & developed with intention.</p>

        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
