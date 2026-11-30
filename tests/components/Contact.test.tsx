import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Contact from '../../src/components/Contact'

describe('Contact', () => {
  it('renderiza os 3 canais de contato com aria-label e href', () => {
    render(<Contact />)
    const linkedin = screen.getByLabelText(/linkedin/i)
    const whatsapp = screen.getByLabelText(/whatsapp/i)
    const email = screen.getByLabelText(/e-mail|email/i)

    expect(linkedin).toHaveAttribute('href')
    expect(whatsapp).toHaveAttribute('href')
    expect(email).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
  })
})
