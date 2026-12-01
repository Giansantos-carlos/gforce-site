import { roadmapCategories } from '../content/roadmap'
import RoadmapCategoryDiagram from './RoadmapCategoryDiagram'

function Roadmap() {
  return (
    <section id="roadmap" className="section">
      <h2 className="section-title">Roadmap de Estudos</h2>
      <div className="roadmap-stack">
        {roadmapCategories.map((category, i) => (
          <RoadmapCategoryDiagram key={category.title} category={category} number={i + 1} />
        ))}
      </div>
    </section>
  )
}

export default Roadmap
