// Módulo 11 · Exponencial e logaritmos
import {lesson, mc, num, money, byId} from './authoring.mjs';

const t01 = lesson(11, 1, {
  title: 'Crescimento e decaimento exponencial',
  objective: 'Reconhecer situações em que uma grandeza é multiplicada por um fator fixo a cada período e escrever o modelo V(t) = V₀·aᵗ.',
  diagnostic: ['Uma colônia de 100 bactérias dobra a cada hora. Quantas há após 3 horas?', '800', '100·2³ = 800.'],
  intro: 'Vírus que se espalham, dinheiro com juros compostos, medicamento eliminado pelo corpo: quando a mudança é proporcional ao que já existe, a grandeza é multiplicada por um mesmo fator a cada período. Isso é crescimento (ou decaimento) exponencial.',
  concepts: [['O modelo', 'Valor = valor inicial × fatorᵗ. O fator é quanto o valor é multiplicado a cada período, e t é o número de períodos.'], ['Crescimento', 'Fator maior que 1: o valor cresce. Ex.: +5% por ano é fator 1,05.'], ['Decaimento', 'Fator entre 0 e 1: o valor diminui. Ex.: cair pela metade a cada período é fator 0,5.'], ['Meia-vida e dobra', 'Meia-vida é o tempo para a quantidade cair à metade. Tempo de duplicação é o tempo para ela dobrar.']],
  steps: [
    ['Ache o valor inicial V₀.', 'É o valor em t = 0.'],
    ['Ache o fator a por período (1 + taxa ou 1 − taxa).', 'É o que multiplica a cada período.'],
    ['Conte os períodos e calcule V₀·aᵗ.', 'Atenção à unidade de tempo de cada período.'],
  ],
  examples: [
    ['Meia-vida', 'direct', 'Um material radioativo tem meia-vida de 5 anos. De 80 g, quanto resta após 20 anos?', ['20 ÷ 5 = 4 meias-vidas.', '80·(1/2)⁴ = 80/16 = 5.'], '5 g'],
    ['Vídeo viral', 'context', 'Um vídeo teve 2 000 visualizações e o número triplica a cada dia. Escreva o modelo e calcule após 4 dias.', ['V(t) = 2 000·3ᵗ.', 'V(4) = 2 000·81 = 162 000.'], '162 000'],
  ],
  mistakes: [
    ['Somar o fator em vez de multiplicar: 100 + 2·3.', 'Exponencial multiplica a cada período: 100·2³.'],
    ['Contar períodos errados: 20 anos com meia-vida 5 → expoente 20.', 'O expoente é o número de períodos: 20 ÷ 5 = 4.'],
    ['Usar a = 0,05 para crescimento de 5%.', 'O fator é 1,05.'],
  ],
  summary: ['V(t) = V₀·aᵗ.', 'a > 1 cresce; 0 < a < 1 decai.', 'Fator = 1 ± taxa.', 'Expoente = nº de períodos.'],
  checks: [['Fator para queda de 30% por período?', '0,7']],
  links: [['m04.t01', 'O modelo usa potências.'], ['m12.t06', 'É a versão contínua do crescimento geométrico.'], [2, 'Em seguida estudamos a função exponencial em si.']],
  exercises: [
    mc('EASY', 'direct', 'crescimento-exp', 'Uma população de 500 coelhos dobra a cada ano. Quantos haverá em 4 anos?', num(500 * 2 ** 4), [['4 000', '4 000 = 500·8 é após 3 anos.'], ['2 500', 'Somar 500 por ano seria crescimento linear.'], ['4 500', 'Dobrar 4 vezes multiplica por 2⁴ = 16.']], ['500·2⁴ = 500·16.', '= 8 000.']),
    mc('EASY', 'concept', 'fator-exp', 'Qual modelo descreve um valor que perde 8% a cada mês?', 'V(t) = V₀·0,92ᵗ', [['V(t) = V₀·0,08ᵗ', 'Sobram 92%, não 8%.'], ['V(t) = V₀ − 0,08t', 'Isso é decaimento linear.'], ['V(t) = V₀·1,08ᵗ', '1,08 é crescimento.']], ['Fica 100% − 8% = 92% por mês.']),
    mc('MEDIUM', 'direct', 'meia-vida', 'Um remédio tem meia-vida de 4 horas no sangue. De uma dose de 600 mg, quanto resta após 12 horas?', '75 mg', [['150 mg', '150 mg resta após 8 h (2 meias-vidas).'], ['300 mg', 'São 3 meias-vidas em 12 h.'], ['200 mg', 'Divide-se por 2 três vezes, não por 3.']], ['12 ÷ 4 = 3 meias-vidas.', '600/2³ = 75.']),
    mc('MEDIUM', 'interpretation', 'identificar-exp', 'Qual tabela (t = 0, 1, 2, 3) mostra crescimento exponencial?', '5, 15, 45, 135', [['5, 15, 25, 35', 'Soma 10: crescimento linear.'], ['5, 10, 20, 35', '10/5 = 2, mas 35/20 ≠ 2.'], ['5, 6, 9, 14', 'Não há fator constante.']], ['15/5 = 45/15 = 135/45 = 3.']),
    mc('HARD', 'context', 'decaimento-contexto', 'Um carro de R$ 90 000 desvaloriza 10% ao ano. Quanto vale após 3 anos?', money(90000 * 0.9 ** 3), [['R$ 63 000,00', 'Seriam 30% de 90 000 de uma vez: os 10% incidem sobre o valor já reduzido.'], ['R$ 72 900,00', '72 900 é após 2 anos.'], ['R$ 87 300,00', 'A queda é de 10% ao ano, não de 1%.']], ['90 000·0,9³ = 90 000·0,729.', '= 65 610.']),
    mc('HARD', 'multi-step', 'tempo-exp', 'Uma colônia de 200 bactérias cresce 50% por hora. Em quantas horas, pela primeira vez, passa de 1 000?', '4 horas', [['3 horas', '200·1,5³ = 675.'], ['5 horas', 'Após 4 h já são 1 012,5.'], ['8 horas', 'Somar 100 por hora seria crescimento linear.']], ['200·1,5ᵗ > 1 000 → 1,5ᵗ > 5.', '1,5³ = 3,375; 1,5⁴ = 5,0625.', 't = 4.']),
  ],
});

