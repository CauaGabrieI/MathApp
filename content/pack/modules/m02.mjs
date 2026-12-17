// Pack de Matemática · Módulo 2 · Múltiplos, divisores, primos, MMC e MDC
export default {
  number: 2, id: 'math.m26', title: 'Múltiplos, divisores, primos, MMC e MDC', level: 'Nível 1 · Base',
  lessons: {mult: 'math.m01.t07', crit: 'math.m01.t08', primo: 'math.m01.t09', mmc: 'math.m01.t10'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- dizer se um número é múltiplo ou divisor de outro e listar múltiplos e divisores;
- usar os critérios de divisibilidade por 2, 3, 4, 5, 6, 8, 9, 10 e 11 sem fazer a divisão;
- reconhecer números primos e decompor qualquer número em fatores primos;
- contar quantos divisores um número tem a partir da sua fatoração;
- calcular MMC e MDC por listas, pela fatoração e pelo algoritmo de Euclides, e saber qual dos dois usar em cada problema.

**Pré-requisitos.** Módulo 1: as quatro operações, a divisão com resto e a relação D = d × q + r.

**Por que importa.**

- **Escola:** frações (Módulo 3) dependem de MMC para somar e de MDC para simplificar.
- **ENEM:** problemas de "eventos que se repetem" (ônibus, remédios, luzes) e de "dividir em partes iguais, do maior tamanho possível" aparecem com frequência.
- **Vestibular:** fatoração em primos e número de divisores são cobrados diretamente.
- **Concurso:** MMC e MDC em problemas de calendário, plantões e estoques são clássicos das bancas.
- **Faculdade:** primos e MDC são a base da criptografia (a segurança dos sites e dos bancos) e da teoria dos números.
`,

  theory: `
## 2.1 Múltiplos e divisores

**Intuição.** Os múltiplos de 3 são os números que aparecem quando você "pula de 3 em 3": 0, 3, 6, 9, 12… Um divisor de 12 é um número que cabe em 12 um número exato de vezes, sem sobrar nada.

**Definição.** Dizemos que a é **múltiplo** de b (e que b é **divisor** de a) quando existe um natural k tal que

$$
a = b \\times k
$$

Ou seja: a divisão de a por b é exata (resto zero). Escrevemos b | a ("b divide a").

- **Múltiplos de n:** M(7) = {0, 7, 14, 21, 28, …}. A lista é infinita.
- **Divisores de n:** D(12) = {1, 2, 3, 4, 6, 12}. A lista é finita: nenhum divisor de 12 passa de 12.

**Fatos que sempre valem.** O 1 divide todos os números; todo número divide a si mesmo; o 0 é múltiplo de todos (0 = n × 0); e nenhum número divide por zero (Módulo 1).

**Como listar os divisores sem esquecer nenhum.** Procure-os **em pares**: se 2 divide 12, o par dele é 12 ÷ 2 = 6. Teste 1, 2, 3… até o par "se cruzar": 1 × 12, 2 × 6, 3 × 4. Depois disso os pares se repetem invertidos.

## 2.2 Critérios de divisibilidade

São regras para saber se a divisão é exata **sem fazer a conta**.

| Divisível por | Regra | Exemplo |
| --- | --- | --- |
| 2 | o último algarismo é par (0, 2, 4, 6, 8) | 538 |
| 3 | a soma dos algarismos é múltiplo de 3 | 2 358: 2 + 3 + 5 + 8 = 18 |
| 4 | os dois últimos algarismos formam múltiplo de 4 | 1 316: 16 = 4 × 4 |
| 5 | termina em 0 ou 5 | 745 |
| 6 | é divisível por 2 **e** por 3 | 4 170 |
| 8 | os três últimos algarismos formam múltiplo de 8 | 7 120: 120 = 8 × 15 |
| 9 | a soma dos algarismos é múltiplo de 9 | 387: 3 + 8 + 7 = 18 |
| 10 | termina em 0 | 2 590 |
| 11 | (soma dos algarismos de posição ímpar) − (soma dos de posição par) é múltiplo de 11 (o zero conta) | 2 728: (8 + 7) − (2 + 2) = 11 |

**Por que o critério do 3 e do 9 funciona.** Cada potência de 10 é "um múltiplo de 9 mais 1": 10 = 9 + 1, 100 = 99 + 1, 1 000 = 999 + 1. Então

$$
387 = 3 \\times 100 + 8 \\times 10 + 7 = (3 \\times 99 + 8 \\times 9) + (3 + 8 + 7)
$$

A primeira parte é sempre múltiplo de 9 (e de 3). Logo 387 deixa o mesmo resto que 3 + 8 + 7 = 18. Como 18 é múltiplo de 9, 387 também é: 387 = 9 × 43.

**Por que o critério do 4 e do 8 funciona.** 100 é múltiplo de 4, então tudo das centenas para a esquerda já é múltiplo de 4; só falta olhar os dois últimos algarismos. Com 1 000 = 8 × 125, para o 8 basta olhar os três últimos.

**Cuidado com o 6.** Ser divisível por 6 exige as duas condições ao mesmo tempo. 4 170 é par e tem soma 12, então é divisível por 6. Já 4 175 tem soma 17 e é ímpar: não é.

## 2.3 Números primos

**Definição.** Um número natural é **primo** quando tem **exatamente dois** divisores: o 1 e ele mesmo. Exemplos: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29…

- Um número maior que 1 que não é primo é **composto**: tem algum divisor além de 1 e dele mesmo (12 = 3 × 4).
- O **1 não é primo**: tem só um divisor. O 0 também não.
- O **2 é o único primo par**: todo outro par é divisível por 2.

**Como testar se n é primo.** Tente dividir n pelos primos 2, 3, 5, 7, 11… **só até a raiz quadrada de n**, ou seja, até o primo p em que p × p passa de n. Se nenhum dividir, n é primo.

**Por que basta ir até a raiz.** Os divisores aparecem em pares a × b = n. Se os dois fossem maiores que a raiz de n, o produto passaria de n. Então todo par tem pelo menos um membro "pequeno"; se nenhum pequeno divide n, não há par nenhum. Exemplo: para 97, como 10 × 10 = 100 > 97, basta testar 2, 3, 5 e 7. Nenhum divide: 97 é primo.

**Crivo de Eratóstenes (figura a imaginar).** Escreva os números de 2 a 100 numa grade de 10 colunas. Circule o 2 e risque todos os seus múltiplos; circule o próximo não riscado (3) e risque os múltiplos dele; repita com 5 e 7. O que sobrar sem risco são os 25 primos até 100.

**Existem infinitos primos.** Suponha que houvesse uma lista finita de todos os primos. Multiplique todos e some 1. O resultado deixa resto 1 na divisão por cada primo da lista, então tem um fator primo fora dela. Contradição: a lista nunca está completa.

## 2.4 Fatoração em primos

**Teorema fundamental da aritmética.** Todo número natural maior que 1 pode ser escrito como produto de primos, e de um único jeito (sem contar a ordem). Os primos são os "tijolos" da multiplicação.

**Como fatorar (divisões sucessivas).** Divida pelo menor primo possível, repita com o quociente, até chegar a 1:

| Número | Primo |
| --- | --- |
| 360 | 2 |
| 180 | 2 |
| 90 | 2 |
| 45 | 3 |
| 15 | 3 |
| 5 | 5 |
| 1 | |

$$
360 = 2^3 \\times 3^2 \\times 5
$$

**Quantos divisores tem um número.** Some 1 a cada expoente da fatoração e multiplique:

$$
n = p^a \\times q^b \\times r^c \\quad\\Rightarrow\\quad \\text{número de divisores} = (a+1)(b+1)(c+1)
$$

**Por que funciona.** Um divisor de 360 = 2³ × 3² × 5 só pode usar esses primos, com expoentes até os de 360. Para o 2 há 4 escolhas (2⁰, 2¹, 2², 2³), para o 3 há 3 escolhas e para o 5 há 2. Pelo princípio multiplicativo: 4 × 3 × 2 = 24 divisores. O "+1" é a escolha do expoente zero.

## 2.5 MMC e MDC

**MMC (mínimo múltiplo comum)** de dois ou mais números é o **menor múltiplo positivo** que eles têm em comum. **MDC (máximo divisor comum)** é o **maior divisor** que eles têm em comum.

**Pelas listas (bom para números pequenos).**

- M(4) = {4, 8, 12, 16, 20, 24…} e M(6) = {6, 12, 18, 24…}: MMC(4, 6) = 12.
- D(12) = {1, 2, 3, 4, 6, 12} e D(18) = {1, 2, 3, 6, 9, 18}: MDC(12, 18) = 6.

**Pela fatoração (o jeito geral).**

- **MDC:** só os primos **comuns**, cada um com o **menor** expoente.
- **MMC:** **todos** os primos que aparecem, cada um com o **maior** expoente.

Com 60 = 2² × 3 × 5 e 84 = 2² × 3 × 7: MDC = 2² × 3 = 12 e MMC = 2² × 3 × 5 × 7 = 420.

**Por que funciona.** Um divisor comum não pode ter mais de um primo do que cada número tem; por isso o menor expoente. Um múltiplo comum precisa "conter" cada número inteiro; por isso o maior expoente.

**Relação entre os dois (para dois números).**

$$
\\text{MDC}(a, b) \\times \\text{MMC}(a, b) = a \\times b
$$

Confira: 12 × 420 = 5 040 = 60 × 84. Funciona porque, primo a primo, o menor expoente mais o maior expoente dá a soma dos dois expoentes.

**Algoritmo de Euclides (MDC de números grandes).** Divida o maior pelo menor; depois divida o divisor pelo resto; repita até o resto dar zero. O último divisor é o MDC. Ele funciona porque todo divisor comum de a e b também divide o resto r = a − b × q, então MDC(a, b) = MDC(b, r), com números cada vez menores.

**Primos entre si.** Dois números com MDC = 1 (por exemplo, 8 e 15) não têm fator primo em comum. Nesse caso o MMC é o próprio produto: MMC(8, 15) = 120.

**Qual usar no problema?**

- "Quando volta a acontecer junto?", "menor quantidade que dá para dividir em grupos de…" → **MMC** (resposta maior ou igual aos números).
- "Maior tamanho possível", "maior número de grupos iguais sem sobra" → **MDC** (resposta menor ou igual aos números).
`,

  examples: `
**Exemplo 1 (critérios).** Por quais dos números 2, 3, 4, 5, 6, 8, 9 e 10 o número 7 380 é divisível?

1. Termina em 0: divisível por 2, por 5 e por 10.
2. Soma dos algarismos: 7 + 3 + 8 + 0 = 18. É múltiplo de 3 e de 9, então é divisível por 3 e por 9.
3. Por 2 e por 3 ao mesmo tempo: divisível por 6.
4. Dois últimos algarismos: 80 = 4 × 20, então é divisível por 4.
5. Três últimos algarismos: 380 = 8 × 47 + 4. Não é múltiplo de 8.

**Resposta:** 2, 3, 4, 5, 6, 9 e 10; não é divisível por 8. Conferência: 7 380 ÷ 36 = 205 (exato), o que confirma 4 e 9 ao mesmo tempo.

**Exemplo 2 (é primo?).** O número 221 é primo?

1. Como 15 × 15 = 225 > 221, basta testar os primos até 13: 2, 3, 5, 7, 11 e 13.
2. 221 é ímpar (não divide por 2); 2 + 2 + 1 = 5 (não divide por 3); não termina em 0 ou 5.
3. 221 ÷ 7 = 31, resto 4. Para o 11: (1 + 2) − 2 = 1, não é múltiplo de 11.
4. 221 ÷ 13 = 17, exato.

**Resposta:** não é primo: 221 = 13 × 17.

**Exemplo 3 (fatoração e número de divisores).** Fatore 360 e diga quantos divisores ele tem.

1. Divisões sucessivas: 360 → 180 → 90 → 45 (três vezes por 2) → 15 → 5 (duas vezes por 3) → 1 (uma vez por 5).
2. 360 = 2³ × 3² × 5.
3. Número de divisores: (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24.

**Resposta:** 360 = 2³ × 3² × 5 e tem 24 divisores.

**Exemplo 4 (MMC e MDC pela fatoração).** Calcule MDC(72, 120) e MMC(72, 120).

1. 72 = 2³ × 3² e 120 = 2³ × 3 × 5.
2. MDC: primos comuns com o menor expoente: 2³ × 3 = 24.
3. MMC: todos os primos com o maior expoente: 2³ × 3² × 5 = 360.
4. Conferência: 24 × 360 = 8 640 e 72 × 120 = 8 640.

**Resposta:** MDC = 24 e MMC = 360.

**Exemplo 5 (problema com Euclides).** Uma sala retangular mede 252 cm por 198 cm. Quer-se cobrir o piso com placas quadradas iguais, as maiores possíveis, sem cortar nenhuma. Qual o lado da placa e quantas placas serão usadas?

1. O lado da placa precisa caber um número exato de vezes nos dois lados: é um divisor comum. "As maiores possíveis" indica o MDC.
2. Euclides: 252 = 1 × 198 + 54; 198 = 3 × 54 + 36; 54 = 1 × 36 + 18; 36 = 2 × 18 + 0. O MDC é 18.
3. Placas por lado: 252 ÷ 18 = 14 e 198 ÷ 18 = 11.
4. Total: 14 × 11 = 154 placas.

**Resposta:** placas de 18 cm de lado; 154 placas.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Achar que 1 é primo | "1 é o primeiro primo" | Primo tem exatamente dois divisores; o 1 tem um só. O primeiro primo é 2 |
| Achar que todo ímpar é primo | "91 é primo, porque é ímpar" | 91 = 7 × 13. Teste os primos até a raiz |
| Confundir MMC com MDC | "Maior tamanho possível: use o MMC" | Partir em pedaços iguais e grandes é MDC; repetir até coincidir é MMC |
| Usar o produto como MMC | MMC(4, 6) = 24 | 12 já é múltiplo dos dois. O produto só é o MMC se o MDC for 1 |
| Deixar fator composto na fatoração | 84 = 4 × 3 × 7 | 4 não é primo: 84 = 2² × 3 × 7 |
| Esquecer o "+1" na contagem de divisores | 72 = 2³ × 3² tem 3 × 2 = 6 divisores | São (3 + 1)(2 + 1) = 12; o "+1" é o expoente zero |
| Critério do 6 só com uma condição | "4 175 é divisível por 6, porque a soma é 17"… | Precisa ser par **e** ter soma múltipla de 3 |
| Esquecer o 1 e o próprio número nos divisores | D(18) = {2, 3, 6, 9} | D(18) = {1, 2, 3, 6, 9, 18} |
`,

  shortcut: `
**O atalho.** Para dois números, calcule o MDC (pelas listas ou por Euclides, que é rápido) e tire o MMC da relação

$$
\\text{MMC}(a, b) = \\frac{a \\times b}{\\text{MDC}(a, b)}
$$

Exemplo: MDC(18, 24) = 6, então MMC(18, 24) = 18 × 24 ÷ 6 = 432 ÷ 6 = 72. Melhor ainda: divida antes de multiplicar, 18 ÷ 6 × 24 = 3 × 24 = 72.

**Por que funciona.** Pela fatoração, o MDC junta os menores expoentes e o MMC os maiores; somados, dão todos os expoentes do produto a × b. Por isso MDC × MMC = a × b.

**Quando não usar.**

- Com **três ou mais números** a fórmula **não vale**: MDC(2, 4, 8) × MMC(2, 4, 8) = 2 × 8 = 16, mas 2 × 4 × 8 = 64. Use a fatoração.
- Se os números já forem primos entre si (MDC = 1), não perca tempo: o MMC é o produto.
- Se você precisar do MMC e do MDC de números enormes numa prova sem calculadora, a fatoração pode ser mais segura que multiplicar a × b.
`,

  application: `
**Engrenagens de uma bicicleta (figura a imaginar).** Duas engrenagens encaixadas: a da frente tem 18 dentes e a de trás tem 12. Marcamos com tinta o par de dentes que está encostado agora. Depois de quantos dentes "passarem" o mesmo par volta a se encostar, e quantas voltas cada engrenagem terá dado?

Cada dente que passa avança as duas engrenagens juntas. A marca da engrenagem de 18 dentes volta ao ponto de contato a cada 18 dentes; a da de 12, a cada 12. As duas marcas coincidem no primeiro múltiplo comum:

$$
\\text{MMC}(18, 12) = 36 \\text{ dentes}
$$

Nesse momento a engrenagem da frente deu 36 ÷ 18 = 2 voltas e a de trás deu 36 ÷ 12 = 3 voltas. Mecânicos usam essa conta ao contrário: escolhem números de dentes **primos entre si** (como 17 e 12, com MMC = 204) para que o mesmo par de dentes se encontre raramente, e o desgaste se espalhe por todos os dentes.
`,

  exercises: [
    // ---- fáceis ----
    {level: 'easy', lesson: 'mult', skill: 'multiplos', kind: 'concept',
      q: 'Liste os cinco primeiros múltiplos positivos de 7.', a: '7, 14, 21, 28, 35',
      wrong: [['0, 7, 14, 21, 28', 'O 0 é múltiplo de 7, mas não é positivo. A lista pedida começa em 7.'],
        ['1, 7, 14, 21, 28', '1 não é múltiplo de 7: não existe natural k com 7 × k = 1.'],
        ['7, 17, 27, 37, 47', 'Somar 10 não gera múltiplos de 7. Os múltiplos aparecem de 7 em 7.']],
      steps: ['Os múltiplos positivos de 7 são 7 × 1, 7 × 2, 7 × 3, 7 × 4 e 7 × 5: 7, 14, 21, 28 e 35.']},
    {level: 'easy', lesson: 'mult', skill: 'divisores', kind: 'direct',
      q: 'Quais são os divisores de 18?', a: '1, 2, 3, 6, 9, 18',
      wrong: [['2, 3, 6, 9', 'Faltaram o 1 e o próprio 18: eles dividem todo número.'],
        ['1, 2, 3, 4, 6, 9, 18', '18 ÷ 4 = 4, resto 2. O 4 não divide 18.'],
        ['18, 36, 54', 'Esses são múltiplos de 18, não divisores.']],
      steps: ['Procure os pares: 1 × 18, 2 × 9, 3 × 6.', 'O 4 e o 5 não dividem 18, e depois do 6 os pares se repetem.', 'D(18) = {1, 2, 3, 6, 9, 18}.']},
    {level: 'easy', lesson: 'crit', skill: 'criterio-3', kind: 'concept',
      q: 'O número 2 358 é divisível por 3? Justifique pelo critério.', a: 'Sim: 2 + 3 + 5 + 8 = 18, que é múltiplo de 3',
      wrong: [['Não: termina em 8, e 8 não é múltiplo de 3', 'O critério do 3 olha a soma de todos os algarismos, não só o último.'],
        ['Não: a soma dos algarismos dá 18, que é par', 'Ser par não importa para o 3. O que importa é 18 = 3 × 6.'],
        ['Sim: ele é par', 'Ser par garante divisão por 2, não por 3.']],
      steps: ['Some os algarismos: 2 + 3 + 5 + 8 = 18.', '18 é múltiplo de 3, então 2 358 é divisível por 3 (2 358 = 3 × 786).']},
    {level: 'easy', lesson: 'crit', skill: 'criterios-varios', kind: 'concept',
      q: 'Entre 2, 3, 5 e 10, por quais o número 4 170 é divisível?', a: '2, 3, 5 e 10',
      wrong: [['2, 5 e 10', 'Faltou o 3: 4 + 1 + 7 + 0 = 12, múltiplo de 3.'],
        ['Só por 10', 'Quem é divisível por 10 também é por 2 e por 5. E a soma 12 garante o 3.'],
        ['2 e 10', 'Terminar em 0 também garante a divisão por 5; e a soma 12 garante o 3.']],
      steps: ['Termina em 0: divisível por 2, 5 e 10.', 'Soma dos algarismos: 4 + 1 + 7 + 0 = 12, múltiplo de 3: divisível por 3.']},
    {level: 'easy', lesson: 'primo', skill: 'reconhecer-primos', kind: 'concept',
      q: 'O número 91 é primo?', a: 'Não: 91 = 7 × 13',
      wrong: [['Sim: não é par nem termina em 5', 'Não ser divisível por 2 e por 5 não basta. É preciso testar os primos até a raiz: 7 divide 91.'],
        ['Sim: não é divisível por 3', 'Ainda faltava testar o 7: 91 = 7 × 13.'],
        ['Não: 91 = 9 × 11', '9 × 11 = 99. A decomposição certa é 7 × 13.']],
      steps: ['Como 10 × 10 = 100 > 91, teste 2, 3, 5 e 7.', '91 ÷ 7 = 13, exato. Logo 91 = 7 × 13 é composto.']},
    {level: 'easy', lesson: 'primo', skill: 'fatoracao', kind: 'direct',
      q: 'Decomponha 84 em fatores primos.', a: '2² × 3 × 7',
      wrong: [['2 × 42', '42 não é primo; a fatoração precisa ir até o fim: 42 = 2 × 3 × 7.'],
        ['4 × 3 × 7', '4 não é primo: 4 = 2².'],
        ['2² × 21', '21 = 3 × 7 ainda pode ser decomposto.']],
      steps: ['84 ÷ 2 = 42; 42 ÷ 2 = 21; 21 ÷ 3 = 7; 7 ÷ 7 = 1.', '84 = 2² × 3 × 7.']},
    {level: 'easy', lesson: 'mmc', skill: 'calculo-mdc', kind: 'direct',
      q: 'Calcule MDC(12, 18).', a: '6',
      wrong: [['36', '36 é o MMC (o menor múltiplo comum), não o maior divisor comum.'],
        ['3', '3 divide os dois, mas 6 também divide e é maior.'],
        ['2', '2 é divisor comum, mas não o maior.']],
      steps: ['D(12) = {1, 2, 3, 4, 6, 12} e D(18) = {1, 2, 3, 6, 9, 18}.', 'O maior em comum é 6.']},
    {level: 'easy', lesson: 'mmc', skill: 'calculo-mmc', kind: 'direct',
      q: 'Calcule MMC(4, 6).', a: '12',
      wrong: [['24', '24 = 4 × 6 é múltiplo comum, mas 12 vem antes.'],
        ['2', '2 é o MDC. O MMC é um múltiplo, maior ou igual aos números.'],
        ['6', '6 não é múltiplo de 4.']],
      steps: ['M(4) = {4, 8, 12, …} e M(6) = {6, 12, …}.', 'O primeiro múltiplo comum é 12.']},
    // ---- médios ----
    {level: 'medium', lesson: 'primo', skill: 'numero-divisores', kind: 'multi-step',
      q: 'Quantos divisores positivos tem o número 72?', a: '12',
      wrong: [['6', 'Faltou somar 1 a cada expoente: (3 + 1)(2 + 1), não 3 × 2.'],
        ['5', 'Os expoentes não se somam; somamos 1 a cada um e multiplicamos.'],
        ['9', 'Confira a fatoração: 72 = 2³ × 3², não 2² × 3².']],
      steps: ['72 = 2³ × 3².', 'Número de divisores: (3 + 1)(2 + 1) = 4 × 3 = 12.'],
      note: 'São eles: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36 e 72.'},
    {level: 'medium', lesson: 'crit', skill: 'criterio-9', kind: 'multi-step',
      q: 'O número 3x7, em que x é um algarismo, é divisível por 9. Quanto vale x?', a: '8',
      wrong: [['0', 'Com 0, a soma é 3 + 0 + 7 = 10, que não é múltiplo de 9.'],
        ['2', 'Com 2, a soma é 12: múltiplo de 3, mas não de 9.'],
        ['9', 'Com 9, a soma é 19, que não é múltiplo de 9.']],
      steps: ['A soma dos algarismos é 3 + x + 7 = 10 + x.', 'O múltiplo de 9 possível é 18, então x = 8.', 'Conferência: 387 = 9 × 43.']},
    {level: 'medium', lesson: 'mmc', skill: 'mmc-mdc-fatoracao', kind: 'multi-step',
      q: 'Usando a fatoração, calcule MDC(60, 84) e MMC(60, 84).', a: 'MDC = 12 e MMC = 420',
      wrong: [['MDC = 420 e MMC = 12', 'Os papéis estão trocados: o MDC divide os números (é menor) e o MMC é múltiplo (é maior).'],
        ['MDC = 6 e MMC = 210', 'O 2 aparece com expoente 2 nos dois números: use 2², não 2.'],
        ['MDC = 12 e MMC = 5 040', '5 040 = 60 × 84 é múltiplo comum, mas não o menor.']],
      steps: ['60 = 2² × 3 × 5 e 84 = 2² × 3 × 7.', 'MDC: comuns com menor expoente: 2² × 3 = 12.', 'MMC: todos com maior expoente: 2² × 3 × 5 × 7 = 420.', 'Conferência: 12 × 420 = 5 040 = 60 × 84.']},
    {level: 'medium', lesson: 'mmc', skill: 'problema-ciclos', kind: 'context',
      q: 'Dois ônibus saem juntos do terminal às 7h. Um sai a cada 15 minutos e o outro a cada 20 minutos. A que horas sairão juntos de novo pela primeira vez?', a: '8h',
      wrong: [['7h35', 'Somar 15 + 20 não dá um momento em que os dois saem: 35 não é múltiplo de 15 nem de 20.'],
        ['12h', '300 minutos = 15 × 20 é múltiplo comum, mas não o menor.'],
        ['7h05', 'A diferença entre os intervalos não tem significado aqui. Procure o MMC.']],
      steps: ['Os dois saem juntos a cada MMC(15, 20) minutos.', '15 = 3 × 5 e 20 = 2² × 5, então MMC = 2² × 3 × 5 = 60 minutos.', '7h + 60 min = 8h.']},
    {level: 'medium', lesson: 'mmc', skill: 'problema-mdc', kind: 'context',
      q: 'Uma marceneira tem uma tábua de 90 cm e outra de 120 cm. Ela quer cortá-las em pedaços iguais, do maior tamanho possível, sem sobras. Qual o tamanho de cada pedaço e quantos pedaços ela obtém?', a: '30 cm e 7 pedaços',
      wrong: [['15 cm e 14 pedaços', '15 cm divide as duas tábuas, mas 30 cm também divide e é maior.'],
        ['10 cm e 21 pedaços', '10 cm é divisor comum, mas não o maior.'],
        ['60 cm e 3 pedaços', '60 não divide 90: sobrariam 30 cm.']],
      steps: ['O tamanho do pedaço é o MDC(90, 120).', '90 = 2 × 3² × 5 e 120 = 2³ × 3 × 5, então MDC = 2 × 3 × 5 = 30 cm.', 'Pedaços: 90 ÷ 30 + 120 ÷ 30 = 3 + 4 = 7.']},
    {level: 'medium', lesson: 'mmc', skill: 'mmc-com-resto', kind: 'multi-step',
      q: 'Qual é o menor número maior que 1 que, dividido por 6, por 8 e por 10, deixa sempre resto 1?', a: '121',
      wrong: [['120', '120 é divisível por 6, 8 e 10: deixa resto 0, não 1.'],
        ['481', '480 = 6 × 8 × 10 é múltiplo comum, mas não o menor. 481 funciona, mas 121 vem antes.'],
        ['25', 'Somar os divisores não tem significado aqui. 25 ÷ 6 deixa resto 1, mas 25 ÷ 8 deixa resto 1 e 25 ÷ 10 deixa resto 5.']],
      steps: ['Se deixa resto 1 nas três divisões, o número menos 1 é múltiplo comum de 6, 8 e 10.', 'MMC(6, 8, 10): 6 = 2 × 3, 8 = 2³, 10 = 2 × 5, MMC = 2³ × 3 × 5 = 120.', 'O número é 120 + 1 = 121.']},
    {level: 'medium', lesson: 'crit', skill: 'criterio-11', kind: 'interpretation',
      q: 'O número 1 001 é divisível por 7, por 11 e por 13. Por qual destes ele NÃO é divisível: 3, 7, 11 ou 77?', a: '3',
      wrong: [['7', '1 001 ÷ 7 = 143, exato.'],
        ['11', 'Pelo critério do 11: (1 + 0) − (0 + 1) = 0, múltiplo de 11. 1 001 ÷ 11 = 91.'],
        ['77', '77 = 7 × 11, e 1 001 = 13 × 77.']],
      steps: ['1 001 = 7 × 11 × 13, então é divisível por 7, 11, 13 e pelos produtos deles, como 77.', 'Para o 3: 1 + 0 + 0 + 1 = 2, que não é múltiplo de 3.']},
    // ---- difíceis ----
    {level: 'hard', lesson: 'mult', skill: 'contagem-multiplos', kind: 'multi-step',
      q: 'Quantos números de 1 a 200 são múltiplos de 6 ou de 8?', a: '50',
      wrong: [['58', 'Os múltiplos de 24 (de 6 e de 8 ao mesmo tempo) foram contados duas vezes. Tire 8.'],
        ['42', 'Os múltiplos de 24 devem ser descontados uma vez só, não duas.'],
        ['8', 'Esses são só os múltiplos comuns (de 24).']],
      steps: ['Múltiplos de 6 até 200: 200 ÷ 6 = 33, resto 2 → 33.', 'Múltiplos de 8: 200 ÷ 8 = 25 → 25.', 'Múltiplos dos dois são múltiplos de MMC(6, 8) = 24: 200 ÷ 24 = 8, resto 8 → 8.', 'Total: 33 + 25 − 8 = 50.']},
    {level: 'hard', lesson: 'mmc', skill: 'relacao-mmc-mdc', kind: 'multi-step',
      q: 'O produto de dois números naturais é 2 880 e o MDC deles é 12. Qual é o MMC?', a: '240',
      wrong: [['34 560', 'Multiplicou em vez de dividir: MMC = produto ÷ MDC.'],
        ['12', '12 é o MDC.'],
        ['2 868', 'A relação é MDC × MMC = a × b; não se subtrai o MDC.']],
      steps: ['Para dois números, MDC × MMC = a × b.', 'MMC = 2 880 ÷ 12 = 240.'],
      note: 'Exemplo de números assim: 48 e 60 (48 × 60 = 2 880, MDC 12, MMC 240).'},
    {level: 'hard', lesson: 'primo', skill: 'quadrado-perfeito', kind: 'multi-step',
      q: 'Qual é o menor número natural pelo qual devemos multiplicar 180 para obter um quadrado perfeito?', a: '5',
      wrong: [['2', '180 × 2 = 360 = 2³ × 3² × 5: os expoentes 3 e 1 são ímpares, não é quadrado.'],
        ['3', '180 × 3 = 540 = 2² × 3³ × 5: ainda há expoentes ímpares.'],
        ['180', '180 × 180 é quadrado, mas não é o menor multiplicador.']],
      steps: ['180 = 2² × 3² × 5.', 'Num quadrado perfeito todos os expoentes são pares; só o 5 tem expoente ímpar.', 'Multiplicando por 5: 900 = 2² × 3² × 5² = 30².']},
    {level: 'hard', lesson: 'mmc', skill: 'mmc-com-resto', kind: 'context',
      q: 'Uma caixa tem entre 100 e 150 balas. Contando de 4 em 4, de 5 em 5 ou de 6 em 6, sempre sobram 3 balas. Quantas balas há na caixa?', a: '123',
      wrong: [['120', 'Com 120 não sobraria nada: 120 é múltiplo de 4, 5 e 6.'],
        ['63', '63 também deixa resto 3, mas está fora do intervalo de 100 a 150.'],
        ['143', '143 − 3 = 140 não é múltiplo de 6: contando de 6 em 6 sobram 5.']],
      steps: ['O número de balas menos 3 é múltiplo comum de 4, 5 e 6.', 'MMC(4, 5, 6) = 2² × 3 × 5 = 60. Múltiplos: 60, 120, 180…', 'Somando 3: 63, 123, 183. Só 123 está entre 100 e 150.']},
    {level: 'hard', lesson: 'mmc', skill: 'multiplo-comum', kind: 'multi-step',
      q: 'Qual é o maior número de três algarismos que é divisível por 2, 3, 4, 5 e 6?', a: '960',
      wrong: [['990', '990 não é divisível por 4: os dois últimos algarismos, 90, não formam múltiplo de 4.'],
        ['900', '900 é divisível por todos, mas 960 também é, e é maior.'],
        ['999', '999 é ímpar: não é divisível por 2.']],
      steps: ['Ser divisível por todos é ser múltiplo de MMC(2, 3, 4, 5, 6) = 2² × 3 × 5 = 60.', '999 ÷ 60 = 16, resto 39.', 'O maior múltiplo de 60 com três algarismos é 16 × 60 = 960.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'mmc', skill: 'problema-mdc', kind: 'context',
      q: 'Uma loja de festas tem 96 balões vermelhos, 120 azuis e 144 brancos. Ela quer montar o maior número possível de arranjos iguais, usando todos os balões, com as três cores em cada arranjo. Quantos balões terá cada arranjo?', a: '15',
      wrong: [['24', '24 é o número de arranjos (o MDC), não a quantidade de balões em cada um.'],
        ['30', 'Com 12 arranjos (um divisor comum, mas não o maior) cada um teria 30 balões; o pedido é o maior número de arranjos.'],
        ['360', '360 é o total de balões.'],
        ['1 440', '1 440 é o MMC; aqui a ideia é repartir, o que pede o MDC.']],
      steps: ['O número de arranjos divide 96, 120 e 144; o maior possível é o MDC.', '96 = 2⁵ × 3, 120 = 2³ × 3 × 5, 144 = 2⁴ × 3², então MDC = 2³ × 3 = 24 arranjos.', 'Cada arranjo: 96 ÷ 24 + 120 ÷ 24 + 144 ÷ 24 = 4 + 5 + 6 = 15 balões.']},
    {style: 'vestibular', lesson: 'primo', skill: 'numero-divisores', kind: 'multi-step',
      q: 'O número N = 2ᵃ × 3² × 5 tem 36 divisores positivos. O valor de a é:', a: '5',
      wrong: [['6', '6 é a + 1. Falta subtrair 1.'], ['4', 'Com a = 4, N teria 5 × 3 × 2 = 30 divisores.'],
        ['3', 'Com a = 3, N teria 4 × 3 × 2 = 24 divisores.'], ['9', 'Os expoentes não se somam; usamos (a + 1)(2 + 1)(1 + 1).']],
      steps: ['Número de divisores: (a + 1)(2 + 1)(1 + 1) = 6(a + 1).', '6(a + 1) = 36, então a + 1 = 6 e a = 5.']},
    {style: 'concurso', lesson: 'mmc', skill: 'problema-ciclos', kind: 'context',
      q: 'Numa repartição, Ana faz plantão a cada 6 dias, Bruno a cada 9 e Carla a cada 15. Os três estiveram de plantão juntos numa segunda-feira. Daqui a quantos dias estarão juntos de novo, e em que dia da semana?', a: '90 dias, num domingo',
      wrong: [['90 dias, numa segunda-feira', '90 não é múltiplo de 7: o dia da semana muda. 90 = 7 × 12 + 6.'],
        ['45 dias, numa quinta-feira', '45 não é múltiplo de 6: Ana não estaria de plantão.'],
        ['30 dias, numa quarta-feira', '30 não é múltiplo de 9: Bruno não estaria de plantão.'],
        ['810 dias, num sábado', '810 = 6 × 9 × 15 é múltiplo comum, mas não o menor.']],
      steps: ['MMC(6, 9, 15): 6 = 2 × 3, 9 = 3², 15 = 3 × 5, MMC = 2 × 3² × 5 = 90 dias.', '90 = 7 × 12 + 6: passam 12 semanas e mais 6 dias.', 'Segunda-feira + 6 dias = domingo.']},
    {style: 'concurso', lesson: 'primo', skill: 'fatoracao', kind: 'direct',
      q: 'A soma dos divisores primos de 2 310 é:', a: '28',
      wrong: [['17', 'Faltou o 11: 2 310 = 2 × 3 × 5 × 7 × 11.'], ['26', 'Faltou o 2: 2 310 é par.'],
        ['29', 'O 1 não é primo e não entra na soma.'], ['2 310', '2 310 é o produto dos primos, não a soma.']],
      steps: ['2 310 = 2 × 1 155 = 2 × 3 × 385 = 2 × 3 × 5 × 77 = 2 × 3 × 5 × 7 × 11.', 'Soma: 2 + 3 + 5 + 7 + 11 = 28.']},
    {style: 'faculdade', lesson: 'mmc', skill: 'euclides', kind: 'multi-step',
      q: 'Pelo algoritmo de Euclides, o MDC(1 071, 462) é:', a: '21',
      wrong: [['147', '147 é o primeiro resto; o algoritmo continua até o resto zero.'], ['7', '7 divide os dois, mas 21 também divide e é maior.'],
        ['42', '42 não divide 1 071, que é ímpar.'], ['3', '3 é divisor comum, mas não o maior.']],
      steps: ['1 071 = 2 × 462 + 147.', '462 = 3 × 147 + 21.', '147 = 7 × 21 + 0.', 'O último divisor é 21.']},
  ],

  summary: `
- **Múltiplo e divisor:** a = b × k (divisão exata). Múltiplos são infinitos; divisores, finitos. O 1 divide todos; o 0 é múltiplo de todos.
- **Critérios:** 2 (último par), 3 (soma múltipla de 3), 4 (dois últimos), 5 (0 ou 5), 6 (2 e 3), 8 (três últimos), 9 (soma múltipla de 9), 10 (termina em 0), 11 (diferença das somas alternadas).
- **Primo:** exatamente dois divisores. 1 não é primo; 2 é o único primo par. Teste os primos até a raiz.
- **Fatoração:** todo número maior que 1 é um produto único de primos. 360 = 2³ × 3² × 5.
- **Número de divisores:** (a + 1)(b + 1)(c + 1)… com os expoentes da fatoração.
- **MDC:** primos comuns, menor expoente. **MMC:** todos os primos, maior expoente.
- **Dois números:** MDC × MMC = a × b. Primos entre si (MDC = 1): MMC = produto.
- **Euclides:** MDC(a, b) = MDC(b, resto), até o resto zero.
- **No problema:** "juntos de novo" → MMC; "maior tamanho, sem sobra" → MDC.
`,

  cards: [
    ['O que significa "a é múltiplo de b"?', 'Existe um natural k com a = b × k; ou seja, a ÷ b é exata. Também se diz que b é divisor de a.'],
    ['O 1 é primo?', 'Não. Primo tem exatamente dois divisores; o 1 tem um só.'],
    ['Critério de divisibilidade por 3 e por 9', 'A soma dos algarismos é múltiplo de 3 (ou de 9).'],
    ['Critério de divisibilidade por 4', 'Os dois últimos algarismos formam um múltiplo de 4.'],
    ['Até onde testar para saber se n é primo?', 'Pelos primos até a raiz quadrada de n (até p com p × p > n).'],
    ['Fatoração de 360', '2³ × 3² × 5.'],
    ['Como contar os divisores de 2³ × 3²?', '(3 + 1)(2 + 1) = 12 divisores.'],
    ['MDC e MMC pela fatoração', 'MDC: primos comuns com o menor expoente. MMC: todos os primos com o maior expoente.'],
    ['Relação entre MDC e MMC de dois números', 'MDC(a, b) × MMC(a, b) = a × b.'],
    ['"Juntos de novo" ou "maior pedaço possível": MMC ou MDC?', 'Juntos de novo → MMC. Maior pedaço sem sobra → MDC.'],
  ],

  minitest: [
    {lesson: 'primo', skill: 'reconhecer-primos', kind: 'concept', q: 'Qual destes números é primo?', a: '97',
      wrong: [['51', '51 = 3 × 17 (soma dos algarismos 6).'], ['57', '57 = 3 × 19 (soma 12).'], ['87', '87 = 3 × 29 (soma 15).'], ['91', '91 = 7 × 13.']],
      steps: ['Para 97 basta testar 2, 3, 5 e 7 (10 × 10 > 97); nenhum divide.', 'Os outros são compostos: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13.']},
    {lesson: 'mmc', skill: 'calculo-mmc', kind: 'direct', q: 'Quanto é MMC(8, 12)?', a: '24',
      wrong: [['96', '96 = 8 × 12 é múltiplo comum, mas não o menor.'], ['4', '4 é o MDC.'], ['48', '48 é múltiplo comum, mas 24 vem antes.'], ['12', '12 não é múltiplo de 8.']],
      steps: ['8 = 2³ e 12 = 2² × 3.', 'MMC = 2³ × 3 = 24.']},
    {lesson: 'mmc', skill: 'calculo-mdc', kind: 'direct', q: 'Quanto é MDC(42, 56)?', a: '14',
      wrong: [['7', '7 divide os dois, mas 14 também divide e é maior.'], ['2', '2 é divisor comum, mas não o maior.'], ['168', '168 é o MMC.'], ['28', '28 não divide 42.']],
      steps: ['42 = 2 × 3 × 7 e 56 = 2³ × 7.', 'MDC = 2 × 7 = 14.']},
    {lesson: 'crit', skill: 'criterio-3', kind: 'multi-step', q: 'O número 4x6, em que x é um algarismo, é divisível por 3. Qual destes pode ser o valor de x?', a: '2',
      wrong: [['1', 'A soma seria 4 + 1 + 6 = 11, que não é múltiplo de 3.'], ['3', 'A soma seria 13.'], ['4', 'A soma seria 14.'], ['6', 'A soma seria 16.']],
      steps: ['A soma dos algarismos é 10 + x.', 'Com x = 2, a soma é 12, múltiplo de 3 (426 = 3 × 142).']},
    {lesson: 'primo', skill: 'numero-divisores', kind: 'multi-step', q: 'Quantos divisores positivos tem o número 36?', a: '9',
      wrong: [['4', 'Faltou somar 1 a cada expoente: (2 + 1)(2 + 1).'], ['8', 'Confira: 1, 2, 3, 4, 6, 9, 12, 18, 36 são 9.'], ['6', 'O 6 × 6 conta uma vez só; são 9 divisores.'], ['12', '12 seria o caso de 72 = 2³ × 3².']],
      steps: ['36 = 2² × 3².', 'Número de divisores: (2 + 1)(2 + 1) = 9.']},
  ],
  review: 'questão 1 → seção 2.3 e o exemplo 2; questões 2 e 3 → seção 2.5 e o exemplo 4; questão 4 → seção 2.2; questão 5 → seção 2.4 e o exemplo 3.',
};
