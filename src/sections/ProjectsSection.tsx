import { SectionHeading } from '../components/SectionHeading'
import { portfolioContent } from '../data/portfolio'

export const ProjectsSection = () => {
  const { projects } = portfolioContent

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-title"
      data-animate="projects"
    >
      <div className="section__inner">
        <SectionHeading
          eyebrow="Selected Work"
          title="Highlighted Projects"
          id="projects-title"
          description="Projects and labs that demonstrate hands-on cybersecurity practice, tooling, and problem-solving."
        />
        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.name} className="projects__card">
              <div className="projects__card-header">
                <h3>{project.name}</h3>
                <ul className="projects__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <p className="projects__description">{project.description}</p>
              {project.highlight && <p className="projects__highlight">{project.highlight}</p>}
              {project.link && project.link !== '#' && (
                <a
                  className="projects__link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View project
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


