// Módulo 43 · Introdução à análise real e à álgebra abstrata (pack 35)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(43, 1, {
  title: 'Os números reais e o supremo',
  objective: 'Entender cotas, supremo e ínfimo, e o axioma que torna os reais “sem buracos”.',
  diagnostic: ['Qual é o maior número do intervalo [0, 1]?', '1', 'O intervalo é fechado.'],
  intro: 'Os racionais têm “buracos”: o conjunto dos racionais com x² < 2 não tem um racional que seja o seu menor limite superior, porque √2 não é racional. Os números reais tapam esses buracos. Essa propriedade, chamada completude, é o que faz o Cálculo funcionar.',
  concepts: [
    ['Cota superior', 'M é cota superior de A se a ≤ M para todo a de A. Ex.: 5 e 100 são cotas superiores de (0, 1).'],
    ['Supremo', 'É a menor cota superior: sup A. Pode não pertencer a A: sup (0, 1) = 1.'],
    ['Máximo', 'É o supremo quando ele pertence ao conjunto. (0, 1) não tem máximo; [0, 1] tem máximo 1.'],
    ['Completude', 'Todo conjunto de reais não vazio e limitado superiormente tem supremo real. Nos racionais isso falha.'],
  ],
  steps: [
    ['Verifique se o conjunto é limitado superiormente.', 'Sem cota, não há supremo real.'],
    ['Encontre uma cota superior candidata.', 'Ex.: o “limite” dos elementos.'],
    ['Mostre que nenhuma cota menor funciona: para todo ε > 0, há elemento maior que a cota menos ε.', 'Garante que é a menor.'],
  ],
  examples: [
    ['Sequência', 'direct', 'Qual é o supremo de A = {1 − 1/n : n ≥ 1}?', ['Elementos: 0, 1/2, 2/3, 3/4…', 'Todos menores que 1 e chegam tão perto quanto se queira.'], 'sup A = 1 (sem máximo)'],
    ['Racionais', 'concept', 'O conjunto dos racionais positivos com x² < 2 tem supremo racional?', ['O supremo real seria √2.', '√2 não é racional.'], 'Não'],
  ],
  mistakes: [
    ['Achar que o supremo sempre pertence ao conjunto.', 'sup (0, 1) = 1, que não está em (0, 1).'],
    ['Confundir “uma cota superior” com “o supremo”.', 'O supremo é a menor delas.'],
    ['Achar que todo conjunto tem supremo.', 'ℕ não é limitado superiormente.'],
  ],
  summary: ['Cota superior: maior ou igual a todos.', 'Supremo: menor cota superior.', 'Máximo: supremo que pertence ao conjunto.', 'Completude: limitado e não vazio → tem supremo real.'],
  checks: [['sup de [2, 5)?', '5']],
  links: [['m01.t14', 'Conjuntos numéricos.'], ['m42.t01', 'Técnicas de demonstração.'], ['m34.t01', 'Ideia de limite.']],
  exercises: [
    mc('EASY', 'direct', 'supremo', 'Qual é o supremo de (−3, 7)?', '7', [['−3', '−3 é o ínfimo.'], ['6,99', 'Há elementos maiores, como 6,999.'], ['Não existe', 'O conjunto é limitado.']], ['A menor cota superior é 7.']),
    mc('EASY', 'concept', 'maximo', 'Qual conjunto tem máximo?', '[0, 4]', [['(0, 4)', 'O 4 não pertence.'], ['{x : x < 4}', 'O 4 não pertence.'], ['ℕ', 'Não é limitado.']], ['4 pertence a [0, 4].']),
    mc('MEDIUM', 'direct', 'sequencia', 'Qual é o ínfimo de {1/n : n ≥ 1}?', '0', [['1', '1 é o máximo.'], ['1/n', 'O ínfimo é um número.'], ['Não existe', 'O conjunto é limitado inferiormente por 0.']], ['1/n > 0 e chega tão perto de 0 quanto se queira.']),
    mc('MEDIUM', 'concept', 'cota', 'Qual afirmação sobre A = (0, 1) é verdadeira?', '2 é cota superior, mas não é o supremo', [['2 é o supremo', 'O supremo é a menor cota: 1.'], ['0,999 é cota superior', '0,9995 está em A.'], ['A tem máximo 1', '1 não pertence a A.']], ['Cotas: todo M ≥ 1.', 'sup = 1.']),
    mc('HARD', 'interpretation', 'completude', 'Por que o conjunto {x ∈ ℚ : x > 0 e x² < 2} mostra que ℚ não é completo?', 'É limitado, mas sua menor cota superior, √2, não é racional', [['Porque não é limitado', 'É limitado por 2.'], ['Porque é vazio', 'Contém 1.'], ['Porque seu supremo é 2', '2 é cota, mas não a menor.']], ['Em ℝ, sup = √2.', '√2 ∉ ℚ.']),
    mc('HARD', 'multi-step', 'epsilon', 'Para mostrar que 1 = sup {1 − 1/n}, dado ε = 0,01, qual n garante 1 − 1/n > 1 − ε?', 'n = 101', [['n = 100', '1 − 1/100 = 0,99, que não é maior que 0,99.'], ['n = 10', '1 − 1/10 = 0,9.'], ['n = 1', '1 − 1 = 0.']], ['Precisa 1/n < 0,01 → n > 100.']),
  ],
});

