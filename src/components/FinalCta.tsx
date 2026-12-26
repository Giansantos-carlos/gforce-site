import { track } from '@vercel/analytics'
import Reveal from './Reveal'

function FinalCta() {
  return (
    <Reveal as="section" className="cta-band">
      <h2 className="cta-heading">
        Vamos construir algo <span className="text-gradient">extraordinário.</span>
      </h2>
      <a
        href="#contato"
        className="btn btn-primary"
        onClick={() => track('cta_click', { location: 'final_cta' })}
      >
        Iniciar uma Conversa
      </a>
    </Reveal>
  )
}

export default FinalCta
