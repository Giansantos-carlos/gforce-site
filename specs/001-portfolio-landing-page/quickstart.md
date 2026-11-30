# Quickstart: Portfolio Landing Page

## Pré-requisitos

- Node.js 18+
- npm

## Setup inicial (feito uma vez, na fase de implementação)

```bash
npm create vite@latest . -- --template react-ts
npm install
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

## Rodar em desenvolvimento

```bash
npm run dev
```

Abre em `http://localhost:5173` (ou próxima porta livre).

## Rodar os testes

```bash
npm run test
```

Critério de sucesso: todos os testes de smoke por seção (Hero, Projects,
Skills, Contact, ChessAccent) passam.

## Build de produção (estático)

```bash
npm run build
```

Critério de sucesso: gera `dist/` com HTML/CSS/JS estáticos, sem erros de
tipo (`tsc`) nem de build.

## Deploy

Build de `dist/` apontado como diretório de saída em um projeto Vercel
conectado a este repositório. Nenhuma variável de ambiente é necessária nesta
fase (site 100% estático, sem segredos).

## Validação end-to-end manual

1. `npm run build && npm run preview`
2. Abrir a página e conferir, na ordem do spec:
   - Seção Sobre: menciona "10+ anos" em desenvolvimento e arquitetura
   - Seção Projetos: ao menos 1 projeto com nome, descrição e tags
   - Seção Skills: lista renderiza (mesmo vazia/placeholder)
   - Seção Fale Comigo: 3 ícones (LinkedIn, WhatsApp, Email) clicáveis
   - Destaque de xadrez: tabuleiro visível nas cores da paleta
