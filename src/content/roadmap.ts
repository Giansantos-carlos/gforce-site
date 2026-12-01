import type { RoadmapCategory } from './types'

export const roadmapCategories: RoadmapCategory[] = [
  {
    title: 'Java',
    status: 'Especialista',
    items: [
      {
        title: 'Virtual Threads',
        description:
          'Introduzidas no Java 21 (Project Loom), permitem milhares de threads concorrentes sem o custo de threads de SO, simplificando código bloqueante em alta escala.',
        tags: ['Java 21', 'Project Loom', 'Concorrência'],
        resources: [
          { title: 'Oracle Docs — Virtual Threads', url: 'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html' },
        ],
      },
      {
        title: 'Spring Boot 3',
        description:
          'Framework padrão de mercado para APIs Java: injeção de dependência, auto-configuração, e integração nativa com observabilidade (Micrometer) e segurança.',
        tags: ['Spring', 'Dependency Injection'],
        resources: [{ title: 'Spring Boot — Documentação', url: 'https://spring.io/projects/spring-boot' }],
      },
      {
        title: 'JVM & Garbage Collection',
        description:
          'Entender heap, GC generacional e tuning (G1, ZGC) é essencial pra diagnosticar latência e uso de memória em sistemas de alto volume.',
        tags: ['Performance', 'GC Tuning'],
        resources: [{ title: 'Oracle Docs — GC Tuning', url: 'https://docs.oracle.com/en/java/javase/21/gctuning/' }],
      },
      {
        title: 'Testcontainers',
        description:
          'Sobe dependências reais (Postgres, Kafka) em containers Docker durante os testes, eliminando mocks frágeis em testes de integração.',
        tags: ['Testes de Integração', 'Docker'],
        resources: [{ title: 'Testcontainers', url: 'https://testcontainers.com/' }],
      },
    ],
  },
  {
    title: 'Rust',
    status: 'Especialista',
    items: [
      {
        title: 'Ownership & Borrowing',
        description:
          'O modelo de posse do Rust garante segurança de memória sem garbage collector, verificado em tempo de compilação pelo borrow checker.',
        tags: ['Memory Safety', 'Lifetimes'],
        resources: [
          { title: 'The Rust Book — Ownership', url: 'https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html' },
        ],
      },
      {
        title: 'Tokio',
        description:
          'Runtime assíncrono padrão do ecossistema Rust: executa tarefas concorrentes via async/await sobre um scheduler multi-thread eficiente.',
        tags: ['Async/Await', 'Runtime'],
        resources: [{ title: 'Tokio — Documentação', url: 'https://tokio.rs/' }],
      },
      {
        title: 'Axum',
        description:
          'Framework web construído sobre Tokio e Tower, usado pra construir APIs REST performáticas com extractors tipados.',
        tags: ['Web Framework', 'REST'],
        resources: [{ title: 'docs.rs — axum', url: 'https://docs.rs/axum/' }],
      },
      {
        title: 'Traits & Generics',
        description:
          'Permitem polimorfismo e abstrações de custo zero — o compilador monomorfiza o código genérico, sem overhead em runtime.',
        tags: ['Polimorfismo', 'Zero-cost Abstractions'],
        resources: [{ title: 'The Rust Book — Generics', url: 'https://doc.rust-lang.org/book/ch10-00-generics.html' }],
      },
    ],
  },
  {
    title: 'Python',
    status: 'Especialista',
    items: [
      {
        title: 'AsyncIO',
        description:
          'Event loop nativo do Python pra I/O concorrente sem threads — base de frameworks assíncronos modernos como FastAPI.',
        tags: ['Concorrência', 'Event Loop'],
        resources: [{ title: 'Python Docs — asyncio', url: 'https://docs.python.org/3/library/asyncio.html' }],
      },
      {
        title: 'FastAPI',
        description:
          'Framework web assíncrono com validação automática via Pydantic e geração de documentação OpenAPI nativa — muito usado em serviços de IA.',
        tags: ['Web Framework', 'Pydantic'],
        resources: [{ title: 'FastAPI — Documentação', url: 'https://fastapi.tiangolo.com/' }],
      },
      {
        title: 'Type Hints & mypy',
        description:
          'Tipagem estática opcional que aumenta a confiabilidade de bases de código Python grandes, verificada por ferramentas como mypy.',
        tags: ['Tipagem Estática', 'Qualidade'],
        resources: [{ title: 'Python Docs — typing', url: 'https://docs.python.org/3/library/typing.html' }],
      },
      {
        title: 'NumPy & Pandas',
        description:
          'Base do ecossistema de dados em Python: arrays vetorizados de alta performance e manipulação tabular, usados em pipelines de IA/dados.',
        tags: ['Dados', 'Performance'],
        resources: [{ title: 'NumPy — Documentação', url: 'https://numpy.org/doc/' }],
      },
    ],
  },
  {
    title: 'IA aplicada a Backend',
    status: 'Aprofundando',
    items: [
      {
        title: 'RAG (Retrieval-Augmented Generation)',
        description:
          'Combina busca vetorial com LLMs: recupera documentos relevantes e injeta no prompt, reduzindo alucinação e permitindo respostas com dados próprios.',
        tags: ['Embeddings', 'Vector DB'],
        resources: [{ title: 'Anthropic — Documentação', url: 'https://docs.anthropic.com/' }],
      },
      {
        title: 'Agentes de IA',
        description:
          'Sistemas que usam um LLM pra decidir e executar ações (tool use) em loop, orquestrando chamadas a APIs e outras ferramentas externas.',
        tags: ['Tool Use', 'Orquestração'],
        resources: [{ title: 'Anthropic — Documentação', url: 'https://docs.anthropic.com/' }],
      },
      {
        title: 'MCP (Model Context Protocol)',
        description:
          'Protocolo aberto que padroniza como LLMs se conectam a ferramentas e fontes de dados externas, desacoplando agente de integração.',
        tags: ['Integração', 'Tools'],
        resources: [{ title: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/' }],
      },
      {
        title: 'LangChain',
        description:
          'Framework de orquestração pra aplicações com LLM: encadeia prompts, ferramentas e fontes de recuperação em pipelines reutilizáveis.',
        tags: ['Orquestração', 'RAG'],
        resources: [{ title: 'LangChain — Documentação', url: 'https://python.langchain.com/' }],
      },
    ],
  },
  {
    title: 'Observabilidade e Monitoramento',
    status: 'Aprofundando',
    items: [
      {
        title: 'OpenTelemetry',
        description:
          'Padrão aberto e vendor-neutral pra instrumentação de métricas, traces e logs — evita lock-in com uma ferramenta de observabilidade específica.',
        tags: ['Tracing', 'Métricas'],
        resources: [{ title: 'OpenTelemetry — Documentação', url: 'https://opentelemetry.io/docs/' }],
      },
      {
        title: 'Prometheus & Grafana',
        description:
          'Dupla padrão de mercado: Prometheus coleta e armazena métricas em séries temporais, Grafana constrói dashboards e alertas sobre elas.',
        tags: ['Métricas', 'Dashboards'],
        resources: [
          { title: 'Prometheus — Documentação', url: 'https://prometheus.io/docs/' },
          { title: 'Grafana — Documentação', url: 'https://grafana.com/docs/' },
        ],
      },
      {
        title: 'Distributed Tracing',
        description:
          'Rastreia uma requisição através de múltiplos serviços via spans correlacionados, essencial pra depurar latência em sistemas distribuídos.',
        tags: ['Spans', 'Correlação'],
        resources: [{ title: 'OpenTelemetry — Traces', url: 'https://opentelemetry.io/docs/concepts/signals/traces/' }],
      },
      {
        title: 'New Relic',
        description:
          'Plataforma de APM usada pra monitorar performance de aplicações em produção, com alertas configuráveis sobre métricas e erros.',
        tags: ['APM', 'Alertas'],
        resources: [{ title: 'New Relic — Documentação', url: 'https://docs.newrelic.com/' }],
      },
    ],
  },
]
