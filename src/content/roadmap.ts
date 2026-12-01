import type { RoadmapTopic } from './types'

export const roadmapTopics: RoadmapTopic[] = [
  {
    title: 'Java',
    status: 'Aprofundando',
    items: ['Java 21 (Virtual Threads)', 'Spring Boot 3', 'Spring Security', 'JUnit 5', 'Testcontainers'],
  },
  {
    title: 'Rust',
    status: 'Estudando agora',
    items: ['Tokio', 'Axum', 'Serde', 'SQLx', 'WASM'],
  },
  {
    title: 'IA aplicada a Backend',
    status: 'Estudando agora',
    items: ['LLM APIs', 'RAG', 'Vector Databases', 'LangChain', 'Agentes de IA', 'MCP'],
  },
  {
    title: 'Observabilidade e Monitoramento',
    status: 'Aprofundando',
    items: ['New Relic', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Distributed Tracing', 'SLOs & SLIs'],
  },
]
