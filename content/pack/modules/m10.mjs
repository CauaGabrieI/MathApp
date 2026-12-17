// Pack de Matemática · Módulo 10 · Equação do 2º grau
export default {
  number: 10, id: 'math.m07', title: 'Equação do 2º grau', level: 'Nível 2 · Fundamental',
  lessons: {eq: 'math.m07.t01', delta: 'math.m07.t04', bhask: 'math.m07.t02', sp: 'math.m07.t03', sist: 'math.m07.t05', biq: 'math.m07.t07'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- reconhecer uma equação do 2º grau e seus coeficientes a, b e c;
- resolver equações incompletas sem fórmula, por fatoração ou raiz quadrada;
- usar o discriminante (Δ) para saber quantas raízes reais existem antes de calcular;
- aplicar a fórmula resolutiva (fórmula de Bhaskara) e entender de onde ela vem;
- usar soma e produto das raízes para resolver de cabeça e para montar equações;
- resolver sistemas com uma equação quadrática e equações biquadradas.

**Pré-requisitos.** Módulo 8 (produtos notáveis e fatoração) e módulo 9 (equações do 1º grau e sistemas).

**Por que importa.**

- **Escola:** é a base da função quadrática (parábola), do movimento uniformemente variado na física e de muitos problemas de área.
- **ENEM:** aparece em problemas de área, lucro máximo e lançamento de objetos.
- **Vestibular:** soma e produto, discriminante com parâmetro e biquadradas são frequentes.
- **Concurso:** resolver e interpretar raízes é cobrado diretamente.
- **Faculdade:** equações características, autovalores e otimização começam aqui.
`,

  theory: `
## 2.1 O que é uma equação do 2º grau

É toda equação que pode ser escrita como

$$
ax^2 + bx + c = 0, \\qquad a \\neq 0
$$

**a**, **b** e **c** são os **coeficientes**; c é o **termo independente**. Em 2x² − 3x + 1 = 0: a = 2, b = −3, c = 1. Se a = 0, a equação vira do 1º grau.

Uma equação do 2º grau tem **no máximo duas raízes reais**.

## 2.2 Equações incompletas

**Quando c = 0** (ax² + bx = 0): fatore x em evidência.

x² − 5x = 0 → x(x − 5) = 0 → x = 0 ou x = 5.

**Por que funciona.** Se um produto é zero, pelo menos um dos fatores é zero.

**Quando b = 0** (ax² + c = 0): isole x².

x² − 16 = 0 → x² = 16 → x = 4 ou x = −4. **Não esqueça a raiz negativa**: (−4)² também é 16.

Se x² der negativo (como x² = −9), não há raiz real.

## 2.3 A fórmula resolutiva e o discriminante

Para ax² + bx + c = 0:

$$
\\Delta = b^2 - 4ac \\qquad x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}
$$

**Δ (delta), o discriminante**, decide quantas raízes reais existem:

- Δ > 0 → duas raízes reais diferentes;
- Δ = 0 → uma raiz real (duas iguais);
- Δ < 0 → nenhuma raiz real.

**De onde vem a fórmula (completar quadrados).** Divida por a e passe c/a: x² + (b/a)x = −c/a. Some (b/2a)² dos dois lados para formar um quadrado perfeito:

$$
\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}
$$

Tirando a raiz quadrada dos dois lados (com ±) e isolando x, chega-se à fórmula. Isso mostra por que Δ < 0 não dá raiz real: um quadrado não pode ser negativo.

**Exemplo:** x² − 5x + 6 = 0 → Δ = 25 − 24 = 1 → x = (5 ± 1)/2 → x = 3 ou x = 2.

## 2.4 Soma e produto das raízes

Se x₁ e x₂ são as raízes de ax² + bx + c = 0:

$$
x_1 + x_2 = -\\frac{b}{a} \\qquad x_1 \\cdot x_2 = \\frac{c}{a}
$$

