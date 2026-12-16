// Módulo 12 · Sequências e progressões
import {lesson, mc, num, money, byId} from './authoring.mjs';

const t01 = lesson(12, 1, {
  title: 'Padrões e sequências',
  objective: 'Reconhecer padrões em sequências numéricas e de figuras, escrever termos seguintes e uma regra para o termo geral.',
  diagnostic: ['Qual o próximo termo de 3, 7, 11, 15, …?', '19', 'Cada termo soma 4.'],
  intro: 'Uma sequência é uma lista ordenada: 1º termo, 2º termo, 3º… Descobrir a regra que gera os termos permite prever qualquer posição sem escrever todos.',
  concepts: [['Sequência', 'É uma lista de números em ordem: 1º termo, 2º termo, 3º termo… Escrevemos a₁, a₂, a₃, e aₙ é o termo que está na posição n.'], ['Regra pela posição', 'Uma fórmula diz o termo a partir da posição: aₙ = 2n + 1 gera 3, 5, 7, … (para n = 1, 2, 3, …).'], ['Regra pelo anterior', 'Cada termo é calculado a partir do anterior: começa em 2 e soma 3 a cada passo → 2, 5, 8, 11, …'], ['Padrões com figuras', 'Contar palitos ou bolinhas de figuras que vão crescendo também gera sequências.']],
  steps: [
    ['Compare termos vizinhos: diferença ou razão constantes?', 'Revela o tipo de padrão.'],
    ['Escreva a regra em palavras e depois em fórmula.', 'A fórmula permite calcular qualquer termo.'],
    ['Teste a fórmula nos primeiros termos.', 'Garante que está certa.'],
  ],
  examples: [
    ['Fórmula por posição', 'direct', 'Escreva os 4 primeiros termos de aₙ = n² − 1.', ['n = 1: 0; n = 2: 3; n = 3: 8; n = 4: 15.'], '0, 3, 8, 15'],
    ['Palitos', 'context', 'Quadrados em fila feitos de palitos: 1 quadrado usa 4, 2 usam 7, 3 usam 10. Quantos palitos para 20 quadrados?', ['Cada quadrado novo soma 3 palitos.', 'aₙ = 4 + 3(n − 1) = 3n + 1.', 'a₂₀ = 61.'], '61 palitos'],
  ],
  mistakes: [
    ['Confundir a posição n com o valor do termo.', 'a₅ é o termo da 5ª posição, não o número 5.'],
    ['Generalizar a partir de só dois termos.', 'Confira com pelo menos três termos.'],
    ['Usar aₙ = 3n para 4, 7, 10…', 'Teste: 3·1 = 3 ≠ 4. O certo é 3n + 1.'],
  ],
  summary: ['aₙ = termo da posição n.', 'Procure diferença ou razão constante.', 'Teste a fórmula nos primeiros termos.'],
  checks: [['Para aₙ = 5n − 2, quanto vale a₁₀?', '48']],
  links: [['m01.t01', 'Sequências usam os números naturais como posições.'], [2, 'Soma constante é PA.'], [4, 'Multiplicação constante é PG.']],
  exercises: [
    mc('EASY', 'direct', 'proximo-termo', 'Qual o próximo termo de 2, 6, 18, 54, …?', '162', [['58', 'O padrão é multiplicar por 3, não somar 4.'], ['108', '54·3 = 162.'], ['72', 'As diferenças crescem; o padrão é ×3.']], ['Cada termo é o anterior × 3.', '54 × 3 = 162.']),
    mc('EASY', 'concept', 'termo-posicao', 'Na sequência aₙ = 3n − 1, o que é a₄?', 'O termo da 4ª posição, que vale 11', [['O número 4', 'a₄ é o valor na posição 4.'], ['A soma dos 4 primeiros termos', 'Isso seria uma soma, não um termo.'], ['O termo da 4ª posição, que vale 12', '3·4 − 1 = 11.']], ['a₄ = 3·4 − 1 = 11.']),
    mc('MEDIUM', 'interpretation', 'lei-formacao', 'Qual fórmula gera 1, 4, 9, 16, 25, …?', 'aₙ = n²', [['aₙ = 3n − 2', 'Daria 1, 4, 7, 10…'], ['aₙ = 2n − 1', 'Daria 1, 3, 5, 7…'], ['aₙ = n + 3', 'Daria 4, 5, 6…']], ['São os quadrados: 1², 2², 3²…']),
    mc('MEDIUM', 'direct', 'recorrencia', 'Se a₁ = 5 e aₙ = 2aₙ₋₁ − 3, quanto vale a₄?', '19', [['13', '13 é a₃; falta mais um passo.'], ['35', 'a₄ = 2·11 − 3, use a₃ = 11.'], ['11', '11 é a₃.']], ['a₂ = 7; a₃ = 11; a₄ = 19.']),
    mc('HARD', 'context', 'padrao-figura', 'Num padrão de triângulos de bolinhas, a figura n tem 1 + 2 + … + n bolinhas. Quantas bolinhas tem a figura 12?', num(12 * 13 / 2), [['144', '144 = 12²; a soma 1 + … + 12 é 78.'], ['66', '66 é a figura 11.'], ['24', 'Isso é 2·12.']], ['1 + 2 + … + n = n(n + 1)/2.', '12·13/2 = 78.']),
    mc('HARD', 'multi-step', 'padrao-figura', 'Com palitos formam-se hexágonos lado a lado: 1 hexágono usa 6 palitos, 2 usam 11, 3 usam 16. Com 101 palitos, quantos hexágonos se formam?', '20', [['16', 'aₙ = 5n + 1 = 101 → n = 20.'], ['21', '5·21 + 1 = 106.'], ['17', '101 ÷ 6 não considera os lados compartilhados.']], ['Cada novo hexágono soma 5.', 'aₙ = 5n + 1.', '5n + 1 = 101 → n = 20.']),
  ],
});

