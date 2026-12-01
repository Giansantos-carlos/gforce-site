# Feature Specification: Portfolio Landing Page

**Feature Branch**: `001-portfolio-landing-page`

**Created**: 2026-11-29

**Status**: Draft

**Input**: User description: "Seções = projetos, skills, fale comigo (linkedin, whatsapp, email, com ícones dessas redes). Quero colocar que sou jogador de xadrez, com um tabuleiro na cor da paleta que vou passar, e uma logo que vou passar. Descrever minhas experiências: mais de 10 anos em desenvolvimento e arquitetura. Lista de skills vem depois."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Conhecer o profissional e entrar em contato (Priority: P1)

Um visitante chega à página, entende rapidamente quem é Gian — incluindo que tem
mais de 10 anos de experiência em desenvolvimento de software e arquitetura — e
encontra um caminho claro para falar com ele (LinkedIn, WhatsApp ou e-mail).

**Why this priority**: É o objetivo central de um portfólio: gerar contato. Sem
isso, nenhuma outra seção entrega valor por si só.

**Independent Test**: Pode ser testado isoladamente carregando a página e
verificando que a bio com "10+ anos" aparece e que os três canais de contato
(com ícones reconhecíveis) estão visíveis e clicáveis.

**Acceptance Scenarios**:

1. **Given** a página carregada, **When** o visitante lê a seção sobre/bio,
   **Then** ele vê uma descrição mencionando mais de 10 anos de experiência em
   desenvolvimento e arquitetura de software.
2. **Given** a seção "Fale Comigo", **When** o visitante clica no ícone do
   LinkedIn, **Then** o perfil do LinkedIn de Gian abre em nova aba.
3. **Given** a seção "Fale Comigo", **When** o visitante clica no ícone do
   WhatsApp, **Then** uma conversa de WhatsApp com o número de Gian é iniciada.
4. **Given** a seção "Fale Comigo", **When** o visitante clica no ícone de
   E-mail, **Then** o cliente de e-mail padrão abre com o endereço de Gian
   preenchido.

---

### User Story 2 - Avaliar os projetos (Priority: P2)

Um visitante quer ver o que Gian já construiu antes de decidir contatá-lo.

**Why this priority**: Prova social/técnica — reforça a credibilidade
estabelecida na US1, mas a página ainda funciona sem ela.

**Independent Test**: Pode ser testado isoladamente rolando até a seção
"Projetos" e verificando que cada projeto exibe nome, descrição e tecnologias.

**Acceptance Scenarios**:

1. **Given** a seção "Projetos", **When** o visitante a visualiza, **Then** ele
   vê uma lista de projetos, cada um com nome, descrição curta e tecnologias
   utilizadas.

---

### User Story 3 - Ver competências técnicas (Priority: P3)

Um visitante quer confirmar rapidamente quais tecnologias/competências Gian
domina.

**Why this priority**: Complementa os projetos, mas não é bloqueante — a lista
completa de skills ainda será fornecida.

**Independent Test**: Pode ser testado isoladamente verificando que a seção
"Skills" renderiza uma lista de competências (mesmo que inicialmente curta/
placeholder) e aceita novos itens sem mudança estrutural.

**Acceptance Scenarios**:

1. **Given** a seção "Skills", **When** o visitante a visualiza, **Then** ele
   vê uma lista de competências técnicas de Gian.
2. **Given** uma nova skill é adicionada ao conteúdo, **When** a página é
   atualizada, **Then** a nova skill aparece na lista sem exigir mudança de
   layout.

---

### User Story 4 - Conhecer o lado pessoal (jogador de xadrez) (Priority: P4)

Um visitante descobre um traço pessoal de Gian — que ele joga xadrez — através
de um destaque visual com um tabuleiro estilizado nas cores da marca.

**Why this priority**: É um diferencial de personalidade/branding, não
essencial para a decisão de contato, mas reforça a identidade da marca
"GForce System".

**Independent Test**: Pode ser testado isoladamente verificando que existe um
elemento visual de tabuleiro de xadrez, usando a paleta de cores oficial da
marca, próximo a um texto que menciona o hobby.

**Acceptance Scenarios**:

1. **Given** a seção sobre/bio, **When** o visitante a visualiza, **Then** ele
   vê uma menção de que Gian é jogador de xadrez acompanhada de uma
   representação gráfica de um tabuleiro nas cores da paleta da marca.

---

### Edge Cases

- O que acontece se a lista de skills estiver vazia (ainda não fornecida)? A
  seção deve exibir um estado neutro (ex: nenhuma skill "quebrada" ou em
  branco feio) até que os itens reais sejam adicionados.
- O que acontece se o número de WhatsApp ou a URL do LinkedIn ainda não
  tiverem sido fornecidos? Os ícones não devem levar a links quebrados; devem
  usar valores de espaço reservado claramente identificados até serem
  substituídos pelos reais.
