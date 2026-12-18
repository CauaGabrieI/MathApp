# DESIGN.md · Equação

Sistema visual do app (web e Android). **Direção A · Caderno de estudo (papel e tinta)**, calma, editorial e feita para leitura longa.
Os valores vivem em `design/tokens.json`. `npm run design:build` gera `public/design-tokens.css` e as cores do Android.
Nunca escreva um valor solto no CSS: use sempre a variável `--eq-*`.

## Princípios

1. **Leitura primeiro.** O texto da aula e o enunciado são o centro. Nada decorativo disputa atenção com eles.
2. **Uma ação principal por tela.** Só ela usa a cor de destaque (âmbar). O resto é secundário ou link.
3. **Progresso e próxima tarefa à vista.** O aluno sabe onde está e o que fazer sem procurar.
4. **Proximidade.** O espaço dentro de um grupo é menor que o espaço entre grupos.
5. **Um grid só.** Tudo alinha à mesma margem esquerda da página. Sem cartão dentro de cartão.
6. **Calma.** Movimento curto e discreto; cores pouco saturadas; sem gradientes nem emoji como ícone.

## Cor: 60 · 30 · 10

| Papel | Uso | Claro | Escuro |
| --- | --- | --- | --- |
| Neutro (60%) | fundo, superfícies, texto | `canvas #F7F4EE`, `surface #FFFDF8`, `text #1F2328` | `canvas #17191B`, `surface #202326`, `text #E9E6DF` |
| Secundária (30%) | navegação ativa, seleção, links, progresso | `primary #2F5D62` (petróleo) | `primary #8CC1C4` |
| Destaque (10%) | **só** a ação principal da tela | `accent #9C4A12` (âmbar) | `accent #E6A35C` |

- Estados: `success`, `error`, `warning`, `info`, cada um com seu `-container`. Nunca use cor como único sinal: acompanhe com texto ou ícone.
- Contraste: texto ≥ 4.5:1 em `canvas`, `surface`, `surface-subtle` e `primary-container`; bordas de controle ≥ 3:1. O teste `tests/design-system.test.mjs` confere isso nos dois temas.
- Tema escuro não é a inversão do claro: superfícies sobem de tom (`canvas` → `surface`) em vez de usar sombra.

## Tipografia

Duas famílias, locais (`public/literata.woff2`, `public/inter.woff2`, licença OFL):

- **Literata**, `--eq-font-heading`: títulos e o texto da explicação da aula. Desenhada para leitura longa em tela.
- **Inter**, `--eq-font-body`: interface, rótulos, botões, enunciados e alternativas.

| Token | Tamanho | Uso |
| --- | --- | --- |
| `display-large` | 39px | título de destaque (desktop) |
| `display` | 31px | título da página |
| `headline` | 25px | título de seção, título da aula |
| `title` | 20px | título de cartão/grupo |
| `body` | 16px | texto corrido (mínimo para leitura) |
| `label` | 14px | rótulos, botões, metadados importantes |
| `caption` | 12px | metadado de apoio, **nunca menor que isto** |

- Corpo: 16px, `line-height` 1.5, linha de até **65 caracteres** (`--eq-size-measure: 65ch`).
- Títulos: `line-height` 1.25, peso 600. Sem espaçamento negativo entre letras na Literata.
- Números de progresso usam algarismos tabulares (`font-variant-numeric: tabular-nums`).

## Espaçamento

Somente: **4, 8, 16, 24, 32, 48, 64, 96px** (`--eq-space-1, 2, 4, 6, 8, 12, 16, 24`).

- Dentro de um grupo (rótulo → valor, título → texto): 4–8.
- Entre itens de uma lista: 8.
- Padding de cartão e controles: 16 (celular) / 24 (largo).
- Entre grupos/seções: 32–48. Entre blocos maiores da página: 48–64.
- Margem lateral da página: 16 (celular), 32 (tablet), 48 (desktop).

## Forma e profundidade

- **3 raios:** `sm 8px` (selos, barras, controles pequenos), `md 12px` (botões, campos, cartões, diálogos), `full` (círculos e pílulas).
- **2 sombras:** `card` (quase imperceptível, só no claro) e `dialog` (camadas sobrepostas). Separação normal se faz com borda de 1px ou mudança de superfície.

## Interação e estados

- Área de toque mínima **44×44px** (`--eq-size-touch`); controles principais 48px (`--eq-size-control`).
- Todo componente interativo define: padrão, *hover* (só com mouse), foco visível (anel de 2px em `primary`), pressionado, desabilitado (fundo `surface-subtle`, texto `text-tertiary`, cursor bloqueado) e carregando quando houver espera.
- Botão secundário é contorno (`border-strong`, texto `primary`), nunca preenchido: só a ação principal tem fundo de cor.
- Informação que não se clica (datas, contagens, selos) é texto, sem borda nem fundo de pílula.
- Telas com dados definem: vazio (o que fazer a seguir, alinhado à esquerda), carregando e erro com ação de tentar de novo.

## Movimento

- Durações: `fast 150ms` (cor, pressão), `normal 200ms` (aparecer/sumir), `slow 250ms` (troca de tela, diálogo). Nada acima de 250ms.
- Só opacidade e deslocamento de 4–8px, `ease-out`. Sem molas, saltos, brilhos ou animações infinitas.
- Tudo dentro de `@media (prefers-reduced-motion: no-preference)`.

## Layout

