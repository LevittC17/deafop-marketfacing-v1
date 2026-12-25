import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react'
import {
  awards,
  coreValues,
  ecosystemPlatforms,
  organizationInfo,
  partners,
  programPillars,
  teamMembers,
} from './data/siteData'
import './App.css'

type ModalType = 'partner' | 'donate' | null

function BrandLogo({ variant }: { variant: 'light' | 'dark' }) {
  return (
    <img
      className="brand-logo-img"
      src={
        variant === 'dark'
          ? '/assets/brand/deafop-logo-dark.svg'
          : '/assets/brand/deafop-logo-light.svg'
      }
      alt="DEAFOP — Deaf Outreach Program"
      width="174"
      height="46"
    />
  )
}

function ModalDialog({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: ReactNode
}) {
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus()
    }
  }, [onClose])

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="dialog-card" role="dialog" aria-modal="true" aria-label={title}>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close dialog">
          <X size={18} aria-hidden="true" />
        </button>
        {children}
      </section>
    </div>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProgramId, setActiveProgramId] = useState(programPillars[0].id)
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [partnerSubmitted, setPartnerSubmitted] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeProgram =
    programPillars.find((item) => item.id === activeProgramId) ?? programPillars[0]

  const handlePartnerSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPartnerSubmitted(true)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className={`site-header ${scrolled || menuOpen ? 'site-header--solid' : 'site-header--hero'}`}>
        <div className="container header-inner">
          <a className="brand-mark" href="#top" aria-label="DEAFOP Kenya home">
            <BrandLogo variant={scrolled || menuOpen ? 'light' : 'dark'} />
          </a>

          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
            <a href="#mission" onClick={() => setMenuOpen(false)}>
              Mission
            </a>
            <a href="#programs" onClick={() => setMenuOpen(false)}>
              Programs
            </a>
            <a href="#ecosystem" onClick={() => setMenuOpen(false)}>
              Ecosystem
            </a>
            <a href="#team" onClick={() => setMenuOpen(false)}>
              Leadership
            </a>
            <a href="#partners" onClick={() => setMenuOpen(false)}>
              Partners
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>

          <div className="header-actions">
            <a
              className={`btn btn-sm btn-desktop-only ${scrolled ? 'btn-outline' : 'btn-ghost-light'}`}
              href={organizationInfo.shuleUrl}
              target="_blank"
              rel="noreferrer"
            >
              Shule LMS
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              className="btn btn-sm btn-ochre"
              type="button"
              onClick={() => {
                setPartnerSubmitted(false)
                setActiveModal('donate')
              }}
            >
              Support DEAFOP
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="hero" id="top">
          <div className="hero-media" aria-hidden="true">
            <img
              src="/assets/images/hero-deafop.jpg"
              alt=""
              width="1600"
              height="900"
              fetchPriority="high"
            />
            <div className="hero-scrim" />
          </div>

          <div className="container hero-content">
            <div className="hero-copy">
              <p className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Founded in Embu, Kenya · Since {organizationInfo.foundedYear}
              </p>
              <h1 className="hero-title">
                Inclusive education, built in Kenyan Sign Language.
              </h1>
              <p className="hero-lead">
                Deaf Outreach Program (DEAFOP) bridges gaps in education, health access, and
                livelihoods for the Deaf community across Kenya through sign-language digital
                libraries, TVET training, and school partnerships.
              </p>
              <div className="hero-cta-row">
                <a className="btn btn-ochre" href="#programs">
                  Explore our programs
                </a>
                <a
                  className="btn btn-ghost-light"
                  href={organizationInfo.shuleUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Shule LMS
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="btn btn-ghost-light"
                  href={organizationInfo.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Android App
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-strip" aria-label="DEAFOP core platforms">
              <div className="hero-strip-item">
                <span className="hero-strip-icon" aria-hidden="true">
                  <BookOpen size={18} />
                </span>
                <div>
                  <strong>Deaf Digital Library &amp; Shule</strong>
                  <span>Offline &amp; online KSL curriculum for schools and learners</span>
                </div>
              </div>
              <div className="hero-strip-item">
                <span className="hero-strip-icon" aria-hidden="true">
                  <GraduationCap size={18} />
                </span>
                <div>
                  <strong>Institute for Disability Training</strong>
                  <span>TVET vocational pathways for sustainable livelihoods</span>
                </div>
              </div>
              <div className="hero-strip-item">
                <span className="hero-strip-icon" aria-hidden="true">
                  <Smartphone size={18} />
                </span>
                <div>
                  <strong>SRHR Sign Language Media</strong>
                  <span>Accessible health education for Deaf youth, girls &amp; women</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision & Values */}
        <section className="section" id="mission">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow eyebrow--dark">Who We Are</p>
              <h2 className="section-title">
                Rooted in dignity, Deaf leadership, and equal access.
              </h2>
              <p className="section-subtitle">
                Founded in 2011 in Embu County, DEAFOP is a Kenyan non-governmental organization
                working alongside Deaf schools, educators, and communities to turn language barriers
                into lasting educational bridges.
              </p>
            </div>

            <div className="purpose-grid">
              <article className="purpose-card">
                <p className="purpose-label">Our Mission</p>
                <p className="purpose-quote">{organizationInfo.mission}</p>
              </article>
              <article className="purpose-card purpose-card--dark">
                <p className="purpose-label">Our Vision</p>
                <p className="purpose-quote">{organizationInfo.vision}</p>
              </article>
            </div>

            <div className="values-grid" aria-label="DEAFOP core values">
              {coreValues.map((value) => (
                <article className="value-card" key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Four Flagship Programs */}
        <section className="section section--sand" id="programs">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow eyebrow--dark">What We Do</p>
              <h2 className="section-title">Four pillars transforming learning and livelihoods.</h2>
              <p className="section-subtitle">
                From localized Kenyan Sign Language classrooms to hands-on vocational training and
                national policy advocacy, every pillar is co-created with Deaf learners and
                educators.
              </p>
            </div>

            <div className="program-tabs" role="tablist" aria-label="DEAFOP program pillars">
              {programPillars.map((pillar) => {
                const selected = pillar.id === activeProgram.id
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`panel-${pillar.id}`}
                    className={`program-tab${selected ? ' is-active' : ''}`}
                    onClick={() => setActiveProgramId(pillar.id)}
                  >
                    <span className="program-tab-num">{pillar.number}</span>
                    {pillar.shortTitle}
                  </button>
                )
              })}
            </div>

            <article
              className="program-spotlight"
              id={`panel-${activeProgram.id}`}
              role="tabpanel"
              aria-label={activeProgram.title}
            >
              <div className="program-spotlight-media">
                <img
                  src={activeProgram.image}
                  alt={activeProgram.imageAlt}
                  width="800"
                  height="600"
                />
              </div>

              <div className="program-spotlight-body">
                <p className="eyebrow eyebrow--dark">
                  Pillar {activeProgram.number} · {activeProgram.category}
                </p>
                <h3 className="program-spotlight-title">{activeProgram.title}</h3>
                <p className="program-spotlight-tagline">{activeProgram.tagline}</p>

                <div className="program-tags">
                  {activeProgram.accessibilityTags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="program-spotlight-summary">{activeProgram.summary}</p>

                <ul className="program-highlights">
                  {activeProgram.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="program-actions">
                  {activeProgram.primaryAction.external ? (
                    <a
                      className="btn btn-primary"
                      href={activeProgram.primaryAction.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {activeProgram.primaryAction.label}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => {
                        setPartnerSubmitted(false)
                        setActiveModal('partner')
                      }}
                    >
                      {activeProgram.primaryAction.label}
                    </button>
                  )}
                  <span className="program-note">{activeProgram.secondaryNote}</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Connected Ecosystem */}
        <section className="section" id="ecosystem">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow eyebrow--dark">The DEAFOP Ecosystem</p>
              <h2 className="section-title">One mission across web, mobile, and community.</h2>
              <p className="section-subtitle">
                Whether a learner is on a school computer lab offline, browsing Shule on the web, or
                studying on an Android phone at home, DEAFOP keeps KSL access within reach.
              </p>
            </div>

            <div className="ecosystem-grid">
              {ecosystemPlatforms.map((platform) => (
                <article className="eco-card" key={platform.id}>
                  <div>
                    <div className="eco-top">
                      <span className={`eco-icon eco-icon--${platform.accent}`} aria-hidden="true">
                        {platform.id === 'shule' && <BookOpen size={20} />}
                        {platform.id === 'digital-library-app' && <Smartphone size={20} />}
                        {platform.id === 'deafop-centre' && <Building2 size={20} />}
                      </span>
                      <span className="chip chip--ochre">{platform.badge}</span>
                    </div>
                    <p className="eco-role">{platform.role}</p>
                    <h3>{platform.name}</h3>
                    <p>{platform.description}</p>
                    <ul className="eco-features">
                      {platform.features.map((feat) => (
                        <li key={feat}>
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {platform.external ? (
                    <a
                      className="btn btn-outline"
                      href={platform.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {platform.ctaLabel}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <a className="btn btn-outline" href={platform.href}>
                      {platform.ctaLabel}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Awards & Recognition */}
        <section className="section section--forest" id="recognition">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">Recognition</p>
              <h2 className="section-title">Recognized for advancing disability inclusion.</h2>
              <p className="section-subtitle">
                DEAFOP’s commitment to sign-language-accessible technology, education, and gender
                equality has earned national and sector-wide recognition in Kenya.
              </p>
            </div>

            <div className="awards-grid">
              {awards.map((award) => (
                <article className="award-card" key={award.title}>
                  <span className="award-icon" aria-hidden="true">
                    <Award size={20} />
                  </span>
                  <p className="award-cat">{award.category}</p>
                  <h3>{award.title}</h3>
                  <p>{award.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Team */}
        <section className="section" id="team">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow eyebrow--dark">Leadership &amp; Team</p>
              <h2 className="section-title">Led by Deaf education and inclusion specialists.</h2>
              <p className="section-subtitle">
                Our team unites native Kenyan Sign Language educators, veteran Deaf-school teachers,
                community development leaders, and software builders.
              </p>
            </div>

            <div className="team-grid">
              {teamMembers.map((member) => (
                <article className="team-card" key={member.name}>
                  <div className="team-head">
                    <div className="team-avatar" aria-hidden="true">
                      {member.initials}
                    </div>
                    <div>
                      <h3>{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                    </div>
                  </div>
                  <span className="team-creds">{member.credentials}</span>
                  <p className="team-bio">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="section section--sand" id="partners">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow eyebrow--dark">Partners &amp; Supporters</p>
              <h2 className="section-title">Building inclusive access together.</h2>
              <p className="section-subtitle">
                DEAFOP collaborates with philanthropic foundations, assistive-tech networks, and
                global rights organizations committed to equitable education for Deaf learners.
              </p>
            </div>

            <div className="partners-grid">
              {partners.map((partner) => (
                <a
                  className="partner-card"
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    className="partner-logo"
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                  />
                  <div className="partner-meta">
                    <span className="partner-name-row">
                      <span>{partner.name}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                    <span className="partner-focus">{partner.focus}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Get Involved & Contact */}
        <section className="section" id="contact">
          <div className="container">
            <div className="contact-layout" id="get-involved">
              <div className="cta-panel">
                <div>
                  <p className="eyebrow">
                    <HeartHandshake size={14} aria-hidden="true" />
                    Get Involved
                  </p>
                  <h2>Partner with DEAFOP to expand KSL learning across Kenya.</h2>
                  <p>
                    Whether you represent a Deaf school seeking offline Digital Library access, a
                    donor supporting KSL content creation, or an organization advancing disability
                    inclusion, we would love to hear from you.
                  </p>
                </div>

                <div className="hero-cta-row">
                  <button
                    className="btn btn-ochre"
                    type="button"
                    onClick={() => {
                      setPartnerSubmitted(false)
                      setActiveModal('partner')
                    }}
                  >
                    Partner with us
                  </button>
                  <button
                    className="btn btn-ghost-light"
                    type="button"
                    onClick={() => setActiveModal('donate')}
                  >
                    Support &amp; Donate
                  </button>
                </div>
              </div>

              <aside className="contact-card" aria-label="DEAFOP contact information">
                <h3>Visit or Reach DEAFOP Centre</h3>
                <ul className="contact-list">
                  <li>
                    <span className="contact-icon" aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <span className="contact-label">Physical Address</span>
                      <span className="contact-value">{organizationInfo.location}</span>
                    </div>
                  </li>
                  <li>
                    <span className="contact-icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="contact-label">Phone</span>
                      <a className="contact-value" href={organizationInfo.phoneHref}>
                        {organizationInfo.phone}
                      </a>
                    </div>
                  </li>
                  <li>
                    <span className="contact-icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <span className="contact-label">Email</span>
                      <a className="contact-value" href={organizationInfo.emailHref}>
                        {organizationInfo.email}
                      </a>
                    </div>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="brand-mark" href="#top" aria-label="DEAFOP Kenya home">
                <BrandLogo variant="light" />
              </a>
              <p className="footer-desc">
                Mainstreaming Deaf and disability issues across social, cultural, economic, and
                political development in Kenya since {organizationInfo.foundedYear}.
              </p>
            </div>

            <div className="footer-col">
              <h4>Organization</h4>
              <ul>
                <li>
                  <a href="#mission">Mission &amp; Values</a>
                </li>
                <li>
                  <a href="#programs">Core Programs</a>
                </li>
                <li>
                  <a href="#recognition">Awards &amp; Recognition</a>
                </li>
                <li>
                  <a href="#team">Leadership Team</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Learning Platforms</h4>
              <ul>
                <li>
                  <a href={organizationInfo.shuleUrl} target="_blank" rel="noreferrer">
                    Shule LMS Portal ↗
                  </a>
                </li>
                <li>
                  <a href={organizationInfo.playStoreUrl} target="_blank" rel="noreferrer">
                    Digital Library Android App ↗
                  </a>
                </li>
                <li>
                  <a href="#programs">Institute for Disability Training</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href={organizationInfo.emailHref}>{organizationInfo.email}</a>
                </li>
                <li>
                  <a href={organizationInfo.phoneHref}>{organizationInfo.phone}</a>
                </li>
                <li>
                  <a href="#contact">Runyenjes, Embu, Kenya</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Deaf Outreach Program (DEAFOP) Kenya.</span>
            <span>Built with Deaf-first accessibility and WCAG contrast in mind.</span>
          </div>
        </div>
      </footer>

      {activeModal === 'partner' && (
        <ModalDialog title="Partner with DEAFOP" onClose={() => setActiveModal(null)}>
          <p className="eyebrow eyebrow--dark">School &amp; Organization Partnerships</p>
          <h2>Start a conversation with DEAFOP</h2>
          <p className="dialog-copy">
            Share how your school, institution, or organization would like to collaborate on Kenyan
            Sign Language digital libraries, TVET training, or advocacy.
          </p>

          {partnerSubmitted ? (
            <>
              <div className="status-banner" role="status">
                <strong>Inquiry draft prepared.</strong> This frontend prototype does not submit to
                a live mail server yet—please email{' '}
                <a href={organizationInfo.emailHref} style={{ textDecoration: 'underline' }}>
                  {organizationInfo.email}
                </a>{' '}
                or call {organizationInfo.phone} to connect directly with our team in Runyenjes.
              </div>
              <button className="btn btn-primary" type="button" onClick={() => setActiveModal(null)}>
                Done
              </button>
            </>
          ) : (
            <form className="form-grid" onSubmit={handlePartnerSubmit}>
              <div className="field">
                <label htmlFor="partner-name">Your name (required)</label>
                <input id="partner-name" name="name" type="text" required placeholder="Full name" />
              </div>
              <div className="field">
                <label htmlFor="partner-org">School or organization (required)</label>
                <input
                  id="partner-org"
                  name="organization"
                  type="text"
                  required
                  placeholder="School, NGO, or institution name"
                />
              </div>
              <div className="field">
                <label htmlFor="partner-email">Email or phone (required)</label>
                <input
                  id="partner-email"
                  name="contact"
                  type="text"
                  required
                  placeholder="name@organization.org or +254..."
                />
              </div>
              <div className="field">
                <label htmlFor="partner-area">Area of interest</label>
                <select id="partner-area" name="area" defaultValue="school-library">
                  <option value="school-library">Deaf Digital Library for a school</option>
                  <option value="idt-tvet">Institute for Disability Training (IDT)</option>
                  <option value="srhr">SRHR KSL Media &amp; Workshops</option>
                  <option value="funding">Grant, Donor, or Institutional Partnership</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="partner-message">How can we work together?</label>
                <textarea
                  id="partner-message"
                  name="message"
                  placeholder="Tell us about your learners, community, or partnership goals..."
                />
              </div>
              <button className="btn btn-primary" type="submit">
                Prepare partnership inquiry
              </button>
            </form>
          )}
        </ModalDialog>
      )}

      {activeModal === 'donate' && (
        <ModalDialog title="Support DEAFOP Kenya" onClose={() => setActiveModal(null)}>
          <p className="eyebrow eyebrow--dark">Support Inclusive Education</p>
          <h2>Back Kenyan Sign Language access</h2>
          <p className="dialog-copy">
            Contributions help DEAFOP produce KSL curriculum videos, equip Deaf schools with offline
            Digital Library installations, and expand TVET skills training at the Institute for
            Disability Training.
          </p>
          <div className="status-banner">
            To make a verified donation or institutional grant, please use DEAFOP’s official
            donation channel or contact our Finance &amp; Administration office directly:
          </div>
          <ul className="contact-list" style={{ marginBottom: '1.5rem' }}>
            <li>
              <span className="contact-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <div>
                <span className="contact-label">Direct Email</span>
                <a className="contact-value" href={organizationInfo.emailHref}>
                  {organizationInfo.email}
                </a>
              </div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <div>
                <span className="contact-label">Telephone</span>
                <a className="contact-value" href={organizationInfo.phoneHref}>
                  {organizationInfo.phone}
                </a>
              </div>
            </li>
          </ul>
          <div className="hero-cta-row">
            <a
              className="btn btn-primary"
              href={organizationInfo.website}
              target="_blank"
              rel="noreferrer"
            >
              Visit deafopkenya.org
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              className="btn btn-outline"
              type="button"
              onClick={() => {
                setPartnerSubmitted(false)
                setActiveModal('partner')
              }}
            >
              Inquire as a Partner
            </button>
          </div>
        </ModalDialog>
      )}
    </>
  )
}