- O que acontece se a logo oficial ainda não tiver sido entregue? O site
  continua usando a logo provisória atual sem quebrar o layout quando a nova
  for aplicada.
- Conforme a Constitution (Princípio II — Desktop-First), não há comportamento
  garantido em telas menores que o breakpoint de desktop; isso não é
  considerado um defeito.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O site MUST exibir uma seção "Sobre"/bio com a descrição
  profissional de Gian, incluindo explicitamente que ele possui mais de 10
  anos de experiência em desenvolvimento de software e arquitetura.
- **FR-002**: O site MUST exibir uma seção "Projetos" listando os projetos de
  Gian, cada um com nome, descrição e tecnologias usadas.
- **FR-003**: O site MUST exibir uma seção "Skills" listando as competências
  técnicas de Gian, estruturada para aceitar uma lista extensível de itens.
- **FR-004**: O site MUST exibir uma seção "Fale Comigo" com três canais de
  contato — LinkedIn, WhatsApp e E-mail — cada um com o ícone oficial/
  reconhecível da respectiva rede.
- **FR-005**: Cada ícone de contato MUST direcionar à ação correta: LinkedIn
  abre o perfil em nova aba; WhatsApp inicia uma conversa com o número de
  Gian; E-mail abre o cliente de e-mail padrão com o endereço de Gian.
- **FR-006**: O site MUST destacar que Gian é jogador de xadrez, incluindo uma
  representação visual de um tabuleiro de xadrez estilizado com as cores da
  paleta oficial da marca.
- **FR-007**: O site MUST exibir a logo oficial de Gian/GForce System fornecida
  pelo usuário, substituindo a logo provisória atual assim que disponível.
- **FR-008**: Todos os ícones/links de redes sociais MUST ter texto
  alternativo (`alt`/`aria-label`) descrevendo o canal, conforme o Princípio
  IV (Acessibilidade) da Constitution.

### Key Entities

- **Projeto**: nome, descrição curta, lista de tecnologias/tags associadas.
- **Skill**: nome de uma competência técnica (item de uma lista extensível).
- **Canal de Contato**: tipo (LinkedIn | WhatsApp | Email), rótulo, link/ação
  de destino, ícone correspondente.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um visitante consegue identificar ao menos um canal de contato
  (LinkedIn, WhatsApp ou e-mail) em até 10 segundos a partir do carregamento
  da página.
- **SC-002**: Um visitante consegue visualizar pelo menos um projeto, com nome
  e descrição, sem sair da página inicial.
- **SC-003**: 100% dos ícones de contato levam à ação correta (perfil,
  conversa ou cliente de e-mail) quando clicados.
- **SC-004**: Um visitante consegue identificar que Gian joga xadrez apenas
  observando a seção sobre, sem precisar de texto adicional fora da página.

## Resolved Decisions

- **Paleta de cores** (definida em 2026-11-29, documentada em
  [`brand/palette.md`](../../brand/palette.md)): fundo predominante preto
  (`#050505`), destaque em verde neon (`#39FF14`), botões principais em
  vermelho sangue (`#8B0000`), texto em branco (`#FFFFFF`). Aplica-se ao site
  como um todo, incluindo as cores do tabuleiro de xadrez (FR-006).
- **Logo oficial** (fornecida em 2026-11-29, salva em
  [`brand/logo.svg`](../../brand/logo.svg)): hexágono branco com a letra "G"
  centralizada, acompanhado do wordmark "GFORCE SYSTEM" em duas linhas.
  Substitui a logo provisória usada anteriormente (FR-007).
- **Lista de skills** (fornecida em 2026-12-01): Rust, Java, Python, Spring,
  Kafka, AWS, GCP, New Relic, Sistemas Distribuídos, Observabilidade,
  Arquitetura de Sistemas, Engenharia de IA e Gestão de Pessoas — populada em
  `src/content/skills.ts`. Cargos e escala de atuação (Senior Backend/AI
  Engineer, Arquiteto de Sistemas, People Manager, 100M+ pedidos/mês) foram
  incorporados à bio em `Hero.tsx` em vez da lista de skills, por se tratarem
  de papéis/conquistas e não competências técnicas pontuais.
- **Contato real** (fornecido em 2026-12-01, em `src/content/contact.ts`):
  LinkedIn `linkedin.com/in/gian-carlos-dos-santos-`, WhatsApp via link
  `wa.me/5531999187042`, e-mail `giansantos.carlos@gmail.com`. Substitui os
  placeholders usados anteriormente (FR-004, FR-005).

## Assumptions

- O xadrez é tratado como um destaque visual/pessoal (bio), não uma
  funcionalidade interativa — não é um jogo jogável nesta especificação.
- Conforme a Constitution (Princípio II), não há requisito de suporte a
  mobile nesta fase do projeto.
