const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <img src="/favicon.svg" alt="GForce System" width={28} height={28} />
      <p>&copy; {currentYear} GForce System. Todos os direitos reservados.</p>
    </footer>
  )
}

export default Footer
