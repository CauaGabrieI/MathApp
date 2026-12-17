// Pack de Matemática · Módulo 29 · Sequências e séries infinitas
export default {
  number: 29, id: 'math.m37', title: 'Sequências e séries infinitas', level: 'Nível 4 · Avançado',
  lessons: {seq: 'math.m37.t01', geo: 'math.m37.t02', testes: 'math.m37.t03', pot: 'math.m37.t04', taylor: 'math.m37.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- decidir se uma sequência converge e calcular seu limite;
- somar séries geométricas e telescópicas e escrever dízimas como frações;
- usar a série p, a comparação, o teste da razão e o teste das alternadas;
- achar o raio e o intervalo de convergência de uma série de potências;
- aproximar funções por polinômios de Taylor.

**Pré-requisitos.** Módulo 18 (PA e PG), módulo 26 (limites), módulos 27 e 28 (derivadas e integrais).

**Por que importa.**

- **Escola:** explica por que 0,999… = 1 e de onde vem a soma da PG infinita.
- **ENEM:** PG infinita aparece em problemas de quiques, áreas que se repetem e diluições.
- **Vestibular:** soma da PG infinita e dízimas são clássicos; IME e ITA cobram convergência.
- **Concurso:** séries aparecem em Cálculo e em matemática financeira (perpetuidades).
- **Faculdade:** calculadoras, física (aproximações), engenharia de sinais (Fourier) e computação numérica usam séries.
`,

  theory: `
## 2.1 Sequências

Uma **sequência** (aₙ) **converge** para L se os termos se aproximam de L:

$$
\\lim_{n \\to \\infty} a_n = L
$$

Calcula-se como um limite no infinito. Sequências notáveis: 1/n → 0; rⁿ → 0 se −1 < r < 1; (1 + 1/n)ⁿ → e.

**Teorema da sequência monótona.** Toda sequência crescente e limitada superiormente converge.

## 2.2 Séries e série geométrica

Uma **série** Σ aₙ é o limite das **somas parciais** Sₙ = a₁ + … + aₙ. A mais importante é a geométrica:

$$
\\sum_{n=0}^{\\infty} a\\,r^n = \\frac{a}{1 - r} \\qquad (-1 < r < 1)
$$

**Por que.** Sₙ = a(1 − rⁿ)/(1 − r) (soma da PG finita). Se −1 < r < 1, rⁿ → 0.

**Teste do termo geral.** Se aₙ não tende a 0, a série diverge. A recíproca é falsa: a série harmônica Σ 1/n diverge, embora 1/n → 0.

## 2.3 Testes de convergência

- **Série p:** Σ 1/nᵖ converge se p > 1 e diverge se p ≤ 1.
- **Comparação:** termos positivos menores que os de uma série convergente → converge.
- **Razão:** com L = lim |aₙ₊₁/aₙ|, converge se L < 1, diverge se L > 1, nada se conclui se L = 1.
- **Alternadas (Leibniz):** Σ (−1)ⁿbₙ converge se bₙ decresce e tende a 0.

## 2.4 Séries de potências

Uma série Σ cₙ(x − a)ⁿ converge num intervalo centrado em a, de **raio R**: converge para |x − a| < R e diverge para |x − a| > R. Nos extremos, testa-se cada caso.

$$
\\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \\dots \\qquad (-1 < x < 1)
$$

Dentro do raio, pode-se derivar e integrar termo a termo.

## 2.5 Taylor

O **polinômio de Taylor** de f em torno de a imita f perto de a:

$$
P_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k
$$

Séries de Maclaurin (a = 0) notáveis, válidas para todo x real:

$$
e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} \\qquad \\operatorname{sen} x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots \\qquad \\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots
$$

O grau 1 é a reta tangente. Daí vem sen x ≈ x para ângulos pequenos (em radianos).
`,

  examples: `
**Exemplo 1 (sequência).** Calcule o limite de aₙ = (3n + 1)/(n + 2).

1. Graus iguais no numerador e no denominador.
2. Razão dos coeficientes líderes: 3/1.

**Resposta:** 3.

**Exemplo 2 (dízima).** Escreva 0,777… como fração.

1. 0,7 + 0,07 + 0,007 + …: a = 7/10, r = 1/10.
2. S = (7/10)/(9/10) = 7/9.
3. Conferência: 7 ÷ 9 = 0,777… ✓

**Resposta:** 7/9.

**Exemplo 3 (teste da razão).** Σ 2ⁿ/n! converge?

1. aₙ₊₁/aₙ = [2ⁿ⁺¹/(n + 1)!] · [n!/2ⁿ] = 2/(n + 1).
2. Limite 0 < 1.

**Resposta:** converge (a soma é e² − 1 se n começa em 1).

**Exemplo 4 (raio).** Ache o intervalo de convergência de Σ xⁿ/n (n ≥ 1).

1. Razão: |x| · n/(n + 1) → |x|. Converge se |x| < 1.
2. x = 1: harmônica, diverge. x = −1: alternada, converge.

**Resposta:** −1 ≤ x < 1.

**Exemplo 5 (Taylor).** Aproxime e^0,1 com 3 termos da série.

1. 1 + 0,1 + 0,1²/2 = 1 + 0,1 + 0,005.
2. = 1,105. Valor real: 1,10517…

**Resposta:** 1,105 (erro menor que 0,0002).
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Somar PG com razão fora de (−1, 1) | 1 + 2 + 4 + … = 1/(1 − 2) = −1 | Diverge |
| Termos indo a 0 garantem convergência | Σ 1/n converge | A harmônica diverge |
| Concluir algo com L = 1 na razão | Σ 1/n² diverge (L = 1) | L = 1 não decide; p = 2 converge |
| Esquecer os extremos do intervalo | Σ xⁿ/n converge em −1 < x < 1 | Em x = −1 também converge |
| Esquecer o fatorial no Taylor | eˣ ≈ 1 + x + x² | 1 + x + x²/2 |
| Seno em graus | sen 10 ≈ 10 | Só vale em radianos e perto de 0 |
| Confundir limitada com convergente | (−1)ⁿ é limitada, logo converge | Oscila: diverge |
`,

  shortcut: `
**O atalho (dízimas na hora).** Uma dízima periódica simples vira fração com o período sobre tantos **9** quantos forem os algarismos do período:

- 0,777… = 7/9;
- 0,454545… = 45/99 = 5/11;
- 0,123123… = 123/999 = 41/333.

E a famosa: 0,999… = 9/9 = **1**.

**Por que funciona.** 0,4545… = 45/100 + 45/100² + … é uma geométrica com a = 45/100 e r = 1/100: S = (45/100)/(99/100) = 45/99.

**Quando não usar.**

- Em dízimas compostas (como 0,1666…), há uma parte que não se repete: use (16 − 1)/90 = 15/90 = 1/6.
- Se a parte inteira não é zero, some-a depois: 2,333… = 2 + 3/9 = 7/3.
- Simplifique a fração no fim.
`,

  application: `
**Quanto remédio fica no corpo?** Um paciente toma 100 mg de um remédio por dia, e o corpo elimina metade a cada 24 h. Logo após a n-ésima dose, a quantidade é

$$
100 + 50 + 25 + \\dots + \\frac{100}{2^{n-1}} = 100 \\cdot \\frac{1 - (1/2)^n}{1 - 1/2}
$$

Com muitas doses, ela se aproxima de

$$
\\sum_{n=0}^{\\infty} 100 \\left(\\frac{1}{2}\\right)^n = \\frac{100}{1 - 1/2} = 200 \\text{ mg}
$$

Esse é o **nível de equilíbrio**: o corpo nunca acumula mais que 200 mg. Médicos usam essa conta para escolher dose e intervalo, de modo que o equilíbrio fique dentro da faixa segura e eficaz.
`,

  exercises: [
    {level: 'easy', lesson: 'seq', skill: 'limite', kind: 'direct',
      q: 'Qual é o limite de aₙ = (2n − 1)/n?', a: '2',
      wrong: [['1', '(2n − 1)/n = 2 − 1/n → 2.'], ['−1', '−1/n → 0.'], ['∞', 'Graus iguais: limite finito.']],
      steps: ['2 − 1/n → 2.']},
    {level: 'easy', lesson: 'geo', skill: 'geometrica', kind: 'direct',
      q: 'Quanto vale 1/2 + 1/4 + 1/8 + …?', a: '1',
      wrong: [['1/2', 'S = (1/2)/(1 − 1/2) = 1.'], ['2', 'O primeiro termo é 1/2, não 1.'], ['∞', 'r = 1/2: converge.']],
      steps: ['a = 1/2, r = 1/2.', 'S = 1.']},
    {level: 'easy', lesson: 'geo', skill: 'dizima', kind: 'direct',
      q: 'Qual fração representa 0,555…?', a: '5/9',
      wrong: [['5/10', 'Isso é 0,5.'], ['5/99', 'Isso é 0,0505…'], ['55/100', 'Isso é 0,55.']],
      steps: ['Período 5, um algarismo: 5/9.']},
    {level: 'easy', lesson: 'testes', skill: 'serie-p', kind: 'concept',
      q: 'Qual destas séries converge?', a: 'Σ 1/n³',
      wrong: [['Σ 1/n', 'Harmônica: diverge.'], ['Σ 1/√n', 'p = 1/2 ≤ 1: diverge.'], ['Σ 1', 'Os termos não vão a 0.']],
      steps: ['Série p com p = 3 > 1.']},
    {level: 'easy', lesson: 'seq', skill: 'potencia', kind: 'concept',
      q: 'O que acontece com 0,8ⁿ quando n → ∞?', a: 'tende a 0',
      wrong: [['tende a 0,8', 'As potências vão diminuindo.'], ['tende a 1', 'Base menor que 1: as potências encolhem.'], ['cresce sem limite', 'Isso ocorre com base maior que 1.']],
      steps: ['−1 < 0,8 < 1 → 0,8ⁿ → 0.']},
    {level: 'easy', lesson: 'taylor', skill: 'serie-exp', kind: 'direct',
      q: 'Qual é o coeficiente de x³ na série de eˣ?', a: '1/6',
      wrong: [['1/3', 'O denominador é 3! = 6.'], ['1', 'Divida por 3!.'], ['3', 'O coeficiente é 1/3!.']],
      steps: ['xⁿ/n!: x³/3! = x³/6.']},
    {level: 'easy', lesson: 'pot', skill: 'raio', kind: 'direct',
      q: 'Qual é o raio de convergência de Σ xⁿ/2ⁿ?', a: '2',
      wrong: [['1/2', 'A razão é |x|/2 < 1.'], ['1', 'O 2ⁿ muda o raio.'], ['∞', 'Para |x| > 2 diverge.']],
      steps: ['|x|/2 < 1 → |x| < 2.']},
    {level: 'easy', lesson: 'testes', skill: 'termo-geral', kind: 'concept',
      q: 'A série Σ n/(n + 1) converge?', a: 'Não, porque os termos tendem a 1, não a 0',
      wrong: [['Sim, porque os termos são menores que 1', 'Somar infinitos números perto de 1 dá infinito.'], ['Sim, pela série p', 'Não é da forma 1/nᵖ.'], ['Não dá para saber', 'O teste do termo geral decide.']],
      steps: ['n/(n + 1) → 1 ≠ 0.', 'Diverge.']},
    {level: 'medium', lesson: 'geo', skill: 'alternada', kind: 'direct',
      q: 'Quanto vale 9 − 3 + 1 − 1/3 + …?', a: '27/4',
      wrong: [['27/2', 'r = −1/3: S = 9/(4/3).'], ['9/2', 'Divida 9 por 4/3, não por 2.'], ['6', '9 − 3 só soma dois termos.']],
      steps: ['a = 9, r = −1/3.', 'S = 9/(1 + 1/3) = 27/4.']},
    {level: 'medium', lesson: 'geo', skill: 'dizima-dupla', kind: 'multi-step',
      q: 'Qual fração representa 0,363636…?', a: '4/11',
      wrong: [['36/100', 'Isso é 0,36.'], ['3/11', '3/11 = 0,2727…'], ['36/90', 'O período tem 2 algarismos: 99.']],
      steps: ['36/99.', 'Simplificando por 9: 4/11.']},
    {level: 'medium', lesson: 'testes', skill: 'razao', kind: 'direct',
      q: 'Pelo teste da razão, Σ 3ⁿ/n! converge?', a: 'Sim, a razão tende a 0',
      wrong: [['Não, a razão tende a 3', 'aₙ₊₁/aₙ = 3/(n + 1) → 0.'], ['O teste não decide', 'L = 0 < 1 decide.'], ['Não, porque 3ⁿ cresce', 'n! cresce mais rápido.']],
      steps: ['3/(n + 1) → 0 < 1.']},
    {level: 'medium', lesson: 'testes', skill: 'alternadas', kind: 'interpretation',
      q: 'A série Σ (−1)ⁿ/√n converge?', a: 'Sim, pelo teste das alternadas',
      wrong: [['Não, porque Σ 1/√n diverge', 'Com sinais alternados, basta bₙ decrescer e ir a 0.'], ['Não, porque alterna sinais', 'Alternar não impede.'], ['Sim, pela série p', 'A série p trata de termos positivos.']],
      steps: ['bₙ = 1/√n decresce e tende a 0.', 'Leibniz: converge.']},
    {level: 'medium', lesson: 'pot', skill: 'serie-funcao', kind: 'direct',
      q: 'Qual série representa 1/(1 − 3x), e para quais x?', a: '1 + 3x + 9x² + …, para |x| < 1/3',
      wrong: [['1 + 3x + 9x² + …, para |x| < 1', 'A condição é |3x| < 1.'], ['1 − 3x + 9x² − …, para |x| < 1/3', 'Essa é 1/(1 + 3x).'], ['1 + x + x² + …, para |x| < 1/3', 'A razão é 3x.']],
      steps: ['Geométrica com r = 3x.', 'Converge se |3x| < 1.']},
    {level: 'medium', lesson: 'taylor', skill: 'aproximar', kind: 'direct',
      q: 'Usando cos x ≈ 1 − x²/2, qual é a aproximação de cos 0,2?', a: '0,98',
      wrong: [['0,8', '0,2²/2 = 0,02.'], ['0,96', '0,04/2 = 0,02.'], ['1,02', 'O termo é subtraído.']],
      steps: ['1 − 0,04/2 = 0,98.']},
    {level: 'medium', lesson: 'seq', skill: 'recorrencia', kind: 'context',
      q: 'A cada dia o corpo elimina metade de um remédio e a pessoa toma 100 mg. Logo após cada dose, aₙ₊₁ = aₙ/2 + 100. Para que valor aₙ tende?', a: '200 mg',
      wrong: [['100 mg', 'No equilíbrio, L = L/2 + 100.'], ['150 mg', 'L/2 = 100 → L = 200.'], ['cresce sem limite', 'A eliminação equilibra a dose.']],
      steps: ['L = L/2 + 100 → L = 200.']},
    {level: 'hard', lesson: 'geo', skill: 'telescopica', kind: 'multi-step',
      q: 'Quanto vale Σ (n ≥ 1) 1/(n(n + 1))?', a: '1',
      wrong: [['1/2', 'É só o primeiro termo.'], ['2', 'Sₙ = 1 − 1/(n + 1) → 1.'], ['∞', 'É telescópica e converge.']],
      steps: ['1/(n(n + 1)) = 1/n − 1/(n + 1).', 'Sₙ = 1 − 1/(n + 1) → 1.']},
    {level: 'hard', lesson: 'pot', skill: 'intervalo', kind: 'multi-step',
      q: 'Qual é o intervalo de convergência de Σ xⁿ/n² (n ≥ 1)?', a: '−1 ≤ x ≤ 1',
      wrong: [['−1 < x < 1', 'Nos extremos, Σ 1/n² e Σ (−1)ⁿ/n² convergem.'], ['−1 ≤ x < 1', 'Em x = 1 é Σ 1/n², que converge.'], ['todo x real', 'Para |x| > 1 diverge.']],
      steps: ['Razão: |x| < 1.', 'x = ±1: termos de módulo 1/n², convergem.']},
    {level: 'hard', lesson: 'taylor', skill: 'taylor-ln', kind: 'multi-step',
      q: 'Qual é o polinômio de Taylor de grau 2 de f(x) = √x em torno de a = 4?', a: '2 + (x − 4)/4 − (x − 4)²/64',
      wrong: [['2 + (x − 4)/4 + (x − 4)²/64', 'f″(4) é negativa.'], ['2 + (x − 4)/2 − (x − 4)²/32', 'f′(4) = 1/(2 · 2) = 1/4.'], ['2 + (x − 4)/4 − (x − 4)²/32', 'f″(4)/2! = (−1/32)/2 = −1/64.']],
      steps: ['f(4) = 2; f′ = 1/(2√x) → 1/4.', 'f″ = −1/(4x^(3/2)) → −1/32.', 'Termo de grau 2: −(1/32)/2 = −1/64.']},
    {level: 'hard', lesson: 'geo', skill: 'bola', kind: 'context',
      q: 'Uma bola cai de 12 m e cada quique sobe 2/3 da altura anterior. Qual a distância vertical total percorrida?', a: '60 m',
      wrong: [['36 m', 'Isso conta só as descidas.'], ['24 m', 'Faltam as descidas depois de cada subida.'], ['48 m', 'Descidas 36 + subidas 24 = 60.']],
      steps: ['Descidas: 12/(1 − 2/3) = 36.', 'Subidas: 8/(1 − 2/3) = 24.', 'Total 60 m.']},
    {level: 'hard', lesson: 'testes', skill: 'fatorial', kind: 'multi-step',
      q: 'A série Σ n!/5ⁿ converge?', a: 'Não; a razão (n + 1)/5 tende a infinito',
      wrong: [['Sim; a razão tende a 1/5', 'aₙ₊₁/aₙ = (n + 1)/5.'], ['Sim, porque 5ⁿ cresce', 'n! cresce mais rápido que 5ⁿ.'], ['Só para n até 5', 'Convergência olha a cauda infinita.']],
      steps: ['aₙ₊₁/aₙ = (n + 1)/5 → ∞ > 1.', 'Diverge.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'geo', skill: 'fractal', kind: 'context',
      q: 'Um artista pinta um quadrado de 1 m². Depois, pinta um quadrado com 1/4 da área anterior, e assim indefinidamente. Qual é a área total pintada?', a: '4/3 m²',
      wrong: [['1,25 m²', 'Isso soma só os dois primeiros.'], ['2 m²', 'r = 1/4, não 1/2.'], ['Infinita', 'A soma é geométrica com r = 1/4.'], ['4 m²', 'S = 1/(1 − 1/4) = 4/3.']],
      steps: ['S = 1/(1 − 1/4) = 4/3 m².']},
    {style: 'vestibular', lesson: 'geo', skill: 'equacao-pg', kind: 'multi-step',
      q: 'O valor de x que satisfaz x + x/3 + x/9 + … = 12 é:', a: '8',
      wrong: [['4', 'S = x/(1 − 1/3) = 3x/2.'], ['18', '3x/2 = 12 → x = 8.'], ['12', 'A soma é maior que x.'], ['6', '3 · 6/2 = 9.']],
      steps: ['S = x · 3/2 = 12.', 'x = 8.']},
    {style: 'vestibular', lesson: 'testes', skill: 'serie-p', kind: 'concept',
      q: 'Das séries Σ 1/n, Σ 1/n², Σ 1/√n e Σ 1/n^1,01, convergem:', a: 'apenas Σ 1/n² e Σ 1/n^1,01',
      wrong: [['apenas Σ 1/n²', 'p = 1,01 > 1 também converge.'], ['todas', 'Σ 1/n e Σ 1/√n divergem.'], ['nenhuma', 'p > 1 converge.'], ['apenas Σ 1/n^1,01', 'Σ 1/n² também.']],
      steps: ['Série p: converge se p > 1.', 'p = 2 e p = 1,01.']},
    {style: 'concurso', lesson: 'geo', skill: 'perpetuidade', kind: 'context',
      q: 'Uma renda perpétua paga R$ 100 por mês, e o dinheiro rende 1% ao mês. Qual é o valor presente dessa renda (soma de 100/1,01 + 100/1,01² + …)?', a: 'R$ 10 000',
      wrong: [['R$ 1 000', 'S = (100/1,01)/(1 − 1/1,01) = 100/0,01.'], ['R$ 10 100', 'O primeiro pagamento já é descontado.'], ['Infinito', 'Razão 1/1,01 < 1: converge.'], ['R$ 100', 'Isso é um pagamento.']],
      steps: ['a = 100/1,01, r = 1/1,01.', 'S = 100/0,01 = 10 000.']},
    {style: 'faculdade', lesson: 'taylor', skill: 'erro', kind: 'interpretation',
      q: 'Por que sen x ≈ x é uma boa aproximação para x = 0,05 rad?', a: 'Porque o primeiro termo desprezado, x³/6, é cerca de 0,00002',
      wrong: [['Porque sen x = x para todo x', 'Só perto de 0.'], ['Porque 0,05 está em graus', 'A série vale em radianos.'], ['Porque o erro é x²/2', 'Esse termo é do cosseno.'], ['Porque sen 0 = 0', 'Isso só garante o valor em 0.']],
      steps: ['sen x = x − x³/6 + …', '0,05³/6 ≈ 0,0000208.']},
  ],

  summary: `
- **Sequência converge:** termos se aproximam de L. Monótona e limitada converge.
- **Série:** limite das somas parciais. Se aₙ não vai a 0, diverge.
- **Geométrica:** a/(1 − r) se −1 < r < 1. Dízimas viram frações.
- **Testes:** série p (p > 1), comparação, razão (L < 1), alternadas (bₙ ↓ 0).
- **Potências:** convergem num intervalo de raio R; teste os extremos.
- **Taylor:** Σ f⁽ᵏ⁾(a)(x − a)ᵏ/k!. eˣ = Σ xⁿ/n!; sen e cos alternam sinais.
`,

  cards: [
    ['Sequência convergente', 'Termos se aproximam de um número L.'],
    ['Soma da geométrica infinita', 'a/(1 − r), se −1 < r < 1.'],
    ['0,777… em fração', '7/9.'],
    ['Teste do termo geral', 'Se aₙ não vai a 0, a série diverge.'],
    ['Série harmônica Σ 1/n', 'Diverge.'],
    ['Série p Σ 1/nᵖ', 'Converge se p > 1.'],
    ['Teste da razão', 'L < 1 converge; L > 1 diverge; L = 1 não decide.'],
    ['Raio de Σ xⁿ', '1.'],
    ['Série de eˣ', '1 + x + x²/2! + x³/3! + …'],
    ['Taylor de grau 1', 'A reta tangente.'],
  ],

  minitest: [
    {lesson: 'seq', skill: 'limite', kind: 'direct', q: 'Qual é o limite de aₙ = 4n/(2n + 3)?', a: '2',
      wrong: [['4', 'Divida 4 por 2.'], ['4/3', 'Use os coeficientes líderes.'], ['∞', 'Graus iguais.'], ['0', 'Graus iguais: 4/2.']],
      steps: ['4/2 = 2.']},
    {lesson: 'geo', skill: 'geometrica', kind: 'direct', q: 'Quanto vale 6 + 2 + 2/3 + …?', a: '9',
      wrong: [['8', 'S = 6/(1 − 1/3) = 9.'], ['18', 'Divida 6 por 2/3.'], ['∞', 'r = 1/3.'], ['12', '6/(2/3) = 9.']],
      steps: ['a = 6, r = 1/3.', '6/(2/3) = 9.']},
    {lesson: 'testes', skill: 'harmonica', kind: 'concept', q: 'A série 1 + 1/2 + 1/3 + 1/4 + …:', a: 'diverge',
      wrong: [['converge para 2', 'Ela cresce sem limite.'], ['converge para e', 'Não converge.'], ['converge, pois 1/n → 0', 'Isso não basta.'], ['converge para 1', 'Já passa de 2 com 4 termos.']],
      steps: ['Série p com p = 1: diverge.']},
    {lesson: 'pot', skill: 'raio', kind: 'direct', q: 'Qual é o raio de convergência de Σ (x/4)ⁿ?', a: '4',
      wrong: [['1/4', '|x/4| < 1 → |x| < 4.'], ['1', 'Resolva |x|/4 < 1.'], ['∞', 'Para |x| > 4 diverge.'], ['16', 'Não se eleva ao quadrado.']],
      steps: ['|x|/4 < 1 → R = 4.']},
    {lesson: 'taylor', skill: 'serie-seno', kind: 'direct', q: 'Quais são os dois primeiros termos (não nulos) da série de sen x?', a: 'x − x³/6',
      wrong: [['1 − x²/2', 'Essa é do cosseno.'], ['x + x³/6', 'Os sinais alternam.'], ['x − x³/3', 'O denominador é 3! = 6.'], ['1 + x', 'Essa começa como eˣ.']],
      steps: ['sen x = x − x³/3! + …']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
