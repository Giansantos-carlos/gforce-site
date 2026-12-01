const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#skills', label: 'Skills' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#contato', label: 'Fale Comigo' },
]

function Navbar() {
  return (
    <header className="navbar">
      <a href="#top" className="navbar-brand">
        <img src="/favicon.svg" alt="GForce System" width={32} height={32} />
        <span>
          <strong>GForce</strong> System
        </span>
      </a>
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
