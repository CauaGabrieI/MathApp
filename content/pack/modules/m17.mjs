// Pack de Matemática · Módulo 17 · Trigonometria
export default {
  number: 17, id: 'math.m15', title: 'Trigonometria: triângulos, ciclo, funções e identidades', level: 'Nível 3 · Médio',
  lessons: {trig: 'math.m15.t01', not: 'math.m15.t02', lsen: 'math.m15.t03', lcos: 'math.m15.t04', rad: 'math.m15.t07', ciclo: 'math.m15.t05', func: 'math.m15.t06', per: 'math.m15.t08', ident: 'math.m25.t04', topo: 'math.m24.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- calcular seno, cosseno e tangente no triângulo retângulo e usar os ângulos notáveis (30°, 45°, 60°);
- resolver triângulos quaisquer com a lei dos senos e a lei dos cossenos;
- converter graus em radianos e localizar ângulos no ciclo trigonométrico;
- ler e construir gráficos das funções seno e cosseno e interpretar período e amplitude;
- usar a relação fundamental e as identidades básicas.

**Pré-requisitos.** Módulo 11 (semelhança e Pitágoras) e módulo 15 (funções).

**Por que importa.**

- **Escola:** é usada em física (forças, ondas, movimento circular) e em geografia (topografia).
- **ENEM:** rampas, alturas de prédios e morros, ângulos de visão e fenômenos periódicos (marés, temperatura) são frequentes.
- **Vestibular:** lei dos cossenos, ciclo e equações trigonométricas são clássicos.
- **Concurso:** cálculo de distâncias e alturas em provas técnicas.
- **Faculdade:** ondas, sinais, eletricidade (corrente alternada), robótica e computação gráfica dependem de seno e cosseno.
`,

  theory: `
## 2.1 Razões trigonométricas no triângulo retângulo

Num triângulo retângulo, para um ângulo agudo α:

$$
\\sin \\alpha = \\frac{\\text{cateto oposto}}{\\text{hipotenusa}} \\qquad \\cos \\alpha = \\frac{\\text{cateto adjacente}}{\\text{hipotenusa}} \\qquad \\tan \\alpha = \\frac{\\text{cateto oposto}}{\\text{cateto adjacente}}
$$

(Em português também se escreve sen α e tg α.)

**Por que essas razões dependem só do ângulo.** Todos os triângulos retângulos com o mesmo ângulo α são **semelhantes** (caso AA). Então as razões entre os lados são as mesmas, qualquer que seja o tamanho.

Consequências: tan α = sin α / cos α, e o seno de um ângulo é o cosseno do seu complementar: sin 30° = cos 60°.

## 2.2 Ângulos notáveis

| Ângulo | 30° | 45° | 60° |
| --- | --- | --- | --- |
| sin | 1/2 | √2/2 | √3/2 |
| cos | √3/2 | √2/2 | 1/2 |
| tan | √3/3 | 1 | √3 |

**De onde vêm.** O de 45° vem da metade de um quadrado de lado 1 (diagonal √2). Os de 30° e 60° vêm da metade de um triângulo equilátero de lado 2: altura √3, base 1.

## 2.3 Triângulos quaisquer

**Lei dos senos:** os lados são proporcionais aos senos dos ângulos opostos.

$$
\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R
$$

(R é o raio da circunferência que passa pelos três vértices.) Use quando conhecer **dois ângulos e um lado**, ou dois lados e o ângulo oposto a um deles.

**Lei dos cossenos:** generaliza Pitágoras.

$$
a^2 = b^2 + c^2 - 2bc \\cos A
$$

Use quando conhecer **dois lados e o ângulo entre eles**, ou os **três lados**. Se A = 90°, cos A = 0 e volta-se a Pitágoras.

**Área com seno:** área = (1/2) · b · c · sin A.

## 2.4 Radianos e ciclo trigonométrico

Um **radiano** é o ângulo central que enxerga um arco de comprimento igual ao raio. Uma volta tem 2π rad (porque a circunferência tem 2πr):

$$
180^\\circ = \\pi \\text{ rad} \\qquad 1 \\text{ rad} \\approx 57{,}3^\\circ
$$

Converter: 60° = 60 · π/180 = π/3 rad.

O **ciclo trigonométrico** é a circunferência de raio 1 centrada na origem. Para um ângulo θ, medido a partir do eixo x no sentido anti-horário, o ponto do ciclo tem coordenadas **(cos θ, sin θ)**.

- Assim, seno e cosseno ficam definidos para qualquer ângulo, inclusive maiores que 90° e negativos.
- Sinais: 1º quadrante tudo positivo; 2º só o seno; 3º só a tangente; 4º só o cosseno.
- **Simetrias:** sin(180° − θ) = sin θ; cos(180° − θ) = −cos θ. Ex.: sin 150° = 1/2, cos 150° = −√3/2.

**Relação fundamental:** como o ponto (cos θ, sin θ) está a distância 1 da origem, por Pitágoras:

$$
\\sin^2 \\theta + \\cos^2 \\theta = 1
$$

## 2.5 Funções seno e cosseno

f(x) = sin x e g(x) = cos x são **periódicas**: repetem os valores a cada 2π. Variam entre −1 e 1.

Forma geral: f(x) = A + B · sin(Cx + D).

- **Amplitude** = |B| (metade da diferença entre máximo e mínimo).
- **Valor médio** = A. **Máximo** = A + |B|; **mínimo** = A − |B|.
- **Período** = 2π/|C| (ou 360°/|C|, em graus).

Essas funções modelam fenômenos que se repetem: marés, temperatura ao longo do ano, pressão do sangue, corrente elétrica.

## 2.6 Identidades básicas

A partir de sin² + cos² = 1 e tan = sin/cos:

- 1 + tan² θ = 1/cos² θ (divida a fundamental por cos²).
- sin(2θ) = 2 sin θ cos θ; cos(2θ) = cos² θ − sin² θ.

Para **provar** uma identidade, transforme um lado até chegar ao outro; não "passe termos" de um lado para o outro como numa equação.
`,

  examples: `
**Exemplo 1 (altura de um prédio).** De um ponto a 30 m da base de um prédio, vê-se o topo sob um ângulo de 60°. Qual é a altura?

1. tan 60° = altura / 30.
2. altura = 30 · √3 ≈ 30 · 1,732.
3. ≈ 51,96 m.

**Resposta:** 30√3 ≈ 52 m.

**Exemplo 2 (lei dos cossenos).** Duas estradas retas partem de uma cidade formando 60°. Um carro anda 8 km por uma e outro 5 km pela outra. Qual a distância entre eles?

1. d² = 8² + 5² − 2 · 8 · 5 · cos 60°.
2. = 64 + 25 − 80 · 0,5 = 89 − 40 = 49.
3. d = 7 km.

**Resposta:** 7 km.

**Exemplo 3 (lei dos senos).** Num triângulo, A = 45°, B = 30° e o lado oposto a B mede b = 10. Quanto mede a (oposto a A)?

1. a / sin 45° = 10 / sin 30°.
2. a = 10 · (√2/2) ÷ (1/2) = 10√2.
3. ≈ 14,1.

**Resposta:** 10√2 ≈ 14,1.

**Exemplo 4 (relação fundamental).** Sabendo que sin θ = 3/5 e θ está no 2º quadrante, calcule cos θ e tan θ.

1. cos² θ = 1 − 9/25 = 16/25 → cos θ = ±4/5.
2. No 2º quadrante o cosseno é negativo: cos θ = −4/5.
3. tan θ = (3/5) ÷ (−4/5) = −3/4.

**Resposta:** cos θ = −4/5; tan θ = −3/4.

**Exemplo 5 (fenômeno periódico).** A altura da maré num porto é h(t) = 3 + 2 sin(πt/6), em metros, com t em horas. Quais as alturas máxima e mínima e o período?

1. Máximo: 3 + 2 = 5 m; mínimo: 3 − 2 = 1 m.
2. Período: 2π ÷ (π/6) = 12 h.

**Resposta:** 5 m, 1 m, a cada 12 horas.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Trocar oposto e adjacente | sin α = adjacente/hipotenusa | sin = oposto/hipotenusa |
| Trocar sin 30° e cos 30° | sin 30° = √3/2 | sin 30° = 1/2 |
| Esquecer o "−2bc cos A" | a² = b² + c² em qualquer triângulo | Só se A = 90° |
| Errar o sinal no ciclo | cos 120° = 1/2 | No 2º quadrante, cos < 0: −1/2 |
| Calculadora em radianos com ângulo em graus | sin 30 = −0,988 | Ajuste o modo da calculadora |
| sin² θ como sin(θ²) | sin² 30° = sin 900° | sin² 30° = (sin 30°)² = 1/4 |
| Período = C | sin(2x) tem período 2 | Período = 2π/2 = π |
| sin(a + b) = sin a + sin b | sin 90° = sin 45° + sin 45° | √2 ≠ 1 |
`,

  shortcut: `
**O atalho (a "mão" dos ângulos notáveis).** Escreva os ângulos 0°, 30°, 45°, 60°, 90° numa linha. O seno de cada um é

$$
\\frac{\\sqrt{0}}{2},\\ \\frac{\\sqrt{1}}{2},\\ \\frac{\\sqrt{2}}{2},\\ \\frac{\\sqrt{3}}{2},\\ \\frac{\\sqrt{4}}{2}
$$

ou seja, 0, 1/2, √2/2, √3/2, 1. O cosseno é a mesma lista **de trás para frente**.

**Por que funciona.** Pela relação fundamental, sin² + cos² = 1; com os senos ao quadrado valendo 0/4, 1/4, 2/4, 3/4, 4/4, os cossenos ao quadrado são 4/4, 3/4, … , 0/4. Como sin θ = cos(90° − θ), a ordem se inverte.

**Quando não usar.**

- Para ângulos fora do 1º quadrante, primeiro reduza ao 1º (150° → 30°) e depois ajuste o sinal.
- Para ângulos não notáveis (como 20°), use tabela ou calculadora.
- A tangente sai de sin/cos; não tente memorizá-la "de trás para frente".
`,

  application: `
**A largura de um rio.** Um topógrafo quer medir a largura de um rio sem atravessá-lo. Ele marca um ponto A na margem, bem em frente a uma árvore B na outra margem. Anda 40 m pela margem até C e, de lá, mede o ângulo entre a margem e a direção da árvore: 50°.

$$
\\tan 50^\\circ = \\frac{AB}{40} \\;\\Rightarrow\\; AB = 40 \\cdot \\tan 50^\\circ \\approx 40 \\cdot 1{,}19 \\approx 47{,}7\\text{ m}
$$

O rio tem cerca de 48 m de largura. A figura é um triângulo retângulo em A (a linha AB é perpendicular à margem). Foi assim, com triângulos, que se mediram distâncias impossíveis de percorrer, inclusive a altura de montanhas e a distância até a Lua. Hoje GPS e aparelhos de topografia fazem as mesmas contas automaticamente.
`,

  exercises: [
    {level: 'easy', lesson: 'trig', skill: 'razoes-trigonometricas', kind: 'direct',
      q: 'Num triângulo retângulo de catetos 3 e 4 e hipotenusa 5, qual é o seno do ângulo oposto ao cateto 3?', a: '3/5',
      wrong: [['4/5', '4/5 é o cosseno desse ângulo.'], ['3/4', '3/4 é a tangente.'], ['5/3', 'A hipotenusa vai no denominador.']],
      steps: ['sin = oposto/hipotenusa = 3/5.']},
    {level: 'easy', lesson: 'not', skill: 'angulos-notaveis', kind: 'direct',
      q: 'Quanto vale sin 30°?', a: '1/2',
      wrong: [['√3/2', '√3/2 é sin 60° (ou cos 30°).'], ['√2/2', '√2/2 é sin 45°.'], ['1', '1 é sin 90°.']],
      steps: ['sin 30° = 1/2.']},
    {level: 'easy', lesson: 'not', skill: 'tangente-45', kind: 'direct',
      q: 'Quanto vale tan 45°?', a: '1',
      wrong: [['√2/2', '√2/2 é o seno ou o cosseno de 45°.'], ['√3', '√3 é tan 60°.'], ['0', '0 é tan 0°.']],
      steps: ['tan 45° = sin/cos = 1.']},
    {level: 'easy', lesson: 'rad', skill: 'graus-radianos', kind: 'direct',
      q: 'Quanto é 60° em radianos?', a: 'π/3',
      wrong: [['π/6', 'π/6 = 30°.'], ['3π', '3π = 540°.'], ['π/60', '60 · π/180 = π/3.']],
      steps: ['60 · π/180 = π/3.']},
    {level: 'easy', lesson: 'rad', skill: 'radianos-graus', kind: 'direct',
      q: 'Quanto é 3π/4 rad em graus?', a: '135°',
      wrong: [['45°', 'π/4 = 45°; 3π/4 é o triplo.'], ['270°', '270° = 3π/2.'], ['120°', '120° = 2π/3.']],
      steps: ['3 · 180°/4 = 135°.']},
    {level: 'easy', lesson: 'ciclo', skill: 'sinais-quadrantes', kind: 'concept',
      q: 'No 2º quadrante, quais funções são positivas?', a: 'só o seno',
      wrong: [['seno e cosseno', 'No 2º quadrante x < 0, então o cosseno é negativo.'], ['só o cosseno', 'O cosseno é positivo no 1º e no 4º.'], ['só a tangente', 'A tangente é positiva no 1º e no 3º.']],
      steps: ['2º quadrante: x < 0, y > 0.', 'Seno (y) positivo; cosseno (x) negativo.']},
    {level: 'easy', lesson: 'ident', skill: 'relacao-fundamental', kind: 'direct',
      q: 'Quanto vale sin² 25° + cos² 25°?', a: '1',
      wrong: [['0', 'Pela relação fundamental, a soma é sempre 1.'], ['2', 'sin² + cos² = 1, não 2.'], ['sin 50°', 'Não há essa regra; a soma dos quadrados vale 1.']],
      steps: ['sin² θ + cos² θ = 1 para todo θ.']},
    {level: 'easy', lesson: 'func', skill: 'imagem-seno', kind: 'concept',
      q: 'Qual é o conjunto imagem de f(x) = sin x?', a: '[−1, 1]',
      wrong: [['[0, 1]', 'O seno é negativo no 3º e no 4º quadrantes.'], ['todos os reais', 'O seno está sempre entre −1 e 1.'], ['[0, 2π]', '[0, 2π] é um período no domínio.']],
      steps: ['sin x é a ordenada de um ponto do ciclo de raio 1.', 'Varia entre −1 e 1.']},
    {level: 'medium', lesson: 'trig', skill: 'altura-tangente', kind: 'context',
      q: 'De um ponto a 30 m da base de um prédio, vê-se o topo sob ângulo de 60°. Qual é a altura do prédio?', a: '30√3 m',
      wrong: [['15 m', 'Isso usa cos 60° = 1/2; a razão certa é a tangente.'], ['10√3 m', '10√3 = 30 · √3/3 usa tan 30°.'], ['60 m', '60 = 30/cos 60° é a distância até o topo, não a altura.']],
      steps: ['tan 60° = h/30.', 'h = 30√3 ≈ 52 m.']},
    {level: 'medium', lesson: 'lcos', skill: 'lei-cossenos', kind: 'context',
      q: 'Duas estradas partem de uma cidade formando 60°. Um carro anda 8 km por uma e outro 5 km pela outra. Qual é a distância entre eles?', a: '7 km',
      wrong: [['√89 km', 'Pitágoras só vale com 90°; falta −2 · 8 · 5 · cos 60°.'], ['13 km', 'Os lados não se somam.'], ['√129 km', 'O termo −2bc cos A é subtraído.']],
      steps: ['d² = 64 + 25 − 80 · 0,5 = 49.', 'd = 7 km.']},
    {level: 'medium', lesson: 'lsen', skill: 'lei-senos', kind: 'direct',
      q: 'Num triângulo, A = 45°, B = 30° e o lado b (oposto a B) mede 10. Quanto mede o lado a?', a: '10√2',
      wrong: [['5√2', 'a = 10 · sin 45° / sin 30°, não 10 · sin 45°.'], ['10√3', 'sin 45° = √2/2, não √3/2.'], ['5', 'O maior ângulo (45°) tem o maior lado: a > 10.']],
      steps: ['a/sin 45° = 10/sin 30°.', 'a = 10 · (√2/2)/(1/2) = 10√2.']},
    {level: 'medium', lesson: 'ciclo', skill: 'reducao-quadrante', kind: 'direct',
      q: 'Quanto vale cos 120°?', a: '−1/2',
      wrong: [['1/2', 'No 2º quadrante o cosseno é negativo.'], ['√3/2', '√3/2 é sin 120°.'], ['−√3/2', '−√3/2 é cos 150°.']],
      steps: ['120° = 180° − 60°.', 'cos 120° = −cos 60° = −1/2.']},
    {level: 'medium', lesson: 'ident', skill: 'relacao-fundamental', kind: 'multi-step',
      q: 'Se sin θ = 3/5 e θ está no 2º quadrante, quanto vale cos θ?', a: '−4/5',
      wrong: [['4/5', 'No 2º quadrante o cosseno é negativo.'], ['2/5', 'cos² θ = 1 − 9/25, não 1 − 3/5.'], ['−3/4', '−3/4 é a tangente.']],
      steps: ['cos² θ = 1 − 9/25 = 16/25.', '2º quadrante: cos θ = −4/5.']},
    {level: 'medium', lesson: 'per', skill: 'periodo-amplitude', kind: 'context',
      q: 'A maré num porto é h(t) = 3 + 2 sin(πt/6) (m, t em horas). Qual é a altura máxima e o período?', a: '5 m; 12 h',
      wrong: [['3 m; 12 h', '3 é o valor médio; o máximo é 3 + 2.'], ['5 m; 6 h', 'Período = 2π ÷ (π/6) = 12.'], ['2 m; 12 h', '2 é a amplitude.']],
      steps: ['Máximo: 3 + 2 = 5 m.', 'Período: 2π/(π/6) = 12 h.']},
    {level: 'medium', lesson: 'lcos', skill: 'area-seno', kind: 'direct',
      q: 'Um triângulo tem dois lados de 6 cm e 10 cm, formando um ângulo de 30°. Qual é a área?', a: '15 cm²',
      wrong: [['30 cm²', 'Faltou o 1/2 da fórmula.'], ['15√3 cm²', 'sin 30° = 1/2, não √3/2.'], ['60 cm²', 'A = (1/2) · 6 · 10 · sin 30°.']],
      steps: ['A = (1/2) · 6 · 10 · (1/2).', '= 15 cm².']},
    {level: 'hard', lesson: 'topo', skill: 'dois-angulos', kind: 'multi-step',
      q: 'Um observador vê o topo de um morro sob 30°. Aproximando-se 100 m em linha reta, passa a vê-lo sob 60°. Qual é a altura do morro?', a: '50√3 m',
      wrong: [['100√3 m', 'Monte h = x√3 e h = (x + 100)√3/3; dá x = 50.'], ['50 m', 'h = x · tan 60° = 50√3.'], ['100 m', 'Faltou montar o sistema com as duas tangentes.']],
      steps: ['h = x tan 60° = x√3 e h = (x + 100) tan 30° = (x + 100)/√3.', 'x√3 · √3 = x + 100 → 3x = x + 100 → x = 50.', 'h = 50√3 ≈ 86,6 m.']},
    {level: 'hard', lesson: 'lcos', skill: 'lei-cossenos-angulo', kind: 'multi-step',
      q: 'Um triângulo tem lados 5, 7 e 8. Qual é o ângulo oposto ao lado 7?', a: '60°',
      wrong: [['90°', '7² = 49 ≠ 25 + 64 = 89: não é reto.'], ['45°', 'cos A = (25 + 64 − 49)/80 = 1/2.'], ['120°', 'cos A é positivo (1/2), então o ângulo é agudo.']],
      steps: ['49 = 25 + 64 − 80 cos A.', 'cos A = 40/80 = 1/2 → A = 60°.']},
    {level: 'hard', lesson: 'func', skill: 'periodo-funcao', kind: 'direct',
      q: 'Qual é o período de f(x) = 4 cos(3x)?', a: '2π/3',
      wrong: [['3', 'O período é 2π/|C|, não C.'], ['6π', 'Divide-se 2π por 3, não se multiplica.'], ['8π', 'A amplitude 4 não muda o período.']],
      steps: ['Período = 2π/3.']},
    {level: 'hard', lesson: 'ident', skill: 'arco-duplo', kind: 'multi-step',
      q: 'Se sin θ = 3/5 e cos θ = 4/5, quanto vale sin(2θ)?', a: '24/25',
      wrong: [['6/5', 'sin 2θ não é 2 sin θ; é 2 sin θ cos θ.'], ['12/25', 'Faltou o fator 2: 2 · 12/25.'], ['7/25', '7/25 = cos 2θ.']],
      steps: ['sin 2θ = 2 sin θ cos θ.', '2 · 3/5 · 4/5 = 24/25.']},
    {level: 'hard', lesson: 'per', skill: 'modelo-periodico', kind: 'context',
      q: 'A temperatura de uma cidade ao longo do ano é T(m) = 22 + 6 cos(πm/6), com m o mês (m = 0 em janeiro). Qual é a temperatura mínima e em que mês ocorre?', a: '16 °C, em julho (m = 6)',
      wrong: [['16 °C, em janeiro (m = 0)', 'Em m = 0, cos 0 = 1: é o máximo (28 °C).'], ['22 °C, em julho', '22 é a média; em julho o cosseno vale −1.'], ['28 °C, em julho', '28 °C é a máxima, em janeiro.']],
      steps: ['Mínimo quando cos(πm/6) = −1 → πm/6 = π → m = 6.', 'T = 22 − 6 = 16 °C.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'trig', skill: 'rampa', kind: 'context',
      q: 'Uma rampa de acessibilidade deve vencer um desnível de 0,5 m com inclinação de 5°. Qual é o comprimento aproximado da rampa? (sin 5° ≈ 0,087; cos 5° ≈ 0,996; tan 5° ≈ 0,087.)', a: 'cerca de 5,7 m',
      wrong: [['cerca de 0,04 m', '0,5 · 0,087 multiplica em vez de dividir.'], ['cerca de 0,5 m', 'Uma rampa de 5° é muito mais longa que o desnível.'], ['cerca de 10 m', '0,5 ÷ 0,087 ≈ 5,7.'], ['cerca de 2,5 m', 'Isso daria uma inclinação de uns 11,5°.']],
      steps: ['sin 5° = 0,5/c.', 'c = 0,5 ÷ 0,087 ≈ 5,7 m.']},
    {style: 'vestibular', lesson: 'lcos', skill: 'lei-cossenos', kind: 'multi-step',
      q: 'Num triângulo, dois lados medem 3 e 5 e o ângulo entre eles é 120°. O terceiro lado mede:', a: '7',
      wrong: [['√19', 'cos 120° = −1/2: o termo −2bc cos A fica positivo (+15).'], ['√34', 'Faltou o termo −2bc cos A.'], ['8', 'Os lados não se somam.'], ['4', 'O triângulo 3-4-5 não se aplica: o ângulo é 120°, e 5 é um dos lados dados.']],
      steps: ['a² = 9 + 25 − 2 · 3 · 5 · (−1/2) = 34 + 15 = 49.', 'a = 7.']},
    {style: 'concurso', lesson: 'topo', skill: 'largura-rio', kind: 'context',
      q: 'Para medir a largura de um rio, um topógrafo anda 40 m pela margem a partir do ponto em frente a uma árvore e vê a árvore sob 45° em relação à margem. Qual é a largura do rio?', a: '40 m',
      wrong: [['20√2 m', 'tan 45° = 1, então a largura é igual a 40 m.'], ['40√2 m', '40√2 é a distância até a árvore (hipotenusa).'], ['20 m', 'tan 45° = 1, não 1/2.'], ['80 m', 'A largura é 40 · tan 45° = 40.']],
      steps: ['tan 45° = L/40.', 'L = 40 m.']},
    {style: 'concurso', lesson: 'ciclo', skill: 'reducao-quadrante', kind: 'direct',
      q: 'O valor de sin 150° + cos 300° é:', a: '1',
      wrong: [['0', 'sin 150° = 1/2 e cos 300° = 1/2 (4º quadrante: cosseno positivo).'], ['−1', 'Os dois valores são positivos.'], ['√3', 'sin 150° = sin 30°, não sin 60°.'], ['1/2', 'Faltou somar o cos 300°.']],
      steps: ['sin 150° = sin 30° = 1/2.', 'cos 300° = cos 60° = 1/2.', 'Soma: 1.']},
    {style: 'faculdade', lesson: 'func', skill: 'sinal-alternado', kind: 'interpretation',
      q: 'A tensão de uma tomada é V(t) = 180 sin(120πt), em volts, t em segundos. Quantas vezes por segundo o ciclo completo se repete?', a: '60',
      wrong: [['120', '120π é a frequência angular; ciclos por segundo = 120π/(2π).'], ['180', '180 V é a amplitude (tensão de pico).'], ['1/60', '1/60 s é o período, não a frequência.'], ['377', '377 ≈ 120π rad/s.']],
      steps: ['Período = 2π/(120π) = 1/60 s.', 'Frequência = 60 ciclos por segundo (60 Hz).']},
  ],

  summary: `
- **sin = oposto/hip; cos = adjacente/hip; tan = oposto/adjacente = sin/cos.**
- **Notáveis:** sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2 (cosseno na ordem inversa); tan 45° = 1.
- **Lei dos senos:** a/sin A = b/sin B = c/sin C.
- **Lei dos cossenos:** a² = b² + c² − 2bc cos A.
- **Área:** (1/2)·b·c·sin A.
- **180° = π rad.**
- **Ciclo:** ponto (cos θ, sin θ). Sinais: 1º todos; 2º sin; 3º tan; 4º cos.
- **sin² θ + cos² θ = 1.** sin 2θ = 2 sin θ cos θ.
- **f(x) = A + B sin(Cx + D):** amplitude |B|, média A, período 2π/|C|.
`,

  cards: [
    ['Seno no triângulo retângulo', 'Cateto oposto ÷ hipotenusa.'],
    ['sin 30°, sin 45°, sin 60°', '1/2, √2/2, √3/2.'],
    ['tan 60°', '√3.'],
    ['Lei dos cossenos', 'a² = b² + c² − 2bc cos A.'],
    ['Lei dos senos', 'a/sin A = b/sin B = c/sin C.'],
    ['180° em radianos', 'π rad.'],
    ['Relação fundamental', 'sin² θ + cos² θ = 1.'],
    ['cos 120°', '−1/2.'],
    ['Período de sin(Cx)', '2π/|C|.'],
    ['Área de triângulo com dois lados e o ângulo entre eles', '(1/2)·b·c·sin A.'],
  ],

  minitest: [
    {lesson: 'trig', skill: 'razoes-trigonometricas', kind: 'direct', q: 'Num triângulo retângulo, a hipotenusa mede 10 e o ângulo α mede 30°. Quanto mede o cateto oposto a α?', a: '5',
      wrong: [['5√3', '5√3 é o cateto adjacente.'], ['10√3', 'sin 30° = 1/2, não √3.'], ['20', 'O cateto é menor que a hipotenusa.'], ['10/√3', 'Isso usa a tangente sem necessidade.']],
      steps: ['sin 30° = x/10.', 'x = 5.']},
    {lesson: 'not', skill: 'angulos-notaveis', kind: 'direct', q: 'Quanto vale cos 60°?', a: '1/2',
      wrong: [['√3/2', '√3/2 é cos 30°.'], ['√2/2', '√2/2 é cos 45°.'], ['0', '0 é cos 90°.'], ['1', '1 é cos 0°.']],
      steps: ['cos 60° = 1/2.']},
    {lesson: 'rad', skill: 'graus-radianos', kind: 'direct', q: 'Quanto é 270° em radianos?', a: '3π/2',
      wrong: [['3π', '3π = 540°.'], ['2π/3', '2π/3 = 120°.'], ['π/2', 'π/2 = 90°.'], ['27π', '270 · π/180 = 3π/2.']],
      steps: ['270 · π/180 = 3π/2.']},
    {lesson: 'lcos', skill: 'lei-cossenos', kind: 'direct', q: 'Dois lados de um triângulo medem 4 e 6, com 60° entre eles. Quanto mede o terceiro lado?', a: '2√7',
      wrong: [['√52', 'Faltou o termo −2 · 4 · 6 · cos 60° = −24.'], ['10', 'Os lados não se somam.'], ['√76', 'O termo −2bc cos A se subtrai.'], ['2', 'a² = 52 − 24 = 28.']],
      steps: ['a² = 16 + 36 − 24 = 28.', 'a = √28 = 2√7.']},
    {lesson: 'func', skill: 'periodo-amplitude', kind: 'direct', q: 'Qual é a amplitude de f(x) = 5 − 3 sin x?', a: '3',
      wrong: [['5', '5 é o valor médio.'], ['−3', 'Amplitude é |B|, sempre positiva.'], ['8', '8 é o valor máximo.'], ['2', '2 é o valor mínimo.']],
      steps: ['Amplitude = |−3| = 3.']},
  ],
  review: 'questões 1 e 2 → seções 2.1 e 2.2; questão 3 → seção 2.4; questão 4 → seção 2.3; questão 5 → seção 2.5.',
};