const t02 = lesson(11, 2, {
  title: 'Função exponencial',
  objective: 'Estudar f(x) = aˣ (a > 0, a ≠ 1): domínio, imagem, gráfico, crescimento e o ponto (0, 1).',
  diagnostic: ['Quanto vale 2⁰? E 2⁻¹?', '1 e 1/2', 'Qualquer base não nula a 0 dá 1; expoente negativo inverte.'],
  intro: 'Depois de ver crescimentos exponenciais em situações, olhamos a função f(x) = aˣ por inteiro, para qualquer x real. O gráfico tem forma inconfundível: começa colado ao eixo x e dispara (ou o contrário).',
  concepts: [['O que é', 'f(x) = aˣ: o x fica no expoente. A base a precisa ser positiva e diferente de 1. Pode-se usar qualquer número real no lugar do x.'], ['Sempre positiva', 'aˣ nunca dá zero nem negativo. O gráfico chega perto do eixo x, mas nunca encosta.'], ['Ponto em comum', 'Todo número elevado a zero dá 1, então todo gráfico passa por (0, 1).'], ['Sobe ou desce', 'Base maior que 1: a função cresce. Base entre 0 e 1: a função decresce.']],
  steps: [
    ['Veja se a base é maior ou menor que 1.', 'Decide crescente ou decrescente.'],
    ['Marque (0, 1), (1, a) e (−1, 1/a).', 'Três pontos fáceis para o esboço.'],
    ['Lembre que o eixo x é uma assíntota.', 'A curva se aproxima mas não o toca.'],
  ],
  examples: [
    ['Esboço', 'direct', 'Calcule f(x) = 3ˣ para x = −2, −1, 0, 1, 2.', ['1/9, 1/3, 1, 3, 9.', 'Crescente; passa por (0, 1).'], '1/9, 1/3, 1, 3, 9'],
    ['Comparando bases', 'interpretation', 'Sem calcular, qual é maior: (1/2)³ ou (1/2)⁵?', ['Base 1/2 < 1: função decrescente.', 'Expoente maior, valor menor.', '(1/2)³ > (1/2)⁵.'], '(1/2)³'],
  ],
  mistakes: [
    ['Achar que aˣ pode ser negativo.', 'Com a > 0, aˣ é sempre positivo.'],
    ['Achar que 2⁻³ é negativo.', '2⁻³ = 1/8 > 0.'],
    ['Considerar f(x) = x² exponencial.', 'Na exponencial a variável está no expoente.'],
  ],
  summary: ['f(x) = aˣ, a > 0, a ≠ 1.', 'Domínio ℝ; imagem (0, +∞).', 'Passa por (0, 1).', 'a > 1 cresce; 0 < a < 1 decresce.'],
  checks: [['f(x) = (0,3)ˣ é crescente ou decrescente?', 'Decrescente']],
  links: [[1, 'Modela crescimento e decaimento.'], [3, 'Equações exponenciais usam a injetividade.'], [6, 'A logarítmica é sua inversa.']],
  exercises: [
    mc('EASY', 'direct', 'valor-exp', 'Para f(x) = 2ˣ, quanto vale f(−3)?', '1/8', [['−8', 'Expoente negativo inverte: 2⁻³ = 1/2³.'], ['−6', '2⁻³ não é 2·(−3).'], ['8', '8 = 2³; aqui o expoente é −3.']], ['2⁻³ = 1/2³ = 1/8.']),
    mc('EASY', 'concept', 'ponto-fixo', 'Todo gráfico de f(x) = aˣ (a > 0, a ≠ 1) passa pelo ponto:', '(0, 1)', [['(1, 0)', 'f(1) = a, não 0.'], ['(0, 0)', 'a⁰ = 1.'], ['(1, 1)', 'Só se a = 1, que é excluído.']], ['f(0) = a⁰ = 1.']),
    mc('MEDIUM', 'interpretation', 'crescimento-base', 'Qual função é decrescente?', 'f(x) = (2/5)ˣ', [['f(x) = 5ˣ', 'Base 5 > 1: crescente.'], ['f(x) = (5/2)ˣ', '5/2 > 1: crescente.'], ['f(x) = 1,01ˣ', '1,01 > 1: crescente.']], ['Decrescente: 0 < a < 1.', '2/5 = 0,4.']),
    mc('MEDIUM', 'direct', 'imagem-exp', 'Qual a imagem de f(x) = 2ˣ + 3?', '(3, +∞)', [['(0, +∞)', 'Somar 3 desloca tudo 3 para cima.'], ['[3, +∞)', '2ˣ nunca é 0, então f nunca é 3.'], ['ℝ', '2ˣ é sempre positivo.']], ['2ˣ > 0 → 2ˣ + 3 > 3.']),
    mc('HARD', 'multi-step', 'parametros-exp', 'O gráfico de f(x) = k·aˣ passa por (0, 5) e (2, 45). Quanto vale f(1)?', '15', [['25', 'k = 5 e a² = 9 → a = 3; f(1) = 15.'], ['9', '9 é a².'], ['20', 'Não é a média de 5 e 45; é a média geométrica.']], ['f(0) = k = 5.', '5a² = 45 → a = 3.', 'f(1) = 15.']),
    mc('HARD', 'context', 'exp-contexto', 'O número de seguidores é S(t) = 1 200·1,1ᵗ (t em semanas). Em quanto aumenta de t = 2 para t = 3?', '145,2', [['120', '120 é 10% de 1 200; na semana 2 o valor já é 1 452.'], ['159,72', '159,72 é o aumento da semana 3 para a 4.'], ['1 597,2', 'Esse é S(3), não o aumento.']], ['S(2) = 1 452.', 'S(3) = 1 597,2.', 'Diferença: 145,2.']),
  ],
});