const t02 = lesson(12, 2, {
  title: 'PA e termo geral',
  objective: 'Reconhecer progressões aritméticas, calcular a razão e usar aₙ = a₁ + (n − 1)r.',
  diagnostic: ['Qual a razão da PA 10, 7, 4, 1, …?', '−3', 'Cada termo menos o anterior: 7 − 10 = −3.'],
  intro: 'Uma progressão aritmética (PA) é uma sequência em que se soma sempre o mesmo número. Prestações fixas somadas, degraus de uma escada, salários com aumento fixo: tudo PA.',
  concepts: [['PA (progressão aritmética)', 'É uma sequência em que se soma sempre o mesmo número para ir de um termo ao próximo. Esse número é a razão r. Ex.: 3, 7, 11, 15… tem r = 4.'], ['Termo geral', 'aₙ = a₁ + (n − 1) · r. Do 1º termo até o termo n você dá n − 1 passos de tamanho r. Ex.: 10º termo de 3, 7, 11… = 3 + 9 · 4 = 39.'], ['Tipos', 'r positivo: a PA cresce. r negativo: diminui. r = 0: todos os termos são iguais.'], ['Termo do meio', 'Em três termos seguidos, o do meio é a média dos outros dois: 7 = (3 + 11) ÷ 2.']],
  steps: [
    ['Calcule r = a₂ − a₁ e confira em outro par.', 'Confirma que é PA.'],
    ['Use aₙ = a₁ + (n − 1)r para o termo pedido ou para achar n.', 'Evita listar todos os termos.'],
    ['Com dois termos conhecidos, use aₘ − aₖ = (m − k)r.', 'Dá a razão diretamente.'],
  ],
  examples: [
    ['Termo distante', 'direct', 'Qual o 30º termo da PA 7, 12, 17, …?', ['r = 5.', 'a₃₀ = 7 + 29·5 = 152.'], '152'],
    ['Quantos termos?', 'interpretation', 'Quantos múltiplos de 7 há entre 100 e 500?', ['Primeiro: 105; último: 497; r = 7.', '497 = 105 + (n − 1)·7 → n − 1 = 56.', 'n = 57.'], '57'],
  ],
  mistakes: [
    ['Usar aₙ = a₁ + n·r.', 'São n − 1 passos: aₙ = a₁ + (n − 1)r.'],
    ['Calcular r = a₁ − a₂.', 'r = a₂ − a₁ (o de depois menos o de antes).'],
    ['Contar termos fazendo (último − primeiro) ÷ r.', 'Some 1: n = (último − primeiro)/r + 1.'],
  ],
  summary: ['PA: soma-se r.', 'aₙ = a₁ + (n − 1)r.', 'Nº de termos = (último − primeiro)/r + 1.'],
  checks: [['a₁ = 3 e r = 4. Quanto vale a₁₀?', '39']],
  links: [[1, 'PA é o padrão de soma constante.'], [3, 'A soma da PA vem em seguida.'], ['m09.t06', 'Uma PA é uma função afim de n.']],
  exercises: [
    mc('EASY', 'direct', 'termo-geral-pa', 'Qual o 15º termo da PA 4, 10, 16, …?', num(4 + 14 * 6), [['94', 'Use n − 1 = 14 passos, não 15.'], ['90', '4 + 14·6 = 88.'], ['64', 'A razão é 6, não 4.']], ['r = 6.', 'a₁₅ = 4 + 14·6 = 88.']),
    mc('EASY', 'concept', 'razao-pa', 'Qual sequência é uma PA?', '20, 17, 14, 11', [['1, 2, 4, 8', 'Multiplica por 2: é PG.'], ['1, 4, 9, 16', 'As diferenças 3, 5, 7 variam.'], ['2, 5, 9, 14', 'As diferenças 3, 4, 5 variam.']], ['20 → 17 → 14 → 11: sempre −3.']),
    mc('MEDIUM', 'direct', 'razao-dois-termos', 'Numa PA, a₃ = 11 e a₈ = 36. Qual a razão?', '5', [['25', '25 é a₈ − a₃; divida por 5 passos.'], ['4,5', 'São 8 − 3 = 5 passos.'], ['3,6', '36 ÷ 10 não usa a definição.']], ['a₈ − a₃ = 5r.', '36 − 11 = 25 = 5r → r = 5.']),
    mc('MEDIUM', 'interpretation', 'quantos-termos', 'Quantos números pares há de 20 a 300, incluindo os dois?', '141', [['140', 'Some 1: (300 − 20)/2 + 1.'], ['280', '280 é a diferença; os pares vão de 2 em 2.'], ['142', '(300 − 20)/2 = 140; +1 = 141.']], ['r = 2.', 'n = (300 − 20)/2 + 1 = 141.']),
    mc('HARD', 'context', 'pa-contexto', 'Um atleta corre 3 km no 1º dia e aumenta 0,5 km por dia. Em que dia corre 12 km pela primeira vez?', 'No 19º dia', [['No 18º dia', 'a₁₈ = 3 + 17·0,5 = 11,5.'], ['No 24º dia', '(12 − 3)/0,5 = 18 passos → dia 19.'], ['No 9º dia', 'Cada dia soma 0,5, não 1.']], ['12 = 3 + (n − 1)·0,5.', 'n − 1 = 18 → n = 19.']),
    mc('HARD', 'multi-step', 'pa-tres-termos', 'Os números x − 1, 2x e 4x − 3 estão em PA, nessa ordem. Qual é x?', '4', [['2', 'Com x = 2 os termos seriam 1, 4, 5: diferenças 3 e 1.'], ['1', 'Use o termo médio: 2·(2x) = (x − 1) + (4x − 3).'], ['−4', '4x = 5x − 4 dá x = +4.']], ['Termo do meio = média dos vizinhos: 2·(2x) = (x − 1) + (4x − 3).', '4x = 5x − 4 → x = 4.', 'Termos: 3, 8, 13 (razão 5).']),
  ],
});

