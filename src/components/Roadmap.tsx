import { roadmapCategories } from '../content/roadmap'
import RoadmapCategoryDiagram from './RoadmapCategoryDiagram'
import Reveal from './Reveal'

function Roadmap() {
  return (
    <section id="roadmap" className="section">
      <Reveal as="h2" className="section-title">
        Roadmap de Estudos
      </Reveal>
      <div className="roadmap-stack">
        {roadmapCategories.map((category, i) => (
          <Reveal key={category.title}>
            <RoadmapCategoryDiagram category={category} number={i + 1} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Roadmap
