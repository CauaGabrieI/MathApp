// Pack de Matemática · Módulo 4 · Números inteiros, racionais e reais
export default {
  number: 4, id: 'math.m28', title: 'Números inteiros, racionais e reais', level: 'Nível 1 · Base',
  lessons: {int: 'math.m01.t02', sinal: 'math.m01.t11', conj: 'math.m01.t14'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- usar números negativos para representar dívidas, temperaturas, altitudes e andares abaixo do térreo;
- localizar e comparar inteiros na reta, achar o oposto e o módulo de um número;
- somar, subtrair, multiplicar e dividir inteiros pela regra de sinais, entendendo por que ela funciona;
- distinguir naturais, inteiros, racionais, irracionais e reais, e saber onde cada número mora;
- resolver expressões com negativos, parênteses e potências sem errar o sinal.

**Pré-requisitos.** Módulos 1 e 3 (operações com naturais, frações e decimais).

**Por que importa.**

- **Escola:** toda a álgebra (equações, funções, gráficos) usa números negativos.
- **ENEM:** saldos, temperaturas, fusos horários e variações (lucro e prejuízo) aparecem com frequência.
- **Vestibular:** erros de sinal são a causa número um de contas erradas em questões longas.
- **Concurso:** expressões com sinais e conjuntos numéricos são cobrados diretamente.
- **Faculdade:** os números reais são o "palco" de todo o cálculo; entender racionais e irracionais é o primeiro passo.
`,

  theory: `
## 2.1 Números inteiros e a reta

**Intuição.** Um termômetro marca 3 graus abaixo de zero: escrevemos −3 °C. Uma dívida de 50 reais é um saldo de −50. Os negativos medem "o que falta" ou "o que está abaixo" de uma referência.

**Definição.** O conjunto dos números inteiros é

$$
\\mathbb{Z} = \\{\\ldots, -3, -2, -1, 0, 1, 2, 3, \\ldots\\}
$$

**A reta numérica (figura a imaginar).** Uma linha horizontal com o 0 no meio, os positivos à direita e os negativos à esquerda, todos com o mesmo espaçamento. Quanto mais à direita, maior o número.

- **Comparar:** −5 < −1, porque −5 está mais à esquerda. Entre negativos, é maior o que está **mais perto do zero** (dever 1 real é melhor que dever 5).
- **Oposto (ou simétrico):** o número à mesma distância do zero, do outro lado. O oposto de −7 é 7; o oposto de 7 é −7. Um número somado ao seu oposto dá 0.
- **Módulo (valor absoluto):** a distância até o zero, sempre positiva ou zero: |−7| = 7 e |7| = 7.

## 2.2 Adição e subtração de inteiros

**Adição (pense em ganhos e perdas).**

- **Sinais iguais:** some os módulos e mantenha o sinal. (−4) + (−9) = −13: duas dívidas viram uma dívida maior.
- **Sinais diferentes:** subtraia os módulos e fique com o sinal do de maior módulo. (−3) + 8 = 5: a temperatura estava em −3 e subiu 8.

**Subtração = somar o oposto.**

$$
a - b = a + (-b)
$$

Então 5 − (−3) = 5 + 3 = 8. **Por que funciona.** Subtrair é desfazer uma soma: 5 − (−3) é o número que, somado a −3, dá 5. Esse número é 8, porque 8 + (−3) = 5. Na vida real: tirar uma dívida de 3 reais da sua conta aumenta o saldo em 3.

**Na reta:** somar um positivo é andar para a direita; somar um negativo é andar para a esquerda. Subtrair inverte o sentido.

## 2.3 Multiplicação e divisão: a regra de sinais

| Sinais dos fatores | Sinal do resultado |
| --- | --- |
| iguais (+ e +, ou − e −) | + |
| diferentes (+ e −) | − |

Exemplos: (−6) × 7 = −42; (−3) × (−4) = 12; (−36) ÷ (−4) = 9; 20 ÷ (−5) = −4. A divisão segue a mesma regra porque é a operação inversa da multiplicação.

**Por que "menos vezes menos dá mais".** Observe o padrão, mantendo o −3 e diminuindo o outro fator de 1 em 1:

$$
(-3) \\times 2 = -6,\\quad (-3) \\times 1 = -3,\\quad (-3) \\times 0 = 0,\\quad (-3) \\times (-1) = 3,\\quad (-3) \\times (-2) = 6
$$

A cada passo o resultado **aumenta 3**. Para o padrão continuar depois do zero, (−3) × (−1) precisa ser 3. Outra leitura: perder (sinal −) três dívidas de 4 reais (−4) melhora o saldo em 12.

**Muitos fatores.** Conte os sinais de menos: quantidade **par** → resultado positivo; **ímpar** → negativo. (−3) × (−2) × (−5) = −30.

**Potências de negativos.** O expoente diz quantos fatores negativos há: (−2)² = (−2) × (−2) = 4 e (−2)³ = −8. Atenção: −2² = −(2²) = −4, porque o expoente vale só para o 2 que está colado nele. O parêntese faz toda a diferença.

## 2.4 Números racionais

**Definição.** Racional é todo número que pode ser escrito como fração de inteiros, com denominador diferente de zero:

$$
\\mathbb{Q} = \\left\\{ \\frac{a}{b} \\;\\middle|\\; a, b \\in \\mathbb{Z},\\; b \\neq 0 \\right\\}
$$

São racionais: os inteiros (−5 = −5/1), as frações (−1/2), os decimais finitos (−0,25 = −1/4) e as dízimas periódicas (0,333… = 1/3). As operações com racionais negativos seguem a mesma regra de sinais: (−1/2) × (2/3) = −1/3.

**Comparar racionais negativos.** −1/2 = −0,5 e −1/3 ≈ −0,33: −1/3 está mais perto do zero, então −1/3 > −1/2.

**Densidade.** Entre dois racionais quaisquer sempre há outro: a média deles. Entre 1/3 e 1/2 está (1/3 + 1/2) ÷ 2 = 5/12. Por isso não existe "o próximo racional" depois de 0.

## 2.5 Irracionais e reais

**Irracional** é um número que **não** pode ser escrito como fração de inteiros. Na forma decimal, tem infinitas casas **sem período**. Exemplos: √2 = 1,41421356…, √7, π = 3,14159…

**Por que √2 não é fração.** Suponha que √2 = a/b, com a fração já irredutível. Elevando ao quadrado, a² = 2b², então a² é par, e por isso a é par: a = 2k. Daí 4k² = 2b², ou b² = 2k², e b também é par. Mas então a/b não era irredutível (dava para dividir por 2). A suposição leva a um absurdo, logo √2 é irracional.

Regra útil: a raiz quadrada de um natural que **não é quadrado perfeito** é irracional (√7 é, √16 = 4 não é).

**Os reais.** Racionais e irracionais juntos formam os **reais**, ℝ: todos os pontos da reta. Os conjuntos se encaixam:

$$
\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}
$$

Todo natural é inteiro, todo inteiro é racional, todo racional é real. Os irracionais são os reais que não são racionais.

## 2.6 Expressões com inteiros

A ordem das operações é a mesma do Módulo 1: parênteses, colchetes e chaves de dentro para fora; potências; multiplicação e divisão; adição e subtração. Dois cuidados a mais:

- Um sinal de menos antes do parêntese troca todos os sinais de dentro: −(4 − 9) = −4 + 9 = 5.
- Escreva o sinal junto com o número durante toda a conta: em −8 + 3 × (−2), primeiro 3 × (−2) = −6, depois −8 − 6 = −14.
`,

  examples: `
**Exemplo 1 (temperatura).** Às 5h a temperatura era −4 °C. Até as 14h subiu 11 °C e à noite caiu 9 °C. Qual a temperatura final?

1. Subir é somar: −4 + 11 = 7.
2. Cair é subtrair: 7 − 9 = −2.

**Resposta:** −2 °C.

**Exemplo 2 (regra de sinais em sequência).** Calcule (−2) × (−3) × (−1) × 5.

1. Há três fatores negativos (quantidade ímpar): o resultado é negativo.
2. Produto dos módulos: 2 × 3 × 1 × 5 = 30.

**Resposta:** −30.

**Exemplo 3 (expressão).** Calcule −3² + (−3)² − 2 × (−4).

1. Potências: −3² = −9 (o expoente vale só para o 3) e (−3)² = 9.
2. Multiplicação: 2 × (−4) = −8.
3. Fica −9 + 9 − (−8) = 0 + 8 = 8.

**Resposta:** 8.

**Exemplo 4 (comparar racionais).** Coloque em ordem crescente: −0,4; −1/2; −3/10; 0,1.

1. Em decimal: −0,4; −0,5; −0,3; 0,1.
2. Na reta, da esquerda para a direita: −0,5; −0,4; −0,3; 0,1.

**Resposta:** −1/2 < −0,4 < −3/10 < 0,1.

**Exemplo 5 (classificar números).** Classifique −6, 2/3, √9, √5, 0,1212… e π nos conjuntos.

1. −6: inteiro (logo racional e real), mas não natural.
2. 2/3 e 0,1212… (= 12/99 = 4/33): racionais.
3. √9 = 3: natural (e também inteiro, racional, real).
4. √5 e π: irracionais (5 não é quadrado perfeito; π tem casas infinitas sem período).

**Resposta:** naturais: √9; inteiros: √9 e −6; racionais: esses mais 2/3 e 0,1212…; irracionais: √5 e π; todos são reais.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Achar que −5 é maior que −1 | "5 é maior que 1, então −5 > −1" | Entre negativos, é maior o mais perto do zero: −1 > −5 |
| Esquecer que subtrair negativo é somar | 5 − (−3) = 2 | 5 − (−3) = 5 + 3 = 8 |
| Usar a regra de sinais da multiplicação na soma | (−4) + (−9) = 13 | Na soma, sinais iguais somam e mantêm o sinal: −13 |
| Confundir −2² com (−2)² | −2² = 4 | −2² = −4; só (−2)² = 4 |
| Errar o sinal com muitos fatores | (−3)(−2)(−5) = 30 | Três negativos (ímpar): −30 |
| Esquecer de trocar todos os sinais ao tirar parênteses | −(4 − 9) = −4 − 9 | −(4 − 9) = −4 + 9 = 5 |
| Achar que todo decimal infinito é irracional | "0,333… é irracional" | Dízima periódica é racional: 0,333… = 1/3 |
| Achar que toda raiz é irracional | "√16 é irracional" | √16 = 4. Só raízes de não quadrados perfeitos são irracionais |
`,

  shortcut: `
**O atalho.** Num produto ou quociente com muitos fatores, **ignore os sinais**, calcule com os módulos e, no fim, conte os sinais de menos: par → +, ímpar → −.

Exemplo: (−2) × 3 × (−4) ÷ (−6) → módulos: 2 × 3 × 4 ÷ 6 = 4; sinais de menos: três (ímpar) → −4.

**Por que funciona.** Cada par de negativos multiplicados dá positivo, então os pares "se cancelam". Se sobrar um negativo sem par, o resultado é negativo.

**Quando não usar.**

- **Em somas e subtrações** a contagem de sinais não vale: (−2) + (−3) = −5, embora haja dois negativos.
- **Em potências sem parênteses:** −2⁴ tem um sinal de menos fora da potência: vale −16, não 16.
- Se houver um **fator zero**, o resultado é 0 e o sinal não importa.
`,

  application: `
**Fusos horários.** O horário de Brasília é UTC−3 (3 horas atrás do horário de referência) e o de Tóquio é UTC+9. Quando são 20h em Brasília, que horas são em Tóquio?

A diferença entre os fusos é

$$
(+9) - (-3) = 9 + 3 = 12 \\text{ horas}
$$

Tóquio está 12 horas à frente: 20h + 12h = 32h, ou seja, 8h do dia seguinte. A conta é uma subtração de inteiros em que "tirar um negativo" vira soma. Do mesmo jeito, quem está em Tóquio às 8h de segunda e liga para Brasília encontra 20h de domingo: 8 − 12 = −4, e −4h é o mesmo que 20h do dia anterior.
`,

  exercises: [
    {level: 'easy', lesson: 'int', skill: 'inteiros-contexto', kind: 'context',
      q: 'Às 6h a temperatura era −3 °C. Até o meio-dia ela subiu 8 °C. Qual era a temperatura ao meio-dia?', a: '5 °C',
      wrong: [['−11 °C', 'Subir é somar 8: −3 + 8, não −3 − 8.'], ['11 °C', 'O ponto de partida é −3, não 3.'], ['−5 °C', 'O sinal é o do número de maior módulo (8, positivo).']],
      steps: ['Subir 8 graus: −3 + 8.', 'Sinais diferentes: 8 − 3 = 5, com o sinal do 8 (positivo).']},
    {level: 'easy', lesson: 'int', skill: 'oposto-modulo', kind: 'concept',
      q: 'Qual é o oposto de −7, e qual é o módulo de −7?', a: 'Oposto: 7; módulo: 7',
      wrong: [['Oposto: −7; módulo: −7', 'O oposto troca o sinal; e módulo é distância, nunca negativo.'], ['Oposto: 7; módulo: −7', 'Módulo é distância até o zero: |−7| = 7.'], ['Oposto: 1/7; módulo: 7', '1/7 seria o inverso (com sinal trocado). O oposto é o simétrico na reta: 7.']],
      steps: ['O oposto de −7 é o número do outro lado do zero, à mesma distância: 7.', 'O módulo é a distância até o zero: |−7| = 7.']},
    {level: 'easy', lesson: 'int', skill: 'comparacao-inteiros', kind: 'concept',
      q: 'Coloque em ordem crescente: 3, −5, 0, −1, 2.', a: '−5, −1, 0, 2, 3',
      wrong: [['−1, −5, 0, 2, 3', 'Entre negativos, é menor o que está mais longe do zero: −5 < −1.'], ['0, −1, 2, 3, −5', 'Os negativos são menores que o zero e vêm antes dele.'], ['3, 2, 0, −1, −5', 'Essa é a ordem decrescente.']],
      steps: ['Na reta, da esquerda para a direita: −5, −1, 0, 2, 3.']},
    {level: 'easy', lesson: 'sinal', skill: 'soma-inteiros', kind: 'direct',
      q: 'Calcule (−4) + (−9).', a: '−13',
      wrong: [['13', 'Na soma, sinais iguais: some os módulos e mantenha o sinal negativo.'], ['5', 'Com sinais iguais, os módulos se somam (4 + 9), não se subtraem.'], ['−5', 'Os módulos se somam: 4 + 9 = 13.']],
      steps: ['Sinais iguais: some os módulos, 4 + 9 = 13.', 'Mantenha o sinal: −13.']},
    {level: 'easy', lesson: 'sinal', skill: 'produto-inteiros', kind: 'direct',
      q: 'Calcule (−6) × 7.', a: '−42',
      wrong: [['42', 'Sinais diferentes na multiplicação dão resultado negativo.'], ['1', 'Isso é a soma −6 + 7.'], ['−13', 'Isso é −6 − 7; a conta pedida é multiplicação.']],
      steps: ['6 × 7 = 42.', 'Sinais diferentes: resultado negativo, −42.']},
    {level: 'easy', lesson: 'sinal', skill: 'divisao-inteiros', kind: 'direct',
      q: 'Calcule (−36) ÷ (−4).', a: '9',
      wrong: [['−9', 'Sinais iguais na divisão dão resultado positivo.'], ['−40', 'Isso é a soma (−36) + (−4).'], ['−32', 'Isso é (−36) − (−4).']],
      steps: ['36 ÷ 4 = 9.', 'Sinais iguais: positivo, 9.']},
    {level: 'easy', lesson: 'conj', skill: 'conjuntos-numericos', kind: 'concept',
      q: 'Qual é o menor conjunto numérico (o mais restrito) a que −0,25 pertence?', a: 'Racionais (ℚ)',
      wrong: [['Inteiros (ℤ)', '−0,25 não é inteiro: fica entre −1 e 0.'], ['Naturais (ℕ)', 'Naturais não são negativos nem têm casas decimais.'], ['Irracionais', '−0,25 = −1/4 é uma fração de inteiros, logo racional.']],
      steps: ['−0,25 = −25/100 = −1/4, uma fração de inteiros.', 'Não é inteiro, então o menor conjunto é ℚ.']},
    {level: 'easy', lesson: 'sinal', skill: 'subtracao-inteiros', kind: 'direct',
      q: 'Calcule 5 − (−3).', a: '8',
      wrong: [['2', 'Subtrair um negativo é somar o oposto: 5 + 3.'], ['−8', 'O resultado é positivo: 5 + 3.'], ['−2', 'Subtrair −3 é somar 3.']],
      steps: ['a − b = a + (−b): 5 − (−3) = 5 + 3.', '= 8.']},
    {level: 'medium', lesson: 'sinal', skill: 'potencia-negativos', kind: 'concept',
      q: 'Calcule −2² e (−2)².', a: '−2² = −4 e (−2)² = 4',
      wrong: [['Os dois valem 4', 'Sem parêntese, o expoente vale só para o 2: −2² = −(2 × 2) = −4.'], ['Os dois valem −4', 'Com parêntese, (−2) × (−2) = 4.'], ['−2² = 4 e (−2)² = −4', 'Os resultados estão trocados.']],
      steps: ['−2² = −(2²) = −4.', '(−2)² = (−2) × (−2) = 4.']},
    {level: 'medium', lesson: 'sinal', skill: 'produto-inteiros', kind: 'direct',
      q: 'Calcule (−3) × (−2) × (−5).', a: '−30',
      wrong: [['30', 'Há três fatores negativos (ímpar): o resultado é negativo.'], ['−10', 'Isso é a soma dos três números.'], ['−1', 'Não há motivo para dividir; multiplique os três.']],
      steps: ['Módulos: 3 × 2 × 5 = 30.', 'Três negativos: resultado negativo, −30.']},
    {level: 'medium', lesson: 'sinal', skill: 'expressao-inteiros', kind: 'multi-step',
      q: 'Calcule −8 + 3 × (−2) − (−10).', a: '−4',
      wrong: [['20', 'Fez a soma −8 + 3 antes da multiplicação.'], ['−24', 'Subtrair −10 é somar 10, não subtrair.'], ['8', '3 × (−2) = −6, não 6.']],
      steps: ['Multiplicação primeiro: 3 × (−2) = −6.', 'Fica −8 − 6 − (−10) = −8 − 6 + 10.', '= −14 + 10 = −4.']},
    {level: 'medium', lesson: 'int', skill: 'inteiros-contexto', kind: 'context',
      q: 'Uma conta bancária tinha saldo de −R$ 230,00. Foram depositados R$ 500,00 e depois pagos dois boletos de R$ 85,00 cada. Qual é o saldo?', a: 'R$ 100,00',
      wrong: [['R$ 560,00', 'O saldo inicial é negativo (−230), não 230.'], ['R$ 185,00', 'São dois boletos: 2 × 85 = 170.'], ['−R$ 100,00', 'Confira o sinal: −230 + 500 = 270, e 270 − 170 = 100.']],
      steps: ['−230 + 500 = 270.', 'Boletos: 2 × 85 = 170.', '270 − 170 = 100.']},
    {level: 'medium', lesson: 'conj', skill: 'irracionais', kind: 'concept',
      q: 'Qual destes números é irracional: √16, 0,333…, √7 ou −5/2?', a: '√7',
      wrong: [['√16', '√16 = 4, um inteiro.'], ['0,333…', 'É uma dízima periódica: 0,333… = 1/3, racional.'], ['−5/2', 'É uma fração de inteiros, logo racional.']],
      steps: ['7 não é quadrado perfeito, então √7 é irracional (decimal infinito sem período).', 'Os outros podem ser escritos como fração de inteiros.']},
    {level: 'medium', lesson: 'conj', skill: 'reta-numerica', kind: 'multi-step',
      q: 'Quantos números inteiros existem entre −3,5 e 2,1?', a: '6',
      wrong: [['5', 'O zero também é inteiro e deve ser contado.'], ['7', 'Nem −4 nem 3 estão entre −3,5 e 2,1.'], ['3', 'Os inteiros negativos −3, −2 e −1 também contam.']],
      steps: ['Os inteiros nesse trecho da reta são −3, −2, −1, 0, 1 e 2.', 'São 6.']},
    {level: 'medium', lesson: 'conj', skill: 'comparacao-racionais', kind: 'concept',
      q: 'Qual é maior: −1/2 ou −1/3?', a: '−1/3',
      wrong: [['−1/2', 'Entre negativos, é maior o mais perto do zero: −1/3 ≈ −0,33 está mais perto que −0,5.'], ['São iguais', '−1/2 = −0,5 e −1/3 ≈ −0,33 são diferentes.'], ['Não dá para comparar', 'Dá: passe para decimal ou para denominador comum (−3/6 e −2/6).']],
      steps: ['−1/2 = −3/6 e −1/3 = −2/6.', '−2/6 está mais perto do zero, então −1/3 > −1/2.']},
    {level: 'hard', lesson: 'sinal', skill: 'expressao-inteiros', kind: 'multi-step',
      q: 'Calcule [(−2)³ − (−3)²] ÷ (−17).', a: '1',
      wrong: [['−1', 'Os sinais estão certos dentro do colchete (−17), e −17 ÷ (−17) é positivo.'], ['−1/17', '(−3)² = 9, positivo; o colchete vale −8 − 9 = −17.'], ['1/17', '(−2)³ = −8, negativo (expoente ímpar).']],
      steps: ['(−2)³ = −8 e (−3)² = 9.', 'Colchete: −8 − 9 = −17.', '−17 ÷ (−17) = 1.']},
    {level: 'hard', lesson: 'conj', skill: 'irracionais', kind: 'interpretation',
      q: 'Na prova de que √2 é irracional, supõe-se que √2 = a/b, com a fração irredutível. A que contradição se chega?', a: 'a e b seriam ambos pares, e a fração não seria irredutível',
      wrong: [['b seria zero', 'O raciocínio não leva a b = 0; leva a a e b pares.'], ['a seria negativo', 'O sinal de a não entra na prova.'], ['√2 seria maior que 2', 'A prova não compara tamanhos; ela mostra que a e b teriam o fator 2 em comum.']],
      steps: ['De √2 = a/b vem a² = 2b², então a² é par e a é par: a = 2k.', 'Então 4k² = 2b², ou b² = 2k², e b também é par.', 'Com a e b pares, a/b não era irredutível: contradição.']},
    {level: 'hard', lesson: 'int', skill: 'inteiros-contexto', kind: 'context',
      q: 'A temperatura de uma câmara fria cai 3 °C por hora, a partir de 12 °C. Depois de quantas horas ela chega a −9 °C?', a: '7 horas',
      wrong: [['1 hora', 'A queda total é de 12 até −9, ou seja, 21 graus, não 3.'], ['3 horas', 'Isso só levaria a 3 °C.'], ['21 horas', '21 é a queda total em graus; a câmara cai 3 graus por hora.']],
      steps: ['Variação: −9 − 12 = −21, uma queda de 21 °C.', '21 ÷ 3 = 7 horas.']},
    {level: 'hard', lesson: 'sinal', skill: 'regra-sinais', kind: 'interpretation',
      q: 'Sabendo que a < 0 e b > 0, qual destas expressões é sempre negativa: a + b, b − a, a × b, a² ou −a?', app: 'Se a < 0 e b > 0, qual destas expressões é sempre negativa?', a: 'a × b',
      wrong: [['a + b', 'Depende: com a = −1 e b = 5, a + b = 4.'], ['b − a', 'b − a = b + |a|, sempre positivo.'], ['a²', 'Um quadrado nunca é negativo.'], ['−a', 'O oposto de um negativo é positivo.']],
      steps: ['Um negativo vezes um positivo é sempre negativo: a × b < 0.', 'As outras são positivas ou dependem dos valores.']},
    {level: 'hard', lesson: 'sinal', skill: 'modulo-expressao', kind: 'multi-step',
      q: 'Calcule |−7| − |3 − 10| + |−2| × (−3).', a: '−6',
      wrong: [['6', 'O último termo é 2 × (−3) = −6, negativo.'], ['8', '|3 − 10| = |−7| = 7, positivo.'], ['0', 'Faltou somar o termo |−2| × (−3).']],
      steps: ['|−7| = 7; |3 − 10| = |−7| = 7; |−2| = 2.', 'Fica 7 − 7 + 2 × (−3).', '= 0 − 6 = −6.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'int', skill: 'media-inteiros', kind: 'context',
      q: 'As temperaturas mínimas de uma cidade durante uma semana foram −2, 1, −4, 0, 3, −1 e −4 °C. Qual foi a média das mínimas da semana?', a: '−1 °C',
      wrong: [['1 °C', 'A soma das temperaturas é negativa (−7), então a média também é.'], ['−7 °C', '−7 é a soma; falta dividir pelos 7 dias.'], ['−4 °C', '−4 é a temperatura mais frequente (a moda), não a média.'], ['3 °C', '3 °C é a maior mínima da semana.']],
      steps: ['Soma: −2 + 1 − 4 + 0 + 3 − 1 − 4 = −7.', 'Média: −7 ÷ 7 = −1.']},
    {style: 'vestibular', lesson: 'sinal', skill: 'valor-numerico', kind: 'multi-step',
      q: 'Se x = −2 e y = 3, o valor de x² − 2xy + y³ é:', a: '43',
      wrong: [['19', '−2xy = −2 × (−2) × 3 = +12, não −12.'], ['35', 'x² = (−2)² = 4, não −4.'], ['25', 'y³ = 27, não 9.'], ['31', 'Faltou o termo −2xy = 12.']],
      steps: ['x² = 4.', '−2xy = −2 × (−2) × 3 = 12.', 'y³ = 27.', '4 + 12 + 27 = 43.']},
    {style: 'concurso', lesson: 'int', skill: 'inteiros-contexto', kind: 'context',
      q: 'Um elevador estava no 3º andar, desceu 5 andares, subiu 2 e desceu 4. Considerando o térreo como andar 0, em que andar ele parou?', a: 'No andar −4 (4º subsolo)',
      wrong: [['No andar 4', 'O resultado é negativo: 3 − 5 + 2 − 4 = −4.'], ['No andar −2', 'Faltou a última descida de 4 andares... confira: 3 − 5 + 2 = 0 e 0 − 4 = −4.'], ['No andar 14', 'Somou todos os movimentos sem considerar descidas.'], ['No térreo', 'Depois de voltar ao térreo, ainda desceu 4 andares.']],
      steps: ['3 − 5 = −2.', '−2 + 2 = 0.', '0 − 4 = −4.']},
    {style: 'concurso', lesson: 'sinal', skill: 'potencia-negativos', kind: 'direct',
      q: 'O valor de (−1)¹⁰⁰ + (−1)¹⁰¹ + (−1)¹⁰² é:', a: '1',
      wrong: [['3', '(−1)¹⁰¹ tem expoente ímpar e vale −1.'], ['−1', 'Expoentes pares dão +1: são dois +1 e um −1.'], ['−3', 'Só o expoente ímpar dá −1.'], ['0', '1 − 1 + 1 = 1.']],
      steps: ['Expoente par: (−1)¹⁰⁰ = 1 e (−1)¹⁰² = 1.', 'Expoente ímpar: (−1)¹⁰¹ = −1.', '1 − 1 + 1 = 1.']},
    {style: 'faculdade', lesson: 'conj', skill: 'densidade-reais', kind: 'concept',
      q: 'Qual destas afirmações é verdadeira?', a: 'Entre dois racionais diferentes sempre existe outro racional',
      wrong: [['Todo número real é racional', '√2 e π são reais e não são racionais.'], ['A soma de dois irracionais é sempre irracional', '√2 + (−√2) = 0, que é racional.'], ['Entre 0 e 1 há uma quantidade finita de racionais', 'Há infinitos: 1/2, 1/3, 1/4…'], ['√2 × √2 é irracional', '√2 × √2 = 2, racional.']],
      steps: ['Dados dois racionais p < q, a média (p + q)/2 é racional e está entre eles.', 'As outras afirmações têm contraexemplos.']},
  ],

  summary: `
- **Inteiros:** ℤ = {…, −2, −1, 0, 1, 2, …}. Na reta, mais à direita é maior; entre negativos, maior é o mais perto do zero.
- **Oposto:** troca o sinal (−7 ↔ 7). **Módulo:** distância até o zero, |−7| = 7.
- **Soma:** sinais iguais → some e mantenha o sinal; diferentes → subtraia e fique com o sinal do maior módulo.
- **Subtração:** a − b = a + (−b). 5 − (−3) = 8.
- **Multiplicação e divisão:** sinais iguais → +; diferentes → −. Muitos fatores: número ímpar de negativos → −.
- **Potências:** (−2)² = 4, (−2)³ = −8, mas −2² = −4.
- **Racionais (ℚ):** frações de inteiros; incluem decimais finitos e dízimas periódicas. Entre dois racionais sempre há outro.
- **Irracionais:** decimais infinitos sem período (√2, √7, π). **Reais (ℝ):** racionais e irracionais, todos os pontos da reta.
- **Inclusões:** ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.
`,

  cards: [
    ['Qual é maior: −5 ou −1?', '−1, porque está mais perto do zero.'],
    ['O que é o módulo de um número?', 'A distância dele até o zero; nunca é negativo. |−7| = 7.'],
    ['Quanto é 5 − (−3)?', '8: subtrair um negativo é somar o oposto.'],
    ['Regra de sinais da multiplicação', 'Sinais iguais → positivo; sinais diferentes → negativo.'],
    ['Por que (−3) × (−1) = 3?', 'No padrão (−3)×2 = −6, (−3)×1 = −3, (−3)×0 = 0, o resultado sobe 3 a cada passo; o próximo é 3.'],
    ['Quanto valem −2² e (−2)²?', '−2² = −4 e (−2)² = 4.'],
    ['Sinal de um produto com 5 fatores negativos', 'Negativo: quantidade ímpar de negativos.'],
    ['0,333… é racional ou irracional?', 'Racional: 0,333… = 1/3 (dízima periódica).'],
    ['O que é um número irracional?', 'Um número que não é fração de inteiros: decimal infinito sem período, como √2 e π.'],
    ['Como os conjuntos numéricos se encaixam?', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.'],
  ],

  minitest: [
    {lesson: 'sinal', skill: 'soma-inteiros', kind: 'direct', q: 'Quanto é (−5) + 8?', a: '3',
      wrong: [['−13', 'Os sinais são diferentes: subtraia os módulos.'], ['13', 'Sinais diferentes não somam os módulos.'], ['−3', 'O sinal é o do 8, que tem maior módulo.'], ['−40', 'Isso é o produto.']],
      steps: ['8 − 5 = 3, com o sinal do 8 (positivo).']},
    {lesson: 'sinal', skill: 'produto-inteiros', kind: 'direct', q: 'Quanto é (−3) × (−4)?', a: '12',
      wrong: [['−12', 'Sinais iguais na multiplicação dão positivo.'], ['7', 'Isso seria 3 + 4, sem sinais.'], ['−7', 'Isso é a soma (−3) + (−4).'], ['1', 'Isso é (−3) − (−4).']],
      steps: ['3 × 4 = 12; sinais iguais → +12.']},
    {lesson: 'sinal', skill: 'subtracao-inteiros', kind: 'direct', q: 'Quanto é −10 − (−4)?', a: '−6',
      wrong: [['−14', 'Subtrair −4 é somar 4.'], ['6', '−10 + 4 é negativo.'], ['14', 'O primeiro número é −10, não 10.'], ['40', 'Isso é o produto.']],
      steps: ['−10 − (−4) = −10 + 4 = −6.']},
    {lesson: 'conj', skill: 'irracionais', kind: 'concept', q: 'Qual destes números é irracional?', a: 'π',
      wrong: [['3,14', 'É um decimal finito (314/100), uma aproximação de π.'], ['22/7', 'É uma fração de inteiros, outra aproximação de π.'], ['√9', '√9 = 3.'], ['−0,5', '−0,5 = −1/2, racional.']],
      steps: ['π tem infinitas casas decimais sem período, então não é fração de inteiros.']},
    {lesson: 'sinal', skill: 'potencia-negativos', kind: 'direct', q: 'Quanto é (−2)³?', a: '−8',
      wrong: [['8', 'Expoente ímpar com base negativa dá resultado negativo.'], ['−6', 'Potência não é multiplicar base pelo expoente.'], ['6', 'Potência não é base vezes expoente, e o sinal é negativo.'], ['−9', 'A base é −2, não −3.']],
      steps: ['(−2) × (−2) × (−2) = 4 × (−2) = −8.']},
  ],
  review: 'questões 1 e 3 → seção 2.2 e o exemplo 1; questões 2 e 5 → seção 2.3 e o exemplo 3; questão 4 → seção 2.5 e o exemplo 5.',
};
