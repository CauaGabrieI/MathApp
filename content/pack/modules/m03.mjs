// Pack de Matemática · Módulo 3 · Frações e decimais
export default {
  number: 3, id: 'math.m27', title: 'Frações e decimais', level: 'Nível 1 · Base',
  lessons: {frac: 'math.m01.t03', fop: 'math.m01.t12', dec: 'math.m01.t04', dop: 'math.m01.t13'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- ler e escrever frações, reconhecer frações próprias, impróprias e números mistos;
- encontrar frações equivalentes, simplificar e comparar frações;
- somar, subtrair, multiplicar e dividir frações, entendendo por que cada regra funciona;
- passar de fração para decimal e de decimal para fração, inclusive dízimas periódicas;
- fazer as quatro operações com decimais sem errar a posição da vírgula.

**Pré-requisitos.** Módulo 1 (quatro operações) e Módulo 2 (MMC para somar frações e MDC para simplificar).

**Por que importa.**

- **Escola:** frações e decimais estão em razões, porcentagem, equações e geometria.
- **ENEM:** preços, medidas, receitas, escalas e partes de um todo aparecem em quase toda prova.
- **Vestibular:** expressões com frações e dízimas periódicas são cobradas diretamente.
- **Concurso:** "gastou 1/3 do salário e 2/5 do restante…" é um dos problemas mais comuns das bancas.
- **Faculdade:** cálculo, física e programação usam frações e decimais o tempo todo; entender por que 0,1 + 0,2 não dá exatamente 0,3 no computador começa aqui.
`,

  theory: `
## 2.1 O que é uma fração

**Intuição.** Uma pizza cortada em 8 pedaços iguais: cada pedaço é 1/8 da pizza. Comer 3 pedaços é comer 3/8.

**Nomes.** Em a/b, o **denominador** b diz em quantas partes iguais o inteiro foi dividido; o **numerador** a diz quantas dessas partes foram tomadas. O denominador nunca é zero.

**Fração também é divisão.** 3/4 é o resultado de 3 ÷ 4: dividir 3 pizzas entre 4 pessoas dá 3/4 de pizza para cada uma.

**Tipos.**

- **Própria:** numerador menor que o denominador (3/8); vale menos que 1.
- **Imprópria:** numerador maior ou igual ao denominador (17/5); vale 1 ou mais.
- **Aparente:** representa um número inteiro (12/4 = 3).
- **Número misto:** parte inteira mais fração própria. Como 17 = 3 × 5 + 2, temos 17/5 = 3 + 2/5, lido "3 inteiros e 2/5".

## 2.2 Equivalência, simplificação e comparação

**Frações equivalentes** representam a mesma quantidade:

$$
\\frac{a}{b} = \\frac{a \\times k}{b \\times k} \\qquad (k \\neq 0)
$$

**Por que funciona.** Multiplicar numerador e denominador por 2 é cortar cada pedaço ao meio: há o dobro de pedaços, cada um com metade do tamanho, e a quantidade comida não muda. 3/4 = 6/8.

**Simplificar** é o caminho inverso: dividir em cima e embaixo pelo mesmo número. Dividindo pelo MDC você chega direto à **fração irredutível**: MDC(18, 24) = 6, então 18/24 = 3/4.

**Comparar.** Com o mesmo denominador, é maior a de maior numerador (5/8 > 3/8). Com denominadores diferentes, passe para um denominador comum (o MMC) ou para decimal. Para comparar 2/3 e 3/5: 10/15 > 9/15, então 2/3 > 3/5.

## 2.3 Adição e subtração de frações

**Mesmo denominador:** some (ou subtraia) os numeradores e mantenha o denominador: 2/5 + 1/5 = 3/5. São "quintos" somados com "quintos", como 2 maçãs + 1 maçã.

**Denominadores diferentes:** primeiro troque cada fração por uma equivalente com o mesmo denominador; use o MMC dos denominadores para trabalhar com números menores.

$$
\\frac{3}{4} - \\frac{1}{6} = \\frac{9}{12} - \\frac{2}{12} = \\frac{7}{12}
$$

**Por que não se somam os denominadores.** Quartos e sextos são pedaços de tamanhos diferentes. Para juntar, é preciso cortar tudo no mesmo tamanho (doze avos). Somar denominadores daria 1/2 + 1/2 = 2/4 = 1/2, o que é absurdo: meia pizza mais meia pizza é uma pizza inteira.

## 2.4 Multiplicação e divisão de frações

**Multiplicação:** numerador vezes numerador e denominador vezes denominador.

$$
\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}
$$

**Por que funciona (figura a imaginar).** Um quadrado de lado 1. Pinte 2/3 dele na vertical (3 faixas, 2 pintadas) e 3/4 na horizontal (4 faixas, 3 pintadas). O quadrado fica com 3 × 4 = 12 retângulos, e a parte pintada duas vezes tem 2 × 3 = 6 deles: 2/3 × 3/4 = 6/12 = 1/2. "De" num problema costuma indicar multiplicação: 2/3 de 3/4.

**Dica:** simplifique antes de multiplicar, cortando um numerador com um denominador: 2/3 × 3/4 → corta o 3 com o 3 e o 2 com o 4: 1/1 × 1/2 = 1/2.

**Divisão:** multiplique a primeira pelo **inverso** da segunda.

$$
\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}
$$

