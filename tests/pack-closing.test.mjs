import test from 'node:test';
import assert from 'node:assert/strict';
import {LEVEL_EXAMS, FINAL_EXAMS, PROJECTS, FORMULAS, GLOSSARY, SCHEDULES, closingMarkdown} from '../content/pack/closing.mjs';
import {LESSON_CONTENT} from '../content/lessons/index.mjs';

test('fechamento do pack: simulados, projetos, formulário, glossário e cronogramas', () => {
  assert.equal(LEVEL_EXAMS.length, 4);
  assert.equal(PROJECTS.length, 4);
  assert.equal(FORMULAS.length, 4);
  assert.ok(FINAL_EXAMS.length >= 2);
  assert.deepEqual(SCHEDULES.map(s => s.track), ['Escola', 'ENEM', 'Vestibular', 'Concurso', 'Faculdade']);
  const questions = [...LEVEL_EXAMS, ...FINAL_EXAMS].flatMap(e => e.questions);
  for (const q of questions) assert.ok(LESSON_CONTENT[q.lesson], `aula inexistente: ${q.lesson}`);
  // Toda questão de simulado aparece entre os exercícios da aula indicada.
  for (const q of questions) assert.ok(LESSON_CONTENT[q.lesson].exercises.some(e => e.statement === q.q), q.q);
  const terms = GLOSSARY.map(([t]) => t);
  assert.equal(new Set(terms).size, terms.length);
  const md = closingMarkdown();
  assert.deepEqual(Object.keys(md), ['simulados', 'projetos', 'formulario', 'glossario', 'cronogramas']);
});
