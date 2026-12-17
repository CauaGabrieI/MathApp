// Pack de Matemática · Módulo 31 · Cálculo de várias variáveis e vetorial
export default {
  number: 31, id: 'math.m39', title: 'Cálculo de várias variáveis e vetorial', level: 'Nível 4 · Avançado',
  lessons: {fun: 'math.m39.t01', parc: 'math.m39.t02', ext: 'math.m39.t03', dupla: 'math.m39.t04', linha: 'math.m39.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- ler funções de duas variáveis, domínios e curvas de nível;
- calcular derivadas parciais, o gradiente e derivadas direcionais;
- achar e classificar máximos, mínimos e pontos de sela;
- calcular integrais duplas e interpretá-las como volume, área e massa;
- calcular integrais de linha e reconhecer campos conservativos.

**Pré-requisitos.** Módulo 27 (derivadas), módulo 28 (integrais) e módulo 30 (vetores).

**Por que importa.**

- **Escola:** mapas topográficos e gráficos de calor são funções de duas variáveis.
- **ENEM:** leitura de mapas com curvas de nível e de tabelas com dupla entrada.
- **Vestibular:** raramente cobrado diretamente; é base para Física universitária.
- **Concurso:** Cálculo II e III em engenharia e economia.
- **Faculdade:** otimização com várias variáveis, eletromagnetismo, fluidos e aprendizado de máquina (o gradiente treina redes neurais).
`,

  theory: `
## 2.1 Funções de várias variáveis

z = f(x, y) associa um número a cada ponto do plano. O gráfico é uma **superfície**; as **curvas de nível** f(x, y) = k mostram onde f tem o mesmo valor, como num mapa topográfico.

Ex.: f(x, y) = x² + y² tem gráfico em forma de tigela (paraboloide) e curvas de nível circulares.

## 2.2 Derivadas parciais e gradiente

**Parcial em x:** derive tratando y como constante. **Parcial em y:** o contrário.

$$
\\nabla f = \\left(\\frac{\\partial f}{\\partial x},\\ \\frac{\\partial f}{\\partial y}\\right)
$$

- O gradiente aponta na direção de **maior crescimento**, e seu módulo é a taxa máxima.
- É **perpendicular** às curvas de nível.
- A taxa na direção de um vetor unitário u é ∇f · u (derivada direcional).

**Exemplo.** f(x, y) = x²y + 3y²: ∂f/∂x = 2xy; ∂f/∂y = x² + 6y.

## 2.3 Máximos, mínimos e selas

Pontos críticos: fₓ = 0 e f_y = 0. Classificação:

$$
D = f_{xx}\\,f_{yy} - (f_{xy})^2
$$

| Situação | Conclusão |
| --- | --- |
| D > 0 e fₓₓ > 0 | mínimo local |
| D > 0 e fₓₓ < 0 | máximo local |
| D < 0 | ponto de sela |
| D = 0 | o teste não decide |

Com uma **restrição** g(x, y) = c, isole uma variável e substitua, ou use **multiplicadores de Lagrange**: ∇f = λ∇g.

## 2.4 Integrais duplas

Em um retângulo [a, b] × [c, d]:

$$
\\iint_R f(x, y)\\,dA = \\int_a^b \\left( \\int_c^d f(x, y)\\,dy \\right) dx
$$

Integra-se uma variável por vez (Fubini: a ordem não importa em retângulos). Em regiões gerais, os limites internos dependem da variável externa. f = 1 dá a **área**; f ≥ 0 dá o **volume**; f = densidade dá a **massa**.

## 2.5 Campos vetoriais e integrais de linha

Um **campo vetorial** F(x, y) = (P, Q) coloca uma seta em cada ponto. Ao longo de um caminho r(t), a ≤ t ≤ b:

$$
\\int_C \\mathbf{F} \\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t)) \\cdot \\mathbf{r}'(t)\\,dt
$$

É o **trabalho** do campo no caminho. Se F = ∇f (campo **conservativo**), o trabalho é f(fim) − f(início), independente do caminho. Teste no plano: ∂P/∂y = ∂Q/∂x.
`,

  examples: `
**Exemplo 1 (parciais e gradiente).** Para f(x, y) = x² + 3xy, calcule ∇f em (1, 2).

1. fₓ = 2x + 3y; f_y = 3x.
2. Em (1, 2): fₓ = 2 + 6 = 8; f_y = 3.

