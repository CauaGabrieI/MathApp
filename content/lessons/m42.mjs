// Módulo 42 · Demonstrações, teoria dos números e matemática discreta (pack 34)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(42, 1, {
  title: 'Lógica e técnicas de demonstração',
  objective: 'Ler implicações, negar afirmações e usar demonstração direta, por contrapositiva e por absurdo.',
  diagnostic: ['A soma de dois números pares é par ou ímpar?', 'Par', '2a + 2b = 2(a + b).'],
  intro: 'Em Matemática, “vale nos exemplos que testei” não basta: é preciso mostrar que vale sempre. Uma demonstração é uma sequência de passos lógicos que parte do que se sabe e chega à conclusão. Três técnicas resolvem a maioria dos casos.',
  concepts: [
    ['Implicação', '“Se P, então Q” (P → Q) só é falsa quando P é verdadeira e Q é falsa.'],
    ['Contrapositiva', '“Se não Q, então não P” é equivalente a P → Q. A recíproca (Q → P) não é.'],
    ['Negação', 'A negação de “todo x tem a propriedade” é “existe x que não tem”. Um contraexemplo derruba uma afirmação universal.'],
    ['Técnicas', 'Direta: de P até Q. Contrapositiva: de não Q até não P. Absurdo: supõe o contrário e chega a uma contradição.'],
  ],
  steps: [
    ['Escreva com clareza a hipótese e a tese.', 'Sabe de onde parte e aonde quer chegar.'],
    ['Traduza as definições em álgebra (par = 2k, ímpar = 2k + 1).', 'Transforma palavras em contas.'],
    ['Escolha a técnica e encadeie os passos até a tese.', 'Cada passo precisa de justificativa.'],
  ],
  examples: [
    ['Direta', 'direct', 'Mostre que o produto de dois ímpares é ímpar.', ['(2a + 1)(2b + 1) = 4ab + 2a + 2b + 1.', '= 2(2ab + a + b) + 1.'], 'É ímpar'],
    ['Absurdo', 'multi-step', 'Mostre que √2 é irracional.', ['Suponha √2 = p/q irredutível.', 'p² = 2q² → p par → p = 2k.', '4k² = 2q² → q par: contradição com a fração irredutível.'], '√2 é irracional'],
  ],
  mistakes: [
    ['Provar com exemplos.', 'Exemplos ilustram; para provar “todo”, use variáveis.'],
    ['Confundir recíproca com contrapositiva.', 'Só a contrapositiva é equivalente.'],
    ['Negar “todo” como “nenhum”.', 'A negação de “todo x é P” é “algum x não é P”.'],
  ],
  summary: ['P → Q equivale a não Q → não P.', 'Um contraexemplo derruba uma afirmação universal.', 'Par = 2k; ímpar = 2k + 1.', 'Absurdo: supor o contrário e chegar a uma contradição.'],
  checks: [['Qual é a contrapositiva de “se chove, a rua molha”?', 'Se a rua não molha, não chove']],
  links: [['m25.t07', 'Raciocínio lógico.'], ['m01.t15', 'Noções de conjuntos.'], ['m06.t01', 'Expressões algébricas.']],
  exercises: [
    mc('EASY', 'concept', 'contrapositiva', 'Qual é a contrapositiva de “se n é múltiplo de 4, então n é par”?', 'Se n não é par, então n não é múltiplo de 4.', [['Se n é par, então n é múltiplo de 4.', 'Essa é a recíproca, e é falsa (6).'], ['Se n não é múltiplo de 4, então n não é par.', 'Essa é a inversa, também falsa.'], ['n é múltiplo de 4 e não é par.', 'Isso é a negação.']], ['Contrapositiva: não Q → não P.']),
    mc('EASY', 'concept', 'contraexemplo', 'Qual número é contraexemplo para “todo número primo é ímpar”?', '2', [['3', '3 é primo e ímpar.'], ['9', '9 não é primo.'], ['1', '1 não é primo.']], ['2 é primo e par.']),
    mc('MEDIUM', 'concept', 'negacao', 'Qual é a negação de “todo aluno passou”?', 'Algum aluno não passou.', [['Nenhum aluno passou.', 'Basta um não ter passado.'], ['Todo aluno reprovou.', 'Exagera a negação.'], ['Algum aluno passou.', 'Isso é compatível com a frase original.']], ['Não (todo x é P) = existe x não P.']),
    mc('MEDIUM', 'direct', 'direta', 'Na demonstração de que a soma de um par e um ímpar é ímpar, qual expressão aparece?', '2a + (2b + 1) = 2(a + b) + 1', [['2a + 2b = 2(a + b)', 'Essa é a soma de dois pares.'], ['(2a + 1) + (2b + 1) = 2(a + b + 1)', 'Essa é a soma de dois ímpares.'], ['2a·(2b + 1) = 2(2ab + a)', 'Isso é produto.']], ['Par = 2a; ímpar = 2b + 1.']),
    mc('HARD', 'multi-step', 'contrapositiva-prova', 'Para provar “se n² é par, então n é par”, qual é o caminho mais simples?', 'Provar que se n é ímpar, então n² é ímpar.', [['Provar que se n é par, então n² é par.', 'Essa é a recíproca.'], ['Testar n = 2, 4 e 6.', 'Exemplos não provam.'], ['Provar que se n² é ímpar, então n é ímpar.', 'Essa é a inversa, não a contrapositiva.']], ['Contrapositiva: n ímpar → n² ímpar.', '(2k + 1)² = 2(2k² + 2k) + 1.']),
    mc('HARD', 'interpretation', 'implicacao', 'A afirmação “se 2 + 2 = 5, então a Lua é de queijo” é verdadeira ou falsa?', 'Verdadeira, porque a hipótese é falsa', [['Falsa, porque a conclusão é falsa', 'P → Q só é falsa com P verdadeira e Q falsa.'], ['Falsa, porque não há relação entre as frases', 'A implicação lógica não exige relação.'], ['Não tem valor lógico', 'É uma proposição composta com valor definido.']], ['P falsa → implicação verdadeira.']),
  ],
});

