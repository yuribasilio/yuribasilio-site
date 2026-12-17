---
name: Yuri Basilio
description: Site-perfil profissional ligado ao LinkedIn, em papel claro, tinta escura e o verde da figueira
colors:
  paper: "#ECEAE3"
  paper-2: "#E2DFD6"
  ink: "#121411"
  ink-2: "#33372F"
  muted: "#6A6E66"
  line: "rgba(18, 20, 17, .14)"
  leaf: "#2F4D38"
  leaf-2: "#3E6249"
  night: "#0E120F"
  night-2: "#171C18"
  on-night: "#E9E7DF"
  on-night-muted: "#8E938B"
  line-night: "rgba(233, 231, 223, .14)"
  shirt: "#A9C7C5"
  status-green: "#3F8A55"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(72px, 11vw, 190px)"
    fontWeight: 800
    lineHeight: 0.86
    fontVariation: "wdth 62..125"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 92px)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 38px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(28px, 2.7vw, 44px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  accent:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontWeight: 400
    fontFeature: "italic"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "10px"
  pill: "999px"
spacing:
  gutter: "24px"
  page-pad: "clamp(20px, 4vw, 56px)"
  nav-height: "76px"
  section-y: "clamp(80px, 13vh, 140px)"
  section-y-lg: "clamp(96px, 16vh, 180px)"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 24px"
  button-line:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 24px"
  button-light:
    backgroundColor: "{colors.on-night}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 24px"
  button-small:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 18px"
  tag:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  cert-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "20px 22px"
  cursor-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
---

# Design System: Yuri Basilio

Fonte de verdade: `css/style.css` (tokens no `:root`) e `js/main.js` (movimento). Se o código e este arquivo divergirem, o código vale e este arquivo deve ser atualizado no mesmo commit.

## Overview

**Creative North Star: "Caderno de papel ao lado da figueira"** (proposta, a confirmar)

A identidade vem das fotos do próprio Yuri. A paleta saiu delas: papel claro como fundo, tinta quase preta para o texto, o verde das folhas de figueira como acento e o azul-claro da camisa como acento nas seções escuras. O resultado é editorial, com tipografia grande, muito espaço e poucas cores.

A página alterna seções claras (papel) e escuras (noite). Cada seção abre com um rótulo numerado em mono e um título grande em Archivo, com uma palavra em itálico serifado (Instrument Serif) na cor de acento.

**Key Characteristics:**
- Tipografia como elemento principal: o nome no hero ocupa a largura da coluna
- Grid de 12 colunas, com rótulo nas 3 primeiras e título nas 9 seguintes
- Fotos reais do Yuri, nunca ilustração ou banco de imagens
- Movimento com curvas de saída rápida (`expo.out`, `power3.out`) e scrub no scroll
- Plano, quase sem sombra; profundidade por contraste de seção clara e escura

## Colors

Fundo claro: `paper`, com `paper-2` atrás de fotos enquanto carregam. Texto: `ink` para títulos, `ink-2` para corpo, `muted` para rótulos e metadados. Divisórias: `line` (14% de `ink`).

Acento no claro: `leaf`. Usado no itálico dos títulos, nos `<mark>` do resumo, no foco de teclado, na seleção de texto e nos links "Verify".

Seções escuras (`.dark`): fundo `night`, texto `on-night`, secundário `on-night-muted`, divisórias `line-night`. O acento passa a ser `shirt`, inclusive no anel de foco.

`status-green` é só para o ponto pulsante de "disponível" no hero.

Regras: usar sempre as variáveis CSS, nunca o hex solto. Não criar acento novo sem atualizar este arquivo.

## Typography

Três famílias, via Google Fonts:

- Archivo (variável em largura 62 a 125 e peso 300 a 900): títulos, corpo e botões. O nome no hero e o contato animam `wdth` e `wght` letra a letra
- Instrument Serif itálico: só dentro de `<em>` e `<mark>`, uma ou duas palavras por título, na cor de acento
- JetBrains Mono, 12px, caixa alta: rótulos de seção (`.label`), metadados, anos, tags e o seletor de idioma

Os tamanhos de display usam `clamp()` atrelado à largura da tela. Títulos têm entrelinha abaixo de 1 e espaçamento negativo; corpo fica em 17px com entrelinha 1.5 e `text-wrap: pretty`.

## Layout

- Contêiner `.wrap`: largura máxima de 1520px, margem lateral `--pad` (20px a 56px)
- Grid de 12 colunas com espaço de 24px. Cabeçalho de seção (`.sec-head`): rótulo em `1 / span 3`, título em `4 / span 9`, com linha no topo
- Hero ocupa `100svh`: texto em `1 / span 7`, foto em `8 / span 5`
- Espaço vertical das seções: `clamp(80px, 13vh, 140px)`; intro, resultados e contato usam valores maiores, até 170px e 180px
- Breakpoints: 1100px, 860px e 560px (todos `max-width`). Abaixo de 860px as colunas empilham, os links do menu somem e a navegação cai para 64px
- A navegação fixa tem 76px de altura, some ao rolar para baixo e volta ao rolar para cima

## Elevation & Depth

Sistema plano. A profundidade vem da alternância papel/noite e de linhas de 1px. A única sombra é a do cartão de certificado no hover: `0 12px 30px -18px rgba(18, 20, 17, .35)`. A navegação ganha fundo translúcido (`color-mix` com 72% da cor) depois que a página rola.

## Shapes

- `--radius` de 6px em fotos e cartões de certificado
- 10px no cartão de métrica que segue o cursor
- Pílula (999px) em botões, tags, link de pular conteúdo e etiqueta da foto
- Círculos: monograma "YB" (36px), ícone de abrir/fechar dos trabalhos (28px), ponto de status (8px)
- Fotos entram com `clip-path: inset()`, que abre de baixo para cima no hero e das bordas para o centro na seção Sobre

## Components

- Botões (`.btn`): altura 52px, pílula, peso 500 em 15px. Variantes `--solid`, `--line`, `--light`, `--line-light` (contorno claro, para fundo escuro) e `--small` (40px). Ao pressionar, `scale(.97)`. Com mouse, os botões marcados com `data-magnetic` seguem o cursor (0.45s, `power3.out`)
- Rótulo de seção (`.label`): número em mono, traço de 28px e nome
- Lista de trabalhos (`.job`): cabeçalho é um `<button>` com `aria-expanded`; o corpo abre animando `grid-template-rows` de `0fr` para `1fr` em 0.5s. No hover, um fundo sobe de baixo (`scaleY`)
- Cartão de métrica (`.cursor-card`): segue o cursor sobre a lista de trabalhos, mostra o `data-metric` da empresa. Escondido em telas de toque
- Grade de empresas (`.logo-grid`): as onze empresas aparecem escritas, seguidas de uma célula com um "+" desenhado em CSS ("Next company"), que leva ao Contato e gira 90° no hover, todas no mesmo tamanho e peso, sem logo
- Parceiros (`.partners`): seção em fundo `--leaf` com texto de agradecimento e os sete logos oficiais (Airbus, Capgemini Engineering, Vodafone, PagBank, Vivo, Vetta e April Seguros) numa faixa de 7 colunas (4 no tablet, 2 no celular, com o último ocupando a linha inteira). O arquivo em `assets/logos/` entra como `<img>` e já traz a cor `paper` (`#ECEAE3`) no próprio SVG, sem a cor original da marca; se a paleta mudar, trocar também nos arquivos. Não usar como máscara CSS: o Chrome bloqueia quando a página é aberta direto da pasta. `--r` é a proporção do desenho e `--k` corrige o tamanho óptico de cada logo. No hover, o logo sobe 4px e fica com opacidade total
- Cartão de certificado (`.cert`): número, título, emissor, ID e link "Verify" para a página pública de verificação
- Download do CV: no hero, link de texto sublinhado (`.cv-link`) depois dos dois botões; no Contato, botão `--line-light` ao lado do botão do LinkedIn. O ícone é uma seta para baixo com traço de 1.5 (`.btn__down`), que desce 2px no hover. O PDF abre em nova aba
- Endereço do LinkedIn (`.contact__url`): escrito por extenso em `shirt`, sublinhado, entre o título do Contato e os botões
- CV em PDF (`cv-src/cv.css`): A4, três páginas, lateral de 58mm em `leaf` com texto em `paper` e rótulos em `shirt`; coluna principal em tom mais claro que o papel do site (`#FBFAF7`), para imprimir bem. Foto quadrada no topo da lateral da primeira página, Archivo no texto, JetBrains Mono em datas e tecnologias, Instrument Serif só na especialidade abaixo do título
- Links de texto: sublinhado de 1px que cresce da esquerda no hover
- Seletor de idioma: dois botões EN/PT com `aria-pressed`; a troca faz um fade de 0.16s para fora e 0.28s para dentro

## Do's and Don'ts

Faça:
- Usar as variáveis de cor e as famílias definidas aqui
- Manter uma palavra em itálico serifado por título, não mais
- Animar só `transform`, `opacity` e `clip-path`; respeitar `prefers-reduced-motion` e o funcionamento sem GSAP
- Usar fotos reais do Yuri, com `alt` traduzido nas duas línguas
- Manter alvos de toque com pelo menos 40px

Não faça:
- Adicionar sombras, gradientes decorativos ou cores fora da paleta
- Trocar as fontes ou adicionar uma quarta família
- Usar ilustração, ícone decorativo ou foto de banco de imagens
- Mostrar logos de empresas com a cor original ou redesenhados; usar só o arquivo oficial, em uma cor
- Criar efeitos que dependam de hover sem alternativa em telas de toque
- Colocar Three.js ou shader sem pedido explícito; o site é editorial