**Por que vale.** Somando as duas raízes da fórmula, os ±√Δ se cancelam: (−2b)/(2a) = −b/a. Multiplicando, aparece uma diferença de quadrados: (b² − Δ)/(4a²) = 4ac/(4a²) = c/a.

**Uso 1 (resolver de cabeça, quando a = 1):** x² − 7x + 10 = 0 → soma 7, produto 10 → raízes 2 e 5.

**Uso 2 (montar a equação):** raízes 3 e −4 → soma −1, produto −12 → x² + x − 12 = 0. A forma geral é x² − Sx + P = 0.

## 2.5 Sistemas com equação quadrática

Isole uma incógnita na equação do 1º grau e substitua na outra.

x + y = 7 e xy = 12 → y = 7 − x → x(7 − x) = 12 → x² − 7x + 12 = 0 → x = 3 ou x = 4. Os pares são (3, 4) e (4, 3).

## 2.6 Equações biquadradas

Têm a forma ax⁴ + bx² + c = 0. **Troque** y = x²: a equação vira ay² + by + c = 0. Resolva em y e depois volte: x = ±√y (só para y ≥ 0).

x⁴ − 13x² + 36 = 0 → y² − 13y + 36 = 0 → y = 4 ou y = 9 → x = ±2 ou x = ±3. São 4 raízes.
`,

  examples: `
**Exemplo 1 (incompleta).** Resolva 3x² − 12x = 0.

1. Fator comum: 3x(x − 4) = 0.
2. 3x = 0 → x = 0, ou x − 4 = 0 → x = 4.

**Resposta:** x = 0 ou x = 4.

**Exemplo 2 (fórmula).** Resolva 2x² − 3x − 2 = 0.

1. a = 2, b = −3, c = −2. Δ = 9 − 4 · 2 · (−2) = 9 + 16 = 25.
2. x = (3 ± 5)/4.
3. x = 8/4 = 2 ou x = −2/4 = −1/2.

**Resposta:** x = 2 ou x = −1/2.

**Exemplo 3 (problema de área).** Um terreno retangular tem 60 m² de área e o comprimento é 4 m maior que a largura. Quais são as medidas?

1. Largura x, comprimento x + 4: x(x + 4) = 60 → x² + 4x − 60 = 0.
2. Δ = 16 + 240 = 256; x = (−4 ± 16)/2 → x = 6 ou x = −10.
3. Medida não pode ser negativa: x = 6.

**Resposta:** 6 m por 10 m.

**Exemplo 4 (discriminante com parâmetro).** Para que valor de k a equação x² − 6x + k = 0 tem uma única raiz real?

1. Raiz única: Δ = 0.
2. 36 − 4k = 0.
3. k = 9. (A equação fica (x − 3)² = 0.)

**Resposta:** k = 9.

**Exemplo 5 (biquadrada).** Resolva x⁴ − 5x² − 36 = 0.

1. y = x²: y² − 5y − 36 = 0. Soma 5, produto −36 → y = 9 ou y = −4.
2. x² = 9 → x = ±3. x² = −4 não tem raiz real.

**Resposta:** x = 3 ou x = −3.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esquecer a raiz negativa | x² = 16 → x = 4 | x = 4 ou x = −4 |
| Dividir por x e perder a raiz zero | x² = 5x → x = 5 | x(x − 5) = 0: x = 0 ou x = 5 |
| Errar o sinal de b na fórmula | b = −3 → x = (−3 ± …) | −b = +3 |
| Calcular b² errado com b negativo | b = −3 → b² = −9 | (−3)² = 9 |
| Esquecer o sinal de c em −4ac | c = −2: Δ = 9 − 16 | −4 · 2 · (−2) = +16: Δ = 25 |
| Dividir só o √Δ por 2a | x = −b ± √Δ/2a | O 2a divide tudo: (−b ± √Δ)/(2a) |
| Soma das raízes = b | x² − 7x + 10: soma −7 | Soma = −b/a = 7 |
| Aceitar raiz que não faz sentido | Largura −10 m | Descarte as raízes impossíveis no contexto |
`,

  shortcut: `