const t03 = lesson(11, 3, {
  title: 'Equações exponenciais',
  objective: 'Resolver equações com a incógnita no expoente igualando as bases ou usando troca de variável.',
  diagnostic: ['Para que x temos 2ˣ = 32?', 'x = 5', '32 = 2⁵.'],
  intro: 'Perguntas como "em quanto tempo dobra?" levam a equações em que x está no expoente. Quando dá para escrever os dois lados na mesma base, basta igualar os expoentes.',
  concepts: [['Mesma base, mesmo expoente', 'Se 2ˣ = 2⁵, então x = 5. Com bases iguais, basta igualar os expoentes.'], ['Reescrever as bases', 'Escreva os números como potências da mesma base: 8 = 2³; 1/9 = 3⁻²; √5 = 5^(1/2).'], ['Troca de letra', 'Em 4ˣ − 3 · 2ˣ − 4 = 0, chame 2ˣ de y (e 4ˣ vira y²): fica y² − 3y − 4 = 0, do 2º grau.'], ['Quando não dá', 'Se não dá para igualar as bases (como 2ˣ = 5), usamos logaritmo.']],
  steps: [
    ['Escreva os dois lados como potências da mesma base.', 'Use as propriedades das potências.'],
    ['Iguale os expoentes e resolva.', 'Vira uma equação comum.'],
    ['Na troca de variável, descarte y ≤ 0.', 'aˣ é sempre positivo.'],
  ],
  examples: [
    ['Igualando bases', 'direct', 'Resolva 9ˣ⁺¹ = 27.', ['9 = 3² e 27 = 3³.', '3²⁽ˣ⁺¹⁾ = 3³ → 2x + 2 = 3.', 'x = 1/2.'], 'x = 1/2'],
    ['Troca de variável', 'interpretation', 'Resolva 4ˣ − 6·2ˣ + 8 = 0.', ['y = 2ˣ: y² − 6y + 8 = 0 → y = 2 ou 4.', '2ˣ = 2 → x = 1; 2ˣ = 4 → x = 2.'], 'x = 1 ou x = 2'],
  ],
  mistakes: [
    ['Igualar expoentes com bases diferentes: 2ˣ = 3⁴ → x = 4.', 'Só com bases iguais.'],
    ['Escrever 1/8 = 2³.', '1/8 = 2⁻³.'],
    ['Aceitar 2ˣ = −1.', 'Potência de base positiva nunca é negativa.'],
  ],
  summary: ['Mesma base → iguale expoentes.', 'Reescreva números como potências.', 'Troca y = aˣ, com y > 0.', 'Sem base comum: logaritmo.'],
  checks: [['Resolva 5ˣ = 1/25.', 'x = −2']],
  links: [['m04.t08', 'Expoentes fracionários e negativos ajudam a reescrever bases.'], [2, 'A injetividade da exponencial justifica igualar expoentes.'], [4, 'Logaritmos resolvem quando as bases não se igualam.']],
  exercises: [
    mc('EASY', 'direct', 'eq-exponencial', 'Resolva 3ˣ = 81.', 'x = 4', [['x = 27', '81 = 3⁴.'], ['x = 3', '3³ = 27.'], ['x = 9', '9 = 3²; 81 = 3⁴.']], ['81 = 3⁴.', 'x = 4.']),
    mc('EASY', 'concept', 'eq-exponencial', 'Para resolver 2ˣ = 64 igualando expoentes, escrevemos 64 como:', '2⁶', [['8²', 'A base precisa ser 2 também.'], ['2⁸', '2⁸ = 256.'], ['4³', 'Base 4 ≠ 2.']], ['64 = 2⁶ → x = 6.']),
    mc('MEDIUM', 'direct', 'eq-exponencial', 'Resolva 25ˣ = 1/125.', 'x = −3/2', [['x = 3/2', '1/125 = 5⁻³: o expoente é negativo.'], ['x = −3', '25ˣ = 5²ˣ → 2x = −3.'], ['x = −5', 'Reescreva as duas bases como 5.']], ['5²ˣ = 5⁻³.', '2x = −3 → x = −3/2.']),
    mc('MEDIUM', 'interpretation', 'eq-exponencial-soma', 'Resolva 2ˣ⁺¹ + 2ˣ = 48.', 'x = 4', [['x = 5', '2ˣ⁺¹ + 2ˣ = 3·2ˣ = 48 → 2ˣ = 16.'], ['x = 24', 'Coloque 2ˣ em evidência.'], ['x = 3', '2³·3 = 24, não 48.']], ['2·2ˣ + 2ˣ = 3·2ˣ.', '3·2ˣ = 48 → 2ˣ = 16.', 'x = 4.']),
    mc('HARD', 'multi-step', 'troca-variavel-exp', 'Resolva 9ˣ − 4·3ˣ + 3 = 0.', 'x = 0 ou x = 1', [['x = 1 ou x = 3', '1 e 3 são valores de y = 3ˣ.'], ['x = 1', 'y = 1 também vale: 3ˣ = 1 → x = 0.'], ['x = 0 ou x = −1', '3ˣ = 3 → x = 1.']], ['y = 3ˣ: y² − 4y + 3 = 0 → y = 1 ou 3.', '3ˣ = 1 → x = 0; 3ˣ = 3 → x = 1.']),
    mc('HARD', 'context', 'eq-exponencial-contexto', 'Uma cultura começa com 300 bactérias e dobra a cada 20 min. Em quanto tempo chega a 9 600?', '1 h 40 min', [['1 h 20 min', '9 600/300 = 32 = 2⁵: 5 períodos de 20 min.'], ['2 h', '6 períodos dariam 19 200.'], ['32 min', '32 é o fator, não o tempo.']], ['300·2ⁿ = 9 600 → 2ⁿ = 32 → n = 5.', '5·20 min = 100 min = 1 h 40 min.']),
  ],
});

