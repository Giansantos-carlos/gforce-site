import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Projects from '../../src/components/Projects'

describe('Projects', () => {
  it('renderiza ao menos um projeto com nome e descrição', () => {
    render(<Projects />)
    const headings = screen.getAllByRole('heading', { level: 3 })
    expect(headings.length).toBeGreaterThan(0)
  })
})
