// Módulo 38 · Vetores e álgebra linear (pack 30)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(38, 1, {
  title: 'Vetores no plano e no espaço',
  objective: 'Representar vetores por coordenadas, somá-los, multiplicá-los por número e calcular o módulo.',
  diagnostic: ['Qual a distância de (0, 0) a (3, 4)?', '5', 'Pitágoras: √(9 + 16).'],
  intro: 'Um vetor tem tamanho, direção e sentido: uma força, uma velocidade, um deslocamento. Em coordenadas, ele é uma lista de números, como v = (3, 4) ou w = (1, −2, 5). Somar vetores é somar coordenada por coordenada.',
  concepts: [
    ['Coordenadas', 'O vetor de A para B é AB = B − A. Ex.: de A(1, 2) a B(4, 6): (3, 4).'],
    ['Operações', 'u + v soma coordenada a coordenada; k·v multiplica cada coordenada por k (estica, encolhe ou inverte o sentido).'],
    ['Módulo', 'O tamanho de v = (a, b, c) é |v| = √(a² + b² + c²).'],
    ['Versor', 'O vetor unitário na direção de v é v/|v|, com tamanho 1.'],
  ],
  steps: [
    ['Escreva os vetores em coordenadas.', 'Facilita as contas.'],
    ['Opere coordenada por coordenada.', 'Soma e multiplicação por número.'],
    ['Para tamanho, use a raiz da soma dos quadrados.', 'É Pitágoras.'],
  ],
  examples: [
    ['Operações', 'direct', 'Com u = (2, −1) e v = (1, 3), calcule 2u + v.', ['2u = (4, −2).', '2u + v = (5, 1).'], '(5, 1)'],
    ['Deslocamento', 'context', 'Um drone vai de (0, 0, 0) a (2, 3, 6) metros. Qual a distância em linha reta?', ['|v| = √(4 + 9 + 36) = √49.'], '7 m'],
  ],
  mistakes: [
    ['Fazer A − B para o vetor AB.', 'AB = B − A (chegada menos saída).'],
    ['Somar os módulos para achar o módulo da soma.', '|u + v| em geral é diferente de |u| + |v|.'],
    ['Esquecer a raiz no módulo.', '|(3, 4)| = 5, não 25.'],
  ],
  summary: ['AB = B − A.', 'Soma e produto por número: coordenada a coordenada.', '|v| = √(soma dos quadrados).'],
  checks: [['|(6, 8)|?', '10']],
  links: [['m17.t01', 'Distância entre pontos.'], ['m25.t01', 'Matrizes.'], [2, 'Produto escalar.']],
  exercises: [
    mc('EASY', 'direct', 'soma', 'Com u = (2, 5) e v = (−1, 3), quanto é u + v?', '(1, 8)', [['(3, 2)', 'Isso é u − v.'], ['(1, 2)', '5 + 3 = 8.'], ['(−2, 15)', 'Isso multiplica as coordenadas.']], ['(2 − 1, 5 + 3) = (1, 8).']),
    mc('EASY', 'direct', 'modulo', 'Qual é o módulo de v = (5, 12)?', '13', [['17', '5 + 12 não é o módulo.'], ['169', '169 é |v|².'], ['7', '12 − 5 não é o módulo.']], ['√(25 + 144) = 13.']),
    mc('MEDIUM', 'direct', 'vetor-ab', 'Qual é o vetor AB, com A(1, 2, 3) e B(4, 0, 5)?', '(3, −2, 2)', [['(−3, 2, −2)', 'Isso é A − B.'], ['(5, 2, 8)', 'Isso é A + B.'], ['(3, 2, 2)', '0 − 2 = −2.']], ['B − A = (3, −2, 2).']),
    mc('MEDIUM', 'concept', 'escalar', 'O que acontece com um vetor ao ser multiplicado por −2?', 'O tamanho dobra e o sentido se inverte', [['O tamanho dobra e o sentido é mantido', 'O sinal negativo inverte o sentido.'], ['O tamanho cai pela metade', 'Multiplicar por −2 dobra o tamanho.'], ['A direção muda 90°', 'A direção é a mesma; só o sentido inverte.']], ['|−2v| = 2|v|; sentido oposto.']),
    mc('HARD', 'multi-step', 'versor', 'Qual é o vetor unitário na direção de v = (3, −4)?', '(3/5, −4/5)', [['(3, −4)', 'Esse tem módulo 5.'], ['(1, −1)', 'Esse tem módulo √2.'], ['(−3/5, 4/5)', 'Esse tem sentido oposto.']], ['|v| = 5.', 'v/5 = (3/5, −4/5).']),
    mc('HARD', 'context', 'forcas', 'Duas forças atuam num objeto: F₁ = (3, 4) N e F₂ = (5, −10) N. Qual é o módulo da força resultante?', '10 N', [['14 N', '|F₁| + |F₂| não é o módulo da soma.'], ['√50 N', 'A soma é (8, −6).'], ['2 N', 'Some os vetores antes.']], ['F = (8, −6).', '|F| = √(64 + 36) = 10.']),
  ],
});

