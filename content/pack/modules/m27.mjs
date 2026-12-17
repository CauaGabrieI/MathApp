// Pack de Matemática · Módulo 27 · Derivadas e aplicações
export default {
  number: 27, id: 'math.m35', title: 'Derivadas e aplicações', level: 'Nível 4 · Avançado',
  lessons: {def: 'math.m35.t01', regras: 'math.m35.t02', cadeia: 'math.m35.t03', graf: 'math.m35.t04', otim: 'math.m35.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- interpretar a derivada como taxa instantânea e como inclinação da tangente;
- derivar polinômios, exponenciais, logaritmos e funções trigonométricas;
- usar as regras do produto, do quociente e da cadeia;
- achar intervalos de crescimento, máximos, mínimos e pontos de inflexão;
- resolver problemas de otimização e de taxas relacionadas.

**Pré-requisitos.** Módulo 26 (limites) e módulos 15 a 17 (funções, exponencial, trigonometria).

**Por que importa.**

- **Escola:** explica de vez o vértice da parábola e a velocidade instantânea da Física.
- **ENEM:** taxas de variação e leitura de gráficos de crescimento usam a mesma ideia.
- **Vestibular:** IME e ITA cobram derivadas diretamente; outros, otimização disfarçada.
- **Concurso:** Cálculo I em provas de engenharia, economia e estatística.
- **Faculdade:** é a ferramenta central de Física, Economia (marginais), Engenharia e aprendizado de máquina (gradiente).
`,

  theory: `
## 2.1 Derivada como taxa instantânea

A taxa média de f entre x e x + h é a inclinação da reta secante. Fazendo h → 0, obtemos a **derivada**:

$$
f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}
$$

Ela é a **inclinação da reta tangente** ao gráfico. Se s(t) é a posição, s′(t) é a velocidade; se C(x) é o custo, C′(x) é o custo marginal.

**Exemplo.** Para f(x) = x²: f(x + h) − f(x) = 2xh + h². Dividindo por h e fazendo h → 0, f′(x) = 2x.

## 2.2 Regras de derivação

| Função | Derivada |
| --- | --- |
| c (constante) | 0 |
| xⁿ | n·xⁿ⁻¹ |
| eˣ | eˣ |
| ln x | 1/x |
| sen x | cos x |
| cos x | −sen x |

Linearidade: (c·f + g)′ = c·f′ + g′. E:

$$
(f g)' = f' g + f g' \\qquad \\left(\\frac{f}{g}\\right)' = \\frac{f' g - f g'}{g^2}
$$

## 2.3 Regra da cadeia

Para funções compostas, multiplique as taxas:

$$
\\big[f(g(x))\\big]' = f'(g(x)) \\cdot g'(x)
$$

Derive a de fora mantendo a de dentro e multiplique pela derivada de dentro. Ex.: [(3x + 1)⁵]′ = 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴; [e^(x²)]′ = 2x·e^(x²).

## 2.4 Derivada e gráfico

- f′ > 0 → f **cresce**; f′ < 0 → f **decresce**.
- **Pontos críticos:** f′(x) = 0. Candidatos a máximo ou mínimo.
- **Teste da 2ª derivada:** f′(c) = 0 e f″(c) > 0 → mínimo; f″(c) < 0 → máximo.
- **Inflexão:** f″ troca de sinal (a concavidade muda).

**Por que f′ = 0 no topo.** No ponto mais alto de um morro, a tangente é horizontal: inclinação zero.

## 2.5 Otimização e taxas relacionadas

**Otimização:** escreva a grandeza a maximizar (ou minimizar) em função de **uma** variável, usando a restrição; derive, iguale a zero, confira.

**Taxas relacionadas:** se A = πr² e r varia com o tempo,

$$
\\frac{dA}{dt} = 2\\pi r \\cdot \\frac{dr}{dt}
$$

Derive primeiro, substitua os valores depois.
`,

  examples: `
**Exemplo 1 (regras).** Derive f(x) = 4x³ − 5x² + 7x − 2.

1. (4x³)′ = 12x²; (−5x²)′ = −10x; (7x)′ = 7; (−2)′ = 0.

**Resposta:** f′(x) = 12x² − 10x + 7.

**Exemplo 2 (produto).** Derive f(x) = x²·eˣ.

1. f′g = 2x·eˣ; fg′ = x²·eˣ.
2. Soma: eˣ(x² + 2x).

**Resposta:** eˣ(x² + 2x).

**Exemplo 3 (cadeia).** A temperatura de um café é T(t) = 20 + 60e^(−0,1t). Com que rapidez ele esfria em t = 0?

1. T′(t) = 60 · e^(−0,1t) · (−0,1) = −6e^(−0,1t).
2. T′(0) = −6.

**Resposta:** esfria 6 °C por minuto no início.

**Exemplo 4 (extremos).** Ache os extremos locais de f(x) = x³ − 3x.

1. f′ = 3x² − 3 = 0 → x = ±1.
2. f″ = 6x: f″(−1) = −6 < 0 → máximo; f″(1) = 6 > 0 → mínimo.
3. f(−1) = 2; f(1) = −2.

**Resposta:** máximo local (−1, 2); mínimo local (1, −2).

**Exemplo 5 (otimização).** De uma folha de 12 cm × 12 cm, cortam-se quadrados de lado x nos cantos para fazer uma caixa aberta. Qual x dá o maior volume?

1. V(x) = x(12 − 2x)², com 0 < x < 6.
2. V′(x) = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x).
3. V′ = 0 → x = 2 (x = 6 zera a caixa).
4. V(2) = 2 · 8² = 128. Conferência: V(1) = 100 e V(3) = 108, menores. ✓

