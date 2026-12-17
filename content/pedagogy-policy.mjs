// Editorial presentation is independent from Markdown identity and source order.
// Stable IDs (math.mNN / math.mNN.tNN) never change; only the displayed order does.
export const PEDAGOGY_VERSION = 3;

// Study order of the modules: each one only uses what came before it.
export const MODULE_SEQUENCE = [1, 4, 2, 3, 5, 6, 8, 9, 7, 10, 12, 11, 13, 14, 15, 16, 18, 19, 20, 17, 21, 22, 23, 25, 24, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43];
// Source module numbers in the curriculum Markdown (34 and up are the advanced pack modules).
export const ADVANCED_SOURCE_MODULES = 10;
export const SOURCE_NUMBERS = [...Array.from({length: 25}, (_, i) => i + 1), ...Array.from({length: ADVANCED_SOURCE_MODULES}, (_, i) => i + 34)];

// Study order of the lessons inside a module (values are source topic numbers).
export const LESSON_SEQUENCE = {
  'math.m01': [1, 5, 6, 2, 11, 7, 8, 9, 10, 3, 12, 4, 13, 14, 15],
  'math.m06': [1, 2, 6, 9, 7, 8, 3, 4, 5],
  'math.m07': [1, 4, 2, 3, 6, 5, 7, 8],
  'math.m08': [3, 4, 1, 2, 5, 8, 6, 7, 9],
  'math.m13': [1, 2, 3, 4, 6, 5, 7, 8],
  'math.m14': [1, 2, 3, 4, 5, 7, 6, 8, 9],
  'math.m15': [1, 2, 3, 4, 7, 5, 6, 8],
  'math.m16': [2, 1, 3, 4, 9, 5, 6, 7, 8],
  'math.m18': [2, 1, 3, 4, 5, 6, 7, 8],
  'math.m19': [1, 8, 2, 9, 3, 4, 5, 6, 7],
  'math.m21': [1, 2, 3, 4, 6, 7, 5],
  'math.m22': [2, 1, 3, 7, 6, 5, 4],
  'math.m25': [1, 2, 4, 5, 3, 6, 7],
};

export const MODULE_PREREQUISITES = {
  1: [], 4: [1], 2: [1], 3: [2, 4], 5: [1, 4], 6: [1, 4], 8: [6, 2], 9: [8],
  7: [6], 10: [8, 7], 12: [6, 4], 11: [8, 4, 12], 13: [2, 4, 5], 14: [13],
  15: [14, 8], 16: [5, 14], 18: [1, 2], 19: [1], 20: [19, 2], 17: [4, 9, 14],
  21: [3, 4, 11, 12], 22: [9, 10, 11], 23: [2, 18], 25: [6, 7, 15, 17, 22],
  24: [15, 16, 20, 21, 22, 23],
  34: [8, 10, 11, 15, 22], 35: [34], 36: [35], 37: [12, 36], 38: [17, 25], 39: [36, 38],
  40: [36, 11], 41: [20, 23, 36], 42: [1, 19, 25], 43: [37, 42],
};

