import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Roadmap from '../../src/components/Roadmap'

describe('Roadmap', () => {
  it('renderiza as 4 áreas de estudo com seus itens', () => {
    render(<Roadmap />)
    expect(screen.getByRole('heading', { name: /java/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /rust/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ia aplicada a backend/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /observabilidade e monitoramento/i }),
    ).toBeInTheDocument()
  })
})