- Celular primeiro. Pontos de quebra: 760px (tablet) e 1190px (desktop com barra lateral).
- Conteúdo de leitura limitado a `--eq-size-measure`; listas e painéis limitados a `--eq-size-content`.
- Aprender: título → painel "Próximo estudo" (progresso + ação principal) → Módulos. Os módulos de Matemática vêm agrupados pelos 4 níveis do pack (título de grupo em `label`, cor secundária); um módulo ainda sem aulas aparece como "Em breve": borda tracejada, fundo `surface-subtle`, sem ação. A partir de 1200px o painel vira coluna lateral fixa de 320px; a partir de 600px mostra a ilustração de capa.
- Número de módulo é um bloco (`radius-sm`); número de aula é um círculo.
- Alinhamento à esquerda por padrão. Centralizar só elementos curtos e isolados (ex.: número grande de um indicador).

## Ícones

- Uma única família: **Phosphor Icons**, peso *regular*. O preenchido (*fill*) só marca o item ativo da navegação.
- Tamanhos: `--eq-size-icon-sm` 16px junto a texto, `--eq-size-icon` 24px em botões e menus, `--eq-size-icon-lg` 32px em destaques.
- Cor herdada do texto (`currentColor`); nada de cor própria no ícone.
- Botão só com ícone sempre tem `aria-label`. Ícone decorativo ao lado de texto leva `aria-hidden="true"`.
- Setas, check, fechar e lupa também são ícones Phosphor, nunca caracteres de texto ou emoji.
- Os SVGs ficam em `public/icons.js`, copiados de `@phosphor-icons/core` (licença MIT).

## Ilustrações e ícone do app

- SVG, formas simples, só com cores dos tokens. Estilo "caderno": contorno de tinta de 2px (`text`) e até duas manchas chapadas claras (`primary-container`, `accent-container`).
- Sem texto dentro das imagens, sem gradiente, sem sombra.
- Capa: mesa com livro, caderno e luminária. Telas vazias: ilustração pequena (até 120px de altura), à esquerda do texto ou acima dele, sempre com `alt=""`/`aria-hidden` quando decorativa.
- Ícone do app: caderno com lápis, sem texto, legível em 48px. Fundo `primary` (#2F5D62), desenho em `surface` (#FFFDF8) e lápis em `accent` escuro (#E6A35C). Fonte única: `public/icon.svg`; dele saem `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (desenho a 80%, fundo sem cantos) e o ícone adaptativo do Android (`android/app/src/main/res/drawable/ic_foreground.xml`, `ic_background.xml`, `ic_monochrome.xml`). O logo do app usa o mesmo `icon.svg`.
- As ilustrações ficam em `public/illustrations.js` (`illustration('desk')`, `illustration('empty')`) e ganham cor pela classe `.eq-illustration`, então mudam com o tema.

## Fórmulas

- Fórmulas em LaTeX são convertidas no build com **KaTeX** para MathML (`scripts/build-apoio.mjs`); o app não carrega biblioteca de matemática.
- Fórmula em destaque fica num bloco próprio (`.apoio-formula`): fundo `surface-subtle`, `radius-sm`, padding 16, rolagem horizontal se não couber em 375px. Fonte 1.1× o corpo.
- Uma **fórmula-chave** por seção pode ser destacada; nunca duas lado a lado.
- No meio do texto e nos enunciados, prefira Unicode simples (x², √2, ≠, ·), legível sem MathML.

## Leis de UX

Navegação primeiro, motivação depois. Toda tela nova ou alterada é conferida contra esta lista.

1. **Hick:** uma ação principal e até 3 secundárias por tela. Escolha em etapas: matéria → módulo → aula → exercício. A tela inicial destaca **uma** sugestão ("Recomendado pra você").
2. **Jakob:** navegação inferior com no máximo 5 itens no celular. "Voltar" sempre no canto superior esquerdo. Trilha de lições e botão de conferir embaixo, como nos apps de estudo conhecidos.
3. **Proximidade:** enunciado, alternativas e botão de conferir ficam juntos (8–16px); grupos diferentes a 32px ou mais. A dica fica colada ao que explica.
4. **Fitts:** botão principal com largura total no celular, altura mínima de 48px, na parte de baixo da tela (zona do polegar). Alvos de pelo menos 44×44px. Ação destrutiva longe da principal (≥ 32px, separada por linha) e sempre como texto ou contorno em `error`.
5. **Miller:** sessões de exercícios em blocos de 5 a 7 questões, com contador. Listas e menus em grupos de até 5. Solução passo a passo em etapas curtas, uma ideia por linha.
6. **Von Restorff:** só o botão principal usa a cor de destaque. No máximo 1 elemento destacado por tela.
7. **Gradiente de meta:** toda sessão mostra "3 de 7" e uma barra. A barra nunca começa vazia (mostra a etapa atual como iniciada). Perto do fim: "Faltam só 2!".
8. **Zeigarnik:** a tela inicial mostra "Continuar de onde parei", as aulas começadas e não concluídas e a sequência de dias, com o dia de hoje pendente até haver estudo.

**Específico de matemática:** acerto com retorno imediato e discreto (cor + ícone + uma linha); erro mostra a resposta certa, uma dica curta primeiro e a resolução completa sob demanda; questões erradas voltam depois na prática e nos cards (repetição espaçada). Quando houver resposta digitada: teclado numérico (`inputmode="decimal"`) e formatos equivalentes aceitos (0,5 = 1/2 = .5).

## Onde o CSS vive

Ordem de carga em `public/index.html`: `design-tokens.css` (gerado de `design/tokens.json`) → `style.css` (base antiga, em redução) → `components.css` → `screens.css`.
Mudanças de interface entram em `screens.css`, um bloco por tela, usando só variáveis `--eq-*`. Ao mudar um CSS, suba a versão `?v=` no `index.html` e no `sw.js` e o `CACHE` do service worker.

## Evite

Gradiente roxo (ou qualquer gradiente decorativo), cartão dentro de cartão, emoji como ícone, tudo centralizado, mais de uma ação em destaque por tela, valores fora dos tokens, texto abaixo de 12px.