**Por que funciona.** Dividir é perguntar "quantas vezes cabe". Quantas vezes 1/2 cabe em 3? Seis vezes, e 3 × 2/1 = 6. Em geral, dividir por c/d é dividir por c e multiplicar por d, porque c/d = c ÷ d. Exemplo: 5/6 ÷ 2/3 = 5/6 × 3/2 = 15/12 = 5/4.

## 2.5 Números decimais

**Intuição.** Os decimais continuam o sistema de posições para a direita da vírgula: cada casa vale 10 vezes menos que a da esquerda.

| Casa | décimos | centésimos | milésimos |
| --- | --- | --- | --- |
| Valor | 1/10 = 0,1 | 1/100 = 0,01 | 1/1 000 = 0,001 |

Em 2,375 há 2 inteiros, 3 décimos, 7 centésimos e 5 milésimos: 2,375 = 2 375/1 000.

**Decimal → fração.** Escreva o número sem vírgula sobre 1 seguido de tantos zeros quantas forem as casas decimais, e simplifique: 0,125 = 125/1 000 = 1/8.

**Fração → decimal.** Divida o numerador pelo denominador: 3/4 = 3 ÷ 4 = 0,75. Se o denominador irredutível só tiver os primos 2 e 5, o decimal é finito (porque 10 = 2 × 5). Se tiver outro primo, aparece uma **dízima periódica**: 1/3 = 0,333…, 4/11 = 0,3636…

**Dízima → fração (geratriz).** Para 0,3636…, chame x = 0,3636… O período tem 2 algarismos, então multiplique por 100:

$$
100x - x = 36{,}3636\\ldots - 0{,}3636\\ldots = 36 \\quad\\Rightarrow\\quad x = \\frac{36}{99} = \\frac{4}{11}
$$

Regra prática: período sobre tantos 9 quantos forem os algarismos do período (0,7 repetido = 7/9).

**Comparar decimais.** Iguale as casas com zeros à direita e compare: 0,45 = 0,450 > 0,405. Ter mais algarismos não significa ser maior.

## 2.6 Operações com decimais

- **Adição e subtração:** alinhe **vírgula embaixo de vírgula** (completando com zeros) e opere como com naturais: 2,50 + 0,75 = 3,25.
- **Multiplicação:** multiplique sem vírgula e dê ao resultado tantas casas decimais quantas os fatores têm juntos: 1,2 × 0,35 → 12 × 35 = 420 → 3 casas → 0,420 = 0,42. **Por quê:** 1,2 = 12/10 e 0,35 = 35/100, então o produto é 420/1 000.
- **Divisão:** iguale as casas decimais do dividendo e do divisor (multiplicando os dois pela mesma potência de 10) e divida: 7,2 ÷ 0,08 = 720 ÷ 8 = 90. **Por quê:** multiplicar dividendo e divisor pelo mesmo número não muda o quociente (é como frações equivalentes).
- **Por 10, 100, 1 000:** multiplicar desloca a vírgula para a direita; dividir, para a esquerda.
`,

  examples: `
**Exemplo 1 (número misto).** Escreva 23/6 como número misto e marque na reta.

1. Divida: 23 ÷ 6 = 3, resto 5.
2. 23/6 = 3 + 5/6, ou seja, 3 inteiros e 5/6.
3. Na reta, fica entre 3 e 4, mais perto de 4 (5/6 é quase um inteiro).

**Resposta:** 3 5/6.

**Exemplo 2 (soma com denominadores diferentes).** Calcule 5/6 + 3/4.

1. MMC(6, 4) = 12.
2. 5/6 = 10/12 e 3/4 = 9/12.
3. 10/12 + 9/12 = 19/12 = 1 7/12.
4. Estimativa: quase 1 mais quase 1 dá menos de 2. Confere.

**Resposta:** 19/12 (ou 1 7/12).

**Exemplo 3 (fração de fração, em problema).** Ana gastou 1/4 do salário no aluguel e 1/3 do restante no mercado. Que fração do salário sobrou?

