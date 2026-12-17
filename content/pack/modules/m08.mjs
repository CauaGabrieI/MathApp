// Pack de Matemática · Módulo 8 · Expressões algébricas, produtos notáveis e fatoração
export default {
  number: 8, id: 'math.m06', title: 'Expressões algébricas, produtos notáveis e fatoração', level: 'Nível 2 · Fundamental',
  lessons: {expr: 'math.m06.t01', dist: 'math.m06.t02', prod: 'math.m06.t03', fat: 'math.m06.t04', fralg: 'math.m06.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- traduzir frases para expressões algébricas e calcular o valor numérico delas;
- juntar termos semelhantes e aplicar a propriedade distributiva sem erros de sinal;
- desenvolver os produtos notáveis (quadrado da soma, quadrado da diferença, produto da soma pela diferença, cubos);
- fatorar expressões por fator comum, agrupamento, diferença de quadrados e trinômio quadrado perfeito;
- simplificar frações algébricas, respeitando as condições de existência.

**Pré-requisitos.** Módulos 1 a 5, especialmente regra de sinais, frações e potências.

**Por que importa.**

- **Escola:** álgebra é a linguagem de equações, funções e geometria analítica.
- **ENEM:** aparece em fórmulas de área, em generalizações de padrões e em contas que ficam rápidas com fatoração.
- **Vestibular:** produtos notáveis e fatoração resolvem questões que, sem eles, exigem contas enormes (por exemplo, 1 001² − 999²).
- **Concurso:** simplificação de expressões é cobrada diretamente.
- **Faculdade:** limites, derivadas e integrais dependem de fatorar e simplificar.
`,

  theory: `
## 2.1 Variáveis e expressões

Uma **variável** (ou incógnita) é uma letra que representa um número. Uma **expressão algébrica** combina números, letras e operações: 3x + 5, a² − 2ab, (n + 1)/2.

- "O dobro de um número mais 7": 2x + 7.
- "O quadrado da soma de dois números": (a + b)².
- "A soma dos quadrados de dois números": a² + b². (É diferente da anterior!)

**Valor numérico** é o resultado quando substituímos as letras por números. Para x = −3, a expressão x² − 2x vale (−3)² − 2·(−3) = 9 + 6 = 15. Use **parênteses** ao substituir números negativos.

**Termos semelhantes** têm a mesma parte literal (mesmas letras com os mesmos expoentes): 3x² e −5x² são semelhantes; 3x² e 3x não são. Só termos semelhantes se juntam: 3x² − 5x² + 4x = −2x² + 4x.

## 2.2 Propriedade distributiva

$$
a(b + c) = ab + ac \\qquad (a + b)(c + d) = ac + ad + bc + bd
$$

**Por que vale.** Pense num retângulo de altura a e base b + c: a área total a(b + c) é a soma das áreas dos dois pedaços, ab e ac.

**Cuidado com o sinal de menos:** −2(x − 3) = −2x + 6. O −2 multiplica **cada** termo, e menos com menos dá mais.

## 2.3 Produtos notáveis

São produtos que aparecem tanto que vale decorar o resultado (e entender de onde vêm):

$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

$$
(a + b)(a - b) = a^2 - b^2
$$

**Por que (a + b)² tem o termo 2ab.** Aplicando a distributiva: (a + b)(a + b) = a² + ab + ba + b² = a² + 2ab + b². Geometricamente, um quadrado de lado a + b se divide em um quadrado a², um quadrado b² e **dois** retângulos ab.

**Por que (a + b)(a − b) = a² − b².** Distribuindo: a² − ab + ab − b²; os termos do meio se cancelam.

Os **cubos**, menos usados:

$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 \\qquad (a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3
$$

## 2.4 Fatoração

**Fatorar** é escrever uma expressão como **produto**. É o caminho inverso da distributiva e dos produtos notáveis.

1. **Fator comum em evidência:** 6x² + 9x = 3x(2x + 3). Procure o MDC dos coeficientes e as letras comuns com o menor expoente.
2. **Agrupamento:** ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y).
3. **Diferença de quadrados:** x² − 49 = (x + 7)(x − 7).
4. **Trinômio quadrado perfeito:** x² + 10x + 25 = (x + 5)². Teste: o termo do meio é o dobro do produto das raízes dos extremos (2 · x · 5 = 10x).
5. **Trinômio do 2º grau** (soma e produto): x² + 5x + 6 = (x + 2)(x + 3), porque 2 + 3 = 5 e 2 · 3 = 6.

**Por que fatorar ajuda.** Produtos são fáceis de simplificar e de igualar a zero: se A · B = 0, então A = 0 ou B = 0.

## 2.5 Frações algébricas

Uma **fração algébrica** tem letra no denominador, como (x² − 9)/(x − 3). Duas regras:

- **Condição de existência:** o denominador não pode ser zero. Aqui, x ≠ 3.
- **Simplificar** só se faz cortando **fatores** (multiplicações), nunca termos de uma soma. Primeiro fatore:

$$
\\frac{x^2 - 9}{x - 3} = \\frac{(x + 3)(x - 3)}{x - 3} = x + 3, \\quad x \\neq 3
$$

**Erro clássico:** em (x + 3)/3, não se "corta o 3", porque o 3 de cima é parcela de uma soma, não fator.

Para **somar** frações algébricas, use o MMC dos denominadores, como nas frações numéricas.
`,

  examples: `
**Exemplo 1 (valor numérico).** Calcule 2a² − 3ab para a = −2 e b = 5.

1. a² = (−2)² = 4, então 2a² = 8.
2. 3ab = 3 · (−2) · 5 = −30.
3. 8 − (−30) = 38.

**Resposta:** 38.

**Exemplo 2 (produto notável).** Desenvolva (3x − 2)².

1. Modelo: (a − b)² = a² − 2ab + b², com a = 3x e b = 2.
2. a² = 9x²; 2ab = 2 · 3x · 2 = 12x; b² = 4.
3. Resultado: 9x² − 12x + 4.

**Resposta:** 9x² − 12x + 4.

**Exemplo 3 (cálculo rápido).** Calcule 1 001² − 999² sem calculadora.

1. Diferença de quadrados: a² − b² = (a + b)(a − b).
2. (1 001 + 999)(1 001 − 999) = 2 000 · 2.
3. = 4 000.

**Resposta:** 4 000.

**Exemplo 4 (fatoração).** Fatore completamente 2x³ − 18x.

1. Fator comum: 2x(x² − 9).
2. x² − 9 é diferença de quadrados: (x + 3)(x − 3).
3. Resultado: 2x(x + 3)(x − 3).

**Resposta:** 2x(x + 3)(x − 3).

**Exemplo 5 (fração algébrica).** Simplifique (x² + 6x + 9)/(x² − 9).

1. Numerador: trinômio quadrado perfeito, (x + 3)².
2. Denominador: (x + 3)(x − 3). Condição: x ≠ 3 e x ≠ −3.
3. Cortando o fator (x + 3): (x + 3)/(x − 3).

**Resposta:** (x + 3)/(x − 3), com x ≠ ±3.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esquecer o termo do meio | (a + b)² = a² + b² | (a + b)² = a² + 2ab + b² |
| Errar o sinal na distributiva | −2(x − 3) = −2x − 6 | −2 · (−3) = +6: −2x + 6 |
| Juntar termos não semelhantes | 3x² + 2x = 5x³ | Não se juntam: 3x² + 2x fica assim |
| Substituir negativo sem parênteses | x = −3: x² = −9 | (−3)² = 9 |
| Cortar termos de uma soma | (x + 3)/3 = x | Só se cortam fatores: (x + 3)/3 = x/3 + 1 |
| Esquecer a condição de existência | (x² − 9)/(x − 3) = x + 3 para todo x | Vale só para x ≠ 3 |
| Fatorar pela metade | 2x³ − 18x = 2x(x² − 9) | Continue: 2x(x + 3)(x − 3) |
| Confundir (a − b)² com a² − b² | (x − 5)² = x² − 25 | (x − 5)² = x² − 10x + 25 |
`,

  shortcut: `
**O atalho (contas com produtos notáveis).** Use os produtos notáveis para fazer contas de cabeça:

- **Quadrado perto de um número redondo:** 49² = (50 − 1)² = 2 500 − 100 + 1 = 2 401.
- **Produto de números simétricos em torno de um redondo:** 52 × 48 = (50 + 2)(50 − 2) = 2 500 − 4 = 2 496.
- **Quadrado terminado em 5:** 65² = 6 × 7 seguido de 25 = 4 225.

**Por que funciona.** (10n + 5)² = 100n² + 100n + 25 = 100 · n(n + 1) + 25: as centenas são n(n + 1) e o final é sempre 25. Os outros casos são exatamente (a ± b)² e (a + b)(a − b), com a redondo e b pequeno.

**Quando não usar.**

- Quando nenhum dos números está perto de um redondo (por exemplo, 37 × 64), a conta armada é mais segura.
- Em provas, se o atalho exigir mais de duas contas intermediárias, faça a conta direta.
- Não confunda: o atalho do "terminado em 5" só vale para **quadrados** (65 × 75 não segue a regra).
`,

  application: `
**Ampliar uma horta.** Uma horta quadrada tem lado x metros. O dono vai aumentar 2 m em cada lado. Quanto a área aumenta?

$$
(x + 2)^2 - x^2 = x^2 + 4x + 4 - x^2 = 4x + 4
$$

Para uma horta de 10 m de lado, o aumento é 4 · 10 + 4 = 44 m² (de 100 m² para 144 m²). A expressão mostra algo que a conta solta esconde: o aumento **depende** do tamanho original. Uma horta de 20 m de lado ganharia 84 m² com os mesmos 2 m extras. Pela figura, o aumento é formado por duas faixas de 2 m por x m e um quadradinho de 2 m por 2 m no canto: 2 · 2x + 4 = 4x + 4. É exatamente o 2ab + b² do produto notável.
`,

  exercises: [
    {level: 'easy', lesson: 'expr', skill: 'traduzir-expressao', kind: 'concept',
      q: 'Qual expressão representa "o quadrado da soma de dois números a e b"?', a: '(a + b)²',
      wrong: [['a² + b²', 'Isso é a soma dos quadrados, que é outra coisa.'], ['2(a + b)', 'Isso é o dobro da soma.'], ['a + b²', 'Só o b está ao quadrado aqui.']],
      steps: ['Primeiro a soma: a + b.', 'Depois o quadrado: (a + b)².']},
    {level: 'easy', lesson: 'expr', skill: 'valor-numerico', kind: 'direct',
      q: 'Qual é o valor de x² − 2x para x = −3?', a: '15',
      wrong: [['3', '(−3)² = 9 e −2 · (−3) = +6: 9 + 6 = 15.'], ['−3', '(−3)² é positivo: 9.'], ['−15', 'Os dois termos são positivos: 9 e 6.']],
      steps: ['(−3)² = 9.', '−2 · (−3) = 6.', '9 + 6 = 15.']},
    {level: 'easy', lesson: 'expr', skill: 'termos-semelhantes', kind: 'direct',
      q: 'Simplifique 3x² − 5x² + 4x.', a: '−2x² + 4x',
      wrong: [['2x²', '4x não é semelhante a x² e não some.'], ['−2x² + 4x²', 'O 4x tem expoente 1; não vira x².'], ['2x³', 'Termos não semelhantes não se juntam, e os expoentes não se somam.']],
      steps: ['3x² − 5x² = −2x².', '4x não é semelhante; fica −2x² + 4x.']},
    {level: 'easy', lesson: 'dist', skill: 'distributiva', kind: 'direct',
      q: 'Desenvolva −2(x − 3).', a: '−2x + 6',
      wrong: [['−2x − 6', '−2 · (−3) = +6.'], ['−2x − 3', 'O −2 multiplica também o 3.'], ['2x + 6', '−2 · x = −2x.']],
      steps: ['−2 · x = −2x.', '−2 · (−3) = +6.']},
    {level: 'easy', lesson: 'prod', skill: 'quadrado-soma', kind: 'direct',
      q: 'Desenvolva (x + 5)².', a: 'x² + 10x + 25',
      wrong: [['x² + 25', 'Faltou o termo do meio, 2 · x · 5 = 10x.'], ['x² + 5x + 25', 'O termo do meio é o DOBRO do produto: 10x.'], ['2x + 10', 'Elevar ao quadrado não é multiplicar por 2.']],
      steps: ['a² = x²; 2ab = 10x; b² = 25.', 'x² + 10x + 25.']},
    {level: 'easy', lesson: 'fat', skill: 'fator-comum', kind: 'direct',
      q: 'Fatore 6x² + 9x.', a: '3x(2x + 3)',
      wrong: [['3(2x² + 3x)', 'O x também é comum aos dois termos e deve ir para fora.'], ['x(6x + 9)', 'O 3 também é comum (MDC de 6 e 9).'], ['3x(2x + 9)', 'Ao tirar 3x de 9x, sobra 3, não 9.']],
      steps: ['MDC de 6 e 9: 3; letra comum: x.', '6x² + 9x = 3x(2x + 3).']},
    {level: 'easy', lesson: 'fat', skill: 'diferenca-quadrados', kind: 'direct',
      q: 'Fatore x² − 49.', a: '(x + 7)(x − 7)',
      wrong: [['(x − 7)²', '(x − 7)² = x² − 14x + 49.'], ['(x + 7)²', '(x + 7)² = x² + 14x + 49.'], ['x(x − 49)', 'Isso daria x² − 49x.']],
      steps: ['x² − 49 = x² − 7².', 'a² − b² = (a + b)(a − b): (x + 7)(x − 7).']},
    {level: 'easy', lesson: 'fralg', skill: 'condicao-existencia', kind: 'concept',
      q: 'Para quais valores de x a fração 5/(x − 2) NÃO está definida?', a: 'x = 2',
      wrong: [['x = −2', 'Com x = −2, o denominador vale −4, não zero.'], ['x = 0', 'Com x = 0, o denominador vale −2.'], ['x = 5', 'O numerador pode ser qualquer número; o problema é o denominador zero.']],
      steps: ['O denominador não pode ser zero.', 'x − 2 = 0 quando x = 2.']},
    {level: 'medium', lesson: 'prod', skill: 'quadrado-diferenca', kind: 'direct',
      q: 'Desenvolva (3x − 2)².', a: '9x² − 12x + 4',
      wrong: [['9x² − 4', 'Faltou o termo do meio, −2 · 3x · 2.'], ['9x² + 12x + 4', 'Num quadrado da diferença, o termo do meio é negativo.'], ['9x² − 6x + 4', 'O termo do meio é o dobro: 2 · 3x · 2 = 12x.']],
      steps: ['a = 3x, b = 2.', 'a² − 2ab + b² = 9x² − 12x + 4.']},
    {level: 'medium', lesson: 'dist', skill: 'distributiva-binomios', kind: 'direct',
      q: 'Desenvolva (x + 4)(x − 3).', a: 'x² + x − 12',
      wrong: [['x² − 12', 'Faltaram os termos 4x e −3x... que somam x.'], ['x² + 7x − 12', '4x − 3x = x, não 7x.'], ['x² + x + 12', '4 · (−3) = −12.']],
      steps: ['x · x = x²; x · (−3) = −3x; 4 · x = 4x; 4 · (−3) = −12.', 'x² + x − 12.']},
    {level: 'medium', lesson: 'prod', skill: 'calculo-produto-notavel', kind: 'multi-step',
      q: 'Calcule 1 001² − 999² sem calculadora.', a: '4 000',
      wrong: [['4', '(a − b) = 2, mas ainda falta multiplicar por (a + b) = 2 000.'], ['2 000', 'Faltou multiplicar por (a − b) = 2.'], ['400 000', 'Confira: 2 000 × 2 = 4 000.']],
      steps: ['a² − b² = (a + b)(a − b).', '(1 001 + 999)(1 001 − 999) = 2 000 × 2 = 4 000.']},
    {level: 'medium', lesson: 'fat', skill: 'trinomio-quadrado', kind: 'direct',
      q: 'Fatore x² − 10x + 25.', a: '(x − 5)²',
      wrong: [['(x + 5)²', 'O termo do meio é negativo: o quadrado é da diferença.'], ['(x + 5)(x − 5)', 'Isso dá x² − 25, sem termo do meio.'], ['(x − 25)²', 'A raiz de 25 é 5.']],
      steps: ['x² e 25 = 5² são quadrados; −10x = −2 · x · 5.', 'Trinômio quadrado perfeito: (x − 5)².']},
    {level: 'medium', lesson: 'fat', skill: 'soma-produto', kind: 'direct',
      q: 'Fatore x² + 5x + 6.', a: '(x + 2)(x + 3)',
      wrong: [['(x + 1)(x + 6)', '1 · 6 = 6, mas 1 + 6 = 7, não 5.'], ['(x − 2)(x − 3)', 'Isso dá x² − 5x + 6.'], ['(x + 5)(x + 1)', '5 · 1 = 5, não 6.']],
      steps: ['Procure dois números com soma 5 e produto 6: 2 e 3.', 'x² + 5x + 6 = (x + 2)(x + 3).']},
    {level: 'medium', lesson: 'fat', skill: 'agrupamento', kind: 'direct',
      q: 'Fatore ax + ay + 3x + 3y.', a: '(a + 3)(x + y)',
      wrong: [['(a + 3)(x + 3y)', 'Depois de agrupar, o fator comum é (x + y).'], ['a(x + y) + 3', 'O 3 também multiplica (x + y).'], ['3a(x + y)', 'Os fatores a e 3 se somam, não se multiplicam.']],
      steps: ['a(x + y) + 3(x + y).', 'Fator comum (x + y): (a + 3)(x + y).']},
    {level: 'medium', lesson: 'fralg', skill: 'simplificar-fracao', kind: 'direct',
      q: 'Simplifique (x² − 9)/(x − 3), para x ≠ 3.', a: 'x + 3',
      wrong: [['x − 3', 'O fator que sobra é (x + 3).'], ['x² − 3', 'Não se cortam termos de uma soma; fatore antes.'], ['x + 9', 'x² − 9 = (x + 3)(x − 3).']],
      steps: ['x² − 9 = (x + 3)(x − 3).', 'Cortando (x − 3): x + 3.']},
    {level: 'hard', lesson: 'fat', skill: 'fatoracao-completa', kind: 'multi-step',
      q: 'Fatore completamente 2x³ − 18x.', a: '2x(x + 3)(x − 3)',
      wrong: [['2x(x² − 9)', 'x² − 9 ainda pode ser fatorado.'], ['2x(x − 3)²', '(x − 3)² = x² − 6x + 9, não x² − 9.'], ['2(x³ − 9x)', 'O x também é fator comum.']],
      steps: ['Fator comum: 2x(x² − 9).', 'x² − 9 = (x + 3)(x − 3).', 'Resultado: 2x(x + 3)(x − 3).']},
    {level: 'hard', lesson: 'fralg', skill: 'simplificar-fracao', kind: 'multi-step',
      q: 'Simplifique (x² + 6x + 9)/(x² − 9), com x ≠ ±3.', a: '(x + 3)/(x − 3)',
      wrong: [['(x + 3)/(x + 3)', 'O denominador é (x + 3)(x − 3); sobra (x − 3) embaixo.'], ['(6x + 9)/(−9)', 'Não se cortam termos de uma soma (x² com x²).'], ['1', 'Os dois não são iguais; só um fator (x + 3) se cancela.']],
      steps: ['Numerador: (x + 3)².', 'Denominador: (x + 3)(x − 3).', 'Cortando um (x + 3): (x + 3)/(x − 3).']},
    {level: 'hard', lesson: 'prod', skill: 'identidade', kind: 'multi-step',
      q: 'Se a + b = 7 e ab = 10, quanto vale a² + b²?', a: '29',
      wrong: [['49', '49 = (a + b)², que inclui o termo 2ab.'], ['39', '(a + b)² − ab esquece que o termo do meio é 2ab.'], ['69', 'Tem que subtrair 2ab de 49, não somar.']],
      steps: ['(a + b)² = a² + 2ab + b².', '49 = a² + b² + 20.', 'a² + b² = 29.']},
    {level: 'hard', lesson: 'dist', skill: 'aplicacao-area', kind: 'context',
      q: 'Uma horta quadrada de lado x metros vai ganhar 2 m em cada lado. Em quanto aumenta a área?', a: '4x + 4 m²',
      wrong: [['4 m²', '4 m² é só o quadradinho do canto; faltam as faixas de 2 × x.'], ['2x + 4 m²', 'São duas faixas de 2 × x: 4x.'], ['x² + 4 m²', 'A área nova é (x + 2)² = x² + 4x + 4; o aumento tira o x² antigo.']],
      steps: ['(x + 2)² = x² + 4x + 4.', 'Aumento: (x² + 4x + 4) − x² = 4x + 4.']},
    {level: 'hard', lesson: 'prod', skill: 'cubo-soma', kind: 'direct',
      q: 'Desenvolva (x + 2)³.', a: 'x³ + 6x² + 12x + 8',
      wrong: [['x³ + 8', 'Faltaram os termos 3a²b e 3ab².'], ['x³ + 6x + 8', 'Faltou o termo 3 · x² · 2 = 6x², e o seguinte é 12x.'], ['x³ + 2x² + 4x + 8', 'Os coeficientes são 3a²b = 6x² e 3ab² = 12x.']],
      steps: ['(a + b)³ = a³ + 3a²b + 3ab² + b³, com a = x, b = 2.', 'x³ + 6x² + 12x + 8.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'expr', skill: 'generalizar-padrao', kind: 'interpretation',
      q: 'Com palitos, monta-se uma fileira de quadrados lado a lado: 1 quadrado usa 4 palitos, 2 usam 7, 3 usam 10. Quantos palitos são necessários para n quadrados?', a: '3n + 1',
      wrong: [['4n', '4n contaria duas vezes o palito que dois quadrados vizinhos dividem.'], ['3n', 'Para n = 1 daria 3, mas são 4.'], ['n + 3', 'Para n = 3 daria 6, mas são 10.'], ['4n − 1', 'Para n = 3 daria 11, mas são 10.']],
      steps: ['A cada quadrado novo, acrescentam-se 3 palitos.', 'Começando com 1 palito extra: 3n + 1. Teste: n = 3 → 10.']},
    {style: 'vestibular', lesson: 'prod', skill: 'identidade', kind: 'multi-step',
      q: 'Se x + 1/x = 5, então x² + 1/x² vale:', a: '23',
      wrong: [['25', '(x + 1/x)² = x² + 2 + 1/x²: é preciso tirar o 2.'], ['27', 'O termo do meio é 2 · x · (1/x) = 2; subtrai-se, não se soma.'], ['10', 'Elevar ao quadrado não é multiplicar por 2.'], ['24', 'O termo do meio vale 2, não 1.']],
      steps: ['(x + 1/x)² = x² + 2 + 1/x².', '25 = x² + 1/x² + 2.', 'x² + 1/x² = 23.']},
    {style: 'concurso', lesson: 'fralg', skill: 'simplificar-fracao', kind: 'direct',
      q: 'Simplificando (a² − b²)/(a² + 2ab + b²), com a ≠ −b, obtém-se:', a: '(a − b)/(a + b)',
      wrong: [['(a + b)/(a − b)', 'O fator que sobra no numerador é (a − b).'], ['−2ab', 'Não se subtraem termos de numerador e denominador.'], ['1', 'Só um fator (a + b) se cancela.'], ['a − b', 'Sobra um (a + b) no denominador.']],
      steps: ['Numerador: (a + b)(a − b).', 'Denominador: (a + b)².', 'Resultado: (a − b)/(a + b).']},
    {style: 'concurso', lesson: 'prod', skill: 'calculo-produto-notavel', kind: 'direct',
      q: 'O valor de 52 × 48 é:', a: '2 496',
      wrong: [['2 500', '(50 + 2)(50 − 2) = 2 500 − 4.'], ['2 504', 'O 4 se subtrai: 50² − 2².'], ['2 486', '50² − 2² = 2 500 − 4 = 2 496.'], ['2 396', 'Confira: 52 × 48 = 2 496.']],
      steps: ['52 × 48 = (50 + 2)(50 − 2).', '= 50² − 2² = 2 500 − 4 = 2 496.']},
    {style: 'faculdade', lesson: 'fralg', skill: 'limite-fatoracao', kind: 'interpretation',
      q: 'A expressão (x² − 4)/(x − 2) não está definida em x = 2. De qual valor ela se aproxima quando x fica muito perto de 2?', a: '4',
      wrong: [['0', 'Numerador e denominador tendem a zero, mas a razão simplificada é x + 2.'], ['Não se aproxima de nada, porque é 0/0', '0/0 é indeterminado; simplificando, a expressão vale x + 2 perto de 2.'], ['2', 'Após simplificar, fica x + 2, que se aproxima de 4.'], ['∞', 'O denominador tende a zero, mas o numerador também, e na mesma proporção.']],
      steps: ['(x² − 4)/(x − 2) = (x + 2)(x − 2)/(x − 2) = x + 2, para x ≠ 2.', 'Perto de 2, x + 2 fica perto de 4.'],
      note: 'Essa é a ideia de limite, que aparece no Cálculo.'},
  ],

  summary: `
- **Expressão algébrica:** números, letras e operações. **Valor numérico:** substitua com parênteses.
- **Termos semelhantes:** mesma parte literal; só eles se juntam.
- **Distributiva:** a(b + c) = ab + ac; cuidado com o sinal de menos.
- **(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b².**
- **(a ± b)³ = a³ ± 3a²b + 3ab² ± b³.**
- **Fatorar:** fator comum → agrupamento → diferença de quadrados → trinômio quadrado perfeito → soma e produto.
- **Frações algébricas:** denominador ≠ 0; corte só fatores, depois de fatorar.
- **Truque:** a² + b² = (a + b)² − 2ab.
`,

  cards: [
    ['(a + b)²', 'a² + 2ab + b².'],
    ['(a − b)²', 'a² − 2ab + b².'],
    ['(a + b)(a − b)', 'a² − b².'],
    ['(a + b)³', 'a³ + 3a²b + 3ab² + b³.'],
    ['Termos semelhantes', 'Mesma parte literal (letras e expoentes iguais).'],
    ['Fatorar 6x² + 9x', '3x(2x + 3).'],
    ['Fatorar x² + 5x + 6', '(x + 2)(x + 3): soma 5, produto 6.'],
    ['Quando se pode cortar em uma fração algébrica?', 'Só fatores (multiplicações), depois de fatorar.'],
    ['a² + b² sabendo a + b e ab', '(a + b)² − 2ab.'],
    ['65² de cabeça', '6 × 7 = 42 e termina em 25: 4 225.'],
  ],

  minitest: [
    {lesson: 'expr', skill: 'valor-numerico', kind: 'direct', q: 'Calcule 2a² − 3ab para a = −2 e b = 5.', a: '38',
      wrong: [['−22', '−3ab = −3 · (−2) · 5 = +30, não −30.'], ['−38', '2a² = 8 é positivo, e −3ab = +30.'], ['22', '8 + 30 = 38.'], ['46', '2a² = 2 · 4 = 8, não 16.']],
      steps: ['2a² = 2 · 4 = 8.', '−3ab = −3 · (−2) · 5 = 30.', '8 + 30 = 38.']},
    {lesson: 'prod', skill: 'quadrado-diferenca', kind: 'direct', q: 'Desenvolva (x − 5)².', a: 'x² − 10x + 25',
      wrong: [['x² − 25', 'Isso é (x + 5)(x − 5).'], ['x² + 25', 'Faltou o termo do meio, −10x.'], ['x² − 5x + 25', 'O termo do meio é −2 · x · 5 = −10x.'], ['x² + 10x + 25', 'O termo do meio é negativo no quadrado da diferença.']],
      steps: ['a² − 2ab + b², com a = x e b = 5.', 'x² − 10x + 25.']},
    {lesson: 'fat', skill: 'diferenca-quadrados', kind: 'direct', q: 'Fatore 4x² − 25.', a: '(2x + 5)(2x − 5)',
      wrong: [['(2x − 5)²', 'Isso dá 4x² − 20x + 25.'], ['(4x + 5)(4x − 5)', 'A raiz de 4x² é 2x.'], ['4(x² − 25)', '4 não divide 25.'], ['(2x + 25)(2x − 1)', 'A raiz de 25 é 5.']],
      steps: ['4x² = (2x)² e 25 = 5².', '(2x + 5)(2x − 5).']},
    {lesson: 'fat', skill: 'soma-produto', kind: 'direct', q: 'Fatore x² − 7x + 12.', a: '(x − 3)(x − 4)',
      wrong: [['(x + 3)(x + 4)', 'Isso dá x² + 7x + 12.'], ['(x − 2)(x − 6)', '2 + 6 = 8, não 7.'], ['(x − 12)(x + 1)', '−12 · 1 = −12, não 12.'], ['(x − 1)(x − 12)', '1 + 12 = 13, não 7.']],
      steps: ['Soma 7 e produto 12: 3 e 4.', 'Como o termo do meio é negativo: (x − 3)(x − 4).']},
    {lesson: 'fralg', skill: 'simplificar-fracao', kind: 'direct', q: 'Simplifique (5x + 10)/5.', a: 'x + 2',
      wrong: [['5x + 2', 'O 5 divide os dois termos do numerador.'], ['x + 10', 'O 10 também é dividido por 5.'], ['x + 5', '10 ÷ 5 = 2.'], ['5x', 'Não se cortam o 10 e o 5 como se fossem fatores.']],
      steps: ['5x + 10 = 5(x + 2).', 'Cortando o fator 5: x + 2.']},
  ],
  review: 'questão 1 → seção 2.1 e o exemplo 1; questão 2 → seção 2.3; questões 3 e 4 → seção 2.4; questão 5 → seção 2.5.',
};