const t03 = lesson(12, 3, {
  title: 'Soma da PA',
  objective: 'Calcular a soma dos n primeiros termos de uma PA com Sₙ = (a₁ + aₙ)·n/2.',
  diagnostic: ['Quanto é 1 + 2 + 3 + … + 10?', '55', 'Pares 1 + 10, 2 + 9… dão 11; são 5 pares.'],
  intro: 'Diz a história que Gauss, criança, somou 1 a 100 em segundos: juntou o primeiro com o último, o segundo com o penúltimo, e cada par dava 101. Essa é a ideia da soma da PA.',
  concepts: [['Fórmula', 'Soma = (primeiro + último) × quantidade de termos ÷ 2. Ex.: 1 + 2 + … + 100 = (1 + 100) × 100 ÷ 2 = 5 050.'], ['Por que funciona', 'Junte o primeiro com o último, o segundo com o penúltimo e assim por diante: todos esses pares dão a mesma soma. Há metade da quantidade de termos em pares.'], ['Sem o último termo', 'Se você não sabe o último termo, calcule antes com aₙ = a₁ + (n − 1) · r.']],
  steps: [
    ['Identifique a₁, n e r.', 'São os dados da PA.'],
    ['Calcule aₙ se necessário.', 'A fórmula precisa do último termo.'],
    ['Aplique Sₙ = (a₁ + aₙ)·n/2.', 'Média dos extremos vezes o número de termos.'],
  ],
  examples: [
    ['Soma de ímpares', 'direct', 'Some os 50 primeiros números ímpares.', ['a₁ = 1; a₅₀ = 1 + 49·2 = 99.', 'S = (1 + 99)·50/2 = 2 500.'], '2 500'],
    ['Poupança crescente', 'context', 'Uma pessoa guarda R$ 50 no 1º mês, R$ 60 no 2º, e assim por diante (+R$ 10). Quanto terá guardado em 12 meses?', ['a₁₂ = 50 + 11·10 = 160.', 'S = (50 + 160)·12/2 = 1 260.'], 'R$ 1 260,00'],
  ],
  mistakes: [
    ['Fazer (a₁ + aₙ)·n sem dividir por 2.', 'Isso conta cada par duas vezes.'],
    ['Usar o valor do último termo como n.', 'n é a quantidade de termos.'],
    ['Somar só a₁ + aₙ.', 'Multiplique pela quantidade de pares, n/2.'],
  ],
  summary: ['Sₙ = (a₁ + aₙ)·n/2.', 'Ache aₙ antes, se preciso.', 'n = quantidade de termos.'],
  checks: [['Soma de 2 + 4 + … + 40?', '420']],
  links: [[2, 'O último termo vem do termo geral.'], ['m01.t02', 'Organizar a soma em pares é uma estratégia de cálculo.'], [8, 'Soma de parcelas crescentes aparece em finanças.']],
  exercises: [
    mc('EASY', 'direct', 'soma-pa', 'Quanto é 1 + 2 + 3 + … + 100?', num(5050), [['10 100', 'Divida por 2: (1 + 100)·100/2.'], ['5 000', '101·50 = 5 050.'], ['101', '101 é a soma de cada par.']], ['(1 + 100)·100/2 = 5 050.']),
    mc('EASY', 'concept', 'formula-soma-pa', 'Na fórmula Sₙ = (a₁ + aₙ)·n/2, o termo n representa:', 'a quantidade de termos somados', [['o último termo', 'O último termo é aₙ.'], ['a razão', 'A razão não aparece diretamente.'], ['a metade dos termos', 'n/2 é a metade; n é o total.']], ['n = número de termos.']),
    mc('MEDIUM', 'direct', 'soma-pa', 'Qual a soma dos 20 primeiros termos da PA 3, 7, 11, …?', num((3 + 79) * 10), [['1 640', 'Divida por 2: (3 + 79)·20/2.'], ['780', 'a₂₀ = 3 + 19·4 = 79.'], ['860', '(3 + 79)·10 = 820.']], ['a₂₀ = 79.', 'S = (3 + 79)·20/2 = 820.']),
    mc('MEDIUM', 'interpretation', 'soma-multiplos', 'Qual a soma dos múltiplos de 5 entre 1 e 200?', num((5 + 200) * 40 / 2), [['8 200', 'Divida por 2: (5 + 200)·40/2.'], ['4 000', 'Use a média dos extremos, (5 + 200)/2.'], ['4 105', 'n = 40 termos.']], ['5, 10, …, 200: n = 40.', 'S = 205·40/2 = 4 100.']),
    mc('HARD', 'context', 'soma-pa-contexto', 'Num teatro, a 1ª fila tem 20 cadeiras e cada fila tem 2 a mais que a anterior. Com 15 filas, quantas cadeiras há?', num((20 + 48) * 15 / 2), [['300', 'As filas crescem; a última tem 20 + 28 = 48.'], ['1 020', 'Faltou dividir por 2.'], ['720', 'Use a média (20 + 48)/2 = 34.']], ['a₁₅ = 20 + 14·2 = 48.', 'S = (20 + 48)·15/2 = 510.']),
    mc('HARD', 'multi-step', 'soma-pa-n', 'Quantos termos da PA 2, 5, 8, … devem ser somados para dar 155?', '10', [['15', 'S₁₅ = (2 + 44)·15/2 = 345.'], ['31', '155 não é um termo; é uma soma.'], ['12', 'S₁₂ = (2 + 35)·6 = 222.']], ['aₙ = 3n − 1; Sₙ = (2 + 3n − 1)·n/2 = (3n + 1)n/2.', '(3n + 1)n = 310 → 3n² + n − 310 = 0.', 'n = 10.']),
  ],
});

