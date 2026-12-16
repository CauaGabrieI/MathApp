// Registry of the subjects ("matérias") the app teaches. Each subject becomes
// one stage of public/learning-path.json, with its own modules and lessons.
//
// IDs follow `<subject id>.mNN` for modules and `<subject id>.mNN.tNN` for
// lessons, so progress, backups and videos stay separated per subject.
// Mathematics keeps its dedicated, audited pipeline (builder: 'math'). Any
// other subject uses the generic Markdown builder in content/subject-path.mjs:
// see docs/adding-a-subject.md.
export const SUBJECTS = [
  {
    id: 'math',
    title: 'Matemática',
    builder: 'math',
    curriculumFile: 'content/math-curriculum.md',
    // YouTube channel handles from public/video-topics.js allowed for this subject.
    videoChannels: null, // null = every channel tagged with this subject
  },
  // Example of a new subject (keep commented until its curriculum is ready):
  // {
  //   id: 'fis',
  //   title: 'Física',
  //   description: 'Movimento, energia, ondas e eletricidade, do básico ao avançado.',
  //   builder: 'markdown',
  //   curriculumFile: 'content/subjects/fisica.md',
  // },
];

const ID = /^[a-z][a-z0-9]{1,15}$/;
const RESERVED = new Set(['roadmap', 'stage', 'equacao', 'enemdev', 'enemhub']);

export function validateSubjects(subjects) {
  const ids = new Set();
  for (const subject of subjects) {
    if (!ID.test(subject?.id ?? '') || RESERVED.has(subject.id)) throw new Error(`ID de matéria inválido: ${subject?.id}`);
    if (ids.has(subject.id)) throw new Error(`Matéria duplicada: ${subject.id}`);
    ids.add(subject.id);
    if (!subject.title || !subject.curriculumFile) throw new Error(`Matéria incompleta: ${subject.id}`);
    if (!['math', 'markdown'].includes(subject.builder)) throw new Error(`Construtor desconhecido em ${subject.id}`);
    if (subject.builder === 'math' && subject.id !== 'math') throw new Error('Só a Matemática usa o construtor dedicado.');
  }
  if (!ids.has('math')) throw new Error('A Matemática precisa continuar registrada.');
  return subjects;
}
