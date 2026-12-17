// Estrutura do "Pack de Matemática": 35 módulos em 4 níveis.
// As aulas mantêm o ID de sempre (math.mNN.tNN), mesmo quando mudam de módulo,
// para que o progresso, as provas e os backups antigos continuem valendo.
// Um módulo do pack sem aulas ainda aparece na lista como "Em breve".

export const PACK_LEVELS = [
  {id: 'base', title: 'Base', number: 1},
  {id: 'fundamental', title: 'Fundamental', number: 2},
  {id: 'medio', title: 'Médio', number: 3},
  {id: 'avancado', title: 'Avançado', number: 4},
];

import {PACK_MODULE01_CARDS} from './review/pack-module01.mjs';
import {PACK_SPEC_CARDS} from './pack/index.mjs';

// Flashcards de cada módulo do pack (além do card de cada aula).
export const PACK_CARDS = {'math.m01': PACK_MODULE01_CARDS, ...PACK_SPEC_CARDS};

const L = (module, ...topics) => topics.map(t => `math.m${String(module).padStart(2, '0')}.t${String(t).padStart(2, '0')}`);

// [número no pack, id no app, nível, título, descrição, pré-requisitos (números do pack), aulas na ordem de estudo]
const ROWS = [
  [1, 'math.m01', 'base', 'Números naturais, quatro operações e expressões numéricas',
    'Leia números pelo valor de cada algarismo, faça as quatro operações e resolva expressões na ordem certa.', [],
    L(1, 1, 5, 6)],
  [2, 'math.m26', 'base', 'Múltiplos, divisores, primos, MMC e MDC',
    'Descubra quando um número divide outro, decomponha em primos e use MMC e MDC em problemas.', [1],
    L(1, 7, 8, 9, 10)],
  [3, 'math.m27', 'base', 'Frações e decimais',
    'Represente partes de um todo e opere com frações e números decimais.', [2],
    L(1, 3, 12, 4, 13)],
  [4, 'math.m28', 'base', 'Números inteiros, racionais e reais',
    'Trabalhe com números negativos, regra de sinais e a reta numérica.', [3],
    L(1, 2, 11, 14)],
  [5, 'math.m04', 'base', 'Potenciação, radiciação e notação científica',
    'Use potências, raízes e notação científica para escrever e simplificar cálculos.', [4],
    L(4, 1, 2, 3, 4, 5, 6, 7, 8)],
  [6, 'math.m02', 'base', 'Razão, proporção, regra de três e porcentagem',
    'Compare grandezas, resolva regras de três e calcule porcentagens, aumentos e descontos.', [3],
    [...L(2, 1, 2, 3, 4, 5, 6, 7, 8), ...L(3, 1, 2, 3, 4, 5, 6)]],
  [7, 'math.m05', 'base', 'Unidades de medida',
    'Converta unidades de comprimento, área, volume, massa e tempo e faça estimativas.', [3, 5],
    [...L(5, 1, 2, 3, 4, 5, 6, 7), ...L(24, 7)]],
  [8, 'math.m06', 'fundamental', 'Expressões algébricas, produtos notáveis e fatoração',
    'Escreva situações com letras, simplifique expressões e fatore polinômios.', [4, 5],
    L(6, 1, 2, 3, 4, 5)],
  [9, 'math.m29', 'fundamental', 'Equações, inequações e sistemas do 1º grau',
    'Resolva equações, inequações e sistemas de 1º grau e monte equações a partir de problemas.', [8],
    L(6, 6, 9, 7, 8)],
  [10, 'math.m07', 'fundamental', 'Equação do 2º grau',
    'Resolva equações do 2º grau por fatoração e por Bhaskara e interprete as raízes.', [8, 9],
    L(7, 1, 4, 2, 3, 5, 7)],
  [11, 'math.m13', 'fundamental', 'Geometria plana: ângulos, triângulos, Tales, Pitágoras, círculo e áreas',
    'Estude ângulos, triângulos, semelhança, Pitágoras, polígonos, círculo e áreas.', [6, 7, 9],
    [...L(13, 1, 2, 3, 4, 6, 5, 7, 8), ...L(14, 1, 2, 3, 4, 5, 7, 6, 8, 9), ...L(24, 1)]],
  [12, 'math.m18', 'fundamental', 'Gráficos, tabelas, média, moda e mediana',
    'Leia tabelas e gráficos e resuma dados com média, moda, mediana e dispersão.', [6],
    L(18, 2, 1, 3, 4, 5, 6, 7, 8)],
  [13, 'math.m30', 'medio', 'Conjuntos, lógica e intervalos',
    'Use conjuntos, diagramas de Venn e intervalos para organizar informações.', [4],
    L(1, 15)],
  [14, 'math.m31', 'medio', 'Raciocínio lógico',
    'Proposições, conectivos, tabela-verdade, negações e argumentos.', [13],
    L(25, 7)],
  [15, 'math.m08', 'medio', 'Funções: conceito, afim, quadrática e modular',
    'Entenda o que é uma função, leia gráficos e trabalhe com funções afim, quadrática e modular.', [9, 10, 13],
    [...L(8, 3, 4, 1, 2, 5, 8, 6, 7), ...L(9, 1, 2, 3, 4, 5, 6, 7, 8), ...L(10, 1, 2, 3, 4, 5, 6, 7),
      ...L(7, 8), ...L(22, 2, 1), ...L(25, 5), ...L(22, 3, 4), ...L(8, 9)]],
  [16, 'math.m11', 'medio', 'Funções exponencial e logarítmica',
    'Descreva crescimento exponencial e use logaritmos em equações, escalas e modelos.', [5, 15],
    [...L(11, 1, 2, 3, 4, 5, 6, 7, 8), ...L(22, 7, 6, 5)]],
  [17, 'math.m15', 'medio', 'Trigonometria: triângulos, ciclo, funções e identidades',
    'Relacione ângulos e lados, use o ciclo trigonométrico e as funções seno e cosseno.', [11, 15],
    [...L(15, 1, 2, 3, 4, 7, 5, 6, 8), ...L(25, 4), ...L(24, 5)]],
  [18, 'math.m12', 'medio', 'Sequências, PA e PG',
    'Reconheça padrões e calcule termos e somas de progressões aritméticas e geométricas.', [15],
    L(12, 1, 2, 3, 4, 5, 6, 7)],
  [19, 'math.m21', 'medio', 'Matemática financeira',
    'Juros simples e compostos, inflação, parcelamentos e comparação de investimentos.', [6, 16, 18],
    [...L(3, 7, 8, 9), ...L(12, 8), ...L(21, 1, 2, 3, 4, 6, 7, 5), ...L(24, 3)]],
  [20, 'math.m32', 'medio', 'Matrizes, determinantes e sistemas lineares',
    'Organize dados em matrizes, calcule determinantes e resolva sistemas lineares.', [9],
    L(25, 1, 2)],
  [21, 'math.m19', 'medio', 'Análise combinatória e binômio de Newton',
    'Conte possibilidades com o princípio fundamental, permutações, arranjos e combinações.', [1],
    L(19, 1, 8, 2, 9, 3, 4, 5, 6, 7)],
  [22, 'math.m20', 'medio', 'Probabilidade e estatística',
    'Calcule probabilidades e interprete amostras, correlações e variabilidade.', [12, 21],
    [...L(20, 1, 2, 3, 4, 5, 6, 7, 8), ...L(24, 2), ...L(23, 1, 2, 3, 4, 5, 6, 7, 8), ...L(24, 6)]],
  [23, 'math.m16', 'medio', 'Geometria espacial',
    'Estude prismas, pirâmides, cilindros, cones e esferas: planificações, áreas e volumes.', [11],
    [...L(16, 2, 1, 3, 4, 9, 5, 6, 7, 8), ...L(24, 4)]],
  [24, 'math.m17', 'medio', 'Geometria analítica e cônicas',
    'Use coordenadas para estudar pontos, retas, circunferências e cônicas.', [11, 15],
    [...L(17, 1, 2, 3, 4, 5, 6, 7, 8), ...L(25, 6)]],
  [25, 'math.m33', 'medio', 'Números complexos e polinômios',
    'Opere com números complexos e polinômios e encontre raízes de equações polinomiais.', [10, 17],
    [...L(25, 3), ...L(7, 6)]],
  [26, 'math.m34', 'avancado', 'Limites e continuidade',
    'A ideia de aproximação que fundamenta o cálculo: limites, continuidade e assíntotas.', [15, 16, 17], [...L(34, 1, 2, 3, 4, 5)]],
  [27, 'math.m35', 'avancado', 'Derivadas e aplicações',
    'Taxas de variação instantânea, regras de derivação, máximos e mínimos.', [26], [...L(35, 1, 2, 3, 4, 5)]],
  [28, 'math.m36', 'avancado', 'Integrais, técnicas e aplicações',
    'Áreas, acumulação, teorema fundamental do cálculo e técnicas de integração.', [27], [...L(36, 1, 2, 3, 4, 5)]],
  [29, 'math.m37', 'avancado', 'Sequências e séries infinitas',
    'Convergência de sequências e séries, séries de potências e de Taylor.', [18, 28], [...L(37, 1, 2, 3, 4, 5)]],
  [30, 'math.m38', 'avancado', 'Vetores e álgebra linear',
    'Vetores, espaços vetoriais, transformações lineares, autovalores e autovetores.', [20, 24], [...L(38, 1, 2, 3, 4, 5)]],
  [31, 'math.m39', 'avancado', 'Cálculo de várias variáveis e vetorial',
    'Derivadas parciais, gradiente, integrais múltiplas e de linha.', [28, 30], [...L(39, 1, 2, 3, 4, 5)]],
  [32, 'math.m40', 'avancado', 'Equações diferenciais',
    'Modelos com taxas de variação: equações de 1ª e 2ª ordem e aplicações.', [28], [...L(40, 1, 2, 3, 4, 5)]],
  [33, 'math.m41', 'avancado', 'Probabilidade e inferência estatística',
    'Variáveis aleatórias, distribuições, intervalos de confiança e testes de hipótese.', [22, 28], [...L(41, 1, 2, 3, 4, 5)]],
  [34, 'math.m42', 'avancado', 'Demonstrações, teoria dos números e matemática discreta',
    'Como provar: indução, contrapositiva, divisibilidade, congruências e grafos.', [13, 14, 21], [...L(42, 1, 2, 3, 4, 5)]],
  [35, 'math.m43', 'avancado', 'Introdução à análise real e à álgebra abstrata',
    'Os números reais com rigor e as primeiras estruturas algébricas: grupos, anéis e corpos.', [29, 34], [...L(43, 1, 2, 3, 4, 5)]],
];