const t04 = lesson(12, 4, {
  title: 'PG e termo geral',
  objective: 'Reconhecer progressões geométricas, calcular a razão q e usar aₙ = a₁·qⁿ⁻¹.',
  diagnostic: ['Qual a razão da PG 3, 6, 12, 24, …?', '2', 'Cada termo dividido pelo anterior dá 2.'],
  intro: 'Uma progressão geométrica (PG) multiplica sempre pelo mesmo número. É o padrão de bactérias que dobram, de juros compostos e de um boato que se espalha.',
  concepts: [['PG (progressão geométrica)', 'É uma sequência em que se multiplica sempre pelo mesmo número para ir ao próximo termo. Esse número é a razão q. Ex.: 2, 6, 18, 54… tem q = 3.'], ['Termo geral', 'aₙ = a₁ · qⁿ⁻¹: do 1º termo até o termo n há n − 1 multiplicações por q. Ex.: 5º termo de 2, 6, 18… = 2 · 3⁴ = 162.'], ['Como se comporta', 'q maior que 1 (com termos positivos): cresce cada vez mais rápido. q entre 0 e 1: diminui. q negativo: os sinais vão alternando.'], ['Termo do meio', 'Em três termos seguidos, o do meio ao quadrado é igual ao produto dos outros dois: 6² = 2 · 18.']],
  steps: [
    ['Calcule q = a₂/a₁ e confira em outro par.', 'Confirma que é PG.'],
    ['Use aₙ = a₁·qⁿ⁻¹.', 'Potências substituem multiplicações repetidas.'],
    ['Com dois termos, aₘ/aₖ = qᵐ⁻ᵏ.', 'Dá a razão.'],
  ],
  examples: [
    ['Termo distante', 'direct', 'Qual o 8º termo da PG 5, 10, 20, …?', ['q = 2.', 'a₈ = 5·2⁷ = 5·128 = 640.'], '640'],
    ['Remédio no sangue', 'context', 'Uma dose de 400 mg perde metade a cada 6 horas. Quanto resta após 24 horas?', ['24 h = 4 períodos de 6 h.', '400·(1/2)⁴ = 400/16 = 25.'], '25 mg'],
  ],
  mistakes: [
    ['Usar aₙ = a₁·qⁿ.', 'São n − 1 multiplicações: qⁿ⁻¹.'],
    ['Calcular a razão por subtração.', 'Na PG a razão é divisão.'],
    ['Fazer a₁·qⁿ⁻¹ = (a₁·q)ⁿ⁻¹.', 'Só q é elevado ao expoente.'],
  ],
  summary: ['PG: multiplica-se por q.', 'aₙ = a₁·qⁿ⁻¹.', 'q = a₂/a₁.', 'aₘ/aₖ = qᵐ⁻ᵏ.'],
  checks: [['a₁ = 2 e q = 3. Quanto vale a₅?', '162']],
  links: [[1, 'PG é o padrão de multiplicação constante.'], ['m04.t01', 'O termo geral usa potências.'], ['m11.t02', 'A PG é a versão discreta da função exponencial.']],
  exercises: [
    mc('EASY', 'direct', 'termo-geral-pg', 'Qual o 6º termo da PG 2, 6, 18, …?', num(2 * 3 ** 5), [['1 458', 'Use q⁵, não q⁶: 2·3⁵.'], ['32', 'A razão é 3, não 2.'], ['162', '162 é o 5º termo.']], ['q = 3.', 'a₆ = 2·3⁵ = 486.']),
    mc('EASY', 'concept', 'razao-pg', 'Qual sequência é uma PG?', '81, 27, 9, 3', [['81, 72, 63, 54', 'Subtrai 9: é PA.'], ['1, 3, 6, 10', 'As razões variam.'], ['2, 4, 8, 14', '14 ÷ 8 ≠ 2.']], ['81 → 27 → 9 → 3: sempre ÷ 3 (q = 1/3).']),
    mc('MEDIUM', 'direct', 'razao-dois-termos-pg', 'Numa PG de termos positivos, a₂ = 6 e a₅ = 162. Qual a razão?', '3', [['27', '162/6 = 27 = q³.'], ['52', 'Na PG a razão vem de divisão.'], ['9', '9² = 81; q³ = 27 → q = 3.']], ['a₅/a₂ = q³.', '27 = q³ → q = 3.']),
    mc('MEDIUM', 'interpretation', 'pg-alternada', 'Na PG 4, −8, 16, −32, …, qual o 10º termo?', num(4 * (-2) ** 9), [['2 048', 'q = −2 e 9 é ímpar: o termo é negativo.'], ['−4 096', 'Use q⁹: 4·(−512).'], ['4 096', 'Sinal e expoente errados.']], ['q = −2.', 'a₁₀ = 4·(−2)⁹ = 4·(−512) = −2 048.']),
    mc('HARD', 'context', 'pg-contexto', 'Uma cultura tem 500 bactérias e triplica a cada hora. Depois de quantas horas passa de 100 000?', '5 horas', [['4 horas', '500·3⁴ = 40 500 < 100 000.'], ['6 horas', 'Após 5 h já são 121 500.'], ['200 horas', '100 000/500 = 200 é o fator, não o tempo.']], ['500·3ᵗ > 100 000 → 3ᵗ > 200.', '3⁴ = 81; 3⁵ = 243.', 't = 5.']),
    mc('HARD', 'multi-step', 'pg-tres-termos', 'Os números x, x + 6 e 4x estão em PG, nessa ordem, com x > 0. Qual é x?', '6', [['2', '(x + 6)² = x·4x → x² + 12x + 36 = 4x².'], ['12', 'Teste: 12, 18, 48 → 18/12 ≠ 48/18.'], ['3', '3, 9, 12 não é PG.']], ['(x + 6)² = 4x².', 'x + 6 = 2x (positivos).', 'x = 6 → 6, 12, 24.']),
  ],
});

