import { ExternalLink, Mail, MapPin, BookOpen, Code2, Layers, Bot, Globe, Briefcase, Download } from 'lucide-react'
import './PersonalPortfolio.css'

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const projects = [
  {
    name: 'Loopa Closet',
    tagline: 'Clothing exchange + Loop economy',
    description: 'Peer-to-peer clothing exchange app with a built-in virtual currency (Loops), QR-code wardrobe sharing, and a state-machine–driven transaction flow. React, TypeScript, Next.js, PostgreSQL.',
    tags: ['React', 'TypeScript', 'Next.js', 'PostgreSQL'],
    link: 'https://loopacloset.com',
    github: null as string | null,
    icon: <Layers size={18} aria-hidden="true" />,
  },
  {
    name: 'AI Booking Agent',
    tagline: 'Natural-language booking via Telegram',
    description: 'Telegram bot that understands natural-language booking requests using LangChain and OpenAI. Node.js/Express backend with PostgreSQL persistence and Zod validation.',
    tags: ['Node.js', 'LangChain', 'OpenAI', 'PostgreSQL'],
    link: null as string | null,
    github: null as string | null,
    icon: <Bot size={18} aria-hidden="true" />,
  },
  {
    name: 'Jobhunt Bot',
    tagline: 'Automated outreach digest w/ Claude AI',
    description: 'Twice-daily digest scraping HN, Reddit, and LinkedIn. Claude Haiku scores job posts for fit, Claude Sonnet drafts personalised outreach messages. Runs on GitHub Actions.',
    tags: ['Python', 'Claude AI', 'GitHub Actions'],
    link: null as string | null,
    github: null as string | null,
    icon: <Code2 size={18} aria-hidden="true" />,
  },
]

const experience = [
  {
    company: 'Macadam',
    role: 'UI Engineer — React Native · Hybrid',
    period: 'May 2024 – Nov 2025',
    highlights: [
      'Contributed to scaling the product from 2M to 10M users in under a year.',
      'Optimized user onboarding flows, directly increasing new user conversion rates.',
      'Built a custom web CMS with a MoEngage in-app preview tool for the marketing team.',
      'Key contributor to the React Native New Architecture migration (Fabric / TurboModules).',
      'Replaced legacy storage with MMKV for high-performance local data persistence.',
      'Integrated REST APIs for a complex gamified rewards system with real-time syncing.',
    ],
  },
  {
    company: 'Valari Solutions',
    role: 'Frontend Developer · Remote',
    period: 'Feb 2022 – Apr 2024',
    highlights: [
      'Built web and mobile interfaces using React, Next.js, and React Native.',
      'Implemented new features and UI components; refactored code for performance and maintainability.',
    ],
  },
  {
    company: 'Paçoca NFT',
    role: 'Frontend Developer · Remote',
    period: 'Jan 2022 – May 2022',
    highlights: ['Built user interfaces for a blockchain project focused on NFT collections.'],
  },
]

const articles = [
  {
    title: 'I went to Carnival to party, but I came back with a State Machine',
    description: 'How attending Carnival revealed critical architectural insights for Loopa, and why we built a state machine instead of rushing to launch.',
    tag: 'Architecture',
    url: 'https://dev.to/jaineps/--2ell',
    date: 'Jun 2025',
  },
  {
    title: 'How do you handle P2P transactions?',
    description: 'Building Loopa with a centralized state machine and strict TypeScript transitions to handle the unpredictability of physical peer-to-peer exchanges.',
    tag: 'Product',
    url: 'https://dev.to/jaineps/how-do-you-handle-p2p-transactions-pmf',
    date: 'Jun 2025',
  },
  {
    title: 'Resolving two code smells using Atomic Design',
    description: 'How I applied Atomic Design methodology to identify and fix two common code smells in a React codebase.',
    tag: 'Frontend',
    url: 'https://dev.to/jaineps/resolving-two-code-smells-using-the-atomic-design-methodology-b-5gno',
    date: 'Jan 2024',
  },
  {
    title: 'Repository Environments: Remote and Development in Git',
    description: 'A clear breakdown of how remote and local development environments work in Git and why understanding both matters.',
    tag: 'Git',
    url: 'https://dev.to/jaineps/repository-environments-remote-and-development-in-git-4fbg',
    date: 'Jan 2024',
  },
  {
    title: 'How the DOM and Virtual DOM Dance',
    description: 'A guide to reactive programming in web development: how the Virtual DOM diffs changes and updates only what needs to change.',
    tag: 'Web Dev',
    url: 'https://dev.to/jaineps/how-the-dom-and-virtual-dom-dance-a-guide-to-reactive-programming-in-web-development-2kb7',
    date: 'Nov 2023',
  },
  {
    title: 'What properties can cross the React Native bridge?',
    description: 'A deep dive into what kinds of data can be passed across the React Native bridge between JavaScript and native code.',
    tag: 'React Native',
    url: 'https://dev.to/jaineps/what-kind-of-properties-can-be-passed-across-the-react-native-bridge-3fj1',
    date: 'Nov 2023',
  },
]