const t02 = lesson(42, 2, {
  title: 'Indução matemática',
  objective: 'Provar afirmações sobre todos os naturais com base e passo indutivo.',
  diagnostic: ['Quanto é 1 + 2 + 3 + … + 10?', '55', '10·11/2.'],
  intro: 'Pense numa fila infinita de dominós: se o primeiro cai, e cada um que cai derruba o próximo, todos caem. A indução é isso: provar o caso inicial e provar que “se vale para n, vale para n + 1”. Assim se provam fórmulas para infinitos números com um número finito de passos.',
  concepts: [
    ['Base', 'Verifique a afirmação para o primeiro valor (geralmente n = 1).'],
    ['Hipótese de indução', 'Suponha que a afirmação vale para um n qualquer.'],
    ['Passo indutivo', 'Use a hipótese para provar que vale para n + 1.'],
    ['Usos', 'Fórmulas de somas, desigualdades (2ⁿ > n) e divisibilidade (3 divide n³ − n).'],
  ],
  steps: [
    ['Verifique a base.', 'O primeiro dominó cai.'],
    ['Escreva a hipótese para n e o objetivo para n + 1.', 'Deixa claro o que provar.'],
    ['Transforme o caso n + 1 até aparecer o caso n e use a hipótese.', 'Cada dominó derruba o próximo.'],
  ],
  examples: [
    ['Soma', 'multi-step', 'Prove que 1 + 2 + … + n = n(n + 1)/2.', ['Base: 1 = 1·2/2.', 'Hipótese: vale para n.', 'n(n + 1)/2 + (n + 1) = (n + 1)(n + 2)/2.'], 'Vale para todo n ≥ 1'],
    ['Divisibilidade', 'direct', 'Prove que 4ⁿ − 1 é múltiplo de 3.', ['Base: 4 − 1 = 3.', '4ⁿ⁺¹ − 1 = 4(4ⁿ − 1) + 3.', 'Soma de múltiplos de 3.'], 'Vale para todo n ≥ 1'],
  ],
  mistakes: [
    ['Pular a base.', 'Sem a base, a cadeia de dominós não começa.'],
    ['Supor o que se quer provar (para n + 1).', 'A hipótese é só para n.'],
    ['Achar que verificar muitos casos substitui o passo.', 'n² − n + 41 é primo até 40, mas não para n = 41.'],
  ],
  summary: ['Base + passo indutivo.', 'Hipótese: vale para n; objetivo: n + 1.', 'Reescreva o caso n + 1 para usar o caso n.', 'Serve para somas, desigualdades e divisibilidade.'],
  checks: [['Na indução, o que se prova primeiro?', 'A base']],
  links: [[1, 'Técnicas de demonstração.'], ['m12.t03', 'Soma da PA.'], ['m12.t07', 'Sequências recorrentes.']],
  exercises: [
    mc('EASY', 'concept', 'etapas', 'Quais são as duas etapas da indução matemática?', 'Base e passo indutivo', [['Hipótese e contraexemplo', 'Contraexemplo serve para derrubar afirmações.'], ['Base e verificação de 10 casos', 'Casos isolados não provam.'], ['Absurdo e contrapositiva', 'São outras técnicas.']], ['Base: n = 1. Passo: n → n + 1.']),
    mc('EASY', 'direct', 'base', 'Para provar que 1 + 3 + 5 + … + (2n − 1) = n², qual é a verificação da base?', '1 = 1²', [['1 + 3 = 2²', 'Esse é o caso n = 2.'], ['2n − 1 = n²', 'Isso não é a base.'], ['0 = 0²', 'A soma começa em n = 1.']], ['n = 1: soma = 1 = 1².']),
    mc('MEDIUM', 'multi-step', 'passo-soma', 'No passo indutivo de 1 + 3 + … + (2n − 1) = n², o que se soma a n² para obter o caso n + 1?', '2n + 1', [['2n − 1', 'O próximo ímpar é 2(n + 1) − 1 = 2n + 1.'], ['n + 1', 'Soma-se um número ímpar.'], ['2n', '2n é par.']], ['n² + 2n + 1 = (n + 1)².']),
    mc('MEDIUM', 'direct', 'formula', 'Usando a fórmula provada por indução, quanto é 1 + 2 + … + 100?', '5 050', [['5 000', '100·101/2.'], ['10 100', 'Faltou dividir por 2.'], ['4 950', 'Isso é até 99.']], ['100·101/2 = 5 050.']),
    mc('HARD', 'multi-step', 'divisibilidade', 'No passo indutivo para “5ⁿ − 1 é múltiplo de 4”, qual reescrita é usada?', '5ⁿ⁺¹ − 1 = 5(5ⁿ − 1) + 4', [['5ⁿ⁺¹ − 1 = 5ⁿ − 1 + 5', '5ⁿ⁺¹ = 5·5ⁿ, não 5ⁿ + 5.'], ['5ⁿ⁺¹ − 1 = (5 − 1)ⁿ⁺¹', 'Potência não se distribui assim.'], ['5ⁿ⁺¹ − 1 = 4(5ⁿ − 1) + 1', '5·5ⁿ − 1 = 5(5ⁿ − 1) + 4.']], ['5·5ⁿ − 5 + 4 = 5(5ⁿ − 1) + 4.', 'As duas parcelas são múltiplas de 4.']),
    mc('HARD', 'interpretation', 'falha', '“Todos os cavalos têm a mesma cor”: a “prova” por indução falha em qual passo?', 'No passo de n = 1 para n = 2, em que os dois grupos não se sobrepõem', [['Na base n = 1', 'Um cavalo tem mesmo a mesma cor que ele mesmo.'], ['Em todos os passos', 'O argumento funciona a partir de n = 2.'], ['Não falha', 'A conclusão é falsa, então há erro.']], ['Com 2 cavalos, os grupos de 1 não têm cavalo em comum.']),
  ],
});