const t05 = lesson(12, 5, {
  title: 'Soma da PG finita',
  objective: 'Calcular a soma dos n primeiros termos de uma PG com Sₙ = a₁(qⁿ − 1)/(q − 1).',
  diagnostic: ['Quanto é 1 + 2 + 4 + 8 + 16?', '31', 'É 2⁵ − 1.'],
  intro: 'Se você guarda 1 real hoje, 2 amanhã, 4 depois… quanto terá em 10 dias? Somar termos de PG cresce muito rápido, e a fórmula evita somar um por um.',
  concepts: [['Fórmula', 'Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1), para q diferente de 1. Ex.: 1 + 2 + 4 + 8 + 16 = 1 · (2⁵ − 1) ÷ (2 − 1) = 31.'], ['Por que funciona', 'Multiplicando a soma por q, quase todos os termos se repetem. Ao subtrair as duas somas, eles se cancelam e sobra só a₁qⁿ − a₁.'], ['Se q = 1', 'Todos os termos são iguais: a soma é n vezes o primeiro termo.']],
  steps: [
    ['Identifique a₁, q e n.', 'São os dados da fórmula.'],
    ['Calcule qⁿ com cuidado.', 'É a parte que mais cresce.'],
    ['Aplique Sₙ = a₁(qⁿ − 1)/(q − 1).', 'Para 0 < q < 1, a mesma fórmula funciona.'],
  ],
  examples: [
    ['Dobrando', 'direct', 'Some os 10 primeiros termos de 3, 6, 12, …', ['a₁ = 3, q = 2, n = 10.', 'S = 3(2¹⁰ − 1)/(2 − 1) = 3·1 023.', '= 3 069.'], '3 069'],
    ['Corrente de mensagens', 'context', 'Uma pessoa envia uma mensagem para 4 amigos; cada um repassa para 4 novos, e assim por diante. Quantas pessoas receberam após 5 rodadas?', ['Rodadas: 4, 16, 64, 256, 1 024.', 'S = 4(4⁵ − 1)/3 = 4·1 023/3 = 1 364.'], '1 364 pessoas'],
  ],
  mistakes: [
    ['Usar qⁿ⁻¹ na fórmula da soma.', 'Na soma o expoente é n.'],
    ['Somar como PA.', 'PG não tem diferença constante.'],
    ['Esquecer de multiplicar por a₁.', 'Sₙ = a₁·(qⁿ − 1)/(q − 1).'],
  ],
  summary: ['Sₙ = a₁(qⁿ − 1)/(q − 1).', 'Expoente n na soma.', 'q = 1: Sₙ = n·a₁.'],
  checks: [['1 + 3 + 9 + 27 + 81?', '121']],
  links: [[4, 'O termo geral da PG.'], [6, 'Somas de PG explicam crescimentos acumulados.'], ['m21.t04', 'Prestações e parcelamentos usam soma de PG.']],
  exercises: [
    mc('EASY', 'direct', 'soma-pg', 'Quanto é 1 + 2 + 4 + … + 2⁹ (10 termos)?', num(2 ** 10 - 1), [['1 024', '2¹⁰ − 1 = 1 023.'], ['512', '512 = 2⁹ é só o último termo.'], ['2 047', 'Isso seria 11 termos.']], ['S = 1·(2¹⁰ − 1)/(2 − 1) = 1 023.']),
    mc('EASY', 'concept', 'formula-soma-pg', 'Na fórmula Sₙ = a₁(qⁿ − 1)/(q − 1), qual o expoente de q?', 'n, o número de termos', [['n − 1', 'n − 1 é do termo geral, não da soma.'], ['n + 1', 'O expoente é n.'], ['2', 'Depende de quantos termos se somam.']], ['Na soma: qⁿ.']),
    mc('MEDIUM', 'direct', 'soma-pg', 'Qual a soma dos 6 primeiros termos da PG 5, 15, 45, …?', num(5 * (3 ** 6 - 1) / 2), [['3 645', '3 645 = 5·3⁶; use (3⁶ − 1)/(3 − 1).'], ['1 215', '1 215 é o 6º termo.'], ['3 640', 'Divida por q − 1 = 2.']], ['S = 5(3⁶ − 1)/2.', '= 5·728/2 = 1 820.']),
    mc('MEDIUM', 'interpretation', 'soma-pg-fracao', 'Quanto é 1 + 1/2 + 1/4 + 1/8 + 1/16?', '31/16', [['2', 'Com 5 termos ainda falta 1/16 para 2.'], ['5/16', 'Some todas as parcelas: 16 + 8 + 4 + 2 + 1 = 31 dezesseis avos.'], ['15/16', '15/16 é a soma sem o 1.']], ['Em dezesseis avos: 16 + 8 + 4 + 2 + 1 = 31.', '31/16.']),
    mc('HARD', 'context', 'soma-pg-contexto', 'Um aluno estuda 10 minutos no 1º dia e 50% a mais a cada dia. Quanto estudou ao todo em 4 dias?', '81,25 minutos', [['33,75 minutos', '33,75 é só o 4º dia.'], ['70 minutos', 'Isso seria aumentar 10 minutos por dia (PA).'], ['60 minutos', 'q = 1,5: 10 + 15 + 22,5 + 33,75.']], ['10 + 15 + 22,5 + 33,75.', '= 81,25.']),
    mc('HARD', 'multi-step', 'soma-pg-n', 'Quantos termos da PG 2, 4, 8, … devem ser somados para dar 510?', '8', [['9', 'S₉ = 2(2⁹ − 1) = 1 022.'], ['255', '255 = 2⁸ − 1; é 2ⁿ, não n.'], ['7', 'S₇ = 254.']], ['2(2ⁿ − 1) = 510 → 2ⁿ − 1 = 255.', '2ⁿ = 256 → n = 8.']),
  ],
});

