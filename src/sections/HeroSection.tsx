import { portfolioContent } from '../data/portfolio'

export const HeroSection = () => {
  const {
    hero: { eyebrow, name, role, description, primaryAction, secondaryAction },
    certifications,
    projects,
    languages,
    education,
  } = portfolioContent

  const currentProgram = education[0]

  return (
    <section
      id="hero"
      className="section hero"
      aria-labelledby="hero-title"
      data-animate="hero"
    >
      <div className="section__inner hero__grid">
        <div className="hero__content">
          {eyebrow && <span className="hero__badge">{eyebrow}</span>}
          <h1 id="hero-title" className="hero__title">
            {name}
          </h1>
          <p className="hero__subtitle">{role}</p>
          <p className="hero__description">{description}</p>
          <div className="hero__actions">
            <a className="button button--primary" href={primaryAction.href}>
              {primaryAction.label}
            </a>
            {secondaryAction && (
              <a
                className="button button--ghost"
                href={secondaryAction.href}
                target={secondaryAction.target ?? '_self'}
                download={secondaryAction.download}
                rel={secondaryAction.target === '_blank' ? 'noopener noreferrer' : undefined}
              >
                {secondaryAction.label}
              </a>
            )}
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">{certifications.length}+</span>
              <span className="hero__stat-label">Certifications & Courses</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">{projects.length}</span>
              <span className="hero__stat-label">Security Labs & Projects</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">{languages.length}</span>
              <span className="hero__stat-label">Languages</span>
            </div>
          </div>
        </div>
        <div className="hero__aside">
          <div className="hero__card">
            <h3>Current Focus</h3>
            {currentProgram && (
              <p>
                Pursuing {currentProgram.degree} at {currentProgram.institution} &mdash;{' '}
                {currentProgram.period}.
              </p>
            )}
            <ul>
              <li>Hands-on labs in penetration testing and network defense</li>
              <li>Automation with Python and security tooling</li>
              <li>Collaboration with multidisciplinary teams</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}


