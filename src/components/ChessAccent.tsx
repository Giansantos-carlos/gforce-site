import './ChessAccent.css'

const SQUARES = Array.from({ length: 64 })

function ChessAccent() {
  return (
    <div className="chess-board" aria-hidden="true">
      {SQUARES.map((_, index) => {
        const row = Math.floor(index / 8)
        const col = index % 8
        const isDark = (row + col) % 2 === 1
        return (
          <div
            key={index}
            className={`chess-square ${isDark ? 'chess-square--dark' : 'chess-square--light'}`}
          />
        )
      })}
    </div>
  )
}

export default ChessAccent
