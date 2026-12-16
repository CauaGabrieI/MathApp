import { LESSON_CONTENT } from '../content/lessons/index.mjs';
import { isPublished } from '../content/pedagogy-policy.mjs';

// 392 itens do roteiro anterior + os exercícios das aulas publicadas no caminho v3.
export const LEGACY_STUDY_ITEMS = 392;
export const PUBLISHED_LESSON_EXERCISES = Object.values(LESSON_CONTENT)
  .filter(isPublished)
  .reduce((total, lesson) => total + lesson.exercises.length, 0);
export const STUDY_BANK_SIZE = LEGACY_STUDY_ITEMS + PUBLISHED_LESSON_EXERCISES;