const t06 = lesson(12, 6, {
  title: 'Crescimento geométrico',
  objective: 'Modelar aumentos e reduções percentuais repetidos como PG e comparar crescimento geométrico com aritmético.',
  diagnostic: ['Um valor de 100 aumenta 10% duas vezes seguidas. Quanto fica?', '121', '100·1,1·1,1 = 121.'],
  intro: 'Quando algo cresce uma porcentagem fixa por período (população, preços, seguidores), cada valor é o anterior multiplicado pelo mesmo fator: é uma PG. Com o tempo, ela sempre ultrapassa qualquer crescimento por soma fixa.',
  concepts: [['Fator de crescimento', 'Aumentar 5% por período é multiplicar por 1,05 a cada período. Diminuir 5% é multiplicar por 0,95.'], ['O modelo', 'Valor depois de n períodos = valor inicial × (1 + taxa)ⁿ. É uma PG de razão 1 + taxa.'], ['Somar × multiplicar', 'Somar sempre o mesmo valor (PA) cresce em linha reta. Multiplicar sempre pelo mesmo fator (PG) cresce cada vez mais rápido.']],
  steps: [
    ['Transforme a taxa em fator: 5% → 1,05; −20% → 0,8.', 'É a razão da PG.'],
    ['Escreva Vₙ = V₀·fatorⁿ.', 'n é o número de períodos.'],
    ['Calcule ou compare com outro modelo.', 'Responda à pergunta do problema.'],
  ],
  examples: [
    ['População', 'direct', 'Uma cidade de 50 000 habitantes cresce 2% ao ano. Quantos habitantes em 3 anos?', ['Fator 1,02.', '50 000·1,02³ = 50 000·1,061208.', '≈ 53 060.'], '≈ 53 060'],
    ['Comparando ofertas', 'interpretation', 'Opção A: ganhar R$ 100 a mais por mês, começando com R$ 1 000. Opção B: ganhar 8% a mais por mês, começando com R$ 1 000. Qual paga mais no 12º mês?', ['A: 1 000 + 11·100 = 2 100.', 'B: 1 000·1,08¹¹ ≈ 2 332.', 'B paga mais.'], 'B (≈ R$ 2 332 contra R$ 2 100)'],
  ],
  mistakes: [
    ['Somar as porcentagens: 3 anos a 2% = 6%.', 'Os aumentos se multiplicam: 1,02³ ≈ 1,0612 (6,12%).'],
    ['Usar 1,2 para 2%.', '2% = 0,02 → fator 1,02.'],
    ['Usar fator 1 − i para aumento.', 'Aumento: 1 + i; redução: 1 − i.'],
  ],
  summary: ['Taxa fixa por período → PG.', 'Fator = 1 ± i.', 'Vₙ = V₀·fatorⁿ.', 'PG acaba vencendo a PA.'],
  checks: [['Um carro de R$ 40 000 desvaloriza 10% ao ano. Valor em 2 anos?', 'R$ 32 400']],
  links: [[4, 'É uma PG com q = 1 + i.'], ['m03.t04', 'Variações percentuais sucessivas.'], ['m11.t01', 'A versão contínua é a função exponencial.']],
  exercises: [
    mc('EASY', 'direct', 'fator-crescimento', 'Um preço de R$ 200 aumenta 5% ao mês por 2 meses. Qual o preço final?', money(200 * 1.05 ** 2), [['R$ 220,00', 'Os aumentos se acumulam: 200·1,05·1,05.'], ['R$ 210,00', 'Isso é só um mês.'], ['R$ 200,50', '5% de 200 é 10, não 0,50.']], ['200·1,05 = 210.', '210·1,05 = 220,50.']),
    mc('EASY', 'concept', 'fator-reducao', 'Qual fator representa uma redução de 15% por período?', '0,85', [['1,15', '1,15 é aumento de 15%.'], ['0,15', '0,15 é o que se perde, não o que fica.'], ['−0,15', 'Fatores são positivos: fica 85%.']], ['Fica 100% − 15% = 85% = 0,85.']),
    mc('MEDIUM', 'interpretation', 'pa-vs-pg', 'Investimento A rende R$ 50 fixos por mês; B rende 5% ao mês sobre o saldo. Ambos começam com R$ 1 000. Após 1 mês:', 'rendem o mesmo (R$ 1 050)', [['A rende mais', '5% de 1 000 = 50.'], ['B rende mais', 'No 1º mês é igual; B só passa à frente depois.'], ['B rende o dobro', '5% de 1 000 = 50, o mesmo que A.']], ['A: 1 000 + 50 = 1 050.', 'B: 1 000·1,05 = 1 050.']),
    mc('MEDIUM', 'direct', 'pg-reducao', 'Uma máquina de R$ 80 000 perde 20% do valor por ano. Quanto vale após 3 anos?', money(80000 * 0.8 ** 3), [['R$ 32 000,00', '20% × 3 = 60% não vale: as reduções se multiplicam.'], ['R$ 51 200,00', '51 200 é o valor após 2 anos.'], ['R$ 48 000,00', 'Isso é tirar 40%.']], ['80 000·0,8³ = 80 000·0,512.', '= 40 960.']),
    mc('HARD', 'context', 'duplicacao', 'Um canal tem 1 000 inscritos e cresce 25% por mês. Depois de quantos meses passa de 3 000?', '5 meses', [['8 meses', 'Com +25% ao mês: 1 250, 1 562, 1 953, 2 441, 3 052.'], ['4 meses', '1 000·1,25⁴ ≈ 2 441.'], ['3 meses', '1,25³ ≈ 1,95.']], ['1 000·1,25ⁿ > 3 000 → 1,25ⁿ > 3.', '1,25⁴ ≈ 2,44; 1,25⁵ ≈ 3,05.', 'n = 5.']),
    mc('HARD', 'multi-step', 'taxa-acumulada', 'Um preço sobe 10% em um mês e 10% no seguinte, e depois cai 20%. Qual a variação total?', '−3,2%', [['0%', '1,1·1,1·0,8 = 0,968.'], ['+0,8%', 'Multiplique os fatores: 0,968.'], ['−3%', '0,968 − 1 = −0,032 = −3,2%.']], ['Fator total: 1,1·1,1·0,8 = 0,968.', 'Variação: −3,2%.']),
  ],
});

