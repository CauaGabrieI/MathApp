// Pack de Matemática · Módulo 30 · Vetores e álgebra linear
export default {
  number: 30, id: 'math.m38', title: 'Vetores e álgebra linear', level: 'Nível 4 · Avançado',
  lessons: {vet: 'math.m38.t01', prod: 'math.m38.t02', esp: 'math.m38.t03', trans: 'math.m38.t04', auto: 'math.m38.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- operar vetores no plano e no espaço e calcular módulos;
- usar produto escalar (ângulos, perpendicularidade, trabalho) e produto vetorial (áreas);
- reconhecer dependência linear, base e dimensão;
- representar transformações lineares por matrizes e interpretar o determinante;
- calcular autovalores e autovetores de matrizes 2 × 2.

**Pré-requisitos.** Módulo 20 (matrizes e determinantes), módulo 24 (geometria analítica) e módulo 17 (trigonometria).

**Por que importa.**

- **Escola:** vetores são a linguagem da Física (forças, velocidades).
- **ENEM:** deslocamentos e composição de forças aparecem em Ciências da Natureza.
- **Vestibular:** vetores e produto escalar caem no IME, no ITA e em provas de Física.
- **Concurso:** álgebra linear é obrigatória em engenharia, computação e estatística.
- **Faculdade:** computação gráfica, aprendizado de máquina, mecânica quântica e redes usam matrizes, bases e autovalores.
`,

  theory: `
## 2.1 Vetores

Um vetor tem **módulo** (tamanho), **direção** e **sentido**. Em coordenadas, v = (a, b) ou (a, b, c).

- O vetor de A para B é AB = B − A.
- Soma e multiplicação por número: coordenada a coordenada.
- Módulo:

$$
|v| = \\sqrt{a^2 + b^2 + c^2}
$$

O **versor** v/|v| tem módulo 1 e a mesma direção e sentido de v.

## 2.2 Produto escalar e produto vetorial

$$
u \\cdot v = u_1 v_1 + u_2 v_2 + u_3 v_3 = |u|\\,|v| \\cos\\theta
$$

- u · v = 0 ⇔ u e v são **perpendiculares**.
- O **trabalho** de uma força F num deslocamento d é W = F · d.

O **produto vetorial** (no ℝ³) é um vetor perpendicular a u e v:

$$
u \\times v = (u_2 v_3 - u_3 v_2,\\ u_3 v_1 - u_1 v_3,\\ u_1 v_2 - u_2 v_1)
$$

Seu módulo é a **área do paralelogramo** formado por u e v (metade dela é a área do triângulo).

## 2.3 Espaços vetoriais, base e dimensão

- **Combinação linear:** w = a·u + b·v.
- **Linearmente independentes (LI):** nenhum vetor é combinação dos outros.
- **Base:** conjunto LI que gera o espaço. **Dimensão:** número de vetores da base.
- Teste prático: n vetores do ℝⁿ são LI ⇔ o determinante da matriz formada por eles é diferente de 0.

## 2.4 Transformações lineares

T é **linear** se T(u + v) = T(u) + T(v) e T(k·u) = k·T(u). Toda transformação linear do ℝⁿ é uma matriz, cujas **colunas** são as imagens da base canônica.

$$
R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\operatorname{sen}\\theta \\\\ \\operatorname{sen}\\theta & \\cos\\theta \\end{pmatrix}
$$

é a rotação de ângulo θ. O módulo do determinante é o **fator de área**; determinante negativo inverte a orientação.

## 2.5 Autovalores e autovetores

v ≠ 0 é **autovetor** de A, com **autovalor** λ, se

$$
A\\,v = \\lambda\\,v
$$

Os autovalores são as raízes de det(A − λI) = 0. Para 2 × 2:

$$
\\lambda^2 - (\\text{traço})\\,\\lambda + \\det A = 0
$$

A soma dos autovalores é o traço; o produto é o determinante.
`,

  examples: `
**Exemplo 1 (módulo).** Um drone vai de (0, 0, 0) a (2, 3, 6) metros. Qual a distância em linha reta?

1. v = (2, 3, 6).
2. |v| = √(4 + 9 + 36) = √49 = 7.

**Resposta:** 7 m.

**Exemplo 2 (ângulo).** Qual o ângulo entre u = (1, 0) e v = (1, 1)?

1. u · v = 1; |u| = 1; |v| = √2.
2. cos θ = 1/√2 → θ = 45°.

**Resposta:** 45°.

**Exemplo 3 (área).** Calcule a área do triângulo de vértices O(0, 0, 0), A(2, 0, 0) e B(0, 3, 0).

1. u = (2, 0, 0), v = (0, 3, 0).
2. u × v = (0·0 − 0·3, 0·0 − 2·0, 2·3 − 0·0) = (0, 0, 6).
3. Área = 6/2 = 3. Conferência: triângulo retângulo de catetos 2 e 3. ✓

**Resposta:** 3.

**Exemplo 4 (independência).** Os vetores (1, 0, 1), (0, 1, 1) e (1, 1, 0) formam uma base do ℝ³?

1. det = 1·(0 − 1) − 0·(0 − 1) + 1·(0 − 1) = −2.
2. det ≠ 0: são LI; 3 vetores LI no ℝ³ formam base.

**Resposta:** sim.

**Exemplo 5 (autovalores).** Ache autovalores e autovetores de A = [[4, 1], [2, 3]].

1. Traço 7, det 10: λ² − 7λ + 10 = 0 → λ = 2 ou 5.
2. λ = 5: (A − 5I)v = 0 → −x + y = 0 → v = (1, 1).
3. λ = 2: 2x + y = 0 → v = (1, −2).
4. Conferência: A·(1, −2) = (2, −4) = 2·(1, −2). ✓

**Resposta:** λ = 5 com (1, 1); λ = 2 com (1, −2).
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Vetor AB como A − B | A(1, 2), B(4, 6): AB = (−3, −4) | AB = B − A = (3, 4) |
| Módulo da soma = soma dos módulos | (3, 4) + (5, −10): 5 + 11,2 | Some antes: (8, −6), módulo 10 |
| Produto escalar dar vetor | (1, 2) · (3, 4) = (3, 8) | 3 + 8 = 11 |
| Comutar o produto vetorial | u × v = v × u | v × u = −(u × v) |
| Matriz com imagens nas linhas | T(1, 0) vai na 1ª linha | Vai na 1ª coluna |
| Translação ser linear | T(x) = x + 1 | T(0) ≠ 0: não é linear |
| Autovetor nulo | v = (0, 0) serve | Autovetor é não nulo |
`,

  shortcut: `
**O atalho (autovalores 2 × 2 sem determinante).** Para A = [[a, b], [c, d]], os autovalores têm:

- **soma** = a + d (traço);
- **produto** = ad − bc (determinante).

Basta achar dois números com essa soma e esse produto. Ex.: [[4, 1], [2, 3]]: soma 7, produto 10 → **2 e 5**.

**Por que funciona.** det(A − λI) = λ² − (a + d)λ + (ad − bc), e pela soma e produto das raízes (Girard), a soma é a + d e o produto é ad − bc.

**Quando não usar.**

- Se os autovalores não são inteiros, use a fórmula de Bhaskara no polinômio característico.
- Para matrizes 3 × 3, a soma ainda é o traço e o produto ainda é o determinante, mas há um terceiro número a descobrir.
- Matrizes triangulares já mostram os autovalores na diagonal.
`,

  application: `
**Como o computador gira uma imagem.** Cada ponto (x, y) de uma figura é multiplicado pela matriz de rotação. Para girar 90° no sentido anti-horário:

$$
\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} -y \\\\ x \\end{pmatrix}
$$

O canto (3, 1) de uma foto vai para (−1, 3). Como o determinante é 1, a área da foto não muda. Para girar e ampliar 2 vezes, multiplica-se a matriz por 2, e a área fica 4 vezes maior (det = 4). Placas de vídeo fazem bilhões dessas multiplicações por segundo em jogos e animações.
`,

  exercises: [
    {level: 'easy', lesson: 'vet', skill: 'soma', kind: 'direct',
      q: 'Com u = (1, −2, 3) e v = (2, 2, −1), quanto é u + v?', a: '(3, 0, 2)',
      wrong: [['(−1, −4, 4)', 'Isso é u − v.'], ['(2, −4, −3)', 'Isso multiplica as coordenadas.'], ['(3, 0, 4)', '3 + (−1) = 2.']],
      steps: ['(1 + 2, −2 + 2, 3 − 1) = (3, 0, 2).']},
    {level: 'easy', lesson: 'vet', skill: 'modulo', kind: 'direct',
      q: 'Qual é o módulo de v = (2, 3, 6)?', a: '7',
      wrong: [['11', '2 + 3 + 6 não é o módulo.'], ['49', '49 é |v|².'], ['√11', 'Some os quadrados: 4 + 9 + 36.']],
      steps: ['√49 = 7.']},
    {level: 'easy', lesson: 'prod', skill: 'escalar', kind: 'direct',
      q: 'Quanto é (3, −1) · (2, 4)?', a: '2',
      wrong: [['(6, −4)', 'O produto escalar é um número.'], ['10', '6 − 4 = 2.'], ['−2', '3 · 2 = 6; −1 · 4 = −4; soma 2.']],
      steps: ['6 − 4 = 2.']},
    {level: 'easy', lesson: 'prod', skill: 'perpendicular', kind: 'concept',
      q: 'Os vetores (4, 6) e (3, −2) são:', a: 'perpendiculares',
      wrong: [['paralelos', '(3, −2) não é múltiplo de (4, 6).'], ['iguais', 'Têm coordenadas diferentes.'], ['de mesmo módulo', '√52 e √13 são diferentes.']],
      steps: ['12 − 12 = 0 → perpendiculares.']},
    {level: 'easy', lesson: 'esp', skill: 'dimensao', kind: 'concept',
      q: 'Quantos vetores tem uma base do ℝ²?', a: '2',
      wrong: [['1', 'Um só vetor gera apenas uma reta.'], ['3', 'Três vetores no ℝ² são sempre LD.'], ['infinitos', 'Há infinitas bases, mas cada uma tem 2 vetores.']],
      steps: ['Dimensão do ℝ² = 2.']},
    {level: 'easy', lesson: 'trans', skill: 'aplicar', kind: 'direct',
      q: 'Quanto é [[2, 0], [0, 3]] · (4, −1)?', a: '(8, −3)',
      wrong: [['(8, 3)', '3 · (−1) = −3.'], ['(6, −1)', 'Multiplique: 2 · 4 = 8.'], ['(2, 12)', 'Linha vezes coluna.']],
      steps: ['(2 · 4, 3 · (−1)) = (8, −3).']},
    {level: 'easy', lesson: 'auto', skill: 'diagonal', kind: 'direct',
      q: 'Quais são os autovalores de [[5, 0], [0, 2]]?', a: '5 e 2',
      wrong: [['7', '7 é o traço.'], ['10', '10 é o determinante.'], ['5 e 0', 'A diagonal é 5 e 2.']],
      steps: ['Matriz diagonal: autovalores na diagonal.']},
    {level: 'easy', lesson: 'trans', skill: 'linear', kind: 'concept',
      q: 'Qual condição toda transformação linear satisfaz?', a: 'T(0) = 0',
      wrong: [['T(x) = x', 'Isso é só a identidade.'], ['T(1) = 1', 'Uma escala por 2 tem T(1) = 2.'], ['T(x) > 0', 'Linearidade não exige sinal.']],
      steps: ['T(0) = T(0 · v) = 0 · T(v) = 0.']},
    {level: 'medium', lesson: 'vet', skill: 'versor', kind: 'multi-step',
      q: 'Qual é o versor de v = (6, 8)?', a: '(0,6; 0,8)',
      wrong: [['(6, 8)', 'Seu módulo é 10, não 1.'], ['(3, 4)', 'Seu módulo é 5.'], ['(0,8; 0,6)', 'As coordenadas não trocam de lugar.']],
      steps: ['|v| = 10.', 'v/10 = (0,6; 0,8).']},
    {level: 'medium', lesson: 'prod', skill: 'angulo', kind: 'multi-step',
      q: 'Qual é o ângulo entre u = (1, 1) e v = (−1, 1)?', a: '90°',
      wrong: [['45°', 'u · v = −1 + 1 = 0.'], ['180°', 'Seriam opostos; aqui o produto é 0.'], ['0°', 'Não são paralelos.']],
      steps: ['u · v = 0 → 90°.']},
    {level: 'medium', lesson: 'prod', skill: 'trabalho', kind: 'context',
      q: 'Uma força F = (6, 8) N desloca um objeto d = (3, 0) m. Qual é o trabalho?', a: '18 J',
      wrong: [['30 J', '|F| · |d| = 30 só se fossem paralelos.'], ['42 J', '8 · 0 = 0.'], ['24 J', '6 · 3 + 8 · 0 = 18.']],
      steps: ['W = 6 · 3 + 8 · 0 = 18 J.']},
    {level: 'medium', lesson: 'prod', skill: 'area', kind: 'multi-step',
      q: 'Qual é a área do triângulo de vértices O(0, 0, 0), A(2, 0, 0) e B(0, 3, 0)?', a: '3',
      wrong: [['6', '6 é o paralelogramo; o triângulo é metade.'], ['5', 'Não se somam os lados.'], ['1,5', '|u × v| = 6; metade é 3.']],
      steps: ['u × v = (0, 0, 6).', 'Área = 6/2 = 3.']},
    {level: 'medium', lesson: 'esp', skill: 'parametro-ld', kind: 'multi-step',
      q: 'Para que k os vetores (2, k) e (3, 6) são LD?', a: '4',
      wrong: [['9', 'det = 12 − 3k = 0 → k = 4.'], ['3', '12 − 9 ≠ 0.'], ['−4', '12 + 12 ≠ 0.']],
      steps: ['det = 2 · 6 − 3k = 0.', 'k = 4.']},
    {level: 'medium', lesson: 'trans', skill: 'rotacao', kind: 'direct',
      q: 'Girando (3, 1) de 90° no sentido anti-horário, que ponto se obtém?', a: '(−1, 3)',
      wrong: [['(1, −3)', 'Isso é girar 90° no sentido horário.'], ['(−3, −1)', 'Isso é girar 180°.'], ['(1, 3)', '(x, y) → (−y, x).']],
      steps: ['(x, y) → (−y, x) = (−1, 3).']},
    {level: 'medium', lesson: 'auto', skill: 'polinomio', kind: 'direct',
      q: 'Quais são os autovalores de [[2, 1], [1, 2]]?', a: '1 e 3',
      wrong: [['2 e 2', 'A matriz não é diagonal.'], ['4 e 3', 'Soma 4 (traço), produto 3 (det): 1 e 3.'], ['−1 e −3', 'A soma deve ser 4.']],
      steps: ['λ² − 4λ + 3 = 0.', 'λ = 1 ou 3.']},
    {level: 'hard', lesson: 'prod', skill: 'vetorial', kind: 'multi-step',
      q: 'Quanto é (2, 1, 0) × (1, 3, 0)?', a: '(0, 0, 5)',
      wrong: [['(0, 0, 7)', '2 · 3 − 1 · 1 = 5.'], ['(2, 3, 0)', 'Isso multiplica coordenada a coordenada.'], ['(0, 0, −5)', 'Esse é (1, 3, 0) × (2, 1, 0).']],
      steps: ['(1·0 − 0·3, 0·1 − 2·0, 2·3 − 1·1) = (0, 0, 5).']},
    {level: 'hard', lesson: 'esp', skill: 'base', kind: 'multi-step',
      q: 'Os vetores (1, 2, 3), (0, 1, 4) e (0, 0, 2) formam uma base do ℝ³?', a: 'Sim, o determinante é 2',
      wrong: [['Não, o determinante é 0', 'Matriz triangular: det = 1 · 1 · 2 = 2.'], ['Não, porque têm zeros', 'Zeros não impedem a independência.'], ['Sim, o determinante é 6', 'O produto da diagonal é 2.']],
      steps: ['Matriz triangular: det = produto da diagonal = 2 ≠ 0.', 'LI → base.']},
    {level: 'hard', lesson: 'trans', skill: 'area', kind: 'interpretation',
      q: 'A matriz [[3, 2], [1, 4]] transforma um quadrado de área 2. Qual é a nova área?', a: '20',
      wrong: [['10', 'Esse é o determinante; multiplique pela área 2.'], ['28', 'det = 12 − 2 = 10.'], ['14', 'det = 3 · 4 − 2 · 1 = 10.']],
      steps: ['det = 10.', '2 · 10 = 20.']},
    {level: 'hard', lesson: 'auto', skill: 'autovetor', kind: 'multi-step',
      q: 'Qual é um autovetor de A = [[4, 1], [2, 3]] associado a λ = 2?', a: '(1, −2)',
      wrong: [['(1, 1)', 'Esse é do autovalor 5.'], ['(2, 1)', 'A · (2, 1) = (9, 7).'], ['(1, 2)', 'A · (1, 2) = (6, 8).']],
      steps: ['A − 2I = [[2, 1], [2, 1]].', '2x + y = 0 → (1, −2).', 'A · (1, −2) = (2, −4). ✓']},
    {level: 'hard', lesson: 'auto', skill: 'traco-det', kind: 'concept',
      q: 'Uma matriz 2 × 2 tem autovalores 3 e −2. Quais são seu traço e seu determinante?', a: 'traço 1, determinante −6',
      wrong: [['traço −6, determinante 1', 'Traço é a soma; determinante, o produto.'], ['traço 5, determinante 6', '3 + (−2) = 1; 3 · (−2) = −6.'], ['traço 1, determinante 6', 'O produto é negativo.']],
      steps: ['Soma: 1.', 'Produto: −6.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'vet', skill: 'deslocamento', kind: 'context',
      q: 'Um entregador anda 6 quadras para o leste e depois 8 para o norte. Cada quadra tem 100 m. Qual a distância em linha reta entre o início e o fim?', a: '1 000 m',
      wrong: [['1 400 m', '1 400 m é o caminho percorrido (6 + 8).'], ['700 m', 'Não é a média.'], ['10 000 m', 'O deslocamento é (6, 8) quadras = 10 quadras.'], ['200 m', '8 − 6 não é a distância.']],
      steps: ['Deslocamento (6, 8) quadras.', 'Módulo 10 quadras = 1 000 m.']},
    {style: 'vestibular', lesson: 'prod', skill: 'perpendicular', kind: 'multi-step',
      q: 'Os vetores u = (m, 2, −1) e v = (3, m, 4) são perpendiculares quando m vale:', a: '4/5',
      wrong: [['4', 'u · v = 3m + 2m − 4 = 5m − 4.'], ['−4/5', '5m − 4 = 0 → m = 4/5.'], ['5/4', 'É 4/5.'], ['0', '5 · 0 − 4 ≠ 0.']],
      steps: ['u · v = 3m + 2m − 4 = 0.', 'm = 4/5.']},
    {style: 'vestibular', lesson: 'trans', skill: 'composicao', kind: 'multi-step',
      q: 'Aplicando ao ponto (1, 0) uma rotação de 90° anti-horária e depois uma reflexão no eixo x, obtém-se:', a: '(0, −1)',
      wrong: [['(0, 1)', 'A reflexão troca o sinal de y.'], ['(−1, 0)', 'A rotação leva (1, 0) a (0, 1).'], ['(1, 0)', 'O ponto muda.'], ['(0, 0)', 'Rotações e reflexões não anulam vetores.']],
      steps: ['Rotação: (1, 0) → (0, 1).', 'Reflexão no eixo x: (0, 1) → (0, −1).']},
    {style: 'concurso', lesson: 'esp', skill: 'ld', kind: 'concept',
      q: 'No ℝ³, um conjunto com 4 vetores é necessariamente:', a: 'linearmente dependente',
      wrong: [['linearmente independente', 'A dimensão do ℝ³ é 3.'], ['uma base do ℝ³', 'Base do ℝ³ tem 3 vetores.'], ['formado por vetores perpendiculares', 'No ℝ³, no máximo 3 são perpendiculares entre si.'], ['gerador do ℝ³', 'Pode gerar só um plano.']],
      steps: ['Mais vetores que a dimensão → LD.']},
    {style: 'faculdade', lesson: 'auto', skill: 'interpretacao', kind: 'interpretation',
      q: 'Uma matriz A tem autovetor v = (1, 1) com autovalor 3. O que A faz com o vetor (2, 2)?', a: 'Leva em (6, 6)',
      wrong: [['Leva em (2, 2)', 'Ele é esticado 3 vezes.'], ['Leva em (5, 5)', 'É 3 · (2, 2), não (2, 2) + 3.'], ['Não dá para saber', '(2, 2) = 2v também é autovetor.'], ['Leva em (6, 2)', 'As duas coordenadas são multiplicadas.']],
      steps: ['(2, 2) = 2v.', 'A · 2v = 2 · 3v = (6, 6).']},
  ],

  summary: `
- **Vetores:** AB = B − A; operações coordenada a coordenada; |v| = √(soma dos quadrados).
- **Escalar:** u · v = Σ uᵢvᵢ = |u||v| cos θ; zero ⇔ perpendiculares; trabalho W = F · d.
- **Vetorial:** u × v ⟂ u e v; |u × v| = área do paralelogramo.
- **LI, base, dimensão:** n vetores do ℝⁿ são LI ⇔ det ≠ 0.
- **Transformação linear:** matriz com as imagens da base nas colunas; |det| = fator de área.
- **Autovalores:** det(A − λI) = 0; soma = traço, produto = det.
`,

  cards: [
    ['Vetor AB', 'B − A.'],
    ['Módulo de (a, b, c)', '√(a² + b² + c²).'],
    ['Produto escalar', 'Σ uᵢvᵢ = |u||v| cos θ.'],
    ['u · v = 0', 'u e v são perpendiculares.'],
    ['|u × v|', 'Área do paralelogramo de lados u e v.'],
    ['Vetores LI', 'Nenhum é combinação linear dos outros.'],
    ['Dimensão', 'Número de vetores de uma base.'],
    ['Matriz de uma transformação', 'Colunas = imagens da base canônica.'],
    ['Autovetor', 'A·v = λ·v com v ≠ 0.'],
    ['Autovalores 2 × 2', 'Soma = traço; produto = determinante.'],
  ],

  minitest: [
    {lesson: 'vet', skill: 'modulo', kind: 'direct', q: 'Qual é o módulo de (8, −6)?', a: '10',
      wrong: [['14', '8 + 6 não é o módulo.'], ['2', '8 − 6 não é o módulo.'], ['100', '100 é |v|².'], ['√28', '64 + 36 = 100.']],
      steps: ['√(64 + 36) = 10.']},
    {lesson: 'prod', skill: 'escalar', kind: 'direct', q: 'Quanto é (1, 2, 3) · (4, 0, −1)?', a: '1',
      wrong: [['(4, 0, −3)', 'O resultado é um número.'], ['7', '4 + 0 − 3 = 1.'], ['−1', '4 − 3 = 1.'], ['5', 'Some 4, 0 e −3.']],
      steps: ['4 + 0 − 3 = 1.']},
    {lesson: 'esp', skill: 'ld', kind: 'direct', q: 'Os vetores (1, 3) e (2, 6) são:', a: 'LD',
      wrong: [['LI', '(2, 6) = 2 · (1, 3).'], ['perpendiculares', '(1, 3) · (2, 6) = 20 ≠ 0.'], ['uma base do ℝ²', 'São LD.'], ['nulos', 'Nenhum deles é nulo.']],
      steps: ['det = 6 − 6 = 0.']},
    {lesson: 'trans', skill: 'matriz', kind: 'direct', q: 'T(1, 0) = (0, 1) e T(0, 1) = (−1, 0). Qual é a matriz de T?', a: '[[0, −1], [1, 0]]',
      wrong: [['[[0, 1], [−1, 0]]', 'As imagens vão nas colunas.'], ['[[1, 0], [0, 1]]', 'Essa é a identidade.'], ['[[−1, 0], [0, 1]]', 'Essa é a reflexão no eixo y.'], ['[[0, 1], [1, 0]]', 'Coluna 2 é (−1, 0).']],
      steps: ['Coluna 1: (0, 1); coluna 2: (−1, 0).', 'É a rotação de 90°.']},
    {lesson: 'auto', skill: 'polinomio', kind: 'direct', q: 'Quais são os autovalores de [[3, 1], [0, 1]]?', a: '3 e 1',
      wrong: [['4', '4 é o traço.'], ['3 e 0', 'A diagonal é 3 e 1.'], ['1 e 1', 'Triangular: diagonal 3 e 1.'], ['3', 'São dois autovalores.']],
      steps: ['Triangular: autovalores na diagonal.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
