#!/usr/bin/env node
/*
 * Gera a auditoria pedagógica do caminho publicado.
 * Entradas: public/learning-path.json (gerado por npm run build) e content/lessons.
 * Saídas: docs/content-audit-current.{json,md} e docs/pedagogy-review-status.md.
 * Não altera conteúdo nem public/; a fotografia inicial fica em content-audit-baseline.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {LESSON_CONTENT} from '../content/lessons/index.mjs';
import {isPublished} from '../content/pedagogy-policy.mjs';
import {validateLessonCandidate} from '../content/lesson-schema.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = async relative => JSON.parse(await fs.readFile(path.join(ROOT, relative), 'utf8'));
const write = (relative, value) => fs.writeFile(path.join(ROOT, relative), value, 'utf8');
const md = value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');

const learningPath = await readJson('public/learning-path.json');
const baseline = await readJson('docs/content-audit-baseline.json');
const modules = [...learningPath.modules].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
const knownIds = new Set(modules.flatMap(module => module.lessons.map(lesson => lesson.id)));
const check = content => {
  if (!content) return ['sem conteúdo autoral'];
  try { validateLessonCandidate(content, knownIds); return []; } catch (error) { return [error.message]; }
};

const lessons = modules.flatMap(module => [...module.lessons]
  .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
  .map(lesson => {
    const content = LESSON_CONTENT[lesson.id];
    const published = Boolean(content && isPublished(content));
    const problems = check(content);
    const exercises = content?.exercises ?? [];
    const levels = Object.fromEntries(['EASY', 'MEDIUM', 'HARD'].map(level => [level, exercises.filter(item => item.level === level).length]));
    return {
      id: lesson.id,
      moduleId: module.id,
      moduleTitle: module.title,
      title: lesson.title,
      displayOrder: lesson.displayOrder,
      prerequisiteIds: lesson.prerequisiteIds ?? [],
      published,
      exampleCount: content?.examples?.length ?? 0,
      exerciseCount: exercises.length,
      levels,
      questionCount: lesson.questionIds?.length ?? 0,
      problems,
    };
  }));

const published = lessons.filter(lesson => lesson.published);
const counts = {
  modules: modules.length,
  lessons: lessons.length,
  baselineLessons: baseline.counts?.lessons ?? baseline.lessons?.length ?? null,
  publishedLessons: published.length,
  pendingLessons: lessons.length - published.length,
  workedExamples: lessons.reduce((sum, lesson) => sum + lesson.exampleCount, 0),
  originalExercises: lessons.reduce((sum, lesson) => sum + lesson.exerciseCount, 0),
  lessonsWithProblems: lessons.filter(lesson => lesson.problems.length).length,
  lessonsWithoutQuestions: lessons.filter(lesson => !lesson.questionCount).length,
};

await write('docs/content-audit-current.json', `${JSON.stringify({
  auditVersion: 3,
  generatedFrom: ['public/learning-path.json', 'content/lessons/index.mjs'],
  publication: 'direct: published lessons pass validateLessonCandidate on every build',
  counts,
  modules: modules.map(module => ({id: module.id, title: module.title, displayOrder: module.displayOrder, lessonIds: module.lessons.map(lesson => lesson.id)})),
  lessons,
}, null, 2)}\n`);

const rows = lessons.map(lesson => `| ${lesson.id} | ${md(lesson.title)} | ${lesson.published ? 'publicada' : 'pendente'} | ${lesson.exampleCount} | ${lesson.exerciseCount} (${lesson.levels.EASY}/${lesson.levels.MEDIUM}/${lesson.levels.HARD}) | ${lesson.questionCount} | ${lesson.problems.length ? md(lesson.problems.join('; ')) : '—'} |`);
await write('docs/content-audit-current.md', [
  '# Auditoria de conteúdo · estado atual',
  '',
  `Gerado por \`node scripts/pedagogy-status.mjs\` a partir do caminho publicado. Linha de base inicial: \`content-audit-baseline\` (${counts.baselineLessons} aulas).`,
  '',
  `${counts.modules} módulos, ${counts.lessons} aulas, ${counts.publishedLessons} publicadas, ${counts.workedExamples} exemplos resolvidos e ${counts.originalExercises} exercícios autorais.`,
  '',
  'Ordem: a sequência exibida no app. Exercícios: total (fáceis/médios/difíceis). Questões: total na aula, incluindo acervo antigo e ENEM.',
  '',
  '| Aula | Título | Estado | Exemplos | Exercícios | Questões | Problemas |',
  '| --- | --- | --- | --- | --- | --- | --- |',
  ...rows,
  '',
].join('\n'));

await write('docs/pedagogy-review-status.md', [
  '# Status da revisão pedagógica',
  '',
  '## Estado atual',
  '',
  `O caminho de Matemática tem **${counts.lessons} aulas em ${counts.modules} módulos**. **${counts.publishedLessons}** têm conteúdo autoral publicado: objetivo, pergunta de partida, explicação, passos com o porquê, dois exemplos resolvidos, erros comuns, resumo, checagens, conexões e seis exercícios (dois fáceis, dois médios e dois difíceis) com resolução e explicação de cada alternativa errada.`,
  '',
  `No total são **${counts.workedExamples} exemplos resolvidos** e **${counts.originalExercises} exercícios autorais**. Aulas com problema de validação: **${counts.lessonsWithProblems}**. Aulas sem nenhuma questão: **${counts.lessonsWithoutQuestions}**.`,
  '',
  '## Publicação',
  '',
  'A publicação é direta: não há trava de aprovação humana. Todo build roda `validateLessonCandidate`, que recusa aula incompleta, alternativas repetidas ou numericamente equivalentes, distratores sem explicação, poucos tipos de exemplo ou de exercício e conexões para aulas inexistentes. Os testes conferem banco de questões, gabaritos e a sequência de pré-requisitos.',
  '',
  '## Sequência',
  '',
  'A ordem dos módulos e das aulas está em `MODULE_SEQUENCE` e `LESSON_SEQUENCE` (`content/pedagogy-policy.mjs`). Os pré-requisitos são recomendações e nunca apontam para uma aula exibida depois (`tests/learning-sequence.test.mjs`). Os IDs não mudam, então progresso e backups antigos continuam válidos.',
  '',
  '## Limites',
  '',
  '- As respostas foram conferidas uma a uma durante a escrita, e as numéricas mais delicadas foram recalculadas por código. Ainda assim, vale revisão de um professor antes de uso escolar formal.',
  '- Os vídeos são escolhidos automaticamente pelo título; veja `docs/video-curation-report.md`.',
  '- O inventário por aula está em `docs/content-audit-current.md` e `.json`.',
  '',
].join('\n'));

console.log(JSON.stringify(counts));