const t02 = lesson(38, 2, {
  title: 'Produto escalar e produto vetorial',
  objective: 'Calcular o produto escalar e o produto vetorial, achar ângulos entre vetores, testar perpendicularidade e calcular áreas.',
  diagnostic: ['Quanto vale cos 90°?', '0', 'O cosseno de um ângulo reto é zero.'],
  intro: 'O produto escalar transforma dois vetores num número que mede “quanto eles apontam na mesma direção”. O produto vetorial (só no espaço) gera um terceiro vetor perpendicular aos dois, cujo tamanho é a área do paralelogramo que eles formam.',
  concepts: [
    ['Produto escalar', 'u · v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v| cos θ.'],
    ['Ângulo', 'cos θ = (u · v)/(|u||v|). Se u · v = 0, os vetores são perpendiculares.'],
    ['Projeção', 'A componente de u na direção de v é (u · v)/|v|.'],
    ['Produto vetorial', 'u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁). É perpendicular a u e a v, e |u × v| é a área do paralelogramo.'],
  ],
  steps: [
    ['Multiplique coordenada a coordenada e some (escalar).', 'Dá um número.'],
    ['Para o ângulo, divida pelo produto dos módulos.', 'Dá o cosseno.'],
    ['Para área, use |u × v| (paralelogramo) ou metade (triângulo).', 'Produto vetorial.'],
  ],
  examples: [
    ['Perpendicular', 'direct', 'u = (2, 3) e v = (3, −2) são perpendiculares?', ['u · v = 6 − 6 = 0.'], 'Sim'],
    ['Área', 'multi-step', 'Calcule a área do paralelogramo de lados u = (1, 0, 0) e v = (1, 2, 0).', ['u × v = (0·0 − 0·2, 0·1 − 1·0, 1·2 − 0·1) = (0, 0, 2).', '|u × v| = 2.'], '2'],
  ],
  mistakes: [
    ['Achar que o produto escalar dá um vetor.', 'Dá um número.'],
    ['Esquecer de dividir pelos módulos no cálculo do ângulo.', 'cos θ = (u · v)/(|u||v|).'],
    ['Achar que u × v = v × u.', 'v × u = −(u × v).'],
  ],
  summary: ['u · v = Σ uᵢvᵢ = |u||v| cos θ.', 'u · v = 0 ⇔ perpendiculares.', '|u × v| = área do paralelogramo.'],
  checks: [['(1, 2) · (3, 4)?', '11']],
  links: [[1, 'Vetores.'], ['m15.t04', 'Lei dos cossenos.'], [3, 'Espaços vetoriais.']],
  exercises: [
    mc('EASY', 'direct', 'escalar', 'Quanto é (2, −1, 3) · (4, 5, 1)?', '6', [['(8, −5, 3)', 'O produto escalar é um número: some os produtos.'], ['16', '8 − 5 + 3 = 6.'], ['0', 'Some 8, −5 e 3.']], ['8 − 5 + 3 = 6.']),
    mc('EASY', 'concept', 'perpendicular', 'Se u · v = 0 (vetores não nulos), então u e v são:', 'perpendiculares', [['paralelos', 'Paralelos têm cos θ = ±1.'], ['iguais', 'Iguais teriam u · u = |u|² > 0.'], ['de mesmo tamanho', 'O produto escalar zero não diz nada sobre tamanhos.']], ['cos θ = 0 → θ = 90°.']),
    mc('MEDIUM', 'multi-step', 'angulo', 'Qual é o ângulo entre u = (1, 0) e v = (1, 1)?', '45°', [['90°', 'u · v = 1 ≠ 0.'], ['30°', 'cos θ = 1/√2 → 45°.'], ['60°', 'cos 60° = 1/2, mas cos θ = 1/√2.']], ['u · v = 1; |u| = 1; |v| = √2.', 'cos θ = 1/√2 → θ = 45°.']),
    mc('MEDIUM', 'direct', 'parametro', 'Para que k os vetores (k, 2) e (3, −6) são perpendiculares?', '4', [['−4', '3k − 12 = 0 → k = 4.'], ['1', '3 − 12 ≠ 0.'], ['−1', '−3 − 12 ≠ 0.']], ['3k − 12 = 0.', 'k = 4.']),
    mc('HARD', 'multi-step', 'vetorial', 'Quanto é (1, 2, 0) × (0, 1, 3)?', '(6, −3, 1)', [['(6, 3, 1)', 'A 2ª coordenada é u₃v₁ − u₁v₃ = 0 − 3 = −3.'], ['(0, 2, 0)', 'Isso multiplica coordenada a coordenada.'], ['(−6, 3, −1)', 'Isso é v × u.']], ['(2·3 − 0·1, 0·0 − 1·3, 1·1 − 2·0) = (6, −3, 1).']),
    mc('HARD', 'context', 'trabalho', 'Uma força F = (10, 5) N empurra um carrinho por um deslocamento d = (4, 0) m. Qual é o trabalho W = F · d?', '40 J', [['50 J', 'Só a componente na direção do deslocamento conta: 10 · 4.'], ['45 J', '5 · 0 = 0.'], ['20 J', '10 · 4 = 40.']], ['W = 10 · 4 + 5 · 0 = 40 J.']),
  ],
});

