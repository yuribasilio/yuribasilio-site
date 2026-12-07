# Guia de estilo

Como escrever os textos do site e como escrever o código. Para cores, tipografia e componentes, ver `DESIGN.md`.

## Textos do site

### Voz

- Primeira pessoa, como o Yuri falando com um recrutador ou um líder técnico
- Frases curtas e declarativas. Cada frase traz um fato: empresa, número, ano, tecnologia ou resultado
- Tom profissional e direto, sem autopromoção vazia. "Liderei oito desenvolvedores na Vodafone" no lugar de "líder apaixonado por pessoas"
- Os números precisam ter origem: o perfil do LinkedIn, o currículo ou o próprio Yuri. Sem fonte, o dado fica marcado como pendente

### Idiomas

- Inglês é a língua principal e fica no HTML. Português do Brasil fica em `js/i18n.js`
- Todo texto novo existe nas duas línguas antes do commit
- A tradução para pt-BR é adaptação, não tradução literal. Usar acentuação correta e termos que um brasileiro usaria ("Vamos conversar", "Ver meu trabalho")
- Nomes de empresas, tecnologias e cursos ficam no original (React, Claude Code, Model Context Protocol)

### Formato

- Títulos de seção: uma ideia, com uma ou duas palavras em `<em>` para o itálico de acento
- Destaques no resumo usam `<mark>`, no máximo cinco por parágrafo
- CTAs dizem o que acontece: "Message me on LinkedIn", não "Contact"
- Sem ponto de exclamação, emoji ou travessão nos textos curtos (títulos, botões, rótulos)
- `alt` de imagem descreve a foto e também tem tradução (`data-i18n-alt`)

### Processo

Todo texto passa por `copywriting` (mensagem, promessa e ordem) e, por último, por `humanizer` (revisão final para tirar cara de IA). Pular só se o Yuri pedir.

Evitar os padrões que essas skills apontam: "não é X, é Y", listas de três por hábito, frases de efeito no fim do parágrafo, palavras como "robusto", "inovador", "apaixonado", "soluções".

## Código

### Geral

- HTML, CSS e JavaScript puros, sem build. Não adicionar framework, bundler ou `package.json` sem pedido explícito
- Bibliotecas externas só por CDN, com versão fixa (`gsap@3.13.0`, `lenis@1.3.4`)
- Comentários em português

### HTML

- Uma seção por `<section>` com `id`, `aria-labelledby` e cabeçalho `.sec-head` (rótulo numerado + título)
- Textos traduzíveis com `data-i18n` ou `data-i18n-html`, com chaves no formato `secao.item` (`hero.lead`, `w1.role`)
- Links externos com `target="_blank" rel="noopener"`
- Interações com teclado: elementos clicáveis são `<a>` ou `<button>`, nunca `<div>`

### CSS

- Nomes no padrão BEM: bloco (`.job`), elemento (`.job__head`), variante (`.btn--solid`), estado (`.is-on`, `.is-scrolled`)
- Cores, fontes, curvas e espaçamentos sempre pelas variáveis do `:root`
- Hover só dentro de `@media (hover: hover) and (pointer: fine)`
- Tamanhos fluidos com `clamp()`; breakpoints existentes: 1100px, 860px e 560px
- Animar `transform`, `opacity` e `clip-path`. Evitar animar `width`, `height`, `top` ou `left`

### JavaScript

- Todo o código em `js/main.js`, em blocos comentados por funcionalidade
- Conferir `hasGSAP` antes de usar GSAP e `reduceMotion` antes de qualquer animação. O site precisa funcionar sem as bibliotecas
- Acessos a `localStorage` dentro de `try/catch`
- Atributos `data-*` como ganchos de comportamento (`data-enter`, `data-magnetic`, `data-scrub-words`); classes ficam para estilo

### Arquivos

- Imagens em `assets/img/`, em JPG, com nome descritivo em inglês e minúsculas (`portrait-smile.jpg`)
- Documentação na raiz: `README.md`, `CLAUDE.md`, `DESIGN.md`, `STYLE.md`, `BRANCHING.md`
