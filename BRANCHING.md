# Branches e commits

Toda mudança no site passa por uma branch própria. A `main` só recebe trabalho por pull request.

## Padrão de nome

```
<tipo>/YURI-<número>
```

- `<tipo>`: um tipo do Conventional Commits, da tabela abaixo
- `YURI-<número>`: identificador sequencial com 4 dígitos, preenchido com zeros

Exemplos: `feat/YURI-0001`, `fix/YURI-0002`, `docs/YURI-0003`.

O número é único no repositório inteiro, independentemente do tipo. Se a última branch foi `feat/YURI-0007`, a próxima é `YURI-0008`, mesmo que seja um `fix`.

## Tipos

| Tipo | Quando usar |
| --- | --- |
| `feat` | seção, conteúdo ou funcionalidade nova (nova empresa, novo certificado, novo idioma) |
| `fix` | correção de bug, de layout ou de informação errada |
| `refactor` | reorganização do código sem mudar o que aparece na tela |
| `style` | ajuste visual pequeno ou formatação, sem lógica |
| `perf` | desempenho: peso de imagem, carregamento, animação |
| `docs` | `README.md`, `CLAUDE.md`, `DESIGN.md`, `STYLE.md`, `BRANCHING.md` |
| `build` | configuração de publicação do site |
| `ci` | automações e skills do fluxo (`git-branch`, `git-commit`, `git-push`) |
| `chore` | manutenção, `.gitignore`, skills de terceiros |
| `test` | testes |

Uma branch tem um tipo só: o da mudança de maior impacto.

## Como o número é calculado

A skill `git-branch` procura o maior `YURI-NNNN` em três lugares: branches locais, branches remotas e mensagens de commit do histórico (que guardam o número depois do merge). O próximo é esse valor mais um. Sem nenhum registro, começa em `YURI-0001`.

Antes de calcular, ela roda `git fetch --prune origin`. Se o nome calculado já existir, avança para o seguinte.

## Escopos de commit

Mensagens de commit e títulos de PR seguem `<tipo>(<escopo>): <descrição>`. Escopos deste site:

| Escopo | Área |
| --- | --- |
| `nav` | cabeçalho, menu e seletor de idioma |
| `hero` | abertura: nome, foto, chamada e botões |
| `intro` | seção Em poucas linhas |
| `clients` | seção Empresas |
| `numbers` | seção Resultados |
| `work` | seção Experiência |
| `about` | seção Sobre |
| `stack` | seção Stack |
| `learn` | seção Certificações e notas de estudo |
| `place` | seção Localização |
| `contact` | seção Contato e rodapé |
| `i18n` | `js/i18n.js` e a troca de idioma |
| `css` | estilos que atravessam várias seções |
| `js` | comportamento que atravessa várias seções |
| `assets` | imagens |
| `skills` | `.claude/skills/` |

Omita o escopo quando a mudança atravessar várias áreas.

Descrição em português, verbo no presente (`adiciona`, `corrige`, `ajusta`, `remove`), até 100 caracteres, sem ponto final. Exemplo: `feat(learn): adiciona certificado de Claude Code in Action`.

## Fluxo completo

1. Atualizar a `main`: `git switch main` e `git pull --ff-only`
2. Abrir a branch com `/git-branch`
3. Fazer as mudanças
4. Commitar com `/git-commit`, que separa as mudanças por finalidade, um commit por grupo
5. Enviar com `/git-push`, que faz o push e abre o pull request para a `main` (ou só atualiza o PR, se já existir), e depois volta para a `main`
6. Revisar e fazer o merge do PR no GitHub, depois apagar a branch. Esse passo é do Yuri; as skills não fazem merge nem apagam branches

## Regras

- Não commitar direto na `main`
- Não usar `--force`, `--amend` em commit já enviado nem `--no-verify`
- Uma branch por assunto. Mudança não relacionada vai para outra branch
- A pasta `.claude/` fica fora do git (está no `.gitignore`)