const t02 = lesson(43, 2, {
  title: 'Limite de sequências com rigor',
  objective: 'Usar a definição com ε e N para provar e entender convergência de sequências.',
  diagnostic: ['Para que valor 1/n se aproxima quando n cresce?', '0', 'O denominador cresce.'],
  intro: '“Se aproxima” é vago. A definição rigorosa transforma a ideia num desafio: para qualquer margem ε que alguém escolha, por menor que seja, você precisa achar um ponto N a partir do qual todos os termos ficam dentro dessa margem.',
  concepts: [
    ['Definição', 'aₙ → L se, para todo ε > 0, existe N tal que n > N implica a distância entre aₙ e L menor que ε.'],
    ['Como ler', 'ε é a tolerância; N é a partir de quando a tolerância é respeitada. N pode depender de ε.'],
    ['Unicidade', 'Uma sequência convergente tem um único limite.'],
    ['Monótona e limitada', 'Toda sequência crescente e limitada converge (para o supremo dos termos), graças à completude.'],
  ],
  steps: [
    ['Escreva a distância entre aₙ e L e simplifique.', 'Transforma em expressão em n.'],
    ['Imponha distância < ε e isole n.', 'Descobre o N.'],
    ['Escolha N e confira que serve para todo n > N.', 'Completa a prova.'],
  ],
  examples: [
    ['Prova', 'direct', 'Mostre que 1/n → 0: que N serve para ε = 0,001?', ['1/n < 0,001 ↔ n > 1 000.'], 'N = 1 000'],
    ['Fração', 'multi-step', 'Mostre que (2n + 1)/n → 2: que N serve para ε?', ['Distância: 1/n.', '1/n < ε ↔ n > 1/ε.'], 'N = 1/ε (ou o inteiro acima)'],
  ],
  mistakes: [
    ['Escolher N antes de ε.', 'Primeiro vem ε (qualquer); N depende dele.'],
    ['Achar que convergir é “chegar” no limite.', '1/n nunca é 0, mas converge a 0.'],
    ['Achar que limitada implica convergente.', '(−1)ⁿ é limitada e não converge.'],
  ],
  summary: ['Para todo ε, existe N, a partir do qual aₙ fica a menos de ε de L.', 'N depende de ε.', 'Limite é único.', 'Monótona e limitada → converge.'],
  checks: [['(−1)ⁿ converge?', 'Não']],
  links: [[1, 'Supremo e completude.'], ['m37.t01', 'Sequências e convergência.'], ['m34.t03', 'Limites no infinito.']],
  exercises: [
    mc('EASY', 'direct', 'limite', 'Qual é o limite de aₙ = 5 + 3/n?', '5', [['8', '3/n → 0.'], ['3', 'O 5 permanece.'], ['Não existe', 'A sequência converge.']], ['3/n → 0.']),
    mc('EASY', 'concept', 'divergente', 'Qual sequência NÃO converge?', 'aₙ = (−1)ⁿ', [['aₙ = 1/n²', 'Converge a 0.'], ['aₙ = 7', 'Constante converge.'], ['aₙ = (n + 1)/n', 'Converge a 1.']], ['(−1)ⁿ alterna entre −1 e 1.']),
    mc('MEDIUM', 'direct', 'n-epsilon', 'Para provar 1/n → 0 com ε = 0,05, a partir de qual N todos os termos servem?', 'N = 20', [['N = 5', '1/6 ≈ 0,17 > 0,05.'], ['N = 0,05', 'N é um índice da sequência.'], ['N = 2', '1/3 > 0,05.']], ['1/n < 0,05 ↔ n > 20.']),
    mc('MEDIUM', 'multi-step', 'fracao', 'Para aₙ = (3n + 2)/n → 3, qual é a distância até o limite?', '2/n', [['3/n', '(3n + 2)/n − 3 = 2/n.'], ['2', 'Divida por n.'], ['5/n', 'Subtraia 3.']], ['(3n + 2)/n − 3 = 2/n.']),
    mc('HARD', 'multi-step', 'n-geral', 'Para aₙ = (3n + 2)/n → 3 e ε dado, que N garante distância < ε?', 'N = 2/ε', [['N = ε/2', '2/n < ε ↔ n > 2/ε.'], ['N = 3/ε', 'A distância é 2/n.'], ['N = 2ε', 'Inverta: n > 2/ε.']], ['2/n < ε ↔ n > 2/ε.']),
    mc('HARD', 'interpretation', 'monotona', 'A sequência aₙ = 1 + 1/2 + 1/4 + … + 1/2ⁿ é crescente e limitada por 2. O que se conclui?', 'Ela converge, e o limite é no máximo 2', [['Ela diverge, pois sempre cresce', 'Crescer não impede convergir.'], ['Ela converge para 1', 'Os termos passam de 1.'], ['Nada se conclui', 'Monótona e limitada converge.']], ['Teorema da sequência monótona.', 'De fato converge a 2.']),
  ],
});