1. Depois do aluguel sobram 1 − 1/4 = 3/4.
2. Mercado: 1/3 de 3/4 = 1/3 × 3/4 = 1/4 do salário.
3. Gastos: 1/4 + 1/4 = 1/2. Sobra: 1 − 1/2 = 1/2.

**Resposta:** sobrou metade do salário. Cuidado: "1/3 do restante" não é 1/3 do salário.

**Exemplo 4 (divisão de decimais).** Um rolo tem 7,2 m de fita. Quantos pedaços de 0,08 m é possível cortar?

1. "Quantos cabem" é divisão: 7,2 ÷ 0,08.
2. Iguale as casas multiplicando os dois por 100: 720 ÷ 8.
3. 720 ÷ 8 = 90. Conferência: 90 × 0,08 = 7,20.

**Resposta:** 90 pedaços.

**Exemplo 5 (dízima periódica).** Escreva 1,2333… como fração.

1. x = 1,2333… Só o 3 se repete, e há um algarismo (o 2) antes do período.
2. 10x = 12,333… e 100x = 123,333…
3. 100x − 10x = 123,333… − 12,333… = 111, então 90x = 111.
4. x = 111/90 = 37/30. Conferência: 37 ÷ 30 = 1,2333…

**Resposta:** 37/30.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Somar numeradores e denominadores | 1/2 + 1/3 = 2/5 | Denominador comum: 3/6 + 2/6 = 5/6 |
| Aplicar a fração ao total quando ela é do "restante" | "1/3 do restante" = 1/3 do salário | Calcule primeiro o restante e depois a fração dele |
| Na divisão, inverter a fração errada | 5/6 ÷ 2/3 = 6/5 × 2/3 | Inverta só a segunda: 5/6 × 3/2 = 5/4 |
| Achar que mais casas decimais é maior | 0,405 > 0,45 | Iguale as casas: 0,405 < 0,450 |
| Alinhar decimais pela direita | 2,5 + 0,75 = 1,00 | Vírgula embaixo de vírgula: 2,50 + 0,75 = 3,25 |
| Errar as casas na multiplicação | 1,2 × 0,35 = 4,2 | São 1 + 2 = 3 casas: 0,420 |
| Dividir decimais sem igualar as casas | 7,2 ÷ 0,08 = 0,9 | 720 ÷ 8 = 90 (dividir por algo menor que 1 aumenta) |
| Simplificar dividindo só o numerador | 18/24 = 9/24 | Divida em cima e embaixo pelo mesmo número: 3/4 |
`,

  shortcut: `
**O atalho (comparar frações sem calcular o denominador comum).** Para comparar a/b e c/d, compare os "produtos cruzados" a × d e c × b: o lado do maior produto é a maior fração.

Exemplo: 7/9 ou 11/14? 7 × 14 = 98 e 11 × 9 = 99. Como 99 > 98, 11/14 > 7/9.

**Por que funciona.** Usando b × d como denominador comum, 7/9 = (7 × 14)/(9 × 14) e 11/14 = (11 × 9)/(14 × 9). Os denominadores ficam iguais, então basta comparar os numeradores, que são justamente os produtos cruzados.

**Quando não usar.**

- Com **denominadores negativos** o sinal inverte a comparação; deixe os denominadores positivos antes.
- Para comparar **três ou mais** frações, converter todas para decimal (ou para o MMC) costuma ser mais rápido do que comparar de duas em duas.
- Não confunda com "multiplicar em cruz" para **somar**: na soma o atalho não vale.
`,

  application: `
**A conta de luz.** Uma conta mostra consumo de 187 kWh, tarifa de R$ 0,82 por kWh e uma taxa fixa de R$ 12,50. Quanto se paga?

$$
187 \\times 0{,}82 = 153{,}34 \\qquad 153{,}34 + 12{,}50 = 165{,}84
$$

O valor é R$ 165,84. Na multiplicação, 187 × 82 = 15 334 e o resultado ganha 2 casas decimais (as da tarifa). Na soma, vírgula embaixo de vírgula.

