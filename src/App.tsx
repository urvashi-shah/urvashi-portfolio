import { useState } from 'react'

type Project = {
  number: string
  category: string
  title: string
  summary: string
  details: string[]
  stack: string[]
  visual: string
  initials: string
  link?: string
  scooterFlow?: boolean
  previews?: Array<{
    src: string
    originalSrc?: string
    alt: string
    caption: string
    note?: string
    className?: string
  }>
}

const projects: Project[] = [
  {
    number: '01',
    category: 'PEARLTHOUGHTS INTERNSHIP · HEALTHCARE',
    title: 'Healthcare scheduling platform',
    summary: 'A client-facing healthcare platform for coordinating patient appointments, doctor availability, and recurring schedules, with AI-powered doctor recommendations based on patient symptoms.',
    details: ['Contributed to NestJS REST APIs for appointments and doctor availability using PostgreSQL, and worked on recurring availability, JWT authentication, and role-based access control.', 'Built a multi-node LangGraph workflow for symptom-based specialty recommendations, with conditional handling for single or multiple specialties and an LLM step to prioritize the top two when more than two are suggested.', 'Integrated doctor retrieval using TypeORM and PostgreSQL, with output validation and recommendation summaries containing matching doctor lists.'],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'JWT', 'LangGraph'],
    visual: 'health',
    initials: 'hs',
    previews: [
      {
        src: '/images/previews/healthcare-swagger-preview.webp',
        originalSrc: '/images/healthcare-swagger-preview.png',
        alt: 'Illustrative Swagger UI screenshot showing a healthcare API endpoint and sample response; not verified live API functionality.',
        caption: 'Swagger API Documentation Preview',
        note: 'Illustrative endpoint and sample response; not verified live API functionality.',
      },
      {
        src: '/images/healthcare-langgraph-workflow.svg',
        alt: 'LangGraph workflow architecture diagram for healthcare doctor recommendations.',
        caption: 'LangGraph Workflow Architecture',
        className: 'workflow-preview',
      },
    ],
  },
  {
    number: '02',
    category: 'PEARLTHOUGHTS INTERNSHIP · EDUCATION',
    title: 'SMW Music Academy',
    summary: 'Backend features for a music academy platform, including a digital signature flow for teachers.',
    details: ['Contributed to backend development and REST APIs for academy workflows using NestJS and TypeScript.', 'Worked on digital signature management, including storing and displaying teacher signatures.'],
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'MySQL', 'REST APIs', 'Digital signatures'],
    visual: 'music',
    initials: 'smw',
    previews: [
      {
        src: '/images/previews/smw-signature-ui.webp',
        originalSrc: '/images/smw-signature-ui.png',
        alt: 'SMW Music Academy teacher signature interface preview.',
        caption: 'Teacher Signature UI Preview',
      },
    ],
  },
  {
    number: '03',
    category: 'INDEPENDENT PROJECT · 2025',
    title: 'OpenAI Agent-Based Task Management',
    summary: 'An AI-powered task management backend for creating and categorizing tasks with secure user access.',
    details: ['Developed backend support for task creation, categorization, and secure user access.', 'Integrated the OpenAI API for task prioritization, summaries, and personalized recommendations.', 'Designed, tested, and validated RESTful APIs.'],
    stack: ['Spring Boot', 'MongoDB', 'JWT Authentication', 'OpenAI API', 'Postman'],
    visual: 'health',
    initials: 'ai',
    link: 'https://github.com/urvashi-shah/Taskmanager-ai',
    previews: [
      {
        src: '/images/previews/ai-task-manager-postman.webp',
        originalSrc: '/images/ai-task-manager-postman.png',
        alt: 'Postman API preview showing the AI Task Management create-task request and response.',
        caption: 'Postman API Testing – Task Creation & AI Enrichment Preview',
      },
    ],
  },
  {
    number: '04',
    category: 'INDEPENDENT PROJECT · 2025',
    title: 'Finance Tracker Backend',
    summary: 'A secure backend for financial record management, role-based access, filtering, and dashboard analytics.',
    details: ['Developed RBAC, CRUD operations, advanced filtering, and dashboard analytics.', 'Implemented JWT authentication and secure REST APIs, with optimized financial record access.', 'Documented APIs with Swagger and validated end-to-end workflows using Postman.'],
    stack: ['Spring Boot', 'Spring Security', 'JPA', 'SQLite', 'JWT', 'Swagger', 'Postman'],
    visual: 'music',
    initials: 'ft',
    link: 'https://github.com/urvashi-shah/FinGuard_API/tree/master/finance-api',
    previews: [
      {
        src: '/images/previews/finance-tracker-swagger.webp',
        originalSrc: '/images/finance-tracker-swagger.png',
        alt: 'FinGuard backend Swagger API documentation preview.',
        caption: 'Swagger API Documentation – FinGuard Backend',
      },
    ],
  },
  {
    number: '05',
    category: 'ACADEMIC PROJECT',
    title: 'E-Scooter Tracker & Safar',
    summary: 'The Android E-Scooter Tracker reads phone GPS and battery data, smooths coordinates, and attempts to send them to a placeholder endpoint. Safar is a separate Android map and location app.',
    details: ['Reads GPS latitude and longitude plus the Android phone battery percentage, then applies a Kalman Filter to smooth the coordinates.', 'Attempts to send location and phone battery data in an HTTP POST request to a placeholder server endpoint.', 'Safar is a separate app; backend integration is not verified, and its other-user markers use dummy coordinates.'],
    stack: ['Android', 'GPS', 'Kalman Filter', 'HTTP POST', 'Safar'],
    visual: 'location',
    initials: '↗',
    scooterFlow: true,
  },
]

