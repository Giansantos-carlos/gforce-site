import Reveal from './Reveal'

const steps = [
  {
    number: '01',
    title: 'Descoberta',
    description: 'Entender o domínio, as restrições e os objetivos reais do sistema.',
  },
  {
    number: '02',
    title: 'Arquitetura',
    description: 'Desenhar a solução: dados, eventos, contratos e pontos de escala.',
  },
  {
    number: '03',
    title: 'Implementação',
    description: 'Construir em iterações curtas, com código testável desde o início.',
  },
  {
    number: '04',
    title: 'Observabilidade',
    description: 'Instrumentar métricas, logs e traces antes de ir para produção.',
  },
  {
    number: '05',
    title: 'Evolução',
    description: 'Medir, aprender com produção e iterar a arquitetura com segurança.',
  },
]

function Process() {
  return (
    <section id="processo" className="section">
      <Reveal as="h2" className="section-title">
        Como Eu Trabalho
      </Reveal>
      <Reveal className="process-grid reveal-group">
        {steps.map((step) => (
          <div className="process-step" key={step.number}>
            <span className="process-step-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}

export default Process