**Resposta:** x = 2 cm, volume 128 cm³.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Produto como f′·g′ | (x²·eˣ)′ = 2x·eˣ | 2x·eˣ + x²·eˣ |
| Regra da potência em eˣ | (eˣ)′ = x·eˣ⁻¹ | (eˣ)′ = eˣ |
| Esquecer a derivada de dentro | [(3x + 1)⁵]′ = 5(3x + 1)⁴ | Multiplique por 3 |
| Sinal da derivada do cosseno | (cos x)′ = sen x | −sen x |
| Achar que f′ = 0 é sempre extremo | x³ tem mínimo em 0 | É ponto de inflexão |
| Responder x quando pedem o valor | “o máximo é x = 1” | O valor máximo é f(1) |
| Substituir antes de derivar | A = π · 5² → dA/dt = 0 | Derive A = πr² primeiro |
`,

  shortcut: `
**O atalho (vértice e lucro máximo pela derivada).** Para qualquer função do 2º grau f(x) = ax² + bx + c:

$$
f'(x) = 2ax + b = 0 \\Rightarrow x = -\\frac{b}{2a}
$$

É a fórmula do vértice, agora com explicação. Ex.: L(x) = −2x² + 120x − 1 000 → L′ = −4x + 120 = 0 → x = 30.

E um segundo atalho: **num retângulo de perímetro fixo, a maior área é a do quadrado**. Com 40 m de cerca, o melhor é 10 m × 10 m.

**Por que funciona.** A = x(P/2 − x) é uma parábola com vértice em x = P/4, ou seja, todos os lados iguais.

**Quando não usar.**

- Para funções de grau 3 ou mais, há vários pontos críticos: estude cada um.
- Se o domínio é limitado (x entre 0 e 5, por exemplo), o máximo pode estar numa extremidade.
- Com cercas encostadas num muro, o quadrado não é a resposta: refaça a conta.
`,

  application: `
**Quanto cobrar por um ingresso?** Um teatro vende 400 ingressos a R$ 50. Uma pesquisa indica que cada R$ 1 de desconto traz 10 espectadores a mais. Com x reais de desconto, a receita é

$$
R(x) = (50 - x)(400 + 10x) = 20\\,000 + 100x - 10x^2
$$