const t04 = lesson(11, 4, {
  title: 'Conceito de logaritmo',
  objective: 'Entender o logaritmo como expoente: log_b a = x ⇔ bˣ = a, e calcular logaritmos simples.',
  diagnostic: ['A que expoente 10 deve ser elevado para dar 1 000?', '3', '10³ = 1 000.'],
  intro: 'O logaritmo responde a uma pergunta: "a que expoente devo elevar a base para obter esse número?". É a ferramenta que resolve 2ˣ = 5 e mede coisas que variam em escalas enormes.',
  concepts: [['O que é', 'O logaritmo responde: “a que expoente devo elevar a base para obter este número?”. log₂ 8 = 3, porque 2³ = 8.'], ['Nomes', 'Em log_b a = x: b é a base, a é o logaritmando (o número) e x é o logaritmo (o expoente). O número precisa ser positivo, e a base, positiva e diferente de 1.'], ['Logaritmo decimal', 'Quando não aparece a base, ela é 10: log 100 = 2, porque 10² = 100.'], ['Casos fáceis', 'log de 1 é sempre 0; log da própria base é 1; log_b bⁿ = n.']],
  steps: [
    ['Transforme em potência: log_b a = x ⇔ bˣ = a.', 'É a definição.'],
    ['Escreva a como potência de b.', 'O expoente é a resposta.'],
    ['Confira as condições de existência (a > 0, b > 0, b ≠ 1).', 'Logaritmo de número ≤ 0 não existe.'],
  ],
  examples: [
    ['Calculando', 'direct', 'Calcule log₂ 32 e log₃ (1/9).', ['2⁵ = 32 → log₂ 32 = 5.', '3⁻² = 1/9 → log₃ (1/9) = −2.'], '5 e −2'],
    ['Resolvendo 2ˣ = 10', 'interpretation', 'Escreva a solução de 2ˣ = 10 com logaritmo e estime-a.', ['x = log₂ 10.', '2³ = 8 e 2⁴ = 16: x está entre 3 e 4 (≈ 3,32).'], 'x = log₂ 10 ≈ 3,32'],
  ],
  mistakes: [
    ['Achar que log₂ 8 = 4 (8 ÷ 2).', 'É o expoente: 2³ = 8, então 3.'],
    ['Calcular log de número negativo.', 'Não existe nos reais: bˣ > 0 sempre.'],
    ['Confundir base e logaritmando.', 'log_b a: b é a base (embaixo).'],
  ],
  summary: ['Logaritmo é expoente.', 'log_b a = x ⇔ bˣ = a.', 'log_b 1 = 0; log_b b = 1.', 'Só para a > 0.'],
  checks: [['log 0,01 = ?', '−2'], ['log₅ 125 = ?', '3']],
  links: [[3, 'Resolve equações exponenciais sem base comum.'], [5, 'As propriedades vêm das propriedades das potências.'], [7, 'Escalas como pH usam log.']],
  exercises: [
    mc('EASY', 'direct', 'calcular-log', 'Quanto vale log₂ 64?', '6', [['32', 'Logaritmo é expoente: 2⁶ = 64.'], ['8', '8² = 64, mas a base é 2.'], ['5', '2⁵ = 32.']], ['2⁶ = 64.', 'log₂ 64 = 6.']),
    mc('EASY', 'concept', 'definicao-log', 'A igualdade log₃ 81 = 4 é equivalente a:', '3⁴ = 81', [['4³ = 81', '4³ = 64; a base do log é 3.'], ['81⁴ = 3', 'A base fica como base.'], ['3·4 = 81', 'Logaritmo é expoente, não fator.']], ['log_b a = x ⇔ bˣ = a.']),
    mc('MEDIUM', 'direct', 'calcular-log', 'Quanto vale log 0,001?', '−3', [['3', '0,001 = 10⁻³.'], ['−2', '10⁻² = 0,01.'], ['0,001', 'O log é o expoente.']], ['0,001 = 10⁻³.', 'log 0,001 = −3.']),
    mc('MEDIUM', 'interpretation', 'log-existencia', 'Para que valores de x existe log₍ₓ₋₂₎ 5?', 'x > 2 e x ≠ 3', [['x > 2', 'Base 1 não vale: x − 2 ≠ 1 → x ≠ 3.'], ['x ≠ 2', 'A base também precisa ser positiva: x > 2.'], ['x > 3', 'Valores entre 2 e 3 dão base entre 0 e 1, que é permitida.']], ['Base: x − 2 > 0 e x − 2 ≠ 1.', 'x > 2 e x ≠ 3.']),
    mc('HARD', 'multi-step', 'log-raiz', 'Quanto vale log₄ 8?', '3/2', [['2', '4² = 16.'], ['1/2', '4^(1/2) = 2.'], ['2/3', '4ˣ = 8 → 2²ˣ = 2³ → x = 3/2.']], ['4ˣ = 8.', '2²ˣ = 2³ → x = 3/2.']),
    mc('HARD', 'context', 'log-contexto', 'Um investimento dobra de valor a cada período. Escreva com logaritmo o número de períodos para multiplicar o valor por 1 000 e estime-o.', 'log₂ 1 000 ≈ 10', [['1 000/2 = 500', 'É expoente: 2ⁿ = 1 000.'], ['log₁₀₀₀ 2 ≈ 0,1', 'A base é o fator de crescimento, 2.'], ['log₂ 1 000 ≈ 100', '2¹⁰ = 1 024 ≈ 1 000.']], ['2ⁿ = 1 000 → n = log₂ 1 000.', '2¹⁰ = 1 024 → n ≈ 10.']),
  ],
});

