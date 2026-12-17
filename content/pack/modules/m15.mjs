// Pack de Matemática · Módulo 15 · Funções: conceito, afim, quadrática e modular
export default {
  number: 15, id: 'math.m08', title: 'Funções: conceito, afim, quadrática e modular', level: 'Nível 3 · Médio',
  lessons: {pares: 'math.m08.t03', plano: 'math.m08.t04', conc: 'math.m08.t01', dom: 'math.m08.t02', graf: 'math.m08.t05', zeros: 'math.m08.t08', cresc: 'math.m08.t06', taxa: 'math.m08.t07',
    coef: 'math.m09.t01', reta: 'math.m09.t02', interp: 'math.m09.t03', zeroaf: 'math.m09.t04', sinal: 'math.m09.t05', taxac: 'math.m09.t06', sistg: 'math.m09.t07', tarifa: 'math.m09.t08',
    parab: 'math.m10.t01', vert: 'math.m10.t02', maxmin: 'math.m10.t03', sinalq: 'math.m10.t04', desl: 'math.m10.t05', otim: 'math.m10.t06', traj: 'math.m10.t07',
    ineq2: 'math.m07.t08', modulo: 'math.m22.t02', partes: 'math.m22.t01', eqmod: 'math.m25.t05', relgraf: 'math.m22.t03', otimc: 'math.m22.t04', compinv: 'math.m08.t09'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- entender o que é uma função, com domínio, contradomínio e imagem, e ler funções em tabelas e gráficos;
- trabalhar com a função afim f(x) = ax + b: coeficientes, gráfico, zero, sinal e taxa de variação;
- trabalhar com a função quadrática f(x) = ax² + bx + c: concavidade, zeros, vértice, máximo e mínimo, sinal;
- resolver inequações do 2º grau e problemas de otimização;
- usar o módulo (valor absoluto), funções definidas por partes, composição e função inversa.

**Pré-requisitos.** Módulos 9 e 10 (equações do 1º e do 2º grau) e módulo 13 (intervalos).

**Por que importa.**

- **Escola:** função é o conceito central da matemática do ensino médio.
- **ENEM:** tarifas (táxi, celular, conta de luz), lucro máximo, trajetórias e leitura de gráficos aparecem em todas as provas.
- **Vestibular:** vértice da parábola, inequações-produto e função inversa são clássicos.
- **Concurso:** funções afim e quadrática em problemas de custo e receita.
- **Faculdade:** todo o Cálculo é o estudo de funções: limites, derivadas e integrais.
`,

  theory: `
## 2.1 Plano cartesiano e conceito de função

Um **par ordenado** (x, y) localiza um ponto no **plano cartesiano**: x no eixo horizontal (abscissa), y no vertical (ordenada). A ordem importa: (2, 5) ≠ (5, 2).

Uma **função** f de A em B é uma regra que associa **cada** elemento x de A a **um único** elemento y = f(x) de B.

- **Domínio** (A): os valores de entrada permitidos.
- **Contradomínio** (B): onde as saídas podem estar.
- **Imagem**: as saídas que realmente aparecem.

**Teste da reta vertical:** um gráfico é de função se qualquer reta vertical o corta no máximo uma vez (cada x tem um só y).

**Domínio de fórmulas:** exclua o que não pode ser calculado. f(x) = 1/(x − 3) exige x ≠ 3; g(x) = √(x − 2) exige x ≥ 2.

**Zeros (raízes):** valores de x com f(x) = 0; é onde o gráfico corta o eixo x. O ponto onde corta o eixo y é (0, f(0)).

**Crescente:** quando x aumenta, f(x) aumenta. **Taxa média de variação** entre x₁ e x₂:

$$
\\frac{f(x_2) - f(x_1)}{x_2 - x_1}
$$

## 2.2 Função afim

$$
f(x) = ax + b
$$

- **a** é o **coeficiente angular** (taxa de variação): quanto f aumenta quando x aumenta 1. a > 0 → crescente; a < 0 → decrescente.
- **b** é o **coeficiente linear**: o valor em x = 0, onde a reta corta o eixo y.
- O gráfico é uma **reta**. Se b = 0, é função **linear** (proporcionalidade direta).
- **Zero:** ax + b = 0 → x = −b/a.

**Por que a taxa é constante.** f(x + 1) − f(x) = a(x + 1) + b − ax − b = a, qualquer que seja x. Por isso a função afim modela situações com "valor fixo + valor por unidade" (táxi, plano de celular).

**Reta por dois pontos:** a = (y₂ − y₁)/(x₂ − x₁); depois b = y₁ − a·x₁.

**Sinal:** para a > 0, f(x) > 0 à direita do zero e < 0 à esquerda (o contrário se a < 0).

**Sistemas:** o ponto de encontro de duas retas é a solução do sistema formado por elas (Módulo 9).

## 2.3 Função quadrática

$$
f(x) = ax^2 + bx + c, \\quad a \\neq 0
$$

O gráfico é uma **parábola**. a > 0 → concavidade para **cima** (tem mínimo); a < 0 → para **baixo** (tem máximo). c é onde corta o eixo y. Os zeros vêm de Bhaskara (Módulo 10).

**Vértice:**

$$
x_V = -\\frac{b}{2a} \\qquad y_V = -\\frac{\\Delta}{4a} = f(x_V)
$$

**Por que x_V = −b/2a.** A parábola é simétrica; o vértice fica no meio das raízes, que somam −b/a. A média delas é −b/(2a). (Isso vale mesmo sem raízes reais, porque a simetria continua.)

**Imagem:** para a > 0, y ≥ y_V; para a < 0, y ≤ y_V.

**Sinal (Δ > 0, a > 0):** positiva fora das raízes, negativa entre elas. Para a < 0, o contrário.

**Deslocamentos:** f(x) = a(x − h)² + k tem vértice (h, k). Somar k sobe o gráfico; trocar x por x − h desloca h para a direita.

**Inequação do 2º grau:** ache as raízes, desenhe a parábola e leia onde ela fica acima ou abaixo do eixo. x² − 5x + 6 < 0 → raízes 2 e 3, concavidade para cima → 2 < x < 3.

## 2.4 Módulo e funções por partes

O **módulo** |x| é a distância de x até o zero:

$$
|x| = \\begin{cases} x, & x \\geq 0 \\\\ -x, & x < 0 \\end{cases}
$$

O gráfico de f(x) = |x| tem forma de "V". **Equações modulares:** |x − 3| = 5 → x − 3 = 5 ou x − 3 = −5 → x = 8 ou x = −2. Se |algo| = número negativo, não há solução.

**Inequações:** |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a ou x > a.

Uma **função definida por partes** usa fórmulas diferentes em intervalos diferentes, como as tarifas de água por faixas de consumo.

## 2.5 Composição e inversa

**Composição:** (g ∘ f)(x) = g(f(x)): aplica f primeiro e depois g. Com f(x) = x + 1 e g(x) = x²: g(f(2)) = g(3) = 9, mas f(g(2)) = f(4) = 5. A ordem importa.

**Inversa:** f⁻¹ "desfaz" f: se f(a) = b, então f⁻¹(b) = a. Só existe se f for **bijetora** (cada y vem de um único x). Para achar: troque x por y na fórmula e isole y. f(x) = 2x + 3 → x = 2y + 3 → f⁻¹(x) = (x − 3)/2.

O gráfico da inversa é o reflexo do gráfico de f em relação à reta y = x.
`,

  examples: `
**Exemplo 1 (função afim por dois pontos).** Uma corrida de táxi custa R$ 14 para 2 km e R$ 26 para 6 km. Qual é a lei da função? Quanto custa 10 km?

1. a = (26 − 14)/(6 − 2) = 12/4 = 3 (R$ 3 por km).
2. b = 14 − 3 · 2 = 8 (bandeirada).
3. f(x) = 3x + 8; f(10) = 38.

**Resposta:** f(x) = 3x + 8; R$ 38.

**Exemplo 2 (vértice).** Determine o vértice de f(x) = x² − 6x + 5 e a imagem.

1. x_V = −(−6)/(2 · 1) = 3.
2. y_V = f(3) = 9 − 18 + 5 = −4.
3. a > 0: mínimo; imagem y ≥ −4.

**Resposta:** V(3, −4); Im = [−4, +∞[.

**Exemplo 3 (otimização).** Com 40 m de tela, quer-se cercar um terreno retangular com a maior área possível. Quais as medidas?

1. Lados x e 20 − x (perímetro 40). Área A(x) = x(20 − x) = −x² + 20x.
2. x_V = −20/(2 · (−1)) = 10.
3. Lados 10 e 10; área máxima 100 m².

**Resposta:** um quadrado de 10 m de lado (100 m²).

**Exemplo 4 (inequação).** Resolva x² − x − 6 ≤ 0.

1. Raízes: x² − x − 6 = 0 → x = 3 ou x = −2.
2. Concavidade para cima: a função é ≤ 0 entre as raízes.
3. −2 ≤ x ≤ 3.

**Resposta:** [−2, 3].

**Exemplo 5 (inversa).** Ache a inversa de f(x) = (2x − 1)/3 e confira com f(5).

1. y = (2x − 1)/3 → troque: x = (2y − 1)/3 → 3x = 2y − 1 → y = (3x + 1)/2.
2. f(5) = 9/3 = 3. f⁻¹(3) = 10/2 = 5. ✓

**Resposta:** f⁻¹(x) = (3x + 1)/2.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Trocar a e b na função afim | Táxi R$ 8 + R$ 3/km: f(x) = 8x + 3 | f(x) = 3x + 8 (a multiplica x) |
| x_V = b/2a | f = x² − 6x: x_V = −3 | x_V = −b/2a = 3 |
| Achar que y_V é o zero | Vértice em y = 0 sempre | y_V = −Δ/4a |
| Inequação: resposta fora das raízes quando é dentro | x² − x − 6 ≤ 0 → x ≤ −2 ou x ≥ 3 | Concavidade para cima: ≤ 0 entre as raízes |
| Esquecer o caso negativo no módulo | módulo de (x − 3) = 5 → x = 8 | Também x = −2 |
| Achar que f⁻¹(x) = 1/f(x) | f(x) = 2x → f⁻¹ = 1/(2x) | f⁻¹(x) = x/2 |
| Inverter a ordem na composição | g(f(x)) = f(g(x)) | Em geral são diferentes |
| Esquecer restrições de domínio | √(x − 2) para todo x | x ≥ 2 |
`,

  shortcut: `
**O atalho (vértice pela simetria).** Se você já conhece as raízes x₁ e x₂, o x do vértice é a **média** delas, e y_V é só calcular f nesse ponto.

f(x) = −2(x − 1)(x − 7): raízes 1 e 7 → x_V = 4 → y_V = −2 · 3 · (−3) = 18.

Num lançamento de bola, se ela sai do chão em t = 0 e volta em t = 6 s, a altura máxima acontece em t = 3 s.

**Por que funciona.** A parábola é simétrica em relação à reta vertical que passa pelo vértice: pontos com mesma altura estão à mesma distância dessa reta. As duas raízes têm altura zero, então estão simétricas, e o meio delas é o eixo.

**Quando não usar.**

- Quando as raízes não são reais (Δ < 0) ou são difíceis de calcular, use x_V = −b/(2a) diretamente.
- O atalho dá o x do vértice; o y ainda precisa ser calculado.
- Serve para quaisquer dois pontos de mesma altura, não só raízes: f(0) = f(4) → x_V = 2.
`,

  application: `
**Preço que dá o maior lucro.** Uma lanchonete vende 200 sanduíches por dia a R$ 10. Uma pesquisa indica que cada R$ 1 de aumento faz perder 10 vendas. Qual preço dá a maior receita?

Com x reais de aumento, o preço é 10 + x e as vendas, 200 − 10x:

$$
R(x) = (10 + x)(200 - 10x) = -10x^2 + 100x + 2\\,000
$$

x_V = −100/(2 · (−10)) = 5. O melhor preço é **R$ 15**, com 150 sanduíches e receita R$ 2 250 (contra R$ 2 000 hoje). Aumentar mais que isso faz perder tantas vendas que a receita cai: com R$ 20, seriam 100 sanduíches e R$ 2 000. A parábola "para baixo" mostra que existe um ponto ideal, e o vértice o encontra.
`,

  exercises: [
    {level: 'easy', lesson: 'conc', skill: 'valor-funcao', kind: 'direct',
      q: 'Sendo f(x) = 3x − 4, quanto vale f(−2)?', a: '−10',
      wrong: [['2', '3 · (−2) = −6; −6 − 4 = −10.'], ['−2', 'Isso supõe 3 · (−2) = −6 e −6 + 4.'], ['10', 'O resultado é negativo.']],
      steps: ['f(−2) = 3 · (−2) − 4.', '= −6 − 4 = −10.']},
    {level: 'easy', lesson: 'dom', skill: 'dominio', kind: 'direct',
      q: 'Qual é o domínio de f(x) = √(x − 2), nos reais?', a: 'x ≥ 2',
      wrong: [['x > 2', 'Em x = 2, √0 = 0 existe.'], ['x ≠ 2', 'Para x < 2, a raiz seria de número negativo.'], ['todos os reais', 'Para x < 2 a raiz não é real.']],
      steps: ['x − 2 ≥ 0.', 'x ≥ 2.']},
    {level: 'easy', lesson: 'coef', skill: 'coeficientes-afim', kind: 'concept',
      q: 'Na função f(x) = −2x + 5, qual afirmação é correta?', a: 'é decrescente e corta o eixo y em 5',
      wrong: [['é crescente e corta o eixo y em 5', 'a = −2 < 0: decrescente.'], ['é decrescente e corta o eixo y em −2', '−2 é o coeficiente angular; o corte no eixo y é b = 5.'], ['é crescente e corta o eixo y em −2', 'Os dois coeficientes foram trocados.']],
      steps: ['a = −2 < 0 → decrescente.', 'b = 5 → corta o eixo y em (0, 5).']},
    {level: 'easy', lesson: 'zeroaf', skill: 'zero-afim', kind: 'direct',
      q: 'Qual é o zero de f(x) = 2x − 8?', a: '4',
      wrong: [['−4', '2x − 8 = 0 → x = 8/2 = 4.'], ['−8', '−8 é o coeficiente linear.'], ['16', 'Divide-se 8 por 2.']],
      steps: ['2x − 8 = 0.', 'x = 4.']},
    {level: 'easy', lesson: 'parab', skill: 'concavidade', kind: 'concept',
      q: 'O gráfico de f(x) = −x² + 4x tem concavidade:', a: 'para baixo, com ponto de máximo',
      wrong: [['para cima, com ponto de mínimo', 'a = −1 < 0: concavidade para baixo.'], ['para baixo, com ponto de mínimo', 'Parábola para baixo tem máximo.'], ['para cima, com ponto de máximo', 'Parábola para cima tem mínimo.']],
      steps: ['a = −1 < 0.', 'Concavidade para baixo → máximo.']},
    {level: 'easy', lesson: 'modulo', skill: 'modulo', kind: 'direct',
      q: 'Quanto vale |−7| + |3 − 5|?', a: '9',
      wrong: [['5', '|3 − 5| = |−2| = 2, positivo.'], ['−9', 'Módulo nunca é negativo.'], ['15', '|3 − 5| = 2, não 8.']],
      steps: ['|−7| = 7; |3 − 5| = |−2| = 2.', '7 + 2 = 9.']},
    {level: 'easy', lesson: 'plano', skill: 'quadrantes', kind: 'concept',
      q: 'Em que quadrante está o ponto (−3, 2)?', a: '2º quadrante',
      wrong: [['1º quadrante', 'No 1º, x e y são positivos.'], ['3º quadrante', 'No 3º, x e y são negativos.'], ['4º quadrante', 'No 4º, x > 0 e y < 0.']],
      steps: ['x < 0 e y > 0: 2º quadrante.']},
    {level: 'easy', lesson: 'taxa', skill: 'taxa-variacao', kind: 'direct',
      q: 'Sendo f(1) = 4 e f(5) = 16, qual é a taxa média de variação de f entre x = 1 e x = 5?', a: '3',
      wrong: [['12', '12 é a variação de f; divida pela variação de x (4).'], ['4', '4 é a variação de x.'], ['1/3', 'É Δy/Δx, não Δx/Δy.']],
      steps: ['(16 − 4)/(5 − 1) = 12/4 = 3.']},
    {level: 'medium', lesson: 'reta', skill: 'afim-dois-pontos', kind: 'context',
      q: 'Uma corrida de táxi custa R$ 14 para 2 km e R$ 26 para 6 km. Quanto custa uma corrida de 10 km?', a: 'R$ 38',
      wrong: [['R$ 70', 'O preço não é proporcional: há a bandeirada.'], ['R$ 43,33', 'Isso usa a proporção 26/6 por km, sem bandeirada.'], ['R$ 30', 'Cada km custa R$ 3: 3 · 10 + 8.']],
      steps: ['a = 12/4 = 3; b = 14 − 6 = 8.', 'f(10) = 30 + 8 = 38.']},
    {level: 'medium', lesson: 'vert', skill: 'vertice', kind: 'direct',
      q: 'Qual é o vértice de f(x) = x² − 6x + 5?', a: '(3, −4)',
      wrong: [['(−3, 32)', 'x_V = −b/(2a) = 6/2 = 3, positivo.'], ['(3, 4)', 'f(3) = 9 − 18 + 5 = −4.'], ['(1, 0)', '(1, 0) é uma das raízes.']],
      steps: ['x_V = 6/2 = 3.', 'y_V = 9 − 18 + 5 = −4.']},
    {level: 'medium', lesson: 'ineq2', skill: 'inequacao-quadratica', kind: 'direct',
      q: 'Resolva x² − x − 6 ≤ 0.', a: '−2 ≤ x ≤ 3',
      wrong: [['x ≤ −2 ou x ≥ 3', 'Com concavidade para cima, f ≤ 0 entre as raízes.'], ['−3 ≤ x ≤ 2', 'As raízes são −2 e 3.'], ['−2 < x < 3', 'O sinal ≤ inclui as raízes.']],
      steps: ['Raízes: −2 e 3.', 'a > 0: negativa entre as raízes.', '[−2, 3].']},
    {level: 'medium', lesson: 'eqmod', skill: 'equacao-modular', kind: 'direct',
      q: 'Resolva |x − 3| = 5.', a: 'x = 8 ou x = −2',
      wrong: [['x = 8', 'Falta o caso x − 3 = −5.'], ['x = 8 ou x = 2', 'x − 3 = −5 → x = −2.'], ['x = −8 ou x = 2', 'x − 3 = 5 → x = 8.']],
      steps: ['x − 3 = 5 → x = 8.', 'x − 3 = −5 → x = −2.']},
    {level: 'medium', lesson: 'compinv', skill: 'composicao', kind: 'direct',
      q: 'Sendo f(x) = x + 1 e g(x) = x², quanto vale g(f(2))?', a: '9',
      wrong: [['5', '5 = f(g(2)); a ordem é inversa.'], ['6', 'Primeiro f(2) = 3; depois g(3) = 9.'], ['4', '4 = g(2); falta aplicar f antes.']],
      steps: ['f(2) = 3.', 'g(3) = 9.']},
    {level: 'medium', lesson: 'compinv', skill: 'inversa', kind: 'direct',
      q: 'Qual é a inversa de f(x) = 2x + 3?', a: 'f⁻¹(x) = (x − 3)/2',
      wrong: [['f⁻¹(x) = 1/(2x + 3)', 'A inversa desfaz a função; não é o inverso multiplicativo.'], ['f⁻¹(x) = (x + 3)/2', 'Para desfazer "+3", subtrai-se 3.'], ['f⁻¹(x) = 2x − 3', 'Para desfazer "× 2", divide-se por 2.']],
      steps: ['x = 2y + 3.', 'y = (x − 3)/2.']},
    {level: 'medium', lesson: 'sinalq', skill: 'sinal-quadratica', kind: 'concept',
      q: 'Para quais valores de x a função f(x) = −x² + 4x é positiva?', a: '0 < x < 4',
      wrong: [['x < 0 ou x > 4', 'Com concavidade para baixo, f > 0 entre as raízes.'], ['0 ≤ x ≤ 4', 'Nas raízes f = 0, que não é positivo.'], ['x > 4', 'Depois de 4 a função é negativa.']],
      steps: ['Raízes: 0 e 4.', 'a < 0: positiva entre as raízes.']},
    {level: 'hard', lesson: 'otim', skill: 'otimizacao-area', kind: 'context',
      q: 'Com 40 m de tela, quer-se cercar um terreno retangular com a maior área possível. Qual é essa área?', a: '100 m²',
      wrong: [['400 m²', '400 = 20², mas os lados somam 20, não 40.'], ['96 m²', '12 × 8 = 96 é menor que 10 × 10.'], ['75 m²', '15 × 5 = 75; o quadrado dá mais.']],
      steps: ['A(x) = x(20 − x).', 'x_V = 10; A = 100 m².']},
    {level: 'hard', lesson: 'otimc', skill: 'receita-maxima', kind: 'context',
      q: 'Uma lanchonete vende 200 sanduíches a R$ 10. Cada R$ 1 de aumento faz perder 10 vendas. Qual preço dá a maior receita?', a: 'R$ 15',
      wrong: [['R$ 10', 'R(x) = (10 + x)(200 − 10x) tem máximo em x = 5.'], ['R$ 20', 'Com R$ 20, vende 100: receita R$ 2 000, menor que R$ 2 250.'], ['R$ 5', 'x = 5 é o aumento; o preço fica R$ 15.']],
      steps: ['R(x) = −10x² + 100x + 2 000.', 'x_V = 5 → preço 15, receita 2 250.']},
    {level: 'hard', lesson: 'traj', skill: 'trajetoria', kind: 'context',
      q: 'A altura de uma bola é h(t) = −5t² + 20t (em metros, t em segundos). Qual é a altura máxima e em que instante?', a: '20 m, em t = 2 s',
      wrong: [['20 m, em t = 4 s', 'Em t = 4 s a bola volta ao chão (h = 0).'], ['40 m, em t = 2 s', 'h(2) = −20 + 40 = 20.'], ['15 m, em t = 1 s', 'h(1) = 15, mas a bola ainda sobe até t = 2.']],
      steps: ['Raízes 0 e 4 → t_V = 2.', 'h(2) = −20 + 40 = 20 m.']},
    {level: 'hard', lesson: 'partes', skill: 'funcao-partes', kind: 'context',
      q: 'A conta de água custa R$ 30 fixos até 10 m³ e R$ 5 por m³ que passar de 10. Quanto paga quem consome 18 m³?', a: 'R$ 70',
      wrong: [['R$ 120', '18 × 5 + 30 cobra todos os m³, mas os 10 primeiros estão no fixo.'], ['R$ 90', '18 × 5 esquece a faixa fixa.'], ['R$ 40', 'Excedem 8 m³, não 2.']],
      steps: ['Excedente: 18 − 10 = 8 m³.', '30 + 8 · 5 = 70.']},
    {level: 'hard', lesson: 'desl', skill: 'deslocamento', kind: 'concept',
      q: 'O gráfico de g(x) = (x − 2)² + 3 é obtido do gráfico de f(x) = x² por:', a: 'deslocamento de 2 para a direita e 3 para cima',
      wrong: [['deslocamento de 2 para a esquerda e 3 para cima', 'x − 2 desloca para a direita.'], ['deslocamento de 2 para a direita e 3 para baixo', '+3 sobe o gráfico.'], ['deslocamento de 3 para a direita e 2 para cima', 'Os valores foram trocados.']],
      steps: ['Vértice de g: (2, 3).', 'Direita 2, cima 3.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'tarifa', skill: 'comparar-planos', kind: 'context',
      q: 'O plano A de celular custa R$ 40 por mês mais R$ 0,50 por minuto; o plano B custa R$ 80 com minutos ilimitados. A partir de quantos minutos o plano B passa a ser mais vantajoso?', a: 'mais de 80 minutos',
      wrong: [['mais de 160 minutos', '40 + 0,5t > 80 → t > 80.'], ['mais de 40 minutos', 'Em 40 minutos o A custa 60.'], ['menos de 80 minutos', 'Abaixo de 80 minutos o A é mais barato.'], ['nunca', 'Acima de 80 minutos o A passa de R$ 80.']],
      steps: ['40 + 0,5t > 80.', '0,5t > 40 → t > 80.']},
    {style: 'vestibular', lesson: 'vert', skill: 'imagem-quadratica', kind: 'direct',
      q: 'A imagem da função f(x) = −2x² + 8x − 3 é:', a: ']−∞, 5]',
      wrong: [['[5, +∞[', 'a < 0: a parábola tem máximo, e a imagem fica abaixo dele.'], [']−∞, 2]', '2 é o x do vértice; y_V = f(2) = 5.'], [']−∞, −3]', '−3 é o corte no eixo y.'], ['todos os reais', 'Uma parábola tem imagem limitada de um lado.']],
      steps: ['x_V = −8/(−4) = 2.', 'y_V = −8 + 16 − 3 = 5.', 'a < 0: Im = ]−∞, 5].']},
    {style: 'concurso', lesson: 'otimc', skill: 'lucro-maximo', kind: 'context',
      q: 'O lucro de uma empresa é L(x) = −x² + 60x − 500 (em milhares de reais), com x unidades produzidas. O lucro máximo é:', a: '400 mil reais',
      wrong: [['30 mil reais', '30 é a quantidade que dá o lucro máximo.'], ['900 mil reais', 'Falta subtrair o custo: L(30) = −900 + 1 800 − 500.'], ['500 mil reais', '500 é o custo fixo.'], ['1 300 mil reais', 'L(30) = −900 + 1 800 − 500 = 400.']],
      steps: ['x_V = 60/2 = 30.', 'L(30) = −900 + 1 800 − 500 = 400.']},
    {style: 'concurso', lesson: 'sistg', skill: 'intersecao-retas', kind: 'direct',
      q: 'As retas y = 2x + 1 e y = −x + 7 se cortam no ponto:', a: '(2, 5)',
      wrong: [['(5, 2)', 'x e y foram trocados.'], ['(6, 13)', '2x + 1 = −x + 7 → 3x = 6 → x = 2.'], ['(0, 1)', '(0, 1) está só na primeira reta.'], ['(2, 3)', 'Com x = 2, y = 5.']],
      steps: ['2x + 1 = −x + 7 → x = 2.', 'y = 5.']},
    {style: 'faculdade', lesson: 'compinv', skill: 'inversa-dominio', kind: 'interpretation',
      q: 'A função f(x) = x² não tem inversa em todos os reais, mas tem quando restrita a x ≥ 0. Por quê?', a: 'Para x ≥ 0, cada valor de y vem de um único x',
      wrong: [['Porque x² é sempre positivo', 'Ser positiva não garante inversa; o problema é a repetição de valores.'], ['Porque a inversa de x² é 1/x²', 'A inversa de x² (x ≥ 0) é √x.'], ['Porque x² não é função nos reais', 'x² é função; o problema é que f(2) = f(−2).'], ['Porque para x ≥ 0 a função é constante', 'Ela é crescente, não constante.']],
      steps: ['Nos reais, f(2) = f(−2) = 4: não é injetora.', 'Para x ≥ 0, é crescente e injetora: f⁻¹(x) = √x.']},
  ],

  summary: `
- **Função:** cada x do domínio tem um único y. Teste da reta vertical.
- **Domínio:** denominador ≠ 0; radicando de raiz par ≥ 0.
- **Afim f(x) = ax + b:** a = taxa (inclinação), b = corte no eixo y. Zero: −b/a.
- **Reta por 2 pontos:** a = Δy/Δx; b = y₁ − a·x₁.
- **Quadrática:** a > 0 para cima (mínimo); a < 0 para baixo (máximo).
- **Vértice:** x_V = −b/(2a), y_V = −Δ/(4a). Também x_V = média das raízes.
- **Sinal da quadrática (a > 0):** negativa entre as raízes.
- **|x|:** distância ao zero. |x − a| = k → x = a ± k (k ≥ 0).
- **g ∘ f:** aplica f, depois g. **f⁻¹:** troque x e y e isole; só para bijetoras.
`,

  cards: [
    ['O que é uma função?', 'Regra que associa cada x do domínio a um único y.'],
    ['Coeficiente angular de f(x) = ax + b', 'a: quanto f varia quando x aumenta 1.'],
    ['Zero de f(x) = ax + b', 'x = −b/a.'],
    ['Vértice da parábola', 'x_V = −b/(2a); y_V = −Δ/(4a).'],
    ['Parábola com a < 0', 'Concavidade para baixo; tem máximo.'],
    ['x² − 5x + 6 < 0', '2 < x < 3 (entre as raízes).'],
    ['|x − 3| = 5', 'x = 8 ou x = −2.'],
    ['Inversa de f(x) = 2x + 3', 'f⁻¹(x) = (x − 3)/2.'],
    ['g(f(x)) com f(x) = x + 1, g(x) = x², em x = 2', 'g(3) = 9.'],
    ['Domínio de 1/(x − 3)', 'x ≠ 3.'],
  ],

  minitest: [
    {lesson: 'conc', skill: 'valor-funcao', kind: 'direct', q: 'Sendo f(x) = x² − 3x, quanto vale f(−1)?', a: '4',
      wrong: [['−2', '(−1)² = 1 e −3 · (−1) = +3: 1 + 3 = 4.'], ['−4', '(−1)² é positivo.'], ['2', '−3 · (−1) = +3.'], ['1', 'Faltou o termo −3x.']],
      steps: ['1 + 3 = 4.']},
    {lesson: 'reta', skill: 'afim-dois-pontos', kind: 'direct', q: 'Qual é a função afim que passa por (0, 2) e (3, 11)?', a: 'f(x) = 3x + 2',
      wrong: [['f(x) = 2x + 3', 'Os coeficientes foram trocados.'], ['f(x) = 11x + 2', 'a = (11 − 2)/(3 − 0) = 3.'], ['f(x) = 3x + 11', 'b é o valor em x = 0: 2.'], ['f(x) = 9x + 2', '9 é Δy; divida por Δx = 3.']],
      steps: ['b = 2.', 'a = 9/3 = 3.']},
    {lesson: 'vert', skill: 'vertice', kind: 'direct', q: 'Qual é o x do vértice de f(x) = 2x² − 12x + 1?', a: '3',
      wrong: [['−3', 'x_V = −(−12)/(2 · 2) = 3.'], ['6', 'Divida por 2a = 4.'], ['12', 'Falta dividir por 2a.'], ['−6', 'O sinal de −b é positivo.']],
      steps: ['x_V = 12/4 = 3.']},
    {lesson: 'ineq2', skill: 'inequacao-quadratica', kind: 'direct', q: 'Resolva x² − 9 > 0.', a: 'x < −3 ou x > 3',
      wrong: [['−3 < x < 3', 'Entre as raízes a função é negativa.'], ['x > 3', 'Falta o intervalo x < −3.'], ['x > 9', 'As raízes são ±3.'], ['x ≤ −3 ou x ≥ 3', 'O sinal > exclui as raízes.']],
      steps: ['Raízes ±3; a > 0.', 'Positiva fora das raízes.']},
    {lesson: 'eqmod', skill: 'equacao-modular', kind: 'direct', q: 'Quantas soluções reais tem |2x + 1| = −3?', a: 'nenhuma',
      wrong: [['duas', 'Módulo nunca é negativo.'], ['uma, x = −2', '|2 · (−2) + 1| = 3, não −3.'], ['uma, x = 1', '|3| = 3, não −3.'], ['infinitas', 'Nenhum valor tem módulo −3.']],
      steps: ['|algo| ≥ 0 sempre.', 'Não há solução.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.3 e o exemplo 4; questão 5 → seção 2.4.',
};
