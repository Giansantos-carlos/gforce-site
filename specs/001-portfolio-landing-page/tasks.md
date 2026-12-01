# Tasks: Portfolio Landing Page

**Input**: Design documents from `specs/001-portfolio-landing-page/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: incluídos — a constitution exige esteira de CI com testes antes de
mergear qualquer PR, e o plan.md define Vitest + React Testing Library.

**Organization**: tarefas agrupadas por user story (spec.md), na ordem de
prioridade P1 → P4.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência)
- **[Story]**: a qual user story a tarefa pertence (US1-US4)
- Caminhos de arquivo exatos em cada descrição

## Path Conventions

Single project (conforme plan.md): `src/`, `tests/` na raiz do repositório.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: inicialização do projeto React + TypeScript + Vite

- [x] T001 Rodar `npm create vite@latest . -- --template react-ts` na raiz do repositório
- [x] T002 Instalar dependências de teste: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` (per research.md D5)
- [x] T003 [P] Configurar lint (`oxlint`, já incluso no scaffold do Vite — dispensa ESLint/Prettier extra, per Princípio I)
- [x] T004 [P] Criar pipeline de CI em `.github/workflows/ci.yml` rodando lint + build + test em todo PR (per research.md D5, Constitution Fluxo de Trabalho)
- [x] T005 [P] Criar `src/styles/theme.css` com variáveis de cor da marca (`--bg: #050505`, `--green: #39FF14`, `--red: #8B0000`, `--text: #FFFFFF`) a partir de `brand/palette.md`

**Checkpoint**: projeto roda com `npm run dev` e `npm run test` (mesmo sem telas ainda)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: estrutura que todas as user stories vão usar

**⚠️ CRITICAL**: nenhuma user story começa antes desta fase estar completa

- [x] T006 Definir tipos de conteúdo `Project`, `SkillItem`, `ContactChannel` em `src/content/types.ts` (per data-model.md)
- [x] T007 [P] Criar `src/App.tsx` e `src/main.tsx` (shell da SPA, importa `theme.css`)
- [x] T008 [P] Criar `src/components/Navbar.tsx` com links âncora para as 4 seções
- [x] T009 [P] Criar `src/components/Footer.tsx` (rodapé simples com a logo `brand/logo.svg`)

**Checkpoint**: shell da página renderiza com Navbar + Footer, sem conteúdo das seções ainda — pronto para as user stories em paralelo

---

## Phase 3: User Story 1 - Conhecer o profissional e entrar em contato (Priority: P1) 🎯 MVP

**Goal**: visitante lê a bio (10+ anos em dev/arquitetura) e consegue contatar via LinkedIn, WhatsApp ou Email

**Independent Test**: carregar a página e verificar que a bio menciona "10+ anos" e que os 3 ícones de contato estão visíveis e clicáveis

### Tests for User Story 1 ⚠️

> Escrever estes testes primeiro; eles devem falhar antes da implementação

- [x] T010 [P] [US1] Teste de smoke: bio menciona "10+ anos" em `tests/components/Hero.test.tsx`
- [x] T011 [P] [US1] Teste de smoke: 3 links de contato renderizam com `aria-label` em `tests/components/Contact.test.tsx`

### Implementation for User Story 1

- [x] T012 [US1] Criar `src/content/contact.ts` com 3 `ContactChannel` (linkedin/whatsapp/email, `href` placeholder — per data-model.md ContactChannel.type, ContactChannel.label, ContactChannel.href)
- [x] T013 [P] [US1] Criar `src/components/icons/LinkedinIcon.tsx` (SVG inline, per research.md D2)
- [x] T014 [P] [US1] Criar `src/components/icons/WhatsappIcon.tsx` (SVG inline, per research.md D2)
- [x] T015 [P] [US1] Criar `src/components/icons/MailIcon.tsx` (SVG inline, per research.md D2)
- [x] T016 [US1] Criar `src/components/Hero.tsx` com bio mencionando 10+ anos em desenvolvimento e arquitetura (FR-001)
- [x] T017 [US1] Criar `src/components/Contact.tsx` renderizando os 3 `ContactChannel` de `contact.ts` com os ícones (depende de T012-T015) (FR-004, FR-005)
- [x] T018 [US1] Integrar `Hero` e `Contact` em `src/App.tsx`

**Checkpoint**: US1 funcional e testável isoladamente — MVP pronto para deploy

---

## Phase 4: User Story 2 - Avaliar os projetos (Priority: P2)

**Goal**: visitante vê os projetos de Gian com nome, descrição e tecnologias

**Independent Test**: rolar até "Projetos" e verificar que cada item tem nome, descrição e tags

### Tests for User Story 2 ⚠️

- [x] T019 [P] [US2] Teste de smoke: lista de projetos renderiza ao menos 1 item em `tests/components/Projects.test.tsx`

### Implementation for User Story 2

- [x] T020 [US2] Criar `src/content/projects.ts` com `Project[]` (per data-model.md Project.name, Project.description, Project.tags, Project.link)
- [x] T021 [US2] Criar `src/components/Projects.tsx` renderizando cards de projeto (nome, descrição, tags) (FR-002)
- [x] T022 [US2] Integrar `Projects` em `src/App.tsx`

**Checkpoint**: US1 + US2 funcionam de forma independente

---

