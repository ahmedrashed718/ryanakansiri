import { SectionHeading } from '../components/SectionHeading'
import { portfolioContent } from '../data/portfolio'

export const EducationSection = () => {
  const { education } = portfolioContent

  return (
    <section id="education" className="section education" aria-labelledby="education-title" data-animate="education">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Academic Path"
          title="Education"
          id="education-title"
          description="A learning journey that blends academic excellence with focused training in cybersecurity and IT."
        />
        <div className="education__timeline">
          {education.map((item) => (
            <article key={`${item.degree}-${item.institution}`} className="education__card">
              <h3>{item.degree}</h3>
              <p className="education__institution">{item.institution}</p>
              <span className="education__period">{item.period}</span>
              {item.description && <p className="education__description">{item.description}</p>}
              {item.achievements && item.achievements.length > 0 && (
                <ul className="education__achievements">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


