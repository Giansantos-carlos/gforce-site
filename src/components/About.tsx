import Reveal from './Reveal'
import { IconCompass } from './icons/Icons'

function About() {
  return (
    <section className="section">
      <div className="about-grid">
        <Reveal>
          <p className="eyebrow">Sobre Mim</p>
          <h2 className="about-heading">
            Transformo ideias em <span className="text-gradient">sistemas reais.</span>
          </h2>
          <div className="about-copy">
            <p>
              Sou o Gian, Senior Backend &amp; AI Engineer e Arquiteto de Sistemas sob a
              marca <strong>GForce System</strong>. Nos últimos 10+ anos venho liderando a
              construção de plataformas de pagamentos e pedidos que processam mais de 100
              milhões de transações por mês, sempre equilibrando performance, observabilidade
              e manutenibilidade.
            </p>
            <p>
              Além de arquitetar sistemas, atuo como People Manager — gosto de formar times
              técnicos fortes tanto quanto de desenhar a arquitetura em si.
            </p>
          </div>
          <a className="about-link" href="#roadmap">
            Ver minha trilha de estudos <span aria-hidden="true">→</span>
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="about-card">
            <p className="about-card-quote">
              "Fora do código, sou jogador de xadrez — gosto de pensar alguns movimentos à
              frente, no tabuleiro e em arquitetura de sistemas."
            </p>
            <div className="about-card-signature">
              <span className="about-card-signature-icon">
                <IconCompass />
              </span>
              <div>
                <strong>Gian Santos</strong>
                <span>GForce System</span>
              </div>
            </div>
            <a
              className="about-link"
              href="https://chess-web-beryl.vercel.app/"
              target="_blank"
              rel="noreferrer"
              style={{ marginTop: 16 }}
            >
              Vamos jogar xadrez ♟ <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
