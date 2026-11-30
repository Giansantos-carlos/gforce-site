import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Skills from '../../src/components/Skills'

describe('Skills', () => {
  it('renderiza a seção sem quebrar quando a lista de skills está vazia', () => {
    render(<Skills />)
    expect(screen.getByRole('heading', { name: /skills/i })).toBeInTheDocument()
  })
})
