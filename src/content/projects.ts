import type { Project } from './types'

// TODO: ajustar/expandir com os projetos reais e links de repositório/demo
export const projects: Project[] = [
  {
    name: 'Multiagent Orchestrator',
    description:
      'Sistema de orquestração de agentes de IA para automação de tarefas complexas.',
    tags: ['Python', 'IA', 'Agentes'],
  },
  {
    name: 'Event Order System',
    description:
      'Sistema de pedidos orientado a eventos, com versões em Java e Rust.',
    tags: ['Java', 'Rust', 'Eventos'],
  },
  {
    name: 'AI Helpdesk',
    description: 'Plataforma de atendimento ao cliente potencializada por IA.',
    tags: ['IA', 'Atendimento'],
  },
  {
    name: 'Dijkstra Visualizer',
    description:
      'Implementação e visualização do algoritmo de caminho mínimo de Dijkstra.',
    tags: ['Algoritmos', 'Java', 'Rust'],
  },
]
