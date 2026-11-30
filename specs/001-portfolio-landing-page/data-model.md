# Data Model: Portfolio Landing Page

Site estático sem persistência — "dados" aqui são apenas o formato dos
arquivos de conteúdo em `src/content/`, usados pelos componentes.

## Project (`src/content/projects.ts`)

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `name` | `string` | sim | Nome do projeto |
| `description` | `string` | sim | Descrição curta (1-2 frases) |
| `tags` | `string[]` | sim | Tecnologias/skills usadas no projeto |
| `link` | `string` | não | URL do repositório/demo, se houver |

## SkillItem (`src/content/skills.ts`)

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `name` | `string` | sim | Nome da competência (ex: "React", "Java") |

Lista inicialmente vazia ou com placeholder — a lista completa ainda será
fornecida pelo usuário (ver spec.md, Assumptions). Adicionar itens não deve
exigir mudança de componente, só editar o array.

## ContactChannel (`src/content/contact.ts`)

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `type` | `"linkedin" \| "whatsapp" \| "email"` | sim | Identifica o canal e qual ícone/ação usar |
| `label` | `string` | sim | Texto acessível (`aria-label`) do ícone |
| `href` | `string` | sim | URL de destino (`https://linkedin.com/...`, `https://wa.me/...`, `mailto:...`) — placeholder até os valores reais serem fornecidos |

## ChessAccent (sem entidade de dados)

Puramente visual — grid 8x8 derivado de índice (`row`, `col`), sem conteúdo
externo. Não requer arquivo em `src/content/`.
