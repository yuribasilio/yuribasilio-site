# yuribasilio-site

## O que é este projeto

Site-perfil profissional de Yuri Basilio, desenvolvedor full-stack de IA generativa com especialidade em front-end, baseado em Aveiro, Portugal. Funciona como um profile: apresenta carreira, resultados, stack e certificações para recrutadores e empresas, e leva a conversa para o LinkedIn.

O site é uma extensão do perfil do LinkedIn (https://www.linkedin.com/in/yuribasilio/). Não tem formulário, e-mail nem outro canal de contato na página. Toda ação de contato termina no LinkedIn. O e-mail aparece só dentro do CV em PDF, por decisão do Yuri; o celular não entra em lugar nenhum.

## Documentos do projeto

Ler o documento da área antes de mexer nela:

| Arquivo | Conteúdo |
| --- | --- |
| `DESIGN.md` | cores, tipografia, layout, componentes e movimento (formato lido pela skill `impeccable`) |
| `STYLE.md` | voz dos textos, idiomas e convenções de HTML, CSS e JavaScript |
| `BRANCHING.md` | padrão de branch `<tipo>/YURI-<número>`, escopos de commit e fluxo até o merge |
| `README.md` | apresentação do repositório e como rodar |

## Skills por tipo de pedido

Sempre que um pedido se encaixar numa linha abaixo, acionar a skill correspondente antes de responder ou editar, e dizer em uma linha qual foi usada. Não pular a skill por o pedido parecer simples.

| Pedido | Skill |
| --- | --- |
| Abrir uma branch | `git-branch` |
| Fazer commit | `git-commit` |
| Fazer push e abrir PR | `git-push` |
| Mexer em qualquer texto (site, README, docs, PR) | `copywriting` e, por último, `humanizer` |
| Mexer no design (layout, cores, tipografia, componentes, polimento) | `design-taste-frontend` (taste-skill) e `impeccable` |
| Animação e movimento | `gsap-*`, pela mais específica (`gsap-scrolltrigger` para scroll, `gsap-timeline` para sequências) |
| Cena 3D ou modelo | `threejs-*` e, para gerar a cena a partir de uma imagem, `img2threejs` |

Regras:

- Texto: `copywriting` define mensagem e ordem; `humanizer` faz a revisão final. As duas sempre, a menos que o Yuri peça para pular
- Site e CV andam juntos: sempre que um texto do site mudar, ajustar também o CV em PDF, na mesma tarefa e nas duas línguas. Editar `cv-src/cv-en.html` e `cv-src/cv-pt.html`, rodar `bash cv-src/build.sh` e conferir todas as páginas. Se o trecho não existir no CV (botão, rótulo, título de seção), dizer isso na resposta em vez de pular em silêncio
- Design: seguir `DESIGN.md`. A `impeccable` lê esse arquivo; se o visual mudar, atualizar o `DESIGN.md` no mesmo commit
- Git: não rodar `git switch -c`, `git commit` ou `git push` por fora das skills. Elas aplicam o padrão do `BRANCHING.md`
- Quando um pedido envolve mais de uma área (por exemplo, uma seção nova com texto e animação), acionar as skills de cada área

## Skills instaladas

Ficam em `.claude/skills/`, pasta ignorada pelo git. São cópias de `../.claude/skills` e de `~/.claude/skills`; mudanças nas origens não chegam aqui sozinhas.

| Grupo | Skills |
| --- | --- |
| Git | `git-branch`, `git-commit`, `git-push` |
| Texto | `copywriting`, `humanizer` |
| Design | `design-taste-frontend`, `impeccable` |
| GSAP (8) | `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils` |
| Three.js (14) | `threejs-animation`, `threejs-asset-pipeline`, `threejs-fundamentals`, `threejs-geometry`, `threejs-interaction`, `threejs-lighting`, `threejs-loaders`, `threejs-materials`, `threejs-performance`, `threejs-postprocessing`, `threejs-react-three-fiber`, `threejs-shaders`, `threejs-textures`, `img2threejs` |

Pendente: `git-branch`, `git-commit` e `git-push` vieram do projeto da clínica. Já usam o padrão `YURI-<número>`, mas ainda citam o repositório `novo-capital-imagem`, escopos como `exames` e `convenios`, `scripts/build.mjs` e o hook `.claude/hooks/check-message.py`, que não existem aqui. Os escopos válidos deste site estão no `BRANCHING.md`.

## Conexão com o LinkedIn

Links que apontam para o LinkedIn hoje, todos com `target="_blank" rel="noopener"`:

| Onde | Destino |
| --- | --- |
| Botão principal do hero ("Message me on LinkedIn") | perfil |
| Link grande da seção Contato | perfil |
| Endereço escrito (`.contact__url`) e botão da seção Contato | perfil |
| Quatro notas de estudo na seção Certificações | `recent-activity/all/` |

Regras:

- Empresas, cargos, datas, números de resultado e certificações precisam bater com o perfil do LinkedIn. Se uma informação mudar no site, ela tem de existir no LinkedIn também, e vice-versa
- Não inventar cargos, métricas, depoimentos nem certificados. Quando faltar um dado, marcar como pendente e perguntar
- Um CTA novo de contato aponta para o perfil do LinkedIn. Não criar outro canal sem pedido explícito
- Ao mudar o texto do hero ou da seção Sobre, conferir se o título e o resumo do LinkedIn continuam dizendo a mesma coisa, e avisar se não
- Os certificados linkam para a página pública de verificação (academy.claude.com ou verify.skilljar.com) e mostram o ID. Certificado novo entra do mesmo jeito

## Stack e estrutura

HTML, CSS e JavaScript puros, sem build e sem dependências instaladas. Uma página só.

```
index.html          página completa, texto em inglês
css/style.css       estilos, tokens de cor e tipografia
js/i18n.js          traduções para pt-BR (window.I18N_PT)
js/main.js          idioma, relógio, animações e interações
assets/img/         retratos, avatar (favicon) e foto de Portugal
assets/logos/       logos oficiais das sete empresas da seção Parceiros (uma cor, `#ECEAE3` no próprio SVG)
assets/cv/          CV em PDF, um por língua; são os arquivos que o visitante baixa
cv-src/             fonte do CV (cv-en.html, cv-pt.html, cv.css) e build.sh; não vai para o ar
```

CV: editar os dois HTML em `cv-src/` e rodar `bash cv-src/build.sh`, que gera os PDFs com o Chrome instalado. Cada `.page` é uma folha A4 com altura fixa, e o que passar dela é cortado: conferir todas as páginas das duas línguas depois de mudar o texto. O hero e o Contato têm o link do CV, que abre o PDF em nova aba (sem o atributo `download`, a pedido do Yuri) e segue a língua selecionada (`data-i18n-href`, chave `cv.href`).

Para rodar: `python3 -m http.server 8000` na raiz e abrir `http://localhost:8000`.

Seções, nesta ordem: Em poucas linhas, Empresas, Resultados, Experiência (2012 a 2026), Parceiros, Sobre, Stack, Certificações, Localização e Contato.

Idiomas: inglês no HTML, pt-BR em `js/i18n.js` com a mesma chave (`data-i18n`, `data-i18n-html`, `data-i18n-alt`, `data-i18n-aria`, `data-i18n-href`). Todo texto novo existe nas duas línguas. A ordem de escolha é `?lang=` na URL, depois `localStorage` (`yb-lang`), depois inglês.

GSAP 3.13, ScrollTrigger e Lenis 1.3.4 vêm do jsDelivr. O site precisa funcionar sem eles e respeitar `prefers-reduced-motion`.

## Regras gerais

- Responder e escrever em português do Brasil, com acentuação correta. Termos técnicos e nomes de código ficam no original
- Não fazer push, publicar nem abrir PR sem confirmação explícita, exceto quando o Yuri chamar `/git-push`
- Repositório: `yuribasilio/yuribasilio-site`, branch padrão `main`, remote `origin`

## Pendências conhecidas

- Endereço publicado do site: ainda não definido
- `og:image` usa caminho relativo (`assets/img/portrait-square.jpg`); trocar pela URL completa quando o endereço existir, para a prévia funcionar no LinkedIn
- Licença do código e das fotos: não definida
- Confirmar a North Star proposta no `DESIGN.md`
