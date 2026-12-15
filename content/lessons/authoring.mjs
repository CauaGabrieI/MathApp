// Compact authoring format for published lessons.
// Every lesson goes through validateLessonCandidate (content/lesson-schema.mjs)
// at build time and in the tests; numeric answers are computed with the
// helpers below instead of typed by hand.
import {lessonPrerequisites, lessonDisplayOrder} from '../pedagogy-policy.mjs';

const pad = n => String(n).padStart(2, '0');

export const REFERENCES = [
  {title: 'Base Nacional Comum Curricular (BNCC) — Matemática', url: 'https://basenacionalcomum.mec.gov.br/'},
  {title: 'Portal da Matemática OBMEP — videoaulas e exercícios por assunto', url: 'https://portaldaobmep.impa.br/'},
];

// ---- number formatting (pt-BR, decimal comma, space as thousands separator) ----
export function num(value, decimals) {
  if (!Number.isFinite(value)) throw new Error(`Número inválido: ${value}`);
  let fixed = decimals === undefined ? String(Number(value.toFixed(10))) : value.toFixed(decimals);
  if (fixed.includes('e')) throw new Error(`Use notação científica explícita para ${value}`);
  const negative = fixed.startsWith('-');
  if (negative) fixed = fixed.slice(1);
  let [whole, fraction] = fixed.split('.');
  if (whole.length > 3) whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${negative ? '−' : ''}${whole}${fraction ? ',' + fraction : ''}`;
}
export const money = (value, decimals = 2) => `R$ ${num(value, decimals)}`;
export const pct = (value, decimals) => `${num(value, decimals)}%`;
export function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
export const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
// Irreducible fraction text: frac(6, 8) → "3/4"; frac(8, 4) → "2".
export function frac(n, d) {
  if (!d) throw new Error('Denominador zero');
  const g = gcd(n, d), sign = (n < 0) !== (d < 0) && n !== 0 ? '−' : '';
  const a = Math.abs(n) / g, b = Math.abs(d) / g;
  return b === 1 ? `${sign}${a}` : `${sign}${a}/${b}`;
}
export const factorial = n => n <= 1 ? 1 : n * factorial(n - 1);
export const comb = (n, k) => factorial(n) / (factorial(k) * factorial(n - k));
export const arr = (n, k) => factorial(n) / factorial(n - k);
export const round = (value, decimals = 2) => Number(value.toFixed(decimals));

// ---- multiple choice ----
// mc(level, kind, skill, statement, answer, [[wrong, feedback], ...], steps)
export function mc(level, kind, skill, statement, answer, wrong, steps) {
  return {level, kind, skillIds: Array.isArray(skill) ? skill : [skill], statement, answer: String(answer),
    wrong: wrong.map(([choice, feedback]) => [String(choice), feedback]), steps};
}
function hash(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }
function exercise(lessonId, version, number, item, prerequisiteIds) {
  const id = `equacao:${lessonId}:v${version}:${pad(number)}`;
  const wrong = item.wrong.map(([choice]) => choice);
  const position = hash(id) % (wrong.length + 1);
  const choices = [...wrong.slice(0, position), item.answer, ...wrong.slice(position)];
  return {
    id, skillIds: item.skillIds, level: item.level, kind: item.kind, statement: item.statement,
    choices, correctAnswer: item.answer, solutionSteps: item.steps,
    distractorFeedback: Object.fromEntries(item.wrong), prerequisiteIds, reviewStatus: 'published',
  };
}

// ---- lesson ----
// lesson(moduleNumber, topicNumber, {title, objective, diagnostic:[q,a,why], intro,
//   concepts:[[title,text]], steps:[[step,why]], examples:[[title,kind,statement,[steps],answer]],
//   mistakes:[[misconception,correction]], summary:[...], checks:[[q,a]], links:[[ref,reason]],
//   exercises:[mc(...)]})
export function lesson(moduleNumber, topicNumber, data) {
  const moduleId = `math.m${pad(moduleNumber)}`, id = `${moduleId}.t${pad(topicNumber)}`;
  const version = data.contentVersion ?? 1;
  const module = {id: moduleId, order: moduleNumber}, topic = {order: topicNumber};
  const prerequisiteIds = lessonPrerequisites(module, topic);
  const ref = value => typeof value === 'number' ? `${moduleId}.t${pad(value)}` : value.startsWith('math.') ? value : `math.${value}`;
  return {
    id, title: data.title, moduleId, order: topicNumber,
    displayOrder: lessonDisplayOrder(module, topic), contentVersion: version,
    objective: data.objective, prerequisiteIds,
    diagnostic: {question: data.diagnostic[0], answer: data.diagnostic[1], explanation: data.diagnostic[2]},
    introduction: data.intro,
    concepts: data.concepts.map(([title, text]) => ({title, text})),
    procedureSteps: data.steps.map(([step, why]) => ({step, why})),
    examples: data.examples.map(([title, kind, statement, solutionSteps, answer], index) => ({
      id: `${id}.ex${pad(index + 1)}`, title, kind, statement, solutionSteps, answer: String(answer)})),
    mistakes: data.mistakes.map(([misconception, correction]) => ({misconception, correction})),
    summary: data.summary,
    checks: (data.checks ?? []).map(([question, answer]) => ({question, answer: String(answer)})),
    connections: (data.links ?? []).map(([target, reason]) => ({lessonId: ref(target), reason})),
    references: (data.references ?? REFERENCES).map(reference => ({...reference})),
    exercises: data.exercises.map((item, index) => exercise(id, version, index + 1, item, prerequisiteIds)),
    reviewStatus: 'published',
  };
}
export const byId = lessons => Object.fromEntries(lessons.map(item => [item.id, item]));
