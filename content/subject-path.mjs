// Generic builder for subjects other than Mathematics.
//
// Markdown format (same conventions as content/math-curriculum.md):
//
//   # Currículo de Física                      (title, ignored)
//   ### [Básico] 01. Cinemática                (level, source number, module title)
//   **Estudar depois de:** Ponto de partida    (optional; module titles separated by ";")
//   - [ ] Velocidade média                     (one lesson per item)
//
// IDs are stable: they derive from the source number and, for lessons, keep the
// previous ID of a lesson with the same title (see preserveTopicIds).
import {preserveTopicIds} from '../scripts/import-curriculum.mjs';

const LEVELS = ['Básico', 'Intermediário', 'Avançado'];

export function parseSubjectMarkdown(markdown, subjectId = 'matéria') {
  const modules = [];
  let current;
  for (const line of String(markdown).replaceAll('\r\n', '\n').split('\n')) {
    const heading = line.match(/^###\s+\[(Básico|Intermediário|Avançado)\]\s+(\d{1,2})\.\s+(.+?)\s*$/u);
    if (heading) {
      current = {sourceNumber: Number(heading[2]), title: heading[3], level: heading[1], studyAfter: [], topics: []};
      modules.push(current);
      continue;
    }
    if (/^###\s/.test(line)) throw new Error(`${subjectId}: cabeçalho de módulo inválido: ${line}`);
    if (!current) continue;
    const studyAfter = line.match(/^\*\*Estudar depois de:\*\*\s*(.+)$/u);
    if (studyAfter) { current.studyAfter = studyAfter[1].split(';').map(item => item.trim()).filter(Boolean); continue; }
    const topic = line.match(/^\s*-\s+\[[ xX]\]\s+(.+?)\s*$/u);
    if (topic) current.topics.push(topic[1]);
  }
  if (!modules.length) throw new Error(`${subjectId}: nenhum módulo encontrado.`);
  const numbers = new Set();
  for (const module of modules) {
    if (numbers.has(module.sourceNumber) || module.sourceNumber < 1) throw new Error(`${subjectId}: número de módulo repetido ou inválido (${module.sourceNumber}).`);
    numbers.add(module.sourceNumber);
    if (!module.topics.length) throw new Error(`${subjectId}: módulo ${module.sourceNumber} sem aulas.`);
  }
  return modules;
}

const pad = number => String(number).padStart(2, '0');
const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/**
 * @param {{id:string,title:string,description?:string}} subject
 * @param {string} markdown
 * @param {{order:number, previous?:object}} options previous = last public/learning-path.json
 * @returns {{stage:object, modules:object[]}} in the learning-path (schemaVersion 2) shape
 */
export function createSubjectPath(subject, markdown, {order, previous = null}) {
  const source = parseSubjectMarkdown(markdown, subject.id);
  const moduleId = number => `${subject.id}.m${pad(number)}`;
  const byTitle = new Map(source.map(module => [module.title.toLowerCase(), moduleId(module.sourceNumber)]));
  const previousModules = new Map((previous?.modules ?? []).filter(module => module.id.startsWith(subject.id + '.')).map(module => [module.id, module]));
  const modules = source.map(module => {
    const id = moduleId(module.sourceNumber);
    const prerequisiteIds = [...new Set(module.studyAfter.map(title => byTitle.get(title.toLowerCase())).filter(prerequisite => prerequisite && prerequisite !== id))];
    const topics = preserveTopicIds(module.topics, previousModules.get(id)?.topics ?? [], id);
    return {
      id, title: module.title, level: module.level, order: module.sourceNumber, sourceNumber: module.sourceNumber,
      subjectId: subject.id, branchId: null, prerequisiteIds, sourceStudyAfter: module.studyAfter.join('; '),
      topics, displayOrder: topics.map(topic => topic.order),
      description: `${module.level} · ${count(topics.length, 'aula', 'aulas')} de ${subject.title}.`,
      historicalQuestionIds: [],
      lessons: topics.map(topic => ({
        id: topic.id, moduleId: id, title: topic.title, order: topic.order, displayOrder: topic.order,
        prerequisiteIds: [], contentVersion: 1, reviewStatus: 'legacy_pending_review',
        resources: [], questionIds: [], legacyIds: [], card: null,
        videoTopic: 'general', videoTerms: topic.title, guide: null,
      })),
    };
  });
  for (const module of modules) if (!LEVELS.includes(module.level)) throw new Error(`${subject.id}: nível inválido.`);
  const lessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const stage = {
    id: 'stage.' + subject.id, subjectId: subject.id, title: subject.title,
    description: subject.description ?? `Estude ${count(modules.length, 'módulo', 'módulos')} e ${count(lessons, 'aula', 'aulas')} no seu ritmo.`,
    order, moduleIds: modules.map(module => module.id),
  };
  return {stage, modules};
}

// Adds the generic subjects to the Mathematics learning path, after its stage(s).
export function mergeSubjectPaths(path, extras) {
  const stages = [...path.stages];
  const modules = [...path.modules];
  for (const {stage, modules: extra} of extras) {
    if (stages.some(item => item.id === stage.id)) throw new Error(`Matéria repetida: ${stage.id}`);
    stages.push({...stage, order: stages.length + 1});
    modules.push(...extra);
  }
  return {...path, stages, modules};
}