// Lesson-level recommendations ("uma base que pode ajudar"). Short refs: 'tNN'
// is a lesson of the same module, 'mNN.tNN' a lesson of another module.
const LESSON_BASES = {
  1: {1: [], 5: [1], 6: [5], 2: [1], 11: [2, 5], 7: [5], 8: [7], 9: [7, 8], 10: [9], 3: [7], 12: [3, 10], 4: [1, 3], 13: [4, 5], 14: [2, 3, 4], 15: [14]},
  4: {1: ['m01.t05', 'm01.t11'], 2: [1], 3: [2, 'm01.t13'], 4: [3], 5: [1], 6: [5, 'm01.t09'], 7: [6], 8: [5, 'm01.t12']},
  2: {1: ['m01.t03'], 2: [1], 3: [2], 4: [3], 5: [1, 'm01.t12'], 6: [1], 7: [1], 8: [1]},
  3: {1: ['m01.t03', 'm01.t04'], 2: [1], 3: [2], 4: [3], 5: [3], 6: [2], 7: [2], 8: [7, 'm04.t01'], 9: [8]},
  5: {1: ['m04.t02'], 2: [1], 3: [2], 4: [], 5: ['m04.t04'], 6: ['m04.t03'], 7: [6]},
  6: {1: ['m01.t06'], 2: [1], 6: [2], 9: [6], 7: [6], 8: [6], 3: [2, 'm04.t01'], 4: [3], 5: [4, 'm01.t12']},
  8: {3: [], 4: [3], 1: [4], 2: [1], 5: [1, 4], 8: [5, 'm06.t06'], 6: [5], 7: [6], 9: [2]},
  9: {1: ['m08.t07'], 2: [1], 3: [2], 4: [2, 'm06.t06'], 5: [4, 'm06.t07'], 6: [1], 7: [3, 'm06.t08'], 8: [2]},
  7: {1: ['m06.t04'], 4: [1], 2: [1, 4], 3: [2], 6: ['m06.t02'], 5: [2, 'm06.t08'], 7: [2], 8: [2, 4, 'm10.t04']},
  10: {1: ['m08.t05', 'm07.t01'], 2: [1, 'm07.t02'], 3: [2], 4: [2], 5: [2], 6: [3], 7: [3]},
  12: {1: [], 2: [1, 'm09.t01'], 3: [2], 4: [1, 'm04.t01'], 5: [4], 6: [4], 7: [1], 8: [5, 'm03.t08']},
  11: {1: ['m04.t01', 'm03.t04'], 2: [1, 'm08.t05'], 3: [2, 'm04.t08'], 4: [3], 5: [4], 6: [2, 4], 7: [5], 8: [5]},
  13: {1: [], 2: [1], 3: [1], 4: [2, 3], 6: [2, 'm02.t02'], 5: [6, 3], 7: [3, 'm04.t05'], 8: [5, 7]},
  14: {1: ['m13.t04'], 2: [1], 3: [1, 'm05.t02'], 4: [3, 'm04.t05'], 5: [3], 7: [5, 'm13.t01'], 6: [5, 7], 8: [5, 'm13.t07'], 9: [1, 'm13.t01']},
  15: {1: ['m13.t07', 'm13.t05'], 2: [1], 3: [1, 2], 4: [3], 7: ['m05.t04', 'm14.t06'], 5: [7, 1], 6: [5, 'm08.t05'], 8: [6]},
  16: {2: ['m14.t03'], 1: [2, 'm14.t02'], 3: [1, 'm14.t05'], 4: [1], 9: [2], 5: [4, 'm14.t03'], 6: [1, 3], 7: [6, 'm13.t05'], 8: [7]},
  18: {2: ['m02.t01'], 1: [2], 3: [1], 4: [3], 5: [4], 6: [4], 7: [3, 'm04.t05'], 8: [2]},
  19: {1: ['m01.t05'], 8: [1], 2: [1], 9: [1], 3: [9], 4: [3], 5: [3], 6: [5], 7: [6]},
  20: {1: ['m01.t15'], 2: [1, 'm02.t01'], 3: [2], 4: [2, 'm01.t15'], 5: [4], 6: [5], 7: [2, 'm19.t06'], 8: [5, 6]},
  17: {1: ['m13.t07', 'm08.t04'], 2: ['m08.t04'], 3: ['m09.t01'], 4: [3, 'm09.t02'], 5: [4], 6: [4, 'm09.t07'], 7: [1], 8: [1, 'm14.t03']},
  21: {1: ['m03.t08', 'm11.t08'], 2: [1, 'm04.t08'], 3: [1], 4: [3, 'm12.t05'], 6: ['m03.t09', 1], 7: [6], 5: [3, 4]},
  22: {2: ['m09.t04'], 1: [2, 'm09.t02'], 3: [1, 'm10.t05'], 7: ['m09.t06', 'm11.t02'], 6: [7, 'm10.t01'], 5: ['m08.t09'], 4: ['m10.t03']},
  23: {1: ['m18.t03'], 2: [1], 3: ['m18.t02'], 4: [3, 'm09.t02'], 5: [4], 6: ['m18.t06'], 7: ['m18.t07'], 8: [6, 7]},
  25: {1: ['m06.t08'], 2: [1], 4: ['m15.t06'], 5: ['m22.t02'], 3: ['m07.t02'], 6: ['m17.t07'], 7: ['m01.t15']},
  34: {1: ['m08.t05', 'm12.t01'], 2: [1, 'm06.t04'], 3: [2, 'm22.t01'], 4: [3], 5: [3, 'm15.t07']},
  35: {1: ['m34.t02', 'm08.t07'], 2: [1], 3: [2, 'm08.t09'], 4: [3, 'm10.t03'], 5: [4]},
  36: {1: ['m35.t01', 'm12.t03'], 2: [1, 'm35.t02'], 3: [2], 4: [3, 'm35.t03'], 5: [3, 'm16.t06']},
  37: {1: ['m12.t01', 'm34.t03'], 2: [1, 'm12.t05'], 3: [2], 4: [3], 5: [4, 'm35.t01']},
  38: {1: ['m17.t01'], 2: [1, 'm15.t04'], 3: [2, 'm25.t02'], 4: [3, 'm25.t01'], 5: [4, 'm10.t01']},
  39: {1: ['m38.t01', 'm08.t02'], 2: [1, 'm35.t02'], 3: [2, 'm35.t04'], 4: [3, 'm36.t03'], 5: [2, 'm38.t02']},
  40: {1: ['m35.t02', 'm36.t02'], 2: [1, 'm11.t01'], 3: [2, 'm35.t02'], 4: [3, 'm25.t03'], 5: [2, 3]},
  41: {1: ['m20.t02', 'm18.t03'], 2: [1, 'm19.t06'], 3: [2, 'm23.t07'], 4: [3, 'm23.t01'], 5: [4, 3]},
  42: {1: ['m25.t07', 'm01.t15'], 2: [1, 'm12.t03'], 3: [1, 'm01.t10'], 4: [3, 'm01.t07'], 5: [1, 'm19.t06']},
  43: {1: ['m42.t01', 'm01.t14'], 2: [1, 'm37.t01'], 3: [2, 'm34.t04'], 4: ['m42.t04', 'm42.t01'], 5: [4, 'm42.t03']},
  24: {1: ['m13.t05', 'm02.t03'], 2: ['m20.t07'], 3: ['m21.t03', 'm22.t07'], 4: ['m16.t06', 'm05.t03'], 5: ['m15.t03', 'm15.t04'], 6: ['m23.t08'], 7: ['m05.t05']},
};
const pad = n => String(n).padStart(2, '0');
const id = (module, topic) => `math.m${pad(module)}.t${pad(topic)}`;
const moduleNumber = module => module.order ?? Number(String(module.id).match(/m(\d+)$/)?.[1]);
const resolveRef = (module, ref) => typeof ref === 'number' ? id(module, ref) : `math.${ref}`;
export function lessonPrerequisites(module, topic) {
  const number = moduleNumber(module);
  return (LESSON_BASES[number]?.[topic.order] ?? []).map(ref => resolveRef(number, ref));
}
export function lessonDisplayOrder(module, topic) {
  const sequence = LESSON_SEQUENCE[module.id ?? `math.m${pad(moduleNumber(module))}`];
  return sequence ? sequence.indexOf(topic.order) + 1 : topic.order;
}
export function moduleDisplayOrder(module) {
  return MODULE_SEQUENCE.indexOf(moduleNumber(module)) + 1;
}
export function approvedTheory(candidate) {
  // A human approval recorded on the item (kept for content written before v3).
  return candidate?.reviewStatus === 'approved' &&
    typeof candidate.reviewedBy === 'string' && candidate.reviewedBy.trim() &&
    Number.isFinite(Date.parse(candidate.reviewedAt));
}
// Published content goes straight to learners. Integrity is enforced by
// validateLessonCandidate and the automated tests, not by a manual gate.
export function isPublished(item) {
  return item?.reviewStatus === 'published' || Boolean(approvedTheory(item));
}
