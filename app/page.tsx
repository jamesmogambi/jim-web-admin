import { ProjectThumbnail } from "./components/ProjectThumbnail";

const projects = [
  {
    number: "01",
    title: "Cabs & More — Service Booking & E-commerce Landing Site",
    category: "landing page / e-commerce",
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
    thumbnail: "/thumbnails/cabs-and-more-thumbnail.png",
    thumbnailFallback: "linear-gradient(135deg, #4a7c59, #34a853)",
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
    thumbnail: "/thumbnails/kinly-thumbnail.png",
    thumbnailFallback: "linear-gradient(135deg, #e38f62, #d4a843)",
  },
  {
    number: "03",
    title: "Peach Cars",
    category: "E-commerce & Car Dealership",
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
    link: "https://peach-cars-nine.vercel.app/",
    checklist:
      "https://docs.google.com/document/d/1XsyCOJbI3J77Q42cmWd8FINU3p7jr9KZ/edit?usp=sharing&ouid=102002810644866471518&rtpof=true&sd=true",
    thumbnail: "/thumbnails/peach-cars-thumbnail.png",
    thumbnailFallback: "linear-gradient(135deg, #6d5bd8, #8b5cf6)",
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
    link: "https://peach-cars-nine.vercel.app/seo-cleanup",
    checklist: "https://peach-cars-nine.vercel.app/seo-cleanup",
    thumbnail: "/thumbnails/peach-cars-seo-cleanup-thumbnail.png",
    thumbnailFallback: "linear-gradient(135deg, #e11d48, #ec4899)",
  },
  {
    number: "05",
    title: "Mini Website Audit — Kingfisher Nest Hotel",
    category: "SEO & Performance Audit",
    description:
      "Independent website audit of Kingfisher Nest Hotel, Westlands — ranked 13 fixes by impact on bookings and visibility, covering Core Web Vitals, SEO, accessibility, UX, and content. Includes PageSpeed scores, evidence screenshots, filterable findings, and a priority roadmap.",
    tech: [
      "PageSpeed Insights",
      "Chrome DevTools ( Network)",
      "SERP Analyst tool",
      "SEO Meta plugin",
      "WAVE accessibility extension",
      "Broken link checker",
      "View Source",
    ],
    link: "https://www.kingfishernest.com/",
    checklist: "/audit",
    liveLabel: "Audit Report",
    checklistLabel: "Audit Report",
    thumbnail: "/thumbnails/kingfisher-nest-mini-audit-thumbnail.png",
    thumbnailFallback: "linear-gradient(135deg, #4a7c59, #34a853)",
  },
  {
    number: "06",
    title: "Amani Clinic — Patient-Ready Clinic Website",
    category: "Healthcare / Next.js Build",
    description:
      "Rebuilt a Bootstrap clinic template into a 15-page Next.js 16 site that helps " +
      "patients find the right doctor, understand services and book an appointment " +
      "from any device. Healthcare-grade SEO (structured data for the clinic, " +
      "physicians, services and FAQs) makes every page eligible for rich search " +
      "results, while a data-driven content layer lets the team add doctors, " +
      "departments and testimonials without touching page code and is ready to plug " +
      "into a CMS. Shipped with a pre-launch QA checklist covering accessibility, " +
      "Core Web Vitals and security headers.",
    tech: [
      "Next.js 16",
      "TypeScript",
      // "Tailwind CSS 4",
      "Bootstrap 5",
      "JSON-LD / Schema.org",
      "SEO",
      "Motion (Framer Motion)",
      "App Router",
      "Responsive Design",
    ],
    link: "https://amani-care-clinic.vercel.app/",
    checklist:
      "https://drive.google.com/file/d/1UPzn5tDyCce3N1FQfikyica8ErYmbTrU/view?usp=sharing",
    thumbnail: "/thumbnails/amani-care-clinic-thumbnail.png",
    thumbnailFallback: "linear-gradient(135deg, #0ea5a4, #38bdf8)",
  },
];

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Building clean, responsive, and user-friendly websites with modern web technologies.",
    icon: "code",
  },
  {
    number: "02",
    title: "Content Management",
    description:
      "Updating website content, uploading images, formatting pages, and keeping information organized.",
    icon: "edit",
  },
  {
    number: "03",
    title: "Website Maintenance",
    description:
      "Helping websites stay fresh, functional, consistent, and easy to navigate.",
    icon: "wrench",
  },
  {
    number: "04",
    title: "E-commerce Specialist",
    description:
      "Managing product catalogs, updating prices, optimizing listings, and growing online store traffic.",
    icon: "shopping-cart",
  },
  {
    number: "05",
    title: "Generative AI",
    description:
      "Building AI-powered features and workflows using generative models to automate content, enhance search, and create smarter digital experiences.",
    icon: "sparkles",
  },
  {
    number: "06",
    title: "Digital Marketing",
    description:
      "Driving traffic and conversions through SEO, content strategy, paid campaigns, and analytics to grow your online presence.",
    icon: "marketing",
  },
  {
    number: "07",
    title: "UI/UX Design",
    description:
      "Crafting intuitive, visually engaging interfaces with user-centered design principles for seamless digital experiences.",
    icon: "design",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Next.js",
  "CMS Management",
  "Content Editing",
  "SEO Basics",
  "Website Maintenance",
  "Kilo Code",
  "Claude AI",
  "Google Analytics",
  "Google Search Console",
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <a href="#home" className="logo" aria-label="James Mogambi - Home">
          JAMES<span>.</span>MOGAMBI
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">What I do</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        className="hero section-padding"
        id="home"
        aria-labelledby="hero-title"
      >
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-gradient"></div>
          <div className="hero-grid"></div>
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="decoration-circle">
            <span>WEB</span>
            <span>•</span>
            <span>CONTENT</span>
            <span>•</span>
            <span>DIGITAL</span>
          </div>
        </div>

        <div className="hero-top">
          <span className="availability" aria-label="Available for work">
            <span className="availability-dot" aria-hidden="true"></span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        <h1 id="hero-title" className="hero-title">
          I craft web <span className="highlight">presences</span>
          <br />& manage <span className="highlight">digital</span>
          <br />
          experiences<span className="period">.</span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            I bring content and code together to create websites that engage
            visitors, guide them naturally, and turn attention into action.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              Explore my work <span aria-hidden="true">↗</span>
            </a>

            <a href="#contact" className="button-secondary">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-stats" aria-label="Key statistics">
          <div className="stat">
            <span className="stat-number">4+</span>
            <span className="stat-label">Projects shipped</span>
          </div>
          <div className="stat">
            <span className="stat-number">100/100</span>
            <span className="stat-label">PageSpeed scores</span>
          </div>
          <div className="stat">
            <span className="stat-number">WCAG</span>
            <span className="stat-label">2.1 AA compliant</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="about section-padding"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-label">
          <span>01 / ABOUT ME</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>

        <div className="about-content">
          <h2 id="about-title">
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
              I&apos;ve built a 23-product catalog, rebuilt a landing page, and
              written a publishing checklist. I update prices from CSV files,
              compress images for speed, and check pages for accessibility.
            </p>

            <a href="#contact" className="text-link">
              Let&apos;s work together <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        className="services section-padding"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="section-label">
          <span>02 / WHAT I DO</span>
          <span>MY SERVICES</span>
        </div>

        <h2 id="services-title" className="section-heading">
          Ideas into digital
          <br />
          <span>experiences.</span>
        </h2>

        <div className="services-list" role="list">
          {services.map((service) => (
            <article
              className="service-item"
              key={service.number}
              role="listitem"
            >
              <span className="service-number">{service.number}</span>

              <div className="service-icon" aria-hidden="true">
                {getServiceIcon(service.icon)}
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <span className="service-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        className="projects section-padding"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="section-label">
          <span>03 / SELECTED WORK</span>
          <span>MY PROJECTS</span>
        </div>

        <div className="projects-heading">
          <h2 id="projects-title" className="section-heading">
            Things I&apos;ve <span>worked on.</span>
          </h2>

          <p>
            A collection of projects showcasing my development, content
            management, and creative skills.
          </p>
        </div>

        <div className="projects-grid" role="list">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
              role="listitem"
            >
              <div className="project-thumbnail">
                <ProjectThumbnail
                  thumbnail={project.thumbnail}
                  thumbnailFallback={project.thumbnailFallback}
                  title={project.title}
                  category={project.category}
                  number={project.number}
                  link={project.link}
                  checklist={project.checklist}
                />
              </div>

              <div className="project-info">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <div className="project-tech">
                    {project.tech.slice(0, 5).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="tech-more">
                        +{project.tech.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-links">
                  {project.link && (
                    <a
                      href={project.link}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live site <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.checklist && (
                    <a
                      href={project.checklist}
                      className="project-link secondary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View publishing checklist{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        className="skills section-padding"
        id="skills"
        aria-labelledby="skills-title"
      >
        <div className="section-label">
          <span>04 / MY TOOLKIT</span>
          <span>SKILLS & TECHNOLOGIES</span>
        </div>

        <div className="skills-content">
          <h2 id="skills-title" className="section-heading">
            Tools I use to
            <br />
            <span>make things happen.</span>
          </h2>

          <p>
            I&apos;m growing my skills across development and content
            management, combining technical knowledge with creativity and
            attention to detail.
          </p>

          <div className="skills-grid" role="list">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill} role="listitem">
                <span className="skill-number">0{index + 1}</span>
                <h3>{skill}</h3>
                <span className="skill-plus" aria-hidden="true">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        className="contact section-padding"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="section-label">
          <span>05 / GET IN TOUCH</span>
          <span>LET&apos;S CONNECT</span>
        </div>

        <div className="contact-bg" aria-hidden="true">
          <div className="contact-gradient"></div>
          <div className="contact-grid"></div>
        </div>

        <div className="contact-content">
          <span className="contact-small">HAVE A PROJECT OR OPPORTUNITY?</span>

          <h2 id="contact-title">
            Let&apos;s create
            <br />
            something <span>great.</span>
          </h2>

          <p>
            I&apos;m open to opportunities, collaborations, and projects where I
            can contribute, learn, and grow.
          </p>

          <a href="mailto:mugambijames96@gmail.com" className="contact-button">
            Send me an email <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/james-mogambi-684050446"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>

          <a
            href="https://github.com/jamesmogambi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>

          <a href="mailto:mugambijames96@gmail.com" aria-label="Email">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Email
          </a>
        </div>
      </section>

      {/* EDUCATION & CERTIFICATIONS */}
      <section
        className="education section-padding"
        id="education"
        aria-labelledby="education-title"
      >
        <div className="section-label">
          <span>06 / EDUCATION</span>
          <span>LEARNING & CERTIFICATIONS</span>
        </div>
        <h2 id="education-title" className="section-heading">
          Education & <span>Certifications.</span>
        </h2>
        <ul className="education-list">
          <li>Attended University of Eldoret, Computer Science</li>
          <li>
            <a
              href="https://coursera.org/share/ae9dee6a658eb5a383de4362ae83eb3e"
              target="_blank"
              rel="noopener noreferrer"
            >
              Digital Marketing Specialization Certification{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              href="https://exoclick.thinkific.com/certificates/rortdfkcep"
              target="_blank"
              rel="noopener noreferrer"
            >
              Data Protection & the TCF Certification{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="footer" role="contentinfo">
        <a href="#home" className="logo" aria-label="James Mogambi - Home">
          JAMES<span>.</span>MOGAMBI
        </a>

        <p>Designed &amp; developed with intention.</p>

        <span>© 2027</span>
      </footer>
    </main>
  );
}

function getServiceIcon(name: string) {
  const icons: Record<string, React.ReactNode> = {
    code: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    edit: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
    wrench: (
      // <svg
      //   width="24"
      //   height="24"
      //   viewBox="0 0 24 24"
      //   fill="none"
      //   stroke="currentColor"
      //   strokeWidth="1.5"
      //   strokeLinecap="round"
      //   strokeLinejoin="round"
      //   aria-hidden="true"
      // >
      //   <path d="M17 14.5l-3.5 3.5a2 2 0 0 1-2.83 0L7 11" />
      //   <path d="M15 9l5 5" />
      //   <path d="M21 9v10a2 2 0 0 1-2 2h-5" />
      //   <path d="M9 21H4a2 2 0 0 1-2-2v-5" />
      // </svg>
      <svg
        width="24"
        height="24"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.2"
        stroke="currentColor"
        // className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"
        />
      </svg>
    ),
    "shopping-cart": (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
    sparkles: (
      <svg
        height={24}
        width={24}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
        />
      </svg>
    ),
    marketing: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 11l18-5v12L3 13v-2z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    ),
    design: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
  };
  return icons[name] || icons.code;
}
