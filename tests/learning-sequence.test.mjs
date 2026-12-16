import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LESSON_CONTENT} from '../content/lessons/index.mjs';
import {validateLessonCandidate} from '../content/lesson-schema.mjs';
import {MODULE_SEQUENCE, LESSON_SEQUENCE} from '../content/pedagogy-policy.mjs';

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const path = read('public/learning-path.json');
const studyBank = new Map(read('public/study-bank.json').map(question => [question.id, question]));
const math = path.stages.find(stage => stage.id === 'stage.math');
const modules = new Map(path.modules.map(module => [module.id, module]));
const studyOrder = math.moduleIds.flatMap(id => [...modules.get(id).lessons].sort((a, b) => a.displayOrder - b.displayOrder).map(lesson => lesson.id));
const position = new Map(studyOrder.map((id, index) => [id, index]));

test('a ordem de estudo nunca pede um conteúdo que só aparece depois', () => {
  assert.deepEqual(math.moduleIds, MODULE_SEQUENCE.map(n => `math.m${String(n).padStart(2, '0')}`));
  for (const module of path.modules) {
    for (const required of module.prerequisiteIds) assert.ok(math.moduleIds.indexOf(required) < math.moduleIds.indexOf(module.id), `${module.id} depende de ${required}`);
    for (const lesson of module.lessons) for (const required of lesson.prerequisiteIds) {
      assert.ok(position.has(required), `${lesson.id}: pré-requisito inexistente ${required}`);
      assert.ok(position.get(required) < position.get(lesson.id), `${lesson.id} aparece antes de ${required}`);
    }
  }
});

test('cada sequência de aulas cobre o módulo inteiro, sem repetir', () => {
  for (const [moduleId, sequence] of Object.entries(LESSON_SEQUENCE)) {
    const module = modules.get(moduleId);
    assert.deepEqual([...sequence].sort((a, b) => a - b), module.lessons.map(lesson => lesson.order), moduleId);
  }
  for (const module of path.modules) assert.deepEqual(module.lessons.map(lesson => lesson.displayOrder).sort((a, b) => a - b), module.lessons.map((_, i) => i + 1), module.id);
});

test('nenhuma aula antiga perdeu o ID (progresso e backups continuam válidos)', () => {
  const original = [10, 8, 9, 8, 7, 9, 8, 9, 8, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 7, 7, 8, 7, 7];
  original.forEach((count, index) => {
    for (let topic = 1; topic <= count; topic++) {
      const id = `math.m${String(index + 1).padStart(2, '0')}.t${String(topic).padStart(2, '0')}`;
      assert.ok(position.has(id), `ID ausente: ${id}`);
    }
  });
  assert.equal(studyOrder.length, new Set(studyOrder).size);
});

test('toda aula publicada tem teoria completa e pelo menos 6 exercícios válidos no banco', () => {
  const known = new Set(studyOrder);
  for (const content of Object.values(LESSON_CONTENT)) {
    assert.equal(validateLessonCandidate(content, known), true);
    assert.equal(content.reviewStatus, 'published', content.id);
    assert.ok(content.exercises.length >= 6, `${content.id}: ${content.exercises.length} exercícios`);
    assert.ok(content.diagnostic?.question && content.diagnostic?.answer, `${content.id}: diagnóstico`);
    assert.ok(content.concepts.length >= 2 && content.procedureSteps.length >= 2 && content.mistakes.length >= 2, content.id);
    const levels = new Set(content.exercises.map(exercise => exercise.level));
    assert.ok(levels.has('EASY') && levels.has('MEDIUM') && levels.has('HARD'), `${content.id}: níveis ${[...levels]}`);
    const lesson = modules.get(content.id.split('.t')[0]).lessons.find(row => row.id === content.id);
    assert.ok(lesson.theory, `${content.id}: teoria não publicada`);
    for (const exercise of content.exercises) {
      const question = studyBank.get(exercise.id);
      assert.ok(question, `${exercise.id} fora do banco`);
      assert.ok(lesson.questionIds.includes(exercise.id), `${exercise.id} fora da aula`);
      assert.equal(question.alternatives.find(alternative => alternative.letter === question.answer).text, exercise.correctAnswer);
      assert.ok(exercise.solutionSteps.every(step => typeof step === 'string' && step.trim()), exercise.id);
    }
  }
});

test('o gabarito não fica sempre na mesma letra', () => {
  for (const content of Object.values(LESSON_CONTENT)) {
    if (!content.exercises[0].id.includes(':v1:')) continue;
    const positions = new Set(content.exercises.map(exercise => exercise.choices.indexOf(exercise.correctAnswer)));
    assert.ok(positions.size >= 2, `${content.id}: gabarito sempre na posição ${[...positions]}`);
  }
});
