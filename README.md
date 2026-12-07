# yuribasilio-site

Site pessoal de Yuri Basilio, desenvolvedor full-stack de IA generativa com especialidade em front-end, baseado em Aveiro, Portugal. É uma página única em HTML, CSS e JavaScript puros, sem etapa de build. O texto principal está em inglês e há tradução para português do Brasil.

Endereço publicado: pendente.

## Seções

A página tem nove seções, numeradas na própria interface:

1. Em poucas linhas
2. Empresas
3. Resultados
4. Experiência, de 2012 a 2026
5. Sobre
6. Stack
7. Certificações, com os oito cursos da Anthropic
8. Localização
9. Contato, com link para o LinkedIn

## Como rodar localmente

Não há dependências para instalar. Qualquer servidor estático serve:

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`. Também dá para abrir o `index.html` direto no navegador, mas pelo servidor o comportamento fica igual ao de produção.

## Estrutura

```
index.html          página completa, com o texto em inglês
css/style.css       estilos, paleta e tipografia
js/i18n.js          traduções para português (window.I18N_PT)
js/main.js          idioma, relógio, animações e interações
assets/img/         retratos, avatar e foto de Portugal
```

## Idiomas

O inglês fica escrito direto no HTML. Cada elemento traduzível tem um atributo com a chave da tradução:

- `data-i18n` troca o texto
- `data-i18n-html` troca o HTML interno, para trechos com `<em>`, `<strong>` ou `<mark>`

As traduções ficam em `js/i18n.js`. Para traduzir um texto novo, coloque o atributo no HTML e a mesma chave no objeto `window.I18N_PT`. Chave sem tradução continua em inglês.

O idioma inicial vem do parâmetro `?lang=pt` ou `?lang=en` na URL. Sem o parâmetro, vale a última escolha do visitante, guardada em `localStorage` com a chave `yb-lang`. Sem nenhum dos dois, a página abre em inglês. Os botões EN/PT no topo trocam o idioma e também atualizam o `<title>` e a meta description.

## Animações

O GSAP 3.13, o ScrollTrigger e o Lenis 1.3.4 (rolagem suave) vêm do jsDelivr, carregados no fim do `index.html`. O `main.js` confere se as bibliotecas carregaram antes de usar:

- sem GSAP, a página aparece completa e sem animação
- com `prefers-reduced-motion: reduce`, a rolagem suave e as animações de entrada ficam desligadas
- efeitos que seguem o cursor só rodam em dispositivos com mouse

## Tipografia e cores

As fontes são Archivo, Instrument Serif e JetBrains Mono, carregadas do Google Fonts. As cores ficam em variáveis no `:root` de `css/style.css` e foram tiradas das fotos: papel claro (`--paper`), tinta quase preta (`--ink`), o verde da figueira (`--leaf`) e o azul-claro da camisa (`--shirt`).

## Licença

Pendente. Ainda não há licença de uso definida para o código nem para as fotos.
