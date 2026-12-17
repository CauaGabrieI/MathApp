// Catálogo dos simulados do app: as questões do fechamento do pack,
// resolvidas para os ids do banco de estudo (public/study-bank.json).
import {LEVEL_EXAMS, FINAL_EXAMS} from './closing.mjs';

export function simuladoCatalog(bank) {
  const byLesson = new Map();
  for (const q of bank) {
    const lesson = /^equacao:([^:]+):/.exec(q.id)?.[1];
    if (lesson) (byLesson.get(lesson) ?? byLesson.set(lesson, []).get(lesson)).push(q);
  }
  const resolve = item => {
    // Mesmo enunciado pode existir em outro exercício da aula: confere também a resposta
    // e fica com o último, que é o do fechamento (entra depois dos exercícios do módulo).
    const hits = (byLesson.get(item.lesson) ?? []).filter(q => q.statement.trim() === item.q.trim()
      && q.alternatives.find(a => a.letter === q.answer)?.text === item.a).slice(-1);
    if (hits.length !== 1) throw new Error(`Simulado: questão não encontrada no banco (${hits.length}): ${item.q}`);
    return hits[0].id;
  };
  const levels = LEVEL_EXAMS.map((exam, i) => ({
    id: `simulado.n${i + 1}`, kind: 'level', title: exam.level, subtitle: `Módulos ${exam.modules}`,
    minutes: exam.minutes, questionIds: exam.questions.map(resolve),
  }));
  const finals = FINAL_EXAMS.map((exam, i) => {
    const [title, subtitle] = exam.title.split(' · ');
    return {id: `simulado.final-${'abcdefgh'[i]}`, kind: 'final', title, subtitle: subtitle ? subtitle[0].toUpperCase() + subtitle.slice(1) : '', minutes: exam.minutes, questionIds: exam.questions.map(resolve)};
  });
  const simulados = [...levels, ...finals];
  for (const s of simulados) if (new Set(s.questionIds).size !== s.questionIds.length) throw new Error(`Simulado com questão repetida: ${s.id}`);
  return {version: 1, simulados};
}