const t03 = lesson(42, 3, {
  title: 'Divisibilidade e algoritmo de Euclides',
  objective: 'Usar a divisão euclidiana, calcular o MDC pelo algoritmo de Euclides e escrever o MDC como combinação.',
  diagnostic: ['Qual é o MDC de 12 e 18?', '6', 'Maior divisor comum.'],
  intro: 'Para números grandes, fatorar é lento. O algoritmo de Euclides acha o MDC com divisões sucessivas, de forma muito rápida. Ele é usado até hoje dentro da criptografia que protege a internet.',
  concepts: [
    ['Divisão euclidiana', 'Para a e b > 0, existem únicos q e r com a = bq + r e 0 ≤ r < b.'],
    ['Divisibilidade', 'b divide a quando o resto é 0. Se d divide a e b, d divide qualquer combinação ax + by.'],
    ['Euclides', 'MDC(a, b) = MDC(b, r). Repita até o resto zerar; o último resto não nulo é o MDC.'],
    ['Bézout', 'Existem inteiros x e y com ax + by = MDC(a, b). Se o MDC é 1, a e b são primos entre si.'],
  ],
  steps: [
    ['Divida o maior pelo menor e anote o resto.', 'a = bq + r.'],
    ['Troque (a, b) por (b, r) e repita.', 'O MDC não muda.'],
    ['Pare quando o resto for 0: o MDC é o último divisor.', 'Fim do algoritmo.'],
  ],
  examples: [
    ['MDC', 'direct', 'MDC(252, 105)?', ['252 = 105·2 + 42.', '105 = 42·2 + 21.', '42 = 21·2 + 0.'], '21'],
    ['Bézout', 'multi-step', 'Escreva 1 = 7x + 5y com x, y inteiros.', ['7 = 5·1 + 2; 5 = 2·2 + 1.', '1 = 5 − 2·2 = 5 − 2(7 − 5) = 3·5 − 2·7.'], 'x = −2, y = 3'],
  ],
  mistakes: [
    ['Usar resto negativo ou maior que o divisor.', 'O resto fica entre 0 e b − 1.'],
    ['Parar no resto 0 e dizer que o MDC é 0.', 'O MDC é o último resto não nulo.'],
    ['Achar que MDC(a, b) = 1 exige a ou b primo.', '8 e 15 são primos entre si sem serem primos.'],
  ],
  summary: ['a = bq + r, com 0 ≤ r < b.', 'MDC(a, b) = MDC(b, r).', 'Último resto não nulo é o MDC.', 'Bézout: ax + by = MDC.'],
  checks: [['Resto de 100 por 7?', '2']],
  links: [[1, 'Demonstrações.'], ['m01.t10', 'MMC e MDC.'], ['m01.t08', 'Critérios de divisibilidade.']],
  exercises: [
    mc('EASY', 'direct', 'divisao', 'Na divisão de 85 por 9, quais são o quociente e o resto?', 'q = 9, r = 4', [['q = 9, r = 5', '9·9 = 81; 85 − 81 = 4.'], ['q = 8, r = 13', 'O resto deve ser menor que 9.'], ['q = 10, r = −5', 'O resto não pode ser negativo.']], ['85 = 9·9 + 4.']),
    mc('EASY', 'direct', 'mdc', 'Qual é o MDC(48, 18) pelo algoritmo de Euclides?', '6', [['3', '48 = 18·2 + 12; 18 = 12·1 + 6; 12 = 6·2.'], ['12', '12 é um resto intermediário.'], ['144', '144 é o MMC.']], ['Último resto não nulo: 6.']),
    mc('MEDIUM', 'multi-step', 'euclides', 'Qual é o MDC(391, 299)?', '23', [['1', '391 = 299 + 92; 299 = 92·3 + 23; 92 = 23·4.'], ['92', '92 é o primeiro resto.'], ['13', '13 divide 299, mas não 391.']], ['391 = 299·1 + 92.', '299 = 92·3 + 23.', '92 = 23·4 + 0.']),
    mc('MEDIUM', 'concept', 'primos-entre-si', 'Qual par é formado por números primos entre si?', '9 e 16', [['12 e 18', 'MDC = 6.'], ['15 e 25', 'MDC = 5.'], ['14 e 21', 'MDC = 7.']], ['MDC(9, 16) = 1.']),
    mc('HARD', 'multi-step', 'bezout', 'Quais inteiros x, y satisfazem 11x + 4y = 1?', 'x = 3, y = −8', [['x = 1, y = −3', '11 − 12 = −1.'], ['x = 3, y = 8', '33 + 32 = 65.'], ['x = 2, y = −5', '22 − 20 = 2.']], ['33 − 32 = 1.']),
    mc('HARD', 'context', 'ladrilhos', 'Um piso de 330 cm por 210 cm será coberto por ladrilhos quadrados iguais, os maiores possíveis, sem cortes. Qual é o lado do ladrilho?', '30 cm', [['10 cm', 'Há divisor comum maior.'], ['15 cm', '15 serve, mas não é o maior: 30 também divide 330 e 210.'], ['70 cm', '70 não divide 330.']], ['330 = 210 + 120; 210 = 120 + 90; 120 = 90 + 30; 90 = 30·3.', 'MDC = 30.']),
  ],
});