**Resposta:** ∇f(1, 2) = (8, 3).

**Exemplo 2 (classificação).** Classifique os pontos críticos de f(x, y) = x³ − 3x + y².

1. fₓ = 3x² − 3 = 0 → x = ±1; f_y = 2y = 0 → y = 0.
2. fₓₓ = 6x, f_yy = 2, fₓ_y = 0.
3. Em (1, 0): D = 12 > 0, fₓₓ = 6 > 0 → mínimo. Em (−1, 0): D = −12 < 0 → sela.

**Resposta:** mínimo em (1, 0); sela em (−1, 0).

**Exemplo 3 (otimização com restrição).** Uma caixa sem tampa, de base quadrada x × x e altura y, tem volume 32 m³. Que medidas gastam menos material?

1. Material: A = x² + 4xy; restrição x²y = 32 → y = 32/x².
2. A(x) = x² + 128/x; A′ = 2x − 128/x² = 0 → x³ = 64 → x = 4.
3. y = 32/16 = 2. Material: 16 + 32 = 48 m².

**Resposta:** base 4 m × 4 m e altura 2 m.

**Exemplo 4 (integral dupla).** Calcule ∫₀¹ ∫₀ˣ 6y dy dx.

1. Interna: ∫₀ˣ 6y dy = 3x².
2. Externa: ∫₀¹ 3x² dx = 1.

**Resposta:** 1.

**Exemplo 5 (integral de linha).** F = (2xy, x²). Calcule o trabalho de (0, 0) a (2, 3).

1. ∂P/∂y = 2x = ∂Q/∂x: conservativo, com potencial f = x²y.
2. Trabalho = f(2, 3) − f(0, 0) = 12.

**Resposta:** 12.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Derivar a outra variável na parcial | ∂(x²y)/∂x = 2xy + x² | Em x, y é constante: 2xy |
| Gradiente como número | ∇f = 8 + 3 = 11 | ∇f = (8, 3) |
| Todo crítico é extremo | (0, 0) em x² − y² é mínimo | D < 0: sela |
| Esquecer o termo cruzado | D = fₓₓ · f_yy | D = fₓₓ · f_yy − (fₓ_y)² |
| Limite com x na integral externa em x | ∫₀ˣ ∫₀¹ … dx dy | Limites externos são números |
| Esquecer r′(t) | ∫ F(r(t)) dt | ∫ F(r(t)) · r′(t) dt |
| Potencial em campo não conservativo | Usar f(fim) − f(início) sempre | Teste ∂P/∂y = ∂Q/∂x |
`,

  shortcut: `
**O atalho (campo conservativo: esqueça o caminho).** Antes de parametrizar qualquer curva, faça o teste:

$$
\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}\\ ?
$$

Se der igual, ache o potencial f e calcule só **f(fim) − f(início)**. Em caminhos fechados, a resposta é **zero**.

Ex.: F = (2x, 2y) = ∇(x² + y²). Num círculo inteiro, o trabalho é 0; de (1, 0) a (0, 3), é 9 − 1 = 8.

**Por que funciona.** Pela regra da cadeia, F(r(t)) · r′(t) = d/dt f(r(t)). Integrar uma derivada devolve a diferença dos valores (teorema fundamental do cálculo).

**Quando não usar.**

- Se as derivadas cruzadas são diferentes, o campo não é conservativo: parametrize.
- Em domínios com “buracos” (como o plano sem a origem), o teste pode enganar.
- O atalho vale para trabalho (F · dr), não para integrais de linha de funções escalares (comprimento, massa de um fio).
`,

  application: `
**Como uma rede neural aprende.** O erro de um modelo é uma função de seus parâmetros, por exemplo E(a, b) = (a − 3)² + 2(b + 1)². Para diminuir o erro, o algoritmo dá passos **contra o gradiente**:

$$
(a, b) \\leftarrow (a, b) - 0{,}1 \\cdot \\nabla E(a, b), \\qquad \\nabla E = (2(a - 3),\\ 4(b + 1))
$$

