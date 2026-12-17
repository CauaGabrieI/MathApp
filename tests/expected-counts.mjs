// Totais esperados do currículo: 207 aulas nos módulos 01 a 25, mais 5 aulas em
// cada módulo avançado (34 em diante) já escrito.
import {SOURCE_NUMBERS} from '../content/pedagogy-policy.mjs';
export const CURRICULUM_MODULES = SOURCE_NUMBERS.length;
export const ADVANCED_MODULES = SOURCE_NUMBERS.length - 25;
export const LESSON_TOTAL = 207 + 5 * ADVANCED_MODULES;
