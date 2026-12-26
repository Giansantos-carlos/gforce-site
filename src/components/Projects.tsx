import { projects } from '../content/projects'
import Reveal from './Reveal'

function Projects() {
  return (
    <section id="projetos" className="section">
      <Reveal as="h2" className="section-title">
        Projetos em Destaque
      </Reveal>
      <Reveal className="projects-grid reveal-group">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-card-media">
              <span>{project.tags[0]}</span>
            </div>
            <div className="project-card-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  )
}

export default Projects