const t07 = lesson(12, 7, {
  title: 'Sequências recorrentes simples',
  objective: 'Calcular termos de sequências definidas por recorrência, incluindo a de Fibonacci, e reconhecer PA e PG nessa forma.',
  diagnostic: ['Se a₁ = 1, a₂ = 1 e cada termo é a soma dos dois anteriores, qual é a₆?', '8', '1, 1, 2, 3, 5, 8.'],
  intro: 'Algumas sequências são mais fáceis de descrever dizendo como passar de um termo ao próximo. Saldo do mês = saldo anterior + depósito; população = população anterior × fator. Isso é uma recorrência.',
  concepts: [['Recorrência', 'É uma regra que calcula cada termo a partir dos anteriores. Para funcionar, precisa dizer também por onde começa.'], ['PA e PG nesse formato', 'PA: próximo = anterior + r. PG: próximo = anterior × q.'], ['Fibonacci', 'Começa com 1, 1 e cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13, …'], ['Mistas', 'Próximo = anterior × q + c junta multiplicação e soma. Ex.: saldo que rende juros e ainda recebe um depósito fixo todo mês.']],
  steps: [
    ['Anote os termos iniciais.', 'Sem eles a recorrência não começa.'],
    ['Aplique a regra passo a passo, em ordem.', 'Cada termo depende do anterior.'],
    ['Se reconhecer PA ou PG, use o termo geral.', 'Economiza passos.'],
  ],
  examples: [
    ['Recorrência mista', 'direct', 'a₁ = 2 e aₙ = 3aₙ₋₁ − 1. Calcule a₄.', ['a₂ = 5; a₃ = 14; a₄ = 41.'], '41'],
    ['Saldo com depósitos', 'context', 'Uma conta começa com R$ 100, rende 1% ao mês e recebe R$ 50 no fim de cada mês. Qual o saldo após 2 meses?', ['S₁ = 100·1,01 + 50 = 151.', 'S₂ = 151·1,01 + 50 = 202,51.'], 'R$ 202,51'],
  ],
  mistakes: [
    ['Pular termos na recorrência.', 'Cada termo exige o anterior calculado.'],
    ['Começar Fibonacci com 1, 2, 3…', 'Os dois primeiros são 1 e 1.'],
    ['Aplicar o fator só no depósito.', 'O fator multiplica o saldo anterior; o depósito é somado depois.'],
  ],
  summary: ['Recorrência = termo inicial + regra.', 'PA: + r; PG: × q.', 'Fibonacci: soma dos dois anteriores.', 'Calcule em ordem.'],
  checks: [['a₁ = 4 e aₙ = aₙ₋₁ − 3. Quanto vale a₅?', '−8']],
  links: [[1, 'Recorrência é uma forma de lei de formação.'], [2, 'PA escrita por recorrência.'], [8, 'Saldos com depósitos são recorrências.']],
  exercises: [
    mc('EASY', 'direct', 'recorrencia', 'a₁ = 3 e aₙ = aₙ₋₁ + 7. Quanto vale a₄?', '24', [['31', '31 é a₅.'], ['28', '3 + 3·7 = 24.'], ['21', '21 = 3·7; some ao a₁.']], ['a₂ = 10; a₃ = 17; a₄ = 24.']),
    mc('EASY', 'concept', 'recorrencia-pg', 'A recorrência aₙ = 4·aₙ₋₁ define:', 'uma PG de razão 4', [['uma PA de razão 4', 'Multiplicar é PG.'], ['a sequência de Fibonacci', 'Fibonacci soma os dois anteriores.'], ['uma sequência constante', 'Só se a₁ = 0.']], ['Multiplicar pelo mesmo número: PG.']),
    mc('MEDIUM', 'direct', 'fibonacci', 'Qual o 10º termo da sequência de Fibonacci (1, 1, 2, 3, …)?', '55', [['34', '34 é o 9º termo.'], ['89', '89 é o 11º termo.'], ['45', 'Some os dois anteriores: 21 + 34.']], ['1, 1, 2, 3, 5, 8, 13, 21, 34, 55.']),
    mc('MEDIUM', 'interpretation', 'recorrencia-mista', 'a₁ = 1 e aₙ = 2aₙ₋₁ + 1. Quanto vale a₅?', '31', [['15', '15 é a₄.'], ['32', '2·15 + 1 = 31.'], ['11', 'Multiplique antes de somar.']], ['1, 3, 7, 15, 31.']),
    mc('HARD', 'context', 'recorrencia-contexto', 'Um lago tem 1 000 peixes. A cada ano a população cresce 20% e depois são pescados 150. Quantos peixes após 2 anos?', '1 110', [['1 260', 'Faltou descontar a pesca do 2º ano.'], ['1 044', 'A pesca vem depois do crescimento, não antes.'], ['1 440', 'Faltou descontar as duas pescas.']], ['Ano 1: 1 000·1,2 − 150 = 1 050.', 'Ano 2: 1 050·1,2 − 150 = 1 110.']),
    mc('HARD', 'multi-step', 'recorrencia-limite', 'a₁ = 10 e aₙ = aₙ₋₁/2 + 3. Calcule a₄ e diga de qual valor os termos se aproximam.', 'a₄ = 6,5; aproximam-se de 6', [['a₄ = 6,5; aproximam-se de 3', 'O valor-limite L satisfaz L = L/2 + 3 → L = 6.'], ['a₄ = 7; aproximam-se de 6', '7 é a₃; a₄ = 7/2 + 3 = 6,5.'], ['a₄ = 6,5; aproximam-se de 0', 'O +3 impede que os termos caiam a zero.']], ['a₂ = 8; a₃ = 7; a₄ = 6,5.', 'Limite: L = L/2 + 3 → L = 6.']),
  ],
});