const t03 = lesson(43, 3, {
  title: 'Continuidade com rigor',
  objective: 'Usar a definição de continuidade com ε e δ e aplicar o teorema do valor intermediário e de Weierstrass.',
  diagnostic: ['f(x) = 2x é contínua?', 'Sim', 'Seu gráfico não tem saltos.'],
  intro: '“Desenhar sem tirar o lápis do papel” é uma boa intuição, mas não serve para provar nada. A definição rigorosa diz: pequenas mudanças em x geram pequenas mudanças em f(x). Dela saem teoremas que garantem raízes e máximos sem calcular nada.',
  concepts: [
    ['Definição ε-δ', 'f é contínua em a se, para todo ε > 0, existe δ > 0 tal que a distância de x a a menor que δ implica distância de f(x) a f(a) menor que ε.'],
    ['Funções lineares', 'Para f(x) = mx + b (m ≠ 0), basta δ = ε dividido pelo valor absoluto de m.'],
    ['Valor intermediário', 'Se f é contínua em [a, b] e f(a) e f(b) têm sinais opostos, f tem raiz entre a e b.'],
    ['Weierstrass', 'Uma função contínua num intervalo fechado e limitado [a, b] atinge máximo e mínimo.'],
  ],
  steps: [
    ['Escreva a distância entre f(x) e f(a) em função da distância entre x e a.', 'Relaciona as duas.'],
    ['Encontre δ que force a distância de f abaixo de ε.', 'Responde ao desafio.'],
    ['Para teoremas de existência, confira as hipóteses (contínua, intervalo fechado).', 'Sem hipótese, sem conclusão.'],
  ],
  examples: [
    ['δ para reta', 'direct', 'Para f(x) = 3x + 1, que δ serve para ε = 0,6?', ['Distância de f = 3·(distância de x).', '3δ = 0,6.'], 'δ = 0,2'],
    ['Raiz', 'context', 'x³ + x − 1 tem raiz em [0, 1]?', ['f(0) = −1 < 0; f(1) = 1 > 0.', 'Polinômio é contínuo.'], 'Sim, pelo valor intermediário'],
  ],
  mistakes: [
    ['Aplicar Weierstrass em intervalo aberto.', 'f(x) = 1/x em (0, 1] não tem máximo.'],
    ['Usar o valor intermediário com função descontínua.', 'Sem continuidade, o gráfico pode “pular” o zero.'],
    ['Achar que δ não depende de ε.', 'Quanto menor o ε, em geral menor o δ.'],
  ],
  summary: ['Contínua: para todo ε existe δ.', 'Reta: δ = ε/(valor absoluto de m).', 'Sinais opostos + contínua → raiz.', 'Contínua em [a, b] → tem máximo e mínimo.'],
  checks: [['f(x) = 5x: que δ serve para ε = 1?', '0,2']],
  links: [[2, 'Limite de sequências.'], ['m34.t04', 'Continuidade.'], ['m35.t04', 'Máximos e mínimos.']],
  exercises: [
    mc('EASY', 'direct', 'delta-reta', 'Para f(x) = 2x, que δ serve para ε = 0,1?', '0,05', [['0,2', 'Divida ε por 2.'], ['0,1', 'A distância em f é o dobro.'], ['2', 'δ deve ser pequeno.']], ['2δ = 0,1 → δ = 0,05.']),
    mc('EASY', 'concept', 'tvi', 'f é contínua, f(1) = −2 e f(3) = 5. O que se garante?', 'f tem uma raiz entre 1 e 3', [['f é crescente', 'Não se sabe.'], ['f(2) = 1,5', 'Não se sabe o valor em 2.'], ['f não tem raiz', 'Os sinais opostos garantem raiz.']], ['Valor intermediário.']),
    mc('MEDIUM', 'multi-step', 'delta-geral', 'Para f(x) = −4x + 7, qual δ funciona para um ε qualquer?', 'δ = ε/4', [['δ = 4ε', 'A distância em f é 4 vezes maior.'], ['δ = −ε/4', 'δ é positivo.'], ['δ = ε/7', 'O 7 não influencia.']], ['Distância de f = 4·(distância de x).', 'δ = ε/4.']),
    mc('MEDIUM', 'concept', 'weierstrass', 'Em qual caso o teorema de Weierstrass garante máximo?', 'f(x) = x² em [−1, 2]', [['f(x) = 1/x em (0, 1]', 'Intervalo não fechado à esquerda.'], ['f(x) = x em (0, 1)', 'Intervalo aberto.'], ['f(x) = x² em [0, ∞)', 'Intervalo não limitado.']], ['Contínua em intervalo fechado e limitado.']),
    mc('HARD', 'context', 'raiz', 'Em qual intervalo o valor intermediário garante raiz de f(x) = x³ − 2x − 5?', '[2, 3]', [['[0, 1]', 'f(0) = −5 e f(1) = −6: mesmo sinal.'], ['[1, 2]', 'f(1) = −6 e f(2) = −1.'], ['[3, 4]', 'f(3) = 16 e f(4) = 51.']], ['f(2) = −1 < 0; f(3) = 16 > 0.']),
    mc('HARD', 'interpretation', 'hipotese', 'f(x) = 1/x tem f(−1) = −1 e f(1) = 1, mas não tem raiz. Por que isso não contradiz o valor intermediário?', 'f não é contínua em [−1, 1]', [['O teorema está errado', 'O teorema exige continuidade.'], ['1/x tem raiz em 0', '1/0 não existe.'], ['Os sinais não são opostos', '−1 e 1 têm sinais opostos.']], ['1/x não é definida em 0.']),
  ],
});