const t04 = lesson(42, 4, {
  title: 'Congruências e aritmética modular',
  objective: 'Operar com congruências, calcular restos de potências grandes e resolver congruências lineares simples.',
  diagnostic: ['Se hoje é segunda, que dia será daqui a 10 dias?', 'Quinta-feira', '10 = 7 + 3.'],
  intro: 'A aritmética modular é a “aritmética do relógio”: depois de 12 horas, volta-se ao começo. Dizer que a ≡ b (mod n) é dizer que a e b deixam o mesmo resto na divisão por n. Com isso, calculamos restos de números gigantes sem escrevê-los.',
  concepts: [
    ['Congruência', 'a ≡ b (mod n) quando n divide a − b. Ex.: 17 ≡ 2 (mod 5).'],
    ['Operações', 'Se a ≡ b e c ≡ d (mod n), então a + c ≡ b + d e a·c ≡ b·d (mod n). Também aᵏ ≡ bᵏ.'],
    ['Potências', 'Procure uma potência que dê 1 ou −1: ex. 2³ = 8 ≡ 1 (mod 7).'],
    ['Inverso', 'a tem inverso módulo n quando MDC(a, n) = 1: existe x com ax ≡ 1 (mod n).'],
  ],
  steps: [
    ['Reduza a base ao seu resto módulo n.', 'Números menores.'],
    ['Procure uma potência que dê 1 (ou −1).', 'Cria um ciclo.'],
    ['Divida o expoente pelo tamanho do ciclo e use o resto.', 'Reduz o expoente.'],
  ],
  examples: [
    ['Resto de potência', 'direct', 'Qual o resto de 2¹⁰⁰ por 7?', ['2³ ≡ 1 (mod 7).', '100 = 3·33 + 1.', '2¹⁰⁰ ≡ 2.'], '2'],
    ['Último algarismo', 'context', 'Qual é o último algarismo de 3²⁰²⁶?', ['3⁴ = 81 ≡ 1 (mod 10).', '2026 = 4·506 + 2.', '3² = 9.'], '9'],
  ],
  mistakes: [
    ['Reduzir o expoente módulo n.', 'O expoente se reduz pelo tamanho do ciclo, não por n.'],
    ['Dividir dos dois lados sem cuidado.', '2·3 ≡ 2·0 (mod 6), mas 3 ≢ 0: só se cancela quando MDC(a, n) = 1.'],
    ['Esquecer que restos negativos são válidos.', '−1 ≡ n − 1 (mod n) e costuma simplificar as contas.'],
  ],
  summary: ['a ≡ b (mod n): mesmo resto.', 'Somas, produtos e potências respeitam a congruência.', 'Ache o ciclo das potências.', 'Inverso existe se MDC(a, n) = 1.'],
  checks: [['23 mod 5?', '3']],
  links: [[3, 'Divisibilidade e Euclides.'], ['m04.t01', 'Potências.'], ['m01.t07', 'Múltiplos e divisores.']],
  exercises: [
    mc('EASY', 'direct', 'resto', 'Quanto vale 47 mod 6?', '5', [['7', 'O resto é menor que 6.'], ['1', '6·7 = 42; 47 − 42 = 5.'], ['3', '47 = 6·7 + 5.']], ['47 = 6·7 + 5.']),
    mc('EASY', 'concept', 'congruencia', 'Qual afirmação é verdadeira?', '29 ≡ 5 (mod 8)', [['29 ≡ 4 (mod 8)', '29 − 4 = 25 não é múltiplo de 8.'], ['29 ≡ 3 (mod 8)', '29 − 3 = 26 não é múltiplo de 8.'], ['29 ≡ 1 (mod 8)', '29 − 1 = 28 não é múltiplo de 8.']], ['29 − 5 = 24 = 8·3.']),
    mc('MEDIUM', 'multi-step', 'potencia', 'Qual é o resto de 3¹⁰⁰ por 4?', '1', [['3', '3 ≡ −1 (mod 4) e o expoente é par.'], ['0', '3¹⁰⁰ é ímpar.'], ['2', '(−1)¹⁰⁰ = 1.']], ['3 ≡ −1 (mod 4).', '(−1)¹⁰⁰ = 1.']),
    mc('MEDIUM', 'context', 'calendario', 'Se 1º de janeiro de um ano não bissexto cai numa quarta-feira, em que dia cai 1º de janeiro do ano seguinte?', 'Quinta-feira', [['Quarta-feira', '365 ≡ 1 (mod 7).'], ['Sexta-feira', 'Isso seria após ano bissexto.'], ['Terça-feira', 'Avança, não recua.']], ['365 = 7·52 + 1.']),
    mc('HARD', 'multi-step', 'ultimo-algarismo', 'Qual é o último algarismo de 7²⁰²⁵?', '7', [['9', '7² termina em 9; 2025 ≡ 1 (mod 4).'], ['1', '7⁴ termina em 1; o expoente não é múltiplo de 4.'], ['3', '7³ termina em 3.']], ['Ciclo 7, 9, 3, 1 (tamanho 4).', '2025 = 4·506 + 1 → 7.']),
    mc('HARD', 'multi-step', 'linear', 'Resolva 3x ≡ 4 (mod 7).', 'x ≡ 6 (mod 7)', [['x ≡ 4/3', 'Use o inverso de 3 módulo 7.'], ['x ≡ 5 (mod 7)', '3·5 = 15 ≡ 1.'], ['x ≡ 1 (mod 7)', '3·1 = 3 ≢ 4.']], ['Inverso de 3: 5 (3·5 = 15 ≡ 1).', 'x ≡ 5·4 = 20 ≡ 6.']),
  ],
});