const skills = ['React', 'TypeScript', 'React Native', 'Next.js', 'Node.js', 'PostgreSQL', 'LangChain', 'AI / LLMs']

export default function PersonalPortfolio() {
  return (
    <div className="portfolio">
      {/* Nav */}
      <nav className="nav" aria-label="Main navigation">
        <span className="nav-logo">JP★</span>
        <ul className="nav-links">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#learning">Writing</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact" className="nav-cta">Let's talk</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-inner">
          <div className="hero-top">
            <div>
              <p className="hero-eyebrow">
                <MapPin size={12} aria-hidden="true" />
                Barcelona, Spain · Open to work
              </p>
              <h1 id="hero-heading" className="hero-heading">
                Jaine<br />Pereira<br />
                <span className="hero-role">Frontend<br />Engineer</span>
              </h1>
            </div>
            <div className="hero-cta-col">
              <p className="hero-sub">6 years building web and mobile products with React, TypeScript, and React Native.</p>
              <div className="hero-actions">
                <a href="#projects" className="btn-primary">See my work</a>
                <a href="/resume.pdf" download className="btn-ghost">
                  <Download size={15} aria-hidden="true" /> Resume
                </a>
                <a href="https://github.com/JainePS" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <GithubIcon size={15} /> GitHub
                </a>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-stat">
              <span className="hero-stat-num">6+</span>
              <span className="hero-stat-label">Years exp.</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">10M</span>
              <span className="hero-stat-label">Users scaled</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">4</span>
              <span className="hero-stat-label">Countries</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">EN · ES · PT</span>
              <span className="hero-stat-label">Languages</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-inner">
          {[...skills, ...skills].map((s, i) => (
            <span key={i} className="marquee-item">{s}<span className="marquee-dot" /></span>
          ))}
        </div>
      </div>

      {/* Projects */}
      <section className="section section-alt" id="projects" aria-labelledby="projects-heading">
        <div className="section-inner">
          <div className="section-header">
            <div>
              <p className="section-label"><Code2 size={12} aria-hidden="true" />Side Projects</p>
              <h2 id="projects-heading" className="section-title">Work</h2>
            </div>
            <span className="section-count" aria-hidden="true">03</span>
          </div>
          <div className="projects-grid">
            {projects.map(p => (
              <article key={p.name} className="project-card">
                <div className="project-icon">{p.icon}</div>
                <h3 className="project-name">{p.name}</h3>
                <p className="project-tagline">{p.tagline}</p>
                <p className="project-desc">{p.description}</p>
                <div className="project-tags">
                  {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
                </div>
                {p.link && (
                  <div className="project-links">
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link"
                      aria-label={`Visit ${p.name}`}>
                      <ExternalLink size={12} aria-hidden="true" /> Live site
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section" id="experience" aria-labelledby="experience-heading">
        <div className="section-inner">
          <div className="section-header">
            <div>
              <p className="section-label"><Briefcase size={12} aria-hidden="true" />Work history</p>
              <h2 id="experience-heading" className="section-title">Experience</h2>
            </div>
            <span className="section-count" aria-hidden="true">03</span>
          </div>
          <div className="experience-list">
            {experience.map(e => (
              <div key={e.company} className="experience-item">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-company">{e.company}</h3>
                    <p className="experience-role">{e.role}</p>
                  </div>
                  <span className="experience-period">{e.period}</span>
                </div>
                <ul className="experience-highlights">
                  {e.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Room */}
      <section className="section section-alt" id="learning" aria-labelledby="learning-heading">
        <div className="section-inner">
          <div className="section-header">
            <div>
              <p className="section-label"><BookOpen size={12} aria-hidden="true" />Learning Room</p>
              <h2 id="learning-heading" className="section-title">Writing</h2>
            </div>
            <span className="section-count" aria-hidden="true">06</span>
          </div>
          <div className="articles-grid">
            {articles.map(a => (
              <article key={a.title} className="article-card">
                <div className="article-header">
                  <span className="article-tag">{a.tag}</span>
                  <span className="article-date">{a.date}</span>
                </div>
                <h3 className="article-title">{a.title}</h3>
                <p className="article-desc">{a.description}</p>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-link"
                  aria-label={`Read: ${a.title}`}
                >
                  Read on DEV.to →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about" aria-labelledby="about-heading">
        <div className="section-inner">
          <div className="section-header">
            <div>
              <p className="section-label">The person</p>
              <h2 id="about-heading" className="section-title">About</h2>
            </div>
          </div>
          <div className="about-layout">
            <div className="about-photo-col">
              <div className="about-photo-frame">
                <img
                  src="/jaine.jpg"
                  alt="Jaine Pereira Santos — Frontend Engineer"
                  className="about-photo"
                />
              </div>
            </div>
            <div className="about-text-col">
              <p className="about-text">
                Brazilian Frontend Engineer based in Barcelona. I have an unconventional background: I hold a degree in <strong>Petroleum Engineering</strong> and got into code by automating dashboards for simulation software at oil companies.
              </p>
              <p className="about-text">
                At <strong>Valari</strong> (B2B software factory) I built inventory platforms, hardware/scanner integrations, and real-time dashboards for recycled packaging lifecycle across Angular, React, Next.js, and React Native.
              </p>
              <p className="about-text">
                At <strong>Macadam</strong> I helped scale a product from <strong>2M → 10M users in one year</strong>. Led the React Native New Architecture migration with Feature Flags and Progressive Rollouts. Built an internal CMS that freed Marketing from engineering deploys entirely.
              </p>
              <p className="about-text">
                Now building in public: <strong>Loopa Closet</strong> (clothing exchange) and an AI booking agent via Telegram, working with LLMs and agentic flows.
              </p>
            </div>
            <div className="about-stack">
              <h3 className="about-stack-title">Core stack</h3>
              <ul className="about-stack-list">
                {['React & TypeScript', 'React Native (iOS/Android/Web)', 'Next.js', 'Node.js & REST APIs', 'LangChain & Claude AI', 'PostgreSQL & Firebase'].map(s => (
                  <li key={s} className="about-stack-item">
                    <span className="about-dot" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section section-contact" id="contact" aria-labelledby="contact-heading">
        <div className="section-inner">
          <div className="contact-inner">
            <div className="contact-text-col">
              <h2 id="contact-heading" className="contact-heading">
                LET'S<br /><span>WORK</span><br />TOGETHER.
              </h2>
              <p className="contact-sub">Open to frontend engineering roles in Barcelona or remote. I'd love to hear about what you're building.</p>
              <div className="contact-links">
                <div className="contact-link-row">
                  <span className="contact-link-label">Email</span>
                  <a href="mailto:jaine.aps@hotmail.com" className="contact-link-val">jaine.aps@hotmail.com</a>
                </div>
                <div className="contact-link-row">
                  <span className="contact-link-label">Location</span>
                  <span className="contact-link-val">Barcelona, Spain</span>
                </div>
                <div className="contact-link-row">
                  <span className="contact-link-label">Status</span>
                  <span className="contact-link-val">Open to work</span>
                </div>
              </div>
            </div>
            <div className="contact-cta-col">
              <h3 className="contact-cta-title">Find me online</h3>
              <div className="contact-social">
                <a href="mailto:jaine.aps@hotmail.com" className="social-link" aria-label="Send email">
                  <Mail size={16} aria-hidden="true" /> Email me
                </a>
                <a href="https://github.com/JainePS" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                  <GithubIcon size={16} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/jaine-santos" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
                <a href="https://loopacloset.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Loopa Closet">
                  <Globe size={16} aria-hidden="true" /> Loopa Closet
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Jaine Pereira dos Santos · Barcelona · {new Date().getFullYear()}</p>
        <p>Built with React + TypeScript</p>
      </footer>
    </div>
  )
}
