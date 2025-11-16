import { SectionHeading } from '../components/SectionHeading'
import { portfolioContent } from '../data/portfolio'

export const LanguagesSection = () => {
  const { languages } = portfolioContent

  return (
    <section id="languages" className="section languages" aria-labelledby="languages-title" data-animate="languages">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Communication Skills"
          title="Languages"
          id="languages-title"
          description="Language proficiency that enables collaboration across multicultural, global teams."
        />
        <ul className="languages__list">
          {languages.map((language) => (
            <li key={language.name} className="languages__item">
              <h3>{language.name}</h3>
              <span>{language.proficiency}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


