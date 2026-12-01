# GForce System — Site Portfólio

🔗 **Site no ar**: [gforce-five.vercel.app](https://gforce-five.vercel.app/)

Portfólio pessoal de Gian, construído com **Spec-Driven Development (SDD)** usando o [spec-kit](https://github.com/github/spec-kit).

## O que é Spec-Driven Development

Em vez de sair escrevendo código direto, o fluxo trabalha em camadas, cada uma validada antes de avançar para a próxima:

1. **Constitution** — os princípios e regras não-negociáveis do projeto (qualidade, convenções, restrições).
2. **Specify** — o que o produto deve fazer, sob a ótica do usuário. Nenhuma decisão de tecnologia entra aqui.
3. **Clarify** *(opcional)* — perguntas estruturadas para eliminar ambiguidades da spec antes de planejar.
4. **Plan / Architecture** — aqui a stack, o design técnico e a arquitetura do sistema são decididos, traduzindo o "o quê" em "como".
5. **Tasks** — o plano é quebrado em tarefas pequenas e executáveis.
6. **Analyze** *(opcional)* — checagem de consistência entre spec, plano e tarefas.
7. **Implement** — execução das tarefas, gerando o código real.

Cada etapa produz um artefato versionado neste repositório, então a decisão fica registrada e rastreável — nada vive só na cabeça de quem construiu.

## Estrutura do repositório

```
.specify/
  memory/constitution.md     # regras e princípios do projeto
  templates/                 # templates usados por cada skill (spec, plan, tasks, checklist)
  scripts/                   # scripts auxiliares usados pelos skills
.claude/skills/
  speckit-constitution/      # /speckit-constitution
  speckit-specify/           # /speckit-specify
  speckit-plan/              # /speckit-plan
  speckit-tasks/             # /speckit-tasks
  speckit-implement/         # /speckit-implement
  speckit-clarify/           # /speckit-clarify (opcional)
  speckit-analyze/           # /speckit-analyze (opcional)
  speckit-checklist/         # /speckit-checklist (opcional)
specs/
  NNN-feature/                # uma pasta por feature, criada pelo /speckit-specify
    spec.md
    plan.md
    tasks.md
```

## Status

- [x] Constitution
- [x] Specify — [001-portfolio-landing-page](specs/001-portfolio-landing-page/spec.md)
- [x] Plan — [plan.md](specs/001-portfolio-landing-page/plan.md) (React + TypeScript + Vite, deploy Vercel)
- [x] Tasks — [tasks.md](specs/001-portfolio-landing-page/tasks.md) (34 tarefas, 4 user stories)
- [x] Implement — 34/34 tarefas feitas. Deploy ao vivo em [gforce-five.vercel.app](https://gforce-five.vercel.app/)
- [x] Observabilidade — visitas e cliques rastreados via Vercel Web Analytics (habilitar a aba Analytics no dashboard do projeto)

## Rodando localmente

```bash
npm install
npm run dev     # http://localhost:5173
npm run test    # Vitest + React Testing Library
npm run build   # build estático em dist/
```
