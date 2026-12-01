import { useLayoutEffect, useRef, useState } from 'react'
import type { RoadmapCategory } from '../content/types'

interface RoadmapCategoryDiagramProps {
  category: RoadmapCategory
  number: number
}

interface Point {
  x: number
  y: number
}

const HEADER_ANCHOR_OFFSET = 24

function curvePath(from: Point, to: Point): string {
  const midX = (from.x + to.x) / 2
  return `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`
}

function RoadmapCategoryDiagram({ category, number }: RoadmapCategoryDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const centralRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef(new Map<number, HTMLDivElement>())
  const [paths, setPaths] = useState<string[]>([])
  const [expanded, setExpanded] = useState<Set<number>>(new Set())

  const half = Math.ceil(category.items.length / 2)
  const leftItems = category.items.slice(0, half).map((item, i) => ({ item, index: i }))
  const rightItems = category.items.slice(half).map((item, i) => ({ item, index: half + i }))

  useLayoutEffect(() => {
    function recompute() {
      const container = containerRef.current
      const central = centralRef.current
      if (!container || !central) return
      const containerRect = container.getBoundingClientRect()
      const centralRect = central.getBoundingClientRect()
      const centralLeft = { x: centralRect.left - containerRect.left, y: centralRect.top - containerRect.top + centralRect.height / 2 }
      const centralRight = { x: centralRect.right - containerRect.left, y: centralLeft.y }

      const next: string[] = []
      leftItems.forEach(({ index }) => {
        const el = itemRefs.current.get(index)
        if (!el) return
        const rect = el.getBoundingClientRect()
        const anchor = { x: rect.right - containerRect.left, y: rect.top - containerRect.top + HEADER_ANCHOR_OFFSET }
        next.push(curvePath(anchor, centralLeft))
      })
      rightItems.forEach(({ index }) => {
        const el = itemRefs.current.get(index)
        if (!el) return
        const rect = el.getBoundingClientRect()
        const anchor = { x: rect.left - containerRect.left, y: rect.top - containerRect.top + HEADER_ANCHOR_OFFSET }
        next.push(curvePath(centralRight, anchor))
      })
      setPaths(next)
    }

    recompute()
    const container = containerRef.current
    if (!container) return
    const observer = new ResizeObserver(recompute)
    observer.observe(container)
    window.addEventListener('resize', recompute)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', recompute)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, expanded])

  function toggle(index: number) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  function renderItem(index: number) {
    const item = category.items[index]
    const isOpen = expanded.has(index)
    return (
      <div
        key={item.title}
        ref={(el) => {
          if (el) itemRefs.current.set(index, el)
          else itemRefs.current.delete(index)
        }}
        className={`roadmap-item ${isOpen ? 'roadmap-item--open' : ''}`}
      >
        <button className="roadmap-item-header" onClick={() => toggle(index)} aria-expanded={isOpen}>
          <span>{item.title}</span>
          <span className="roadmap-item-chevron">{isOpen ? '−' : '+'}</span>
        </button>
        {isOpen && (
          <div className="roadmap-item-body">
            <p>{item.description}</p>
            <div className="roadmap-item-tags">
              {item.tags.map((tag) => (
                <span className="roadmap-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="roadmap-resources">
              {item.resources.map((resource) => (
                <a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="roadmap-resource"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
                    <path d="M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5zM8 12h8v1.5H8V12zm0 3.5h8V17H8v-1.5zm0 3.5h5v1.5H8V19z" />
                  </svg>
                  {resource.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="roadmap-diagram" ref={containerRef}>
      <svg className="roadmap-connectors">
        {paths.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="var(--border)" strokeWidth={1.5} />
        ))}
      </svg>
      <div className="roadmap-col roadmap-col--left">{leftItems.map(({ index }) => renderItem(index))}</div>
      <div className="roadmap-central" ref={centralRef}>
        <span className="roadmap-number">{String(number).padStart(2, '0')}</span>
        <h3>{category.title}</h3>
        <span className="roadmap-status">{category.status}</span>
      </div>
      <div className="roadmap-col roadmap-col--right">{rightItems.map(({ index }) => renderItem(index))}</div>
    </div>
  )
}

export default RoadmapCategoryDiagram