const t04 = lesson(43, 4, {
  title: 'Grupos',
  objective: 'Reconhecer grupos pelas suas propriedades e trabalhar com exemplos como inteiros, restos e simetrias.',
  diagnostic: ['Qual número somado a 5 dá 0?', '−5', 'Oposto.'],
  intro: 'Somar inteiros, girar um quadrado e somar horas no relógio têm a mesma estrutura: uma operação que combina dois elementos, com um elemento neutro e “desfazer” para cada elemento. Essa estrutura se chama grupo e aparece em química, física, criptografia e no cubo mágico.',
  concepts: [
    ['Definição', 'Conjunto G com operação ∗ que é fechada, associativa, tem elemento neutro e inverso para cada elemento.'],
    ['Exemplos', '(ℤ, +) com neutro 0; (ℤₙ, + mod n); rotações de um polígono; (ℚ sem o zero, ·).'],
    ['Abeliano', 'Quando a ∗ b = b ∗ a. As simetrias do triângulo (com reflexões) não são abelianas.'],
    ['Ordem', 'Número de elementos do grupo. Lagrange: a ordem de um subgrupo divide a ordem do grupo.'],
  ],
  steps: [
    ['Confira se a operação é fechada.', 'O resultado precisa ficar no conjunto.'],
    ['Encontre o neutro.', 'e ∗ a = a.'],
    ['Encontre o inverso de cada elemento e verifique a associatividade.', 'Completa a definição.'],
  ],
  examples: [
    ['Relógio', 'direct', 'Em (ℤ₁₂, + mod 12), qual é o inverso de 5?', ['5 + 7 = 12 ≡ 0.'], '7'],
    ['Não é grupo', 'concept', '(ℕ, +) é grupo?', ['Neutro 0 existe.', '3 não tem oposto em ℕ.'], 'Não'],
  ],
  mistakes: [
    ['Esquecer de verificar o inverso.', '(ℕ, +) falha justamente nele.'],
    ['Achar que todo grupo é comutativo.', 'Composição de simetrias pode depender da ordem.'],
    ['Incluir o 0 em (ℚ, ·).', '0 não tem inverso multiplicativo.'],
  ],
  summary: ['Grupo: fechado, associativo, com neutro e inversos.', 'Abeliano: comutativo.', 'ℤₙ com soma mod n é grupo.', 'Lagrange: ordem do subgrupo divide a do grupo.'],
  checks: [['Neutro de (ℤ, +)?', '0']],
  links: [[3, 'Continuidade com rigor.'], ['m42.t04', 'Aritmética modular.'], ['m38.t04', 'Transformações lineares.']],
  exercises: [
    mc('EASY', 'direct', 'inverso', 'Em (ℤ₈, + mod 8), qual é o inverso de 3?', '5', [['3', '3 + 3 = 6.'], ['−3', 'Os elementos são 0 a 7: −3 ≡ 5.'], ['1/3', 'A operação é soma.']], ['3 + 5 = 8 ≡ 0.']),
    mc('EASY', 'concept', 'nao-grupo', 'Por que (ℤ, ·) não é grupo?', '2 não tem inverso multiplicativo inteiro', [['Não tem neutro', 'O neutro é 1.'], ['Não é fechado', 'Produto de inteiros é inteiro.'], ['Não é associativo', 'A multiplicação é associativa.']], ['1/2 ∉ ℤ.']),
    mc('MEDIUM', 'direct', 'ordem-elemento', 'Em (ℤ₆, + mod 6), quantas vezes é preciso somar 2 consigo mesmo para chegar ao neutro 0?', '3', [['6', '2 + 2 + 2 = 6 ≡ 0.'], ['2', '2 + 2 = 4.'], ['1', '2 ≠ 0.']], ['2, 4, 0.']),
    mc('MEDIUM', 'concept', 'abeliano', 'Qual destes grupos não é abeliano?', 'Simetrias do triângulo equilátero (rotações e reflexões)', [['(ℤ, +)', 'Soma é comutativa.'], ['(ℤ₅, + mod 5)', 'Soma é comutativa.'], ['Rotações de um quadrado', 'Rotações em torno do mesmo centro comutam.']], ['Girar e refletir dá resultado diferente de refletir e girar.']),
    mc('HARD', 'multi-step', 'lagrange', 'Um grupo tem 12 elementos. Qual NÃO pode ser a ordem de um subgrupo?', '5', [['4', '4 divide 12.'], ['6', '6 divide 12.'], ['3', '3 divide 12.']], ['Lagrange: a ordem divide 12.', '5 não divide 12.']),
    mc('HARD', 'multi-step', 'multiplicativo', 'Em {1, 2, 3, 4} com multiplicação mod 5, qual é o inverso de 3?', '2', [['3', '3·3 = 9 ≡ 4.'], ['4', '3·4 = 12 ≡ 2.'], ['1/3', 'O inverso precisa estar no conjunto.']], ['3·2 = 6 ≡ 1.']),
  ],
});

