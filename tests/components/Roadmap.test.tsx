import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Roadmap from '../../src/components/Roadmap'

describe('Roadmap', () => {
  it('renderiza as 5 áreas de estudo, incluindo Python', () => {
    render(<Roadmap />)
    expect(screen.getByRole('heading', { name: /^java$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^rust$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^python$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ia aplicada a backend/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /observabilidade e monitoramento/i }),
    ).toBeInTheDocument()
  })

  it('expande um tópico ao clicar, mostrando descrição e link de recurso', () => {
    render(<Roadmap />)
    const topicButton = screen.getByRole('button', { name: /virtual threads/i })
    expect(screen.queryByText(/threads de SO/i)).not.toBeInTheDocument()

    fireEvent.click(topicButton)

    expect(screen.getByText(/threads de SO/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /virtual threads/i })).toHaveAttribute(
      'href',
      'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html',
    )
  })
})
