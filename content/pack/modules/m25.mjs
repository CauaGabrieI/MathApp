// Pack de Matemática · Módulo 25 · Números complexos e polinômios
export default {
  number: 25, id: 'math.m33', title: 'Números complexos e polinômios', level: 'Nível 3 · Médio',
  lessons: {cx: 'math.m25.t03', pol: 'math.m07.t06'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- operar com a unidade imaginária i e com números complexos na forma a + bi;
- calcular conjugado, módulo e potências de i;
- somar, multiplicar e dividir polinômios;
- usar o teorema do resto e o dispositivo de Briot-Ruffini;
- relacionar raízes e coeficientes de um polinômio (Girard).

**Pré-requisitos.** Módulo 8 (expressões e fatoração), módulo 10 (equação do 2º grau) e módulo 17 (trigonometria, para a forma polar).

**Por que importa.**

- **Escola:** completa os conjuntos numéricos: toda equação do 2º grau passa a ter solução.
- **ENEM:** aparece pouco; polinômios surgem em problemas de modelagem e área.
- **Vestibular:** complexos, Briot-Ruffini e relações de Girard são muito cobrados.
- **Concurso:** polinômios e restos em provas de exatas.
- **Faculdade:** complexos são a linguagem de circuitos elétricos, ondas e sinais; polinômios aproximam funções no Cálculo.
`,

  theory: `
## 2.1 A unidade imaginária

Nos reais, x² = −1 não tem solução. Cria-se um número novo, **i**, com

$$
i^2 = -1
$$

Assim, √−9 = 3i e x² + 4 = 0 tem raízes ±2i.

**Potências de i** se repetem de 4 em 4: i⁰ = 1, i¹ = i, i² = −1, i³ = −i, i⁴ = 1, … Para calcular iⁿ, use o **resto de n por 4**. Ex.: i⁴³ → 43 = 4 · 10 + 3 → i³ = −i.

## 2.2 Forma algébrica e operações

Um **número complexo** é z = a + bi, com a = Re(z) (parte real) e b = Im(z) (parte imaginária).

- **Soma:** some reais com reais e imaginárias com imaginárias: (2 + 3i) + (1 − 5i) = 3 − 2i.
- **Produto:** distributiva, lembrando i² = −1: (2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 5 + i.
- **Conjugado:** z̄ = a − bi. O produto z · z̄ = a² + b² é sempre real.
- **Divisão:** multiplique em cima e embaixo pelo conjugado do denominador:

$$
\\frac{5 + i}{1 - i} = \\frac{(5 + i)(1 + i)}{(1 - i)(1 + i)} = \\frac{5 + 6i + i^2}{2} = \\frac{4 + 6i}{2} = 2 + 3i
$$

## 2.3 Plano de Argand-Gauss, módulo e forma polar

Cada z = a + bi vira o ponto (a, b) no plano. O **módulo** é a distância à origem:

$$
|z| = \\sqrt{a^2 + b^2}
$$

O **argumento** θ é o ângulo com o eixo real. A **forma trigonométrica** é z = |z|(cos θ + i sen θ). Ex.: z = 1 + i → |z| = √2, θ = 45°.

**Por que isso é útil.** Multiplicar complexos na forma polar é fácil: **multiplicam-se os módulos e somam-se os argumentos**. Multiplicar por i é girar 90°.

## 2.4 Polinômios e operações

Um **polinômio** é P(x) = aₙxⁿ + … + a₁x + a₀. O **grau** é o maior expoente com coeficiente não nulo.

- **Valor numérico:** P(2) é o resultado de trocar x por 2.
- **Soma:** somam-se os termos semelhantes.
- **Produto:** distributiva; os graus se somam. Ex.: (x + 2)(x² − x + 3) = x³ + x² + x + 6.
- **Divisão:** P(x) = D(x) · Q(x) + R(x), com grau de R menor que o de D.

## 2.5 Teorema do resto e Briot-Ruffini

**Teorema do resto:** o resto da divisão de P(x) por (x − a) é **P(a)**.

**Consequência (teorema de D'Alembert):** P é divisível por (x − a) se e só se P(a) = 0, ou seja, a é **raiz**.

**Briot-Ruffini** divide por (x − a) usando só os coeficientes. Para P(x) = x³ − 6x² + 11x − 6 dividido por (x − 1):

| a = 1 | 1 | −6 | 11 | −6 |
| --- | --- | --- | --- | --- |
| | 1 | −5 | 6 | **0** |

Baixe o primeiro coeficiente; multiplique por a e some ao próximo; repita. Quociente x² − 5x + 6, resto 0.

## 2.6 Raízes e relações de Girard

**Teorema fundamental da álgebra:** todo polinômio de grau n ≥ 1 tem exatamente n raízes complexas (contando multiplicidade).

Se os coeficientes são reais e a + bi é raiz, então **a − bi também é** (raízes complexas vêm em pares conjugados).

**Girard** para ax³ + bx² + cx + d = 0, com raízes r₁, r₂, r₃:

$$
r_1 + r_2 + r_3 = -\\frac{b}{a} \\qquad r_1 r_2 + r_1 r_3 + r_2 r_3 = \\frac{c}{a} \\qquad r_1 r_2 r_3 = -\\frac{d}{a}
$$
`,

  examples: `
**Exemplo 1 (potência de i).** Calcule i⁴³.

1. 43 ÷ 4 = 10, resto 3.
2. i⁴³ = i³ = −i.

**Resposta:** −i.

**Exemplo 2 (produto).** Calcule (2 + 3i)(1 − i).

1. 2 · 1 = 2; 2 · (−i) = −2i; 3i · 1 = 3i; 3i · (−i) = −3i².
2. −3i² = −3 · (−1) = +3.
3. Soma: 2 + 3 + (−2i + 3i) = 5 + i.

**Resposta:** 5 + i.

**Exemplo 3 (divisão).** Calcule (5 + i)/(1 − i).

1. Multiplique por (1 + i)/(1 + i).
2. Numerador: 5 + 5i + i + i² = 4 + 6i. Denominador: 1 − i² = 2.
3. (4 + 6i)/2 = 2 + 3i.
4. Conferência: (2 + 3i)(1 − i) = 5 + i (Exemplo 2). ✓

**Resposta:** 2 + 3i.

**Exemplo 4 (teorema do resto).** Qual é o resto de P(x) = x³ − 2x + 5 dividido por (x − 2)?

1. Resto = P(2).
2. P(2) = 8 − 4 + 5 = 9.

**Resposta:** 9.

**Exemplo 5 (Briot-Ruffini e raízes).** Sabendo que 1 é raiz de x³ − 6x² + 11x − 6 = 0, ache as outras raízes.

1. Briot-Ruffini com a = 1: coeficientes 1, −5, 6, resto 0.
2. Quociente: x² − 5x + 6 = 0 → raízes 2 e 3.
3. Conferência (Girard): 1 + 2 + 3 = 6 = −(−6)/1 ✓; 1 · 2 · 3 = 6 = −(−6)/1 ✓.

**Resposta:** 1, 2 e 3.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esquecer que i² = −1 | (2 + 3i)(1 − i) = 2 + i − 3i² = −1 + i | −3i² = +3 → 5 + i |
| Dividir parte por parte | (5 + i)/(1 − i) = 5 + (−i) | Multiplique pelo conjugado |
| Módulo sem raiz | módulo de 3 + 4i = 25 | módulo de 3 + 4i = 5 |
| Conjugado trocando a parte real | conj(2 + 3i) = −2 + 3i | 2 − 3i |
| Potência de i pelo expoente inteiro | i⁴³ = i⁴³ "não dá" | Use o resto de 43 por 4 |
| Sinal no teorema do resto | Resto por (x + 2) é P(2) | x + 2 = x − (−2): resto P(−2) |
| Esquecer coeficiente zero no Briot-Ruffini | x³ − 2x + 5 → 1, −2, 5 | 1, 0, −2, 5 |
`,

  shortcut: `
**O atalho (soma dos coeficientes e P(1)).** A **soma dos coeficientes** de um polinômio é **P(1)**. E o **termo independente** é **P(0)**.

- Soma dos coeficientes de (2x − 1)⁵: P(1) = (2 − 1)⁵ = 1, sem expandir nada.
- 1 é raiz quando a soma dos coeficientes dá zero: x³ − 6x² + 11x − 6 → 1 − 6 + 11 − 6 = 0. ✓

**Por que funciona.** Trocar x por 1 transforma cada termo aₖxᵏ em aₖ.

**Quando não usar.**

- Para achar **outras** raízes, P(1) não basta: teste P(−1) (soma alternada) e os divisores do termo independente.
- Se o polinômio tem várias variáveis, troque **todas** por 1.
- Para coeficientes não inteiros, a raiz racional pode não estar entre os divisores do termo independente.
`,

  application: `
**Circuitos de corrente alternada.** Engenheiros representam a "resistência" de um circuito (a impedância) como um número complexo: a parte real é o resistor e a parte imaginária vem de bobinas e capacitores. Num circuito com resistor de 3 Ω e bobina de 4 Ω, a impedância é

$$
Z = 3 + 4i \\qquad |Z| = \\sqrt{3^2 + 4^2} = 5\\ \\Omega
$$

Com tensão de 220 V, a corrente tem intensidade 220/5 = 44 A. O argumento (cerca de 53°) diz o atraso entre tensão e corrente. Somar dois trechos em série é somar os complexos: (3 + 4i) + (1 − 4i) = 4, ou seja, o capacitor "cancelou" a bobina.
`,

  exercises: [
    {level: 'easy', lesson: 'cx', skill: 'unidade-imaginaria', kind: 'direct',
      q: 'Quanto vale √−49?', a: '7i',
      wrong: [['−7', '(−7)² = 49, não −49.'], ['7', '7² = 49.'], ['49i', 'A raiz de 49 é 7.']],
      steps: ['√−49 = √49 · √−1 = 7i.']},
    {level: 'easy', lesson: 'cx', skill: 'potencia-i', kind: 'direct',
      q: 'Quanto vale i⁴³?', a: '−i',
      wrong: [['i', 'O resto de 43 por 4 é 3: i³ = −i.'], ['−1', '−1 é i², resto 2.'], ['1', '1 é i⁴, resto 0.']],
      steps: ['43 = 4 · 10 + 3.', 'i³ = −i.']},
    {level: 'easy', lesson: 'cx', skill: 'soma-complexos', kind: 'direct',
      q: 'Quanto é (2 + 3i) + (1 − 5i)?', a: '3 − 2i',
      wrong: [['3 + 8i', '3i + (−5i) = −2i.'], ['1 + 8i', 'Some as partes reais: 2 + 1 = 3.'], ['−2i', 'Faltou a parte real 3.']],
      steps: ['Real: 2 + 1 = 3; imaginária: 3 − 5 = −2.']},
    {level: 'easy', lesson: 'cx', skill: 'conjugado', kind: 'concept',
      q: 'Qual é o conjugado de 4 − 7i?', a: '4 + 7i',
      wrong: [['−4 + 7i', 'A parte real não muda.'], ['−4 − 7i', 'Esse é o oposto, não o conjugado.'], ['7 − 4i', 'Não se trocam as partes de lugar.']],
      steps: ['Troca-se o sinal da parte imaginária.']},
    {level: 'easy', lesson: 'cx', skill: 'modulo', kind: 'direct',
      q: 'Qual é o módulo de 3 + 4i?', a: '5',
      wrong: [['7', '3 + 4 não é o módulo.'], ['25', '25 é |z|².'], ['√7', 'Somam-se os quadrados: 9 + 16.']],
      steps: ['√(9 + 16) = 5.']},
    {level: 'easy', lesson: 'pol', skill: 'valor-numerico', kind: 'direct',
      q: 'Se P(x) = 2x³ − x + 4, quanto vale P(−1)?', a: '3',
      wrong: [['5', '2 · (−1)³ = −2, não 2.'], ['−3', '−2 + 1 + 4 = 3.'], ['7', '−(−1) = +1; total 3.']],
      steps: ['2 · (−1) − (−1) + 4 = −2 + 1 + 4 = 3.']},
    {level: 'easy', lesson: 'pol', skill: 'grau', kind: 'concept',
      q: 'Qual é o grau do produto (x² + 1)(x³ − 2x)?', a: '5',
      wrong: [['6', 'Os graus se somam: 2 + 3.'], ['3', '3 é o grau do maior fator.'], ['1', 'Os graus não se subtraem.']],
      steps: ['x² · x³ = x⁵.']},
    {level: 'easy', lesson: 'pol', skill: 'teorema-resto', kind: 'direct',
      q: 'Qual é o resto de P(x) = x³ − 2x + 5 dividido por (x − 2)?', a: '9',
      wrong: [['1', 'P(−2) = −8 + 4 + 5 = 1; o divisor x − 2 pede P(2).'], ['5', '5 é P(0).'], ['17', '2³ = 8; 8 − 4 + 5 = 9.']],
      steps: ['P(2) = 8 − 4 + 5 = 9.']},
    {level: 'medium', lesson: 'cx', skill: 'produto-complexos', kind: 'direct',
      q: 'Quanto é (2 + 3i)(1 − i)?', a: '5 + i',
      wrong: [['−1 + i', 'O −3i² vira +3, não −3.'], ['2 − 3i', 'Não se multiplicam só as partes correspondentes.'], ['5 − i', '−2i + 3i = +i.']],
      steps: ['2 − 2i + 3i − 3i².', '= 2 + 3 + i = 5 + i.']},
    {level: 'medium', lesson: 'cx', skill: 'divisao-complexos', kind: 'multi-step',
      q: 'Quanto é (5 + i)/(1 − i)?', a: '2 + 3i',
      wrong: [['5 − i', 'Não se divide parte por parte.'], ['4 + 6i', 'Faltou dividir por (1 − i)(1 + i) = 2.'], ['3 + 2i', 'Numerador: 5 + 6i + i² = 4 + 6i; dividido por 2 dá 2 + 3i.']],
      steps: ['Multiplique por (1 + i).', '(4 + 6i)/2 = 2 + 3i.']},
    {level: 'medium', lesson: 'cx', skill: 'equacao-complexa', kind: 'direct',
      q: 'Quais são as raízes de x² − 4x + 13 = 0?', a: '2 + 3i e 2 − 3i',
      wrong: [['4 + 6i e 4 − 6i', 'Divida por 2a = 2: (4 ± 6i)/2.'], ['2 + 3 e 2 − 3', 'Δ = −36 < 0: √−36 = 6i.'], ['−2 + 3i e −2 − 3i', '−b = 4: (4 ± 6i)/2 = 2 ± 3i.']],
      steps: ['Δ = 16 − 52 = −36.', 'x = (4 ± 6i)/2 = 2 ± 3i.']},
    {level: 'medium', lesson: 'pol', skill: 'produto-polinomios', kind: 'direct',
      q: 'Quanto é (x + 2)(x² − x + 3)?', a: 'x³ + x² + x + 6',
      wrong: [['x³ + 2x² + 3x + 6', '−x² + 2x² = x², e 3x − 2x = x.'], ['x³ − x² + 3x + 6', 'Faltou somar 2x² ao −x².'], ['x³ + x² + 5x + 6', '3x − 2x = x.']],
      steps: ['x³ − x² + 3x + 2x² − 2x + 6.', '= x³ + x² + x + 6.']},
    {level: 'medium', lesson: 'pol', skill: 'briot-ruffini', kind: 'multi-step',
      q: 'Qual é o quociente de x³ − 6x² + 11x − 6 por (x − 1)?', a: 'x² − 5x + 6',
      wrong: [['x² − 7x + 18', 'No Briot-Ruffini, multiplica-se por a = 1 e soma-se: −6 + 1 = −5.'], ['x² − 6x + 11', 'Esses são só os coeficientes originais.'], ['x² + 5x + 6', '1 · 1 + (−6) = −5.']],
      steps: ['Coeficientes: 1 | −6 + 1 = −5 | 11 − 5 = 6 | −6 + 6 = 0.']},
    {level: 'medium', lesson: 'pol', skill: 'soma-coeficientes', kind: 'concept',
      q: 'Qual é a soma dos coeficientes de (2x − 1)⁵?', a: '1',
      wrong: [['32', '2⁵ é o coeficiente de x⁵; a soma é P(1) = 1⁵.'], ['−1', 'P(1) = (2 − 1)⁵ = 1.'], ['10', 'Não se multiplica 2 por 5.']],
      steps: ['Soma dos coeficientes = P(1) = (2 − 1)⁵ = 1.']},
    {level: 'medium', lesson: 'pol', skill: 'divisibilidade', kind: 'multi-step',
      q: 'Para que valor de k o polinômio x³ + kx − 6 é divisível por (x − 2)?', a: '−1',
      wrong: [['1', 'P(2) = 8 + 2k − 6 = 0 → k = −1.'], ['3', '8 + 2k − 6 = 0 → 2k = −2.'], ['−7', '8 − 6 = 2, não 14.']],
      steps: ['P(2) = 0.', '8 + 2k − 6 = 0 → k = −1.']},
    {level: 'hard', lesson: 'pol', skill: 'girard', kind: 'multi-step',
      q: 'As raízes de x³ − 7x² + 14x − 8 = 0 são r₁, r₂, r₃. Quanto vale r₁ + r₂ + r₃ e r₁ · r₂ · r₃?', a: 'soma 7, produto 8',
      wrong: [['soma −7, produto −8', 'Soma = −b/a = 7; produto = −d/a = 8.'], ['soma 7, produto −8', 'Produto = −(−8)/1 = 8.'], ['soma 14, produto 8', '14 é a soma dos produtos dois a dois.']],
      steps: ['Soma = −(−7)/1 = 7.', 'Produto = −(−8)/1 = 8.', 'Conferência: raízes 1, 2 e 4.']},
    {level: 'hard', lesson: 'pol', skill: 'raiz-conjugada', kind: 'concept',
      q: 'Um polinômio de grau 3 com coeficientes reais tem raízes 2 e 1 + i. Qual é a terceira raiz?', a: '1 − i',
      wrong: [['−2', 'Raízes complexas vêm em pares conjugados.'], ['−1 − i', 'O conjugado só troca o sinal da parte imaginária.'], ['i', 'Não há motivo para i ser raiz.']],
      steps: ['Coeficientes reais → o conjugado 1 − i também é raiz.', 'Grau 3: são exatamente essas três.']},
    {level: 'hard', lesson: 'cx', skill: 'forma-polar', kind: 'multi-step',
      q: 'Quanto vale (1 + i)⁸?', a: '16',
      wrong: [['256', '|1 + i| = √2, não 2: (√2)⁸ = 16.'], ['16i', 'O argumento 8 · 45° = 360°: o resultado é real e positivo.'], ['−16', '360° está no eixo real positivo.']],
      steps: ['(1 + i)² = 2i.', '(2i)⁴ = 16 · i⁴ = 16.']},
    {level: 'hard', lesson: 'cx', skill: 'impedancia', kind: 'context',
      q: 'Um circuito tem impedância Z = 3 + 4i (ohms) e tensão de 220 V. Qual é a intensidade da corrente?', a: '44 A',
      wrong: [['31,4 A', '220/7: some os quadrados, não as partes.'], ['8,8 A', '220/25: 25 é |Z|²; o módulo é 5.'], ['55 A', '220/4 usa só a parte imaginária.']],
      steps: ['|Z| = 5 Ω.', 'I = 220/5 = 44 A.']},
    {level: 'hard', lesson: 'pol', skill: 'resto-divisao', kind: 'multi-step',
      q: 'Qual é o resto da divisão de P(x) = x¹⁰⁰ − 3x + 2 por (x + 1)?', a: '6',
      wrong: [['0', 'P(1) = 0, mas o divisor x + 1 pede P(−1).'], ['−2', '(−1)¹⁰⁰ = 1, não −1.'], ['4', '1 + 3 + 2 = 6.']],
      steps: ['Resto = P(−1).', '(−1)¹⁰⁰ − 3 · (−1) + 2 = 1 + 3 + 2 = 6.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'pol', skill: 'polinomio-area', kind: 'context',
      q: 'Um terreno retangular tem lados (x + 2) m e (x + 5) m. Qual polinômio dá sua área, em m²?', a: 'x² + 7x + 10',
      wrong: [['x² + 10', 'Faltou o termo do meio: 5x + 2x = 7x.'], ['2x + 7', 'Isso é a soma dos lados.'], ['x² + 7x + 7', '2 · 5 = 10.'], ['4x + 14', 'Isso é o perímetro.']],
      steps: ['(x + 2)(x + 5) = x² + 5x + 2x + 10.', '= x² + 7x + 10.']},
    {style: 'vestibular', lesson: 'cx', skill: 'divisao-complexos', kind: 'multi-step',
      q: 'O número (1 + 3i)/(1 − i), na forma a + bi, é:', a: '−1 + 2i',
      wrong: [['1 − 3i', 'Não se divide parte por parte.'], ['−2 + 4i', 'Faltou dividir por 2.'], ['2 + i', 'Numerador: 1 + i + 3i + 3i² = −2 + 4i.'], ['−1 − 2i', '4i/2 = +2i.']],
      steps: ['(1 + 3i)(1 + i) = 1 + 4i + 3i² = −2 + 4i.', '(1 − i)(1 + i) = 2.', '−1 + 2i.']},
    {style: 'vestibular', lesson: 'pol', skill: 'raizes-cubica', kind: 'multi-step',
      q: 'Sabendo que 2 é raiz de x³ − 3x² − 4x + 12 = 0, as outras raízes são:', a: '−2 e 3',
      wrong: [['2 e 3', 'O quociente é x² − x − 6, de raízes 3 e −2.'], ['−3 e 2', 'x² − x − 6 = (x − 3)(x + 2).'], ['−2 e −3', '3 é raiz: 9 − 3 − 6 = 0.'], ['1 e 6', 'O produto das raízes do quociente é −6, a soma é 1.']],
      steps: ['Briot-Ruffini (a = 2): 1, −1, −6, resto 0.', 'x² − x − 6 = 0 → 3 e −2.']},
    {style: 'concurso', lesson: 'cx', skill: 'potencia-i', kind: 'direct',
      q: 'O valor de i² + i³ + i⁴ + i⁵ é:', a: '0',
      wrong: [['1', '−1 − i + 1 + i = 0.'], ['i', 'Os termos se cancelam.'], ['−1', 'i⁴ = 1 cancela i² = −1.'], ['2i', 'i³ = −i cancela i⁵ = i.']],
      steps: ['−1 + (−i) + 1 + i = 0.']},
    {style: 'faculdade', lesson: 'cx', skill: 'multiplicar-por-i', kind: 'interpretation',
      q: 'No plano de Argand-Gauss, o que acontece com um número complexo quando ele é multiplicado por i?', a: 'Gira 90° no sentido anti-horário em torno da origem, mantendo o módulo',
      wrong: [['Dobra de tamanho', 'O módulo de i é 1: o tamanho não muda.'], ['É refletido no eixo real', 'Isso é tomar o conjugado.'], ['Gira 180°', 'Girar 180° é multiplicar por −1 = i².'], ['Desloca uma unidade para cima', 'Isso é somar i, não multiplicar.']],
      steps: ['|i| = 1 e arg(i) = 90°.', 'Multiplicar: módulos se multiplicam, argumentos se somam.']},
  ],

  summary: `
- **i² = −1.** Potências de i repetem a cada 4: use o resto por 4.
- **z = a + bi:** some parte a parte; multiplique pela distributiva.
- **Conjugado:** a − bi. **Divisão:** multiplique pelo conjugado do denominador.
- **Módulo:** √(a² + b²). Multiplicar por i gira 90°.
- **Polinômios:** no produto, os graus se somam.
- **Teorema do resto:** resto por (x − a) é P(a). P(a) = 0 → a é raiz.
- **Briot-Ruffini:** divide por (x − a) usando os coeficientes (não esqueça os zeros).
- **Girard (grau 3):** soma −b/a; soma 2 a 2 c/a; produto −d/a.
- **Coeficientes reais:** raízes complexas vêm em pares conjugados.
`,

  cards: [
    ['i²', '−1.'],
    ['i⁴³', 'Resto 3 → i³ = −i.'],
    ['Conjugado de a + bi', 'a − bi.'],
    ['Módulo de a + bi', '√(a² + b²).'],
    ['Como dividir complexos', 'Multiplicar pelo conjugado do denominador.'],
    ['Teorema do resto', 'Resto de P(x) por (x − a) é P(a).'],
    ['Soma dos coeficientes', 'P(1).'],
    ['Briot-Ruffini', 'Divisão por (x − a) usando os coeficientes.'],
    ['Girard: soma das raízes (grau 3)', '−b/a.'],
    ['Multiplicar por i', 'Gira 90° no plano.'],
  ],

  minitest: [
    {lesson: 'cx', skill: 'potencia-i', kind: 'direct', q: 'Quanto vale i²⁶?', a: '−1',
      wrong: [['1', '26 = 4 · 6 + 2: i² = −1.'], ['i', 'Resto 2, não 1.'], ['−i', 'Resto 2, não 3.'], ['26i', 'Expoente não multiplica.']],
      steps: ['Resto de 26 por 4 é 2.', 'i² = −1.']},
    {lesson: 'cx', skill: 'produto-complexos', kind: 'direct', q: 'Quanto é (3 + i)(3 − i)?', a: '10',
      wrong: [['8', '−i² = +1: 9 + 1 = 10.'], ['9 − i', 'Use a distributiva completa.'], ['10 − 6i', '−3i + 3i = 0.'], ['6', 'Multiplicam-se, não se somam.']],
      steps: ['9 − i² = 9 + 1 = 10.']},
    {lesson: 'cx', skill: 'modulo', kind: 'direct', q: 'Qual é o módulo de 6 − 8i?', a: '10',
      wrong: [['14', '6 + 8 não é o módulo.'], ['−2', 'Módulo nunca é negativo.'], ['100', '100 é |z|².'], ['√28', '36 + 64 = 100.']],
      steps: ['√(36 + 64) = 10.']},
    {lesson: 'pol', skill: 'teorema-resto', kind: 'direct', q: 'Qual é o resto de x² + 3x − 1 dividido por (x + 2)?', a: '−3',
      wrong: [['9', '9 é P(2); o divisor x + 2 pede P(−2).'], ['−1', '−1 é P(0).'], ['3', '4 − 6 − 1 = −3.'], ['1', '(−2)² + 3 · (−2) − 1 = −3.']],
      steps: ['P(−2) = 4 − 6 − 1 = −3.']},
    {lesson: 'pol', skill: 'girard', kind: 'direct', q: 'Qual é a soma das raízes de 2x³ − 6x² + x − 5 = 0?', a: '3',
      wrong: [['−3', 'Soma = −b/a = 6/2.'], ['6', 'Divida por a = 2.'], ['5/2', '5/2 é o produto das raízes.'], ['1/2', '1/2 é c/a.']],
      steps: ['−(−6)/2 = 3.']},
  ],
  review: 'questões 1, 2 e 3 → seções 2.1 a 2.3; questão 4 → seção 2.5; questão 5 → seção 2.6.',
};
