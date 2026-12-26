import Reveal from './Reveal'
import { IconServer, IconCpu, IconSitemap, IconUsers } from './icons/Icons'

const services = [
  {
    icon: IconServer,
    title: 'Backend Engineering',
    description:
      'APIs e serviços de alta escala em Java, Rust e Python, prontos para processar milhões de eventos por dia.',
  },
  {
    icon: IconCpu,
    title: 'Engenharia de IA',
    description:
      'Agentes e automações de IA aplicados a problemas reais de backend, do protótipo à produção.',
  },
  {
    icon: IconSitemap,
    title: 'Arquitetura de Sistemas',
    description:
      'Desenho de sistemas distribuídos orientados a eventos, com foco em resiliência e observabilidade.',
  },
  {
    icon: IconUsers,
    title: 'Gestão de Times',
    description:
      'Liderança técnica e de pessoas, construindo squads de engenharia saudáveis e produtivos.',
  },
]

function Services() {
  return (
    <section id="servicos" className="section">
      <Reveal as="h2" className="section-title">
        O Que Eu Faço
      </Reveal>
      <Reveal className="services-grid reveal-group">
        {services.map(({ icon: Icon, title, description }) => (
          <article className="service-card" key={title}>
            <div className="service-icon">
              <Icon />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </Reveal>
    </section>
  )
}

export default Services
