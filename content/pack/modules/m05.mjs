// Pack de Matemática · Módulo 5 · Potenciação, radiciação e notação científica
export default {
  number: 5, id: 'math.m04', title: 'Potenciação, radiciação e notação científica', level: 'Nível 1 · Base',
  lessons: {pot: 'math.m04.t01', dez: 'math.m04.t02', cient: 'math.m04.t03', grand: 'math.m04.t04', raiz: 'math.m04.t05', simp: 'math.m04.t06', rac: 'math.m04.t07', fexp: 'math.m04.t08'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- calcular potências com expoente natural, zero, negativo e fracionário;
- usar as propriedades das potências para simplificar contas sem calcular números enormes;
- escrever números muito grandes ou muito pequenos em notação científica e estimar ordens de grandeza;
- calcular raízes quadradas e cúbicas, simplificar radicais e racionalizar denominadores simples;
- passar de raiz para potência de expoente fracionário e vice-versa.

**Pré-requisitos.** Módulos 2, 3 e 4: fatoração em primos, frações e regra de sinais.

**Por que importa.**

- **Escola:** potências e raízes aparecem em áreas, volumes, Pitágoras, equações do 2º grau e funções exponenciais.
- **ENEM:** notação científica e ordem de grandeza aparecem em questões de astronomia, biologia (células, vírus), dados de internet e economia.
- **Vestibular:** simplificar expressões com potências e radicais é uma etapa de muitas questões.
- **Concurso:** propriedades das potências e racionalização são cobradas diretamente.
- **Faculdade:** física, química e computação escrevem quase tudo em notação científica; expoentes fracionários são a base de derivadas e integrais de potências.
`,

  theory: `
## 2.1 Potência com expoente natural

**Intuição.** Multiplicar um número por ele mesmo várias vezes: 3 × 3 × 3 × 3 = 3⁴ = 81.

**Nomes.** Em aⁿ, a é a **base** (o fator que se repete) e n é o **expoente** (quantas vezes ele aparece). Lê-se "a elevado a n". a² é "a ao quadrado" (área de um quadrado de lado a) e a³ é "a ao cubo" (volume de um cubo de aresta a).

**Casos especiais.** a¹ = a. Base negativa: expoente par dá positivo e ímpar dá negativo, (−2)⁴ = 16 e (−2)³ = −8 (Módulo 4).

## 2.2 Propriedades

$$
a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{m \\cdot n}
$$

$$
(a \\cdot b)^n = a^n \\cdot b^n \\qquad \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}
$$

**Por que valem.** 2³ · 2² = (2 · 2 · 2) · (2 · 2): são 3 + 2 = 5 fatores 2, ou seja, 2⁵. Na divisão, 2⁵ ÷ 2³: três fatores de cima cancelam com os três de baixo e sobram 2. Em (2³)² há duas vezes o bloco 2 · 2 · 2: são 3 × 2 = 6 fatores.

**Expoente zero.** Pela regra da divisão, a³ ÷ a³ = a⁰; mas qualquer número (não nulo) dividido por ele mesmo dá 1. Por isso

$$
a^0 = 1 \\quad (a \\neq 0)
$$

**Expoente negativo.** Pela mesma regra, a² ÷ a⁵ = a⁻³; e também a² ÷ a⁵ = 1/a³ (sobram três fatores embaixo). Então

$$
a^{-n} = \\frac{1}{a^n} \\qquad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{n}
$$

Exemplo: 2⁻³ = 1/8; (2/3)⁻² = (3/2)² = 9/4. Expoente negativo **não** deixa o número negativo: ele "manda para o outro lado da fração".

**Cuidado.** Não existe propriedade para a soma: 2³ + 2² = 8 + 4 = 12, que não é 2⁵ = 32.

## 2.3 Potências de dez e notação científica

**Potências de dez.** 10ⁿ é 1 seguido de n zeros (10⁴ = 10 000); 10⁻ⁿ tem n casas decimais (10⁻³ = 0,001). Multiplicar por 10ⁿ desloca a vírgula n casas para a direita; por 10⁻ⁿ, para a esquerda.

**Notação científica.** Todo número positivo pode ser escrito como

$$
a \\times 10^n, \\qquad 1 \\leq a < 10, \\quad n \\text{ inteiro}
$$

- 384 000 = 3,84 × 10⁵ (a vírgula andou 5 casas para a esquerda, então o expoente é +5).
- 0,000 07 = 7 × 10⁻⁵ (a vírgula andou 5 casas para a direita, expoente −5).

**Contas em notação científica.** Multiplique (ou divida) as mantissas e some (ou subtraia) os expoentes; depois ajuste para que a mantissa fique entre 1 e 10:

$$
(3 \\times 10^4) \\times (5 \\times 10^{-7}) = 15 \\times 10^{-3} = 1{,}5 \\times 10^{-2}
$$

**Por que usar.** O número de algarismos de 0,000 000 001 não ajuda a ler o tamanho; 10⁻⁹ diz na hora. Calculadoras e planilhas mostram isso como 1E-9.

## 2.4 Ordem de grandeza

A **ordem de grandeza** de um número é a potência de 10 mais próxima dele. Escreva o número em notação científica, a × 10ⁿ:

- se a < 3,16 (que é aproximadamente √10), a ordem de grandeza é 10ⁿ;
- se a ≥ 3,16, é 10ⁿ⁺¹.

Exemplo: 2,4 × 10⁶ tem ordem 10⁶; 7 × 10⁶ tem ordem 10⁷. **Por que 3,16?** Na escala de potências de 10, o ponto do meio entre 10ⁿ e 10ⁿ⁺¹ é 10ⁿ⁺⁰'⁵ = √10 × 10ⁿ ≈ 3,16 × 10ⁿ. Ordem de grandeza serve para estimativas rápidas: "quantos grãos de arroz cabem num pacote?" pede só a potência de 10 certa.

## 2.5 Raízes

**Raiz quadrada.** √a é o número **não negativo** que, elevado ao quadrado, dá a: √49 = 7, porque 7² = 49. Só existe raiz quadrada real de números maiores ou iguais a zero. Atenção: x² = 49 tem duas soluções (7 e −7), mas o símbolo √49 vale só 7.

**Raiz cúbica.** ∛a é o número cujo cubo é a: ∛125 = 5 e ∛(−8) = −2 (raiz de índice ímpar aceita negativos).

**Raiz n-ésima.** Em ⁿ√a, n é o **índice** e a é o **radicando**. ⁿ√a = b significa bⁿ = a.

**Estimar.** √50 fica entre 7 (√49) e 8 (√64), bem perto de 7: √50 ≈ 7,07.

## 2.6 Simplificar radicais

Use a fatoração e a propriedade √(a · b) = √a · √b: tire da raiz os fatores que formam quadrados.

$$
\\sqrt{72} = \\sqrt{2^3 \\cdot 3^2} = \\sqrt{2^2 \\cdot 3^2 \\cdot 2} = 2 \\cdot 3 \\cdot \\sqrt{2} = 6\\sqrt{2}
$$

**Somar radicais.** Só se somam radicais **semelhantes** (mesmo índice e mesmo radicando), como termos semelhantes: 3√2 + 5√2 = 8√2. Às vezes é preciso simplificar antes: √12 + √27 = 2√3 + 3√3 = 5√3. Mas √2 + √3 **não** é √5.

**Multiplicar e dividir.** √a · √b = √(ab) e √a ÷ √b = √(a/b), para a, b ≥ 0: √3 · √12 = √36 = 6.

## 2.7 Racionalização

**Racionalizar** é tirar a raiz do denominador, multiplicando em cima e embaixo pelo mesmo número (isso não muda a fração).

- Denominador √a: multiplique por √a. 6/√3 = 6√3/3 = 2√3.
- Denominador a + √b ou a − √b: multiplique pelo **conjugado** (troque o sinal do meio). Como (a + √b)(a − √b) = a² − b, a raiz some:

$$
\\frac{1}{\\sqrt{3} + 1} \\cdot \\frac{\\sqrt{3} - 1}{\\sqrt{3} - 1} = \\frac{\\sqrt{3} - 1}{3 - 1} = \\frac{\\sqrt{3} - 1}{2}
$$

**Por que racionalizar.** Fica mais fácil estimar e comparar: 2√3 ≈ 3,46 é mais claro que 6/√3.

## 2.8 Expoente fracionário

$$
a^{\\frac{m}{n}} = \\sqrt[n]{a^m} \\qquad (a > 0)
$$

**Por que essa definição.** Queremos que as propriedades continuem valendo. Se 9^(1/2) existe, então (9^(1/2))² = 9^(1/2 · 2) = 9¹ = 9. O número positivo cujo quadrado é 9 é √9 = 3. Assim, 9^(1/2) = √9 = 3 e 8^(2/3) = (∛8)² = 2² = 4. Com expoente negativo: 16^(−1/2) = 1/√16 = 1/4.

Dica: em a^(m/n), é mais fácil tirar a raiz primeiro e depois elevar: 27^(2/3) = (∛27)² = 3² = 9.
`,

  examples: `
**Exemplo 1 (propriedades).** Simplifique (2³ · 2⁻⁵)² ÷ 2⁻⁶ e calcule.

1. Dentro do parêntese: 2³ · 2⁻⁵ = 2⁻².
2. Potência de potência: (2⁻²)² = 2⁻⁴.
3. Divisão: 2⁻⁴ ÷ 2⁻⁶ = 2⁻⁴⁻⁽⁻⁶⁾ = 2².
4. 2² = 4.

**Resposta:** 4.

**Exemplo 2 (notação científica).** A distância média da Terra à Lua é de cerca de 384 000 km e a luz percorre cerca de 300 000 km por segundo. Quanto tempo a luz leva da Lua à Terra?

1. 384 000 = 3,84 × 10⁵ e 300 000 = 3 × 10⁵.
2. Tempo = distância ÷ velocidade = (3,84 × 10⁵) ÷ (3 × 10⁵).
3. Mantissas: 3,84 ÷ 3 = 1,28. Expoentes: 10⁵⁻⁵ = 10⁰ = 1.

**Resposta:** cerca de 1,28 segundo.

**Exemplo 3 (ordem de grandeza).** Um coração bate cerca de 70 vezes por minuto. Qual a ordem de grandeza do número de batidas em um ano?

1. Batidas por ano: 70 × 60 × 24 × 365.
2. 70 × 60 = 4 200; × 24 = 100 800; × 365 = 36 792 000.
3. Em notação científica: 3,68 × 10⁷.
4. Como 3,68 ≥ 3,16, a ordem de grandeza é 10⁸.

**Resposta:** 10⁸ batidas por ano.

**Exemplo 4 (radicais).** Calcule √50 + √18 − √8.

1. √50 = √(25 · 2) = 5√2.
2. √18 = √(9 · 2) = 3√2.
3. √8 = √(4 · 2) = 2√2.
4. 5√2 + 3√2 − 2√2 = 6√2.

**Resposta:** 6√2 (aproximadamente 8,49).

**Exemplo 5 (expoente fracionário).** Calcule 32^(3/5) + 81^(−1/4).

1. 32^(3/5) = (⁵√32)³ = 2³ = 8.
2. 81^(−1/4) = 1/⁴√81 = 1/3.
3. 8 + 1/3 = 25/3.

**Resposta:** 25/3.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Multiplicar base pelo expoente | 3⁴ = 12 | 3⁴ = 3 · 3 · 3 · 3 = 81 |
| Multiplicar expoentes num produto de mesma base | 2³ · 2² = 2⁶ | Some os expoentes: 2⁵ |
| Achar que expoente negativo dá número negativo | 2⁻³ = −8 | 2⁻³ = 1/2³ = 1/8 |
| Achar que a⁰ = 0 | 7⁰ = 0 | 7⁰ = 1 |
| Somar potências como se multiplicasse | 2³ + 2² = 2⁵ | 8 + 4 = 12 |
| Somar radicais diferentes | √2 + √3 = √5 | Só se somam radicais semelhantes; √2 + √3 ≈ 3,15 |
| Raiz da soma = soma das raízes | √(9 + 16) = 3 + 4 = 7 | √25 = 5 |
| Mantissa fora do intervalo | 45 × 10³ é notação científica | Ajuste: 4,5 × 10⁴ |
`,

  shortcut: `
**O atalho (expoentes iguais).** Quando duas potências têm o **mesmo expoente**, junte as bases: aⁿ · bⁿ = (a · b)ⁿ.

Exemplo clássico: 5⁸ × 2⁸ = (5 × 2)⁸ = 10⁸ = 100 000 000, sem calcular 390 625 × 256. E 2¹⁰ × 5⁷ = 2³ × (2⁷ × 5⁷) = 8 × 10⁷.

**Por que funciona.** (a · b)ⁿ é o produto de n fatores (a · b); reorganizando (comutativa e associativa), ficam n fatores a e n fatores b: aⁿ · bⁿ.

**Quando não usar.**

- Com **expoentes diferentes** não junte direto: separe antes o que sobra, como em 2¹⁰ × 5⁷.
- **Na soma não vale:** 3² + 4² = 25, mas (3 + 4)² = 49.
- Com **raízes de negativos** e índice par a regra √a · √b = √(ab) falha (os números nem são reais); use-a só com radicandos não negativos.
`,

  application: `
**Quanto ocupa um filme no celular.** Um vídeo em alta definição gasta cerca de 5 megabits por segundo. Quanto espaço ocupa um filme de 2 horas?

Os prefixos são potências de 10: mega = 10⁶. Um byte tem 8 bits.

$$
5 \\times 10^6 \\ \\tfrac{\\text{bits}}{\\text{s}} \\times 7\\,200 \\ \\text{s} = 3{,}6 \\times 10^{10} \\ \\text{bits}
$$

Em bytes: 3,6 × 10¹⁰ ÷ 8 = 4,5 × 10⁹ bytes, ou 4,5 gigabytes (giga = 10⁹). Um celular com 128 gigabytes livres guarda cerca de 128 ÷ 4,5 ≈ 28 filmes. Sem notação científica, a conta teria números com dez algarismos; com ela, bastam mantissas simples e somas de expoentes.
`,

  exercises: [
    {level: 'easy', lesson: 'pot', skill: 'potenciacao', kind: 'direct',
      q: 'Calcule 3⁴.', a: '81',
      wrong: [['12', 'Potência não é base vezes expoente: 3⁴ = 3 · 3 · 3 · 3.'], ['64', 'Isso é 4³; a base é 3 e o expoente é 4.'], ['27', '27 = 3³; faltou um fator 3.']],
      steps: ['3⁴ = 3 · 3 · 3 · 3.', '9 · 9 = 81.']},
    {level: 'easy', lesson: 'pot', skill: 'propriedades-potencias', kind: 'direct',
      q: 'Escreva 2⁵ · 2³ como uma única potência.', a: '2⁸',
      wrong: [['2¹⁵', 'Na multiplicação de mesma base, os expoentes se somam (5 + 3), não se multiplicam.'], ['4⁸', 'A base continua 2; só os expoentes mudam.'], ['2²', '2² seria a divisão 2⁵ ÷ 2³.']],
      steps: ['Mesma base na multiplicação: some os expoentes.', '2⁵ · 2³ = 2⁵⁺³ = 2⁸.']},
    {level: 'easy', lesson: 'pot', skill: 'expoente-negativo', kind: 'direct',
      q: 'Quanto vale 2⁻³?', a: '1/8',
      wrong: [['−8', 'Expoente negativo não deixa o número negativo: indica o inverso.'], ['−6', 'Não se multiplica a base pelo expoente.'], ['8', 'Faltou inverter: 2⁻³ = 1/2³.']],
      steps: ['a⁻ⁿ = 1/aⁿ.', '2⁻³ = 1/2³ = 1/8.']},
    {level: 'easy', lesson: 'pot', skill: 'expoente-zero', kind: 'concept',
      q: 'Quanto vale (−7)⁰ + 7⁰?', a: '2',
      wrong: [['0', 'Todo número não nulo elevado a zero vale 1, inclusive −7.'], ['−1 + 1 = 0, portanto 0', '(−7)⁰ = 1, não −1; o parêntese inclui o sinal na base.'], ['14', 'Expoente zero não deixa o número igual; dá 1.']],
      steps: ['(−7)⁰ = 1 e 7⁰ = 1.', '1 + 1 = 2.']},
    {level: 'easy', lesson: 'cient', skill: 'notacao-cientifica', kind: 'direct',
      q: 'Escreva 384 000 em notação científica.', a: '3,84 × 10⁵',
      wrong: [['384 × 10³', 'A mantissa precisa estar entre 1 e 10.'], ['3,84 × 10⁻⁵', 'Número grande tem expoente positivo.'], ['38,4 × 10⁴', 'A mantissa 38,4 passa de 10.']],
      steps: ['Coloque a vírgula depois do primeiro algarismo: 3,84.', 'A vírgula andou 5 casas para a esquerda: 3,84 × 10⁵.']},
    {level: 'easy', lesson: 'cient', skill: 'notacao-cientifica', kind: 'direct',
      q: 'Escreva 0,000 07 em notação científica.', a: '7 × 10⁻⁵',
      wrong: [['7 × 10⁵', 'Número menor que 1 tem expoente negativo.'], ['7 × 10⁻⁴', 'Conte as casas: a vírgula anda 5 casas até depois do 7.'], ['0,7 × 10⁻⁴', 'A mantissa precisa ser pelo menos 1.']],
      steps: ['A vírgula anda 5 casas para a direita até ficar 7.', '0,000 07 = 7 × 10⁻⁵.']},
    {level: 'easy', lesson: 'raiz', skill: 'raiz-quadrada', kind: 'direct',
      q: 'Calcule √49 + ∛8.', a: '9',
      wrong: [['57', 'Os radicandos não se somam: calcule cada raiz.'], ['11', '∛8 = 2, não 4.'], ['−5', '√49 vale 7 (positivo); o símbolo √ indica a raiz não negativa.']],
      steps: ['√49 = 7 e ∛8 = 2.', '7 + 2 = 9.']},
    {level: 'easy', lesson: 'simp', skill: 'simplificar-radicais', kind: 'direct',
      q: 'Simplifique √72.', a: '6√2',
      wrong: [['36√2', 'Ao tirar 36 da raiz, ele sai como √36 = 6.'], ['2√6', '72 = 36 · 2: sai o 6 e fica √2.'], ['8√9', '√9 ainda pode ser calculado, e 8 · 9 = 72 não tira o fator quadrado certo.']],
      steps: ['72 = 36 · 2.', '√72 = √36 · √2 = 6√2.']},
    {level: 'medium', lesson: 'pot', skill: 'propriedades-potencias', kind: 'multi-step',
      q: 'Simplifique e calcule (2³ · 2⁻⁵)² ÷ 2⁻⁶.', a: '4',
      wrong: [['1/4', 'Ao dividir, subtraia os expoentes: −4 − (−6) = +2.'], ['1/1 024', 'O expoente final é −4 − (−6) = 2, não −10.'], ['16', 'Confira: (2⁻²)² = 2⁻⁴, e 2⁻⁴ ÷ 2⁻⁶ = 2².']],
      steps: ['2³ · 2⁻⁵ = 2⁻².', '(2⁻²)² = 2⁻⁴.', '2⁻⁴ ÷ 2⁻⁶ = 2² = 4.']},
    {level: 'medium', lesson: 'pot', skill: 'expoente-negativo', kind: 'direct',
      q: 'Calcule (2/3)⁻².', a: '9/4',
      wrong: [['−4/9', 'Expoente negativo inverte a fração; não muda o sinal.'], ['4/9', 'Faltou inverter a fração.'], ['−9/4', 'O resultado é positivo.']],
      steps: ['(2/3)⁻² = (3/2)².', '= 9/4.']},
    {level: 'medium', lesson: 'cient', skill: 'operacoes-cientifica', kind: 'multi-step',
      q: 'Calcule (3 × 10⁴) × (5 × 10⁻⁷) e dê a resposta em notação científica.', a: '1,5 × 10⁻²',
      wrong: [['15 × 10⁻³', 'Está certo em valor, mas a mantissa 15 passa de 10: ajuste para 1,5 × 10⁻².'], ['1,5 × 10⁻³', 'Ao ajustar 15 para 1,5, o expoente aumenta 1: −3 + 1 = −2.'], ['8 × 10⁻³', 'As mantissas se multiplicam (3 × 5), não se somam.']],
      steps: ['Mantissas: 3 × 5 = 15. Expoentes: 4 + (−7) = −3.', '15 × 10⁻³ = 1,5 × 10⁻².']},
    {level: 'medium', lesson: 'grand', skill: 'ordem-grandeza', kind: 'context',
      q: 'Um coração bate cerca de 70 vezes por minuto. Qual é a ordem de grandeza do número de batidas em um ano (365 dias)?', a: '10⁸',
      wrong: [['10⁷', 'O total é 3,68 × 10⁷; como 3,68 ≥ 3,16, arredonda para 10⁸.'], ['10⁶', 'Faltou multiplicar por algum fator de tempo: são 70 × 60 × 24 × 365.'], ['10⁵', 'Isso é perto do número de batidas em um dia (cerca de 10⁵).']],
      steps: ['70 × 60 × 24 × 365 = 36 792 000 ≈ 3,68 × 10⁷.', '3,68 ≥ 3,16, então a ordem de grandeza é 10⁸.']},
    {level: 'medium', lesson: 'simp', skill: 'soma-radicais', kind: 'multi-step',
      q: 'Calcule √50 + √18 − √8.', a: '6√2',
      wrong: [['√60', 'Radicais não se somam pelos radicandos; simplifique primeiro.'], ['10√2', 'O √8 = 2√2 deve ser subtraído.'], ['2√2', 'Confira: 5√2 + 3√2 − 2√2 = 6√2.']],
      steps: ['√50 = 5√2; √18 = 3√2; √8 = 2√2.', '5√2 + 3√2 − 2√2 = 6√2.']},
    {level: 'medium', lesson: 'rac', skill: 'racionalizacao', kind: 'direct',
      q: 'Racionalize 6/√3.', a: '2√3',
      wrong: [['6√3', 'Ao multiplicar por √3/√3, o denominador vira 3: 6√3/3 = 2√3.'], ['2', 'Ao racionalizar, a raiz vai para o numerador; não desaparece.'], ['√3/2', 'A fração foi invertida.']],
      steps: ['6/√3 × √3/√3 = 6√3/3.', '= 2√3.']},
    {level: 'medium', lesson: 'fexp', skill: 'expoente-fracionario', kind: 'direct',
      q: 'Calcule 8^(2/3).', a: '4',
      wrong: [['16/3', 'Expoente fracionário não é multiplicar a base pela fração.'], ['64', 'Isso é 8²; falta a raiz cúbica.'], ['2', 'Isso é 8^(1/3); ainda falta elevar ao quadrado.']],
      steps: ['8^(2/3) = (∛8)².', '∛8 = 2 e 2² = 4.']},
    {level: 'hard', lesson: 'cient', skill: 'operacoes-cientifica', kind: 'context',
      q: 'A luz percorre cerca de 3 × 10⁵ km por segundo, e a distância média da Terra ao Sol é de cerca de 1,5 × 10⁸ km. Quanto tempo a luz do Sol leva para chegar à Terra?', a: '500 segundos (pouco mais de 8 minutos)',
      wrong: [['50 segundos', 'Confira os expoentes: 10⁸ ÷ 10⁵ = 10³, e 0,5 × 10³ = 500.'], ['5 × 10¹³ segundos', 'Tempo é distância ÷ velocidade, não o produto.'], ['2 segundos', 'Os expoentes não podem ser ignorados: 1,5 ÷ 3 = 0,5 e 10⁸ ÷ 10⁵ = 10³.']],
      steps: ['Tempo = (1,5 × 10⁸) ÷ (3 × 10⁵).', 'Mantissas: 1,5 ÷ 3 = 0,5. Expoentes: 8 − 5 = 3.', '0,5 × 10³ = 500 s ≈ 8 min 20 s.']},
    {level: 'hard', lesson: 'rac', skill: 'racionalizacao-conjugado', kind: 'multi-step',
      q: 'Racionalize 4/(√5 − 1).', a: '√5 + 1',
      wrong: [['4(√5 − 1)/4', 'Multiplique pelo conjugado, √5 + 1, não pelo próprio denominador.'], ['(√5 + 1)/4', 'O denominador vira 5 − 1 = 4, que cancela com o 4 do numerador.'], ['4√5 − 4', 'Esse seria o resultado de multiplicar por √5 − 1 e esquecer o denominador.']],
      steps: ['Multiplique por (√5 + 1)/(√5 + 1).', 'Denominador: (√5 − 1)(√5 + 1) = 5 − 1 = 4.', '4(√5 + 1)/4 = √5 + 1.']},
    {level: 'hard', lesson: 'fexp', skill: 'expoente-fracionario', kind: 'multi-step',
      q: 'Calcule 32^(3/5) + 81^(−1/4).', a: '25/3',
      wrong: [['8', 'Faltou somar 81^(−1/4) = 1/3.'], ['5', '81^(−1/4) = 1/3, não −3.'], ['23/3', '81^(−1/4) é positivo: 8 + 1/3, não 8 − 1/3.']],
      steps: ['32^(3/5) = (⁵√32)³ = 2³ = 8.', '81^(−1/4) = 1/⁴√81 = 1/3.', '8 + 1/3 = 25/3.']},
    {level: 'hard', lesson: 'pot', skill: 'potencias-mesma-base', kind: 'multi-step',
      q: 'Qual é o valor de (4⁵ · 8²) ÷ 2¹⁴?', a: '4',
      wrong: [['2', 'Escreva tudo na base 2: 4⁵ = 2¹⁰ e 8² = 2⁶; 2¹⁶ ÷ 2¹⁴ = 2².'], ['16', 'Confira os expoentes: 10 + 6 − 14 = 2.'], ['1/4', 'O expoente final é positivo: 16 − 14 = 2.']],
      steps: ['4⁵ = (2²)⁵ = 2¹⁰ e 8² = (2³)² = 2⁶.', '2¹⁰ · 2⁶ = 2¹⁶.', '2¹⁶ ÷ 2¹⁴ = 2² = 4.']},
    {level: 'hard', lesson: 'pot', skill: 'algarismos-potencia', kind: 'multi-step',
      q: 'Quantos algarismos tem o número 2¹⁰ × 5⁷?', a: '8',
      wrong: [['7', '2¹⁰ × 5⁷ = 2³ × 10⁷ = 8 × 10⁷ = 80 000 000, que tem 8 algarismos.'], ['17', 'Os expoentes não se somam para dar o número de algarismos.'], ['10', 'Junte 2⁷ com 5⁷ para formar 10⁷; sobra 2³ = 8.']],
      steps: ['2¹⁰ × 5⁷ = 2³ × 2⁷ × 5⁷ = 8 × 10⁷.', '8 × 10⁷ = 80 000 000: 8 algarismos.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'cient', skill: 'operacoes-cientifica', kind: 'context',
      q: 'Um vídeo em alta definição consome cerca de 5 megabits por segundo (1 megabit = 10⁶ bits). Um byte tem 8 bits. Quantos bytes ocupa um filme de 2 horas?', a: '4,5 × 10⁹',
      wrong: [['3,6 × 10¹⁰', 'Esse é o número de bits; faltou dividir por 8.'], ['4,5 × 10⁷', 'Duas horas são 7 200 segundos, não 72.'], ['1,25 × 10⁶', 'Faltou multiplicar pelo tempo de 7 200 segundos.'], ['2,88 × 10¹¹', 'Para passar de bits para bytes divide-se por 8, não se multiplica.']],
      steps: ['2 h = 7 200 s.', 'Bits: 5 × 10⁶ × 7 200 = 3,6 × 10¹⁰.', 'Bytes: 3,6 × 10¹⁰ ÷ 8 = 4,5 × 10⁹.']},
    {style: 'vestibular', lesson: 'simp', skill: 'expressao-radicais', kind: 'multi-step',
      q: 'O valor de (√12 + √27) · √3 é:', a: '15',
      wrong: [['√117', 'Os radicais não se somam pelos radicandos.'], ['5√3', 'Esse é o valor do parêntese; falta multiplicar por √3.'], ['39', '√12 · √3 = 6 e √27 · √3 = 9: a soma é 15.'], ['5', 'Faltou multiplicar 5 por 3: 5√3 · √3 = 5 · 3.']],
      steps: ['√12 = 2√3 e √27 = 3√3, soma 5√3.', '5√3 · √3 = 5 · 3 = 15.']},
    {style: 'concurso', lesson: 'pot', skill: 'propriedades-potencias', kind: 'direct',
      q: 'A expressão (10⁻² · 10⁵) ÷ 10⁻¹ é igual a:', a: '10⁴',
      wrong: [['10²', 'Dividir por 10⁻¹ soma 1 ao expoente: 3 − (−1) = 4.'], ['10⁻⁸', 'Na multiplicação somam-se os expoentes, não se multiplicam.'], ['10³', 'Faltou a divisão por 10⁻¹.'], ['10⁻⁴', 'Confira o sinal: −2 + 5 = 3 e 3 − (−1) = 4.']],
      steps: ['10⁻² · 10⁵ = 10³.', '10³ ÷ 10⁻¹ = 10³⁺¹ = 10⁴.']},
    {style: 'concurso', lesson: 'raiz', skill: 'estimativa-raiz', kind: 'concept',
      q: 'Entre quais inteiros consecutivos está √90?', a: '9 e 10',
      wrong: [['8 e 9', '9² = 81 < 90, então √90 é maior que 9.'], ['10 e 11', '10² = 100 > 90, então √90 é menor que 10.'], ['44 e 46', 'A raiz não é a metade do número.'], ['30 e 31', 'A raiz não é um terço do número.']],
      steps: ['9² = 81 e 10² = 100.', 'Como 81 < 90 < 100, √90 está entre 9 e 10.']},
    {style: 'faculdade', lesson: 'fexp', skill: 'expoente-fracionario', kind: 'concept',
      q: 'Qual expressão é igual a 1/∛(x²), para x > 0?', a: 'x^(−2/3)',
      wrong: [['x^(2/3)', 'Falta o sinal negativo: a raiz está no denominador.'], ['x^(−3/2)', 'O índice da raiz (3) vai no denominador do expoente: 2/3, não 3/2.'], ['−x^(2/3)', 'Expoente negativo não deixa o número negativo.'], ['x^(−6)', 'Raiz é expoente fracionário, não multiplicação de expoentes.']],
      steps: ['∛(x²) = x^(2/3).', '1/x^(2/3) = x^(−2/3).']},
  ],

  summary: `
- **Potência:** aⁿ = a · a · … · a (n fatores). a¹ = a; a⁰ = 1 (a ≠ 0); a⁻ⁿ = 1/aⁿ.
- **Propriedades:** aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; (ab)ⁿ = aⁿbⁿ; (a/b)ⁿ = aⁿ/bⁿ. Não há regra para somas.
- **Notação científica:** a × 10ⁿ, com 1 ≤ a < 10. Número grande → expoente positivo; menor que 1 → negativo.
- **Contas:** multiplique as mantissas e some os expoentes; ajuste a mantissa no fim.
- **Ordem de grandeza:** 10ⁿ se a < 3,16; 10ⁿ⁺¹ se a ≥ 3,16.
- **Raiz:** ⁿ√a = b significa bⁿ = a. √a é sempre ≥ 0. √(a + b) ≠ √a + √b.
- **Simplificar:** tire os quadrados da raiz (√72 = 6√2). Só some radicais semelhantes.
- **Racionalizar:** multiplique por √a ou pelo conjugado.
- **Expoente fracionário:** a^(m/n) = ⁿ√(aᵐ).
`,

  cards: [
    ['Quanto vale a⁰ (a ≠ 0) e por quê?', '1, porque a³ ÷ a³ = a⁰ e qualquer número dividido por ele mesmo é 1.'],
    ['O que significa 2⁻³?', '1/2³ = 1/8. Expoente negativo indica o inverso, não um número negativo.'],
    ['aᵐ · aⁿ e (aᵐ)ⁿ', 'aᵐ · aⁿ = aᵐ⁺ⁿ (soma); (aᵐ)ⁿ = aᵐⁿ (produto).'],
    ['Notação científica de 0,000 07', '7 × 10⁻⁵.'],
    ['Como multiplicar em notação científica?', 'Multiplique as mantissas, some os expoentes e ajuste a mantissa para ficar entre 1 e 10.'],
    ['Regra da ordem de grandeza', 'Em a × 10ⁿ: 10ⁿ se a < 3,16; 10ⁿ⁺¹ se a ≥ 3,16.'],
    ['Simplifique √72', '6√2 (72 = 36 · 2).'],
    ['√2 + √3 = √5?', 'Não. Só se somam radicais semelhantes; √2 + √3 ≈ 3,15.'],
    ['Como racionalizar 1/(√3 + 1)?', 'Multiplique pelo conjugado √3 − 1: dá (√3 − 1)/2.'],
    ['O que é a^(m/n)?', 'ⁿ√(aᵐ). Exemplo: 8^(2/3) = (∛8)² = 4.'],
  ],

  minitest: [
    {lesson: 'pot', skill: 'propriedades-potencias', kind: 'direct', q: 'Quanto é 5³ ÷ 5⁵?', a: '1/25',
      wrong: [['25', 'O expoente fica 3 − 5 = −2, negativo.'], ['−25', 'Expoente negativo dá o inverso, não um número negativo.'], ['5⁸', 'Na divisão os expoentes se subtraem.'], ['1/5', 'O expoente é −2: 1/5².']],
      steps: ['5³ ÷ 5⁵ = 5⁻².', '5⁻² = 1/25.']},
    {lesson: 'cient', skill: 'notacao-cientifica', kind: 'direct', q: 'Como se escreve 0,0032 em notação científica?', a: '3,2 × 10⁻³',
      wrong: [['3,2 × 10³', 'Número menor que 1 tem expoente negativo.'], ['32 × 10⁻⁴', 'A mantissa precisa estar entre 1 e 10.'], ['3,2 × 10⁻²', 'A vírgula anda 3 casas, não 2.'], ['0,32 × 10⁻²', 'A mantissa precisa ser pelo menos 1.']],
      steps: ['A vírgula anda 3 casas para a direita: 3,2.', '0,0032 = 3,2 × 10⁻³.']},
    {lesson: 'simp', skill: 'simplificar-radicais', kind: 'direct', q: 'Quanto é √12 + √3?', a: '3√3',
      wrong: [['√15', 'Radicais não se somam pelos radicandos.'], ['2√3', 'Faltou somar o √3: 2√3 + √3.'], ['4√3', '√12 = 2√3, não 3√3.'], ['6', 'Isso seria √12 · √3.']],
      steps: ['√12 = 2√3.', '2√3 + √3 = 3√3.']},
    {lesson: 'fexp', skill: 'expoente-fracionario', kind: 'direct', q: 'Quanto é 27^(2/3)?', a: '9',
      wrong: [['18', 'Expoente fracionário não é multiplicar a base pela fração.'], ['3', 'Isso é 27^(1/3); falta elevar ao quadrado.'], ['729', 'Isso é 27²; falta a raiz cúbica.'], ['1/9', 'O expoente é positivo.']],
      steps: ['27^(2/3) = (∛27)² = 3² = 9.']},
    {lesson: 'grand', skill: 'ordem-grandeza', kind: 'concept', q: 'Qual é a ordem de grandeza de 6,4 × 10⁵?', a: '10⁶',
      wrong: [['10⁵', '6,4 é maior que 3,16, então arredonda para a potência seguinte.'], ['10⁴', 'A ordem nunca é menor que 10ⁿ quando a ≥ 1.'], ['10⁷', 'Sobe só uma potência: 10⁶.'], ['6 × 10⁵', 'Ordem de grandeza é só uma potência de 10.']],
      steps: ['Mantissa 6,4 ≥ 3,16.', 'Ordem de grandeza: 10⁵⁺¹ = 10⁶.']},
  ],
  review: 'questão 1 → seção 2.2 e o exemplo 1; questão 2 → seção 2.3; questão 3 → seção 2.6 e o exemplo 4; questão 4 → seção 2.8 e o exemplo 5; questão 5 → seção 2.4 e o exemplo 3.',
};
