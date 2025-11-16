import { SectionHeading } from '../components/SectionHeading'
import { portfolioContent } from '../data/portfolio'

export const ExperienceSection = () => {
  const { experience } = portfolioContent

  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
      data-animate="experience"
    >
      <div className="section__inner">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Experience"
          id="experience-title"
          description="A snapshot of key roles, responsibilities, and the impact delivered throughout my journey."
        />
        <ul className="experience__list">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`} className="experience__item">
              <div className="experience__header">
                <h3>{item.role}</h3>
                <span className="experience__period">{item.period}</span>
              </div>
              <p className="experience__company">
                {item.company}
                {item.location && <span className="experience__location"> · {item.location}</span>}
              </p>
              <p className="experience__summary">{item.summary}</p>
              {item.achievements && item.achievements.length > 0 && (
                <ul className="experience__achievements">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