const t03 = lesson(38, 3, {
  title: 'Espaços vetoriais, base e dimensão',
  objective: 'Reconhecer combinações lineares, dependência e independência linear, base e dimensão.',
  diagnostic: ['É possível escrever (4, 6) como 2·(2, 3)?', 'Sim', '2·(2, 3) = (4, 6).'],
  intro: 'Um espaço vetorial é um conjunto onde se pode somar e multiplicar por número sem sair dele: vetores do plano, polinômios, matrizes. Uma base é um conjunto mínimo de vetores que gera todo o espaço; o número de vetores da base é a dimensão.',
  concepts: [
    ['Combinação linear', 'w é combinação linear de u e v se w = a·u + b·v para alguns números a, b.'],
    ['Independência linear', 'u₁, …, uₙ são LI se a única combinação que dá o vetor nulo é com todos os coeficientes zero. Senão, são LD (um deles é combinação dos outros).'],
    ['Base', 'Conjunto LI que gera o espaço. A base canônica do ℝ³ é (1, 0, 0), (0, 1, 0), (0, 0, 1).'],
    ['Dimensão', 'Número de vetores de qualquer base. ℝⁿ tem dimensão n; um plano pela origem no ℝ³ tem dimensão 2.'],
    ['Teste por determinante', 'n vetores no ℝⁿ são LI se e só se o determinante da matriz formada por eles é diferente de zero.'],
  ],
  steps: [
    ['Monte a matriz com os vetores como linhas (ou colunas).', 'Organiza o teste.'],
    ['Calcule o determinante (se for quadrada) ou escalone.', 'Decide LI ou LD.'],
    ['Conte quantos são LI: isso dá a dimensão do espaço gerado.', 'Define a base.'],
  ],
  examples: [
    ['LD', 'direct', '(1, 2) e (3, 6) são LI?', ['(3, 6) = 3·(1, 2).', 'det [[1, 2], [3, 6]] = 0.'], 'Não, são LD'],
    ['Combinação', 'multi-step', 'Escreva (5, 4) como combinação de (1, 1) e (1, −1).', ['a + b = 5; a − b = 4.', 'a = 4,5; b = 0,5.'], '(5, 4) = 4,5·(1, 1) + 0,5·(1, −1)'],
  ],
  mistakes: [
    ['Achar que 3 vetores no plano podem ser LI.', 'No ℝ², no máximo 2 vetores são LI.'],
    ['Achar que um conjunto com o vetor nulo é LI.', 'Qualquer conjunto com o vetor nulo é LD.'],
    ['Confundir dimensão com quantidade de coordenadas de um subespaço.', 'Um plano no ℝ³ tem dimensão 2, embora os vetores tenham 3 coordenadas.'],
  ],
  summary: ['LI: nenhum é combinação dos outros.', 'Base: LI e gera o espaço.', 'Dimensão: número de vetores de uma base.'],
  checks: [['Dimensão do ℝ⁴?', '4']],
  links: [[2, 'Produto escalar.'], ['m25.t02', 'Sistemas por matrizes.'], [4, 'Transformações lineares.']],
  exercises: [
    mc('EASY', 'concept', 'dimensao', 'Qual é a dimensão do ℝ³?', '3', [['1', 'O ℝ³ precisa de 3 vetores na base.'], ['2', 'Isso é um plano.'], ['9', '3 × 3 é o tamanho de uma matriz.']], ['Base canônica com 3 vetores.']),
    mc('EASY', 'direct', 'ld', 'Os vetores (2, 4) e (3, 6) são:', 'linearmente dependentes', [['linearmente independentes', '(3, 6) = 1,5·(2, 4).'], ['perpendiculares', '(2, 4) · (3, 6) = 30 ≠ 0.'], ['uma base do ℝ²', 'São LD, logo não formam base.']], ['det [[2, 4], [3, 6]] = 12 − 12 = 0.']),
    mc('MEDIUM', 'direct', 'det-li', 'Os vetores (1, 0, 1), (0, 1, 1) e (1, 1, 0) são LI?', 'Sim, o determinante é −2', [['Não, o determinante é 0', 'Calcule: 1·(0 − 1) − 0 + 1·(0 − 1) = −2.'], ['Sim, o determinante é 2', 'O sinal é negativo, mas o que importa é ≠ 0.'], ['Não dá para saber', 'O determinante decide.']], ['det = 1(0 − 1) − 0(0 − 1) + 1(0 − 1) = −2 ≠ 0.']),
    mc('MEDIUM', 'multi-step', 'combinacao', 'Quais a e b fazem (7, 1) = a·(1, 1) + b·(1, −1)?', 'a = 4, b = 3', [['a = 3, b = 4', 'a + b = 7 e a − b = 1 → a = 4.'], ['a = 7, b = 1', 'Isso daria (8, 6).'], ['a = 1, b = 7', 'a − b = 1.']], ['a + b = 7; a − b = 1.', 'a = 4; b = 3.']),
    mc('HARD', 'concept', 'tres-no-plano', 'Três vetores não nulos do ℝ² são sempre:', 'linearmente dependentes', [['linearmente independentes', 'A dimensão do ℝ² é 2.'], ['uma base do ℝ²', 'Base do ℝ² tem exatamente 2 vetores.'], ['perpendiculares entre si', 'No plano, no máximo 2 são perpendiculares entre si.']], ['No ℝ², no máximo 2 vetores LI.']),
    mc('HARD', 'multi-step', 'parametro-ld', 'Para que k os vetores (1, 2) e (k, 6) são LD?', '3', [['6', 'det = 6 − 2k = 0 → k = 3.'], ['12', '2k = 6.'], ['−3', '6 − 2k = 0 → k = 3.']], ['det [[1, 2], [k, 6]] = 6 − 2k.', '= 0 → k = 3.']),
  ],
});

