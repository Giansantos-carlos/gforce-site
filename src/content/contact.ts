import type { ContactChannel } from './types'

// TODO: substituir pelos valores reais quando Gian fornecer
// (ver spec.md, Assumptions: número de WhatsApp e URL do LinkedIn pendentes)
export const contactChannels: ContactChannel[] = [
  {
    type: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/PENDENTE',
  },
  {
    type: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/PENDENTE',
  },
  {
    type: 'email',
    label: 'E-mail',
    href: 'mailto:giansantos.carlos@gmail.com',
  },
]
