// Catálogo dos simulados do app. As questões são sorteadas a cada tentativa,
// no próprio app, entre as do ENEM (API) e as do banco de exercícios das aulas
// dos módulos de cada nível. O pack (PDF e doc) fica como material de apoio.
const LEVELS = [
  {id: 'simulado.n1', level: 'base', title: 'Nível 1 · Base', minutes: 50, count: 12, enemShare: 0.5},
  {id: 'simulado.n2', level: 'fundamental', title: 'Nível 2 · Fundamental', minutes: 50, count: 12, enemShare: 0.5},
  {id: 'simulado.n3', level: 'medio', title: 'Nível 3 · Médio', minutes: 60, count: 15, enemShare: 0.5},
  {id: 'simulado.n4', level: 'avancado', title: 'Nível 4 · Avançado', minutes: 60, count: 12, enemShare: 0.5},
];
const FINALS = [
  {id: 'simulado.final-a', title: 'Simulado final A', subtitle: 'Estilo ENEM e vestibular', minutes: 90, count: 20, enemShare: 0.75, hard: false},
  {id: 'simulado.final-b', title: 'Simulado final B', subtitle: 'Estilo concurso e faculdade', minutes: 60, count: 10, enemShare: 0.2, hard: true},
];

export function simuladoCatalog(path) {
  const modules = path.modules.filter(m => m.packLevel && m.lessons?.length);
  const range = list => {
    const n = list.map(m => m.displayOrder).sort((a, b) => a - b);
    return n.length === 1 ? `Módulo ${n[0]}` : `Módulos ${n[0]} a ${n.at(-1)}`;
  };
  const levels = LEVELS.map(({level, ...s}) => {
    const list = modules.filter(m => m.packLevel === level);
    if (!list.length) throw new Error(`Simulado sem módulos: ${s.id}`);
    return {...s, kind: 'level', subtitle: range(list), moduleIds: list.map(m => m.id), hard: false};
  });
  const finals = FINALS.map(s => ({...s, kind: 'final', moduleIds: modules.map(m => m.id)}));
  return {version: 2, simulados: [...levels, ...finals]};
}