**O atalho (soma e produto).** Quando a = 1 e as raízes são inteiras, procure dois números com **soma −b** e **produto c**.

x² − 9x + 20 = 0 → soma 9, produto 20 → 4 e 5.
x² + 2x − 15 = 0 → soma −2, produto −15 → 3 e −5.

Dica de sinais: produto positivo → raízes de mesmo sinal (o sinal da soma); produto negativo → sinais opostos (a maior em módulo tem o sinal da soma).

**Por que funciona.** Se as raízes são r e s, a equação é (x − r)(x − s) = x² − (r + s)x + rs. Comparando com x² + bx + c, r + s = −b e rs = c.

**Quando não usar.**

- Quando Δ não é um quadrado perfeito (raízes irracionais, como em x² − 4x + 1 = 0): use a fórmula.
- Quando a ≠ 1 e não dá para dividir de forma limpa: a soma é −b/a e o produto c/a, e procurar frações de cabeça é arriscado.
- Quando Δ < 0: não há dois números reais com aquela soma e aquele produto.
`,

  application: `
**Moldura de um quadro.** Uma pintura de 40 cm por 30 cm vai ganhar uma moldura de largura x, igual em todos os lados. A área total (pintura mais moldura) deve ser 2 000 cm². Qual a largura da moldura?

$$
(40 + 2x)(30 + 2x) = 2\\,000 \\;\\Rightarrow\\; 4x^2 + 140x + 1\\,200 = 2\\,000 \\;\\Rightarrow\\; x^2 + 35x - 200 = 0
$$

