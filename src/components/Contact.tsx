import { track } from '@vercel/analytics'
import { contactChannels } from '../content/contact'
import LinkedinIcon from './icons/LinkedinIcon'
import MailIcon from './icons/MailIcon'
import WhatsappIcon from './icons/WhatsappIcon'
import type { ContactType } from '../content/types'

const iconByType: Record<ContactType, React.ComponentType> = {
  linkedin: LinkedinIcon,
  whatsapp: WhatsappIcon,
  email: MailIcon,
}

function Contact() {
  return (
    <section id="contato" className="section">
      <h2 className="section-title">Fale Comigo</h2>
      <div className="contact-links">
        {contactChannels.map((channel) => {
          const Icon = iconByType[channel.type]
          return (
            <a
              key={channel.type}
              href={channel.href}
              aria-label={channel.label}
              target={channel.type === 'email' ? undefined : '_blank'}
              rel={channel.type === 'email' ? undefined : 'noreferrer'}
              className="contact-icon"
              onClick={() => track('contact_click', { channel: channel.type })}
            >
              <Icon />
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default Contact