const t05 = lesson(43, 5, {
  title: 'Anéis e corpos',
  objective: 'Reconhecer anéis e corpos e saber quando ℤₙ é um corpo.',
  diagnostic: ['Em ℤ, 2 tem inverso multiplicativo?', 'Não', '1/2 não é inteiro.'],
  intro: 'Nos inteiros dá para somar, subtrair e multiplicar, mas nem sempre dividir. Nos racionais e reais, dá para dividir por qualquer número não nulo. Anéis e corpos dão nome a essas duas situações e mostram que há “aritméticas” finitas onde a divisão funciona, base de códigos de correção de erros e da criptografia.',
  concepts: [
    ['Anel', 'Conjunto com soma (formando grupo abeliano) e multiplicação associativa, distributiva em relação à soma. Ex.: ℤ, polinômios, matrizes.'],
    ['Corpo', 'Anel comutativo com 1 em que todo elemento não nulo tem inverso multiplicativo. Ex.: ℚ, ℝ, ℂ.'],
    ['ℤₙ', 'É corpo exatamente quando n é primo. Ex.: ℤ₅ é corpo; ℤ₆ não é.'],
    ['Divisores de zero', 'a e b não nulos com a·b = 0. Em ℤ₆: 2·3 ≡ 0. Corpos não têm divisores de zero.'],
  ],
  steps: [
    ['Verifique soma e multiplicação (propriedades de anel).', 'Base da estrutura.'],
    ['Para corpo, teste se cada elemento não nulo tem inverso.', 'Divisão possível.'],
    ['Procure divisores de zero: se houver, não é corpo.', 'Atalho para descartar.'],
  ],
  examples: [
    ['ℤ₇', 'direct', 'Qual é o inverso de 3 em ℤ₇?', ['3·5 = 15 ≡ 1.'], '5'],
    ['ℤ₈', 'concept', 'ℤ₈ é corpo?', ['2·4 = 8 ≡ 0: divisores de zero.', '8 não é primo.'], 'Não'],
  ],
  mistakes: [
    ['Achar que todo anel é corpo.', 'ℤ é anel, mas 2 não tem inverso.'],
    ['Achar que ℤₙ é corpo para n ímpar.', 'ℤ₉ não é corpo: 3·3 ≡ 0.'],
    ['Cancelar fatores em anéis com divisores de zero.', 'Em ℤ₆, 2·3 = 2·0, mas 3 ≠ 0.'],
  ],
  summary: ['Anel: soma e multiplicação com distributiva.', 'Corpo: todo não nulo tem inverso.', 'ℤₙ é corpo se e só se n é primo.', 'Divisores de zero impedem ser corpo.'],
  checks: [['ℤ₁₁ é corpo?', 'Sim']],
  links: [[4, 'Grupos.'], ['m42.t03', 'Euclides e Bézout.'], ['m25.t03', 'Números complexos.']],
  exercises: [
    mc('EASY', 'concept', 'corpo', 'Qual destes é corpo?', 'ℚ', [['ℤ', '2 não tem inverso em ℤ.'], ['ℕ', 'Nem é anel: falta o oposto.'], ['ℤ₆', '6 não é primo.']], ['Todo racional não nulo tem inverso racional.']),
    mc('EASY', 'direct', 'inverso', 'Qual é o inverso de 2 em ℤ₅?', '3', [['2', '2·2 = 4.'], ['4', '2·4 = 8 ≡ 3.'], ['1/2', 'O inverso precisa estar em ℤ₅.']], ['2·3 = 6 ≡ 1.']),
    mc('MEDIUM', 'concept', 'zn-corpo', 'Para qual n o anel ℤₙ é corpo?', '13', [['15', '3·5 ≡ 0 em ℤ₁₅.'], ['9', '3·3 ≡ 0 em ℤ₉.'], ['12', '3·4 ≡ 0 em ℤ₁₂.']], ['13 é primo.']),
    mc('MEDIUM', 'direct', 'divisor-zero', 'Em ℤ₁₀, qual par é de divisores de zero?', '4 e 5', [['3 e 7', '21 ≡ 1.'], ['1 e 0', '0 é o próprio zero.'], ['9 e 9', '81 ≡ 1.']], ['4·5 = 20 ≡ 0.']),
    mc('HARD', 'multi-step', 'equacao', 'Resolva 3x + 2 = 0 em ℤ₇.', 'x = 4', [['x = −2/3', 'Use o inverso de 3 em ℤ₇.'], ['x = 5', '3·5 + 2 = 17 ≡ 3.'], ['x = 3', '3·3 + 2 = 11 ≡ 4.']], ['3x = −2 ≡ 5.', 'Inverso de 3 é 5: x = 25 ≡ 4.', 'Conferência: 12 + 2 = 14 ≡ 0.']),
    mc('HARD', 'interpretation', 'anel', 'As matrizes 2×2 reais formam anel. Por que não formam corpo?', 'Há matrizes não nulas sem inversa (determinante zero)', [['Porque a soma não é comutativa', 'A soma de matrizes é comutativa.'], ['Porque não há matriz identidade', 'A identidade existe.'], ['Porque a multiplicação não é associativa', 'Ela é associativa.']], ['Ex.: a matriz com todas as entradas 1 tem determinante 0.']),
  ],
});

export const M43_LESSONS = byId([t01, t02, t03, t04, t05]);
