// Pack de Matemática · Módulo 18 · Sequências, PA e PG
export default {
  number: 18, id: 'math.m12', title: 'Sequências, PA e PG', level: 'Nível 3 · Médio',
  lessons: {seq: 'math.m12.t01', pa: 'math.m12.t02', spa: 'math.m12.t03', pg: 'math.m12.t04', spg: 'math.m12.t05', geo: 'math.m12.t06', rec: 'math.m12.t07'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- descobrir padrões e escrever o termo geral ou a lei de recorrência de uma sequência;
- usar o termo geral e a soma dos termos de uma progressão aritmética (PA);
- usar o termo geral e a soma dos termos de uma progressão geométrica (PG), inclusive infinita;
- relacionar PA com função afim e PG com função exponencial.

**Pré-requisitos.** Módulo 9 (equações), módulo 15 (função afim) e módulo 16 (exponencial).

**Por que importa.**

- **Escola:** sequências organizam padrões em matemática, física e biologia.
- **ENEM:** padrões de figuras, economias mensais crescentes, poltronas de teatro e crescimento de bactérias aparecem com frequência.
- **Vestibular:** termo geral, soma de PA e PG e PG infinita são clássicos.
- **Concurso:** sequências lógicas e progressões estão em quase todo edital de raciocínio lógico.
- **Faculdade:** séries, juros, algoritmos recursivos e análise de complexidade partem daqui.
`,

  theory: `
## 2.1 Sequências e padrões

Uma **sequência** é uma lista ordenada de números: (a₁, a₂, a₃, …). Ela pode ser dada por:

- **termo geral** (fórmula em função da posição n): aₙ = n² + 1 → 2, 5, 10, 17, …;
- **recorrência** (cada termo a partir dos anteriores): a₁ = 1, aₙ = 2aₙ₋₁ + 1 → 1, 3, 7, 15, …

A **sequência de Fibonacci** é recorrente: cada termo é a soma dos dois anteriores (1, 1, 2, 3, 5, 8, 13, …).

## 2.2 Progressão aritmética (PA)

Numa **PA**, cada termo é o anterior **mais** uma constante r, a **razão**: 3, 7, 11, 15 (r = 4).

$$
a_n = a_1 + (n - 1) \\cdot r
$$

**Por que (n − 1).** Do 1º ao n-ésimo termo há n − 1 "saltos" de tamanho r.

Propriedade: cada termo é a **média** do anterior e do seguinte. Três termos em PA: x − r, x, x + r.

**Soma dos n primeiros termos:**

$$
S_n = \\frac{(a_1 + a_n) \\cdot n}{2}
$$

**Por que funciona (o truque de Gauss).** Escreva a soma de frente para trás e de trás para frente, uma embaixo da outra. Cada coluna soma a₁ + aₙ. São n colunas, que dão a soma **duas vezes**: 2S = n(a₁ + aₙ). Para 1 + 2 + … + 100: (1 + 100) · 100/2 = 5 050.

**Ligação com funções:** aₙ = r·n + (a₁ − r) é uma função afim de n; os pontos ficam alinhados.

## 2.3 Progressão geométrica (PG)

Numa **PG**, cada termo é o anterior **vezes** uma constante q, a **razão**: 3, 6, 12, 24 (q = 2).

$$
a_n = a_1 \\cdot q^{n - 1}
$$

Três termos em PG: x/q, x, x·q; o termo do meio ao quadrado é o produto dos vizinhos (6² = 3 · 12).

**Soma dos n primeiros termos (q ≠ 1):**

$$
S_n = \\frac{a_1 (q^n - 1)}{q - 1}
$$

**Por que funciona.** S = a₁ + a₁q + … + a₁qⁿ⁻¹. Multiplique por q: qS = a₁q + … + a₁qⁿ. Subtraindo, quase tudo se cancela: qS − S = a₁qⁿ − a₁.

**PG infinita com |q| < 1:** os termos ficam cada vez menores e a soma se aproxima de um valor finito:

$$
S_\\infty = \\frac{a_1}{1 - q}
$$

Ex.: 1 + 1/2 + 1/4 + … = 1/(1 − 1/2) = 2.

**Ligação com funções:** aₙ = (a₁/q) · qⁿ é uma exponencial em n. Crescimento de 10% ao período é uma PG de razão 1,1.

## 2.4 PA × PG

| | PA | PG |
| --- | --- | --- |
| Passo | soma r | multiplica por q |
| Termo geral | a₁ + (n − 1)r | a₁ · qⁿ⁻¹ |
| Crescimento | linear | exponencial |
| Exemplo | economizar R$ 10 a mais por mês | dobrar a cada dia |
`,

  examples: `
**Exemplo 1 (termo geral da PA).** Qual é o 50º termo da PA (3, 7, 11, …)?

1. a₁ = 3, r = 4.
2. a₅₀ = 3 + 49 · 4 = 3 + 196.
3. = 199.

**Resposta:** 199.

**Exemplo 2 (soma da PA).** Um teatro tem 20 fileiras. A primeira tem 15 poltronas e cada fileira tem 2 a mais que a anterior. Quantas poltronas há?

1. a₂₀ = 15 + 19 · 2 = 53.
2. S₂₀ = (15 + 53) · 20/2 = 68 · 10.
3. = 680.

**Resposta:** 680 poltronas.

**Exemplo 3 (termo geral da PG).** Uma cultura tem 500 bactérias e dobra a cada hora. Quantas haverá depois de 6 horas?

1. a₁ = 500 (hora 0), q = 2. Depois de 6 horas, é o 7º termo.
2. a₇ = 500 · 2⁶ = 500 · 64.
3. = 32 000.

**Resposta:** 32 000 bactérias.

**Exemplo 4 (soma da PG).** Uma pessoa economiza R$ 1 no 1º dia, R$ 2 no 2º, R$ 4 no 3º, e assim por diante. Quanto terá juntado em 10 dias?

1. a₁ = 1, q = 2, n = 10.
2. S₁₀ = 1 · (2¹⁰ − 1)/(2 − 1) = 1 024 − 1.
3. = 1 023.

**Resposta:** R$ 1 023.

**Exemplo 5 (PG infinita).** Escreva 0,777… como fração.

1. 0,777… = 0,7 + 0,07 + 0,007 + …: PG com a₁ = 0,7 e q = 0,1.
2. S = 0,7/(1 − 0,1) = 0,7/0,9.
3. = 7/9.

**Resposta:** 7/9.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Usar n em vez de n − 1 | a₅₀ = 3 + 50 · 4 = 203 | a₅₀ = 3 + 49 · 4 = 199 |
| Confundir PA e PG | 2, 6, 18 é PA de razão 4 | É PG de razão 3 |
| Esquecer de dividir por 2 na soma da PA | S = (15 + 53) · 20 | S = (15 + 53) · 20/2 |
| Contar errado o número do termo no tempo | Após 6 h → a₆ | Começando em t = 0, após 6 h → a₇ |
| Usar a soma infinita com q ≥ 1 ou q ≤ −1 | 1 + 2 + 4 + … = 1/(1 − 2) = −1 | Só converge se −1 < q < 1 |
| Razão da PA decrescente positiva | 20, 17, 14: r = 3 | r = −3 |
| Achar o número de termos errado | De 5 a 50 de 5 em 5: 9 termos | (50 − 5)/5 + 1 = 10 termos |
`,

  shortcut: `
**O atalho (soma de PA pela média).** A soma de uma PA é **número de termos × média do primeiro com o último**. Como a PA é simétrica, essa média também é a média de todos os termos.

- Soma dos números de 1 a 100: 100 × 50,5 = 5 050.
- Soma dos ímpares de 1 a 99 (50 termos): 50 × 50 = 2 500.
- 7 termos em PA com termo do meio 12: soma = 7 × 12 = 84.

**Por que funciona.** Em uma PA, termos equidistantes dos extremos têm a mesma soma (a₁ + aₙ = a₂ + aₙ₋₁ = …), então a média de todos é (a₁ + aₙ)/2.

**Quando não usar.**

- Em PG, a média dos extremos não dá a média dos termos: os termos não são simétricos.
- Quando não se conhece o último termo, calcule-o antes pelo termo geral.
- Em sequências que não são PA (como 1, 4, 9, 16), o atalho não vale.
`,

  application: `
**O desafio de economizar.** Um "desafio das 52 semanas" propõe guardar R$ 5 na 1ª semana, R$ 10 na 2ª, R$ 15 na 3ª, e assim por diante, sempre R$ 5 a mais. Quanto se junta no ano?

$$
a_{52} = 5 + 51 \\cdot 5 = 260 \\qquad S_{52} = \\frac{(5 + 260) \\cdot 52}{2} = 6\\,890
$$

São R$ 6 890 no ano, com uma última parcela de R$ 260. É uma PA: o valor guardado cresce linearmente. Compare com uma PG que dobrasse a cada semana a partir de R$ 1: na 20ª semana seria preciso guardar 2¹⁹ = R$ 524 288. Por isso "dobrar a cada passo" é impossível de sustentar por muito tempo, enquanto aumentar sempre o mesmo valor é viável.
`,

  exercises: [
    {level: 'easy', lesson: 'seq', skill: 'padrao', kind: 'direct',
      q: 'Qual é o próximo termo da sequência 2, 5, 10, 17, 26, …?', a: '37',
      wrong: [['35', 'As diferenças são 3, 5, 7, 9: a próxima é 11.'], ['36', 'Os termos são n² + 1: 6² + 1 = 37.'], ['33', '26 + 7 repete a diferença anterior; ela cresce.']],
      steps: ['Diferenças: 3, 5, 7, 9, 11.', '26 + 11 = 37 (ou 6² + 1).']},
    {level: 'easy', lesson: 'pa', skill: 'razao-pa', kind: 'direct',
      q: 'Qual é a razão da PA (20, 17, 14, 11, …)?', a: '−3',
      wrong: [['3', 'A sequência diminui: a razão é negativa.'], ['17/20', 'Razão de PA é diferença, não quociente.'], ['−17', 'r = 17 − 20 = −3.']],
      steps: ['r = a₂ − a₁ = 17 − 20 = −3.']},
    {level: 'easy', lesson: 'pa', skill: 'termo-geral-pa', kind: 'direct',
      q: 'Qual é o 50º termo da PA (3, 7, 11, …)?', a: '199',
      wrong: [['203', 'São 49 saltos do 1º ao 50º termo, não 50.'], ['200', '3 + 49 · 4 = 199.'], ['150', 'A razão é 4, não 3.']],
      steps: ['a₅₀ = 3 + 49 · 4.', '= 199.']},
    {level: 'easy', lesson: 'pg', skill: 'razao-pg', kind: 'direct',
      q: 'Qual é a razão da PG (2, 6, 18, 54, …)?', a: '3',
      wrong: [['4', '4 é a primeira diferença; numa PG se divide.'], ['1/3', 'q = 6/2 = 3, não 2/6.'], ['2', '2 é o primeiro termo.']],
      steps: ['q = 6/2 = 3.']},
    {level: 'easy', lesson: 'pg', skill: 'termo-geral-pg', kind: 'direct',
      q: 'Qual é o 6º termo da PG (3, 6, 12, …)?', a: '96',
      wrong: [['192', '192 = 3 · 2⁶ é o 7º termo.'], ['48', '48 = 3 · 2⁴ é o 5º termo.'], ['36', 'Numa PG multiplica-se: 3 · 2⁵.']],
      steps: ['a₆ = 3 · 2⁵ = 3 · 32 = 96.']},
    {level: 'easy', lesson: 'spa', skill: 'soma-gauss', kind: 'direct',
      q: 'Quanto vale 1 + 2 + 3 + … + 100?', a: '5 050',
      wrong: [['5 000', '(1 + 100) · 100/2 = 5 050.'], ['10 100', 'Faltou dividir por 2.'], ['10 000', '100 · 100 não é a soma.']],
      steps: ['S = (1 + 100) · 100/2 = 5 050.']},
    {level: 'easy', lesson: 'seq', skill: 'recorrencia', kind: 'direct',
      q: 'Uma sequência tem a₁ = 1 e aₙ = 2aₙ₋₁ + 1. Qual é a₄?', a: '15',
      wrong: [['7', '7 é a₃.'], ['8', 'a₄ = 2 · 7 + 1 = 15.'], ['31', '31 é a₅.']],
      steps: ['a₂ = 3, a₃ = 7, a₄ = 15.']},
    {level: 'easy', lesson: 'pa', skill: 'tres-termos-pa', kind: 'direct',
      q: 'Os números x − 1, 8 e 2x + 2 estão em PA, nessa ordem. Qual é x?', a: '5',
      wrong: [['4', 'O termo do meio é a média dos vizinhos: (3x + 1)/2 = 8.'], ['8', '8 é o termo do meio.'], ['15', '3x + 1 = 16 → x = 5.']],
      steps: ['2 · 8 = (x − 1) + (2x + 2).', '16 = 3x + 1 → x = 5.']},
    {level: 'medium', lesson: 'spa', skill: 'soma-pa', kind: 'context',
      q: 'Um teatro tem 20 fileiras. A 1ª tem 15 poltronas e cada fileira tem 2 a mais que a anterior. Quantas poltronas há?', a: '680',
      wrong: [['1 360', 'Faltou dividir por 2.'], ['340', 'O último termo é 53, não 19.'], ['720', 'a₂₀ = 15 + 19 · 2 = 53, não 57.']],
      steps: ['a₂₀ = 53.', 'S = (15 + 53) · 20/2 = 680.']},
    {level: 'medium', lesson: 'geo', skill: 'pg-crescimento', kind: 'context',
      q: 'Uma cultura tem 500 bactérias e dobra a cada hora. Quantas haverá depois de 6 horas?', a: '32 000',
      wrong: [['16 000', 'Depois de 6 horas houve 6 duplicações: 2⁶ = 64.'], ['3 000', 'Isso multiplica 500 por 6 horas; dobrar 6 vezes é multiplicar por 2⁶.'], ['3 500', 'Isso soma 500 por hora (PA).']],
      steps: ['500 · 2⁶ = 500 · 64 = 32 000.']},
    {level: 'medium', lesson: 'spg', skill: 'soma-pg', kind: 'context',
      q: 'Uma pessoa guarda R$ 1 no 1º dia, R$ 2 no 2º, R$ 4 no 3º, e assim por diante. Quanto terá juntado ao fim de 10 dias?', a: 'R$ 1 023',
      wrong: [['R$ 1 024', '2¹⁰ = 1 024, mas a soma é 2¹⁰ − 1.'], ['R$ 512', '512 é só o que se guarda no 10º dia.'], ['R$ 2 047', '2 047 é a soma de 11 dias.']],
      steps: ['S₁₀ = (2¹⁰ − 1)/(2 − 1) = 1 023.']},
    {level: 'medium', lesson: 'spg', skill: 'pg-infinita', kind: 'direct',
      q: 'Quanto vale a soma 1 + 1/2 + 1/4 + 1/8 + … (infinitos termos)?', a: '2',
      wrong: [['infinito', 'Como |q| = 1/2 < 1, a soma converge.'], ['1', 'Só o primeiro termo já é 1.'], ['1,875', '1,875 é a soma dos 4 primeiros termos.']],
      steps: ['S = 1/(1 − 1/2) = 2.']},
    {level: 'medium', lesson: 'pa', skill: 'numero-termos', kind: 'direct',
      q: 'Quantos múltiplos de 7 há entre 10 e 100?', a: '13',
      wrong: [['12', 'De 14 a 98: (98 − 14)/7 + 1 = 13.'], ['14', '7 e 105 estão fora do intervalo.'], ['90', '90 é a quantidade de números de 10 a 99, aproximadamente.']],
      steps: ['Primeiro: 14; último: 98.', '(98 − 14)/7 + 1 = 12 + 1 = 13.']},
    {level: 'medium', lesson: 'pg', skill: 'tres-termos-pg', kind: 'direct',
      q: 'Os números 4, x e 25 estão em PG, nessa ordem, com x positivo. Qual é x?', a: '10',
      wrong: [['14,5', '14,5 seria o termo do meio numa PA.'], ['100', '100 é x², não x.'], ['21', '25 − 4 é a diferença dos extremos.']],
      steps: ['x² = 4 · 25 = 100.', 'x = 10.']},
    {level: 'medium', lesson: 'rec', skill: 'fibonacci', kind: 'direct',
      q: 'Na sequência de Fibonacci 1, 1, 2, 3, 5, 8, …, qual é o 10º termo?', a: '55',
      wrong: [['34', '34 é o 9º termo.'], ['89', '89 é o 11º termo.'], ['21', '21 é o 8º termo.']],
      steps: ['1, 1, 2, 3, 5, 8, 13, 21, 34, 55.']},
    {level: 'hard', lesson: 'spg', skill: 'dizima-pg', kind: 'multi-step',
      q: 'Usando a soma da PG infinita, escreva 0,777… como fração.', a: '7/9',
      wrong: [['7/10', '7/10 = 0,7, só o primeiro termo.'], ['77/100', '77/100 = 0,77, só dois termos.'], ['7/99', '7/99 = 0,0707…']],
      steps: ['a₁ = 0,7, q = 0,1.', 'S = 0,7/0,9 = 7/9.']},
    {level: 'hard', lesson: 'spa', skill: 'desafio-52', kind: 'context',
      q: 'No "desafio das 52 semanas", guarda-se R$ 5 na 1ª semana, R$ 10 na 2ª, R$ 15 na 3ª, e assim por diante. Quanto se junta em 52 semanas?', a: 'R$ 6 890',
      wrong: [['R$ 13 780', 'Faltou dividir por 2.'], ['R$ 260', '260 é o valor da última semana.'], ['R$ 6 760', 'a₅₂ = 5 + 51 · 5 = 260, não 255.']],
      steps: ['a₅₂ = 260.', 'S = (5 + 260) · 52/2 = 6 890.']},
    {level: 'hard', lesson: 'pa', skill: 'pa-sistema', kind: 'multi-step',
      q: 'Numa PA, a₃ = 11 e a₈ = 31. Qual é a₂₀?', a: '79',
      wrong: [['80', 'a₁ = 3 e r = 4: a₂₀ = 3 + 19 · 4 = 79.'], ['83', '83 = a₂₁.'], ['76', 'Faltou o primeiro termo: 3 + 19 · 4 = 79.']],
      steps: ['5r = 31 − 11 = 20 → r = 4.', 'a₁ = 11 − 8 = 3.', 'a₂₀ = 3 + 76 = 79.']},
    {level: 'hard', lesson: 'geo', skill: 'pg-decrescente', kind: 'context',
      q: 'Uma bola é solta de 10 m e, a cada quique, sobe 60% da altura anterior. Qual é a distância total percorrida até parar (subidas e descidas)?', a: '40 m',
      wrong: [['25 m', '25 = 10/(1 − 0,6) conta só as descidas.'], ['50 m', 'A primeira descida (10 m) não tem subida correspondente.'], ['16 m', '16 = 10 + 6 conta só o primeiro quique.']],
      steps: ['Descidas: 10/(1 − 0,6) = 25 m.', 'Subidas: 6/(1 − 0,6) = 15 m.', 'Total: 40 m.']},
    {level: 'hard', lesson: 'rec', skill: 'recorrencia-modelo', kind: 'context',
      q: 'Um lago tem 1 000 peixes. Por ano, a população cresce 20% e depois 100 peixes são pescados. Quantos peixes haverá ao fim do 2º ano?', a: '1 220',
      wrong: [['1 240', 'A pesca acontece todo ano, depois do crescimento: 1 000 · 1,44 − 200 ignora isso.'], ['1 100', '1 100 é a população após o 1º ano.'], ['1 320', 'Faltou descontar a pesca do 2º ano: 1 320 − 100.']],
      steps: ['Ano 1: 1 000 · 1,2 − 100 = 1 100.', 'Ano 2: 1 100 · 1,2 − 100 = 1 220.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'seq', skill: 'padrao-figuras', kind: 'interpretation',
      q: 'Com palitos, forma-se uma sequência de triângulos lado a lado: 1 triângulo usa 3 palitos, 2 usam 5, 3 usam 7. Quantos palitos são necessários para 30 triângulos?', a: '61',
      wrong: [['90', '90 = 30 · 3 conta duas vezes os palitos compartilhados.'], ['60', 'aₙ = 2n + 1: para n = 30, 61.'], ['63', '63 seria para 31 triângulos.'], ['59', 'a₃₀ = 3 + 29 · 2 = 61.']],
      steps: ['PA com a₁ = 3 e r = 2.', 'a₃₀ = 3 + 29 · 2 = 61.']},
    {style: 'vestibular', lesson: 'spa', skill: 'soma-pa', kind: 'multi-step',
      q: 'A soma dos 10 primeiros termos de uma PA é 155 e o primeiro termo é 2. Qual é a razão?', a: '3',
      wrong: [['15,5', '15,5 é a média dos termos (155/10).'], ['29', '29 é o 10º termo.'], ['2,7', 'a₁₀ = 29 → 2 + 9r = 29 → r = 3.'], ['5', 'Com r = 5, a soma seria 245.']],
      steps: ['155 = (2 + a₁₀) · 10/2 → a₁₀ = 29.', '2 + 9r = 29 → r = 3.']},
    {style: 'concurso', lesson: 'seq', skill: 'sequencia-logica', kind: 'direct',
      q: 'Qual número completa a sequência 3, 6, 11, 18, 27, __?', a: '38',
      wrong: [['36', 'Diferenças 3, 5, 7, 9: a próxima é 11.'], ['39', '27 + 11 = 38.'], ['54', 'Não é uma PG de razão 2.'], ['35', 'As diferenças crescem de 2 em 2.']],
      steps: ['Diferenças: 3, 5, 7, 9, 11.', '27 + 11 = 38 (ou n² + 2).']},
    {style: 'concurso', lesson: 'spg', skill: 'soma-pg', kind: 'direct',
      q: 'A soma dos 5 primeiros termos da PG (2, 6, 18, …) é:', a: '242',
      wrong: [['162', '162 é o 5º termo.'], ['486', '486 é o 6º termo.'], ['80', 'Isso seria uma PA de razão 4.'], ['728', '728 é a soma de 6 termos.']],
      steps: ['S₅ = 2 · (3⁵ − 1)/(3 − 1) = 2 · 242/2 = 242.']},
    {style: 'faculdade', lesson: 'geo', skill: 'pa-vs-pg', kind: 'interpretation',
      q: 'Um algoritmo A leva 100n passos e um algoritmo B leva 2ⁿ passos para uma entrada de tamanho n. Qual afirmação é correta?', a: 'Para n pequeno B pode ser mais rápido, mas para n grande A é muito melhor',
      wrong: [['A é sempre mais lento, porque 100 é um número grande', 'Para n = 20, A leva 2 000 passos e B leva 1 048 576.'], ['B é sempre mais rápido, porque 2 é menor que 100', 'O crescimento exponencial ultrapassa qualquer linear.'], ['Os dois crescem igual, porque ambos aumentam com n', 'Um é linear (PA); o outro, exponencial (PG).'], ['A e B empatam para todo n maior que 10', 'Em n = 10: A = 1 000 e B = 1 024; depois B dispara.']],
      steps: ['n = 5: A = 500, B = 32 (B melhor).', 'n = 20: A = 2 000, B ≈ 10⁶ (A muito melhor).']},
  ],

  summary: `
- **Sequência:** por termo geral (aₙ em função de n) ou por recorrência.
- **PA:** soma r a cada passo. aₙ = a₁ + (n − 1)r. Termo do meio = média dos vizinhos.
- **Soma da PA:** Sₙ = (a₁ + aₙ)·n/2.
- **PG:** multiplica por q. aₙ = a₁·qⁿ⁻¹. Termo do meio² = produto dos vizinhos.
- **Soma da PG:** Sₙ = a₁(qⁿ − 1)/(q − 1).
- **PG infinita (|q| < 1):** S = a₁/(1 − q).
- **Número de termos:** (último − primeiro)/r + 1.
- **PA ↔ função afim (linear); PG ↔ exponencial.**
`,

  cards: [
    ['Termo geral da PA', 'aₙ = a₁ + (n − 1)·r.'],
    ['Soma dos n termos da PA', 'Sₙ = (a₁ + aₙ)·n/2.'],
    ['Termo geral da PG', 'aₙ = a₁·qⁿ⁻¹.'],
    ['Soma dos n termos da PG', 'Sₙ = a₁(qⁿ − 1)/(q − 1).'],
    ['Soma da PG infinita', 'a₁/(1 − q), se |q| < 1.'],
    ['1 + 2 + … + 100', '5 050.'],
    ['Três termos em PA', 'x − r, x, x + r.'],
    ['Três termos em PG (meio)', 'O do meio ao quadrado é o produto dos vizinhos.'],
    ['Quantos termos de 5 a 50 de 5 em 5?', '(50 − 5)/5 + 1 = 10.'],
    ['0,777… em fração', '7/9.'],
  ],

  minitest: [
    {lesson: 'pa', skill: 'termo-geral-pa', kind: 'direct', q: 'Qual é o 20º termo da PA (5, 8, 11, …)?', a: '62',
      wrong: [['65', 'São 19 saltos: 5 + 19 · 3.'], ['60', '5 + 57 = 62.'], ['100', 'A razão é 3, não 5.'], ['59', '59 é o 19º termo.']],
      steps: ['a₂₀ = 5 + 19 · 3 = 62.']},
    {lesson: 'spa', skill: 'soma-pa', kind: 'direct', q: 'Qual é a soma dos 10 primeiros termos da PA (2, 4, 6, …)?', a: '110',
      wrong: [['220', 'Faltou dividir por 2.'], ['20', '20 é o 10º termo.'], ['100', '(2 + 20) · 10/2 = 110.'], ['55', '55 = 1 + … + 10.']],
      steps: ['a₁₀ = 20.', 'S = 22 · 10/2 = 110.']},
    {lesson: 'pg', skill: 'termo-geral-pg', kind: 'direct', q: 'Qual é o 5º termo da PG (1, 3, 9, …)?', a: '81',
      wrong: [['243', '243 é o 6º termo.'], ['27', '27 é o 4º termo.'], ['15', 'Numa PG multiplica-se: 3⁴.'], ['13', 'Isso seria uma PA.']],
      steps: ['a₅ = 1 · 3⁴ = 81.']},
    {lesson: 'spg', skill: 'pg-infinita', kind: 'direct', q: 'Qual é a soma infinita 6 + 2 + 2/3 + …?', a: '9',
      wrong: [['8', '8 é a soma dos dois primeiros termos.'], ['18', 'S = 6/(1 − 1/3) = 6 · 3/2.'], ['infinito', 'q = 1/3 < 1: converge.'], ['4,5', 'S = 6/(2/3) = 9.']],
      steps: ['q = 1/3.', 'S = 6/(1 − 1/3) = 9.']},
    {lesson: 'pg', skill: 'tres-termos-pg', kind: 'direct', q: 'Os números 2, x, 18 estão em PG, com x > 0. Qual é x?', a: '6',
      wrong: [['10', '10 seria o termo do meio numa PA.'], ['36', '36 = x².'], ['9', '9 = 18/2 não é o termo do meio.'], ['16', '18 − 2 = 16 não tem relação.']],
      steps: ['x² = 2 · 18 = 36 → x = 6.']},
  ],
  review: 'questão 1 → seção 2.2; questão 2 → seção 2.2 (soma); questões 3 e 5 → seção 2.3; questão 4 → seção 2.3 (PG infinita).',
};
