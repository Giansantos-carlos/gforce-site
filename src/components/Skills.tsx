import { skills } from '../content/skills'

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      {skills.length === 0 ? (
        <p className="skills-empty">Lista de competências em breve.</p>
      ) : (
        <div className="skills-grid">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill.name}>
              {skill.name}
            </span>
          ))}
        </div>
      )}
    </section>
  )
}

export default Skills