Δ = 1 225 + 800 = 2 025 = 45², então x = (−35 ± 45)/2: x = 5 ou x = −40. Só a positiva faz sentido: **moldura de 5 cm**, e o quadro fica com 50 cm por 40 cm. Conferência: 50 · 40 = 2 000. ✓ Situações assim (área que cresce nos dois sentidos) sempre geram uma equação do 2º grau, porque a largura aparece multiplicada por ela mesma.
`,

  exercises: [
    {level: 'easy', lesson: 'eq', skill: 'coeficientes', kind: 'concept',
      q: 'Na equação 2x² − 3x + 1 = 0, quais são os coeficientes a, b e c?', a: 'a = 2, b = −3, c = 1',
      wrong: [['a = 2, b = 3, c = 1', 'O sinal faz parte do coeficiente: b = −3.'], ['a = 1, b = −3, c = 2', 'a é o coeficiente de x², ou seja, 2.'], ['a = 2, b = −3x, c = 1', 'O coeficiente é só o número, sem a letra.']],
      steps: ['a acompanha x²: 2. b acompanha x: −3. c é o termo independente: 1.']},
    {level: 'easy', lesson: 'eq', skill: 'incompleta-b0', kind: 'direct',
      q: 'Resolva x² − 16 = 0.', a: 'x = 4 ou x = −4',
      wrong: [['x = 4', 'Faltou a raiz negativa: (−4)² = 16.'], ['x = 8 ou x = −8', 'x² = 16 → x = ±√16 = ±4.'], ['x = 16', '16 é o valor de x², não de x.']],
      steps: ['x² = 16.', 'x = ±4.']},
    {level: 'easy', lesson: 'eq', skill: 'incompleta-c0', kind: 'direct',
      q: 'Resolva x² − 5x = 0.', a: 'x = 0 ou x = 5',
      wrong: [['x = 5', 'Dividir por x faz perder a raiz x = 0.'], ['x = 0 ou x = −5', 'x − 5 = 0 dá x = 5.'], ['x = √5 ou x = −√5', 'Isso resolveria x² = 5.']],
      steps: ['x(x − 5) = 0.', 'x = 0 ou x = 5.']},
    {level: 'easy', lesson: 'delta', skill: 'calcular-delta', kind: 'direct',
      q: 'Calcule o discriminante de x² − 5x + 6 = 0.', a: 'Δ = 1',
      wrong: [['Δ = 49', 'b² − 4ac = 25 − 24, não 25 + 24.'], ['Δ = −1', '(−5)² = 25, positivo.'], ['Δ = 19', '4ac = 4 · 1 · 6 = 24, não 6.']],
      steps: ['Δ = (−5)² − 4 · 1 · 6.', '= 25 − 24 = 1.']},
    {level: 'easy', lesson: 'delta', skill: 'numero-raizes', kind: 'concept',
      q: 'Se o discriminante de uma equação do 2º grau é negativo, ela tem:', a: 'nenhuma raiz real',
      wrong: [['duas raízes reais iguais', 'Isso acontece quando Δ = 0.'], ['duas raízes reais negativas', 'O sinal de Δ não diz o sinal das raízes; Δ < 0 indica que não há raiz real.'], ['uma raiz real negativa', 'Não existe raiz quadrada real de número negativo.']],
      steps: ['x = (−b ± √Δ)/(2a).', 'Com Δ < 0, √Δ não é real: não há raízes reais.']},
    {level: 'easy', lesson: 'bhask', skill: 'bhaskara', kind: 'direct',
      q: 'Resolva x² − 5x + 6 = 0.', a: 'x = 2 ou x = 3',
      wrong: [['x = −2 ou x = −3', 'Soma das raízes = −b/a = 5, positiva.'], ['x = 1 ou x = 6', '1 · 6 = 6, mas 1 + 6 = 7, não 5.'], ['x = 5 ou x = 6', 'Esses são os coeficientes, não as raízes.']],
      steps: ['Δ = 1.', 'x = (5 ± 1)/2: 3 ou 2.']},
    {level: 'easy', lesson: 'sp', skill: 'soma-produto', kind: 'direct',
      q: 'Qual é a soma das raízes de x² − 7x + 10 = 0?', a: '7',
      wrong: [['−7', 'Soma = −b/a = −(−7)/1 = 7.'], ['10', '10 é o produto das raízes.'], ['3', '3 é a diferença entre as raízes 5 e 2.']],
      steps: ['Soma = −b/a.', '−(−7)/1 = 7.']},
    {level: 'easy', lesson: 'sp', skill: 'montar-equacao', kind: 'direct',
      q: 'Qual equação tem raízes 3 e −4?', a: 'x² + x − 12 = 0',
      wrong: [['x² − x − 12 = 0', 'Soma = −1, então o termo em x é −(−1)x = +x.'], ['x² + x + 12 = 0', 'Produto = 3 · (−4) = −12.'], ['x² − 7x + 12 = 0', 'Essa tem raízes 3 e 4.']],
      steps: ['S = 3 + (−4) = −1; P = −12.', 'x² − Sx + P = x² + x − 12 = 0.']},
    {level: 'medium', lesson: 'bhask', skill: 'bhaskara', kind: 'direct',
      q: 'Resolva 2x² − 3x − 2 = 0.', a: 'x = 2 ou x = −1/2',
      wrong: [['x = −2 ou x = 1/2', 'Os sinais trocaram: −b = +3, então x = (3 ± 5)/4.'], ['x = 2 ou x = −1', 'O denominador é 2a = 4: −2/4 = −1/2.'], ['x = 4 ou x = −1', 'O denominador é 2a = 4, não 2.']],
      steps: ['Δ = 9 + 16 = 25.', 'x = (3 ± 5)/4: 2 ou −1/2.']},
    {level: 'medium', lesson: 'delta', skill: 'delta-parametro', kind: 'multi-step',
      q: 'Para que valor de k a equação x² − 6x + k = 0 tem uma única raiz real?', a: 'k = 9',
      wrong: [['k = 6', 'Raiz única exige Δ = 36 − 4k = 0.'], ['k = 36', '36 − 4k = 0 → k = 9.'], ['k = 3', '3 é a raiz, não o valor de k.']],
      steps: ['Δ = 36 − 4k = 0.', 'k = 9.']},
    {level: 'medium', lesson: 'eq', skill: 'problema-area', kind: 'context',
      q: 'Um terreno retangular tem 60 m² de área, e o comprimento é 4 m maior que a largura. Qual é a largura?', a: '6 m',
      wrong: [['10 m', '10 m é o comprimento.'], ['−10 m', 'Medida não pode ser negativa: descarte essa raiz.'], ['15 m', '15 · 19 = 285, não 60.']],
      steps: ['x(x + 4) = 60 → x² + 4x − 60 = 0.', 'Δ = 256; x = (−4 ± 16)/2 → 6 ou −10.', 'Largura: 6 m.']},
    {level: 'medium', lesson: 'sp', skill: 'soma-produto', kind: 'direct',
      q: 'Resolva de cabeça x² + 2x − 15 = 0.', a: 'x = 3 ou x = −5',
      wrong: [['x = −3 ou x = 5', 'A soma das raízes é −2; −3 + 5 = 2.'], ['x = 3 ou x = 5', 'O produto é −15, então os sinais são opostos.'], ['x = 1 ou x = −15', '1 + (−15) = −14, não −2.']],
      steps: ['Soma −2, produto −15.', '3 + (−5) = −2 e 3 · (−5) = −15.']},
    {level: 'medium', lesson: 'sist', skill: 'sistema-quadratico', kind: 'multi-step',
      q: 'Dois números têm soma 7 e produto 12. Quais são?', a: '3 e 4',
      wrong: [['2 e 6', '2 + 6 = 8, não 7.'], ['1 e 12', '1 + 12 = 13.'], ['−3 e −4', 'A soma seria −7.']],
      steps: ['y = 7 − x: x(7 − x) = 12 → x² − 7x + 12 = 0.', 'Raízes 3 e 4.']},
    {level: 'medium', lesson: 'biq', skill: 'biquadrada', kind: 'direct',
      q: 'Quais são as raízes reais de x⁴ − 13x² + 36 = 0?', a: '−3, −2, 2 e 3',
      wrong: [['4 e 9', '4 e 9 são os valores de y = x²; falta tirar a raiz.'], ['2 e 3', 'Faltaram as raízes negativas.'], ['−9, −4, 4 e 9', 'x² = 4 dá x = ±2, e x² = 9 dá x = ±3.']],
      steps: ['y = x²: y² − 13y + 36 = 0 → y = 4 ou 9.', 'x = ±2 ou x = ±3.']},
    {level: 'medium', lesson: 'delta', skill: 'numero-raizes', kind: 'direct',
      q: 'Quantas raízes reais tem 3x² + 2x + 1 = 0?', a: 'nenhuma',
      wrong: [['duas', 'Δ = 4 − 12 = −8 < 0.'], ['uma', 'Uma raiz real exigiria Δ = 0.'], ['três', 'Uma equação do 2º grau tem no máximo duas raízes.']],
      steps: ['Δ = 2² − 4 · 3 · 1 = 4 − 12 = −8.', 'Δ < 0: nenhuma raiz real.']},
    {level: 'hard', lesson: 'biq', skill: 'biquadrada', kind: 'multi-step',
      q: 'Resolva x⁴ − 5x² − 36 = 0 nos reais.', a: 'x = 3 ou x = −3',
      wrong: [['x = ±3 ou x = ±2', 'y = −4 dá x² = −4, que não tem raiz real.'], ['x = 9 ou x = −4', 'Esses são os valores de y = x².'], ['x = 3', 'Faltou a raiz negativa, −3.']],
      steps: ['y² − 5y − 36 = 0 → y = 9 ou y = −4.', 'x² = 9 → x = ±3; x² = −4 não tem solução real.']},
    {level: 'hard', lesson: 'eq', skill: 'problema-moldura', kind: 'context',
      q: 'Uma pintura de 40 cm × 30 cm vai ganhar uma moldura de largura x em todos os lados. A área total deve ser 2 000 cm². Qual é x?', a: '5 cm',
      wrong: [['10 cm', 'Com x = 10, o quadro teria 60 × 50 = 3 000 cm².'], ['−40 cm', 'É a outra raiz, mas largura não pode ser negativa.'], ['2,5 cm', 'Com x = 2,5: 45 × 35 = 1 575 cm².']],
      steps: ['(40 + 2x)(30 + 2x) = 2 000 → x² + 35x − 200 = 0.', 'Δ = 2 025; x = (−35 ± 45)/2 → 5 ou −40.', 'x = 5 cm.']},
    {level: 'hard', lesson: 'sp', skill: 'identidade-raizes', kind: 'multi-step',
      q: 'Sendo x₁ e x₂ as raízes de x² − 6x + 4 = 0, quanto vale x₁² + x₂²?', a: '28',
      wrong: [['36', '36 = (x₁ + x₂)²; é preciso tirar 2x₁x₂ = 8.'], ['32', 'Tire 2 · produto = 8, não 4.'], ['20', 'S² − 2P = 36 − 8 = 28.']],
      steps: ['S = 6, P = 4.', 'x₁² + x₂² = S² − 2P = 36 − 8 = 28.']},
    {level: 'hard', lesson: 'delta', skill: 'delta-parametro', kind: 'multi-step',
      q: 'Para quais valores de m a equação x² + 4x + m = 0 tem duas raízes reais diferentes?', a: 'm < 4',
      wrong: [['m > 4', 'Para m > 4, Δ = 16 − 4m < 0: sem raízes reais.'], ['m = 4', 'Com m = 4, Δ = 0: uma raiz só.'], ['m < 16', 'Δ = 16 − 4m > 0 → m < 4.']],
      steps: ['Δ = 16 − 4m > 0.', '4m < 16 → m < 4.']},
    {level: 'hard', lesson: 'sist', skill: 'sistema-quadratico', kind: 'multi-step',
      q: 'Resolva o sistema x − y = 2 e x² + y² = 20. Qual é o par com x e y positivos?', a: '(4, 2)',
      wrong: [['(2, 4)', 'x − y = 2 − 4 = −2, não 2.'], ['(−2, −4)', 'Esse par também é solução, mas não tem coordenadas positivas.'], ['(5, 3)', '25 + 9 = 34, não 20.']],
      steps: ['x = y + 2: (y + 2)² + y² = 20 → 2y² + 4y − 16 = 0 → y² + 2y − 8 = 0.', 'y = 2 ou y = −4. Com y = 2, x = 4.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'eq', skill: 'problema-area', kind: 'context',
      q: 'Uma praça quadrada vai ganhar uma calçada de 2 m de largura em toda a volta. Com a calçada, a área total passa a ser 196 m². Qual é o lado da praça sem a calçada?', a: '10 m',
      wrong: [['14 m', '14 m é o lado total, com a calçada.'], ['12 m', 'A calçada fica dos dois lados: x + 4 = 14.'], ['9,8 m', '196 ÷ 20 não tem relação com o problema.'], ['49 m', '196 ÷ 4 = 49 não é o lado.']],
      steps: ['(x + 4)² = 196 → x + 4 = 14 (lado positivo).', 'x = 10 m.']},
    {style: 'vestibular', lesson: 'sp', skill: 'identidade-raizes', kind: 'multi-step',
      q: 'Se x₁ e x₂ são as raízes de 2x² − 8x + 3 = 0, então 1/x₁ + 1/x₂ vale:', a: '8/3',
      wrong: [['3/8', 'É (x₁ + x₂)/(x₁x₂) = 4/(3/2), não o inverso.'], ['4/3', 'O produto é c/a = 3/2, não 3.'], ['6', 'Multiplicou S por P em vez de dividir: S/P = 4 ÷ 3/2.'], ['−8/3', 'S = −b/a = 4, positiva.']],
      steps: ['S = 8/2 = 4; P = 3/2.', '1/x₁ + 1/x₂ = S/P = 4 ÷ 3/2 = 8/3.']},
    {style: 'concurso', lesson: 'delta', skill: 'delta-parametro', kind: 'direct',
      q: 'A equação x² − 2x + (k − 1) = 0 tem raízes reais e iguais. O valor de k é:', a: '2',
      wrong: [['1', 'Com k = 1: x² − 2x = 0, que tem duas raízes (0 e 2).'], ['0', 'Com k = 0: Δ = 4 + 4 = 8 > 0.'], ['−2', 'Δ = 4 − 4(k − 1) = 0 → k − 1 = 1.'], ['4', 'Com k = 4, Δ = 4 − 12 < 0.']],
      steps: ['Δ = 4 − 4(k − 1) = 0.', 'k − 1 = 1 → k = 2.']},
    {style: 'concurso', lesson: 'sist', skill: 'problema-quadratico', kind: 'context',
      q: 'Um grupo de amigos dividiria igualmente uma conta de R$ 240. Como 2 não puderam pagar, cada um dos outros pagou R$ 4 a mais. Quantos amigos eram no início?', a: '12',
      wrong: [['10', '10 são os que pagaram.'], ['20', 'Com 20, cada um pagaria 12; com 18, 13,33.'], ['8', 'Com 8: 30 por pessoa; com 6: 40; diferença de 10.'], ['15', 'Com 15: 16; com 13: 18,46.']],
      steps: ['240/(n − 2) = 240/n + 4.', 'Multiplicando por n(n − 2): 240n = 240(n − 2) + 4n(n − 2) → n² − 2n − 120 = 0.', 'n = 12 (a outra raiz, −10, não serve).']},
    {style: 'faculdade', lesson: 'delta', skill: 'completar-quadrado', kind: 'interpretation',
      q: 'Completando quadrados, x² − 6x + 13 pode ser escrito como (x − 3)² + 4. O que isso garante sobre a equação x² − 6x + 13 = 0?', a: 'Não tem raiz real, porque a expressão vale pelo menos 4',
      wrong: [['Tem raiz x = 3', 'Em x = 3 a expressão vale 4, não 0.'], ['Tem raízes 3 ± 2', 'Seria assim se fosse (x − 3)² − 4.'], ['Tem infinitas raízes', 'Uma equação do 2º grau tem no máximo duas.'], ['Tem uma raiz negativa', '(x − 3)² + 4 é sempre positivo.']],
      steps: ['(x − 3)² ≥ 0 para todo x real.', 'Logo (x − 3)² + 4 ≥ 4 > 0: nunca vale zero.', 'Confere com Δ = 36 − 52 = −16 < 0.']},
  ],

  summary: `
