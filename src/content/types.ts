export interface Project {
  name: string
  description: string
  tags: string[]
  link?: string
}

export interface SkillItem {
  name: string
}

export type ContactType = 'linkedin' | 'whatsapp' | 'email'

export interface ContactChannel {
  type: ContactType
  label: string
  href: string
}

export interface RoadmapTopic {
  title: string
  status: string
  items: string[]
}
