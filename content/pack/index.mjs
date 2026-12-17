// Módulos do pack já escritos. Para incluir um novo, importe-o aqui.
import {appExercises, appCards} from './render.mjs';
import {closingExercises} from './closing.mjs';
import m02 from './modules/m02.mjs';
import m03 from './modules/m03.mjs';
import m04 from './modules/m04.mjs';
import m05 from './modules/m05.mjs';
import m06 from './modules/m06.mjs';
import m07 from './modules/m07.mjs';
import m08 from './modules/m08.mjs';
import m09 from './modules/m09.mjs';
import m10 from './modules/m10.mjs';
import m11 from './modules/m11.mjs';
import m12 from './modules/m12.mjs';
import m13 from './modules/m13.mjs';
import m14 from './modules/m14.mjs';
import m15 from './modules/m15.mjs';
import m16 from './modules/m16.mjs';
import m17 from './modules/m17.mjs';
import m18 from './modules/m18.mjs';
import m19 from './modules/m19.mjs';
import m20 from './modules/m20.mjs';
import m21 from './modules/m21.mjs';
import m22 from './modules/m22.mjs';
import m23 from './modules/m23.mjs';
import m24 from './modules/m24.mjs';
import m25 from './modules/m25.mjs';
import m26 from './modules/m26.mjs';
import m27 from './modules/m27.mjs';
import m28 from './modules/m28.mjs';
import m29 from './modules/m29.mjs';
import m30 from './modules/m30.mjs';
import m31 from './modules/m31.mjs';
import m32 from './modules/m32.mjs';
import m33 from './modules/m33.mjs';
import m34 from './modules/m34.mjs';
import m35 from './modules/m35.mjs';

export const PACK_SPECS = [m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14, m15, m16, m17, m18, m19, m20, m21, m22, m23, m24, m25, m26, m27, m28, m29, m30, m31, m32, m33, m34, m35];

// Exercícios extras por aula e cards por módulo do app.
export const PACK_EXERCISES = {};
export const PACK_SPEC_CARDS = {};
for (const spec of PACK_SPECS) {
  for (const [lessonId, items] of Object.entries(appExercises(spec))) PACK_EXERCISES[lessonId] = [...(PACK_EXERCISES[lessonId] ?? []), ...items];
  PACK_SPEC_CARDS[spec.id] = appCards(spec);
}
// Questões dos simulados do fechamento: entram como exercícios das aulas indicadas.
for (const [lessonId, items] of Object.entries(closingExercises())) PACK_EXERCISES[lessonId] = [...(PACK_EXERCISES[lessonId] ?? []), ...items];
