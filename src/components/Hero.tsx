import { track } from '@vercel/analytics'
import ChessAccent from './ChessAccent'

function Hero() {
  return (
    <section id="sobre" className="section hero">
      <h1>
        Olá, eu sou <span className="accent">Gian</span>
      </h1>
      <p className="hero-bio">
        Desenvolvedor de software com <strong>10+ anos</strong> de experiência
        em desenvolvimento e arquitetura de sistemas, atuando sob a marca{' '}
        <strong>GForce System</strong>. <strong>Senior Backend Engineer</strong>,{' '}
        <strong>Senior AI Engineer</strong>, Arquiteto de Sistemas e{' '}
        <strong>People Manager</strong> — já construí sistemas de pagamentos e
        pedidos que processam mais de <strong>100 milhões de pedidos/mês</strong>.
        Fora do código, sou jogador de xadrez.
      </p>
      <div className="hero-actions">
        <a
          href="#contato"
          className="btn btn-primary"
          onClick={() => track('cta_click', { location: 'hero' })}
        >
          Fale Comigo
        </a>
        <a
          href="https://chess-web-beryl.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
          onClick={() => track('play_chess_click', { location: 'hero' })}
        >
          Vamos Jogar ♟
        </a>
      </div>
      <ChessAccent />
    </section>
  )
}

export default Hero