const skillGroups = [
  { label: 'PROGRAMMING LANGUAGES', skills: ['Java', 'Python', 'TypeScript'] },
  { label: 'BACKEND', skills: ['NestJS', 'Node.js', 'Spring Boot', 'Flask'] },
  { label: 'FRONTEND', skills: ['React', 'Angular', 'HTML', 'CSS'] },
  { label: 'DATABASES', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'] },
  { label: 'TOOLS', skills: ['Git', 'GitHub', 'Postman', 'Hoppscotch'] },
  { label: 'CORE CONCEPTS', skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'SQL', 'REST APIs', 'JWT Authentication', 'Role-Based Access Control'] },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact']]
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Urvashi Shah — portfolio home"><span className="wordmark-mark">U<span>.</span></span><span className="wordmark-name">Urvashi Shah</span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <Arrow diagonal /></a>
      </nav>
    </header>
  )
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.visual}`} aria-hidden="true">
        <span className="art-index">PROJECT / {project.number}</span>
        {project.visual === 'location' ? <svg className="location-visual" viewBox="0 0 240 180" focusable="false">
          <g className="location-map-lines">
            <path d="M20 35 86 48 150 26 220 44M20 88 82 74 148 98 220 82M25 145 91 124 155 150 218 131M54 17 64 159M132 18 124 162M198 18 184 160" />
          </g>
          <path className="location-route" d="M48 121C78 105 92 112 119 87S163 76 190 51" />
          <circle className="location-point" cx="48" cy="121" r="5" />
          <path className="location-pin" d="M190 37c-9 0-16 7-16 16 0 12 16 29 16 29s16-17 16-29c0-9-7-16-16-16Z" />
          <circle className="location-pin-center" cx="190" cy="53" r="5" />
        </svg> : <><span className="art-mark">{project.initials}</span><span className="art-line" /></>}
        <span className="art-caption">{project.category.split(' · ')[1]}</span>
      </div>
      <div className="project-copy">
        <div className="project-topline"><span>{project.category}</span><span>{project.number}</span></div>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        {project.previews?.map((preview) => <ProjectPreview key={preview.src} preview={preview} />)}
        {project.scooterFlow && <ScooterFlowDiagram />}
        <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer">View Source Code <Arrow diagonal /></a>}
      </div>
    </article>
  )
}

function ProjectPreview({ preview }: { preview: NonNullable<Project['previews']>[number] }) {
  if (preview.className === 'workflow-preview') {
    return (
      <figure className="project-preview workflow-preview">
        <details className="workflow-disclosure">
          <summary>
            <img className="workflow-thumbnail" src={preview.src} alt={preview.alt} loading="lazy" />
            <span className="workflow-disclosure-label"><span>Expand diagram</span><span>Collapse diagram</span></span>
          </summary>
          <div className="workflow-expanded-scroll">
            <a href={preview.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${preview.caption}`}>
              <img src={preview.src} alt={preview.alt} loading="lazy" />
            </a>
          </div>
        </details>
        <figcaption><span>{preview.caption}</span>{preview.note && <small>{preview.note}</small>}</figcaption>
      </figure>
    )
  }

  return (
    <figure className={`project-preview ${preview.className ?? ''}`}>
      <a href={preview.originalSrc ?? preview.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${preview.caption}`}>
        <img src={preview.src} alt={preview.alt} loading="lazy" />
      </a>
      <figcaption><span>{preview.caption}</span>{preview.note && <small>{preview.note}</small>}</figcaption>
    </figure>
  )
}

function ScooterFlowDiagram() {
  return (
    <div className="scooter-flow" aria-label="E-Scooter Tracker data flow and separate Safar Android app">
      <div className="scooter-flow-main">
        <div className="scooter-flow-node"><strong>E-Scooter Tracker Android App</strong><span>GPS location + phone battery</span></div>
        <span className="scooter-flow-arrow" aria-hidden="true" />
        <div className="scooter-flow-node"><strong>Kalman Filter</strong><span>GPS coordinate smoothing</span></div>
        <span className="scooter-flow-arrow" aria-hidden="true" />
        <div className="scooter-flow-node"><strong>HTTP POST</strong><span>Placeholder server endpoint</span></div>
      </div>
      <div className="scooter-flow-safar">
        <div className="scooter-flow-node"><strong>Safar Android App</strong><span>Map and location interface</span></div>
        <p>Backend integration is not verified. Safar’s other-user markers are dummy coordinates.</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero wrap" id="home">
          <div className="hero-meta"><span><i className="availability-dot" /> OPEN TO SOFTWARE ENGINEERING ROLES</span><span>COMPUTER ENGINEERING · 2025 GRADUATE</span></div>
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow">SOFTWARE ENGINEER · BACKEND · AI APPLICATIONS</p>
              <h1>Urvashi<br /><em>Shah</em></h1>
              <p className="hero-tagline">Thoughtful software. <em>Built to work.</em></p>
              <p className="hero-intro">I’m a 2025 Computer Engineering graduate with hands-on backend experience in REST APIs, databases, authentication, and AI application integration. I’ve also worked with frontend technologies and am interested in growing across the full stack.</p>
              <div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <Arrow /></a><a className="button button-light" href="#contact">Get in touch <Arrow diagonal /></a><a className="button button-resume" href="/Urvashi_Resume.pdf" download aria-label="Download resume PDF">Resume PDF <Arrow diagonal /></a></div>
            </div>
            <div className="hero-aside" aria-label="Professional focus">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="hero-aside-center"><span>ENGINEERING<br />WITH INTENTION</span><b>U.</b></div>
              <div className="aside-note note-top">01 — BACKEND SYSTEMS</div><div className="aside-note note-bottom">02 — APPLIED AI</div>
            </div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><a href="#about" aria-label="Scroll to About">↓</a><span className="hero-bottom-right">CURIOUS BY NATURE. PRECISE BY PRACTICE.</span></div>
        </section>

        <section className="about section wrap" id="about">
          <SectionLabel number="01" >A LITTLE ABOUT ME</SectionLabel>
          <div className="about-layout">
            <h2>Engineer by training.<br /><em>Builder by instinct.</em></h2>
            <div className="about-body"><p className="lead">I’m a 2025 Computer Engineering graduate and aspiring Software Engineer, interested in building useful, dependable software.</p><p>My experience is strongest in backend development on client-facing projects. I’ve also worked with frontend technologies and am interested in growing my full-stack capabilities. I bring a problem-solving mindset grounded in data structures and algorithms, and enjoy exploring practical AI applications.</p><p>I value readable code and understanding how each piece of a system fits together.</p><a className="text-link" href="#experience">A little more about my work <Arrow /></a></div>
          </div>
          <div className="about-note"><span className="note-rule" /><span>GOOD SOFTWARE IS BOTH<br />USEFUL AND UNDERSTANDABLE.</span><span className="note-by">A PRINCIPLE I CARRY INTO EVERY BUILD</span></div>
        </section>

        <section className="experience section wrap" id="experience">
          <SectionLabel number="02">EXPERIENCE</SectionLabel>
          <div className="experience-entry">
            <div className="experience-date">PROFESSIONAL EXPERIENCE<br />SOFTWARE DEVELOPER INTERN</div>
            <div className="experience-main"><div className="experience-heading"><h2>PearlThoughts</h2><span>Internship</span></div><p className="lead">Software Developer Intern</p><p>Contributed backend development to two client-facing projects. For the healthcare scheduling platform, worked on NestJS REST APIs backed by PostgreSQL for appointments and doctor availability, along with recurring scheduling logic and authentication workflows. For SMW Music Academy, contributed backend APIs and a database-backed teacher signature flow, with signature data stored as Base64.</p><div className="experience-projects"><a href="#project-01"><span>01</span> Healthcare scheduling platform <Arrow diagonal /></a><a href="#project-02"><span>02</span> SMW Music Academy <Arrow diagonal /></a></div></div>
          </div>
        </section>

        <section className="projects section wrap" id="projects">
          <SectionLabel number="03">SELECTED PROJECTS</SectionLabel>
          <div className="section-heading"><h2>Work shaped by <em>real problems.</em></h2><p>A selection of client and academic projects, with a focus on the systems and details that bring them together.</p></div>
          <div className="project-list">{projects.map((project) => <div id={`project-${project.number}`} key={project.number}><ProjectCard project={project} /></div>)}</div>
        </section>

        <section className="expertise section" id="expertise">
          <div className="wrap"><SectionLabel number="04">HOW I APPROACH THE WORK</SectionLabel><div className="expertise-grid"><div><p className="eyebrow">BACKEND & AI APPLICATIONS</p><h2>From solid foundations<br />to <em>smarter workflows.</em></h2></div><p className="expertise-intro">I enjoy connecting the pieces that make an application dependable: a clear API, secure access, well-structured data, and AI features that serve a practical purpose.</p></div>
            <div className="expertise-items"><article><span>01 / API DESIGN</span><h3>Useful interfaces</h3><p>REST APIs designed around application needs, with predictable behavior and clear boundaries.</p></article><article><span>02 / AUTHENTICATION</span><h3>Access with intention</h3><p>JWT authentication and role-based access control to support secure, role-aware workflows.</p></article><article><span>03 / DATA & LOGIC</span><h3>Reliable foundations</h3><p>Database integration and scheduling logic that keep everyday operations consistent.</p></article><article><span>04 / AI INTEGRATION</span><h3>Practical intelligence</h3><p>LLM integration and LangGraph workflows, explored with attention to where they add value.</p></article></div>
          </div>
        </section>

        <section className="skills section wrap" id="skills">
          <SectionLabel number="05">TOOLS OF THE TRADE</SectionLabel><div className="skills-layout"><div><h2>Technical<br /><em>toolkit.</em></h2><p>A growing set of tools I use to learn, build, and solve problems.</p></div><div className="skill-groups">{skillGroups.map((group) => <div className="skill-group" key={group.label}><h3>{group.label}</h3><div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}<div className="skill-group"><h3>AI & CONCEPTS</h3><div className="skill-list"><span>LLM Integration</span><span>LangGraph</span><span>Problem-solving</span></div></div></div></div>
        </section>

        <section className="education section wrap" id="education">
          <SectionLabel number="06">EDUCATION</SectionLabel><div className="education-row"><div><p className="eyebrow">B.TECH COMPUTER ENGINEERING · 2025</p><h2>Computer Engineering</h2><p className="education-school">Cummins College of Engineering for Women</p></div><div className="education-grade"><span>FINAL SCORE</span><strong>79.20<small>%</small></strong></div></div>
        </section>

        <section className="contact section wrap" id="contact">
          <SectionLabel number="07">CONTACT</SectionLabel><div className="contact-layout"><div><p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let’s make<br /><em>something useful.</em></h2><p className="contact-copy">I’m open to opportunities in software engineering, backend development, full stack, and AI applications.</p></div><div className="contact-links"><a href="mailto:urvashishah2407@gmail.com"><span>EMAIL</span><strong>urvashishah2407@gmail.com</strong><Arrow diagonal /></a><a href="https://github.com/urvashi-shah" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>github.com/urvashi-shah</strong><Arrow diagonal /></a><a href="https://linkedin.com/in/urvashi-shah-b3484a263/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>linkedin.com/in/urvashi-shah-b3484a263/</strong><Arrow diagonal /></a></div></div>
          <div className="contact-foot"><span>THANK YOU FOR STOPPING BY.</span><a href="#home">BACK TO TOP ↑</a></div>
        </section>
      </main>
      <footer className="footer"><span>© 2026 Urvashi Shah</span></footer>
    </>
  )
}

export default App
