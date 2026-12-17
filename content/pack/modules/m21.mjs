// Pack de Matemática · Módulo 21 · Análise combinatória e binômio de Newton
export default {
  number: 21, id: 'math.m19', title: 'Análise combinatória e binômio de Newton', level: 'Nível 3 · Médio',
  lessons: {pfc: 'math.m19.t01', adit: 'math.m19.t08', arv: 'math.m19.t02', fat: 'math.m19.t09', perm: 'math.m19.t03', permr: 'math.m19.t04', arr: 'math.m19.t05', comb: 'math.m19.t06', restr: 'math.m19.t07'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- contar possibilidades com o princípio multiplicativo, o princípio aditivo e diagramas de árvore;
- usar fatorial e calcular permutações simples e com repetição (anagramas);
- distinguir arranjo (a ordem importa) de combinação (a ordem não importa);
- resolver problemas com restrições ("juntos", "separados", "pelo menos um");
- expandir (a + b)ⁿ com o binômio de Newton e o triângulo de Pascal.

**Pré-requisitos.** Módulo 1 (operações), módulo 13 (conjuntos) e módulo 18 (sequências).

**Por que importa.**

- **Escola:** é a base do cálculo de probabilidades.
- **ENEM:** senhas, placas, cardápios, comissões, filas e anagramas aparecem com frequência.
- **Vestibular:** arranjos, combinações com restrições e binômio de Newton são clássicos.
- **Concurso:** contagem é cobrada em raciocínio lógico e em provas de estatística.
- **Faculdade:** combinatória está em probabilidade, computação (algoritmos, criptografia), genética e química.
`,

  theory: `
## 2.1 Princípio multiplicativo, aditivo e árvores

**Princípio fundamental da contagem (multiplicativo):** se uma decisão tem m opções e, para cada uma, uma segunda decisão tem n opções, as duas juntas têm m · n possibilidades.

Ex.: 3 camisas e 4 calças → 3 · 4 = 12 combinações de roupa.

**Por que multiplica.** Cada uma das 3 camisas pode ser combinada com cada uma das 4 calças: são 3 grupos de 4. Um **diagrama de árvore** mostra isso: 3 galhos, cada um com 4 ramos, dá 12 pontas.

**Princípio aditivo:** quando as opções são de casos **separados** (um **ou** outro, sem sobreposição), somam-se. Ex.: ir de ônibus (3 linhas) ou de metrô (2 linhas): 3 + 2 = 5 opções.

Regra prática: "**e**" (etapas em sequência) → multiplica; "**ou**" (casos separados) → soma.

## 2.2 Fatorial e permutações

O **fatorial** de n é o produto de n até 1:

$$
n! = n \\cdot (n - 1) \\cdot (n - 2) \\cdots 2 \\cdot 1, \\qquad 0! = 1
$$

5! = 120. Para simplificar: 8!/6! = 8 · 7 = 56 (o 6! se cancela).

**Permutação simples:** número de maneiras de ordenar n elementos distintos.

$$
P_n = n!
$$

Ex.: anagramas de AMOR: 4! = 24. (Para a 1ª posição há 4 opções, para a 2ª sobram 3, e assim por diante.)

**Permutação com repetição:** quando há elementos repetidos, divide-se pelas trocas que não mudam nada.

$$
P_n^{a, b, \\ldots} = \\frac{n!}{a! \\, b! \\cdots}
$$

Ex.: anagramas de ARARA (5 letras, A 3 vezes, R 2 vezes): 5!/(3! · 2!) = 10.

## 2.3 Arranjo e combinação

Escolher p elementos entre n:

- **Arranjo** (a **ordem importa**): pódio, senha, cargos diferentes.

$$
A_{n,p} = \\frac{n!}{(n - p)!}
$$

- **Combinação** (a **ordem não importa**): comissão, grupo, salada de frutas.

$$
C_{n,p} = \\binom{n}{p} = \\frac{n!}{p! \\, (n - p)!}
$$

**Por que dividir por p!.** No arranjo, cada grupo de p pessoas aparece p! vezes, em todas as ordens possíveis. Na combinação, todas essas ordens contam como um único grupo.

**Teste rápido:** troque a ordem de dois escolhidos. Se mudar o resultado (presidente ↔ vice), é arranjo. Se não mudar (dois membros de uma comissão), é combinação.

Propriedade: C(n, p) = C(n, n − p). Escolher 2 de 10 para ficar é o mesmo que escolher 8 para sair.

## 2.4 Restrições

- **Elementos juntos:** trate-os como um "bloco" e depois permute dentro do bloco.
- **Elementos separados:** total − juntos.
- **"Pelo menos um":** total − nenhum.
- **Posição fixa:** preencha primeiro as posições com restrição.

Ex.: de quantas formas 5 pessoas sentam em fila com Ana e Bia juntas? Bloco (AB) + 3 pessoas = 4 elementos → 4! = 24; dentro do bloco, 2! = 2 → 48.

## 2.5 Binômio de Newton

$$
(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k
$$

Os coeficientes C(n, k) formam o **triângulo de Pascal**, em que cada número é a soma dos dois acima:

1 · 1 1 · 1 2 1 · 1 3 3 1 · 1 4 6 4 1

Ex.: (x + 2)³ = x³ + 3 · x² · 2 + 3 · x · 4 + 8 = x³ + 6x² + 12x + 8.

**Por que os coeficientes são combinações.** Ao multiplicar (a + b) por ele mesmo n vezes, cada termo aⁿ⁻ᵏbᵏ aparece uma vez para cada maneira de escolher de quais k parênteses vem o b: C(n, k) maneiras.

**Termo geral:** T_{k+1} = C(n, k) · aⁿ⁻ᵏ · bᵏ. A **soma dos coeficientes** é obtida fazendo a = b = 1: 2ⁿ.
`,

  examples: `
**Exemplo 1 (placas).** Uma placa tem 3 letras (26 opções) seguidas de 4 algarismos (10 opções), com repetição permitida. Quantas placas são possíveis?

1. Letras: 26 · 26 · 26 = 17 576.
2. Algarismos: 10⁴ = 10 000.
3. Total: 17 576 · 10 000 = 175 760 000.

**Resposta:** 175 760 000 placas.

**Exemplo 2 (anagramas com restrição).** Quantos anagramas de PERNAMBUCO começam com vogal?

1. 10 letras distintas; vogais: E, A, U, O (4).
2. 1ª posição: 4 opções; as 9 restantes se permutam: 9! = 362 880.
3. 4 · 362 880 = 1 451 520.

**Resposta:** 1 451 520.

**Exemplo 3 (arranjo × combinação).** Num grupo de 10 pessoas, de quantas formas se escolhem (a) um presidente e um vice? (b) uma comissão de 2 pessoas?

1. (a) A ordem importa: A(10, 2) = 10 · 9 = 90.
2. (b) Não importa: C(10, 2) = 90/2 = 45.

**Resposta:** 90 e 45.

**Exemplo 4 (pelo menos um).** Uma comissão de 3 pessoas será escolhida entre 5 homens e 4 mulheres. Quantas têm pelo menos uma mulher?

1. Total: C(9, 3) = 84.
2. Sem mulheres (só homens): C(5, 3) = 10.
3. Pelo menos uma mulher: 84 − 10 = 74.

**Resposta:** 74 comissões.

**Exemplo 5 (binômio).** Qual é o coeficiente de x² em (x + 3)⁵?

1. Termo geral: C(5, k) · x⁵⁻ᵏ · 3ᵏ. Para x², 5 − k = 2 → k = 3.
2. C(5, 3) · 3³ = 10 · 27.
3. = 270.

**Resposta:** 270.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Somar quando é "e" | 3 camisas e 4 calças: 7 | 3 · 4 = 12 |
| Usar arranjo para comissão | 2 de 10 numa comissão: 90 | C(10, 2) = 45 |
| Usar combinação para cargos | Presidente e vice: 45 | A(10, 2) = 90 |
| Esquecer as repetições nos anagramas | ARARA: 5! = 120 | 5!/(3! 2!) = 10 |
| 0! = 0 | C(5, 5) = 5!/(5! · 0) | 0! = 1: C(5, 5) = 1 |
| Esquecer de permutar dentro do bloco | Ana e Bia juntas: 4! = 24 | 4! · 2! = 48 |
| Contar "pelo menos um" caso a caso e repetir | Somar casos que se sobrepõem | Total − nenhum |
| Expoentes errados no binômio | (a + b)² = a² + b² | a² + 2ab + b² |
`,

  shortcut: `
**O atalho (C(n, p) sem fatorial grande).** Multiplique p fatores decrescentes a partir de n e divida por p!:

$$
\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120
$$

E use C(n, p) = C(n, n − p) para escolher o p menor: C(20, 18) = C(20, 2) = 190.

**Por que funciona.** n!/(n − p)! cancela tudo depois dos p primeiros fatores, e sobra o p! do denominador. Escolher p elementos para entrar é o mesmo que escolher n − p para ficar de fora.

**Quando não usar.**

- Quando a ordem importa: aí é arranjo, sem dividir por p!.
- Quando há elementos repetidos ou restrições: monte a contagem por etapas.
- Simplifique a fração antes de multiplicar, para não lidar com números enormes.
`,

  application: `
**Quão segura é uma senha?** Uma senha de 4 dígitos (0 a 9) tem 10⁴ = 10 000 possibilidades. Uma de 8 caracteres usando letras minúsculas, maiúsculas e algarismos (62 opções por posição) tem

$$
62^8 \\approx 2{,}18 \\times 10^{14}
$$

Um computador que testa 1 bilhão de senhas por segundo leva 0,00001 s para a de 4 dígitos e cerca de 2,5 dias para a de 8 caracteres. Com 12 caracteres, 62¹² ≈ 3,2 × 10²¹, seriam uns 100 mil anos. Cada caractere a mais **multiplica** o trabalho do invasor por 62. Por isso os sites pedem senhas longas e com vários tipos de caractere: é o princípio multiplicativo trabalhando a favor da segurança.
`,

  exercises: [
    {level: 'easy', lesson: 'pfc', skill: 'principio-multiplicativo', kind: 'direct',
      q: 'Uma pessoa tem 3 camisas e 4 calças. De quantas formas pode se vestir com uma camisa e uma calça?', a: '12',
      wrong: [['7', 'Somar vale para "ou"; aqui são duas escolhas ("e"): multiplica.'], ['24', '24 = 4!, sem relação.'], ['81', '3⁴ não é a contagem.']],
      steps: ['3 · 4 = 12.']},
    {level: 'easy', lesson: 'fat', skill: 'fatorial', kind: 'direct',
      q: 'Quanto vale 8!/6!?', a: '56',
      wrong: [['8/6', 'Fatoriais não se simplificam como frações comuns.'], ['2', '8!/6! não é 2!.'], ['48', '8 · 7 = 56, não 8 · 6.']],
      steps: ['8!/6! = 8 · 7 · 6!/6! = 56.']},
    {level: 'easy', lesson: 'perm', skill: 'anagramas', kind: 'direct',
      q: 'Quantos anagramas tem a palavra AMOR?', a: '24',
      wrong: [['4', '4 é o número de letras.'], ['16', '4² não é a contagem de ordens.'], ['256', '4⁴ permitiria repetir letras.']],
      steps: ['4! = 24.']},
    {level: 'easy', lesson: 'adit', skill: 'principio-aditivo', kind: 'context',
      q: 'Para ir ao trabalho, uma pessoa pode usar uma de 3 linhas de ônibus ou uma de 2 linhas de metrô. Quantas opções tem?', a: '5',
      wrong: [['6', 'Multiplicar vale para etapas seguidas ("e"); aqui é "ou".'], ['3', 'Faltam as linhas de metrô.'], ['9', '3² não tem relação.']],
      steps: ['Casos separados: 3 + 2 = 5.']},
    {level: 'easy', lesson: 'arr', skill: 'arranjo', kind: 'direct',
      q: 'De quantas formas se escolhem presidente e vice entre 10 pessoas?', a: '90',
      wrong: [['45', '45 é para uma comissão sem cargos; aqui a ordem importa.'], ['100', 'A mesma pessoa não pode ter os dois cargos: 10 · 9.'], ['20', '10 + 10 não é a contagem.']],
      steps: ['A(10, 2) = 10 · 9 = 90.']},
    {level: 'easy', lesson: 'comb', skill: 'combinacao', kind: 'direct',
      q: 'De quantas formas se escolhe uma comissão de 2 pessoas entre 10?', a: '45',
      wrong: [['90', '90 conta cada dupla duas vezes (AB e BA).'], ['20', '20 não é a contagem.'], ['100', '10² permite escolher a mesma pessoa duas vezes.']],
      steps: ['C(10, 2) = 10 · 9/2 = 45.']},
    {level: 'easy', lesson: 'arv', skill: 'arvore', kind: 'context',
      q: 'Uma moeda é lançada 3 vezes. Quantas sequências de resultados (cara ou coroa) são possíveis?', a: '8',
      wrong: [['6', '2 · 3 não é a contagem: são 3 etapas com 2 opções cada.'], ['4', 'Isso seria para 2 lançamentos.'], ['9', '3² não tem relação.']],
      steps: ['2 · 2 · 2 = 8.']},
    {level: 'easy', lesson: 'pfc', skill: 'senha', kind: 'direct',
      q: 'Quantas senhas de 4 dígitos (0 a 9) existem, com repetição permitida?', a: '10 000',
      wrong: [['5 040', '5 040 = 10 · 9 · 8 · 7 é sem repetição.'], ['40', '10 · 4 não é a contagem.'], ['210', '210 = C(10, 4).']],
      steps: ['10⁴ = 10 000.']},
    {level: 'medium', lesson: 'permr', skill: 'anagramas-repeticao', kind: 'direct',
      q: 'Quantos anagramas tem a palavra ARARA?', a: '10',
      wrong: [['120', '5! conta como diferentes as trocas entre letras iguais.'], ['20', '5!/3! esquece a repetição do R.'], ['60', '5!/2! esquece a repetição do A.']],
      steps: ['5!/(3! · 2!) = 120/12 = 10.']},
    {level: 'medium', lesson: 'restr', skill: 'anagramas-vogal', kind: 'multi-step',
      q: 'Quantos anagramas da palavra LIVRO começam com vogal?', a: '48',
      wrong: [['120', '120 é o total de anagramas, sem restrição.'], ['24', 'Há 2 vogais (I e O) para a 1ª posição: 2 · 4!.'], ['72', '3 · 4! usaria 3 vogais, mas são só 2.']],
      steps: ['1ª letra: I ou O (2 opções).', 'Restantes: 4! = 24.', '2 · 24 = 48.']},
    {level: 'medium', lesson: 'comb', skill: 'combinacao', kind: 'context',
      q: 'Uma pizzaria oferece 8 coberturas. Quantas pizzas diferentes com exatamente 3 coberturas podem ser feitas?', a: '56',
      wrong: [['336', '336 = A(8, 3): na pizza, a ordem das coberturas não importa.'], ['24', '24 = 8 · 3 não é a contagem.'], ['512', '2⁹ não tem relação.']],
      steps: ['C(8, 3) = 8 · 7 · 6/6 = 56.']},
    {level: 'medium', lesson: 'restr', skill: 'bloco', kind: 'multi-step',
      q: 'De quantas formas 5 pessoas sentam em fila se Ana e Bia devem ficar juntas?', a: '48',
      wrong: [['24', 'Faltou permutar Ana e Bia dentro do bloco (× 2).'], ['120', '120 é o total sem restrição.'], ['72', '72 é o número de filas com elas separadas.']],
      steps: ['Bloco AB + 3 pessoas: 4! = 24.', 'Dentro do bloco: 2! = 2.', '48.']},
    {level: 'medium', lesson: 'arr', skill: 'podio', kind: 'context',
      q: 'Numa corrida com 8 atletas, quantos pódios diferentes (1º, 2º e 3º) são possíveis?', a: '336',
      wrong: [['56', '56 = C(8, 3); no pódio a ordem importa.'], ['24', '24 = 8 · 3 não é a contagem.'], ['512', '8³ permitiria o mesmo atleta em duas posições.']],
      steps: ['8 · 7 · 6 = 336.']},
    {level: 'medium', lesson: 'comb', skill: 'propriedade-complementar', kind: 'direct',
      q: 'Quanto vale C(20, 18)?', a: '190',
      wrong: [['380', '380 = A(20, 2); falta dividir por 2.'], ['20', 'C(20, 18) = C(20, 2), não C(20, 1).'], ['18', 'O resultado não é o número escolhido.']],
      steps: ['C(20, 18) = C(20, 2) = 20 · 19/2 = 190.']},
    {level: 'medium', lesson: 'pfc', skill: 'numeros-pares', kind: 'multi-step',
      q: 'Quantos números de 3 algarismos distintos podem ser formados com 1, 2, 3, 4 e 5 que sejam pares?', a: '24',
      wrong: [['60', '60 é o total de números com 3 algarismos distintos.'], ['36', '36 seria se houvesse 3 algarismos pares.'], ['30', 'Fixe o último: 2 opções (2 ou 4), depois 4 · 3.']],
      steps: ['Último algarismo par: 2 ou 4 → 2 opções.', 'Restantes: 4 · 3 = 12.', '2 · 12 = 24.']},
    {level: 'hard', lesson: 'restr', skill: 'pelo-menos-um', kind: 'multi-step',
      q: 'Uma comissão de 3 pessoas será escolhida entre 5 homens e 4 mulheres. Quantas comissões têm pelo menos uma mulher?', a: '74',
      wrong: [['84', '84 é o total; tire as comissões só de homens.'], ['4', 'Há muitas formas de ter mulheres na comissão.'], ['40', '40 = 4 · C(5, 2) conta só as com exatamente uma mulher.']],
      steps: ['Total: C(9, 3) = 84.', 'Só homens: C(5, 3) = 10.', '84 − 10 = 74.']},
    {level: 'hard', lesson: 'comb', skill: 'comissao-mista', kind: 'multi-step',
      q: 'Entre 6 professores e 4 alunos, quantas comissões de 2 professores e 2 alunos podem ser formadas?', a: '90',
      wrong: [['210', '210 = C(10, 4) ignora a exigência de 2 de cada.'], ['21', 'Os resultados se multiplicam: 15 · 6, não se somam.'], ['360', '360 = A(6, 2) · A(4, 2) usa arranjos; numa comissão a ordem não importa.']],
      steps: ['C(6, 2) = 15; C(4, 2) = 6.', '15 · 6 = 90.']},
    {level: 'hard', lesson: 'comb', skill: 'binomio-coeficiente', kind: 'multi-step',
      q: 'Qual é o coeficiente de x² no desenvolvimento de (x + 3)⁵?', a: '270',
      wrong: [['10', '10 = C(5, 3); falta multiplicar por 3³.'], ['90', '90 = C(5, 2) · 3²: esse é o coeficiente de x³.'], ['27', '27 = 3³; falta o C(5, 3) = 10.']],
      steps: ['x² → k = 3.', 'C(5, 3) · 3³ = 10 · 27 = 270.']},
    {level: 'hard', lesson: 'restr', skill: 'separados', kind: 'multi-step',
      q: 'De quantas formas 6 pessoas podem sentar em fila de modo que Ana e Bia NÃO fiquem juntas?', a: '480',
      wrong: [['720', '720 é o total sem restrição.'], ['240', '240 é o número de filas com elas juntas.'], ['600', 'Juntas: 5! · 2 = 240; separadas: 720 − 240.']],
      steps: ['Total: 6! = 720.', 'Juntas: 5! · 2! = 240.', 'Separadas: 480.']},
    {level: 'hard', lesson: 'permr', skill: 'caminhos-grade', kind: 'context',
      q: 'Numa grade de ruas, para ir de A a B é preciso andar 4 quarteirões para a direita e 3 para cima. Quantos caminhos mínimos existem?', a: '35',
      wrong: [['12', '4 · 3 não conta as ordens possíveis dos passos.'], ['5 040', '7! trata passos iguais como diferentes.'], ['7', '7 é o número de passos.']],
      steps: ['Sequências de 7 passos com 4 D e 3 C.', '7!/(4! 3!) = 35.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'pfc', skill: 'placas', kind: 'context',
      q: 'Uma placa de carro tem 3 letras (entre 26) e 4 algarismos (entre 10), com repetição permitida. Quantas placas são possíveis?', a: '175 760 000',
      wrong: [['78 000', '26 · 3 · 10 · 4 não é a contagem.'], ['78 624 000', 'Isso proíbe repetir letras e algarismos, mas a repetição é permitida.'], ['17 576', '17 576 conta só as letras.'], ['36⁷', 'As posições de letras e números são fixas: 26³ · 10⁴.']],
      steps: ['26³ = 17 576; 10⁴ = 10 000.', '17 576 · 10 000 = 175 760 000.']},
    {style: 'vestibular', lesson: 'comb', skill: 'diagonais', kind: 'multi-step',
      q: 'Quantas diagonais tem um polígono convexo de 10 lados?', a: '35',
      wrong: [['45', '45 = C(10, 2) inclui os 10 lados.'], ['90', '90 conta cada segmento duas vezes e inclui os lados.'], ['70', '70 conta cada diagonal duas vezes.'], ['20', '10 · 2 não é a contagem.']],
      steps: ['Segmentos entre vértices: C(10, 2) = 45.', 'Tirando os 10 lados: 35.']},
    {style: 'concurso', lesson: 'arr', skill: 'arranjo', kind: 'context',
      q: 'Um órgão vai escolher, entre 7 candidatos, um coordenador, um secretário e um tesoureiro. De quantas formas?', a: '210',
      wrong: [['35', '35 = C(7, 3): os cargos são diferentes, então a ordem importa.'], ['343', '7³ permitiria a mesma pessoa em dois cargos.'], ['21', '21 = C(7, 2).'], ['5 040', '5 040 = 7!, todos os 7 ordenados.']],
      steps: ['A(7, 3) = 7 · 6 · 5 = 210.']},
    {style: 'concurso', lesson: 'permr', skill: 'anagramas-repeticao', kind: 'direct',
      q: 'Quantos anagramas tem a palavra BANANA?', a: '60',
      wrong: [['720', '6! trata letras iguais como diferentes.'], ['120', '6!/3! esquece a repetição do N.'], ['360', '6!/2! esquece a repetição do A.'], ['20', 'Divide-se por 3! · 2! = 12: 720/12 = 60.']],
      steps: ['6 letras: A 3 vezes, N 2 vezes.', '6!/(3! 2!) = 60.']},
    {style: 'faculdade', lesson: 'pfc', skill: 'senhas-seguranca', kind: 'interpretation',
      q: 'Senhas de 8 caracteres usam 62 símbolos (letras maiúsculas, minúsculas e algarismos). Quantas vezes aumenta o número de senhas possíveis ao passar para 10 caracteres?', a: '62² = 3 844 vezes',
      wrong: [['2 vezes', 'Cada caractere a mais multiplica por 62.'], ['124 vezes', '62 + 62 soma; o correto é multiplicar.'], ['1,25 vez', '10/8 compara os tamanhos, não as quantidades de senhas.'], ['62 vezes', '62 é o aumento para 1 caractere a mais; são 2.']],
      steps: ['62¹⁰ / 62⁸ = 62².', '62² = 3 844.']},
  ],

  summary: `
- **"E" (etapas):** multiplica. **"Ou" (casos separados):** soma.
- **n! = n · (n − 1) ⋯ 1; 0! = 1.**
- **Permutação:** n!. **Com repetição:** n!/(a! b! …).
- **Arranjo (ordem importa):** n!/(n − p)!.
- **Combinação (ordem não importa):** n!/[p!(n − p)!]. C(n, p) = C(n, n − p).
- **Teste:** trocar a ordem muda o resultado? Sim → arranjo; não → combinação.
- **Juntos:** bloco × permutação interna. **Separados:** total − juntos. **Pelo menos um:** total − nenhum.
- **Binômio:** (a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ. Soma dos coeficientes = 2ⁿ.
- **Diagonais de polígono:** C(n, 2) − n.
`,

  cards: [
    ['Princípio multiplicativo', 'Etapas sucessivas: multiplica o número de opções de cada etapa.'],
    ['0!', '1.'],
    ['Anagramas de ARARA', '5!/(3! 2!) = 10.'],
    ['Fórmula do arranjo', 'A(n, p) = n!/(n − p)!.'],
    ['Fórmula da combinação', 'C(n, p) = n!/[p!(n − p)!].'],
    ['Arranjo ou combinação: comissão de 3?', 'Combinação (a ordem não importa).'],
    ['"Pelo menos um"', 'Total − nenhum.'],
    ['Elementos juntos', 'Trate como bloco e multiplique pelas permutações internas.'],
    ['Linha 4 do triângulo de Pascal', '1, 4, 6, 4, 1.'],
    ['Diagonais de um polígono de n lados', 'C(n, 2) − n = n(n − 3)/2.'],
  ],

  minitest: [
    {lesson: 'fat', skill: 'fatorial', kind: 'direct', q: 'Quanto vale 5!?', a: '120',
      wrong: [['15', '15 = 1 + 2 + 3 + 4 + 5; fatorial é produto.'], ['25', '25 = 5².'], ['60', '60 = 5 · 4 · 3.'], ['720', '720 = 6!.']],
      steps: ['5 · 4 · 3 · 2 · 1 = 120.']},
    {lesson: 'comb', skill: 'combinacao', kind: 'direct', q: 'Quanto vale C(6, 2)?', a: '15',
      wrong: [['30', '30 = A(6, 2); falta dividir por 2.'], ['12', '6 · 2 não é a fórmula.'], ['36', '6² não é a fórmula.'], ['720', '720 = 6!.']],
      steps: ['6 · 5/2 = 15.']},
    {lesson: 'arr', skill: 'arranjo', kind: 'direct', q: 'Quanto vale A(5, 2)?', a: '20',
      wrong: [['10', '10 = C(5, 2).'], ['25', '5² permite repetir.'], ['7', '5 + 2 não é a fórmula.'], ['120', '120 = 5!.']],
      steps: ['5 · 4 = 20.']},
    {lesson: 'permr', skill: 'anagramas-repeticao', kind: 'direct', q: 'Quantos anagramas tem a palavra OVO?', a: '3',
      wrong: [['6', '3! = 6 conta como diferentes as trocas entre os dois O.'], ['2', 'São OVO, OOV e VOO.'], ['9', '3² não é a contagem.'], ['1', 'Há mais de uma ordem.']],
      steps: ['3!/2! = 3.']},
    {lesson: 'pfc', skill: 'principio-multiplicativo', kind: 'context', q: 'Um restaurante tem 4 entradas, 5 pratos principais e 3 sobremesas. Quantas refeições completas (uma de cada) existem?', a: '60',
      wrong: [['12', '4 + 5 + 3 soma; são etapas, então multiplica.'], ['20', 'Faltaram as sobremesas.'], ['220', 'C(12, 3) mistura categorias.'], ['15', 'Faltaram as entradas.']],
      steps: ['4 · 5 · 3 = 60.']},
  ],
  review: 'questão 1 → seção 2.2; questões 2 e 3 → seção 2.3; questão 4 → seção 2.2 (com repetição); questão 5 → seção 2.1.',
};
