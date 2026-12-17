import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LEVEL_EXAMS, FINAL_EXAMS} from '../content/pack/closing.mjs';
import {startAttempt, answer, goTo, finish, expire, score, remainingMs, activeAttempt, latestCompleted, normalizeAttempts, validateAttempts, mergeAttempts, formatClock, durationLabel} from '../public/simulado-model.js';
import {makeBackup, validateBackup, mergeBackups} from '../public/backup-model.js';
import {parseAppRoute} from '../public/journey-navigation.js';

const catalog = JSON.parse(fs.readFileSync('public/simulados.json', 'utf8'));
const bank = JSON.parse(fs.readFileSync('public/study-bank.json', 'utf8'));
const byId = new Map(bank.map(q => [q.id, q]));

test('o catálogo tem os simulados por nível e os finais, com questões do banco', () => {
  assert.equal(catalog.simulados.filter(s => s.kind === 'level').length, LEVEL_EXAMS.length);
  assert.equal(catalog.simulados.filter(s => s.kind === 'final').length, FINAL_EXAMS.length);
  const all = [...LEVEL_EXAMS, ...FINAL_EXAMS];
  catalog.simulados.forEach((s, i) => {
    assert.equal(s.questionIds.length, all[i].questions.length);
    assert.equal(s.minutes, all[i].minutes);
    s.questionIds.forEach((id, k) => {
      const q = byId.get(id), item = all[i].questions[k];
      assert.ok(q, id);
      assert.equal(q.statement, item.q);
      assert.equal(q.alternatives.find(a => a.letter === q.answer).text, item.a);
    });
  });
});

const sim = catalog.simulados[0], t0 = 1_700_000_000_000, id = 'sim:abcdef123456';

test('tentativa: responde, navega, entrega e calcula a nota', () => {
  let a = startAttempt(sim, t0, id);
  assert.equal(remainingMs(a, t0 + 60_000), sim.minutes * 60_000 - 60_000);
  const [q1, q2] = sim.questionIds.map(x => byId.get(x));
  a = answer(a, q1.id, q1.answer, t0 + 1000);
  a = goTo(a, 1, t0 + 2000);
  a = answer(a, q2.id, q2.answer === 'A' ? 'B' : 'A', t0 + 3000);
  assert.equal(a.position, 1);
  a = finish(a, t0 + 10 * 60_000);
  const r = score(a, byId);
  assert.deepEqual([r.correct, r.answered, r.blank, r.total], [1, 2, sim.questionIds.length - 2, sim.questionIds.length]);
  assert.equal(r.usedMs, 10 * 60_000);
  assert.equal(answer(a, q1.id, 'C', t0 + 11 * 60_000), a, 'entregue não muda');
});

test('o tempo esgotado entrega a tentativa no prazo e bloqueia respostas', () => {
  const a = startAttempt(sim, t0, id), late = t0 + sim.minutes * 60_000 + 5000;
  assert.equal(answer(a, sim.questionIds[0], 'A', late), a);
  const done = expire(a, late);
  assert.equal(done.completedAt, a.deadline);
  assert.equal(done.timedOut, true);
  assert.equal(finish(startAttempt(sim, t0, id), late).timedOut, true);
});

test('em andamento, último resultado e normalização', () => {
  const open = startAttempt(sim, t0 + 5, 'sim:open-000000001'), done = finish(startAttempt(sim, t0, id), t0 + 1000);
  assert.equal(activeAttempt([done, open], sim.id).id, open.id);
  assert.equal(latestCompleted([done, open], sim.id).id, done.id);
  assert.deepEqual(normalizeAttempts([open, {id: 'x'}, null, open]).map(a => a.id), [open.id]);
  assert.throws(() => validateAttempts([{...open, answers: {[sim.questionIds[0]]: 'Z'}}]));
});

test('merge prefere a tentativa entregue', () => {
  const open = startAttempt(sim, t0, id), done = finish(open, t0 + 1000);
  assert.equal(mergeAttempts([open], [done])[0].completedAt, t0 + 1000);
  assert.equal(mergeAttempts([done], [{...open, updatedAt: t0 + 5000}])[0].completedAt, t0 + 1000);
});

test('backup leva os simulados e continua aceitando backups sem eles', () => {
  const done = finish(answer(startAttempt(sim, t0, id), sim.questionIds[0], 'A', t0 + 1), t0 + 1000);
  const state = {records: [], learningEntries: [], learningLastTopicId: null, exams: [], cards: [], simulados: [done]};
  const backup = makeBackup(state, 7);
  assert.equal(backup.simulados.length, 1);
  assert.deepEqual(validateBackup(JSON.parse(JSON.stringify(backup)), 7).simulados, backup.simulados);
  const empty = makeBackup({...state, simulados: []}, 7);
  assert.equal('simulados' in empty, false);
  assert.equal(mergeBackups(empty, backup).simulados.length, 1);
  assert.throws(() => validateBackup({...backup, simulados: [{...done, questionIds: ['../x']}]}, 7));
});

test('rota e formato do relógio', () => {
  assert.equal(parseAppRoute('simulado', null).page, 'simulado');
  assert.equal(formatClock(59 * 60_000 + 1), '59:01');
  assert.equal(formatClock(90 * 60_000), '1:30:00');
  assert.equal(durationLabel(75 * 60_000), '1 h 15 min');
});
