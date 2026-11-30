# Implementation Plan: Portfolio Landing Page

**Branch**: `001-portfolio-landing-page` | **Date**: 2026-11-29 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-portfolio-landing-page/spec.md`

## Summary

Landing page única (sem rotas) com 4 seções priorizadas: Sobre/Contato (P1),
Projetos (P2), Skills (P3) e destaque de xadrez (P4). Abordagem técnica: SPA
estática em React + TypeScript, sem backend, buildada para deploy na Vercel.
Marca (logo + paleta) já definida em `brand/`.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18

**Primary Dependencies**: React, React DOM, `@vercel/analytics` (observabilidade,
ver Research D7). Nenhuma lib de UI, ícones ou xadrez — ícones de contato e
tabuleiro de xadrez são implementados como SVG/CSS próprios (ver Research,
decisões D2 e D3).

**Storage**: N/A (site estático, sem persistência; conteúdo vive em arquivos
TS/constantes no próprio código)

**Testing**: Vitest + React Testing Library (testes de componente/smoke por
seção)

**Target Platform**: Navegadores desktop modernos (Chrome, Firefox, Edge,
Safari) — sem suporte mobile nesta fase (Constitution, Princípio II)

**Project Type**: Web — single-page application estática (frontend only)

**Performance Goals**: Primeira renderização visível em até 2s em conexão
banda larga padrão (Constitution, Princípio III)

**Constraints**: Build final MUST ser estático (HTML/CSS/JS), sem servidor
de aplicação em produção (Constitution, Restrições Técnicas); nenhum segredo
no código-fonte (Constitution, Princípio V)

**Scale/Scope**: 1 página, 4 seções, escopo de um portfólio pessoal (baixo
tráfego esperado)

## Constitution Check

*GATE: Deve passar antes da Fase 0 e ser reavaliado após a Fase 1.*

| Princípio/Regra | Como o plano atende |
|---|---|
| I. Simplicidade (YAGNI) | Zero dependências além de React/React DOM; ícones e tabuleiro são SVG/CSS próprios em vez de bibliotecas |
| II. Desktop-First | Nenhum breakpoint/teste mobile planejado |
| III. Performance | Build estático via Vite (code-splitting e minificação prontos de fábrica); sem imagens pesadas (logo é SVG) |
| IV. Acessibilidade Básica | Ícones com `aria-label`, contraste verificado contra fundo `#050505` (ver research.md D4) |
| V. Nenhum Dado Sensível no Código | Nenhuma credencial necessária — site 100% estático; variáveis de ambiente não se aplicam a este escopo |
| Restrições Técnicas (estático, React) | Vite + React + TS, build de saída estática, deploy Vercel |
| Fluxo de Trabalho (PR-only, lint/build, CI) | Pipeline de CI definida em research.md D5; todo trabalho segue via PR como nos passos anteriores |

Nenhuma violação identificada — **Complexity Tracking não se aplica**.

## Project Structure

### Documentation (this feature)

```text
specs/001-portfolio-landing-page/
├── spec.md               # Especificação funcional (feito)
├── plan.md               # Este arquivo
├── research.md           # Decisões técnicas (Fase 0)
├── data-model.md          # Modelo de conteúdo (Fase 1)
├── quickstart.md          # Como rodar/testar localmente (Fase 1)
└── checklists/
    └── requirements.md    # Checklist de qualidade da spec (feito)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx              # inclui bio + destaque "10+ anos"
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Contact.tsx           # LinkedIn, WhatsApp, Email
│   ├── ChessAccent.tsx       # tabuleiro decorativo (grid CSS puro)
│   ├── icons/                # SVGs inline: LinkedinIcon, WhatsappIcon, MailIcon
│   └── Footer.tsx
├── content/
│   ├── projects.ts           # lista de projetos (nome, descrição, tags)
│   ├── skills.ts             # lista de skills (populada depois)
│   └── contact.ts            # links/placeholders (LinkedIn, WhatsApp, Email)
├── styles/
│   └── theme.css             # variáveis de cor (brand/palette.md)
├── App.tsx
└── main.tsx

public/
└── (assets estáticos, se houver)

tests/
└── components/
    └── *.test.tsx            # um smoke test por seção

brand/
├── logo.svg                  # já existe
└── palette.md                 # já existe
```

**Structure Decision**: projeto de página única (sem rotas/páginas múltiplas).
Cada seção do spec vira um componente em `src/components/`; conteúdo
(projetos, skills, contatos) fica separado em `src/content/` como dados
tipados, para que popular a lista de skills depois (pendência conhecida) seja
só editar um arquivo, sem tocar em componentes.

## Complexity Tracking

*Não aplicável — nenhuma violação da Constitution.*