const t04 = lesson(38, 4, {
  title: 'Transformações lineares e matrizes',
  objective: 'Reconhecer transformações lineares, representá-las por matrizes e interpretar rotações, reflexões e escalas.',
  diagnostic: ['Quanto é [[2, 0], [0, 3]] · (1, 1)?', '(2, 3)', 'Linha vezes coluna.'],
  intro: 'Uma transformação linear leva vetores em vetores respeitando soma e multiplicação por número. Toda transformação linear do ℝⁿ pode ser escrita como uma matriz: aplicá-la é multiplicar a matriz pelo vetor. Computação gráfica gira e estica imagens assim.',
  concepts: [
    ['Linearidade', 'T(u + v) = T(u) + T(v) e T(k·u) = k·T(u). Em particular, T(0) = 0.'],
    ['Matriz da transformação', 'As colunas da matriz são as imagens dos vetores da base canônica: T(1, 0) e T(0, 1).'],
    ['Exemplos', 'Escala: [[a, 0], [0, b]]; reflexão no eixo x: [[1, 0], [0, −1]]; rotação de θ: [[cos θ, −sen θ], [sen θ, cos θ]].'],
    ['Composição', 'Fazer T depois S é multiplicar as matrizes: S·T (a ordem importa).'],
    ['Determinante', '|det| é o fator pelo qual as áreas são multiplicadas; det < 0 indica que a orientação é invertida.'],
  ],
  steps: [
    ['Calcule T(1, 0) e T(0, 1).', 'São as colunas da matriz.'],
    ['Monte a matriz e multiplique pelo vetor.', 'Aplica a transformação.'],
    ['Use o determinante para saber o efeito nas áreas.', 'Interpretação geométrica.'],
  ],
  examples: [
    ['Rotação', 'direct', 'Gire (1, 0) de 90° no sentido anti-horário.', ['Matriz [[0, −1], [1, 0]].', '(0·1 − 1·0, 1·1 + 0·0) = (0, 1).'], '(0, 1)'],
    ['Área', 'interpretation', 'A matriz [[3, 1], [0, 2]] transforma um quadrado de área 1 em que área?', ['det = 3·2 − 1·0 = 6.'], '6'],
  ],
  mistakes: [
    ['Achar que T(x) = x + 1 é linear.', 'T(0) = 1 ≠ 0: não é linear (é uma translação).'],
    ['Montar a matriz com as imagens nas linhas.', 'As imagens dos vetores da base são as colunas.'],
    ['Inverter a ordem na composição.', 'Fazer T e depois S é S·T.'],
  ],
  summary: ['Linear: preserva soma e produto por número.', 'Colunas da matriz = imagens da base.', '|det| = fator de área.'],
  checks: [['T(1, 0) = (2, 1) e T(0, 1) = (0, 3). Matriz?', '[[2, 0], [1, 3]]']],
  links: [[3, 'Base.'], ['m25.t01', 'Produto de matrizes.'], [5, 'Autovalores.']],
  exercises: [
    mc('EASY', 'concept', 'linear', 'Qual destas transformações do ℝ² é linear?', 'T(x, y) = (2x, x + y)', [['T(x, y) = (x + 1, y)', 'T(0, 0) = (1, 0) ≠ (0, 0).'], ['T(x, y) = (x², y)', 'O quadrado não preserva somas.'], ['T(x, y) = (xy, 0)', 'Produto de coordenadas não é linear.']], ['Só combinações de x e y com coeficientes fixos.']),
    mc('EASY', 'direct', 'aplicar', 'Quanto é [[1, 2], [0, 1]] · (3, 1)?', '(5, 1)', [['(3, 1)', 'Faça linha vezes coluna: 3 + 2 = 5.'], ['(3, 2)', 'Primeira linha: 1·3 + 2·1.'], ['(5, 3)', 'Segunda linha: 0·3 + 1·1 = 1.']], ['(1·3 + 2·1, 0·3 + 1·1) = (5, 1).']),
    mc('MEDIUM', 'direct', 'matriz', 'T(1, 0) = (2, 1) e T(0, 1) = (−1, 3). Qual é a matriz de T?', '[[2, −1], [1, 3]]', [['[[2, 1], [−1, 3]]', 'As imagens vão nas colunas.'], ['[[1, 2], [3, −1]]', 'Coluna 1 = (2, 1).'], ['[[2, 0], [0, 3]]', 'Use as imagens dadas.']], ['Coluna 1: (2, 1); coluna 2: (−1, 3).']),
    mc('MEDIUM', 'interpretation', 'reflexao', 'O que faz a matriz [[−1, 0], [0, 1]]?', 'Reflete no eixo y', [['Reflete no eixo x', 'Ela troca o sinal de x, não de y.'], ['Gira 180°', 'Giro de 180° troca os dois sinais.'], ['Dobra o tamanho', 'O determinante tem módulo 1.']], ['(x, y) → (−x, y).']),
    mc('HARD', 'multi-step', 'rotacao', 'Girando (2, 0) de 60° no sentido anti-horário, qual vetor se obtém?', '(1, √3)', [['(√3, 1)', 'Isso seria girar 30°.'], ['(1, −√3)', 'O sentido anti-horário dá y positivo.'], ['(2, √3)', 'O módulo deve continuar 2.']], ['(2 cos 60°, 2 sen 60°) = (1, √3).']),
    mc('HARD', 'interpretation', 'determinante-area', 'Uma figura de área 5 é transformada pela matriz [[2, 1], [1, 3]]. Qual é a nova área?', '25', [['5', 'A área é multiplicada por |det| = 5.'], ['35', 'det = 6 − 1 = 5, não 7.'], ['10', '5 · 5 = 25.']], ['det = 2·3 − 1·1 = 5.', 'Área: 5 · 5 = 25.']),
  ],
});

