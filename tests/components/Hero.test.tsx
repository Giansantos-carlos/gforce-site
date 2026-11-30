import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from '../../src/components/Hero'

describe('Hero', () => {
  it('menciona 10+ anos de experiência em desenvolvimento e arquitetura', () => {
    render(<Hero />)
    expect(screen.getByText(/10\+ anos/i)).toBeInTheDocument()
    expect(screen.getByText(/arquitetura/i)).toBeInTheDocument()
  })

  it('menciona que Gian é jogador de xadrez', () => {
    render(<Hero />)
    expect(screen.getByText(/xadrez/i)).toBeInTheDocument()
  })

  it('tem um botão principal (CTA) que leva à seção de contato', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /fale comigo/i })).toHaveAttribute(
      'href',
      '#contato',
    )
  })
})