export const PACK_MODULES = ROWS.map(([number, id, level, title, description, prerequisites, lessonIds]) => ({
  number, id, level, levelTitle: PACK_LEVELS.find(item => item.id === level).title, title, description,
  prerequisiteIds: prerequisites.map(n => ROWS[n - 1][1]), lessonIds,
}));

// Módulos do app antigo que deixaram de existir como módulo próprio. Provas e
// questões ligadas a eles passam a contar no módulo do pack que recebeu o tema.
export const MODULE_ALIASES = {
  'math.m03': 'math.m02', 'math.m09': 'math.m08', 'math.m10': 'math.m08', 'math.m14': 'math.m13',
  'math.m22': 'math.m08', 'math.m23': 'math.m20', 'math.m24': 'math.m13', 'math.m25': 'math.m32',
};
export const packModuleFor = id => MODULE_ALIASES[id] ?? id;

// Distribui as aulas já montadas (por módulo de origem) nos 35 módulos do pack.
export function regroupIntoPack(sourceModules) {
  const lessons = new Map(sourceModules.flatMap(module => module.lessons.map(lesson => [lesson.id, {lesson, module}])));
  const used = new Set();
  const modules = PACK_MODULES.map(pack => {
    const rows = pack.lessonIds.map((id, index) => {
      const found = lessons.get(id);
      if (!found) throw new Error(`Aula do pack inexistente: ${id}`);
      if (used.has(id)) throw new Error(`Aula repetida no pack: ${id}`);
      used.add(id);
      return {...found.lesson, moduleId: pack.id, sourceModuleId: found.module.id, sourceModuleTitle: found.module.title, displayOrder: index + 1};
    });
    const sources = [...new Set(rows.map(row => row.sourceModuleId))].map(id => sourceModules.find(m => m.id === id));
    const primary = sourceModules.find(m => m.id === pack.id) ?? sources[0];
    return {
      id: pack.id, title: pack.title, level: pack.levelTitle, packLevel: pack.level, order: pack.number, displayOrder: pack.number,
      // Video topic of the module comes from the curriculum module that gave it most lessons.
      ...(primary ? {sourceNumber: primary.sourceNumber ?? primary.order} : {}),
      branchId: primary?.branchId ?? 'modeling', prerequisiteIds: pack.prerequisiteIds, description: pack.description,
      sourceModuleIds: sources.map(m => m.id),
      historicalQuestionIds: [...new Set(sources.flatMap(m => m.historicalQuestionIds ?? []))],
      ...(rows.length ? {} : {comingSoon: true}),
      ...(PACK_CARDS[pack.id] ? {cards: PACK_CARDS[pack.id].map((card, i) => ({id: `${pack.id}.c${String(i + 1).padStart(2, '0')}`, ...card}))} : {}),
      lessons: rows,
    };
  });
  const missing = [...lessons.keys()].filter(id => !used.has(id));
  if (missing.length) throw new Error(`Aulas fora do pack: ${missing.join(', ')}`);
  return modules;
}