Agora, uma pergunta de fração: se a geladeira responde por 2/11 do consumo, quantos kWh ela gastou? 2/11 de 187 = 187 ÷ 11 × 2 = 17 × 2 = 34 kWh, que custam 34 × 0,82 = R$ 27,88. É assim que se descobre quais aparelhos pesam mais na conta.
`,

  exercises: [
    {level: 'easy', lesson: 'frac', skill: 'fracao-parte-todo', kind: 'concept',
      q: 'Uma pizza foi cortada em 8 pedaços iguais e 3 foram comidos. Que fração da pizza sobrou?', a: '5/8',
      wrong: [['3/8', '3/8 é a parte comida. A pergunta é o que sobrou.'], ['5/3', 'O denominador é o total de pedaços (8), não os comidos.'], ['3/5', 'Essa razão compara comidos com sobrados; a fração da pizza usa o total, 8.']],
      steps: ['Sobraram 8 − 3 = 5 pedaços de 8.', 'Fração que sobrou: 5/8.']},
    {level: 'easy', lesson: 'frac', skill: 'numero-misto', kind: 'direct',
      q: 'Escreva 17/5 como número misto.', a: '3 inteiros e 2/5',
      wrong: [['3 inteiros e 5/2', 'O resto vai no numerador e o divisor no denominador: 2/5.'], ['2 inteiros e 3/5', '2 × 5 + 3 = 13, não 17. O quociente de 17 ÷ 5 é 3.'], ['5 inteiros e 2/3', 'Os papéis de 3 e 5 foram trocados.']],
      steps: ['17 ÷ 5 = 3, resto 2.', '17/5 = 3 + 2/5: 3 inteiros e 2/5.']},
    {level: 'easy', lesson: 'frac', skill: 'simplificacao', kind: 'direct',
      q: 'Simplifique 18/24 até a forma irredutível.', a: '3/4',
      wrong: [['2/3', 'É preciso dividir numerador e denominador pelo mesmo número; 18 ÷ 9 e 24 ÷ 12 mudam a fração.'], ['4/3', 'A fração foi invertida.'], ['9/4', 'Só o numerador foi dividido por 2; o denominador também precisa ser dividido.']],
      steps: ['MDC(18, 24) = 6.', '18 ÷ 6 = 3 e 24 ÷ 6 = 4: 18/24 = 3/4.']},
    {level: 'easy', lesson: 'fop', skill: 'soma-fracoes', kind: 'direct',
      q: 'Calcule 2/5 + 1/5.', a: '3/5',
      wrong: [['3/10', 'Os denominadores não se somam: quintos mais quintos continuam sendo quintos.'], ['2/25', 'Isso seria multiplicar as frações, não somar.'], ['1/5', 'Isso é a diferença, 2/5 − 1/5.']],
      steps: ['Mesmo denominador: some os numeradores.', '2/5 + 1/5 = 3/5.']},
    {level: 'easy', lesson: 'fop', skill: 'produto-fracoes', kind: 'direct',
      q: 'Calcule 2/3 × 3/4.', a: '1/2',
      wrong: [['5/7', 'Na multiplicação não se somam os termos: multiplique numerador por numerador e denominador por denominador.'], ['8/9', 'Isso é 2/3 × 4/3: a segunda fração foi invertida (como numa divisão).'], ['6/7', 'Os numeradores foram multiplicados, mas os denominadores foram somados.']],
      steps: ['2/3 × 3/4 = (2 × 3)/(3 × 4) = 6/12.', 'Simplificando: 6/12 = 1/2.']},
    {level: 'easy', lesson: 'dec', skill: 'fracao-para-decimal', kind: 'direct',
      q: 'Escreva 3/4 na forma decimal.', a: '0,75',
      wrong: [['3,4', 'A barra de fração não vira vírgula: 3/4 = 3 ÷ 4.'], ['0,34', 'Fração é divisão, não juntar os algarismos.'], ['1,33', 'Isso é 4 ÷ 3; a ordem é numerador ÷ denominador.']],
      steps: ['3/4 = 3 ÷ 4.', '3 ÷ 4 = 0,75 (ou 3/4 = 75/100).']},
    {level: 'easy', lesson: 'dec', skill: 'decimal-para-fracao', kind: 'direct',
      q: 'Escreva 0,125 como fração irredutível.', a: '1/8',
      wrong: [['125/100', 'São três casas decimais: o denominador é 1 000, não 100.'], ['1/125', 'A fração foi invertida.'], ['12/5', '0,125 é menor que 1; 12/5 = 2,4.']],
      steps: ['0,125 tem 3 casas: 125/1 000.', 'Dividindo por 125: 1/8.']},
    {level: 'easy', lesson: 'dop', skill: 'soma-decimais', kind: 'direct',
      q: 'Calcule 2,5 + 0,75.', a: '3,25',
      wrong: [['10', 'Leu 0,75 como 7,5. Alinhe vírgula embaixo de vírgula.'], ['2,575', 'Os números não se escrevem lado a lado; some casa a casa.'], ['3,2', 'Faltaram os 5 centésimos: 2,50 + 0,75 = 3,25.']],
      steps: ['Iguale as casas: 2,50 + 0,75.', 'Some com vírgula embaixo de vírgula: 3,25.']},
    {level: 'medium', lesson: 'fop', skill: 'subtracao-fracoes', kind: 'direct',
      q: 'Calcule 3/4 − 1/6.', a: '7/12',
      wrong: [['1', 'Numeradores e denominadores foram subtraídos separadamente: (3 − 1)/(6 − 4). Use denominador comum.'], ['1/6', 'O denominador virou 12, mas os numeradores não foram ajustados.'], ['2/3', 'Só a primeira fração foi ajustada: 1/6 = 2/12, não 1/12.']],
      steps: ['MMC(4, 6) = 12.', '3/4 = 9/12 e 1/6 = 2/12.', '9/12 − 2/12 = 7/12.']},
    {level: 'medium', lesson: 'fop', skill: 'divisao-fracoes', kind: 'direct',
      q: 'Calcule 5/6 ÷ 2/3.', a: '5/4',
      wrong: [['5/9', 'Multiplicou sem inverter a segunda fração.'], ['4/5', 'Inverteu a primeira fração em vez da segunda.'], ['9/5', 'Inverteu as duas frações.']],
      steps: ['Multiplique pelo inverso da segunda: 5/6 × 3/2.', '= 15/12 = 5/4.']},
    {level: 'medium', lesson: 'dop', skill: 'produto-decimais', kind: 'direct',
      q: 'Calcule 1,2 × 0,35.', a: '0,42',
      wrong: [['4,2', 'O produto tem 1 + 2 = 3 casas decimais, não 1.'], ['0,042', 'São 3 casas: 0,420, ou seja, 0,42.'], ['1,55', 'Isso é a soma 1,2 + 0,35.']],
      steps: ['12 × 35 = 420.', 'Casas decimais: 1 + 2 = 3, então 0,420 = 0,42.']},
    {level: 'medium', lesson: 'dop', skill: 'divisao-decimais', kind: 'direct',
      q: 'Calcule 7,2 ÷ 0,08.', a: '90',
      wrong: [['9', 'Ao igualar as casas, multiplique os dois por 100: 720 ÷ 8, não 72 ÷ 8.'], ['0,9', 'Dividir por um número menor que 1 aumenta o resultado.'], ['900', 'Multiplicou só o dividendo por 1 000.']],
      steps: ['Iguale as casas: 7,20 e 0,08 → multiplique por 100: 720 ÷ 8.', '720 ÷ 8 = 90.']},
    {level: 'medium', lesson: 'dop', skill: 'decimais-contexto', kind: 'context',
      q: 'Um litro de gasolina custa R$ 6,29. Quanto se paga por 35 litros?', a: 'R$ 220,15',
      wrong: [['R$ 22,015', 'A vírgula ficou no lugar errado: o produto tem 2 casas decimais.'], ['R$ 2 201,50', 'A vírgula ficou uma casa à direita.'], ['R$ 210,15', 'Faltou somar o "vai" das dezenas: 6 × 35 = 210 e 0,29 × 35 = 10,15, total 220,15.']],
      steps: ['629 × 35 = 22 015.', 'Duas casas decimais: 220,15.']},
    {level: 'medium', lesson: 'fop', skill: 'fracao-contexto', kind: 'context',
      q: 'Uma receita usa 3/4 de xícara de açúcar. Quanto açúcar é necessário para fazer duas receitas e meia?', a: '15/8 de xícara',
      wrong: [['3/2 de xícara', 'Isso é só para duas receitas; faltou a meia receita.'], ['15/4 de xícara', 'Duas e meia é 5/2: 5/2 × 3/4 = 15/8, não 15/4.'], ['9/4 de xícara', 'Isso são três receitas, não duas e meia.']],
      steps: ['Duas receitas e meia = 5/2 de receita.', '5/2 × 3/4 = 15/8 de xícara.'],
      note: '15/8 = 1 7/8: quase duas xícaras.'},
    {level: 'medium', lesson: 'dec', skill: 'comparacao-decimais', kind: 'concept',
      q: 'Coloque em ordem crescente: 0,5; 0,45; 0,405; 0,54.', a: '0,405 < 0,45 < 0,5 < 0,54',
      wrong: [['0,5 < 0,45 < 0,405 < 0,54', 'Mais algarismos não quer dizer número maior. Iguale as casas: 0,500; 0,450; 0,405; 0,540.'], ['0,45 < 0,405 < 0,5 < 0,54', '0,405 = 0,405 e 0,45 = 0,450: 405 milésimos é menos que 450.'], ['0,405 < 0,45 < 0,54 < 0,5', '0,5 = 0,50, que é menor que 0,54.']],
      steps: ['Com três casas: 0,500; 0,450; 0,405; 0,540.', 'Ordem: 0,405 < 0,450 < 0,500 < 0,540.']},
    {level: 'hard', lesson: 'fop', skill: 'fracao-do-restante', kind: 'multi-step',
      q: 'Paulo gastou 1/3 do salário com aluguel e 2/5 do que sobrou com comida. Sobraram R$ 1 200,00. Qual é o salário de Paulo?', a: 'R$ 3 000,00',
      wrong: [['R$ 4 500,00', 'Aplicou 2/5 ao salário inteiro. É 2/5 do que sobrou depois do aluguel.'], ['R$ 2 000,00', 'R$ 1 200 é 2/5 do salário, não 3/5.'], ['R$ 1 800,00', 'Isso é 1 200 ÷ 2/3; ainda faltava descontar a comida.']],
      steps: ['Depois do aluguel sobra 2/3 do salário.', 'Comida: 2/5 de 2/3 = 4/15. Sobra 2/3 − 4/15 = 10/15 − 4/15 = 6/15 = 2/5 do salário.', '2/5 do salário = 1 200, então o salário é 1 200 ÷ 2 × 5 = 3 000.']},
    {level: 'hard', lesson: 'dec', skill: 'dizima-periodica', kind: 'multi-step',
      q: 'Escreva a dízima 0,363636… como fração irredutível.', a: '4/11',
      wrong: [['9/25', 'Isso é 0,36 exato (36/100). A dízima continua para sempre.'], ['2/5', '36/90 = 2/5 seria para 0,4000…; o período 36 tem dois algarismos, então são dois 9.'], ['11/4', 'A fração foi invertida.']],
      steps: ['x = 0,3636…; o período tem 2 algarismos, então 100x = 36,3636…', '100x − x = 36, logo 99x = 36 e x = 36/99.', 'Simplificando por 9: 4/11.']},
    {level: 'hard', lesson: 'frac', skill: 'comparacao-fracoes', kind: 'concept',
      q: 'Qual é maior: 7/9 ou 11/14?', a: '11/14',
      wrong: [['7/9', 'Compare os produtos cruzados: 7 × 14 = 98 e 11 × 9 = 99.'], ['São iguais', 'Os produtos cruzados são 98 e 99: as frações são diferentes.'], ['Não dá para comparar sem calculadora', 'Dá: use denominador comum ou produtos cruzados.']],
      steps: ['Produtos cruzados: 7 × 14 = 98 e 11 × 9 = 99.', '99 > 98, então 11/14 > 7/9.']},
    {level: 'hard', lesson: 'dop', skill: 'expressao-fracao-decimal', kind: 'multi-step',
      q: 'Calcule (1/2 + 0,25) ÷ (1 − 3/8).', a: '6/5',
      wrong: [['2', 'O divisor é 1 − 3/8 = 5/8, não 3/8.'], ['5/6', 'A divisão foi feita ao contrário (divisor ÷ dividendo).'], ['15/32', 'Multiplicou os parênteses em vez de dividir.']],
      steps: ['1/2 + 0,25 = 0,5 + 0,25 = 0,75 = 3/4.', '1 − 3/8 = 5/8.', '3/4 ÷ 5/8 = 3/4 × 8/5 = 24/20 = 6/5.']},
    {level: 'hard', lesson: 'dop', skill: 'decimais-contexto', kind: 'context',
      q: 'Uma loja vende 3 cadernos por R$ 17,40 e outra vende 5 cadernos iguais por R$ 28,50. Quanto se economiza por caderno na loja mais barata?', a: 'R$ 0,10',
      wrong: [['R$ 11,10', 'Isso é a diferença entre os totais, que são de quantidades diferentes.'], ['R$ 1,00', 'Cuidado com as casas: 5,80 − 5,70 = 0,10.'], ['R$ 0,01', 'A diferença é de 10 centavos, não 1.']],
      steps: ['Primeira loja: 17,40 ÷ 3 = 5,80 por caderno.', 'Segunda loja: 28,50 ÷ 5 = 5,70 por caderno.', 'Economia: 5,80 − 5,70 = 0,10.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'fop', skill: 'fracao-contexto', kind: 'context',
      q: 'Num terreno, uma praça ocupa 3/8 da área e o estacionamento ocupa 1/4. O restante, 1 500 m², é jardim. Qual é a área total do terreno?', a: '4 000 m²',
      wrong: [['2 400 m²', 'Dividiu 1 500 pela fração ocupada (5/8); o jardim é a fração que sobra, 3/8.'], ['562,5 m²', 'Multiplicou 1 500 por 3/8 em vez de dividir.'], ['6 000 m²', 'Usou só o estacionamento (1/4) como se fosse a parte do jardim.'], ['3 000 m²', 'Não há motivo para dobrar: o jardim é 3/8 do total.']],
      steps: ['Ocupado: 3/8 + 1/4 = 3/8 + 2/8 = 5/8.', 'Jardim: 1 − 5/8 = 3/8 do terreno = 1 500 m².', 'Total: 1 500 ÷ 3 × 8 = 4 000 m².']},
    {style: 'vestibular', lesson: 'fop', skill: 'expressao-fracoes', kind: 'multi-step',
      q: 'O valor de (2/3 − 1/2) ÷ (1/4 + 1/6) é:', a: '2/5',
      wrong: [['5/2', 'A divisão foi feita na ordem inversa.'], ['5/72', 'Multiplicou os parênteses em vez de dividir.'], ['5/6', 'Somou 1/4 + 1/6 como 2/10, somando denominadores.'], ['12/5', 'No primeiro parêntese fez (2 − 1)/(3 − 2) = 1; use denominador comum.']],
      steps: ['2/3 − 1/2 = 4/6 − 3/6 = 1/6.', '1/4 + 1/6 = 3/12 + 2/12 = 5/12.', '1/6 ÷ 5/12 = 1/6 × 12/5 = 12/30 = 2/5.']},
    {style: 'concurso', lesson: 'dec', skill: 'fracao-decimal', kind: 'context',
      q: 'Um servidor digitou 0,15 de um relatório na segunda, 1/4 na terça e 0,35 na quarta. Que fração do relatório ainda falta digitar?', a: '1/4',
      wrong: [['3/4', '3/4 é o que já foi digitado.'], ['1/2', 'Faltou somar a parte de terça (1/4).'], ['3/5', 'Faltou somar a parte de quarta (0,35).'], ['7/20', '7/20 = 0,35 é só o que foi feito na quarta.']],
      steps: ['1/4 = 0,25.', 'Digitado: 0,15 + 0,25 + 0,35 = 0,75.', 'Falta: 1 − 0,75 = 0,25 = 1/4.']},
    {style: 'concurso', lesson: 'dop', skill: 'expressao-decimais', kind: 'multi-step',
      q: 'O valor de 0,2 × 0,3 + 0,4 ÷ 0,5 é:', a: '0,86',
      wrong: [['1,4', '0,2 × 0,3 = 0,06, não 0,6: são duas casas decimais.'], ['0,14', '0,4 ÷ 0,5 = 0,8, não 0,08.'], ['0,92', 'Somou antes de dividir: a divisão vem antes da soma.'], ['8,6', 'A vírgula foi deslocada; confira cada parcela.']],
      steps: ['0,2 × 0,3 = 0,06.', '0,4 ÷ 0,5 = 4 ÷ 5 = 0,8.', '0,06 + 0,8 = 0,86.']},
    {style: 'faculdade', lesson: 'dec', skill: 'dizima-periodica', kind: 'concept',
      q: 'Num programa, a soma 0,1 + 0,2 mostra 0,30000000000000004. Qual é a explicação?', a: '0,1 não tem representação finita em base 2, como 1/3 não tem em base 10',
      wrong: [['O computador arredonda toda soma para 17 casas', 'O erro não vem da soma, e sim de 0,1 e 0,2 já estarem guardados de forma aproximada.'], ['É um defeito do processador', 'É uma consequência matemática da base 2, igual em qualquer processador.'], ['0,1 + 0,2 não é 0,3', 'Na matemática exata, 1/10 + 2/10 = 3/10.'], ['O programa usou números inteiros', 'Com inteiros não haveria casas decimais.']],
      steps: ['Em base 2 só têm decimal finito as frações cujo denominador é potência de 2.', '0,1 = 1/10 tem o fator 5 no denominador, então vira uma dízima em base 2 e é guardado arredondado.', 'Os pequenos arredondamentos de 0,1 e 0,2 aparecem na soma.']},
  ],

  summary: `