const t05 = lesson(38, 5, {
  title: 'Autovalores e autovetores',
  objective: 'Encontrar autovalores e autovetores de matrizes 2 × 2 e interpretar seu significado.',
  diagnostic: ['Resolva λ² − 5λ + 6 = 0.', 'λ = 2 ou λ = 3', 'Soma 5, produto 6.'],
  intro: 'A maioria dos vetores muda de direção quando uma matriz atua sobre eles. Os autovetores são especiais: a matriz apenas os estica ou encolhe, sem tirar da reta. O fator de estiramento é o autovalor. Eles revelam as “direções naturais” de uma transformação.',
  concepts: [
    ['Definição', 'v ≠ 0 é autovetor de A com autovalor λ se A·v = λ·v.'],
    ['Polinômio característico', 'Os autovalores são as raízes de det(A − λI) = 0. Para 2 × 2: λ² − (traço)λ + det = 0.'],
    ['Autovetores', 'Para cada λ, resolva (A − λI)v = 0. As soluções formam uma reta (ou mais).'],
    ['Propriedades', 'Soma dos autovalores = traço (soma da diagonal); produto = determinante.'],
    ['Aplicações', 'Vibrações, o PageRank do Google, análise de componentes principais e populações com faixas etárias usam autovalores.'],
  ],
  steps: [
    ['Monte det(A − λI) = 0.', 'Dá a equação dos autovalores.'],
    ['Resolva a equação.', 'Acha os λ.'],
    ['Para cada λ, resolva (A − λI)v = 0.', 'Acha os autovetores.'],
  ],
  examples: [
    ['Autovalores', 'direct', 'Ache os autovalores de A = [[4, 1], [2, 3]].', ['Traço 7, det 10.', 'λ² − 7λ + 10 = 0.', 'λ = 2 ou 5.'], '2 e 5'],
    ['Autovetor', 'multi-step', 'Ache um autovetor de A = [[4, 1], [2, 3]] para λ = 5.', ['A − 5I = [[−1, 1], [2, −2]].', '−x + y = 0 → y = x.', 'Conferência: A·(1, 1) = (5, 5) = 5·(1, 1).'], '(1, 1)'],
  ],
  mistakes: [
    ['Aceitar v = 0 como autovetor.', 'Autovetores são não nulos por definição.'],
    ['Usar det(A) − λ em vez de det(A − λI).', 'Subtraia λ da diagonal antes do determinante.'],
    ['Achar que todo autovetor é único.', 'Qualquer múltiplo não nulo também é autovetor.'],
  ],
  summary: ['A·v = λ·v.', 'Autovalores: det(A − λI) = 0.', 'Soma = traço; produto = det.'],
  checks: [['Autovalores de [[2, 0], [0, 7]]?', '2 e 7']],
  links: [[4, 'Transformações lineares.'], ['m10.t01', 'Equação do 2º grau.'], ['m25.t01', 'Matrizes e determinantes.']],
  exercises: [
    mc('EASY', 'direct', 'diagonal', 'Quais são os autovalores de [[3, 0], [0, −1]]?', '3 e −1', [['3 e 0', 'Os autovalores de matriz diagonal são os da diagonal.'], ['2', '2 é o traço.'], ['−3', '−3 é o determinante.']], ['Diagonal: autovalores na diagonal.']),
    mc('EASY', 'concept', 'definicao', 'v é autovetor de A com autovalor λ quando:', 'A·v = λ·v, com v ≠ 0', [['A·v = 0', 'Isso só vale para λ = 0.'], ['A = λ·v', 'Compara-se A·v com λ·v.'], ['v·λ = A', 'Uma matriz não é igual a um vetor.']], ['Definição.']),
    mc('MEDIUM', 'direct', 'polinomio', 'Quais são os autovalores de A = [[4, 1], [2, 3]]?', '2 e 5', [['4 e 3', 'Esses são os elementos da diagonal; A não é diagonal.'], ['1 e 10', 'λ² − 7λ + 10 = 0.'], ['−2 e −5', 'Soma deve ser 7 (traço).']], ['λ² − 7λ + 10 = 0.', 'λ = 2 ou 5.']),
    mc('MEDIUM', 'multi-step', 'conferir', 'O vetor (1, 2) é autovetor de [[1, 1], [4, 1]]? Com que autovalor?', 'Sim, com λ = 3', [['Sim, com λ = 2', 'A·(1, 2) = (3, 6) = 3·(1, 2).'], ['Não', 'A·(1, 2) é múltiplo de (1, 2).'], ['Sim, com λ = 6', '(3, 6) = 3·(1, 2).']], ['A·(1, 2) = (1 + 2, 4 + 2) = (3, 6).', '= 3·(1, 2).']),
    mc('HARD', 'multi-step', 'autovetor', 'Qual é um autovetor de A = [[2, 3], [0, 5]] para λ = 5?', '(1, 1)', [['(1, 0)', 'A·(1, 0) = (2, 0): autovalor 2.'], ['(0, 1)', 'A·(0, 1) = (3, 5), não é múltiplo.'], ['(3, 1)', 'A·(3, 1) = (9, 5), não é múltiplo de (3, 1).']], ['A − 5I = [[−3, 3], [0, 0]].', '−3x + 3y = 0 → y = x.']),
    mc('HARD', 'context', 'populacao', 'Uma população segue xₙ₊₁ = A·xₙ, e o maior autovalor de A é 1,2. O que acontece a longo prazo?', 'A população cresce cerca de 20% a cada período', [['A população se estabiliza', 'Isso exigiria autovalor dominante 1.'], ['A população diminui 20%', 'λ > 1 indica crescimento.'], ['A população dobra a cada período', 'O fator é 1,2, não 2.']], ['O autovalor dominante dá a taxa de crescimento.', '1,2 → +20% por período.']),
  ],
});

export const M38_LESSONS = byId([t01, t02, t03, t04, t05]);
