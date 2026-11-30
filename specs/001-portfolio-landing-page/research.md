# Research & Decisões Técnicas: Portfolio Landing Page

## D1: Ferramenta de build

**Decision**: Vite (template `react-ts`).

**Rationale**: build estático nativo (`vite build` gera `dist/` pronto para
qualquer hospedagem estática, incluindo Vercel), dev server rápido, zero
configuração extra para TypeScript + React. Já usado em protótipo anterior do
mesmo projeto sem fricção.

**Alternatives considered**: Next.js (rejeitado — traz SSR/roteamento/API
routes que este projeto não usa; violaria o Princípio I de Simplicidade e a
Restrição Técnica de "sem backend"); Create React App (descontinuado pela
própria comunidade React).

## D2: Ícones de contato (LinkedIn, WhatsApp, Email)

**Decision**: SVG inline, desenhados à mão como componentes React
(`src/components/icons/`), no mesmo estilo vetorial da logo em `brand/logo.svg`.

**Rationale**: apenas 3 ícones são necessários. Uma biblioteca inteira (ex:
`react-icons`, ~ dezenas de milhares de ícones) para 3 símbolos não se
justifica frente ao Princípio I (Simplicidade) — a Constitution exige
justificar qualquer dependência adicional.

**Alternatives considered**: `react-icons` (rejeitado — overkill para 3
ícones); sprite `.svg` com `<use>` (rejeitado — complexidade de build extra
sem benefício real nesta escala).

## D3: Tabuleiro de xadrez decorativo

**Decision**: componente `ChessAccent.tsx` — grid 8x8 gerado via loop
(`Array.from({length: 64})`), renderizado como CSS Grid, alternando cor de
fundo com `(linha + coluna) % 2`. Casas em `#050505` (preto) e uma variação
escura de verde (`#0f2e12`, a definir no CSS), com borda externa em verde neon
(`#39FF14`, cor de destaque da marca). Nenhuma peça jogável; glifos
decorativos opcionais (ex: ♞ em unicode, cor neon) sobre 1-2 casas.

**Rationale**: o spec (FR-006, Assumption) trata o xadrez como destaque
visual/pessoal, não funcionalidade interativa. Um grid estático não tem
estado, não precisa de testes de lógica de jogo, e usa zero dependências —
alinhado ao Princípio I.

**Alternatives considered**: `react-chessboard` + `chess.js` (rejeitado —
traz motor de regras de xadrez, posições FEN, peças SVG completas; nada disso
é necessário para um elemento puramente decorativo, e violaria
flagrantemente o Princípio I); imagem estática (PNG/JPG) de um tabuleiro
(rejeitado — não permite reaproveitar a paleta da marca dinamicamente via
CSS, e fere o Princípio III de performance ao carregar um asset de imagem
onde um grid CSS já resolve com peso ~0kb).

## D4: Acessibilidade — contraste

**Decision**: texto branco (`#FFFFFF`) sobre fundo preto (`#050505`) atende
AA com folga (contraste >15:1). Verde neon (`#39FF14`) sobre preto também
passa AA para texto grande/ícones; para texto pequeno sobre fundo verde (ex:
badges), usar texto preto/escuro por cima do verde, nunca branco.

**Rationale**: cumpre o Princípio IV (Acessibilidade Básica — contraste
mínimo AA) sem precisar de ferramenta externa de auditoria nesta fase; checar
manualmente via inspeção no navegador antes do deploy.

**Alternatives considered**: lib de contraste automático em runtime
(rejeitada — complexidade desnecessária para uma paleta fixa de 4 cores).

## D5: Testes e CI

**Decision**: Vitest (test runner, já integrado ao Vite) + React Testing
Library (testes de componente). Pipeline de CI em GitHub Actions
(`.github/workflows/ci.yml`) rodando `lint`, `build` e `test` em todo Pull
Request contra `main`.

**Rationale**: exigido pela Constitution (Fluxo de Trabalho — "esteira de CI
simples... PRs só podem ser mergeados com a esteira verde"). Vitest reaproveita
a config do Vite, sem runner/config duplicado (ex: Jest exigiria babel/config
paralela).

**Alternatives considered**: Jest (rejeitado — configuração duplicada com
Vite sem necessidade); Playwright/Cypress E2E (rejeitado por ora — escopo de
portfólio estático não justifica testes E2E completos; pode ser revisitado
se o site crescer).

## D6: Estilo/CSS

**Decision**: CSS puro com variáveis (`:root { --bg, --green, --red, ... }`),
um arquivo `src/styles/theme.css` global + CSS por componente quando
necessário.

**Rationale**: a paleta já está fechada e é pequena (4 cores); Tailwind ou
CSS-in-JS adicionariam uma dependência/build step para um problema que CSS
variables já resolve. Alinhado ao Princípio I.

**Alternatives considered**: Tailwind CSS (rejeitado — dependência extra sem
ganho claro numa paleta fixa de 4 cores); styled-components (rejeitado —
runtime CSS-in-JS adiciona peso de bundle sem necessidade).

## D7: Observabilidade (visitas, cliques, alertas)

**Decision**: `@vercel/analytics` (`<Analytics />` montado em `main.tsx` para
page views automáticos; função `track()` chamada no CTA do Hero
(`cta_click`) e em cada ícone de contato (`contact_click`, com o tipo do
canal como propriedade). Dados ficam disponíveis na aba **Analytics** do
dashboard da Vercel, sem nenhum backend próprio.

**Rationale**: o site já será hospedado na Vercel; `@vercel/analytics` é só
um script client-side que fala com o endpoint `/_vercel/insights/*` já
servido pela própria plataforma — não introduz servidor, banco de dados nem
variável de ambiente nova, mantendo o Princípio V e a Restrição Técnica de
"sem backend". Suporta eventos customizados (`track()`) sem código adicional
de infraestrutura.

**Sobre "alertas" e "logs"**: um site estático não tem servidor de aplicação
gerando logs tradicionais. Duas peças ficam fora do código e são configuração
de conta/produto, feitas por Gian após o deploy:
- **Logs de requisição**: a própria Vercel já expõe isso no dashboard do
  projeto (aba "Logs"), sem nenhuma configuração extra.
- **Alertas** (ex: avisar se o site cair, ou notificar falha de deploy): a
  Vercel tem integrações nativas de notificação (Slack/e-mail) em
  Project Settings → Notifications; para alerta de uptime/tráfego, a opção
  mais simples e gratuita é um monitor externo como o UptimeRobot, apontando
  para a URL pública do site. Nenhuma das duas precisa de código — é
  configuração feita direto nos painéis das ferramentas.

**Alternatives considered**: Google Analytics / Plausible / PostHog
(rejeitados — exigiriam conta, script e, em alguns casos, banner de cookies
separados; `@vercel/analytics` já vem "de graça" por estarmos na Vercel);
backend próprio de logging/alertas (rejeitado — violaria diretamente a
Restrição Técnica de "sem backend" e o Princípio I).