- **Forma geral:** ax² + bx + c = 0, a ≠ 0. No máximo duas raízes reais.
- **c = 0:** x(ax + b) = 0 → x = 0 ou x = −b/a.
- **b = 0:** x² = −c/a → x = ±√(−c/a), se −c/a ≥ 0.
- **Δ = b² − 4ac.** Δ > 0: duas raízes; Δ = 0: uma; Δ < 0: nenhuma real.
- **x = (−b ± √Δ)/(2a).**
- **Soma = −b/a; produto = c/a.** Equação com raízes dadas: x² − Sx + P = 0.
- **x₁² + x₂² = S² − 2P; 1/x₁ + 1/x₂ = S/P.**
- **Biquadrada:** y = x², resolva em y, volte com x = ±√y (y ≥ 0).
- **Contexto:** descarte raízes que não fazem sentido (medidas negativas).
`,

  cards: [
    ['Fórmula do discriminante', 'Δ = b² − 4ac.'],
    ['Fórmula resolutiva', 'x = (−b ± √Δ)/(2a).'],
    ['Δ < 0', 'Nenhuma raiz real.'],
    ['Soma e produto das raízes', 'Soma = −b/a; produto = c/a.'],
    ['Resolver x² − 5x = 0', 'x(x − 5) = 0: x = 0 ou x = 5.'],
    ['Resolver x² = 16', 'x = 4 ou x = −4.'],
    ['Equação com raízes 3 e −4', 'x² + x − 12 = 0.'],
    ['Como resolver uma biquadrada?', 'Troque y = x², resolva e volte com x = ±√y.'],
    ['x₁² + x₂² em função de S e P', 'S² − 2P.'],
    ['Raiz única em x² − 6x + k = 0', 'Δ = 0: k = 9.'],
  ],

  minitest: [
    {lesson: 'eq', skill: 'incompleta-c0', kind: 'direct', q: 'Resolva 3x² − 12x = 0.', a: 'x = 0 ou x = 4',
      wrong: [['x = 4', 'Faltou a raiz x = 0.'], ['x = 0 ou x = −4', 'x − 4 = 0 dá x = 4.'], ['x = ±2', 'Isso resolveria 3x² − 12 = 0.'], ['x = 0 ou x = 12', '3x(x − 4) = 0: a outra raiz é 4.']],
      steps: ['3x(x − 4) = 0.', 'x = 0 ou x = 4.']},
    {lesson: 'delta', skill: 'calcular-delta', kind: 'direct', q: 'Qual é o discriminante de 2x² − 3x − 2 = 0?', a: '25',
      wrong: [['−7', '−4ac = −4 · 2 · (−2) = +16.'], ['1', '9 + 16 = 25.'], ['13', '4ac = 16, não 4.'], ['−25', 'b² = 9 é positivo e −4ac = +16.']],
      steps: ['Δ = (−3)² − 4 · 2 · (−2).', '= 9 + 16 = 25.']},
    {lesson: 'bhask', skill: 'bhaskara', kind: 'direct', q: 'Resolva x² − 4x − 5 = 0.', a: 'x = 5 ou x = −1',
      wrong: [['x = −5 ou x = 1', 'Soma das raízes = 4, não −4.'], ['x = 5 ou x = 1', 'O produto é −5: sinais opostos.'], ['x = 4 ou x = −5', '4 e −5 são coeficientes.'], ['x = 2 ± √5', 'Δ = 16 + 20 = 36, quadrado perfeito.']],
      steps: ['Δ = 16 + 20 = 36.', 'x = (4 ± 6)/2: 5 ou −1.']},
    {lesson: 'sp', skill: 'soma-produto', kind: 'direct', q: 'Qual é o produto das raízes de 3x² − 9x + 6 = 0?', a: '2',
      wrong: [['6', 'Produto = c/a = 6/3.'], ['3', '3 é a soma: −(−9)/3.'], ['−2', 'c/a = 6/3 = +2.'], ['18', 'Produto é c dividido por a, não multiplicado.']],
      steps: ['Produto = c/a.', '6/3 = 2.']},
    {lesson: 'biq', skill: 'biquadrada', kind: 'direct', q: 'Quantas raízes reais tem x⁴ − 10x² + 9 = 0?', a: '4',
      wrong: [['2', 'y = 1 e y = 9 são positivos: cada um dá duas raízes.'], ['1', 'x = ±1 e x = ±3.'], ['3', 'São ±1 e ±3: quatro valores.'], ['0', 'y = 1 e y = 9 são positivos, então há raízes reais.']],
      steps: ['y² − 10y + 9 = 0 → y = 1 ou y = 9.', 'x = ±1 e x = ±3: 4 raízes.']},
  ],
  review: 'questão 1 → seção 2.2; questões 2 e 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.6.',
};