const t05 = lesson(11, 5, {
  title: 'Propriedades de logaritmos',
  objective: 'Usar as propriedades do produto, do quociente, da potência e da mudança de base para calcular e simplificar logaritmos.',
  diagnostic: ['Sabendo que log 2 ≈ 0,301, quanto vale log 20?', '≈ 1,301', '20 = 2·10, e log 10 = 1.'],
  intro: 'As propriedades dos logaritmos transformam multiplicação em soma e potência em multiplicação. Foi assim que, antes das calculadoras, astrônomos faziam contas enormes.',
  concepts: [['Produto vira soma', 'log (M · N) = log M + log N. Ex.: log 200 = log 2 + log 100 = log 2 + 2.'], ['Divisão vira subtração', 'log (M ÷ N) = log M − log N.'], ['Expoente vai para a frente', 'log (Mᵏ) = k · log M. Ex.: log 2⁵ = 5 · log 2.'], ['Mudar de base', 'log_b a = log a ÷ log b. Assim dá para calcular qualquer logaritmo usando a base 10 da calculadora.']],
  steps: [
    ['Fatore o número em potências de números com log conhecido.', 'Ex.: 72 = 2³·3².'],
    ['Aplique produto, quociente e potência.', 'Separa em logs conhecidos.'],
    ['Substitua os valores e calcule.', 'O resultado sai de somas.'],
  ],
  examples: [
    ['Com log 2 e log 3', 'direct', 'Dados log 2 ≈ 0,30 e log 3 ≈ 0,48, calcule log 12.', ['12 = 2²·3.', 'log 12 = 2·0,30 + 0,48.', '≈ 1,08.'], '≈ 1,08'],
    ['Resolvendo 2ˣ = 10', 'interpretation', 'Resolva 3ˣ = 20 com log 2 ≈ 0,30 e log 3 ≈ 0,48.', ['x·log 3 = log 20.', 'log 20 = log 2 + 1 ≈ 1,30.', 'x ≈ 1,30/0,48 ≈ 2,71.'], 'x ≈ 2,71'],
  ],
  mistakes: [
    ['log (M + N) = log M + log N.', 'A propriedade é do produto, não da soma.'],
    ['log (M/N) = log M / log N.', 'É a diferença: log M − log N.'],
    ['(log M)ᵏ = k·log M.', 'Só log (Mᵏ) = k·log M.'],
  ],
  summary: ['Produto → soma.', 'Quociente → diferença.', 'Potência → multiplica.', 'Mudança de base: log a / log b.'],
  checks: [['log 5, sabendo log 2 ≈ 0,30?', '≈ 0,70']],
  links: [[4, 'Definição de logaritmo.'], ['m04.t01', 'As propriedades vêm das potências.'], [8, 'Calculam tempos em juros e populações.']],
  exercises: [
    mc('EASY', 'direct', 'propriedade-produto', 'Se log 2 ≈ 0,30 e log 3 ≈ 0,48, quanto vale log 6?', '0,78', [['0,144', 'Produto vira soma, não multiplicação.'], ['0,18', 'log 6 = log 2 + log 3.'], ['1,08', '1,08 é log 12.']], ['log 6 = log 2 + log 3.', '≈ 0,78.']),
    mc('EASY', 'concept', 'propriedade-potencia', 'Qual igualdade é verdadeira?', 'log (x³) = 3·log x', [['log (x + 3) = log x + log 3', 'Não há propriedade para a soma.'], ['log (x/3) = log x / log 3', 'Quociente vira diferença.'], ['(log x)³ = 3·log x', 'O expoente precisa estar no logaritmando.']], ['Potência: log (Mᵏ) = k·log M.']),
    mc('MEDIUM', 'direct', 'propriedades-combinadas', 'Com log 2 ≈ 0,30, quanto vale log 0,4?', '≈ −0,40', [['≈ 0,40', '0,4 = 4/10 e log 4 ≈ 0,60 < 1.'], ['≈ −0,60', 'log 4 − log 10 = 0,60 − 1.'], ['≈ 0,60', '0,60 é log 4.']], ['0,4 = 2²/10.', '2·0,30 − 1 = −0,40.']),
    mc('MEDIUM', 'interpretation', 'mudanca-base', 'Usando log 2 ≈ 0,30 e log 3 ≈ 0,48, quanto vale log₂ 3?', '≈ 1,6', [['≈ 0,625', 'É log 3 / log 2, não o contrário.'], ['≈ 0,18', 'Mudança de base divide, não subtrai.'], ['≈ 0,144', 'Não se multiplicam os logs.']], ['log₂ 3 = log 3 / log 2.', '0,48/0,30 = 1,6.']),
    mc('HARD', 'multi-step', 'simplificar-log', 'Simplifique log₂ 40 − log₂ 5 + log₂ 4.', '5', [['39', 'Não se subtraem os logaritmandos.'], ['3', 'log₂ 8 = 3; ainda falta + log₂ 4 = 2.'], ['2', 'log₂ (40/5·4) = log₂ 32.']], ['log₂ (40·4/5) = log₂ 32.', '= 5.']),
    mc('HARD', 'context', 'log-equacao', 'Resolva 2ˣ = 12 usando log 2 ≈ 0,30 e log 3 ≈ 0,48.', 'x ≈ 3,6', [['x = 6', '2⁶ = 64.'], ['x ≈ 0,28', 'x = log 12 / log 2, não o inverso.'], ['x ≈ 2,6', 'log 12 = 2·0,30 + 0,48 = 1,08.']], ['x = log 12 / log 2.', 'log 12 = 1,08.', 'x ≈ 1,08/0,30 = 3,6.']),
  ],
});

