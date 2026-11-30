const projects = [
  {
    number: "01",
    title: "Cabs & More — Service Booking & E-commerce Landing Site",
    category: "land page / e-commerce",
    description:
      "Updated and modernized the Cabs & More landing site on Next.js 16 — reworked booking, store, and checkout flows, integrated Sanity CMS for blog content, and improved SEO metadata & sitemap, lifting search visibility and streamlining the path to booking.",
    tech: [
      "HTML",
      "CSS",
      "Responsive Design",
      "Next.js 16",
      "Sanity CMS",
      "SEO",
      "Google Maps",
      "Kilo Code",
    ],
    link: "https://www.cabsandmore.online/",
    checklist:
      "https://docs.google.com/document/d/1qSp5CkCEi1L0XD7GZKr4cmEAc-jiUPyB/edit?usp=sharing&ouid=102002810644866471518&rtpof=true&sd=true",
    style: "project-one",
  },
  {
    number: "02",
    title: "Kinly Waitlist Landing Page",
    category: "Landing Page",
    description:
      "Pre-launch waitlist page for Kinly (calmer social network) — converted early members via single-action email capture. Shipped with 100/100 PageSpeed, WCAG 2.1 AA, CSP/HSTS hardening, and structured data SEO.",
    tech: [
      "HTML",
      "CSS",
      "Responsive Design",
      "UI Design",
      "Nodemailer",
      "Email Form",
      "JavaScript",
    ],
    link: "https://kinly-waitlist.vercel.app/",
    checklist:
      "https://drive.google.com/file/d/1F4J4KfWHI6Cq-Drwlt7j69v3rH-qaiYn/view?usp=sharing",
    style: "project-two",
  },
  {
    number: "03",
    title: "Peach Cars",
    category: "E-commerce & Car Dealership ",
    description:
      "Built a complete car-dealership platform that turns browsers into buyers — " +
      "cutting listing-to-live time from days to minutes and letting the team manage " +
      "inventory without a developer. Searchable catalogue, saved wishlist, trade-in " +
      "and service booking flows, and a CMS-driven backend ship a faster, mobile-first " +
      "buying journey.",
    tech: [
      "Next.js 15",
      "React 19",
      "Sanity CMS",
      "Clerk Auth",
      "Tailwind CSS",
      "Leaflet",
      "TypeScript",
    ],
    link: "https://peach-cars-rose.vercel.app/",
    checklist:
      "https://docs.google.com/document/d/1XsyCOJbI3J77Q42cmWd8FINU3p7jr9KZ/edit?usp=sharing&ouid=102002810644866471518&rtpof=true&sd=true",
    style: "project-three",
  },
  {
    number: "04",
    title: "SEO Cleanup Case Study - Peach Cars",
    category: "SEO & Performance",
    description:
      "Audited and fixed on-page SEO across five key pages on Peach Cars website — Home, Car Detail, " +
      "Cars Listing, About and Contact — adding proper metadata, Open Graph, " +
      "Twitter cards, canonicals and image alt/title attributes. Documented the " +
      "full before/after with annotated screenshots to show measurable, " +
      "search-visibility improvements.",
    tech: [
      "Next.js 15",
      "HTML",
      "CSS",
      "SEO Meta Plugin",
      "SERP Analysis",
      "SEO",
      "PageSpeed Insights",
    ],
    link: "https://peach-cars-rose.vercel.app/seo-cleanup",
    checklist: "https://peach-cars-rose.vercel.app/seo-cleanup",
    style: "project-four",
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
  {
    number: "05",
    title: "Generative AI",
    description:
      "Building AI-powered features and workflows using generative models to automate content, enhance search, and create smarter digital experiences.",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Responsive Design",
  "CMS Management",
  "Content Editing",
  "SEO Basics",
  "Website Maintenance",
  "Kilo Code",
  "Claude AI",
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          JAMES<span>.</span>MOGAMBI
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
          {/* <img
            src="/profile.jpg"
            alt="James Mogambi"
            className="profile-pic"
          /> */}

          <span className="availability">
            <span className="availability-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>

          <span className="hero-location">WEB · CONTENT · DIGITAL</span>
        </div>

        {/* <h1>
          I build websites
          <br />& manage <span className="highlight">digital</span>
          <br />
          experiences<span className="period">.</span>
        </h1> */}
        <h1>
          I craft web <span className="highlight">presences</span>
          <br />& manage <span className="highlight">digital</span>
          <br />
          experiences<span className="period">.</span>
        </h1>
        <div className="hero-bottom">
          {/* <p className="hero-description">
            I bring content and code together to create purposeful websites that
            are visually engaging, easy to navigate, and built with the user in
            mind.
          </p> */}
          <p className="hero-description">
            I bring content and code together to create websites that engage
            visitors, guide them naturally, and turn attention into action.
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

                {project.link && (
                  <a
                    href={project.link}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View live site ↗
                  </a>
                )}
                {project.checklist && (
                  <a
                    href={project.checklist}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View publishing checklist ↗
                  </a>
                )}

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

        {/* <p className="projects-note">
          These project previews are placeholders. Replace them with screenshots
          and links to your actual work.
        </p> */}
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
          <a
            href="https://www.linkedin.com/in/james-mogambi-684050446"
            target="_blank"
          >
            LinkedIn ↗
          </a>

          <a href="https://github.com/jamesmogambi" target="_blank">
            GitHub ↗
          </a>

          <a href="mailto:mugambijames96@gmail.com">Email ↗</a>
        </div>
      </section>

      {/* EDUCATION & CERTIFICATIONS */}
      <section className="section-padding" id="education">
        <div className="section-label">
          <span>05 / EDUCATION</span>
          <span>LEARNING & CERTIFICATIONS</span>
        </div>
        <h2 className="section-heading">
          Education & <span>Certifications.</span>
        </h2>
        <ul>
          <li>
            Attended University of Eldoret, Computer Science (2016 to 2022)
          </li>
          <li>
            <a
              href="https://coursera.org/share/a3a2883681e4192c138058d81bbb6342"
              target="_blank"
              rel="noopener noreferrer"
            >
              Digital Marketing Specialization Certification ↗
            </a>
          </li>
          <li>
            <a
              href="https://exoclick.thinkific.com/certificates/rortdfkcep"
              target="_blank"
              rel="noopener noreferrer"
            >
              Data Protection & the TCF Certification ↗
            </a>
          </li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          JAMES<span>.</span>MOGAMBI
        </a>

        <p>Designed & developed with intention.</p>

        <span>© 2026</span>
      </footer>
    </main>
  );
}