const t05 = lesson(42, 5, {
  title: 'Grafos',
  objective: 'Representar relações com grafos, usar graus de vértices e reconhecer caminhos eulerianos e árvores.',
  diagnostic: ['Num grupo de 4 pessoas, quantos apertos de mão há se todos se cumprimentam?', '6', 'C(4, 2).'],
  intro: 'Um grafo é um desenho de pontos (vértices) ligados por linhas (arestas). Ele modela redes sociais, mapas, circuitos e rotas de entrega. Muitas perguntas difíceis de enunciar viram perguntas simples sobre esse desenho.',
  concepts: [
    ['Vértices e arestas', 'Grau de um vértice é o número de arestas nele. A soma dos graus é 2 vezes o número de arestas.'],
    ['Grafo completo', 'Kₙ liga todos os pares: tem C(n, 2) = n(n − 1)/2 arestas.'],
    ['Caminho euleriano', 'Passa por cada aresta uma vez. Num grafo conexo, existe se há 0 ou 2 vértices de grau ímpar.'],
    ['Árvore', 'Grafo conexo sem ciclos. Com n vértices tem n − 1 arestas.'],
  ],
  steps: [
    ['Identifique quem são os vértices e o que é aresta.', 'Modela o problema.'],
    ['Conte os graus.', 'A maior parte das propriedades depende deles.'],
    ['Aplique o resultado adequado (soma dos graus, Euler, árvore).', 'Responde a pergunta.'],
  ],
  examples: [
    ['Apertos de mão', 'direct', 'Em K₆, quantas arestas há?', ['6·5/2.'], '15'],
    ['Pontes', 'context', 'Um bairro tem 4 praças com graus 3, 3, 3 e 3 (em ruas). Dá para percorrer todas as ruas uma vez só?', ['4 vértices de grau ímpar.', 'É preciso 0 ou 2.'], 'Não'],
  ],
  mistakes: [
    ['Achar que a soma dos graus pode ser ímpar.', 'É sempre 2 vezes o número de arestas: par.'],
    ['Confundir caminho euleriano (arestas) com hamiltoniano (vértices).', 'Euler: cada aresta uma vez; Hamilton: cada vértice uma vez.'],
    ['Contar arestas de Kₙ como n².', 'São n(n − 1)/2: cada par uma vez.'],
  ],
  summary: ['Soma dos graus = 2 × arestas.', 'Kₙ tem n(n − 1)/2 arestas.', 'Euleriano: 0 ou 2 vértices ímpares.', 'Árvore: n vértices e n − 1 arestas.'],
  checks: [['Uma árvore com 10 vértices tem quantas arestas?', '9']],
  links: [[4, 'Aritmética modular.'], ['m19.t06', 'Combinação.'], ['m25.t01', 'Matrizes.']],
  exercises: [
    mc('EASY', 'direct', 'soma-graus', 'Um grafo tem 7 arestas. Qual é a soma dos graus dos vértices?', '14', [['7', 'Cada aresta conta duas vezes.'], ['49', 'Não é 7².'], ['21', '2·7 = 14.']], ['Soma = 2·7.']),
    mc('EASY', 'direct', 'completo', 'Quantas arestas tem o grafo completo K₅?', '10', [['20', 'Divida por 2.'], ['25', 'Não é n².'], ['5', 'Isso é o número de vértices.']], ['5·4/2 = 10.']),
    mc('MEDIUM', 'concept', 'arvore', 'Uma rede de 12 computadores ligados sem ciclos, todos conectados, tem quantos cabos?', '11', [['12', 'Árvore: n − 1.'], ['66', '66 é K₁₂.'], ['6', 'Cada computador precisa se conectar.']], ['n − 1 = 11.']),
    mc('MEDIUM', 'interpretation', 'euler', 'Um grafo conexo tem vértices de graus 2, 2, 3, 3 e 4. Existe caminho que passa por todas as arestas uma única vez?', 'Sim, começando num vértice de grau 3 e terminando no outro', [['Não, porque há vértices de grau ímpar', 'Até 2 vértices ímpares é permitido.'], ['Sim, e ele pode começar em qualquer vértice', 'Com 2 ímpares, começa e termina neles.'], ['Não, porque há um vértice de grau 4', 'Grau par não atrapalha.']], ['2 vértices de grau ímpar → caminho euleriano.']),
    mc('HARD', 'multi-step', 'graus-impossivel', 'É possível um grafo com vértices de graus 3, 3, 3, 2, 2?', 'Não, pois a soma dos graus (13) é ímpar', [['Sim, com 13 arestas', 'Arestas = soma/2.'], ['Sim, com 6,5 arestas', 'O número de arestas é inteiro.'], ['Não, pois há grau 2', 'Grau 2 é permitido.']], ['3 + 3 + 3 + 2 + 2 = 13, ímpar.']),
    mc('HARD', 'context', 'torneio', 'Num torneio, cada um de 8 times joga uma vez contra cada outro. Quantos jogos há?', '28', [['56', 'Cada jogo foi contado duas vezes.'], ['64', 'Não é 8².'], ['7', 'Isso é o número de jogos de um time.']], ['K₈: 8·7/2 = 28.']),
  ],
});

export const M42_LESSONS = byId([t01, t02, t03, t04, t05]);