const t06 = lesson(11, 6, {
  title: 'Função logarítmica',
  objective: 'Estudar f(x) = log_a x: domínio, imagem, gráfico, crescimento e sua relação de inversa com a exponencial.',
  diagnostic: ['Quanto vale log₂ 1?', '0', '2⁰ = 1.'],
  intro: 'A função logarítmica desfaz a exponencial. Se a exponencial dispara, a logarítmica cresce cada vez mais devagar. Seu gráfico é o da exponencial espelhado na reta y = x.',
  concepts: [['O que é', 'f(x) = log_a x. Só aceita x positivo, e a saída pode ser qualquer número real.'], ['Ponto em comum', 'log de 1 é 0, então todo gráfico passa por (1, 0).'], ['Sobe ou desce', 'Base maior que 1: cresce, mas cada vez mais devagar. Base entre 0 e 1: decresce.'], ['Par da exponencial', 'log_a x desfaz aˣ (é a função inversa). Os dois gráficos são espelhados pela reta y = x.']],
  steps: [
    ['Ache o domínio: o logaritmando precisa ser positivo.', 'Não há log de zero ou negativo.'],
    ['Marque (1, 0), (a, 1) e (1/a, −1).', 'Pontos fáceis para o esboço.'],
    ['Lembre do eixo y como assíntota.', 'O gráfico se aproxima de x = 0 sem tocar.'],
  ],
  examples: [
    ['Domínio', 'direct', 'Qual o domínio de f(x) = log (2x − 6)?', ['2x − 6 > 0.', 'x > 3.'], 'x > 3'],
    ['Comparando crescimentos', 'interpretation', 'Para f(x) = log₂ x, quanto x precisa aumentar para f ir de 3 a 4? E de 9 a 10?', ['f = 3 → x = 8; f = 4 → x = 16: aumento 8.', 'f = 9 → x = 512; f = 10 → x = 1 024: aumento 512.'], '8 e 512'],
  ],
  mistakes: [
    ['Achar que log x existe para x = 0.', 'Domínio x > 0.'],
    ['Pensar que log é sempre positivo.', 'Para 0 < x < 1 (base > 1) o log é negativo.'],
    ['Confundir o ponto fixo com (0, 1).', 'A exponencial passa por (0, 1); a logarítmica, por (1, 0).'],
  ],
  summary: ['Domínio x > 0; imagem ℝ.', 'Passa por (1, 0).', 'Inversa da exponencial.', 'Cresce cada vez mais devagar (a > 1).'],
  checks: [['Domínio de log (x + 5)?', 'x > −5']],
  links: [[2, 'É a inversa da exponencial.'], ['m08.t09', 'Funções inversas.'], [7, 'Escalas logarítmicas usam esse crescimento lento.']],
  exercises: [
    mc('EASY', 'direct', 'valor-log', 'Para f(x) = log₃ x, quanto vale f(27)?', '3', [['9', 'É o expoente: 3³ = 27.'], ['1/3', '27 é grande; o log é 3.'], ['81', '81 = 3⁴.']], ['3³ = 27 → f(27) = 3.']),
    mc('EASY', 'concept', 'ponto-fixo-log', 'Todo gráfico de f(x) = log_a x passa por:', '(1, 0)', [['(0, 1)', 'Esse é o ponto da exponencial.'], ['(0, 0)', 'log 0 não existe.'], ['(a, 0)', 'f(a) = 1.']], ['log_a 1 = 0.']),
    mc('MEDIUM', 'direct', 'dominio-log', 'Qual o domínio de f(x) = log (10 − 2x)?', 'x < 5', [['x > 5', '10 − 2x > 0 → x < 5.'], ['x ≤ 5', 'Com x = 5 o logaritmando é 0.'], ['x > 0', 'A condição é sobre 10 − 2x, não sobre x.']], ['10 − 2x > 0.', 'x < 5.']),
    mc('MEDIUM', 'interpretation', 'sinal-log', 'Para f(x) = log₂ x, quando f(x) < 0?', '0 < x < 1', [['x < 0', 'log de negativo não existe.'], ['x > 1', 'Para x > 1, log₂ x > 0.'], ['x < 1', 'É preciso x > 0.']], ['log₂ 1 = 0 e a função é crescente.', 'Negativa para 0 < x < 1.']),
    mc('HARD', 'multi-step', 'inversa-exp-log', 'Qual a inversa de f(x) = 2·3ˣ?', 'f⁻¹(x) = log₃ (x/2)', [['f⁻¹(x) = log₃ x / 2', 'Isolando: 3ʸ = x/2.'], ['f⁻¹(x) = 2·log₃ x', 'O 2 divide x antes do log.'], ['f⁻¹(x) = log₂ (x/3)', 'A base do log é a base da potência, 3.']], ['x = 2·3ʸ.', '3ʸ = x/2.', 'y = log₃ (x/2).']),
    mc('HARD', 'context', 'log-contexto', 'A "idade de leitura" estimada de um texto é L(p) = 4 + 2·log₂ p, com p o nº médio de palavras por frase. Qual L para frases de 16 palavras?', '12', [['36', 'log₂ 16 = 4, não 16.'], ['8', '2·4 = 8; some 4.'], ['20', 'log₂ 16 = 4; 4 + 8 = 12.']], ['log₂ 16 = 4.', 'L = 4 + 2·4 = 12.']),
  ],
});

