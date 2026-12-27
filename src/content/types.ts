export interface Project {
  name: string
  description: string
  tags: string[]
  link?: string
}

export interface SkillItem {
  name: string
}

export type ContactType = 'linkedin' | 'whatsapp' | 'email' | 'youtube'

export interface ContactChannel {
  type: ContactType
  label: string
  href: string
}

export interface RoadmapResource {
  title: string
  url: string
}

export interface RoadmapItem {
  title: string
  description: string
  tags: string[]
  resources: RoadmapResource[]
}

export interface RoadmapCategory {
  title: string
  status: string
  items: RoadmapItem[]
}

export interface VideoItem {
  title: string
  description: string
  youtubeId: string
}