- **Fração:** a/b = a ÷ b; b é o número de partes iguais e a, quantas foram tomadas. 17/5 = 3 2/5.
- **Equivalência:** multiplicar ou dividir em cima e embaixo pelo mesmo número. Dividir pelo MDC dá a irredutível.
- **Soma e subtração:** denominador comum (MMC); nunca some denominadores.
- **Multiplicação:** a/b × c/d = ac/bd ("de" = vezes). **Divisão:** multiplique pelo inverso da segunda.
- **Comparar:** denominador comum ou produtos cruzados (a × d contra c × b).
- **Decimal:** décimos, centésimos, milésimos. 0,125 = 125/1 000 = 1/8.
- **Fração → decimal:** divida. Finito só se o denominador irredutível tiver apenas os primos 2 e 5; senão, dízima.
- **Geratriz:** período sobre noves (0,3636… = 36/99 = 4/11).
- **Operações com decimais:** vírgula embaixo de vírgula na soma; somar as casas na multiplicação; igualar as casas na divisão.
`,

  cards: [
    ['O que diz o denominador de uma fração?', 'Em quantas partes iguais o inteiro foi dividido.'],
    ['Como escrever 17/5 como número misto?', '17 ÷ 5 = 3, resto 2: 3 inteiros e 2/5.'],
    ['Como somar 3/4 + 1/6?', 'Denominador comum 12: 9/12 + 2/12 = 11/12.'],
    ['Por que 1/2 + 1/2 não é 2/4?', 'Somar denominadores muda o tamanho dos pedaços. Meio mais meio é um inteiro: 2/2.'],
    ['Como dividir frações?', 'Multiplique a primeira pelo inverso da segunda: 5/6 ÷ 2/3 = 5/6 × 3/2.'],
    ['Quantas casas decimais tem 1,2 × 0,35?', '1 + 2 = 3 casas: 0,420.'],
    ['Como calcular 7,2 ÷ 0,08?', 'Iguale as casas: 720 ÷ 8 = 90.'],
    ['Quando uma fração tem decimal finito?', 'Quando o denominador irredutível só tem os primos 2 e 5.'],
    ['Fração geratriz de 0,777…', '7/9.'],
    ['Qual é maior: 0,45 ou 0,405?', '0,45 = 0,450, que é maior que 0,405.'],
  ],

  minitest: [
    {lesson: 'frac', skill: 'fracoes-equivalentes', kind: 'concept', q: 'Qual fração é equivalente a 2/3?', a: '10/15',
      wrong: [['3/2', 'Essa é a inversa de 2/3.'], ['4/5', 'Somar 2 em cima e embaixo muda a fração.'], ['2/6', 'Só o denominador foi multiplicado.'], ['5/6', 'Não há número que multiplique 2 e 3 para dar 5 e 6.']],
      steps: ['Multiplicando numerador e denominador por 5: 2/3 = 10/15.']},
    {lesson: 'fop', skill: 'soma-fracoes', kind: 'direct', q: 'Quanto é 1/2 + 1/3?', a: '5/6',
      wrong: [['2/5', 'Somou numeradores e denominadores.'], ['1/6', 'Isso é a diferença 1/2 − 1/3 (ou o produto).'], ['2/6', 'O denominador comum é 6, mas os numeradores viram 3 e 2.'], ['6/5', 'A fração foi invertida.']],
      steps: ['1/2 = 3/6 e 1/3 = 2/6.', '3/6 + 2/6 = 5/6.']},
    {lesson: 'dop', skill: 'produto-decimais', kind: 'direct', q: 'Quanto é 0,6 × 0,4?', a: '0,24',
      wrong: [['2,4', 'São 2 casas decimais, não 1.'], ['0,024', 'São 2 casas decimais, não 3.'], ['1', 'Isso é a soma 0,6 + 0,4.'], ['0,2', 'Isso é a diferença 0,6 − 0,4.']],
      steps: ['6 × 4 = 24.', 'Duas casas decimais: 0,24.']},
    {lesson: 'dec', skill: 'fracao-para-decimal', kind: 'direct', q: 'Quanto é 3/8 na forma decimal?', a: '0,375',
      wrong: [['0,38', 'Isso é um arredondamento; o valor exato é 0,375.'], ['2,6', 'Isso aproxima 8 ÷ 3; a ordem é 3 ÷ 8.'], ['0,83', 'Os algarismos foram invertidos.'], ['3,8', 'A barra de fração não vira vírgula.']],
      steps: ['3 ÷ 8 = 0,375 (3/8 = 375/1 000).']},
    {lesson: 'dop', skill: 'divisao-decimais', kind: 'direct', q: 'Quanto é 4,5 ÷ 0,15?', a: '30',
      wrong: [['3', 'Ao igualar as casas, é 450 ÷ 15, não 45 ÷ 15.'], ['0,3', 'Dividir por um número menor que 1 aumenta o resultado.'], ['300', 'Multiplicou só o dividendo por 1 000.'], ['0,675', 'Isso é o produto 4,5 × 0,15.']],
      steps: ['Multiplique os dois por 100: 450 ÷ 15.', '450 ÷ 15 = 30.']},
  ],
  review: 'questão 1 → seção 2.2; questão 2 → seção 2.3 e o exemplo 2; questões 3 e 5 → seção 2.6 e o exemplo 4; questão 4 → seção 2.5.',
};
