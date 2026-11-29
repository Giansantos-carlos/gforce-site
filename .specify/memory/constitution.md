# GForce System Constitution

## Core Principles

### I. Simplicidade Acima de Tudo (YAGNI)
Toda solução deve ser a mais simples possível que resolve o problema. Abstrações,
camadas extras ou "preparação para o futuro" só são permitidas quando há uma
necessidade concreta e atual. Overengineering é tratado como defeito, não como
qualidade.

### II. Desktop-First (Mobile Fora de Escopo)
O site é projetado e otimizado para uso em desktop. Suporte a telas mobile não é
um requisito nesta fase do projeto — não se exige nem se testa comportamento
responsivo em telas pequenas. Esta é uma decisão de escopo, revisável no futuro,
não uma falha de qualidade.

### III. Performance
Páginas devem carregar rapidamente. Imagens e demais assets devem ser otimizados
antes de entrar no repositório (compressão, formatos adequados, lazy loading
quando aplicável).

### IV. Acessibilidade Básica
Contraste de cores adequado (mínimo AA), navegação por teclado funcional em
elementos interativos, e texto alternativo (`alt`) em todas as imagens
informativas.

### V. Nenhum Dado Sensível no Código (NON-NEGOTIABLE)
Chaves de API, senhas, tokens ou qualquer outro segredo NUNCA são commitados no
repositório. O deploy é feito em um provedor como a Vercel; variáveis sensíveis
devem ser configuradas como variáveis de ambiente na plataforma de deploy, nunca
hardcoded no código-fonte.

## Restrições Técnicas

O projeto é um site **estático**: nenhum backend ou servidor de aplicação roda em
produção. O build final deve ser um conjunto de arquivos estáticos (HTML/CSS/JS)
prontos para deploy direto em um provedor como a Vercel. O framework de UI
obrigatório é o **React**; qualquer biblioteca adicional deve se justificar frente
ao Princípio I (Simplicidade).

## Fluxo de Trabalho

Nenhum commit vai direto na `main` — mesmo sendo um projeto solo, todo trabalho
passa por Pull Request. Antes de qualquer commit, lint e build precisam passar
localmente. O repositório terá uma esteira de CI simples (lint + build + testes)
que roda em cada PR; PRs só podem ser mergeados com a esteira verde.

## Governance

Esta constitution tem precedência sobre qualquer outra prática ou preferência
pontual durante o desenvolvimento. Somente o mantenedor do projeto (Gian) aprova
emendas a este documento. Mudanças seguem versionamento semântico: MAJOR para
remoção/redefinição incompatível de princípios, MINOR para novos princípios ou
seções, PATCH para clarificações e correções de texto. Toda emenda atualiza a data
de "Last Amended" abaixo.

**Version**: 1.0.0 | **Ratified**: 2026-11-29 | **Last Amended**: 2026-11-29
