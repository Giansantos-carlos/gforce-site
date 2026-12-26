import { skills } from '../content/skills'
import Reveal from './Reveal'

function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal as="h2" className="section-title">
        Skills &amp; Tecnologias
      </Reveal>
      {skills.length === 0 ? (
        <p className="skills-empty">Lista de competências em breve.</p>
      ) : (
        <>
          <div className="tools-marquee" aria-hidden="true">
            <div className="tools-track">
              {[...skills, ...skills].map((skill, i) => (
                <span className="tools-chip" key={`${skill.name}-${i}`}>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
          <Reveal className="skills-grid reveal-group">
            {skills.map((skill) => (
              <span className="skill-chip" key={skill.name}>
                {skill.name}
              </span>
            ))}
          </Reveal>
        </>
      )}
    </section>
  )
}

export default Skills
