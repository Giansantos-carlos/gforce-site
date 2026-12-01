import { roadmapTopics } from '../content/roadmap'

function Roadmap() {
  return (
    <section id="roadmap" className="section">
      <h2 className="section-title">Roadmap de Estudos</h2>
      <div className="roadmap-grid">
        {roadmapTopics.map((topic) => (
          <article className="roadmap-card" key={topic.title}>
            <div className="roadmap-card-header">
              <h3>{topic.title}</h3>
              <span className="roadmap-status">{topic.status}</span>
            </div>
            <div className="roadmap-items">
              {topic.items.map((item) => (
                <span className="skill-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Roadmap