Partindo de (0, 0): ∇E = (−6, 4), e o novo ponto é (0,6; −0,4). O erro cai de E(0, 0) = 11 para E(0,6; −0,4) = 5,76 + 0,72 = 6,48. Repetindo, o ponto se aproxima do mínimo (3, −1). Isso é o **gradiente descendente**, e redes neurais com milhões de parâmetros aprendem exatamente assim.
`,

  exercises: [
    {level: 'easy', lesson: 'fun', skill: 'valor', kind: 'direct',
      q: 'Se f(x, y) = x² − 2xy, quanto vale f(3, 1)?', a: '3',
      wrong: [['15', 'O termo 2xy é subtraído.'], ['−3', '9 − 6 = 3.'], ['7', '2 · 3 · 1 = 6.']],
      steps: ['9 − 6 = 3.']},
    {level: 'easy', lesson: 'parc', skill: 'parcial-x', kind: 'direct',
      q: 'Qual é ∂f/∂x de f(x, y) = 4x³y²?', a: '12x²y²',
      wrong: [['8x³y', 'Essa é ∂f/∂y.'], ['12x²', 'O y² continua.'], ['12x²y² + 8x³y', 'Em x, y é constante.']],
      steps: ['4y² · 3x² = 12x²y².']},
    {level: 'easy', lesson: 'parc', skill: 'parcial-y', kind: 'direct',
      q: 'Qual é ∂f/∂y de f(x, y) = x² + xy + y³?', a: 'x + 3y²',
      wrong: [['2x + y', 'Essa é ∂f/∂x.'], ['x² + x + 3y²', 'x² é constante em y.'], ['3y²', 'Falta a parcial de xy, que é x.']],
      steps: ['0 + x + 3y².']},
    {level: 'easy', lesson: 'fun', skill: 'nivel', kind: 'interpretation',
      q: 'As curvas de nível de f(x, y) = x² + y² são:', a: 'circunferências centradas na origem',
      wrong: [['retas paralelas', 'Retas viriam de funções lineares.'], ['parábolas', 'x² + y² = k é uma circunferência.'], ['hipérboles', 'Hipérboles viriam de x² − y².']],
      steps: ['x² + y² = k: raio √k.']},
    {level: 'easy', lesson: 'ext', skill: 'critico', kind: 'direct',
      q: 'Qual é o ponto crítico de f(x, y) = (x + 2)² + (y − 5)²?', a: '(−2, 5)',
      wrong: [['(2, −5)', 'x + 2 = 0 → x = −2.'], ['(0, 0)', 'As parciais em (0, 0) não são zero.'], ['(2, 5)', 'x = −2.']],
      steps: ['fₓ = 2(x + 2) = 0; f_y = 2(y − 5) = 0.']},
    {level: 'easy', lesson: 'dupla', skill: 'area', kind: 'direct',
      q: 'Quanto vale ∬ 1 dA no retângulo [1, 4] × [0, 2]?', a: '6',
      wrong: [['8', 'A base é 4 − 1 = 3.'], ['5', '3 · 2 = 6.'], ['4', 'Área = 3 · 2.']],
      steps: ['Área do retângulo 3 × 2.']},
    {level: 'easy', lesson: 'linha', skill: 'campo', kind: 'direct',
      q: 'Para F(x, y) = (y, −x), quanto vale F(2, 5)?', a: '(5, −2)',
      wrong: [['(2, 5)', 'Esse é o ponto.'], ['(−5, 2)', 'P = y = 5; Q = −x = −2.'], ['(5, 2)', 'Q = −x.']],
      steps: ['(y, −x) = (5, −2).']},
    {level: 'easy', lesson: 'parc', skill: 'gradiente-significado', kind: 'concept',
      q: 'Em relação às curvas de nível, o gradiente é:', a: 'perpendicular a elas',
      wrong: [['tangente a elas', 'Ao longo da curva f não varia; o gradiente aponta para fora.'], ['paralelo ao eixo x', 'Depende da função.'], ['sempre nulo', 'Só nos pontos críticos.']],
      steps: ['Propriedade do gradiente.']},
    {level: 'medium', lesson: 'parc', skill: 'gradiente', kind: 'multi-step',
      q: 'Qual é ∇f em (2, 1) para f(x, y) = x²y − y³?', a: '(4, 1)',
      wrong: [['(4, 4)', 'f_y = x² − 3y² = 4 − 3 = 1.'], ['(2, 1)', 'Esse é o ponto.'], ['(4, 7)', '4 − 3 = 1.']],
      steps: ['fₓ = 2xy = 4.', 'f_y = x² − 3y² = 1.']},
    {level: 'medium', lesson: 'parc', skill: 'direcional', kind: 'multi-step',
      q: 'Qual é a taxa máxima de crescimento de f(x, y) = 3x + 4y em qualquer ponto?', a: '5',
      wrong: [['7', '|∇f| = √(9 + 16) = 5.'], ['3', 'Essa é a taxa na direção x.'], ['25', '25 é |∇f|².']],
      steps: ['∇f = (3, 4).', '|∇f| = 5.']},
    {level: 'medium', lesson: 'ext', skill: 'classificar', kind: 'multi-step',
      q: 'Em f(x, y) = 4 − x² − y², o ponto (0, 0) é:', a: 'um máximo',
      wrong: [['um mínimo', 'fₓₓ = −2 < 0.'], ['uma sela', 'D = 4 > 0.'], ['não crítico', 'As parciais −2x e −2y são zero ali.']],
      steps: ['D = (−2)(−2) − 0 = 4 > 0; fₓₓ < 0.', 'Máximo (valor 4).']},
    {level: 'medium', lesson: 'ext', skill: 'sela', kind: 'interpretation',
      q: 'Em f(x, y) = x² − 3y², o ponto (0, 0) é:', a: 'um ponto de sela',
      wrong: [['um mínimo', 'Na direção y, f decresce.'], ['um máximo', 'Na direção x, f cresce.'], ['não crítico', 'As parciais 2x e −6y são zero ali.']],
      steps: ['D = 2 · (−6) − 0 = −12 < 0.']},
    {level: 'medium', lesson: 'dupla', skill: 'iterada', kind: 'direct',
      q: 'Quanto vale ∫₀² ∫₀¹ (x + 2y) dy dx?', a: '4',
      wrong: [['3', 'Interna: x + 1; externa: 2 + 2.'], ['6', '∫₀² (x + 1) dx = 4.'], ['2', 'Some as duas partes.']],
      steps: ['∫₀¹ (x + 2y) dy = x + 1.', '∫₀² (x + 1) dx = 2 + 2 = 4.']},
    {level: 'medium', lesson: 'linha', skill: 'linha', kind: 'multi-step',
      q: 'Quanto vale ∫ F · dr com F = (x, y) ao longo de r(t) = (t, 2t), 0 ≤ t ≤ 1?', a: '5/2',
      wrong: [['5', '∫₀¹ 5t dt = 5/2.'], ['3/2', 'F · r′ = t · 1 + 2t · 2 = 5t.'], ['1', 'Use r′(t) = (1, 2).']],
      steps: ['F(r(t)) = (t, 2t); r′ = (1, 2).', 'F · r′ = 5t.', '∫₀¹ 5t dt = 5/2.']},
    {level: 'medium', lesson: 'linha', skill: 'conservativo', kind: 'concept',
      q: 'O campo F = (y, 2x) é conservativo?', a: 'Não, ∂P/∂y = 1 e ∂Q/∂x = 2',
      wrong: [['Sim, porque é linear', 'Ser linear não basta.'], ['Sim, ∂P/∂y = ∂Q/∂x', '1 ≠ 2.'], ['Não, porque P ≠ Q', 'O teste compara as derivadas cruzadas.']],
      steps: ['∂(y)/∂y = 1; ∂(2x)/∂x = 2.', 'Diferentes: não conservativo.']},
    {level: 'hard', lesson: 'ext', skill: 'misto', kind: 'multi-step',
      q: 'Quais são os pontos críticos de f(x, y) = x³ − 3x + y² e suas classificações?', a: 'mínimo em (1, 0) e sela em (−1, 0)',
      wrong: [['máximo em (1, 0) e mínimo em (−1, 0)', 'Em (1, 0), D = 12 e fₓₓ = 6 > 0: mínimo.'], ['mínimo em (1, 0) e máximo em (−1, 0)', 'Em (−1, 0), D = −12 < 0: sela.'], ['só (0, 0), mínimo', 'fₓ = 3x² − 3 = 0 → x = ±1.']],
      steps: ['x = ±1, y = 0.', 'D = 12x: em 1, mínimo; em −1, sela.']},
    {level: 'hard', lesson: 'ext', skill: 'caixa', kind: 'context',
      q: 'Uma caixa sem tampa de base quadrada deve ter 32 m³. Quanto material (área) ela gasta no mínimo?', a: '48 m²',
      wrong: [['32 m²', 'A = x² + 128/x; em x = 4: 16 + 32 = 48.'], ['64 m²', 'Com x = 4 e y = 2: 16 + 4 · 4 · 2 = 48.'], ['16 m²', 'Isso é só a base.']],
      steps: ['A(x) = x² + 128/x; mínimo em x = 4.', 'A = 16 + 32 = 48.']},
    {level: 'hard', lesson: 'dupla', skill: 'regiao', kind: 'multi-step',
      q: 'Qual é a área da região entre y = x² e y = x, calculada por ∫₀¹ ∫ₓ²ˣ dy dx?', a: '1/6',
      wrong: [['1/2', 'Integrando: x − x², não só x.'], ['1/3', 'Isso é a área sob y = x².'], ['5/6', 'Subtraia.']],
      steps: ['∫ₓ²ˣ dy = x − x².', '∫₀¹ (x − x²) dx = 1/6.']},
    {level: 'hard', lesson: 'linha', skill: 'potencial', kind: 'multi-step',
      q: 'F = (2x, 2y). Qual é o trabalho de F de (1, 0) até (0, 3), por qualquer caminho?', a: '8',
      wrong: [['10', 'f = x² + y²: 9 − 1 = 8.'], ['9', 'Subtraia f(1, 0) = 1.'], ['−8', 'É fim menos início.']],
      steps: ['F = ∇(x² + y²).', 'f(0, 3) − f(1, 0) = 9 − 1 = 8.']},
    {level: 'hard', lesson: 'dupla', skill: 'massa', kind: 'context',
      q: 'Uma placa ocupa [0, 1] × [0, 2] (metros) e tem densidade ρ = x + y kg/m². Qual é a massa?', a: '3 kg',
      wrong: [['2 kg', 'Essa é a área.'], ['4 kg', '∫₀² (x + y) dy = 2x + 2; ∫₀¹ = 3.'], ['1,5 kg', 'Não se divide pela área.']],
      steps: ['∫₀² (x + y) dy = 2x + 2.', '∫₀¹ (2x + 2) dx = 3.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'fun', skill: 'mapa', kind: 'interpretation',
      q: 'Num mapa topográfico, um trilheiro quer subir uma montanha pelo caminho menos íngreme. Ele deve escolher o lado em que as curvas de nível estão:', a: 'mais afastadas umas das outras',
      wrong: [['mais próximas umas das outras', 'Curvas próximas = subida íngreme.'], ['mais numerosas', 'Mais curvas próximas indicam mais inclinação.'], ['em forma de círculo', 'O formato não indica a inclinação.'], ['mais escuras', 'A cor não mede a inclinação.']],
      steps: ['Curvas afastadas: a altura muda pouco por metro.']},
    {style: 'vestibular', lesson: 'parc', skill: 'parciais', kind: 'direct',
      q: 'Se f(x, y) = x·e^(xy), então ∂f/∂y em (1, 0) vale:', a: '1',
      wrong: [['0', '∂f/∂y = x²·e^(xy) = 1 em (1, 0).'], ['e', 'e⁰ = 1.'], ['2', 'x² = 1.'], ['−1', 'Todos os fatores são positivos.']],
      steps: ['∂f/∂y = x · x · e^(xy) = x²e^(xy).', 'Em (1, 0): 1.']},
    {style: 'vestibular', lesson: 'ext', skill: 'restricao', kind: 'multi-step',
      q: 'Entre todos os retângulos de perímetro 24 cm, qual tem a maior área?', a: 'O quadrado de lado 6 cm, com 36 cm²',
      wrong: [['O retângulo 8 × 4, com 32 cm²', '32 < 36.'], ['O quadrado de lado 12, com 144 cm²', 'Perímetro seria 48.'], ['O retângulo 10 × 2, com 20 cm²', '20 < 36.'], ['Todos têm a mesma área', 'A área varia com os lados.']],
      steps: ['A = x(12 − x).', 'A′ = 12 − 2x = 0 → x = 6.']},
    {style: 'concurso', lesson: 'dupla', skill: 'iterada', kind: 'direct',
      q: 'O valor de ∫₀¹ ∫₀¹ (x² + y²) dx dy é:', a: '2/3',
      wrong: [['1/3', 'Some as duas partes: 1/3 + 1/3.'], ['1', '∫∫ x² = 1/3 e ∫∫ y² = 1/3.'], ['2', 'Cada parte vale 1/3.'], ['4/3', '1/3 + 1/3 = 2/3.']],
      steps: ['∫₀¹ (x² + y²) dx = 1/3 + y².', '∫₀¹ (1/3 + y²) dy = 2/3.']},
    {style: 'faculdade', lesson: 'linha', skill: 'fechado', kind: 'interpretation',
      q: 'F = ∇f é conservativo. Qual é o trabalho de F ao longo de qualquer caminho fechado?', a: 'Zero',
      wrong: [['O comprimento do caminho', 'Trabalho não é comprimento.'], ['f no ponto de partida', 'É f(fim) − f(início) = 0.'], ['Depende do caminho', 'Em campo conservativo, não depende.'], ['A área cercada', 'Isso apareceria no teorema de Green para outros campos.']],
      steps: ['Início = fim.', 'f(fim) − f(início) = 0.']},
  ],

  summary: `