const t07 = lesson(11, 7, {
  title: 'Escalas logarítmicas (pH, decibéis, Richter)',
  objective: 'Interpretar escalas logarítmicas: cada unidade a mais multiplica a grandeza por um fator fixo.',
  diagnostic: ['Um terremoto de magnitude 6 tem amplitude quantas vezes maior que um de magnitude 5 (escala Richter de amplitude)?', '10 vezes', 'Cada ponto multiplica a amplitude por 10.'],
  intro: 'A acidez varia bilhões de vezes, sons vão de um sussurro a um avião. Para caber num número simples, usamos escalas logarítmicas: cada passo não soma, multiplica.',
  concepts: [['pH', 'pH = −log da concentração de H⁺. Cada ponto a menos no pH quer dizer 10 vezes mais ácido.'], ['Decibéis', 'O som é medido por N = 10 · log (I/I₀). Somar 10 dB multiplica a intensidade por 10; somar 3 dB, mais ou menos por 2.'], ['Richter', 'Cada ponto a mais na escala multiplica a amplitude do tremor por 10 (e a energia por cerca de 32).'], ['A ideia geral', 'Nessas escalas, somar na escala é multiplicar na realidade. Elas cabem numa régua números que vão de muito pequenos a enormes.']],
  steps: [
    ['Identifique a fórmula e a base (10 na maioria).', 'Define o fator por unidade.'],
    ['Calcule a diferença entre os dois valores da escala.', 'Na escala log, diferença vira razão.'],
    ['Converta: razão = 10^(diferença ÷ fator da fórmula).', 'Para dB divide-se por 10.'],
  ],
  examples: [
    ['pH', 'direct', 'Um suco tem pH 3 e a água pura pH 7. Quantas vezes a concentração de H⁺ do suco é maior?', ['Diferença: 4 unidades.', '10⁴ = 10 000.'], '10 000 vezes'],
    ['Decibéis', 'context', 'Uma rua tem 70 dB e um show 100 dB. Quantas vezes a intensidade do show é maior?', ['Diferença: 30 dB.', '30/10 = 3 → 10³.'], '1 000 vezes'],
  ],
  mistakes: [
    ['Achar que pH 4 é o dobro de ácido que pH 8.', 'São 4 unidades: 10⁴ vezes mais ácido.'],
    ['Somar intensidades em dB: 60 + 60 = 120 dB.', 'Dobrar a intensidade soma cerca de 3 dB: ≈ 63 dB.'],
    ['Achar que pH menor é menos ácido.', 'pH menor = mais H⁺ = mais ácido.'],
  ],
  summary: ['Escala log: passo soma, grandeza multiplica.', 'pH: −1 → 10× mais ácido.', 'dB: +10 → 10× mais intenso.', 'Richter: +1 → 10× amplitude.'],
  checks: [['Quantas vezes 90 dB é mais intenso que 60 dB?', '1 000']],
  links: [[4, 'Logaritmo é expoente.'], [6, 'Função logarítmica.'], ['m04.t03', 'Notação científica expressa as grandezas originais.']],
  exercises: [
    mc('EASY', 'direct', 'ph', 'Uma solução tem [H⁺] = 10⁻⁵ mol/L. Qual o pH?', '5', [['−5', 'pH = −log [H⁺] = −(−5).'], ['10⁻⁵', 'O pH é o expoente com sinal trocado.'], ['9', '9 seria o pOH (14 − 5).']], ['pH = −log 10⁻⁵ = 5.']),
    mc('EASY', 'concept', 'escala-log', 'Numa escala logarítmica de base 10, aumentar 2 unidades significa multiplicar a grandeza por:', '100', [['2', 'Em escala log, o passo multiplica.'], ['20', 'São dois fatores 10: 10·10.'], ['1 000', 'Isso seria 3 unidades.']], ['10² = 100.']),
    mc('MEDIUM', 'interpretation', 'ph-comparar', 'O vinagre tem pH 3 e o leite pH 6. O vinagre tem quantas vezes mais H⁺?', '1 000', [['2', 'A diferença é de 3 unidades: 10³.'], ['3', '3 é a diferença de pH; a razão é 10³.'], ['30', 'Não é 3·10.']], ['6 − 3 = 3.', '10³ = 1 000.']),
    mc('MEDIUM', 'direct', 'decibeis', 'Um som tem intensidade 10⁴ vezes a de referência I₀. Qual o nível em dB?', '40 dB', [['4 dB', 'N = 10·log 10⁴ = 10·4.'], ['10 000 dB', 'O dB usa o log, não a razão.'], ['400 dB', '10·4 = 40.']], ['N = 10·log (10⁴).', '= 40 dB.']),
    mc('HARD', 'multi-step', 'decibeis-dobro', 'Uma máquina produz 80 dB. Duas máquinas iguais ligadas juntas produzem aproximadamente (log 2 ≈ 0,3):', '83 dB', [['160 dB', 'A intensidade dobra; o nível sobe 10·log 2 ≈ 3 dB.'], ['90 dB', '+10 dB seria intensidade 10 vezes maior.'], ['80 dB', 'Com duas fontes, a intensidade dobra.']], ['I dobra: N = 80 + 10·log 2.', '≈ 80 + 3 = 83 dB.']),
    mc('HARD', 'context', 'richter', 'Na escala Richter, a amplitude é multiplicada por 10 a cada ponto. Um tremor de 7,0 tem quantas vezes a amplitude de um de 4,0?', '1 000', [['3', 'A diferença de 3 pontos vira 10³.'], ['1,75', '7/4 não vale em escala log.'], ['30', 'Não é 3·10; é 10·10·10.']], ['7,0 − 4,0 = 3.', '10³ = 1 000.']),
  ],
});

