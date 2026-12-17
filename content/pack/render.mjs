// Pack de Matemática: cada módulo é escrito uma vez (content/pack/modules/mNN.mjs)
// e daqui saem os exercícios e cards do app, o texto do documento e o do PDF.
//
// Formato de um módulo:
//   {number, id, title, level, lessons: {chave: lessonId},
//    objectives, theory, examples, mistakes, shortcut, application, summary: markdown
//      (fórmula em destaque numa linha própria entre $$ … $$; no meio do texto, só Unicode),
//    exercises: [q × 20]  (8 fáceis, 7 médios, 5 difíceis, nessa ordem),
//    exam: [q × 5], minitest: [q × 5], cards: [[frente, verso] × 10], review: texto "Se errou"}
//   q = {lesson, skill, kind, level?, style?, q, app?, a, wrong: [[alternativa, por que está errada]], steps: [...], note?}
//     q: enunciado do documento · app: enunciado de múltipla escolha, quando difere · a: resposta
//     note: comentário extra no gabarito do documento (por exemplo, sobre as alternativas)

const LEVELS = {easy: 'EASY', medium: 'MEDIUM', hard: 'HARD'};
const LETTERS = 'ABCDE';

function hash(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }

// Alternativas na ordem em que aparecem (a certa numa posição que varia com o enunciado).
export function options(q) {
  const wrong = q.wrong.map(([choice]) => String(choice));
  const position = hash(q.q) % (wrong.length + 1);
  return [...wrong.slice(0, position), String(q.a), ...wrong.slice(position)];
}

function check(spec) {
  const fail = message => { throw new Error(`Pack, módulo ${spec.number}: ${message}`); };
  if (spec.exercises.length !== 20) fail(`${spec.exercises.length} exercícios (precisa de 20)`);
  const levels = spec.exercises.map(q => q.level);
  if (levels.filter(l => l === 'easy').length !== 8 || levels.filter(l => l === 'medium').length !== 7 || levels.filter(l => l === 'hard').length !== 5) fail('distribuição de níveis diferente de 8/7/5');
  if (spec.exam.length !== 5 || spec.minitest.length !== 5) fail('provas ou miniteste sem 5 questões');
  if (spec.cards.length !== 10) fail('flashcards diferentes de 10');
  for (const q of [...spec.exercises, ...spec.exam, ...spec.minitest]) {
    if (!spec.lessons[q.lesson]) fail(`aula desconhecida "${q.lesson}" em: ${q.q}`);
    const all = options(q);
    if (new Set(all).size !== all.length) fail(`alternativas repetidas em: ${q.q}`);
    if (q.wrong.length < 3 || q.wrong.some(([, why]) => !why)) fail(`faltam distratores comentados em: ${q.q}`);
    if (!q.steps?.length) fail(`falta resolução em: ${q.q}`);
  }
  for (const q of [...spec.exam, ...spec.minitest]) if (q.wrong.length !== 4) fail(`questão de prova precisa de 5 alternativas: ${q.q}`);
}

// ---- app ----
// {lessonId: [exercício no formato de content/review]}; os IDs são dados ao anexar à aula.
export function appExercises(spec) {
  check(spec);
  const out = {};
  const add = (q, level) => {
    const lessonId = spec.lessons[q.lesson];
    const statement = q.app ?? q.q;
    (out[lessonId] ??= []).push({
      skillIds: [q.skill], level: LEVELS[level ?? q.level] ?? 'MEDIUM', kind: q.kind, statement,
      choices: options({...q, q: statement}), correctAnswer: String(q.a), solutionSteps: q.steps,
      feedback: Object.fromEntries(q.wrong.map(([choice, why]) => [String(choice), why])),
    });
  };
  spec.exercises.forEach(q => add(q));
  spec.exam.forEach(q => add(q, q.level ?? 'hard'));
  spec.minitest.forEach(q => add(q, q.level ?? 'medium'));
  return out;
}
export const appCards = spec => spec.cards.map(([question, answer]) => ({question, answer}));

