import {FOUNDATION_GUIDES} from './guides-foundations.mjs';
import {ADVANCED_GUIDES} from './guides-advanced.mjs';
import {LESSON_CONTENT} from './lessons/index.mjs';

// Editorial notes supplement existing resources. Stable curriculum IDs, exercise
// associations and progress are independent from these teaching materials.
const GUIDES = {...FOUNDATION_GUIDES, ...ADVANCED_GUIDES};
export function guideForLesson(topic) {
  const guide = GUIDES[topic.id] ?? guideFromLesson(LESSON_CONTENT[topic.id]);
  if (!guide) throw new Error(`Guia didático ausente: ${topic.id}`);
  return structuredClone(guide);
}

// Aulas escritas já no formato completo (módulos avançados do pack) não têm guia
// curto à parte: ele é montado com o resumo, os passos e o primeiro exemplo da aula.
function guideFromLesson(lesson) {
  if (!lesson) return null;
  const [example] = lesson.examples;
  return {
    summary: lesson.introduction,
    steps: lesson.procedureSteps.map(item => item.step),
    pitfall: `${lesson.mistakes[0].misconception} ${lesson.mistakes[0].correction}`,
    example: {question: example.statement, steps: example.solutionSteps, answer: example.answer},
  };
}
