import { useState } from 'react'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#skills', label: 'Skills' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#conteudos', label: 'Conteúdos' },
  { href: '#contato', label: 'Fale Comigo' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <a href="#top" className="navbar-brand">
        <img src="/favicon.svg" alt="GForce System" width={32} height={32} />
        <span>
          <strong>GForce</strong> System
        </span>
      </a>
      <div className="navbar-links">
        <nav data-open={open}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="availability-badge">
          <span className="availability-dot" aria-hidden="true" />
          <span className="availability-label">Disponível</span>
        </span>
        <button
          type="button"
          className="navbar-toggle"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
