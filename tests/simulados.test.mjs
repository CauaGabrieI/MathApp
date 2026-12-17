import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {startAttempt, answer, goTo, finish, expire, score, remainingMs, activeAttempt, latestCompleted, normalizeAttempts, validateAttempts, mergeAttempts, formatClock, durationLabel, poolFor, pickQuestions} from '../public/simulado-model.js';
import {makeBackup, validateBackup, mergeBackups} from '../public/backup-model.js';
import {parseAppRoute} from '../public/journey-navigation.js';
import {LESSON_CONTENT} from '../content/lessons/index.mjs';
import {LEVEL_EXAMS, FINAL_EXAMS} from '../content/pack/closing.mjs';

const catalog = JSON.parse(fs.readFileSync('public/simulados.json', 'utf8'));
const roadmap = JSON.parse(fs.readFileSync('public/learning-path.json', 'utf8'));
const bank = [...JSON.parse(fs.readFileSync('public/study-bank.json', 'utf8')), ...JSON.parse(fs.readFileSync('public/bank.json', 'utf8'))];
const byId = new Map(bank.map(q => [q.id, q]));
const seeded = (seed = 7) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

test('os exercícios do app vêm só das aulas e do ENEM: o pack (PDF) fica de apoio', () => {
  // Uma questão do pack tem enunciado e as mesmas 5 alternativas; enunciados genéricos podem coincidir.
  const key = (statement, choices) => statement + '|' + [...choices].map(String).sort().join('|');
  const pack = new Set([...LEVEL_EXAMS, ...FINAL_EXAMS].flatMap(e => e.questions.map(q => key(q.q, [q.a, ...q.wrong.map(([c]) => c)]))));
  const copies = Object.values(LESSON_CONTENT).flatMap(l => l.exercises).filter(e => pack.has(key(e.statement, e.choices)));
  assert.deepEqual(copies.map(e => e.id), []);
});

test('o catálogo cobre os 4 níveis e 2 finais, com módulos da trilha', () => {
  assert.deepEqual(catalog.simulados.map(s => s.kind), ['level', 'level', 'level', 'level', 'final', 'final']);
  const ids = new Set(roadmap.modules.map(m => m.id));
  for (const s of catalog.simulados) {
    assert.ok(s.moduleIds.length && s.moduleIds.every(id => ids.has(id)), s.id);
    assert.ok(s.count > 0 && s.minutes > 0);
  }
});

test('cada simulado sorteia questões do banco e do ENEM, sem repetir e espalhadas pelos módulos', () => {
  for (const s of catalog.simulados) {
    const pool = poolFor(s, roadmap, byId), ids = pickQuestions(s, pool, new Set(), seeded());
    assert.equal(ids.length, s.count, s.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.every(id => byId.has(id)));
    const enem = ids.filter(id => !id.startsWith('equacao:')).length, enemPool = pool.filter(c => c.source === 'enem').length;
    if (enemPool >= s.count) assert.equal(enem, Math.round(s.count * s.enemShare), s.id);
    const modules = new Set(ids.map(id => pool.find(c => c.id === id).moduleId));
    assert.ok(modules.size >= Math.min(s.moduleIds.length, s.count) / 2, `${s.id} concentrado em poucos módulos`);
  }
});

test('nova tentativa evita questões já usadas quando há outras', () => {
  const s = catalog.simulados[0], pool = poolFor(s, roadmap, byId);
  const first = pickQuestions(s, pool, new Set(), seeded(1)), second = pickQuestions(s, pool, new Set(first), seeded(2));
  assert.equal(second.filter(id => first.includes(id)).length, 0);
});

const sim = catalog.simulados[0], t0 = 1_700_000_000_000, id = 'sim:abcdef123456';
const ids = pickQuestions(sim, poolFor(sim, roadmap, byId), new Set(), seeded());

test('tentativa: responde, navega, entrega e calcula a nota', () => {
  let a = startAttempt(sim, t0, id, ids);
  assert.equal(remainingMs(a, t0 + 60_000), sim.minutes * 60_000 - 60_000);
  const [q1, q2] = ids.map(x => byId.get(x));
  a = answer(a, q1.id, q1.answer, t0 + 1000);
  a = goTo(a, 1, t0 + 2000);
  a = answer(a, q2.id, q2.answer === 'A' ? 'B' : 'A', t0 + 3000);
  assert.equal(a.position, 1);
  a = finish(a, t0 + 10 * 60_000);
  const r = score(a, byId);
  assert.deepEqual([r.correct, r.answered, r.blank, r.total], [1, 2, ids.length - 2, ids.length]);
  assert.equal(r.usedMs, 10 * 60_000);
  assert.equal(answer(a, q1.id, 'C', t0 + 11 * 60_000), a, 'entregue não muda');
});

test('o tempo esgotado entrega a tentativa no prazo e bloqueia respostas', () => {
  const a = startAttempt(sim, t0, id, ids), late = t0 + sim.minutes * 60_000 + 5000;
  assert.equal(answer(a, ids[0], 'A', late), a);
  const done = expire(a, late);
  assert.equal(done.completedAt, a.deadline);
  assert.equal(done.timedOut, true);
});

test('em andamento, último resultado e normalização', () => {
  const open = startAttempt(sim, t0 + 5, 'sim:open-000000001', ids), done = finish(startAttempt(sim, t0, id, ids), t0 + 1000);
  assert.equal(activeAttempt([done, open], sim.id).id, open.id);
  assert.equal(latestCompleted([done, open], sim.id).id, done.id);
  assert.deepEqual(normalizeAttempts([open, {id: 'x'}, null, open]).map(a => a.id), [open.id]);
  assert.throws(() => validateAttempts([{...open, answers: {[ids[0]]: 'Z'}}]));
});

test('merge prefere a tentativa entregue', () => {
  const open = startAttempt(sim, t0, id, ids), done = finish(open, t0 + 1000);
  assert.equal(mergeAttempts([open], [done])[0].completedAt, t0 + 1000);
  assert.equal(mergeAttempts([done], [{...open, updatedAt: t0 + 5000}])[0].completedAt, t0 + 1000);
});

test('backup leva os simulados e continua aceitando backups sem eles', () => {
  const done = finish(answer(startAttempt(sim, t0, id, ids), ids[0], 'A', t0 + 1), t0 + 1000);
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
