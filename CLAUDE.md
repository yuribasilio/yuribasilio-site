# yuribasilio-site

## O que é este projeto

Site-perfil profissional de Yuri Basilio, desenvolvedor full-stack de IA generativa com especialidade em front-end, baseado em Aveiro, Portugal. Funciona como um profile: apresenta carreira, resultados, stack e certificações para recrutadores e empresas, e leva a conversa para o LinkedIn.

O site é uma extensão do perfil do LinkedIn (https://www.linkedin.com/in/yuribasilio/). Não tem formulário, e-mail nem outro canal de contato. Toda ação de contato termina no LinkedIn.

## Conexão com o LinkedIn

Links que apontam para o LinkedIn hoje, todos com `target="_blank" rel="noopener"`:

| Onde | Destino |
| --- | --- |
| Botão principal do hero ("Message me on LinkedIn") | perfil |
| Link grande da seção Contato | perfil |
| Botão da seção Contato | perfil |
| Quatro notas de estudo na seção Certificações | `recent-activity/all/` |

Regras:

- Empresas, cargos, datas, números de resultado e certificações precisam bater com o perfil do LinkedIn. Se uma informação mudar no site, ela tem de existir no LinkedIn também, e vice-versa
- Não inventar cargos, métricas, depoimentos nem certificados. Quando faltar um dado, marcar como pendente e perguntar
- Um CTA novo de contato aponta para o perfil do LinkedIn. Não criar outro canal sem pedido explícito
- Ao mudar o texto do hero ou da seção Sobre, conferir se o título e o resumo do LinkedIn continuam dizendo a mesma coisa, e avisar se não
- Os certificados linkam para a página pública de verificação (academy.claude.com ou verify.skilljar.com) e mostram o ID. Certificado novo entra do mesmo jeito, com link verificável

## Stack e estrutura

HTML, CSS e JavaScript puros, sem build e sem dependências instaladas. Uma página só.

```
index.html          página completa, texto em inglês
css/style.css       estilos, tokens de cor e tipografia
js/i18n.js          traduções para pt-BR (window.I18N_PT)
js/main.js          idioma, relógio, animações e interações
assets/img/         retratos, avatar (favicon) e foto de Portugal
README.md           documentação para quem chega ao repositório
```

Para rodar: `python3 -m http.server 8000` na raiz e abrir `http://localhost:8000`.

## Seções da página

Numeradas na interface, nesta ordem: Em poucas linhas, Empresas, Resultados, Experiência (2012 a 2026), Sobre, Stack, Certificações, Localização e Contato. Os IDs das âncoras do menu são `#work`, `#numbers`, `#stack` e `#about`; o contato é `#contact`.

Na Experiência, cada empresa é um `<li class="job">` com `data-metric` e `data-metric-key`, que alimentam o cartão de métrica que segue o cursor.

## Idiomas

O inglês é a língua principal e fica escrito no HTML. O português do Brasil fica em `js/i18n.js`.

- `data-i18n="chave"` troca o texto; `data-i18n-html="chave"` troca o HTML interno (para `<em>`, `<strong>`, `<mark>`)
- Todo texto novo ou alterado precisa existir nas duas línguas: no HTML em inglês e com a mesma chave em `window.I18N_PT`
- Ordem de escolha do idioma: `?lang=` na URL, depois `localStorage` (`yb-lang`), depois inglês
- O `<title>` e a meta description por idioma ficam no objeto `META` de `js/main.js`

## Visual e movimento

- Fontes: Archivo (display), Instrument Serif (itálicos) e JetBrains Mono (rótulos), via Google Fonts
- Cores em variáveis no `:root` de `css/style.css`, tiradas das fotos: `--paper`, `--ink`, `--leaf` (verde da figueira), `--shirt` (azul da camisa). Usar os tokens, não cores soltas
- GSAP 3.13, ScrollTrigger e Lenis 1.3.4 vêm do jsDelivr com versão fixa
- O site precisa funcionar sem GSAP (aparece sem animação) e respeitar `prefers-reduced-motion`. Efeitos de cursor só rodam com mouse (`finePointer`)

## Textos

- Responder e escrever em português do Brasil, com acentuação correta. O conteúdo do site é escrito em inglês e traduzido para pt-BR
- Todo texto do site passa por `copywriting` e, por último, por `humanizer`, a menos que o usuário peça para pular
- Tom do site: primeira pessoa, frases curtas e fatos verificáveis (empresa, número, ano)

## Skills instaladas

Ficam em `.claude/skills/` (pasta ignorada pelo git; são cópias de `../.claude/skills` e de `~/.claude/skills`).

| Skill | Quando usar |
| --- | --- |
| `copywriting`, `humanizer` | Escrever ou revisar qualquer texto do site |
| `design-taste-frontend`, `impeccable` | Criar, revisar ou polir layout e interface |
| `gsap-*` (8) | Animações, timelines e ScrollTrigger |
| `threejs-*` (13), `img2threejs` | Cenas 3D, se o site ganhar alguma |
| `git-branch`, `git-commit`, `git-push` | Fluxo de versionamento |

Fluxo de versionamento: `/git-branch` cria `<tipo>/YURI-<número>`, `/git-commit` agrupa e commita em Conventional Commits, `/git-push` envia e abre o PR.

Pendente: as três skills `git-*` vieram do projeto da clínica e ainda citam o repositório `novo-capital-imagem`, escopos como `exames` e `convenios`, `scripts/build.mjs` e o hook `.claude/hooks/check-message.py`, que não existem aqui. Adaptar antes de usar.

## Git

- Repositório: `yuribasilio/yuribasilio-site`, branch padrão `main`, remote `origin`
- Não fazer push, publicar nem abrir PR sem confirmação explícita, exceto quando o usuário chamar `/git-push`

## Pendências conhecidas

- Endereço publicado do site: ainda não definido
- `og:image` usa caminho relativo (`assets/img/portrait-square.jpg`); trocar pela URL completa quando o endereço existir, para a prévia funcionar no LinkedIn
- Licença do código e das fotos: não definida
