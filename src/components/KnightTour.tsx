import { useEffect, useState } from 'react'
import ChessAccent from './ChessAccent'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './KnightTour.css'

// Precomputed open knight's tour across an 8x8 board (Warnsdorff's heuristic,
// generated offline). Coordinates are [col, row] in the 0..7 range.
const KNIGHT_TOUR: [number, number][] = [
  [0, 0], [1, 2], [2, 0], [0, 1], [1, 3], [0, 5], [1, 7], [3, 6],
  [5, 7], [7, 6], [6, 4], [7, 2], [6, 0], [4, 1], [6, 2], [7, 0],
  [5, 1], [3, 0], [1, 1], [0, 3], [1, 5], [0, 7], [2, 6], [4, 7],
  [6, 6], [7, 4], [5, 5], [6, 7], [7, 5], [6, 3], [7, 1], [5, 0],
  [3, 1], [1, 0], [2, 2], [4, 3], [2, 4], [4, 5], [3, 7], [1, 6],
  [0, 4], [2, 5], [0, 6], [2, 7], [4, 6], [3, 4], [5, 3], [3, 2],
  [4, 0], [6, 1], [7, 3], [5, 2], [3, 3], [5, 4], [4, 2], [2, 1],
  [0, 2], [1, 4], [3, 5], [2, 3], [4, 4], [5, 6], [7, 7], [6, 5],
]

const STEP_MS = 650
const TRAIL_LENGTH = 6

function KnightTour() {
  const [index, setIndex] = useState(0)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % KNIGHT_TOUR.length)
    }, STEP_MS)
    return () => clearInterval(id)
  }, [reducedMotion])

  const [col, row] = KNIGHT_TOUR[index]
  const trail = reducedMotion
    ? []
    : Array.from({ length: TRAIL_LENGTH }, (_, i) => KNIGHT_TOUR[(index - i - 1 + KNIGHT_TOUR.length) % KNIGHT_TOUR.length])

  return (
    <div className="knight-tour">
      <ChessAccent />
      {trail.map(([tc, tr], i) => (
        <div
          key={`${tc}-${tr}-${i}`}
          className="knight-trail"
          style={{
            left: `${(tc + 0.5) * 12.5}%`,
            top: `${(tr + 0.5) * 12.5}%`,
            opacity: 1 - (i + 1) / (TRAIL_LENGTH + 1),
          }}
        />
      ))}
      <div
        className="knight-piece"
        style={{ left: `${(col + 0.5) * 12.5}%`, top: `${(row + 0.5) * 12.5}%` }}
        aria-hidden="true"
      >
        ♞
      </div>
    </div>
  )
}

export default KnightTour