const t08 = lesson(12, 8, {
  title: 'Modelos financeiros',
  objective: 'Usar PA e PG para modelar juros simples, juros compostos e depósitos periódicos.',
  diagnostic: ['R$ 1 000 a 10% ao ano, juros compostos, viram quanto em 2 anos?', 'R$ 1 210,00', '1 000·1,1² = 1 210.'],
  intro: 'Juros simples geram uma PA: a cada período soma-se o mesmo juro. Juros compostos geram uma PG: a cada período multiplica-se pelo mesmo fator. E guardar todo mês um valor fixo vira uma soma de PG.',
  concepts: [['Juros simples são uma PA', 'Todo período soma o mesmo valor de juros (capital × taxa). O montante cresce como uma PA.'], ['Juros compostos são uma PG', 'Todo período multiplica o saldo por (1 + taxa). O montante cresce como uma PG.'], ['Depósitos todo mês', 'Depositando o mesmo valor D no fim de cada mês, por n meses, a uma taxa i, o total acumulado é D · [(1 + i)ⁿ − 1] ÷ i. É a soma de uma PG.']],
  steps: [
    ['Decida se o juro é sobre o capital inicial (simples) ou sobre o saldo (composto).', 'Define PA ou PG.'],
    ['Escreva os primeiros termos para conferir o padrão.', 'Evita usar a fórmula errada.'],
    ['Use a fórmula de termo geral ou de soma adequada.', 'Montante é termo; acúmulo de depósitos é soma.'],
  ],
  examples: [
    ['Simples × composto', 'interpretation', 'R$ 2 000 a 5% ao mês por 4 meses: compare simples e composto.', ['Simples: 2 000 + 4·100 = 2 400.', 'Composto: 2 000·1,05⁴ ≈ 2 431,01.'], 'R$ 2 400,00 e R$ 2 431,01'],
    ['Guardando todo mês', 'context', 'Depositando R$ 200 no fim de cada mês a 1% ao mês, quanto haverá após 3 depósitos?', ['200·1,01² + 200·1,01 + 200.', '= 204,02 + 202 + 200 = 606,02.'], 'R$ 606,02'],
  ],
  mistakes: [
    ['Usar a soma de PA para juros compostos.', 'Composto multiplica: é PG.'],
    ['Aplicar juros sobre o último depósito.', 'O depósito feito no fim do período ainda não rendeu.'],
    ['Usar a taxa em porcentagem na fórmula: 1 + 5.', 'Use i = 0,05.'],
  ],
  summary: ['Simples = PA de razão C·i.', 'Composto = PG de razão 1 + i.', 'Depósitos fixos = soma de PG.'],
  checks: [['R$ 500 a 2% a.m. simples por 6 meses: montante?', 'R$ 560,00']],
  links: [['m03.t07', 'Juros simples.'], ['m03.t08', 'Juros compostos.'], ['m21.t03', 'Valor presente e futuro aprofundam esses modelos.']],
  exercises: [
    mc('EASY', 'concept', 'juros-pa-pg', 'Os montantes mês a mês de uma aplicação a juros compostos formam:', 'uma PG de razão 1 + i', [['uma PA de razão i', 'Composto multiplica o saldo, não soma um valor fixo.'], ['uma PA de razão C·i', 'Isso é juros simples.'], ['uma sequência constante', 'O saldo cresce.']], ['Mₙ = C(1 + i)ⁿ: cada mês × (1 + i).']),
    mc('EASY', 'direct', 'juros-simples-pa', 'R$ 800 a 3% ao mês, juros simples. Qual o montante no 5º mês?', money(800 + 5 * 24), [['R$ 927,42', '927,42 é o montante composto.'], ['R$ 824,00', '24 é o juro de um mês.'], ['R$ 1 040,00', '3% de 800 = 24; 5·24 = 120.']], ['Juro mensal: 24.', '800 + 5·24 = 920.']),
    mc('MEDIUM', 'direct', 'juros-compostos-pg', 'R$ 5 000 a 2% ao mês, juros compostos. Qual o montante após 3 meses?', money(5000 * 1.02 ** 3), [['R$ 5 300,00', 'Isso é juros simples.'], ['R$ 5 304,00', '1,02³ = 1,061208.'], ['R$ 5 100,00', 'Isso é um mês só.']], ['5 000·1,02³ = 5 000·1,061208.', '= 5 306,04.']),
    mc('MEDIUM', 'interpretation', 'deposito-periodico', 'Depositando R$ 100 no fim de cada mês, sem juros, quanto há após 12 meses? E com juros, haveria mais ou menos?', 'R$ 1 200; com juros, mais', [['R$ 1 200; com juros, o mesmo', 'Os depósitos anteriores rendem juros.'], ['R$ 1 300; com juros, mais', 'São 12 depósitos de 100.'], ['R$ 1 200; com juros, menos', 'Juros só aumentam o saldo.']], ['12·100 = 1 200.', 'Com juros positivos, os depósitos antigos crescem.']),
    mc('HARD', 'context', 'deposito-periodico', 'Depositando R$ 1 000 no fim de cada ano a 10% ao ano, quanto haverá logo após o 4º depósito?', money(1000 * (1.1 ** 4 - 1) / 0.1), [['R$ 4 000,00', 'Os três primeiros depósitos rendem juros.'], ['R$ 4 400,00', 'Isso aplicaria 10% sobre tudo uma vez só.'], ['R$ 5 105,10', 'Esse é o saldo um ano depois, sem novo depósito.']], ['1 000·1,1³ + 1 000·1,1² + 1 000·1,1 + 1 000.', '= 1 331 + 1 210 + 1 100 + 1 000 = 4 641.']),
    mc('HARD', 'multi-step', 'comparar-regimes', 'R$ 10 000 por 3 anos a 10% ao ano. Quanto o regime composto rende a mais que o simples?', money(10000 * 1.1 ** 3 - 13000), [['R$ 0,00', 'Depois do 1º ano, o composto rende juros sobre juros.'], ['R$ 1 000,00', 'Composto: 13 310; simples: 13 000.'], ['R$ 3 310,00', '3 310 é o juro composto total, não a diferença.']], ['Simples: 10 000 + 3·1 000 = 13 000.', 'Composto: 10 000·1,331 = 13 310.', 'Diferença: 310.']),
  ],
});

export const M12_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
