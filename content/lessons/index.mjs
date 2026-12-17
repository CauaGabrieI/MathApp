// All published lesson content, keyed by lesson ID. New modules are added here.
import {MODULE01_LESSONS} from '../review/module01.mjs';
import {M01_NEW_LESSONS} from './m01.mjs';
import {M02_LESSONS} from './m02.mjs';
import {M03_LESSONS} from './m03.mjs';
import {M04_LESSONS} from './m04.mjs';
import {M05_LESSONS} from './m05.mjs';
import {M06_LESSONS} from './m06.mjs';
import {M08_LESSONS} from './m08.mjs';
import {M09_LESSONS} from './m09.mjs';
import {M07_LESSONS} from './m07.mjs';
import {M10_LESSONS} from './m10.mjs';
import {M12_LESSONS} from './m12.mjs';
import {M11_LESSONS} from './m11.mjs';
import {M13_LESSONS} from './m13.mjs';
import {M14_LESSONS} from './m14.mjs';
import {M15_LESSONS} from './m15.mjs';
import {M16_LESSONS} from './m16.mjs';
import {M17_LESSONS} from './m17.mjs';
import {M18_LESSONS} from './m18.mjs';
import {M19_LESSONS} from './m19.mjs';
import {M20_LESSONS} from './m20.mjs';
import {M23_LESSONS} from './m23.mjs';
import {M21_LESSONS} from './m21.mjs';
import {M22_LESSONS} from './m22.mjs';
import {M24_LESSONS} from './m24.mjs';
import {M25_LESSONS} from './m25.mjs';
import {M34_LESSONS} from './m34.mjs';
import {M35_LESSONS} from './m35.mjs';
import {M36_LESSONS} from './m36.mjs';
import {M37_LESSONS} from './m37.mjs';
import {M38_LESSONS} from './m38.mjs';
import {M39_LESSONS} from './m39.mjs';
import {M40_LESSONS} from './m40.mjs';
import {M41_LESSONS} from './m41.mjs';
import {M42_LESSONS} from './m42.mjs';
import {M43_LESSONS} from './m43.mjs';
import {PACK_EXERCISES} from '../pack/index.mjs';

const BASE_CONTENT = {
  ...MODULE01_LESSONS,
  ...M01_NEW_LESSONS,
  ...M04_LESSONS,
  ...M02_LESSONS,
  ...M03_LESSONS,
  ...M05_LESSONS,
  ...M06_LESSONS,
  ...M08_LESSONS,
  ...M09_LESSONS,
  ...M07_LESSONS,
  ...M10_LESSONS,
  ...M12_LESSONS,
  ...M11_LESSONS,
  ...M13_LESSONS,
  ...M14_LESSONS,
  ...M15_LESSONS,
  ...M16_LESSONS,
  ...M17_LESSONS,
  ...M18_LESSONS,
  ...M19_LESSONS,
  ...M20_LESSONS,
  ...M23_LESSONS,
  ...M21_LESSONS,
  ...M22_LESSONS,
  ...M25_LESSONS,
  ...M24_LESSONS,
  ...M34_LESSONS,
  ...M35_LESSONS,
  ...M36_LESSONS,
  ...M37_LESSONS,
  ...M38_LESSONS,
  ...M39_LESSONS,
  ...M40_LESSONS,
  ...M41_LESSONS,
  ...M42_LESSONS,
  ...M43_LESSONS,
};

// Pack de Matemática: exercícios, questões de prova e miniteste de cada módulo
// entram depois dos exercícios que a aula já tinha, com IDs novos (nunca reaproveitados).
function withPack(lesson) {
  const items = PACK_EXERCISES[lesson.id];
  if (!items) return lesson;
  const version = Math.max(1, ...lesson.exercises.map(e => Number(e.id.split(':v')[1]?.split(':')[0]) || 1));
  const extra = items.map((item, index) => ({
    id: `equacao:${lesson.id}:v${version}:${String(lesson.exercises.length + index + 1).padStart(2, '0')}`,
    skillIds: item.skillIds, level: item.level, kind: item.kind, statement: item.statement,
    choices: item.choices, correctAnswer: item.correctAnswer, solutionSteps: item.solutionSteps,
    distractorFeedback: item.feedback, prerequisiteIds: lesson.prerequisiteIds, reviewStatus: 'published',
  }));
  return {...lesson, exercises: [...lesson.exercises, ...extra]};
}

export const LESSON_CONTENT = Object.fromEntries(Object.entries(BASE_CONTENT).map(([id, lesson]) => [id, withPack(lesson)]));
