import { track } from '@vercel/analytics'
import KnightTour from './KnightTour'
import { projects } from '../content/projects'
import { roadmapCategories } from '../content/roadmap'
import { IconClock, IconFolder, IconChart, IconLayers } from './icons/Icons'

const stats = [
  { icon: IconClock, value: '10+', label: 'Anos de experiência' },
  { icon: IconFolder, value: `${projects.length}`, label: 'Projetos no portfólio' },
  { icon: IconChart, value: '100M+', label: 'Pedidos/mês processados' },
  { icon: IconLayers, value: `${roadmapCategories.length}`, label: 'Áreas de especialização' },
]

function Hero() {
  return (
    <section id="sobre" className="section hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ animationDelay: '0ms' }}>
            Arquiteto de Sistemas &amp; Engenharia de IA
          </p>
          <h1 className="hero-heading hero-in" style={{ animationDelay: '90ms' }}>
            <span>Gian</span>
            <span className="text-gradient">Santos</span>
          </h1>
          <p className="hero-bio hero-in" style={{ animationDelay: '180ms' }}>
            Desenvolvedor de software com <strong>10+ anos</strong> de experiência em
            arquitetura de sistemas, atuando sob a marca <strong>GForce System</strong>.{' '}
            <strong>Senior Backend Engineer</strong>, <strong>Senior AI Engineer</strong> e{' '}
            <strong>People Manager</strong> — já construí sistemas de pagamentos e pedidos
            que processam mais de <strong>100 milhões de pedidos/mês</strong>. Fora do
            código, sou jogador de xadrez.
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: '270ms' }}>
            <a
              href="#projetos"
              className="btn btn-primary"
              onClick={() => track('cta_click', { location: 'hero_projects' })}
            >
              Ver Projetos
            </a>
            <a
              href="#contato"
              className="btn btn-outline"
              onClick={() => track('cta_click', { location: 'hero_contact' })}
            >
              Fale Comigo
            </a>
          </div>
        </div>
        <div className="hero-visual hero-in" style={{ animationDelay: '150ms' }}>
          <KnightTour />
          <a
            href="https://chess-web-beryl.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="hero-visual-link"
            onClick={() => track('play_chess_click', { location: 'hero' })}
          >
            Vamos jogar uma partida <span aria-hidden="true">♟</span>
          </a>
        </div>
      </div>
      <div className="hero-stats hero-in" style={{ animationDelay: '360ms' }}>
        {stats.map(({ icon: Icon, value, label }) => (
          <div className="hero-stat" key={label}>
            <Icon className="hero-stat-icon" />
            <span className="hero-stat-value">{value}</span>
            <span className="hero-stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
