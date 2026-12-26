import type { ElementType, ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps {
  as?: ElementType
  className?: string
  children: ReactNode
  delay?: number
  id?: string
}

function Reveal({ as: Tag = 'div', className, children, delay = 0, id }: RevealProps) {
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <Tag
      id={id}
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className ?? ''}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export default Reveal
