// Pack de Matemática · Módulo 35 · Introdução à análise real e à álgebra abstrata
export default {
  number: 35, id: 'math.m43', title: 'Introdução à análise real e à álgebra abstrata', level: 'Nível 4 · Avançado',
  lessons: {sup: 'math.m43.t01', seq: 'math.m43.t02', con: 'math.m43.t03', gru: 'math.m43.t04', ane: 'math.m43.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- identificar cotas, supremo, ínfimo e máximo, e entender a completude dos reais;
- usar a definição de limite de sequência com ε e N;
- usar a definição de continuidade com ε e δ e os teoremas do valor intermediário e de Weierstrass;
- reconhecer grupos e trabalhar com ℤₙ, simetrias e o teorema de Lagrange;
- reconhecer anéis e corpos e decidir quando ℤₙ é corpo.

**Pré-requisitos.** Módulo 34 (demonstrações, Euclides e congruências), módulo 26 (limites) e módulo 29 (sequências e séries).

**Por que importa.**

- **Escola:** mostra por que as regras de Cálculo e de Álgebra funcionam, e não só como usá-las.
- **ENEM:** não é cobrado diretamente, mas treina leitura cuidadosa de definições.
- **Vestibular:** ajuda em questões de lógica, conjuntos e aritmética modular.
- **Concurso:** cobrado em provas para professor de Matemática e em pós-graduação.
- **Faculdade:** são as primeiras disciplinas “de verdade” de Matemática, Física teórica e Computação teórica.
`,

  theory: `
## 2.1 Os números reais e o supremo

- **Cota superior** de A: M tal que a ≤ M para todo a em A.
- **Supremo** (sup A): a **menor** cota superior. Pode não pertencer a A.
- **Máximo:** o supremo, quando ele pertence ao conjunto.

| Conjunto | Supremo | Máximo |
| --- | --- | --- |
| [0, 1] | 1 | 1 |
| (0, 1) | 1 | não tem |
| {1 − 1/n} | 1 | não tem |
| ℕ | não tem | não tem |

**Completude:** todo conjunto de reais não vazio e limitado superiormente tem supremo real. Nos racionais isso falha (sup de x² < 2 é √2).

## 2.2 Limite de sequências com rigor

$$
a_n \\to L \\iff \\forall \\varepsilon > 0\\ \\exists N:\\ n > N \\Rightarrow |a_n - L| < \\varepsilon
$$

N depende de ε. O limite, se existe, é único. **Teorema:** toda sequência monótona e limitada converge.

## 2.3 Continuidade com rigor

$$
f \\text{ contínua em } a \\iff \\forall \\varepsilon > 0\\ \\exists \\delta > 0:\\ |x - a| < \\delta \\Rightarrow |f(x) - f(a)| < \\varepsilon
$$

- Para f(x) = mx + b com m ≠ 0, serve δ = ε dividido pelo módulo de m.
- **Valor intermediário:** f contínua em [a, b] com f(a) e f(b) de sinais opostos tem raiz em (a, b).
- **Weierstrass:** f contínua num intervalo fechado e limitado atinge máximo e mínimo.

## 2.4 Grupos

Um **grupo** (G, ∗) é fechado, associativo, tem neutro e inverso de cada elemento.

- (ℤ, +), (ℤₙ, + mod n), as rotações de um polígono, os racionais não nulos com multiplicação.
- **Abeliano:** a ∗ b = b ∗ a. As simetrias do triângulo (rotações e reflexões) **não** comutam.
- **Lagrange:** num grupo finito, a ordem de um subgrupo divide a ordem do grupo.

## 2.5 Anéis e corpos

- **Anel:** soma (grupo abeliano) e multiplicação associativa, com distributiva. Ex.: ℤ, polinômios, matrizes.
- **Corpo:** anel comutativo com 1 em que todo elemento não nulo tem inverso. Ex.: ℚ, ℝ, ℂ.
- **ℤₙ é corpo se e somente se n é primo.** Se n não é primo, há **divisores de zero** (em ℤ₆, 2·3 ≡ 0).
`,

  examples: `
**Exemplo 1 (supremo).** Ache sup e máximo de A = {n/(n + 1) : n ≥ 1}.

1. Elementos: 1/2, 2/3, 3/4, … sempre menores que 1.
2. 1 − n/(n + 1) = 1/(n + 1), que fica tão pequeno quanto se queira.

**Resposta:** sup A = 1; A não tem máximo.

**Exemplo 2 (ε e N).** Prove que (n + 3)/n → 1 e ache N para ε = 0,01.

1. Distância: (n + 3)/n − 1 = 3/n.
2. 3/n < 0,01 ↔ n > 300.

**Resposta:** N = 300 (em geral, N = 3/ε).

**Exemplo 3 (valor intermediário).** Mostre que cos x = x tem solução em [0, 1].

1. g(x) = cos x − x é contínua.
2. g(0) = 1 > 0; g(1) = cos 1 − 1 ≈ −0,46 < 0.

**Resposta:** há solução entre 0 e 1.

**Exemplo 4 (grupo).** Em ℤ₁₀ com soma, quantas vezes é preciso somar 4 consigo mesmo até voltar a 0?

1. 4, 8, 12 ≡ 2, 6, 10 ≡ 0.
2. São 5 somas.

**Resposta:** 5 (a ordem de 4 é 5, que divide 10, como diz Lagrange).

**Exemplo 5 (corpo).** Resolva 5x = 3 em ℤ₁₁.

1. Inverso de 5: 5·9 = 45 ≡ 1, então 5⁻¹ = 9.
2. x = 9·3 = 27 ≡ 5. Conferência: 5·5 = 25 ≡ 3.

**Resposta:** x = 5.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Supremo sempre no conjunto | sup (0, 1) pertence a (0, 1) | 1 não pertence |
| Escolher N antes de ε | “N = 10 serve para tudo” | N depende de ε |
| Limitada implica convergente | (−1)ⁿ converge | Precisa também ser monótona |
| Weierstrass em intervalo aberto | 1/x em (0, 1] tem máximo | Exige intervalo fechado e limitado |
| Grupo sem inverso | (ℕ, +) é grupo | 3 não tem oposto em ℕ |
| Todo grupo é comutativo | simetrias do triângulo comutam | Não comutam |
| ℤₙ corpo para n ímpar | ℤ₉ é corpo | Só para n primo: em ℤ₉, 3·3 ≡ 0 |
`,

  shortcut: `
**O atalho (ε → N por inversão).** Nas sequências do tipo aₙ = L + c/n, a distância ao limite é c/n. Então:

$$
\\frac{c}{n} < \\varepsilon \\iff n > \\frac{c}{\\varepsilon}
$$

- (2n + 5)/n → 2: distância 5/n → N = 5/ε.
- Para f(x) = mx + b, a mesma ideia dá δ = ε dividido pelo módulo de m.
- Em ℤₚ (p primo), o inverso de a pode ser achado por aᵖ⁻² (Fermat): em ℤ₇, 3⁻¹ = 3⁵ = 243 ≡ 5.

**Por que funciona.** Em cada caso, a distância é uma constante vezes algo simples, e basta “inverter” a desigualdade.

**Quando não usar.**

- Quando a distância não é da forma c/n (ex.: 1/√n dá N = 1/ε²).
- Para funções não lineares (como x²), δ depende também do ponto a.
- O atalho de Fermat só vale com módulo primo.
`,

  application: `
**Códigos de correção de erros (QR codes, CDs, transmissão de satélites).** Um QR code continua legível mesmo com uma parte rasgada. Isso acontece porque os dados são guardados como coeficientes de polinômios sobre um **corpo finito**.

Num corpo, todo elemento não nulo pode ser dividido, então dá para resolver sistemas lineares e “interpolar” polinômios, exatamente como nos reais. Com alguns valores extras do polinômio guardados no código, é possível reconstruir os dados perdidos.

Os QR codes usam um corpo com 256 elementos (não é ℤ₂₅₆, que tem divisores de zero, mas uma construção especial com polinômios). É a álgebra abstrata deste módulo funcionando no seu celular sempre que você paga com Pix.
`,

  exercises: [
    {level: 'easy', lesson: 'sup', skill: 'supremo', kind: 'direct',
      q: 'Qual é o supremo de (2, 9]?', a: '9',
      wrong: [['2', '2 é o ínfimo.'], ['8,99', 'Há elementos maiores, como o próprio 9.'], ['Não existe', 'O conjunto é limitado.']],
      steps: ['A menor cota superior é 9 (e é máximo).']},
    {level: 'easy', lesson: 'sup', skill: 'maximo', kind: 'concept',
      q: 'Qual conjunto NÃO tem máximo?', a: '{1 − 1/n : n ≥ 1}',
      wrong: [['[0, 5]', 'O máximo é 5.'], ['{1, 2, 3}', 'O máximo é 3.'], ['{x : x ≤ 0}', 'O máximo é 0.']],
      steps: ['sup = 1, que não é atingido.']},
    {level: 'easy', lesson: 'seq', skill: 'limite', kind: 'direct',
      q: 'Qual é o limite de aₙ = (4n − 1)/n?', a: '4',
      wrong: [['−1', 'Divida: 4 − 1/n.'], ['3', '1/n → 0.'], ['Não existe', 'Converge a 4.']],
      steps: ['4 − 1/n → 4.']},
    {level: 'easy', lesson: 'seq', skill: 'divergente', kind: 'concept',
      q: 'Qual sequência é limitada, mas não converge?', a: 'aₙ = (−1)ⁿ',
      wrong: [['aₙ = n', 'Não é limitada.'], ['aₙ = 1/n', 'Converge a 0.'], ['aₙ = 2', 'Converge a 2.']],
      steps: ['Alterna entre −1 e 1.']},
    {level: 'easy', lesson: 'con', skill: 'delta-reta', kind: 'direct',
      q: 'Para f(x) = 5x − 2, que δ serve para ε = 0,5?', a: '0,1',
      wrong: [['2,5', 'Divida ε por 5.'], ['0,5', 'A distância em f é 5 vezes maior.'], ['0,4', 'O −2 não influencia.']],
      steps: ['5δ = 0,5 → δ = 0,1.']},
    {level: 'easy', lesson: 'gru', skill: 'inverso', kind: 'direct',
      q: 'Em (ℤ₁₀, + mod 10), qual é o inverso de 7?', a: '3',
      wrong: [['7', '7 + 7 = 14 ≡ 4.'], ['−7', 'Os elementos vão de 0 a 9: −7 ≡ 3.'], ['1/7', 'A operação é soma.']],
      steps: ['7 + 3 = 10 ≡ 0.']},
    {level: 'easy', lesson: 'ane', skill: 'corpo', kind: 'concept',
      q: 'Qual destes é corpo?', a: 'ℤ₇',
      wrong: [['ℤ₈', '2·4 ≡ 0.'], ['ℤ', '2 não tem inverso.'], ['ℤ₁₅', '3·5 ≡ 0.']],
      steps: ['7 é primo.']},
    {level: 'easy', lesson: 'ane', skill: 'inverso-mult', kind: 'direct',
      q: 'Qual é o inverso de 4 em ℤ₇?', a: '2',
      wrong: [['3', '4·3 = 12 ≡ 5.'], ['4', '4·4 = 16 ≡ 2.'], ['1/4', 'O inverso precisa estar em ℤ₇.']],
      steps: ['4·2 = 8 ≡ 1.']},
    {level: 'medium', lesson: 'sup', skill: 'infimo', kind: 'direct',
      q: 'Qual é o ínfimo de {1 + 1/n : n ≥ 1}?', a: '1',
      wrong: [['2', '2 é o máximo.'], ['0', '1 é cota inferior maior que 0.'], ['1,5', 'Os termos ficam menores que 1,5.']],
      steps: ['1 + 1/n > 1 e se aproxima de 1.']},
    {level: 'medium', lesson: 'seq', skill: 'n-epsilon', kind: 'multi-step',
      q: 'Para (n + 3)/n → 1 e ε = 0,01, a partir de qual N todos os termos servem?', a: 'N = 300',
      wrong: [['N = 100', '3/n < 0,01 exige n > 300.'], ['N = 3', '3/4 > 0,01.'], ['N = 0,03', 'N é um índice.']],
      steps: ['Distância 3/n.', '3/n < 0,01 ↔ n > 300.']},
    {level: 'medium', lesson: 'con', skill: 'tvi', kind: 'context',
      q: 'Em qual intervalo o valor intermediário garante raiz de f(x) = x³ − 3x + 1?', a: '[0, 1]',
      wrong: [['[−1, 0]', 'f(−1) = 3 e f(0) = 1: mesmo sinal.'], ['[2, 3]', 'f(2) = 3 e f(3) = 19.'], ['[3, 4]', 'Ambos positivos.']],
      steps: ['f(0) = 1 > 0; f(1) = −1 < 0.']},
    {level: 'medium', lesson: 'con', skill: 'weierstrass', kind: 'concept',
      q: 'Em qual caso Weierstrass NÃO se aplica?', a: 'f(x) = x em (0, 1)',
      wrong: [['f(x) = x² em [0, 3]', 'Contínua em intervalo fechado e limitado.'], ['f(x) = sen x em [0, π]', 'Contínua em intervalo fechado.'], ['f(x) = eˣ em [−1, 1]', 'Contínua em intervalo fechado.']],
      steps: ['(0, 1) é aberto.']},
    {level: 'medium', lesson: 'gru', skill: 'ordem-elemento', kind: 'multi-step',
      q: 'Em (ℤ₁₂, + mod 12), qual é a ordem do elemento 8 (quantas somas até 0)?', a: '3',
      wrong: [['12', '8 + 8 + 8 = 24 ≡ 0.'], ['8', 'A ordem é o número de somas.'], ['4', '8·4 = 32 ≡ 8.']],
      steps: ['8, 16 ≡ 4, 24 ≡ 0.']},
    {level: 'medium', lesson: 'gru', skill: 'nao-grupo', kind: 'concept',
      q: 'Por que ℚ com a multiplicação (incluindo o 0) não é grupo?', a: '0 não tem inverso multiplicativo',
      wrong: [['Não tem neutro', 'O neutro é 1.'], ['Não é fechado', 'Produto de racionais é racional.'], ['Não é associativo', 'A multiplicação é associativa.']],
      steps: ['0·x = 0 ≠ 1 para todo x.']},
    {level: 'medium', lesson: 'ane', skill: 'divisor-zero', kind: 'direct',
      q: 'Em ℤ₁₂, qual par é de divisores de zero?', a: '3 e 4',
      wrong: [['5 e 5', '25 ≡ 1.'], ['7 e 11', '77 ≡ 5.'], ['1 e 12', '12 ≡ 0 já é o zero.']],
      steps: ['3·4 = 12 ≡ 0.']},
    {level: 'hard', lesson: 'sup', skill: 'completude', kind: 'interpretation',
      q: 'Por que a completude dos reais é essencial para o teorema do valor intermediário?', a: 'Sem ela, a raiz poderia ser um “buraco”, como √2 em x² − 2 nos racionais',
      wrong: [['Porque garante que toda função é contínua', 'Não garante.'], ['Porque todo conjunto tem máximo', 'Isso é falso.'], ['Não é essencial', 'Em ℚ, x² − 2 muda de sinal em [1, 2] sem raiz racional.']],
      steps: ['Em ℚ, f(1) < 0 e f(2) > 0, mas √2 ∉ ℚ.']},
    {level: 'hard', lesson: 'seq', skill: 'monotona', kind: 'interpretation',
      q: 'aₙ é crescente e todos os termos são menores que 10. O que se pode afirmar?', a: 'aₙ converge, e o limite é no máximo 10',
      wrong: [['aₙ converge para 10', 'O limite pode ser menor.'], ['aₙ diverge', 'Monótona e limitada converge.'], ['Nada se pode afirmar', 'O teorema garante convergência.']],
      steps: ['Converge para o supremo dos termos, que é ≤ 10.']},
    {level: 'hard', lesson: 'gru', skill: 'lagrange', kind: 'multi-step',
      q: 'Um grupo tem 15 elementos. Quais são as ordens possíveis de seus subgrupos?', a: '1, 3, 5 e 15',
      wrong: [['1, 3, 5, 7 e 15', '7 não divide 15.'], ['qualquer número até 15', 'Só divisores de 15.'], ['3 e 5', '1 e 15 também (subgrupo trivial e o grupo).']],
      steps: ['Lagrange: divisores de 15.']},
    {level: 'hard', lesson: 'ane', skill: 'equacao', kind: 'multi-step',
      q: 'Resolva 5x = 3 em ℤ₁₁.', a: 'x = 5',
      wrong: [['x = 3/5', 'Use o inverso de 5 em ℤ₁₁.'], ['x = 9', '9 é o inverso de 5; multiplique por 3.'], ['x = 4', '5·4 = 20 ≡ 9.']],
      steps: ['5⁻¹ = 9.', 'x = 27 ≡ 5.', 'Conferência: 25 ≡ 3.']},
    {level: 'hard', lesson: 'ane', skill: 'z9', kind: 'interpretation',
      q: 'Por que não dá para resolver 3x = 1 em ℤ₉?', a: '3x só assume os valores 0, 3 e 6',
      wrong: [['Porque 9 é ímpar', 'Em ℤ₇ (ímpar) daria.'], ['Porque 3 não está em ℤ₉', '3 está em ℤ₉.'], ['Dá: x = 3', '3·3 = 9 ≡ 0.']],
      steps: ['MDC(3, 9) = 3 ≠ 1: 3 não tem inverso.']},
  ],

  exam: [
    {style: 'faculdade', lesson: 'sup', skill: 'supremo', kind: 'direct',
      q: 'Seja A = {(−1)ⁿ/n : n ≥ 1}. Quais são o supremo e o ínfimo de A?', a: 'sup A = 1/2 e inf A = −1',
      wrong: [['sup A = 1 e inf A = −1', 'Os termos positivos são 1/2, 1/4, …'], ['sup A = 0 e inf A = 0', '0 é só o limite.'], ['sup A = 1/2 e inf A = 0', 'Há termo −1.'], ['Não existem', 'A é limitado.']],
      steps: ['Termos: −1, 1/2, −1/3, 1/4, …', 'Maior: 1/2; menor: −1.']},
    {style: 'faculdade', lesson: 'seq', skill: 'n-geral', kind: 'multi-step',
      q: 'Para provar que (2n + 5)/n → 2, dado ε > 0, qual escolha de N funciona?', a: 'N = 5/ε',
      wrong: [['N = ε/5', 'Inverta: 5/n < ε ↔ n > 5/ε.'], ['N = 2/ε', 'A distância é 5/n.'], ['N = 5', 'N deve depender de ε.'], ['N = 7/ε', '(2n + 5)/n − 2 = 5/n.']],
      steps: ['Distância 5/n.', 'n > 5/ε.']},
    {style: 'concurso', lesson: 'con', skill: 'tvi', kind: 'context',
      q: 'Sobre f(x) = x⁵ − x − 1, pode-se afirmar que:', a: 'tem raiz entre 1 e 2',
      wrong: [['tem raiz entre 0 e 1', 'f(0) = −1 e f(1) = −1.'], ['não tem raiz real', 'Muda de sinal entre 1 e 2.'], ['tem raiz entre 2 e 3', 'f(2) = 29 e f(3) > 0.'], ['tem raiz em x = 1', 'f(1) = −1.']],
      steps: ['f(1) = −1 < 0; f(2) = 32 − 2 − 1 = 29 > 0.']},
    {style: 'concurso', lesson: 'gru', skill: 'grupo', kind: 'concept',
      q: 'Qual das estruturas a seguir é um grupo?', a: '{1, 2, 3, 4} com multiplicação módulo 5',
      wrong: [['ℕ com adição', '3 não tem oposto.'], ['ℤ com multiplicação', '2 não tem inverso.'], ['{0, 1, 2, 3} com multiplicação módulo 4', '0 e 2 não têm inverso.'], ['ℚ com multiplicação, incluindo 0', '0 não tem inverso.']],
      steps: ['Inversos: 1↔1, 2↔3, 4↔4 (mod 5).']},
    {style: 'faculdade', lesson: 'ane', skill: 'zn-corpo', kind: 'interpretation',
      q: 'Para quais n o anel ℤₙ é um corpo?', a: 'exatamente quando n é primo',
      wrong: [['quando n é ímpar', 'ℤ₉ não é corpo.'], ['para todo n ≥ 2', 'ℤ₆ tem divisores de zero.'], ['quando n é par', 'ℤ₄ não é corpo.'], ['nunca', 'ℤ₅ é corpo.']],
      steps: ['Se n = ab com 1 < a, b < n, então a·b ≡ 0.', 'Se n é primo, Bézout dá inverso.']},
  ],

  summary: `
- **Supremo:** menor cota superior; completude garante que existe em ℝ.
- **Sequência:** aₙ → L se para todo ε existe N; monótona e limitada converge.
- **Continuidade:** para todo ε existe δ; valor intermediário e Weierstrass exigem continuidade e intervalo fechado.
- **Grupo:** fechado, associativo, neutro e inversos; Lagrange: ordem do subgrupo divide a do grupo.
- **Corpo:** todo não nulo tem inverso; ℤₙ é corpo se e só se n é primo.
`,

  cards: [
    ['Supremo', 'Menor cota superior.'],
    ['Completude de ℝ', 'Limitado e não vazio → tem supremo.'],
    ['Definição de aₙ → L', 'Para todo ε, existe N: se n > N, a distância de aₙ a L é menor que ε.'],
    ['Sequência monótona e limitada', 'Converge.'],
    ['δ para f(x) = mx + b', 'ε dividido pelo módulo de m.'],
    ['Valor intermediário', 'Contínua e sinais opostos → raiz.'],
    ['Weierstrass', 'Contínua em [a, b] → máximo e mínimo.'],
    ['Axiomas de grupo', 'Fechado, associativo, neutro, inversos.'],
    ['Teorema de Lagrange', 'Ordem do subgrupo divide a ordem do grupo.'],
    ['ℤₙ é corpo quando', 'n é primo.'],
  ],

  minitest: [
    {lesson: 'sup', skill: 'supremo', kind: 'direct', q: 'Qual é o supremo de (−1, 4)?', a: '4',
      wrong: [['−1', 'Ínfimo.'], ['3,99', 'Há elementos maiores.'], ['Não existe', 'É limitado.'], ['5', '5 é cota, mas não a menor.']],
      steps: ['Menor cota superior: 4.']},
    {lesson: 'seq', skill: 'n-epsilon', kind: 'direct', q: 'Para 1/n → 0 com ε = 0,02, qual N serve?', a: '50',
      wrong: [['20', '1/21 ≈ 0,048 > 0,02.'], ['2', '1/3 > 0,02.'], ['0,02', 'N é um índice.'], ['5', '1/6 > 0,02.']],
      steps: ['1/n < 0,02 ↔ n > 50.']},
    {lesson: 'con', skill: 'tvi', kind: 'concept', q: 'f contínua com f(0) = 3 e f(2) = −1. O que se garante?', a: 'Uma raiz entre 0 e 2',
      wrong: [['f(1) = 1', 'Não se sabe.'], ['f é decrescente', 'Não se sabe.'], ['Nenhuma raiz', 'Sinais opostos garantem raiz.'], ['Raiz em x = 1,5', 'Só se garante existência.']],
      steps: ['Valor intermediário.']},
    {lesson: 'gru', skill: 'inverso', kind: 'direct', q: 'Em (ℤ₉, + mod 9), qual é o inverso de 4?', a: '5',
      wrong: [['4', '4 + 4 = 8.'], ['−4', 'Os elementos vão de 0 a 8.'], ['9', '9 ≡ 0 não está entre os representantes.'], ['1/4', 'A operação é soma.']],
      steps: ['4 + 5 = 9 ≡ 0.']},
    {lesson: 'ane', skill: 'corpo', kind: 'concept', q: 'Qual de ℤ₄, ℤ₅, ℤ₆, ℤ₈ e ℤ₉ é corpo?', a: 'ℤ₅',
      wrong: [['ℤ₄', '2·2 ≡ 0.'], ['ℤ₆', '2·3 ≡ 0.'], ['ℤ₈', '2·4 ≡ 0.'], ['ℤ₉', '3·3 ≡ 0.']],
      steps: ['5 é primo.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
