import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import './Agency.css'

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

const caseStudies = [
  {
    num: '01',
    name: 'Volta Brand Identity',
    category: 'Branding',
    year: '2025',
    tag: 'Branding',
    desc: 'Complete brand overhaul for a Barcelona EV startup. New identity system, motion language, and launch campaign across digital and physical touchpoints.',
    metrics: [{ val: '312%', key: 'Engagement' }, { val: '2.4M', key: 'Impressions' }, { val: '6 wks', key: 'Timeline' }],
  },
  {
    num: '02',
    name: 'Mira App Redesign',
    category: 'Product UX',
    year: '2025',
    tag: 'Product Design',
    desc: 'End-to-end UX overhaul of a fintech mobile app. Reduced onboarding drop-off by 47% through a redesigned flow and new design system.',
    metrics: [{ val: '47%', key: 'Less Drop-off' }, { val: '4.8★', key: 'App Store' }, { val: '12 wks', key: 'Timeline' }],
  },
  {
    num: '03',
    name: 'Orion Editorial',
    category: 'Web / Dev',
    year: '2024',
    tag: 'Development',
    desc: 'Custom editorial platform for a European media group. Real-time collaboration, AI tagging, and a raw CMS that editors actually love.',
    metrics: [{ val: '8×', key: 'Faster Publish' }, { val: '99.9%', key: 'Uptime' }, { val: '20 wks', key: 'Timeline' }],
  },
]

const team = [
  { name: 'Ana Costa', role: 'Creative Director', initials: 'AC', bio: 'Led identity for 30+ brands across EU and LATAM.' },
  { name: 'Tomas Reyes', role: 'Lead Developer', initials: 'TR', bio: '10 years building products people actually use.' },
  { name: 'Sofia Park', role: 'UX Strategist', initials: 'SP', bio: 'Research-first design. No gut feelings, only evidence.' },
  { name: 'Marcus Vega', role: 'Motion Designer', initials: 'MV', bio: "If it doesn't move, it doesn't breathe." },
]

const services = ['Branding', 'Web Design', 'Product UX', 'Motion', 'Development', 'Strategy', 'Identity']

