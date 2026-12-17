// Pack de Matemática · Módulo 24 · Geometria analítica e cônicas
export default {
  number: 24, id: 'math.m17', title: 'Geometria analítica e cônicas', level: 'Nível 3 · Médio',
  lessons: {dist: 'math.m17.t01', pm: 'math.m17.t02', coef: 'math.m17.t03', reta: 'math.m17.t04', paral: 'math.m17.t05', inter: 'math.m17.t06', circ: 'math.m17.t07', area: 'math.m17.t08', conic: 'math.m25.t06'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- calcular a distância entre dois pontos e o ponto médio de um segmento;
- encontrar o coeficiente angular e a equação de uma reta, e reconhecer retas paralelas e perpendiculares;
- achar a interseção de retas e a distância de um ponto a uma reta;
- escrever e interpretar a equação de uma circunferência;
- calcular áreas por coordenadas e reconhecer elipse, hipérbole e parábola.

**Pré-requisitos.** Módulo 11 (Pitágoras), módulo 15 (função afim) e módulo 20 (determinantes).

**Por que importa.**

- **Escola:** une álgebra e geometria: toda figura vira equação, e toda equação vira figura.
- **ENEM:** mapas com coordenadas, distâncias em plantas, retas de custo e localização em grades.
- **Vestibular:** retas perpendiculares, circunferência e distância de ponto a reta são clássicos.
- **Concurso:** geometria analítica básica em provas de exatas.
- **Faculdade:** é a base do Cálculo em várias variáveis, da computação gráfica, do GPS e da robótica.
`,

  theory: `
## 2.1 Distância e ponto médio

Dados A(x₁, y₁) e B(x₂, y₂):

$$
d_{AB} = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\qquad M = \\left( \\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2} \\right)
$$

**Por que a distância é assim.** Ligando A e B e traçando um segmento horizontal e um vertical, forma-se um triângulo retângulo de catetos |x₂ − x₁| e |y₂ − y₁|. A distância é a hipotenusa (Pitágoras).

O **ponto médio** tem como coordenadas as médias das coordenadas dos extremos.

## 2.2 Coeficiente angular e equação da reta

O **coeficiente angular** (inclinação) da reta que passa por A e B é

$$
m = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan \\theta
$$

(θ é o ângulo da reta com o eixo x). m > 0: reta sobe; m < 0: desce; m = 0: horizontal. Reta vertical não tem m (x₂ = x₁).

**Equação da reta** que passa por (x₀, y₀) com inclinação m:

$$
y - y_0 = m(x - x_0)
$$

Formas: **reduzida** y = mx + n (n é onde corta o eixo y); **geral** ax + by + c = 0.

**Três pontos alinhados:** o determinante com as coordenadas (e uma coluna de 1) vale zero, ou as inclinações AB e BC são iguais.

## 2.3 Paralelas, perpendiculares e interseção

- **Paralelas:** mesmo coeficiente angular (m₁ = m₂).
- **Perpendiculares:** m₁ · m₂ = −1 (as inclinações são "inversas e opostas": 2 e −1/2).

**Por que −1.** Girar uma reta de 90° troca os papéis de "andar em x" e "andar em y" e inverte um dos sentidos: a inclinação Δy/Δx vira −Δx/Δy.

A **interseção** de duas retas é a solução do sistema formado por suas equações (Módulo 9).

**Distância de ponto a reta:** de P(x₀, y₀) à reta ax + by + c = 0,

$$
d = \\frac{|a x_0 + b y_0 + c|}{\\sqrt{a^2 + b^2}}
$$

## 2.4 Circunferência

A circunferência de centro C(a, b) e raio r é o conjunto dos pontos a distância r de C:

$$
(x - a)^2 + (y - b)^2 = r^2
$$

Ela vem diretamente da fórmula da distância. Ex.: centro (2, −1), raio 3 → (x − 2)² + (y + 1)² = 9.

Da **forma geral** x² + y² − 4x + 2y − 4 = 0, completa-se quadrados para achar centro e raio: (x − 2)² + (y + 1)² = 4 + 4 + 1 = 9.

**Posição de um ponto:** compare a distância ao centro com r (dentro, sobre, fora). **Reta e circunferência:** compare a distância do centro à reta com r (secante se menor, tangente se igual, externa se maior).

## 2.5 Área por coordenadas

A área de um triângulo de vértices A, B, C é

$$
\\text{Área} = \\frac{1}{2} \\left| \\det \\begin{pmatrix} x_A & y_A & 1 \\\\ x_B & y_B & 1 \\\\ x_C & y_C & 1 \\end{pmatrix} \\right|
$$

Se o determinante dá zero, os pontos estão alinhados (não há triângulo).

## 2.6 Cônicas

As **cônicas** aparecem cortando um cone duplo por um plano:

- **Elipse:** soma das distâncias a dois pontos fixos (focos) constante. Órbitas dos planetas. Ex.: x²/25 + y²/9 = 1 (semieixos 5 e 3).
- **Hipérbole:** diferença das distâncias aos focos constante (em módulo). Ex.: x²/16 − y²/9 = 1.
- **Parábola:** pontos à mesma distância de um foco e de uma reta (diretriz). Antenas parabólicas e faróis usam essa propriedade: raios paralelos refletem no foco.
- **Circunferência:** caso especial da elipse com os dois focos no mesmo ponto.
`,

  examples: `
**Exemplo 1 (distância).** Calcule a distância entre A(1, 2) e B(7, 10).

1. Δx = 6, Δy = 8.
2. d = √(36 + 64) = √100.
3. d = 10.

**Resposta:** 10.

**Exemplo 2 (equação da reta).** Ache a equação da reta que passa por (1, 3) e (4, 9).

1. m = (9 − 3)/(4 − 1) = 2.
2. y − 3 = 2(x − 1) → y = 2x + 1.
3. Conferência: x = 4 → y = 9. ✓

**Resposta:** y = 2x + 1.

**Exemplo 3 (perpendicular).** Ache a reta perpendicular a y = 2x + 1 que passa por (4, 1).

1. m perpendicular: −1/2.
2. y − 1 = −1/2 (x − 4) → y = −x/2 + 3.

**Resposta:** y = −x/2 + 3.

**Exemplo 4 (circunferência).** Determine centro e raio de x² + y² − 6x + 4y − 12 = 0.

1. Agrupe: (x² − 6x) + (y² + 4y) = 12.
2. Complete: (x − 3)² − 9 + (y + 2)² − 4 = 12.
3. (x − 3)² + (y + 2)² = 25.

**Resposta:** centro (3, −2), raio 5.

**Exemplo 5 (área).** Calcule a área do triângulo de vértices (0, 0), (6, 0) e (2, 4).

1. det = 0 · (0 − 4) − 0 · (6 − 2) + 1 · (24 − 0) = 24.
2. Área = |24|/2 = 12.
3. Conferência: base 6 (no eixo x), altura 4 → 6 · 4/2 = 12. ✓

**Resposta:** 12.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esquecer a raiz na distância | d = 36 + 64 = 100 | d = √100 = 10 |
| Subtrair no ponto médio | M = ((7 − 1)/2, …) | M = ((1 + 7)/2, …) |
| Inverter Δx e Δy | m = (x₂ − x₁)/(y₂ − y₁) | m = Δy/Δx |
| Perpendicular com mesma inclinação negativa | m = 2 → m⊥ = −2 | m⊥ = −1/2 |
| Sinal do centro na circunferência | (x − 2)² + (y + 1)² → centro (−2, 1) | Centro (2, −1) |
| Raio = r² | (x − 3)² + (y + 2)² = 25 → raio 25 | Raio 5 |
| Esquecer o 1/2 e o módulo na área | Área = det | Área = metade do módulo do det |
`,

  shortcut: `
**O atalho (perpendicular "vira e troca o sinal").** Para achar a inclinação perpendicular, **inverta a fração e troque o sinal**: 3/4 → −4/3; −2 → 1/2; 5 → −1/5.

Na forma geral, é ainda mais rápido: a reta perpendicular a ax + by + c = 0 tem a forma **bx − ay + k = 0**. Ex.: perpendicular a 2x + 3y − 6 = 0 → 3x − 2y + k = 0; depois ache k pelo ponto.

**Por que funciona.** Na forma geral ax + by + c = 0, a inclinação é −a/b; na reta bx − ay + k = 0, é b/a. O produto (−a/b) · (b/a) dá −1.

**Quando não usar.**

- Se uma das retas é **vertical** (x = constante), a perpendicular é horizontal (y = constante), e não há inclinação para inverter.
- Para paralelas, não inverta: mantenha a mesma inclinação.
- Confira sempre substituindo o ponto dado na equação final.
`,

  application: `
**Onde instalar uma antena?** Três bairros ficam nos pontos A(0, 0), B(8, 0) e C(0, 6) de um mapa (em km). Uma antena deve ficar à mesma distância dos três. Onde instalá-la?

O ponto equidistante de três pontos é o centro da circunferência que passa por eles. Como o ângulo em A é reto, esse centro é o ponto médio da hipotenusa BC:

$$
M = \\left(\\frac{8 + 0}{2},\\ \\frac{0 + 6}{2}\\right) = (4, 3) \\qquad r = \\sqrt{4^2 + 3^2} = 5
$$

A antena fica em (4, 3), a 5 km de cada bairro. Conferência: distância de (4, 3) a B(8, 0) = √(16 + 9) = 5. ✓ Esse raciocínio (achar um ponto a distâncias dadas) é o mesmo que o GPS usa para descobrir sua posição a partir das distâncias aos satélites.
`,

  exercises: [
    {level: 'easy', lesson: 'dist', skill: 'distancia', kind: 'direct',
      q: 'Qual é a distância entre A(1, 2) e B(7, 10)?', a: '10',
      wrong: [['14', 'Δx + Δy = 14; a distância usa Pitágoras.'], ['100', '100 é d²; falta a raiz.'], ['√28', 'Somam-se os quadrados, não as diferenças.']],
      steps: ['√(6² + 8²) = √100 = 10.']},
    {level: 'easy', lesson: 'pm', skill: 'ponto-medio', kind: 'direct',
      q: 'Qual é o ponto médio de A(2, −4) e B(8, 6)?', a: '(5, 1)',
      wrong: [['(3, 5)', 'Isso é metade da diferença; o ponto médio usa a soma.'], ['(10, 2)', 'Faltou dividir por 2.'], ['(5, −1)', '(−4 + 6)/2 = 1.']],
      steps: ['((2 + 8)/2, (−4 + 6)/2) = (5, 1).']},
    {level: 'easy', lesson: 'coef', skill: 'coeficiente-angular', kind: 'direct',
      q: 'Qual é o coeficiente angular da reta que passa por (1, 3) e (4, 9)?', a: '2',
      wrong: [['1/2', 'm = Δy/Δx = 6/3, não Δx/Δy.'], ['6', '6 é Δy; divida por Δx = 3.'], ['3', '3 é Δx.']],
      steps: ['m = (9 − 3)/(4 − 1) = 2.']},
    {level: 'easy', lesson: 'reta', skill: 'coeficiente-linear', kind: 'concept',
      q: 'Em que ponto a reta y = 3x − 5 corta o eixo y?', a: '(0, −5)',
      wrong: [['(−5, 0)', 'No eixo y, x = 0.'], ['(5/3, 0)', '(5/3, 0) é onde corta o eixo x.'], ['(0, 3)', '3 é o coeficiente angular.']],
      steps: ['x = 0 → y = −5.']},
    {level: 'easy', lesson: 'paral', skill: 'paralelas', kind: 'concept',
      q: 'Qual reta é paralela a y = 2x + 1?', a: 'y = 2x − 7',
      wrong: [['y = −2x + 1', 'Paralelas têm o mesmo coeficiente angular (2).'], ['y = x/2 + 1', 'Inclinação 1/2 é diferente de 2.'], ['y = −x/2 + 3', 'Essa é perpendicular.']],
      steps: ['Mesmo m = 2.']},
    {level: 'easy', lesson: 'circ', skill: 'centro-raio', kind: 'direct',
      q: 'Quais são o centro e o raio de (x − 2)² + (y + 1)² = 9?', a: 'centro (2, −1), raio 3',
      wrong: [['centro (−2, 1), raio 3', 'Os sinais dentro dos parênteses se invertem: x − 2 → 2.'], ['centro (2, −1), raio 9', '9 é r²; o raio é 3.'], ['centro (2, 1), raio 3', 'y + 1 = y − (−1): b = −1.']],
      steps: ['(x − a)² + (y − b)² = r²: a = 2, b = −1, r = 3.']},
    {level: 'easy', lesson: 'dist', skill: 'distancia-origem', kind: 'direct',
      q: 'Qual é a distância do ponto (−3, 4) à origem?', a: '5',
      wrong: [['7', '|−3| + 4 = 7 não é a distância.'], ['1', '−3 + 4 = 1 não é a distância.'], ['25', '25 é d².']],
      steps: ['√(9 + 16) = 5.']},
    {level: 'easy', lesson: 'paral', skill: 'perpendicular', kind: 'direct',
      q: 'Qual é o coeficiente angular de uma reta perpendicular a y = 3x + 2?', a: '−1/3',
      wrong: [['−3', 'Além de trocar o sinal, inverta: −1/3.'], ['1/3', 'Também é preciso trocar o sinal.'], ['3', '3 é da reta paralela.']],
      steps: ['m₁ · m₂ = −1 → m₂ = −1/3.']},
    {level: 'medium', lesson: 'reta', skill: 'equacao-reta', kind: 'direct',
      q: 'Qual é a equação da reta que passa por (1, 3) e (4, 9)?', a: 'y = 2x + 1',
      wrong: [['y = 2x + 3', 'Com x = 1, y deve ser 3: n = 3 − 2 = 1.'], ['y = x/2 + 5/2', 'A inclinação é 2, não 1/2.'], ['y = 6x − 3', 'A inclinação é 6/3 = 2.']],
      steps: ['m = 2.', 'y − 3 = 2(x − 1) → y = 2x + 1.']},
    {level: 'medium', lesson: 'paral', skill: 'reta-perpendicular', kind: 'multi-step',
      q: 'Qual é a reta perpendicular a y = 2x + 1 que passa por (4, 1)?', a: 'y = −x/2 + 3',
      wrong: [['y = 2x − 7', 'Essa é paralela, não perpendicular.'], ['y = −2x + 9', 'A inclinação perpendicular é −1/2, não −2.'], ['y = −x/2 + 1', 'Com x = 4, y deve ser 1: n = 1 + 2 = 3.']],
      steps: ['m = −1/2.', 'y − 1 = −1/2 (x − 4) → y = −x/2 + 3.']},
    {level: 'medium', lesson: 'inter', skill: 'intersecao', kind: 'direct',
      q: 'Em que ponto se cortam as retas y = 2x − 1 e y = −x + 5?', a: '(2, 3)',
      wrong: [['(3, 2)', 'x e y estão trocados.'], ['(4, 7)', '2x − 1 = −x + 5 → x = 2.'], ['(2, 5)', 'Com x = 2, y = 3.']],
      steps: ['2x − 1 = −x + 5 → x = 2.', 'y = 3.']},
    {level: 'medium', lesson: 'circ', skill: 'completar-quadrado', kind: 'multi-step',
      q: 'Quais são o centro e o raio de x² + y² − 6x + 4y − 12 = 0?', a: 'centro (3, −2), raio 5',
      wrong: [['centro (−3, 2), raio 5', 'Os sinais: −6x vem de (x − 3)².'], ['centro (3, −2), raio √12', 'Somam-se 9 e 4 a 12: r² = 25.'], ['centro (6, −4), raio 5', 'O centro é metade dos coeficientes, com sinal trocado.']],
      steps: ['(x − 3)² + (y + 2)² = 12 + 9 + 4 = 25.', 'Centro (3, −2), raio 5.']},
    {level: 'medium', lesson: 'area', skill: 'area-determinante', kind: 'direct',
      q: 'Qual é a área do triângulo de vértices (0, 0), (6, 0) e (2, 4)?', a: '12',
      wrong: [['24', '24 é o determinante; a área é metade.'], ['48', '6 · 4 · 2 não é a área.'], ['10', 'Base 6 e altura 4: 6 · 4/2 = 12.']],
      steps: ['det = 24.', 'Área = 24/2 = 12.']},
    {level: 'medium', lesson: 'reta', skill: 'alinhamento', kind: 'concept',
      q: 'Os pontos (1, 1), (3, 5) e (5, k) estão alinhados. Qual é k?', a: '9',
      wrong: [['7', 'A inclinação é (5 − 1)/(3 − 1) = 2: de x = 3 a x = 5, y sobe 4.'], ['10', '5 + 4 = 9.'], ['5', 'Com k = 5 os pontos não ficam alinhados.']],
      steps: ['m = 2.', 'k = 5 + 2 · 2 = 9.']},
    {level: 'medium', lesson: 'circ', skill: 'posicao-ponto', kind: 'concept',
      q: 'O ponto (5, 3) está dentro, sobre ou fora da circunferência x² + y² = 25?', a: 'fora',
      wrong: [['dentro', '5² + 3² = 34 > 25.'], ['sobre', 'Sobre seria se 5² + 3² = 25.'], ['não dá para saber', 'Basta comparar 34 com 25.']],
      steps: ['Distância² = 34 > r² = 25 → fora.']},
    {level: 'hard', lesson: 'inter', skill: 'distancia-ponto-reta', kind: 'multi-step',
      q: 'Qual é a distância do ponto (1, 2) à reta 3x + 4y − 1 = 0?', a: '2',
      wrong: [['10', '10 é o numerador; divida por √(9 + 16) = 5.'], ['12/5', '3 + 8 − 1 = 10, não 12.'], ['5', '5 é o denominador.']],
      steps: ['|3 + 8 − 1| = 10.', '√(9 + 16) = 5.', 'd = 10/5 = 2.']},
    {level: 'hard', lesson: 'circ', skill: 'reta-tangente', kind: 'multi-step',
      q: 'A reta y = k é tangente à circunferência (x − 1)² + (y − 2)² = 9. Quais são os valores de k?', a: 'k = 5 ou k = −1',
      wrong: [['k = 3 ou k = −3', 'O centro está em y = 2: a tangente fica 3 unidades acima ou abaixo.'], ['k = 5', 'Também há a tangente por baixo.'], ['k = 2', 'y = 2 passa pelo centro: é secante.']],
      steps: ['Distância do centro (y = 2) à reta y = k deve ser 3.', 'k = 2 ± 3: 5 ou −1.']},
    {level: 'hard', lesson: 'circ', skill: 'circunscrita', kind: 'context',
      q: 'Três bairros ficam em A(0, 0), B(8, 0) e C(0, 6) (km). Onde instalar uma antena à mesma distância dos três?', a: '(4, 3), a 5 km de cada',
      wrong: [['(8/3, 2), o baricentro', 'O baricentro não fica à mesma distância dos vértices.'], ['(0, 0), no vértice A', 'A está a 8 km de B e 6 km de C.'], ['(4, 0), no meio de AB', 'De (4, 0) até C a distância é √52.']],
      steps: ['Triângulo retângulo em A: o centro é o ponto médio de BC.', 'M = (4, 3); r = 5.']},
    {level: 'hard', lesson: 'conic', skill: 'elipse', kind: 'concept',
      q: 'A elipse x²/25 + y²/9 = 1 corta os eixos em quais pontos?', a: '(±5, 0) e (0, ±3)',
      wrong: [['(±25, 0) e (0, ±9)', 'Os semieixos são as raízes: 5 e 3.'], ['(±3, 0) e (0, ±5)', 'O 25 está sob o x²: semieixo 5 no eixo x.'], ['(±5, 0) e (0, ±5)', 'Isso seria uma circunferência de raio 5.']],
      steps: ['y = 0 → x² = 25 → x = ±5.', 'x = 0 → y² = 9 → y = ±3.']},
    {level: 'hard', lesson: 'pm', skill: 'simetrico', kind: 'multi-step',
      q: 'M(3, 4) é o ponto médio de AB, com A(1, 7). Quais são as coordenadas de B?', a: '(5, 1)',
      wrong: [['(2; 5,5)', 'Isso é o ponto médio de A e M.'], ['(4, 11)', 'A + M não dá B.'], ['(1, −3)', '2 · 4 − 7 = 1, e 2 · 3 − 1 = 5.']],
      steps: ['B = 2M − A.', '(6 − 1, 8 − 7) = (5, 1).']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'dist', skill: 'mapa-coordenadas', kind: 'context',
      q: 'Num mapa quadriculado (cada quadrado tem 1 km de lado), uma escola fica em (2, 3) e uma praça em (8, 11). Qual é a distância em linha reta?', a: '10 km',
      wrong: [['14 km', '14 km é o caminho andando pelas ruas (6 + 8).'], ['100 km', '100 é d².'], ['7 km', 'Metade de 14 não é a distância em linha reta.'], ['√28 km', 'Somam-se os quadrados: 36 + 64.']],
      steps: ['Δx = 6, Δy = 8.', 'd = √100 = 10 km.']},
    {style: 'vestibular', lesson: 'paral', skill: 'perpendicular-geral', kind: 'multi-step',
      q: 'A reta que passa por (1, 2) e é perpendicular a 2x + 3y − 6 = 0 tem equação:', a: '3x − 2y + 1 = 0',
      wrong: [['2x + 3y − 8 = 0', 'Essa é paralela à reta dada.'], ['3x + 2y − 7 = 0', 'A perpendicular é bx − ay + k = 0: 3x − 2y.'], ['3x − 2y − 1 = 0', 'Com (1, 2): 3 − 4 + k = 0 → k = 1.'], ['2x − 3y + 4 = 0', 'Os coeficientes devem trocar de lugar.']],
      steps: ['Perpendicular: 3x − 2y + k = 0.', '3 − 4 + k = 0 → k = 1.']},
    {style: 'concurso', lesson: 'circ', skill: 'equacao-circunferencia', kind: 'direct',
      q: 'A circunferência de centro (−1, 4) e raio 2 tem equação:', a: '(x + 1)² + (y − 4)² = 4',
      wrong: [['(x − 1)² + (y + 4)² = 4', 'Os sinais trocam: centro (−1, 4) → x + 1 e y − 4.'], ['(x + 1)² + (y − 4)² = 2', 'O lado direito é r² = 4.'], ['(x − 1)² + (y − 4)² = 4', 'x − (−1) = x + 1.'], ['x² + y² = 4', 'Essa tem centro na origem.']],
      steps: ['(x − (−1))² + (y − 4)² = 2².']},
    {style: 'concurso', lesson: 'area', skill: 'area-determinante', kind: 'direct',
      q: 'A área do triângulo de vértices (1, 1), (4, 1) e (1, 5) é:', a: '6',
      wrong: [['12', '12 é o determinante; divida por 2.'], ['5', '5 é a hipotenusa.'], ['7', 'Catetos 3 e 4: 3 · 4/2 = 6.'], ['20', 'Não é 4 · 5.']],
      steps: ['Catetos: 3 (horizontal) e 4 (vertical).', 'Área = 3 · 4/2 = 6.']},
    {style: 'faculdade', lesson: 'conic', skill: 'parabola-foco', kind: 'interpretation',
      q: 'Por que antenas parabólicas têm a forma de uma parábola girada?', a: 'Porque raios paralelos ao eixo, ao refletir na superfície, convergem para o foco',
      wrong: [['Porque a parábola tem a maior área possível', 'A propriedade usada é a reflexão para o foco.'], ['Porque é mais fácil de fabricar que um disco plano', 'Um disco plano é mais fácil, mas não concentra o sinal.'], ['Porque a parábola é uma circunferência deformada', 'A circunferência é caso especial da elipse, não da parábola.'], ['Porque a parábola reflete os raios para longe do foco', 'É o contrário: concentra no foco.']],
      steps: ['Propriedade refletora: raios paralelos ao eixo → foco.', 'O receptor fica no foco.']},
  ],

  summary: `
- **Distância:** √[(Δx)² + (Δy)²]. **Ponto médio:** média das coordenadas.
- **Coeficiente angular:** m = Δy/Δx = tan θ.
- **Reta:** y − y₀ = m(x − x₀); reduzida y = mx + n; geral ax + by + c = 0.
- **Paralelas:** m₁ = m₂. **Perpendiculares:** m₁ · m₂ = −1.
- **Interseção:** resolva o sistema.
- **Distância ponto-reta:** |ax₀ + by₀ + c|/√(a² + b²).
- **Circunferência:** (x − a)² + (y − b)² = r². Da forma geral, complete quadrados.
- **Área:** |det|/2. det = 0 → alinhados.
- **Cônicas:** elipse (soma das distâncias), hipérbole (diferença), parábola (foco e diretriz).
`,

  cards: [
    ['Distância entre dois pontos', '√[(x₂ − x₁)² + (y₂ − y₁)²].'],
    ['Ponto médio', '((x₁ + x₂)/2, (y₁ + y₂)/2).'],
    ['Coeficiente angular', 'm = Δy/Δx.'],
    ['Retas perpendiculares', 'm₁ · m₂ = −1.'],
    ['Equação da circunferência', '(x − a)² + (y − b)² = r².'],
    ['Centro de (x − 2)² + (y + 1)² = 9', '(2, −1), raio 3.'],
    ['Distância de ponto a reta', '|ax₀ + by₀ + c|/√(a² + b²).'],
    ['Área de triângulo por coordenadas', '|det|/2.'],
    ['Três pontos alinhados', 'Determinante zero.'],
    ['Elipse', 'Soma das distâncias aos focos é constante.'],
  ],

  minitest: [
    {lesson: 'dist', skill: 'distancia', kind: 'direct', q: 'Qual é a distância entre (0, 0) e (5, 12)?', a: '13',
      wrong: [['17', '5 + 12 não é a distância.'], ['169', '169 é d².'], ['7', '12 − 5 não é a distância.'], ['√119', 'Somam-se os quadrados.']],
      steps: ['√(25 + 144) = 13.']},
    {lesson: 'pm', skill: 'ponto-medio', kind: 'direct', q: 'Qual é o ponto médio de (−2, 3) e (4, 7)?', a: '(1, 5)',
      wrong: [['(3, 2)', 'Isso é metade da diferença.'], ['(2, 10)', 'Faltou dividir por 2.'], ['(1, 2)', '(3 + 7)/2 = 5.'], ['(−1, 5)', '(−2 + 4)/2 = 1.']],
      steps: ['((−2 + 4)/2, (3 + 7)/2) = (1, 5).']},
    {lesson: 'coef', skill: 'coeficiente-angular', kind: 'direct', q: 'Qual é o coeficiente angular da reta por (2, 5) e (6, −3)?', a: '−2',
      wrong: [['2', 'y diminui quando x aumenta: m negativo.'], ['−1/2', 'm = Δy/Δx = −8/4.'], ['−8', '−8 é Δy.'], ['4', '4 é Δx.']],
      steps: ['(−3 − 5)/(6 − 2) = −8/4 = −2.']},
    {lesson: 'paral', skill: 'perpendicular', kind: 'direct', q: 'As retas y = 4x + 1 e y = −x/4 + 3 são:', a: 'perpendiculares',
      wrong: [['paralelas', 'Paralelas teriam o mesmo m.'], ['coincidentes', 'Têm inclinações diferentes.'], ['concorrentes, mas não perpendiculares', '4 · (−1/4) = −1: são perpendiculares.'], ['iguais', 'As equações são diferentes.']],
      steps: ['4 · (−1/4) = −1.']},
    {lesson: 'circ', skill: 'centro-raio', kind: 'direct', q: 'Qual é o raio de x² + (y − 3)² = 16?', a: '4',
      wrong: [['16', '16 é r².'], ['3', '3 é a ordenada do centro.'], ['8', '√16 = 4.'], ['2', '√16 = 4, não 2.']],
      steps: ['r² = 16 → r = 4.']},
  ],
  review: 'questões 1 e 2 → seção 2.1; questão 3 → seção 2.2; questão 4 → seção 2.3; questão 5 → seção 2.4.',
};