Derivando: R′(x) = 100 − 20x = 0 → x = 5. O preço ideal é R$ 45, com 450 espectadores e receita R(5) = 45 · 450 = R$ 20 250, mais que os R$ 20 000 iniciais. Como R″ = −20 < 0, é mesmo um máximo. Empresas de transporte e streaming fazem esse mesmo cálculo para definir preços.
`,

  exercises: [
    {level: 'easy', lesson: 'regras', skill: 'potencia', kind: 'direct',
      q: 'Qual é a derivada de f(x) = 5x⁴?', a: '20x³',
      wrong: [['5x³', 'Desce o 4 multiplicando: 20x³.'], ['20x⁴', 'O expoente diminui 1.'], ['4x³', 'Falta o coeficiente 5.']],
      steps: ['5 · 4x³ = 20x³.']},
    {level: 'easy', lesson: 'regras', skill: 'polinomio', kind: 'direct',
      q: 'Qual é a derivada de f(x) = x³ − 6x + 2?', a: '3x² − 6',
      wrong: [['3x² − 6 + 2', 'A derivada da constante é 0.'], ['3x − 6', '(x³)′ = 3x².'], ['x² − 6', 'Falta o fator 3.']],
      steps: ['3x² − 6 + 0.']},
    {level: 'easy', lesson: 'def', skill: 'significado', kind: 'concept',
      q: 'Se s(t) é a posição de um carro, o que é s′(t)?', a: 'A velocidade instantânea',
      wrong: [['A distância total percorrida', 'Isso é s(t) − s(0).'], ['A aceleração', 'Aceleração é s″(t).'], ['A velocidade média desde o início', 'A média usa um intervalo.']],
      steps: ['A derivada da posição é a velocidade.']},
    {level: 'easy', lesson: 'regras', skill: 'especiais', kind: 'direct',
      q: 'Qual é a derivada de f(x) = cos x?', a: '−sen x',
      wrong: [['sen x', 'Falta o sinal negativo.'], ['−cos x', 'Essa é a segunda derivada do cosseno.'], ['cos x', 'cos x não é sua própria derivada.']],
      steps: ['(cos x)′ = −sen x.']},
    {level: 'easy', lesson: 'graf', skill: 'critico', kind: 'direct',
      q: 'Qual é o ponto crítico de f(x) = x² − 10x + 1?', a: 'x = 5',
      wrong: [['x = 10', '2x − 10 = 0 → x = 5.'], ['x = −5', '2x = 10.'], ['x = 1', '1 é o termo constante.']],
      steps: ['f′ = 2x − 10 = 0 → x = 5.']},
    {level: 'easy', lesson: 'cadeia', skill: 'cadeia-exp', kind: 'direct',
      q: 'Qual é a derivada de e^(5x)?', a: '5e^(5x)',
      wrong: [['e^(5x)', 'Falta multiplicar pela derivada de dentro (5).'], ['5x·e^(5x − 1)', 'A regra da potência não vale para exponenciais.'], ['e⁵', 'Ainda depende de x.']],
      steps: ['e^(5x) · 5.']},
    {level: 'easy', lesson: 'graf', skill: 'sinal', kind: 'concept',
      q: 'Se f′(x) > 0 para todo x, então f é:', a: 'crescente',
      wrong: [['positiva', 'O sinal de f′ não diz o sinal de f.'], ['decrescente', 'Derivada positiva: sobe.'], ['constante', 'Constante tem f′ = 0.']],
      steps: ['f′ > 0 → crescente.']},
    {level: 'easy', lesson: 'def', skill: 'taxa-media', kind: 'direct',
      q: 'Qual é a taxa média de f(x) = x³ entre x = 0 e x = 2?', a: '4',
      wrong: [['8', '8 é Δf; divida por Δx = 2.'], ['12', '12 é f′(2), a taxa instantânea.'], ['2', '(8 − 0)/2 = 4.']],
      steps: ['(8 − 0)/(2 − 0) = 4.']},
    {level: 'medium', lesson: 'regras', skill: 'produto', kind: 'multi-step',
      q: 'Qual é a derivada de f(x) = x²·eˣ?', a: 'eˣ(x² + 2x)',
      wrong: [['2x·eˣ', 'Isso é f′·g′.'], ['x²·eˣ', 'Falta o termo 2x·eˣ.'], ['2x·eˣ⁻¹', 'A derivada de eˣ é eˣ.']],
      steps: ['2x·eˣ + x²·eˣ = eˣ(x² + 2x).']},
    {level: 'medium', lesson: 'regras', skill: 'quociente', kind: 'multi-step',
      q: 'Qual é a derivada de f(x) = (x + 2)/x?', a: '−2/x²',
      wrong: [['1', 'Isso é f′/g′.'], ['2/x²', 'Numerador: 1·x − (x + 2)·1 = −2.'], ['1/x²', 'O numerador é −2.']],
      steps: ['(1·x − (x + 2)·1)/x² = −2/x².', 'Conferência: (x + 2)/x = 1 + 2/x → −2/x².']},
    {level: 'medium', lesson: 'cadeia', skill: 'cadeia-potencia', kind: 'direct',
      q: 'Qual é a derivada de (x² + 1)⁴?', a: '8x(x² + 1)³',
      wrong: [['4(x² + 1)³', 'Falta multiplicar por 2x.'], ['4(2x)³', 'A de dentro fica como está.'], ['8x(x² + 1)⁴', 'O expoente diminui 1.']],
      steps: ['4(x² + 1)³ · 2x = 8x(x² + 1)³.']},
    {level: 'medium', lesson: 'graf', skill: 'extremos', kind: 'multi-step',
      q: 'Qual é o valor mínimo local de f(x) = x³ − 3x?', a: '−2',
      wrong: [['2', '2 é o máximo local (em x = −1).'], ['x = 1', 'Pede-se o valor de f.'], ['0', 'f(1) = 1 − 3 = −2.']],
      steps: ['f′ = 3x² − 3 = 0 → x = ±1.', 'f″(1) = 6 > 0: mínimo.', 'f(1) = −2.']},
    {level: 'medium', lesson: 'otim', skill: 'taxa-relacionada', kind: 'multi-step',
      q: 'O raio de uma mancha circular cresce 2 cm/s. Com que rapidez a área cresce quando r = 5 cm?', a: '20π cm²/s',
      wrong: [['10π cm²/s', 'dA/dt = 2πr · dr/dt = 2π · 5 · 2.'], ['25π cm²/s', '25π é a área.'], ['4π cm²/s', 'Faltou o raio 5.']],
      steps: ['dA/dt = 2πr · dr/dt = 2π · 5 · 2 = 20π.']},
    {level: 'medium', lesson: 'otim', skill: 'cercado', kind: 'context',
      q: 'Com 40 m de cerca, qual é a maior área retangular possível?', a: '100 m²',
      wrong: [['400 m²', '40 m é o perímetro, não o lado.'], ['96 m²', '12 × 8 = 96 é menor que 10 × 10.'], ['160 m²', 'A = x(20 − x) tem máximo 100.']],
      steps: ['A = x(20 − x).', 'A′ = 20 − 2x = 0 → x = 10.', 'A = 100.']},
    {level: 'medium', lesson: 'cadeia', skill: 'cadeia-ln', kind: 'direct',
      q: 'Qual é a derivada de ln(3x)?', a: '1/x',
      wrong: [['3/x', '3/(3x) = 1/x.'], ['1/(3x)', 'Falta multiplicar por 3.'], ['3 ln x', 'ln não se deriva assim.']],
      steps: ['[ln g]′ = g′/g = 3/(3x) = 1/x.']},
    {level: 'hard', lesson: 'def', skill: 'tangente', kind: 'multi-step',
      q: 'Qual é a equação da reta tangente a y = x³ no ponto (1, 1)?', a: 'y = 3x − 2',
      wrong: [['y = 3x + 1', 'y − 1 = 3(x − 1) → y = 3x − 2.'], ['y = x', 'A inclinação é f′(1) = 3.'], ['y = 3x', 'A reta precisa passar por (1, 1).']],
      steps: ['f′(1) = 3.', 'y − 1 = 3(x − 1).', 'y = 3x − 2.']},
    {level: 'hard', lesson: 'otim', skill: 'caixa', kind: 'context',
      q: 'Cortam-se quadrados de lado x nos cantos de uma folha de 12 cm × 12 cm para formar uma caixa aberta. Qual é o volume máximo?', a: '128 cm³',
      wrong: [['108 cm³', 'Esse é V(3); o máximo é em x = 2.'], ['144 cm³', '144 é a área da folha.'], ['100 cm³', 'Esse é V(1).']],
      steps: ['V = x(12 − 2x)².', 'V′ = (12 − 2x)(12 − 6x) = 0 → x = 2.', 'V(2) = 128.']},
    {level: 'hard', lesson: 'otim', skill: 'receita', kind: 'context',
      q: 'Um teatro vende 400 ingressos a R$ 50. Cada R$ 1 de desconto traz 10 pessoas a mais. Qual preço maximiza a receita?', a: 'R$ 45',
      wrong: [['R$ 50', 'R′(0) = 100 > 0: vale dar desconto.'], ['R$ 40', 'R(10) = 40 · 500 = 20 000 < R(5).'], ['R$ 25', 'Isso seria metade do preço.']],
      steps: ['R(x) = (50 − x)(400 + 10x) = 20 000 + 100x − 10x².', 'R′ = 100 − 20x = 0 → x = 5.', 'Preço 50 − 5 = R$ 45.']},
    {level: 'hard', lesson: 'graf', skill: 'inflexao', kind: 'concept',
      q: 'Onde está o ponto de inflexão de f(x) = x³ − 6x² + 1?', a: 'x = 2',
      wrong: [['x = 0', 'Em 0, f′ = 0 (máximo local), não inflexão.'], ['x = 4', 'Em 4 há o mínimo local.'], ['x = 6', 'f″ = 6x − 12 = 0 → x = 2.']],
      steps: ['f″ = 6x − 12.', 'f″ = 0 em x = 2 e troca de sinal.']},
    {level: 'hard', lesson: 'cadeia', skill: 'cadeia-composta', kind: 'multi-step',
      q: 'Qual é a derivada de sen²(x) = (sen x)²?', a: '2 sen x cos x',
      wrong: [['2 sen x', 'Falta multiplicar pela derivada de dentro (cos x).'], ['cos² x', 'Use a cadeia: 2u · u′.'], ['2 cos x', 'A de fora é u², com u = sen x.']],
      steps: ['u = sen x; (u²)′ = 2u · u′.', '= 2 sen x cos x.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'otim', skill: 'lucro', kind: 'context',
      q: 'O lucro de uma fábrica, em milhares de reais, é L(x) = −x² + 14x − 24, em que x é o número de lotes produzidos. Quantos lotes dão o lucro máximo?', a: '7',
      wrong: [['14', 'L′ = −2x + 14 = 0 → x = 7.'], ['25', '25 é o lucro máximo, não o número de lotes.'], ['12', 'Em 12 o lucro é zero.'], ['2', 'Em 2 o lucro é zero.']],
      steps: ['L′(x) = −2x + 14 = 0.', 'x = 7.']},
    {style: 'vestibular', lesson: 'def', skill: 'velocidade', kind: 'context',
      q: 'Um corpo se move segundo s(t) = t³ − 6t² + 9t (metros, t em segundos). Em que instantes ele para (velocidade zero)?', a: 't = 1 s e t = 3 s',
      wrong: [['t = 0 e t = 3 s', 'Em t = 0 a velocidade é 9 m/s.'], ['t = 2 s', 'Em t = 2 a aceleração é zero, não a velocidade.'], ['t = 3 s', 'Também para em t = 1.'], ['nunca', 'v = 3t² − 12t + 9 tem raízes.']],
      steps: ['v = s′ = 3t² − 12t + 9 = 3(t − 1)(t − 3).', 'v = 0 em t = 1 e t = 3.']},
    {style: 'vestibular', lesson: 'graf', skill: 'crescimento', kind: 'interpretation',
      q: 'Em que intervalo f(x) = x³ − 3x² é decrescente?', a: '0 < x < 2',
      wrong: [['x < 0', 'Ali f′ > 0.'], ['x > 2', 'Ali f′ > 0.'], ['−2 < x < 0', 'f′ = 3x(x − 2) < 0 entre 0 e 2.'], ['x < 2', 'Para x < 0, f′ > 0.']],
      steps: ['f′ = 3x² − 6x = 3x(x − 2).', 'Negativa entre 0 e 2.']},
    {style: 'concurso', lesson: 'regras', skill: 'derivada-valor', kind: 'direct',
      q: 'Se f(x) = 2x³ − x² + 5, então f′(2) vale:', a: '20',
      wrong: [['24', 'f′(x) = 6x² − 2x: 24 − 4 = 20.'], ['17', '17 é f(2).'], ['22', '6 · 4 − 2 · 2 = 20.'], ['28', 'O termo −2x é subtraído.']],
      steps: ['f′(x) = 6x² − 2x.', 'f′(2) = 24 − 4 = 20.']},
    {style: 'faculdade', lesson: 'otim', skill: 'gradiente', kind: 'interpretation',
      q: 'Um algoritmo quer achar o mínimo de f(x) = (x − 3)². Partindo de x = 5, para que lado ele deve andar e por quê?', a: 'Para a esquerda, porque f′(5) = 4 > 0 (a função cresce ali)',
      wrong: [['Para a direita, porque f′(5) > 0', 'Andar no sentido de f′ > 0 aumenta f.'], ['Para qualquer lado', 'A derivada indica o sentido de descida.'], ['Ficar parado, porque f(5) é mínimo', 'O mínimo é em x = 3.'], ['Para a esquerda, porque f(5) < 0', 'f(5) = 4 > 0; o que importa é o sinal de f′.']],
      steps: ['f′(x) = 2(x − 3); f′(5) = 4 > 0.', 'Para descer, anda-se no sentido oposto ao da derivada.', 'É a ideia do “gradiente descendente”.']},
  ],

  summary: `