- **f(x, y):** superfície; curvas de nível f = k.
- **Parciais:** derive numa variável e fixe as outras. **Gradiente** ∇f = (fₓ, f_y): direção de maior subida, ⟂ às curvas de nível.
- **Críticos:** fₓ = f_y = 0. D = fₓₓf_yy − fₓ_y². D > 0: extremo; D < 0: sela.
- **Restrição:** substitua ou use ∇f = λ∇g.
- **Integral dupla:** iterada, uma variável por vez; área, volume, massa.
- **Integral de linha:** ∫ F(r(t)) · r′(t) dt = trabalho. Conservativo: f(fim) − f(início).
`,

  cards: [
    ['Curva de nível', 'Pontos onde f(x, y) = k.'],
    ['∂f/∂x', 'Derivada em x com y constante.'],
    ['Gradiente', '(fₓ, f_y): direção de maior crescimento.'],
    ['Gradiente e curvas de nível', 'São perpendiculares.'],
    ['Teste D', 'D = fₓₓf_yy − (fₓ_y)².'],
    ['D < 0', 'Ponto de sela.'],
    ['∬ 1 dA', 'Área da região.'],
    ['Integral de linha de F', '∫ F(r(t)) · r′(t) dt (trabalho).'],
    ['Campo conservativo', 'F = ∇f; trabalho = f(fim) − f(início).'],
    ['Teste de conservativo no plano', '∂P/∂y = ∂Q/∂x.'],
  ],

  minitest: [
    {lesson: 'fun', skill: 'valor', kind: 'direct', q: 'Se f(x, y) = 2x + y², quanto vale f(1, −3)?', a: '11',
      wrong: [['−7', '(−3)² = 9.'], ['8', '2 + 9 = 11.'], ['5', 'y² = 9.'], ['−4', '2 + 9.']],
      steps: ['2 + 9 = 11.']},
    {lesson: 'parc', skill: 'parcial', kind: 'direct', q: 'Qual é ∂f/∂x de f(x, y) = 5xy + y²?', a: '5y',
      wrong: [['5x + 2y', 'Essa é ∂f/∂y.'], ['5y + 2y', 'y² é constante em x.'], ['5', 'O y continua.'], ['5xy', 'Derive em x.']],
      steps: ['5y + 0.']},
    {lesson: 'ext', skill: 'classificar', kind: 'interpretation', q: 'Num ponto crítico, D = −4. O ponto é:', a: 'uma sela',
      wrong: [['um mínimo', 'D < 0 indica sela.'], ['um máximo', 'D < 0 indica sela.'], ['inconclusivo', 'Inconclusivo é D = 0.'], ['não crítico', 'Foi dito que é crítico.']],
      steps: ['D < 0 → sela.']},
    {lesson: 'dupla', skill: 'iterada', kind: 'direct', q: 'Quanto vale ∫₀² ∫₀³ 1 dy dx?', a: '6',
      wrong: [['5', '2 · 3 = 6.'], ['1', 'É a área do retângulo.'], ['9', 'A base é 2.'], ['3', 'Falta multiplicar por 2.']],
      steps: ['Área 2 × 3 = 6.']},
    {lesson: 'linha', skill: 'potencial', kind: 'direct', q: 'F = ∇(xy). Qual é o trabalho de (0, 0) a (3, 4)?', a: '12',
      wrong: [['7', 'f = xy, não x + y.'], ['0', 'Não é um caminho fechado.'], ['25', 'f = xy = 12.'], ['5', 'Não é distância.']],
      steps: ['f(3, 4) − f(0, 0) = 12.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
