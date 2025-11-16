import { SectionHeading } from '../components/SectionHeading'
import { portfolioContent } from '../data/portfolio'

export const SkillsSection = () => {
  const { skills } = portfolioContent

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title" data-animate="skills">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Areas of Strength"
          title="Skills & Capabilities"
          id="skills-title"
          description="A balanced mix of technical expertise and soft skills that enable resilient cybersecurity solutions."
        />
        <div className="skills__grid">
          {skills.map((category) => (
            <article key={category.title} className="skills__card">
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


