# Como adicionar uma matéria

O app organiza o estudo em **matérias** (Matemática, Física, Química…). Cada matéria aparece como um card na tela inicial, com módulos, aulas, progresso e videoaulas próprios. A Matemática usa um pipeline dedicado, já auditado. As outras matérias usam o construtor genérico de `content/subject-path.mjs`.

## 1. Escreva o currículo em Markdown

Crie `content/subjects/<nome>.md` no mesmo formato de `content/math-curriculum.md`:

```markdown
# Currículo de Física

### [Básico] 01. Cinemática
**Estudar depois de:** Ponto de partida
- [ ] Velocidade média
- [ ] Movimento uniforme

### [Intermediário] 02. Dinâmica
**Estudar depois de:** Cinemática
- [ ] Leis de Newton
- [ ] Força de atrito
```

- O nível é `Básico`, `Intermediário` ou `Avançado`.
- O número (`01.`, `02.`…) define o ID do módulo. **Não renumere** um módulo já publicado.
- `Estudar depois de:` aceita títulos de módulos da mesma matéria, separados por `;`. As dependências são recomendações e não bloqueiam o acesso. Um título que não existe é ignorado.
- Cada `- [ ]` é uma aula. Reordenar ou renomear uma aula mantém o ID dela quando possível (`preserveTopicIds`).

## 2. Registre a matéria

Em `content/subjects/index.mjs`, acrescente:

```js
{
  id: 'fis',                      // 2–16 letras/dígitos; vira o prefixo dos IDs: fis.m01, fis.m01.t01
  title: 'Física',
  description: 'Movimento, energia, ondas e eletricidade, do básico ao avançado.',
  builder: 'markdown',
  curriculumFile: 'content/subjects/fisica.md',
},
```

Os IDs `roadmap`, `stage`, `equacao`, `enemdev` e `enemhub` são reservados. **Nunca mude o `id`** de uma matéria publicada: progresso, backups e cards são gravados com esse prefixo.

## 3. Videoaulas

Os canais ficam em `public/video-topics.js` (`VIDEO_CHANNELS`). Cada canal declara as matérias que atende:

```js
{handle:'canalDeFisica', id:'UC…', name:'Canal de Física', subjects:['fis']},
```

Uma matéria só consulta os próprios canais. Se nenhum canal estiver cadastrado, a aba de vídeo informa que ainda não há aula confirmada, e nenhum canal de Matemática é consultado. A busca usa o título da aula, e o app confere a disponibilidade e o canal no YouTube antes de mostrar o vídeo. Para uma seleção fixa e revisada, como a da Matemática, acrescente os vídeos ao catálogo e rode `npm run videos:curate` (ver `docs/video-curation.md`).

## 4. Compile e confira

```sh
npm run build        # gera public/learning-path.json com a nova matéria (stage.<id>)
npm test
npm run dev          # abra http://localhost:4173 e escolha a matéria na tela inicial
npm run android:prepare
```

## O que a nova matéria ainda não tem

- **Teoria por aula:** a aba Teoria mostra "Conteúdo de teoria ainda não cadastrado". Os guias de aula (`content/lesson-guides.mjs`) e o fluxo de revisão pedagógica (`docs/pedagogy-implementation.md`) ainda são específicos da Matemática.
- **Exercícios:** o banco atual (enem.dev, EnemHub e exercícios autorais) é de Matemática. Uma matéria nova começa sem prática associada.
- **Cards de revisão:** aparecem quando uma aula tem `card`.

Esses pontos não impedem publicar o currículo e acompanhar o progresso. Devem ser preenchidos antes de anunciar a matéria como completa.