const t08 = lesson(11, 8, {
  title: 'Aplicações a juros e populações',
  objective: 'Usar logaritmos para descobrir o tempo em modelos exponenciais de juros, populações e decaimento.',
  diagnostic: ['Em quanto tempo R$ 1 000 a 100% ao ano (composto) viram R$ 8 000?', '3 anos', '1 000·2³ = 8 000.'],
  intro: '"Em quanto tempo meu dinheiro dobra?" "Quando a cidade chega a 1 milhão?" Nessas perguntas, a incógnita é o tempo, que está no expoente. O logaritmo é a ferramenta que traz o expoente para baixo.',
  concepts: [['Achar o tempo', 'Em M = C · (1 + i)ᵗ, o tempo está no expoente. Use logaritmo: t = log (M/C) ÷ log (1 + i).'], ['Tempo para dobrar', 'Dobrar é M/C = 2. Então t = log 2 ÷ log (1 + i).'], ['Regra do 70', 'Atalho para taxas pequenas: o tempo para dobrar é cerca de 70 ÷ (taxa em %). A 7% ao ano, dobra em uns 10 anos.']],
  steps: [
    ['Monte o modelo e isole a potência: (1 + i)ᵗ = M/C.', 'Deixa só a potência de um lado.'],
    ['Aplique log nos dois lados: t·log (1 + i) = log (M/C).', 'A propriedade da potência baixa o t.'],
    ['Divida e arredonde para cima se o tempo for em períodos inteiros.', 'O valor só é atingido no fim de um período.'],
  ],
  examples: [
    ['Duplicação', 'direct', 'Em quanto tempo um capital dobra a 10% ao ano? Use log 2 ≈ 0,301 e log 1,1 ≈ 0,0414.', ['1,1ᵗ = 2.', 't = 0,301/0,0414 ≈ 7,3.', 'No 8º ano já terá dobrado.'], '≈ 7,3 anos'],
    ['População', 'context', 'Uma cidade de 200 mil habitantes cresce 3% ao ano. Em quantos anos chega a 400 mil? (log 2 ≈ 0,301; log 1,03 ≈ 0,0128)', ['1,03ᵗ = 2.', 't ≈ 0,301/0,0128 ≈ 23,5.'], '≈ 23,5 anos'],
  ],
  mistakes: [
    ['Dividir os valores em vez dos logaritmos: t = 2/1,1.', 't = log 2 / log 1,1.'],
    ['Esquecer de isolar a potência antes do log.', 'Primeiro divida por C.'],
    ['Responder 7,3 períodos quando os juros são creditados só no fim de cada ano.', 'Nesse caso, o capital só dobra ao fim do 8º ano.'],
  ],
  summary: ['Tempo no expoente → log.', 't = log (M/C) / log (1 + i).', 'Duplicação ≈ 70 / taxa%.'],
  checks: [['Pela regra do 70, quanto tempo para dobrar a 7% ao ano?', '≈ 10 anos']],
  links: [[5, 'A propriedade da potência baixa o expoente.'], ['m03.t08', 'Juros compostos.'], ['m21.t05', 'Comparação de investimentos.']],
  exercises: [
    mc('EASY', 'concept', 'tempo-log', 'Para achar t em 1,05ᵗ = 3, a conta correta é:', 't = log 3 / log 1,05', [['t = 3/1,05', 'O t está no expoente; é preciso usar log.'], ['t = log 1,05 / log 3', 'A fração está invertida.'], ['t = log (3 − 1,05)', 'Não há propriedade assim.']], ['t·log 1,05 = log 3.', 't = log 3 / log 1,05.']),
    mc('EASY', 'direct', 'regra-70', 'Pela regra do 70, em quanto tempo um investimento a 5% ao ano dobra?', '≈ 14 anos', [['≈ 20 anos', '70 ÷ 5 = 14.'], ['≈ 3,5 anos', 'Divida 70 pela taxa, não a taxa por 20.'], ['≈ 35 anos', '35 = 70 ÷ 2.']], ['70 ÷ 5 = 14.']),
    mc('MEDIUM', 'direct', 'tempo-log', 'Em quanto tempo R$ 5 000 viram R$ 10 000 a 2% ao mês? (log 2 ≈ 0,301; log 1,02 ≈ 0,0086)', '35 meses', [['50 meses', 'Juros simples dariam 50 meses; o composto é mais rápido.'], ['0,03 mês', 'A fração está invertida.'], ['100 meses', 'Use t = log 2 / log 1,02.']], ['1,02ᵗ = 2.', 't = 0,301/0,0086 = 35.']),
    mc('MEDIUM', 'interpretation', 'decaimento-tempo', 'Um material perde 20% da massa por ano. Em quantos anos fica com metade? (log 2 ≈ 0,30; log 0,8 ≈ −0,097)', '≈ 3,1 anos', [['2,5 anos', '20% ao ano não é linear: 0,8ᵗ = 0,5.'], ['≈ −3,1 anos', 'log 0,5 e log 0,8 são ambos negativos: t > 0.'], ['5 anos', '5 anos de 20% somados seria linear.']], ['0,8ᵗ = 0,5.', 't = log 0,5 / log 0,8 = −0,30/−0,097 ≈ 3,1.']),
    mc('HARD', 'context', 'populacao-log', 'Uma cidade tem 120 mil habitantes e cresce 4% ao ano. Em quantos anos chega a 360 mil? (log 3 ≈ 0,477; log 1,04 ≈ 0,017)', '≈ 28 anos', [['≈ 50 anos', 'Crescimento linear de 4% de 120 mil daria 50 anos.'], ['≈ 3 anos', '3 é o fator de crescimento.'], ['≈ 18 anos', 'Use log 3, não log 2: 0,477/0,017.']], ['1,04ᵗ = 3.', 't = 0,477/0,017 ≈ 28.']),
    mc('HARD', 'multi-step', 'comparar-tempo', 'A investe a 1% ao mês e B a 2% ao mês, ambos compostos. Aproximadamente, quantas vezes o tempo de A para dobrar é maior que o de B? (log 1,01 ≈ 0,0043; log 1,02 ≈ 0,0086)', '≈ 2 vezes', [['≈ 4 vezes', 't = log 2 / log (1 + i): a razão é 0,0086/0,0043.'], ['≈ 0,5 vez', 'A tem taxa menor: demora mais.'], ['Os tempos são iguais', 'Taxas diferentes dão tempos diferentes.']], ['t_A / t_B = log 1,02 / log 1,01.', '≈ 0,0086/0,0043 = 2.']),
  ],
});

export const M11_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