- **Derivada:** f′(x) = lim (h→0) [f(x + h) − f(x)]/h; inclinação da tangente; taxa instantânea.
- **Regras:** (xⁿ)′ = nxⁿ⁻¹; (eˣ)′ = eˣ; (ln x)′ = 1/x; (sen)′ = cos; (cos)′ = −sen.
- **Produto:** f′g + fg′. **Quociente:** (f′g − fg′)/g².
- **Cadeia:** f′(g(x)) · g′(x).
- **Gráfico:** f′ > 0 sobe; f′ < 0 desce; f′ = 0 pontos críticos.
- **2ª derivada:** f″ > 0 mínimo; f″ < 0 máximo; troca de sinal de f″ = inflexão.
- **Otimização:** uma variável, f′ = 0, conferir. **Taxas relacionadas:** derive em t.
`,

  cards: [
    ['Definição de derivada', 'f′(x) = lim (h→0) [f(x + h) − f(x)]/h.'],
    ['Significado geométrico', 'Inclinação da reta tangente.'],
    ['(xⁿ)′', 'n·xⁿ⁻¹.'],
    ['(eˣ)′ e (ln x)′', 'eˣ e 1/x.'],
    ['(sen x)′ e (cos x)′', 'cos x e −sen x.'],
    ['Regra do produto', 'f′g + fg′.'],
    ['Regra da cadeia', 'f′(g(x)) · g′(x).'],
    ['f′(c) = 0 e f″(c) > 0', 'Mínimo local em c.'],
    ['Ponto de inflexão', 'Onde f″ troca de sinal.'],
    ['Roteiro de otimização', 'Função com uma variável, derivar, igualar a zero, conferir.'],
  ],

  minitest: [
    {lesson: 'regras', skill: 'polinomio', kind: 'direct', q: 'Qual é a derivada de 2x³ + 4x?', a: '6x² + 4',
      wrong: [['6x² + 4x', '(4x)′ = 4.'], ['2x² + 4', 'Falta o fator 3.'], ['6x³ + 4', 'O expoente diminui.'], ['6x + 4', '(x³)′ = 3x².']],
      steps: ['6x² + 4.']},
    {lesson: 'def', skill: 'velocidade', kind: 'context', q: 's(t) = 3t² (metros). Qual é a velocidade em t = 4 s?', a: '24 m/s',
      wrong: [['48 m/s', '48 m é a posição s(4).'], ['12 m/s', 's′(t) = 6t; s′(4) = 24.'], ['6 m/s', '6 é o coeficiente de s′.'], ['96 m/s', 'Não se eleva ao quadrado.']],
      steps: ['s′(t) = 6t = 24.']},
    {lesson: 'cadeia', skill: 'cadeia', kind: 'direct', q: 'Qual é a derivada de (4x − 1)²?', a: '8(4x − 1)',
      wrong: [['2(4x − 1)', 'Falta multiplicar por 4.'], ['8x', 'Mantenha a de dentro.'], ['16(4x − 1)', '2 · 4 = 8.'], ['(4x − 1)', 'Falta o 2 e o 4.']],
      steps: ['2(4x − 1) · 4 = 8(4x − 1).']},
    {lesson: 'graf', skill: 'classificar', kind: 'interpretation', q: 'f′(3) = 0 e f″(3) = −2. Em x = 3 há:', a: 'um máximo local',
      wrong: [['um mínimo local', 'f″ < 0: concavidade para baixo.'], ['um ponto de inflexão', 'f″(3) ≠ 0.'], ['nada se pode dizer', 'O teste da 2ª derivada decide.'], ['uma assíntota', 'Nada indica assíntota.']],
      steps: ['f′ = 0 e f″ < 0 → máximo.']},
    {lesson: 'otim', skill: 'produto-maximo', kind: 'direct', q: 'Dois números somam 20. Qual é o maior produto possível?', a: '100',
      wrong: [['99', '9 · 11 = 99 < 10 · 10.'], ['400', '20² não é produto de dois números de soma 20.'], ['200', 'P = x(20 − x) tem máximo 100.'], ['20', 'Isso é a soma.']],
      steps: ['P = x(20 − x); P′ = 0 → x = 10.', 'P = 100.']},
  ],
  review: 'questão 1 → seção 2.2; questão 2 → seção 2.1; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