// ---- texto (documento e PDF) ----
const blocks = (text, latex) => text.trim().replace(/^\$\$\n?([\s\S]*?)\n?\$\$$/gm, (_, f) => latex ? '```latex\n' + f.trim() + '\n```' : '$$\n' + f.trim() + '\n$$');
const shift = (text, by) => text.replace(/^(#{1,4}) /gm, (_, h) => '#'.repeat(h.length + by) + ' ');

export function moduleMarkdown(spec, {latex = true, base = 3} = {}) {
  check(spec);
  const h = n => '#'.repeat(base + n - 1) + ' ';
  const body = text => shift(blocks(text, latex), base - 1);
  const choiceList = (q, indent = '') => options(q).map((c, i) => `${indent}- (${LETTERS[i]}) ${c}`).join('\n');
  const letter = q => LETTERS[options(q).indexOf(String(q.a))];
  const group = (title, level) => `${h(2)}${title}\n\n` + spec.exercises.map((q, i) => [q, i]).filter(([q]) => q.level === level).map(([q, i]) => `${i + 1}. ${q.q}`).join('\n');
  const solved = (q, prefix) => `**${prefix}** ${q.steps.join(' ')}${q.note ? ' ' + q.note : ''}`;
  const parts = [
    `${h(1)}1. Objetivos, pré-requisitos e por que este módulo importa\n\n${body(spec.objectives)}`,
    `${h(1)}2. Teoria\n\n${body(spec.theory)}`,
    `${h(1)}3. Exemplos resolvidos\n\n${body(spec.examples)}`,
    `${h(1)}4. Erros comuns\n\n${body(spec.mistakes)}`,
    `${h(1)}5. Atalho\n\n${body(spec.shortcut)}`,
    `${h(1)}6. Aplicação no mundo real\n\n${body(spec.application)}`,
    `${h(1)}7. Exercícios\n\n${group('Fáceis', 'easy')}\n\n${group('Médios', 'medium')}\n\n${group('Difíceis', 'hard')}`,
    `${h(1)}8. Questões no estilo de provas\n\nQuestões originais, escritas para este pack no estilo de cada tipo de prova.\n\n` +
      spec.exam.map((q, i) => `**Questão ${i + 1} (estilo ${q.style}).** ${q.q}\n\n${choiceList(q)}`).join('\n\n'),
    `${h(1)}9. Gabarito comentado\n\n${h(2)}Exercícios\n\n` +
      spec.exercises.map((q, i) => `${i + 1}. ${solved(q, q.a + '.')}`).join('\n') +
      `\n\n${h(2)}Questões no estilo de provas\n\n` + spec.exam.map((q, i) => `${i + 1}. ${solved(q, `(${letter(q)}) ${q.a}.`)}`).join('\n'),
    `${h(1)}10. Resumo do módulo\n\n${body(spec.summary)}`,
    `${h(1)}11. Flashcards\n\nNo app, estes 10 cards entram no baralho de revisão quando você conclui o módulo ${spec.number}.\n\n| Frente | Verso |\n| --- | --- |\n` +
      spec.cards.map(([f, v]) => `| ${cell(f)} | ${cell(v)} |`).join('\n'),
    `${h(1)}12. Miniteste\n\n` + spec.minitest.map((q, i) => `${i + 1}. ${q.q}\n${choiceList(q, '    ')}`).join('\n') +
      `\n\n**Respostas.**\n\n` + spec.minitest.map((q, i) => `${i + 1}. ${solved(q, `(${letter(q)}) ${q.a}.`)}`).join('\n') +
      `\n\n**Se errou:** ${spec.review}`,
  ];
  return parts;
}

// Barra vertical dentro de célula de tabela (módulo, |x|) precisa de escape.
const cell = text => text.replace(/\|/g, '\\|');

export const moduleHeading = spec => `Módulo ${spec.number} · ${spec.title}`;