export default function Agency() {
  useScrollReveal()
  const [activeCase, setActiveCase] = useState(0)
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const active = caseStudies[activeCase]

  return (
    <div className="agency">
      {/* Nav */}
      <nav className="ag-nav" aria-label="Main navigation">
        <a href="#" className="ag-nav-logo">
          BLOC<span>★</span>
        </a>
        <ul className="ag-nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#team">Team</a></li>
          <li><a href="#contact">Start a project</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="ag-hero" aria-labelledby="ag-hero-heading">
        <div className="ag-hero-top">
          <div>
            <p className="ag-hero-eyebrow">Creative Agency — Est. 2021 — Barcelona, Spain</p>
            <h1 id="ag-hero-heading" className="ag-hero-heading">
              WE BUILD<br />
              <span className="outline">WHAT OTHERS</span><br />
              ONLY DREAM.
            </h1>
          </div>
          <div className="ag-hero-cta-col">
            <p className="ag-hero-desc">
              Bold products, unforgettable brands, and interfaces that stop the scroll.
            </p>
            <a href="#work" className="ag-btn-primary">
              See our work <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="ag-hero-bottom">
          <div className="ag-stat"><span className="ag-stat-num">48+</span><span className="ag-stat-label">Projects shipped</span></div>
          <div className="ag-stat"><span className="ag-stat-num">4</span><span className="ag-stat-label">Years active</span></div>
          <div className="ag-stat"><span className="ag-stat-num">32</span><span className="ag-stat-label">Happy clients</span></div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-inner">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="marquee-item">{s}<span className="marquee-dot" /></span>
          ))}
        </div>
      </div>

      {/* Work */}
      <section className="ag-section ag-section-black" id="work" aria-labelledby="work-heading">
        <div className="ag-section-header reveal">
          <div>
            <p className="ag-section-label">Selected Work</p>
            <h2 id="work-heading" className="ag-section-title">Case Studies</h2>
          </div>
          <span className="ag-section-count" aria-hidden="true">03</span>
        </div>

        <div className="ag-case-list reveal">
          {caseStudies.map((c, i) => (
            <div
              key={c.num}
              className="ag-case-item"
              onClick={() => setActiveCase(i)}
              role="button"
              tabIndex={0}
              aria-label={`View ${c.name}`}
              onKeyDown={e => e.key === 'Enter' && setActiveCase(i)}
            >
              <span className="ag-case-num">{c.num}</span>
              <span className="ag-case-name">{c.name}</span>
              <span className="ag-case-cat">{c.category}</span>
              <span className="ag-case-year">{c.year}</span>
              <span className="ag-case-arrow" aria-hidden="true"><ArrowRight size={18} /></span>
            </div>
          ))}
        </div>

        <div className="ag-case-preview reveal" aria-live="polite">
          <div className="ag-preview-img">
            <div className="ag-preview-pattern" />
            <span className="ag-preview-img-label">{active.num}</span>
          </div>
          <div className="ag-preview-info">
            <div>
              <span className="ag-preview-tag">{active.tag}</span>
              <h3 className="ag-preview-title">{active.name}</h3>
              <p className="ag-preview-desc">{active.desc}</p>
            </div>
            <div>
              <div className="ag-preview-metrics">
                {active.metrics.map(m => (
                  <div key={m.key} className="ag-metric">
                    <span className="ag-metric-val">{m.val}</span>
                    <span className="ag-metric-key">{m.key}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '20px' }}>
                <button className="ag-btn-case">
                  Full Case Study <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="ag-philosophy" aria-labelledby="philosophy-heading">
        <div className="ag-philosophy-inner reveal">
          <p className="ag-philosophy-label">Our Belief</p>
          <p id="philosophy-heading" className="ag-philosophy-text">
            <span className="strike">Safe.</span>{' '}
            <span className="strike">Generic.</span>{' '}
            <span className="strike">Expected.</span>{' '}
            WE DON'T DO THAT.{' '}
            <span className="yellow">WE BUILD THINGS</span>{' '}
            THAT MAKE PEOPLE STOP AND{' '}
            <span className="red">PAY ATTENTION.</span>
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="ag-section ag-section-white" id="team" aria-labelledby="team-heading">
        <div className="ag-section-header reveal">
          <div>
            <p className="ag-section-label">The People</p>
            <h2 id="team-heading" className="ag-section-title">Who We Are</h2>
          </div>
          <span className="ag-section-count" aria-hidden="true">04</span>
        </div>
        <div className="ag-team-grid reveal">
          {team.map(m => (
            <div key={m.name} className="ag-team-card">
              <div className="ag-team-img" aria-hidden="true">
                <span className="ag-team-initials">{m.initials}</span>
                <div className="ag-team-overlay">
                  <p className="ag-team-overlay-text">{m.bio}</p>
                </div>
              </div>
              <div className="ag-team-info">
                <p className="ag-team-name">{m.name}</p>
                <p className="ag-team-role">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="ag-contact" id="contact" aria-labelledby="contact-heading">
        <div className="ag-contact-grid reveal">
          <div className="ag-contact-info">
            <div>
              <h2 id="contact-heading" className="ag-contact-heading">
                GOT A<br /><span>BIG IDEA?</span>
              </h2>
              <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.7', marginTop: '12px' }}>
                We work with startups and brave brands who want to stand out. Tell us what you're building.
              </p>
            </div>
            <div className="ag-contact-links">
              <div className="ag-contact-link">
                <span className="ag-contact-link-label">Email</span>
                <span className="ag-contact-link-val">hello@bloc.studio</span>
              </div>
              <div className="ag-contact-link">
                <span className="ag-contact-link-label">Based in</span>
                <span className="ag-contact-link-val">Barcelona, Spain</span>
              </div>
              <div className="ag-contact-link">
                <span className="ag-contact-link-label">Hours</span>
                <span className="ag-contact-link-val">Mon–Fri, 9–18 CET</span>
              </div>
            </div>
          </div>

          <form className="ag-form" onSubmit={e => { e.preventDefault(); setSubmitted(true) }} aria-label="Contact form">
            <h3 className="ag-form-title">Start a Conversation</h3>
            {submitted ? (
              <div style={{ marginTop: '40px' }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-1px', lineHeight: 1.1 }}>
                  MESSAGE<br />RECEIVED.<br />
                  <span style={{ color: '#999', fontSize: '20px' }}>WE'LL BE IN TOUCH.</span>
                </p>
              </div>
            ) : (
              <>
                <div className="ag-field">
                  <label className="ag-label" htmlFor="ag-name">Your Name</label>
                  <input id="ag-name" className="ag-input" type="text" placeholder="Jane Smith"
                    value={form.name} onChange={e => setForm(s => ({ ...s, name: e.target.value }))} required />
                </div>
                <div className="ag-field">
                  <label className="ag-label" htmlFor="ag-email">Email</label>
                  <input id="ag-email" className="ag-input" type="email" placeholder="jane@company.com"
                    value={form.email} onChange={e => setForm(s => ({ ...s, email: e.target.value }))} required />
                </div>
                <div className="ag-field">
                  <label className="ag-label" htmlFor="ag-project">Project Type</label>
                  <input id="ag-project" className="ag-input" type="text" placeholder="Branding, Web, Product..."
                    value={form.project} onChange={e => setForm(s => ({ ...s, project: e.target.value }))} />
                </div>
                <div className="ag-field">
                  <label className="ag-label" htmlFor="ag-message">Tell us about it</label>
                  <textarea id="ag-message" className="ag-textarea" rows={3}
                    placeholder="What are you building and why does it matter?"
                    value={form.message} onChange={e => setForm(s => ({ ...s, message: e.target.value }))} required />
                </div>
                <div className="ag-submit">
                  <button type="submit" className="ag-btn-submit">
                    Send it <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>

      <footer className="ag-footer">
        <span className="ag-footer-copy">© {new Date().getFullYear()} BLOC Studio — All rights reserved</span>
        <span className="ag-footer-tagline">Make bold things.</span>
      </footer>
    </div>
  )
}
