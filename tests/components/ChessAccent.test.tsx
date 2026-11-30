import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ChessAccent from '../../src/components/ChessAccent'

describe('ChessAccent', () => {
  it('renderiza 64 casas (tabuleiro 8x8)', () => {
    const { container } = render(<ChessAccent />)
    expect(container.querySelectorAll('.chess-square')).toHaveLength(64)
  })
})