## Phase 5: User Story 3 - Ver competências técnicas (Priority: P3)

**Goal**: visitante vê a lista de skills de Gian

**Independent Test**: seção "Skills" renderiza a lista (mesmo vazia/placeholder) sem quebrar layout

### Tests for User Story 3 ⚠️

- [x] T023 [P] [US3] Teste de smoke: seção Skills renderiza sem erro com lista vazia e com itens em `tests/components/Skills.test.tsx`

### Implementation for User Story 3

- [x] T024 [US3] Criar `src/content/skills.ts` com `SkillItem[]` vazio/placeholder (per data-model.md SkillItem.name — lista completa pendente do usuário)
- [x] T025 [US3] Criar `src/components/Skills.tsx` renderizando chips de skill, com estado neutro se a lista estiver vazia (FR-003, Edge Case de lista vazia)
- [x] T026 [US3] Integrar `Skills` em `src/App.tsx`

**Checkpoint**: US1 + US2 + US3 funcionam de forma independente

---

## Phase 6: User Story 4 - Conhecer o lado pessoal (jogador de xadrez) (Priority: P4)

**Goal**: visitante descobre que Gian joga xadrez, com um tabuleiro estilizado na paleta da marca

**Independent Test**: verificar que o tabuleiro 8x8 renderiza nas cores da marca, próximo ao texto sobre o hobby

### Tests for User Story 4 ⚠️

- [x] T027 [P] [US4] Teste de smoke: `ChessAccent` renderiza 64 casas em `tests/components/ChessAccent.test.tsx`

### Implementation for User Story 4

- [x] T028 [US4] Criar `src/components/ChessAccent.tsx`: grid 8x8 via `Array.from({length: 64})`, cor alternada por `(linha + coluna) % 2` (per research.md D3)
- [x] T029 [P] [US4] Criar `src/components/ChessAccent.css`: casas em `#050505`/verde escuro, borda externa `#39FF14`
- [x] T030 [US4] Adicionar menção "jogador de xadrez" + `<ChessAccent />` dentro de `src/components/Hero.tsx` (FR-006)

**Checkpoint**: todas as 4 user stories funcionam de forma independente

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: validação final e preparação para deploy

- [x] T031 [P] Checar contraste de cores manualmente no navegador (per research.md D4, Constitution Princípio IV)
- [x] T032 Rodar validação completa de `specs/001-portfolio-landing-page/quickstart.md` (dev, test, build, preview)
- [x] T033 [P] Atualizar `README.md` marcando "Implement" como concluído
- [x] T034 Conectar o repositório a um projeto Vercel, output `dist/` (Constitution Princípio V, Restrições Técnicas) — no ar em https://gforce-five.vercel.app/

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Fase 1)**: sem dependências — pode começar imediatamente
- **Foundational (Fase 2)**: depende da Fase 1 — bloqueia todas as user stories
- **User Stories (Fase 3-6)**: todas dependem da Fase 2; podem rodar em paralelo entre si ou em ordem P1→P2→P3→P4
- **Polish (Fase 7)**: depende de todas as user stories desejadas estarem completas

### User Story Dependencies

- **US1 (P1)**: sem dependência de outra story — é o MVP
- **US2 (P2)**: sem dependência de US1, mas normalmente vem depois por prioridade
- **US3 (P3)**: sem dependência de US1/US2
- **US4 (P4)**: integra visualmente dentro do `Hero.tsx` de US1 (T030), mas o componente `ChessAccent` em si (T027-T029) é independente

### Parallel Opportunities

- T003, T004, T005 (Setup) em paralelo
- T007, T008, T009 (Foundational) em paralelo
- Testes de cada story ([P] marcados) em paralelo entre si
- T013, T014, T015 (os 3 ícones) em paralelo
- Depois da Fase 2, US1/US2/US3/US4 podem ser implementadas em paralelo se houver mais de uma pessoa trabalhando

---

## Parallel Example: User Story 1

```bash
# Testes de US1 em paralelo:
Task: "Teste de smoke bio em tests/components/Hero.test.tsx"
Task: "Teste de smoke contato em tests/components/Contact.test.tsx"

# Ícones de US1 em paralelo:
Task: "Criar LinkedinIcon.tsx em src/components/icons/"
Task: "Criar WhatsappIcon.tsx em src/components/icons/"
Task: "Criar MailIcon.tsx em src/components/icons/"
```

---

## Implementation Strategy

### MVP First (User Story 1 apenas)

1. Fase 1: Setup
2. Fase 2: Foundational (bloqueia tudo)
3. Fase 3: US1 (bio + contato)
4. **Parar e validar**: testar US1 isoladamente, já dá pra fazer deploy nesse ponto

### Entrega Incremental

1. Setup + Foundational → base pronta
2. US1 → testar → deploy (MVP!)
3. US2 (Projetos) → testar → deploy
4. US3 (Skills) → testar → deploy
5. US4 (Xadrez) → testar → deploy
6. Polish → validação final com quickstart.md

---

## Notes

- Lista de skills (T024), número de WhatsApp e URL do LinkedIn (T012) seguem
  como placeholders até o usuário fornecer os valores reais (ver spec.md,
  Assumptions) — trocar o conteúdo não exige mudar nenhum componente.
- Commitar após cada tarefa ou grupo lógico de tarefas, sempre via PR (Constitution, Fluxo de Trabalho).
