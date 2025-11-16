import { useState } from 'react'
import { portfolioContent } from '../data/portfolio'

const navigationLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#languages', label: 'Languages' },
  { href: '#certifications', label: 'Certifications' },
]

export const Navbar = () => {
  const { hero } = portfolioContent
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const [firstName, middleName = '', lastName = ''] = hero.name.split(' ')
  const remainingName = [middleName, lastName].filter(Boolean).join(' ')

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar" data-open={isMenuOpen}>
      <div className="navbar__inner">
        <div className="navbar__brand-group">
          <a href="#hero" className="navbar__brand" onClick={handleLinkClick}>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">
                <span className="navbar__brand-name-primary">{firstName}</span>
                {remainingName && (
                  <span className="navbar__brand-name-secondary">{remainingName}</span>
                )}
              </span>
            </span>
          </a>
          <button
            type="button"
            className="navbar__toggle"
            onClick={handleToggle}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <nav aria-label="Main navigation" id="primary-navigation" className="navbar__nav">
          <ul className="navbar__list">
            {navigationLinks.map((link) => (
              <li key={link.href} className="navbar__item">
                <a href={link.href} className="navbar__link" onClick={handleLinkClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__mobile-actions">
            <a href="#contact" className="navbar__cta" onClick={handleLinkClick}>
              Let’s connect
            </a>
          </div>
        </nav>
        <a href="#contact" className="navbar__cta">
          Let’s connect
        </a>
      </div>
    </header>
  )
}


