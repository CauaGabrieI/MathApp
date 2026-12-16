// Módulo 08 · Introdução às funções
import {lesson, mc, num, money, byId} from './authoring.mjs';

const t03 = lesson(8, 3, {
  title: 'Pares ordenados',
  objective: 'Entender o par ordenado (x, y) como dois valores em ordem fixa e usá-lo para registrar relações entre grandezas.',
  diagnostic: ['Os pares (2, 5) e (5, 2) são iguais?', 'Não', 'Num par ordenado, a ordem importa: o primeiro é x e o segundo é y.'],
  intro: 'Para marcar um lugar num cinema, dizemos a fila e a poltrona; para registrar quanto custa cada quantidade de pães, anotamos (quantidade, preço). Um par ordenado guarda duas informações na ordem certa.',
  concepts: [['Par ordenado', 'São dois números escritos numa ordem certa: (a, b). O primeiro se chama abscissa e o segundo, ordenada. Dois pares só são iguais se o primeiro for igual ao primeiro e o segundo igual ao segundo.'], ['A ordem importa', '(3, 1) e (1, 3) são pares diferentes, assim como “fila 3, poltrona 1” e “fila 1, poltrona 3” são lugares diferentes no cinema.'], ['Pares que vêm de uma regra', 'Uma regra gera pares: se y = 2x + 1, escolhendo x = 3 temos y = 7, e o par é (3, 7).']],
  steps: [
    ['Identifique qual grandeza vem primeiro (x) e qual vem depois (y).', 'Trocar a ordem muda o par.'],
    ['Para gerar pares de uma regra, escolha x e calcule y.', 'Cada x produz o y correspondente.'],
    ['Para comparar pares, compare elemento a elemento.', 'É a definição de igualdade de pares.'],
  ],
  examples: [
    ['Gerando pares', 'direct', 'Para y = 3x − 2, escreva os pares com x = 0, 1 e 2.', ['x = 0: y = −2 → (0, −2).', 'x = 1: y = 1 → (1, 1).', 'x = 2: y = 4 → (2, 4).'], '(0, −2), (1, 1), (2, 4)'],
    ['Igualdade de pares', 'interpretation', 'Se (2a, b + 1) = (8, 5), quanto valem a e b?', ['2a = 8 → a = 4.', 'b + 1 = 5 → b = 4.'], 'a = 4 e b = 4'],
  ],
  mistakes: [
    ['Achar que (2, 5) = (5, 2).', 'A ordem importa: são pares diferentes.'],
    ['Colocar y primeiro.', 'Por convenção, o par é (x, y).'],
    ['Comparar só a soma dos elementos.', 'Comparam-se os elementos um a um.'],
  ],
  summary: ['(x, y): primeiro x, depois y.', 'Ordem diferente, par diferente.', 'Uma regra gera pares: escolha x, calcule y.'],
  checks: [['Para y = x², qual par tem x = −3?', '(−3, 9)']],
  links: [[4, 'Cada par vira um ponto no plano cartesiano.'], [1, 'Uma função é um conjunto especial de pares.'], ['m06.t08', 'A solução de um sistema 2x2 é um par ordenado.']],
  exercises: [
    mc('EASY', 'direct', 'gerar-par', 'Para y = 2x + 5, qual é o par com x = 3?', '(3, 11)', [['(11, 3)', 'O par é (x, y): x vem primeiro.'], ['(3, 10)', '2·3 + 5 = 11.'], ['(3, 8)', '2·3 = 6; 6 + 5 = 11.']], ['y = 2·3 + 5 = 11.', 'Par: (3, 11).']),
    mc('EASY', 'concept', 'ordem-par', 'Qual afirmação é verdadeira?', '(1, 4) ≠ (4, 1)', [['(1, 4) = (4, 1)', 'Os primeiros elementos são diferentes.'], ['(2, 3) = (3, 2)', 'A ordem importa.'], ['(0, 5) = (5, 0)', '0 ≠ 5 na primeira posição.']], ['Pares são iguais só se os elementos correspondentes forem iguais.']),
    mc('MEDIUM', 'direct', 'igualdade-par', 'Se (x − 3, 2y) = (5, 14), quanto vale x + y?', num(8 + 7), [['22', 'y = 14 ÷ 2 = 7.'], ['9', 'x = 5 + 3 = 8.'], ['12', 'x = 8 e y = 7; a soma é 15.']], ['x − 3 = 5 → x = 8.', '2y = 14 → y = 7.', 'x + y = 15.']),
    mc('MEDIUM', 'interpretation', 'par-regra', 'Qual par pertence à relação y = x² − 1?', '(−2, 3)', [['(−2, −5)', '(−2)² = 4, positivo.'], ['(3, 9)', '3² − 1 = 8.'], ['(0, 1)', '0² − 1 = −1.']], ['Teste (−2, 3): (−2)² − 1 = 3 ✓.']),
    mc('HARD', 'context', 'pares-contexto', 'Um táxi cobra R$ 5 de bandeirada e R$ 2,50 por km. Qual lista de pares (km, preço) está correta?', '(2, 10), (4, 15), (6, 20)', [['(10, 2), (15, 4), (20, 6)', 'A ordem combinada é (km, preço).'], ['(2, 5), (4, 10), (6, 15)', 'Faltou a bandeirada em cada preço.'], ['(2, 7,5), (4, 12,5), (6, 17,5)', 'Cada km custa 2,50: 2 km = 5 reais, mais 5.']], ['Preço = 5 + 2,5·km.', '2 km: 10; 4 km: 15; 6 km: 20.']),
    mc('HARD', 'multi-step', 'igualdade-par', 'Os pares (a + b, a − b) e (10, 4) são iguais. Qual é o par (a, b)?', '(7, 3)', [['(3, 7)', 'a = 7 e b = 3; a ordem é (a, b).'], ['(10, 4)', 'Esses são a + b e a − b, não a e b.'], ['(6, 4)', '6 + 4 = 10, mas 6 − 4 = 2 ≠ 4.']], ['a + b = 10 e a − b = 4.', 'Somando: 2a = 14 → a = 7.', 'b = 3.']),
  ],
});

const t04 = lesson(8, 4, {
  title: 'Plano cartesiano',
  objective: 'Localizar pontos no plano cartesiano, identificar quadrantes e calcular distâncias horizontais e verticais.',
  diagnostic: ['Em que quadrante fica o ponto (−3, 2)?', '2º quadrante', 'x negativo (esquerda) e y positivo (acima).'],
  intro: 'O plano cartesiano é um "mapa" formado por duas retas numéricas perpendiculares. Cada par ordenado vira um ponto, e assim regras e tabelas viram desenhos que podemos enxergar.',
  concepts: [['Os eixos', 'São duas retas numeradas que se cruzam: o eixo x (deitado) e o eixo y (em pé). O ponto onde se cruzam é a origem, (0, 0).'], ['Achar o ponto (x, y)', 'Saia da origem, ande x na horizontal (direita se positivo, esquerda se negativo) e depois y na vertical (para cima se positivo, para baixo se negativo).'], ['Quadrantes', 'Os eixos dividem o plano em 4 partes, contadas no sentido contrário ao do relógio: 1º (+, +), 2º (−, +), 3º (−, −), 4º (+, −). Pontos em cima dos eixos não estão em nenhum quadrante.'], ['Distância na horizontal ou na vertical', 'Se dois pontos têm o mesmo y, a distância é a diferença dos x: de (1, 2) até (6, 2) são 6 − 1 = 5.']],
  steps: [
    ['Leia o sinal de x e de y.', 'Os sinais decidem o quadrante.'],
    ['Marque primeiro o deslocamento horizontal e depois o vertical.', 'É a ordem do par (x, y).'],
    ['Para distâncias em linha horizontal ou vertical, subtraia as coordenadas que mudam e tome o valor absoluto.', 'Distância nunca é negativa.'],
  ],
  examples: [
    ['Quadrantes', 'direct', 'Em que quadrante estão A(4, −1) e B(−2, −5)?', ['A: x > 0, y < 0 → 4º.', 'B: x < 0, y < 0 → 3º.'], 'A no 4º e B no 3º'],
    ['Retângulo no plano', 'context', 'Um terreno tem vértices (1, 1), (7, 1), (7, 5) e (1, 5), em metros. Qual a área?', ['Base: 7 − 1 = 6.', 'Altura: 5 − 1 = 4.', 'Área: 6·4 = 24.'], '24 m²'],
  ],
  mistakes: [
    ['Marcar (2, 5) subindo 2 e andando 5.', 'Primeiro x (horizontal), depois y (vertical).'],
    ['Dizer que (0, 3) está no 1º quadrante.', 'Está sobre o eixo y; pontos dos eixos não pertencem a quadrantes.'],
    ['Distância negativa entre (6, 2) e (1, 2).', 'Use o valor absoluto: |1 − 6| = 5.'],
  ],
  summary: ['x na horizontal, y na vertical.', 'Quadrantes: (+,+), (−,+), (−,−), (+,−).', 'Pontos nos eixos não têm quadrante.', 'Distância na horizontal/vertical: |diferença|.'],
  checks: [['Onde fica (0, 0)?', 'Na origem'], ['Distância entre (2, −3) e (2, 4)?', '7']],
  links: [[3, 'Cada ponto é um par ordenado.'], [5, 'O gráfico de uma função é desenhado no plano.'], ['m17.t01', 'Na geometria analítica calculamos distâncias em qualquer direção.']],
  exercises: [
    mc('EASY', 'direct', 'quadrante', 'Em que quadrante está o ponto (−4, −7)?', '3º quadrante', [['1º quadrante', 'No 1º, x e y são positivos.'], ['2º quadrante', 'No 2º, y é positivo.'], ['4º quadrante', 'No 4º, x é positivo.']], ['x < 0 e y < 0.', '3º quadrante.']),
    mc('EASY', 'concept', 'eixos', 'O ponto (5, 0) está:', 'sobre o eixo x', [['sobre o eixo y', 'Pontos do eixo y têm x = 0.'], ['no 1º quadrante', 'Com y = 0 o ponto está no eixo, não num quadrante.'], ['na origem', 'A origem é (0, 0).']], ['y = 0 significa altura zero: o ponto está no eixo x.']),
    mc('MEDIUM', 'direct', 'distancia-eixos', 'Qual a distância entre os pontos (−3, 4) e (5, 4)?', '8', [['2', 'Subtraia com sinal: 5 − (−3) = 8.'], ['0', 'O y é igual, mas os x são diferentes.'], ['9', '|5 − (−3)| = 8.']], ['Mesma ordenada: distância horizontal.', '|5 − (−3)| = 8.']),
    mc('MEDIUM', 'interpretation', 'quadrante-sinal', 'Se a < 0 e b > 0, em que quadrante está o ponto (b, a)?', '4º quadrante', [['2º quadrante', 'Esse seria (a, b); aqui o primeiro é b > 0.'], ['1º quadrante', 'a é negativo, então y < 0.'], ['3º quadrante', 'b é positivo, então x > 0.']], ['x = b > 0; y = a < 0.', '(+, −): 4º quadrante.']),
    mc('HARD', 'context', 'area-plano', 'Um triângulo tem vértices (0, 0), (8, 0) e (3, 6). Qual a área?', '24', [['48', 'Área do triângulo: base × altura ÷ 2.'], ['18', 'A base é 8, de (0, 0) a (8, 0).'], ['12', 'A altura é 6, a ordenada do terceiro vértice.']], ['Base no eixo x: 8.', 'Altura: 6.', 'Área: 8·6 ÷ 2 = 24.']),
    mc('HARD', 'multi-step', 'simetria-plano', 'O ponto P(2, −5) é refletido em relação ao eixo y e depois em relação ao eixo x. Qual o ponto final?', '(−2, 5)', [['(2, 5)', 'A reflexão no eixo y também troca o sinal de x.'], ['(−2, −5)', 'A reflexão no eixo x troca o sinal de y.'], ['(−5, 2)', 'Refletir não troca as coordenadas de lugar.']], ['Reflexão no eixo y: (−2, −5).', 'Reflexão no eixo x: (−2, 5).']),
  ],
});

const t01 = lesson(8, 1, {
  title: 'Conceito de função',
  objective: 'Reconhecer quando uma relação é função (cada entrada tem exatamente uma saída) e usar a notação f(x).',
  diagnostic: ['Se f(x) = 3x + 1, quanto vale f(2)?', '7', 'Troque x por 2: 3·2 + 1 = 7.'],
  intro: 'Uma função é uma "máquina": você coloca um valor de entrada e sai exatamente um valor. O preço depende da quantidade, a área depende do lado, a conta de luz depende do consumo. Dizemos que y é função de x.',
  concepts: [['Função', 'É uma regra que pega cada entrada e dá exatamente uma saída. Como uma máquina: coloca um número, sai um resultado, sempre o mesmo para a mesma entrada.'], ['Notação f(x)', 'f(x) = 2x − 1 é a regra. f(5) = 9 se lê “f de 5 vale 9”: a entrada 5 gera a saída 9 (chamada imagem de 5).'], ['Entrada e saída', 'x é a entrada, que você escolhe (variável independente). y = f(x) é a saída, que depende de x (variável dependente).'], ['Teste da reta vertical', 'Um gráfico é de função se nenhuma linha em pé corta o gráfico em mais de um ponto. Se cortar em dois, uma entrada teria duas saídas.']],
  steps: [
    ['Verifique se cada entrada tem uma saída, e só uma.', 'É a condição para ser função.'],
    ['Para calcular f(a), substitua x por a (com parênteses).', 'É o valor numérico da regra.'],
    ['Para achar x com f(x) dado, monte e resolva a equação.', 'É o caminho inverso.'],
  ],
  examples: [
    ['Calculando imagens', 'direct', 'Para f(x) = x² − 3x, calcule f(−2) e ache x com f(x) = 0.', ['f(−2) = 4 + 6 = 10.', 'x² − 3x = 0 → x(x − 3) = 0.', 'x = 0 ou x = 3.'], 'f(−2) = 10; x = 0 ou x = 3'],
    ['É função?', 'interpretation', 'A relação "aluno → número de matrícula" é função? E "nome → aluno", numa escola com dois Joões?', ['Cada aluno tem uma só matrícula: é função.', 'O nome João leva a dois alunos: não é função.'], 'A primeira é; a segunda não'],
  ],
  mistakes: [
    ['Achar que f(x) significa f vezes x.', 'f(x) é "f aplicada em x", o valor da função em x.'],
    ['Pensar que duas entradas com a mesma saída impedem a função.', 'Isso é permitido: f(x) = x² tem f(2) = f(−2) = 4.'],
    ['Fazer f(−2) = −2² = −4 para f(x) = x².', 'Substitua com parênteses: (−2)² = 4.'],
  ],
  summary: ['Cada entrada, exatamente uma saída.', 'f(a) = valor da regra em x = a.', 'Saídas repetidas podem; entradas com duas saídas não.', 'Reta vertical corta o gráfico no máximo uma vez.'],
  checks: [['f(x) = 10 − x. Quanto é f(4)?', '6'], ['f(x) = 2x. Para que x temos f(x) = 9?', '4,5']],
  links: [[3, 'Uma função é um conjunto de pares (x, f(x)).'], [2, 'O domínio diz quais entradas são permitidas.'], ['m09.t01', 'A função afim é a primeira família que estudamos a fundo.']],
  exercises: [
    mc('EASY', 'direct', 'calcular-imagem', 'Se f(x) = 4x − 7, quanto vale f(3)?', num(4 * 3 - 7), [['19', '4·3 = 12; 12 − 7 = 5.'], ['−5', '4·3 é positivo: 12 − 7 = 5.'], ['12', 'Faltou subtrair 7.']], ['f(3) = 4·3 − 7.', '= 5.']),
    mc('EASY', 'concept', 'definicao-funcao', 'Qual relação NÃO é função de x em y?', 'Cada número positivo x associado aos dois números cujo quadrado é x', [['Cada pessoa associada à sua data de nascimento', 'Cada pessoa tem uma única data.'], ['Cada número associado ao seu dobro', 'Cada número tem um único dobro.'], ['Cada quantidade de pães associada ao preço total', 'Cada quantidade tem um único preço.']], ['x = 4 iria para 2 e −2: duas saídas.', 'Isso viola a definição de função.']),
    mc('MEDIUM', 'direct', 'equacao-funcao', 'Se g(x) = 5 − 2x, para que valor de x temos g(x) = −9?', 'x = 7', [['x = −7', '5 − 2x = −9 → −2x = −14 → x = 7.'], ['x = 2', '−2x = −14, não −4.'], ['x = 23', 'Isso é g(−9).']], ['5 − 2x = −9.', '−2x = −14.', 'x = 7.']),
    mc('MEDIUM', 'interpretation', 'imagem-quadrado', 'Se f(x) = x² − 2x, quanto vale f(−3)?', num(9 + 6), [['3', '(−3)² = 9 e −2·(−3) = +6.'], ['−15', '(−3)² é positivo.'], ['−3', 'Calcule cada parte: 9 + 6.']], ['(−3)² = 9.', '−2·(−3) = 6.', '9 + 6 = 15.']),
    mc('HARD', 'multi-step', 'composicao-valores', 'Se f(x) = 2x + 1, quanto vale f(f(2))?', num(2 * 5 + 1), [['5', '5 é f(2); aplique f de novo.'], ['9', 'f(5) = 2·5 + 1 = 11.'], ['25', 'f(f(2)) não é f(2)².']], ['f(2) = 5.', 'f(5) = 11.']),
    mc('HARD', 'context', 'funcao-contexto', 'Uma conta de água custa C(m) = 30 + 4,5m reais, com m em m³. Uma família pagou R$ 84. Quantos m³ consumiu?', '12 m³', [['18,7 m³', 'Desconte a parte fixa: 84 − 30 = 54.'], ['6,7 m³', '54 ÷ 4,5 = 12.'], ['408 m³', 'Isso seria C(84) − 30, cálculo invertido.']], ['30 + 4,5m = 84.', '4,5m = 54.', 'm = 12.']),
  ],
});

const t02 = lesson(8, 2, {
  title: 'Domínio, contradomínio e imagem',
  objective: 'Determinar o domínio de funções com frações e raízes e distinguir contradomínio e imagem.',
  diagnostic: ['Qual valor de x não pode entrar em f(x) = 1/(x − 3)?', 'x = 3', 'Com x = 3 o denominador seria zero.'],
  intro: 'Nem todo número pode entrar numa função. Não dá para dividir por zero, não existe raiz quadrada real de número negativo, e numa situação real não há −2 pessoas. O domínio diz quais entradas valem.',
  concepts: [['Domínio', 'São as entradas permitidas. Se ninguém disser nada, são todos os números para os quais a conta faz sentido.'], ['Contradomínio', 'É o conjunto onde as saídas podem cair, escolhido junto com a função. Em f: A → B, o B é o contradomínio.'], ['Imagem', 'São as saídas que realmente aparecem. A imagem fica dentro do contradomínio, mas pode ser menor. Ex.: f(x) = x² nunca dá negativo, então sua imagem são os números maiores ou iguais a zero.'], ['Entradas proibidas', 'Não pode dividir por zero; não pode tirar raiz quadrada de negativo; e, num problema real, não vale, por exemplo, número negativo de pessoas.']],
  steps: [
    ['Procure denominadores e raízes de índice par.', 'São as fontes de restrição.'],
    ['Escreva as condições (≠ 0 ou ≥ 0) e resolva.', 'Cada condição é uma equação ou inequação.'],
    ['Junte as condições e, se houver contexto, aplique-o.', 'O domínio final respeita todas.'],
  ],
  examples: [
    ['Raiz e fração', 'direct', 'Determine o domínio de f(x) = √(x − 2)/(x − 5).', ['Raiz: x − 2 ≥ 0 → x ≥ 2.', 'Denominador: x ≠ 5.', 'D = {x ∈ ℝ | x ≥ 2 e x ≠ 5}.'], 'x ≥ 2 e x ≠ 5'],
    ['Imagem', 'interpretation', 'f: {0, 1, 2, 3} → ℕ, f(x) = x². Qual a imagem?', ['f(0) = 0, f(1) = 1, f(2) = 4, f(3) = 9.', 'Imagem: {0, 1, 4, 9}. O contradomínio é ℕ.'], '{0, 1, 4, 9}'],
  ],
  mistakes: [
    ['Confundir imagem com contradomínio.', 'Contradomínio é onde as saídas podem estar; imagem são as saídas que ocorrem.'],
    ['Exigir x − 2 > 0 em √(x − 2).', 'Raiz de zero existe: x − 2 ≥ 0.'],
    ['Esquecer o contexto: número de pessoas fracionário.', 'Em problemas reais, o domínio pode ser só de inteiros não negativos.'],
  ],
  summary: ['Domínio = entradas permitidas.', 'Denominador ≠ 0; raiz par ≥ 0.', 'Imagem ⊂ contradomínio.', 'O contexto também restringe.'],
  checks: [['Domínio de f(x) = √x?', 'x ≥ 0'], ['Domínio de f(x) = 3/(2x)?', 'x ≠ 0']],
  links: [[1, 'Toda função tem domínio e imagem.'], ['m06.t05', 'Condições de existência de frações algébricas.'], ['m11.t06', 'A função logarítmica só aceita entradas positivas.']],
  exercises: [
    mc('EASY', 'direct', 'dominio-fracao', 'Qual o domínio de f(x) = 7/(x + 2)?', 'x ≠ −2', [['x ≠ 2', 'x + 2 = 0 quando x = −2.'], ['x ≠ 7', 'O numerador pode ser qualquer número.'], ['x > −2', 'Valores menores que −2 também servem; só −2 é proibido.']], ['x + 2 ≠ 0.', 'x ≠ −2.']),
    mc('EASY', 'concept', 'imagem-contradominio', 'Em f: A → B, a imagem é:', 'o conjunto das saídas que realmente são obtidas', [['sempre igual a B', 'A imagem pode ser só parte de B.'], ['o conjunto das entradas', 'As entradas formam o domínio.'], ['o maior número de B', 'Imagem é um conjunto, não um número.']], ['Imagem ⊂ contradomínio.']),
    mc('MEDIUM', 'direct', 'dominio-raiz', 'Qual o domínio de f(x) = √(6 − 2x)?', 'x ≤ 3', [['x ≥ 3', 'Ao dividir por −2, inverta: −2x ≥ −6 → x ≤ 3.'], ['x < 3', 'x = 3 dá √0 = 0, que existe.'], ['x ≠ 3', 'A raiz não aceita radicando negativo, não só zero.']], ['6 − 2x ≥ 0.', '−2x ≥ −6.', 'x ≤ 3.']),
    mc('MEDIUM', 'interpretation', 'imagem-finita', 'f: {−2, −1, 0, 1, 2} → ℤ, f(x) = x² − 1. Quantos elementos tem a imagem?', '3', [['5', 'Valores repetidos contam uma vez: {3, 0, −1}.'], ['4', 'f(−2) = f(2) = 3 e f(−1) = f(1) = 0.'], ['2', 'Também há f(0) = −1.']], ['f(±2) = 3; f(±1) = 0; f(0) = −1.', 'Imagem: {−1, 0, 3}.']),
    mc('HARD', 'multi-step', 'dominio-composto', 'Qual o domínio de f(x) = √(x + 4)/(x² − 9)?', 'x ≥ −4, com x ≠ −3 e x ≠ 3', [['x ≥ −4, com x ≠ 3', 'x² − 9 = 0 também quando x = −3.'], ['x > −4', 'Faltam as exclusões ±3, e −4 é permitido.'], ['x ≠ ±3', 'A raiz exige x ≥ −4.']], ['x + 4 ≥ 0 → x ≥ −4.', 'x² ≠ 9 → x ≠ ±3.', 'Ambos ±3 estão em x ≥ −4.']),
    mc('HARD', 'context', 'dominio-contexto', 'Uma caixa sem tampa é feita cortando quadrados de lado x cm nos cantos de uma folha de 20 cm × 30 cm. Qual o domínio que faz sentido para x?', '0 < x < 10', [['0 < x < 15', 'Na largura de 20 cm cabem dois cortes: 2x < 20.'], ['x > 0', 'Cortes grandes demais consomem a folha.'], ['0 ≤ x ≤ 10', 'x = 0 não forma caixa e x = 10 deixa largura zero.']], ['Lados da base: 20 − 2x e 30 − 2x, positivos.', '20 − 2x > 0 → x < 10.', 'E x > 0.']),
  ],
});

const t05 = lesson(8, 5, {
  title: 'Gráfico e tabela',
  objective: 'Construir tabelas e gráficos de funções e ler informações (valores, pontos, comportamento) a partir deles.',
  diagnostic: ['O ponto (2, 7) está no gráfico de f(x) = 3x + 1?', 'Sim', 'f(2) = 7.'],
  intro: 'Fórmula, tabela e gráfico são três jeitos de mostrar a mesma função. A tabela dá valores exatos; o gráfico mostra de relance onde ela sobe, desce e cruza os eixos.',
  concepts: [['Tabela', 'Uma lista com valores de x e as saídas f(x) correspondentes, lado a lado.'], ['Gráfico', 'É o desenho de todos os pontos (x, f(x)) no plano cartesiano.'], ['Ponto do gráfico', 'O ponto (a, b) está no gráfico quando f(a) = b. Ex.: se f(2) = 5, o ponto (2, 5) está no gráfico.'], ['Ler o gráfico', 'Para achar f(a), parta de x = a no eixo deitado, suba (ou desça) até a curva e leia a altura no eixo y.']],
  steps: [
    ['Escolha valores de x espalhados (negativos, zero, positivos) e calcule f(x).', 'Mostra o comportamento todo.'],
    ['Marque os pontos e ligue conforme o tipo da função.', 'Reta para afim, curva para as outras.'],
    ['Para ler, vá do eixo x até a curva e depois até o eixo y.', 'Esse caminho dá o valor da função.'],
  ],
  examples: [
    ['Montando a tabela', 'direct', 'Faça a tabela de f(x) = x² − 1 para x = −2, −1, 0, 1, 2.', ['f(−2) = 3; f(−1) = 0; f(0) = −1; f(1) = 0; f(2) = 3.', 'Pontos: (−2, 3), (−1, 0), (0, −1), (1, 0), (2, 3).'], '3, 0, −1, 0, 3'],
    ['Lendo um gráfico', 'context', 'O gráfico da temperatura num dia passa por (6, 14), (12, 26) e (18, 20) (hora, °C). Quanto a temperatura subiu das 6 h ao meio-dia?', ['Às 6 h: 14 °C; às 12 h: 26 °C.', '26 − 14 = 12.'], '12 °C'],
  ],
  mistakes: [
    ['Inverter as coordenadas ao ler o gráfico.', 'O valor de entrada está no eixo horizontal.'],
    ['Ligar os pontos de qualquer jeito.', 'O formato depende da regra; calcule pontos suficientes.'],
    ['Achar que a escala dos eixos é sempre 1.', 'Leia a escala marcada em cada eixo.'],
  ],
  summary: ['Fórmula, tabela e gráfico mostram a mesma função.', '(a, b) no gráfico ⇔ f(a) = b.', 'Leia do eixo x até a curva e depois ao eixo y.', 'Confira a escala.'],
  checks: [['(3, 5) está no gráfico de f(x) = 2x − 1?', 'Sim']],
  links: [[4, 'O gráfico é desenhado no plano cartesiano.'], [8, 'Os zeros são onde o gráfico cruza o eixo x.'], ['m18.t02', 'Gráficos estatísticos usam as mesmas leituras.']],
  exercises: [
    mc('EASY', 'direct', 'ponto-grafico', 'Qual ponto pertence ao gráfico de f(x) = 2x + 3?', '(4, 11)', [['(4, 9)', 'f(4) = 8 + 3 = 11.'], ['(11, 4)', 'A ordem é (x, f(x)).'], ['(0, 2)', 'f(0) = 3.']], ['f(4) = 11.', 'Ponto: (4, 11).']),
    mc('EASY', 'concept', 'tabela-funcao', 'Numa tabela de f, aparece x = 5 e f(x) = 12. Isso significa que:', 'o ponto (5, 12) está no gráfico', [['o ponto (12, 5) está no gráfico', 'x vem primeiro: (5, 12).'], ['f(12) = 5', 'É f(5) = 12.'], ['f é sempre 12', 'Só em x = 5 o valor é 12.']], ['Cada linha da tabela é um ponto (x, f(x)).']),
    mc('MEDIUM', 'direct', 'tabela-funcao', 'Na tabela de f(x) = 10 − x², qual o valor que falta para x = −3?', num(10 - 9), [['19', '(−3)² = 9; 10 − 9 = 1.'], ['16', '−3·2 não é o quadrado.'], ['−1', '10 − 9 = 1, positivo.']], ['(−3)² = 9.', '10 − 9 = 1.']),
    mc('MEDIUM', 'interpretation', 'leitura-grafico', 'O gráfico de uma função passa por (−1, 4), (0, 2), (2, −2). Quanto vale f(0) + f(2)?', '0', [['2', 'f(2) = −2; 2 + (−2) = 0.'], ['4', 'Soma f(0) com f(2), não f(−1).'], ['−4', 'f(0) = 2, positivo.']], ['f(0) = 2 e f(2) = −2.', 'Soma: 0.']),
    mc('HARD', 'multi-step', 'parametro-grafico', 'O gráfico de f(x) = ax + 5 passa por (2, 13). Quanto vale a?', '4', [['9', 'Substitua: 2a + 5 = 13.'], ['6,5', '13 ÷ 2 ignora o 5.'], ['3', '2a = 8 → a = 4.']], ['f(2) = 13: 2a + 5 = 13.', '2a = 8 → a = 4.']),
    mc('HARD', 'context', 'grafico-contexto', 'Um gráfico mostra o nível de um reservatório: 80% no dia 1, 65% no dia 4 e 50% no dia 7. Mantido esse ritmo, em que dia chega a 20%?', 'Dia 13', [['Dia 10', 'Cai 15 pontos a cada 3 dias: de 50% a 20% são mais 6 dias.'], ['Dia 16', 'Do dia 7 (50%) até 20% são 30 pontos, ou seja, 6 dias.'], ['Dia 12', 'Cada dia baixa 5 pontos; 30 pontos levam 6 dias.']], ['Ritmo: −15 pontos em 3 dias = −5 por dia.', 'De 50% a 20%: 30 pontos → 6 dias.', '7 + 6 = 13.']),
  ],
});

const t08 = lesson(8, 8, {
  title: 'Zeros e interceptos',
  objective: 'Encontrar os zeros de uma função e os pontos em que o gráfico corta os eixos x e y.',
  diagnostic: ['Qual o zero de f(x) = 2x − 8?', 'x = 4', '2x − 8 = 0 → x = 4.'],
  intro: 'Os zeros de uma função são as entradas que dão saída zero: o momento em que o lucro deixa de ser prejuízo, a hora em que a bola toca o chão. No gráfico, são os pontos sobre o eixo x.',
  concepts: [['Zero (ou raiz)', 'É a entrada que faz a saída dar zero: f(x) = 0. Ex.: em f(x) = x − 3, o zero é 3.'], ['Onde corta o eixo x', 'É no ponto (zero, 0). Uma função pode cortar o eixo x nenhuma, uma ou várias vezes.'], ['Onde corta o eixo y', 'É no ponto (0, f(0)). Basta trocar x por 0. Uma função corta o eixo y no máximo uma vez.']],
  steps: [
    ['Para o corte em y, calcule f(0).', 'No eixo y, x vale zero.'],
    ['Para os zeros, resolva f(x) = 0.', 'No eixo x, y vale zero.'],
    ['Escreva os pontos como pares.', 'Interceptos são pontos, não só números.'],
  ],
  examples: [
    ['Função afim', 'direct', 'Ache os interceptos de f(x) = −3x + 6.', ['f(0) = 6 → (0, 6).', '−3x + 6 = 0 → x = 2 → (2, 0).'], '(0, 6) e (2, 0)'],
    ['Lucro', 'context', 'O lucro de uma barraca é L(q) = 5q − 120 reais para q salgados vendidos. Quantos salgados para não ter prejuízo?', ['L(q) = 0 → 5q = 120 → q = 24.', 'A partir de 24 salgados o lucro é ≥ 0.'], '24 salgados'],
  ],
  mistakes: [
    ['Confundir zero com f(0).', 'Zero é x com f(x) = 0; f(0) é o corte no eixo y.'],
    ['Escrever o intercepto em x como (0, r).', 'No eixo x o ponto é (r, 0).'],
    ['Achar que toda função tem zero.', 'f(x) = x² + 1 nunca vale zero.'],
  ],
  summary: ['Zero: resolva f(x) = 0.', 'Corte em x: (r, 0).', 'Corte em y: (0, f(0)).', 'Pode haver vários zeros, mas um só corte em y.'],
  checks: [['Corte em y de f(x) = x² − 4x + 3?', '(0, 3)'], ['Zeros de f(x) = x² − 4x + 3?', '1 e 3']],
  links: [[5, 'Os interceptos aparecem no gráfico.'], ['m06.t06', 'Achar zeros de funções afins é resolver equações do 1º grau.'], ['m10.t02', 'Os zeros da quadrática vêm da equação do 2º grau.']],
  exercises: [
    mc('EASY', 'direct', 'zero-funcao', 'Qual o zero de f(x) = 5x − 15?', 'x = 3', [['x = −3', '5x = 15 → x = 3.'], ['x = −15', '−15 é f(0).'], ['x = 10', '15 − 5 não resolve a equação.']], ['5x − 15 = 0.', 'x = 3.']),
    mc('EASY', 'concept', 'intercepto-y', 'O gráfico de qualquer função corta o eixo y:', 'no máximo uma vez', [['sempre duas vezes', 'x = 0 tem uma só imagem.'], ['exatamente no ponto (0, 0)', 'Só se f(0) = 0.'], ['tantas vezes quantos zeros ela tiver', 'Zeros são cortes no eixo x.']], ['No eixo y, x = 0.', 'Uma função dá uma só imagem para x = 0.']),
    mc('MEDIUM', 'direct', 'zeros-produto', 'Quais os zeros de f(x) = (x − 4)(x + 1)?', '4 e −1', [['−4 e 1', 'x − 4 = 0 dá x = 4.'], ['−4', 'f(0) = −4 é o corte em y.'], ['4 e 1', 'x + 1 = 0 dá x = −1.']], ['Produto zero: um dos fatores é zero.', 'x = 4 ou x = −1.']),
    mc('MEDIUM', 'interpretation', 'interceptos', 'Quais os pontos em que o gráfico de f(x) = 12 − 4x corta os eixos?', '(0, 12) e (3, 0)', [['(12, 0) e (0, 3)', 'Ordem trocada: no eixo y, x = 0.'], ['(0, 12) e (−3, 0)', '12 − 4x = 0 → x = 3.'], ['(0, −4) e (3, 0)', 'f(0) = 12.']], ['f(0) = 12 → (0, 12).', '12 − 4x = 0 → x = 3 → (3, 0).']),
    mc('HARD', 'multi-step', 'zeros-produto', 'Quantos pontos o gráfico de f(x) = x³ − 9x tem em comum com o eixo x?', '3', [['2', 'x³ − 9x = x(x − 3)(x + 3): também x = 0.'], ['1', 'Fatore: há três valores que zeram.'], ['0', 'x = 0 já é zero.']], ['x(x² − 9) = 0.', 'x = 0, 3, −3.', 'Três pontos.']),
    mc('HARD', 'context', 'zero-contexto', 'Um celular tem 80% de bateria e gasta 6% por hora de uso. A bateria segue B(t) = 80 − 6t. Depois de quanto tempo de uso ela acaba?', '13 h 20 min', [['13 h 33 min', '80 ÷ 6 = 13,33… h = 13 h e 1/3 de hora = 20 min.'], ['8 h', '80 ÷ 6, não 80 ÷ 10.'], ['14 h', '6·14 = 84 > 80.']], ['80 − 6t = 0.', 't = 80/6 = 13⅓ h.', '⅓ h = 20 min.']),
  ],
});

const t06 = lesson(8, 6, {
  title: 'Crescimento e decrescimento',
  objective: 'Identificar intervalos em que uma função cresce, decresce ou é constante, a partir do gráfico ou de valores.',
  diagnostic: ['f(1) = 3 e f(4) = 9. Entre 1 e 4, a função parece crescer ou decrescer?', 'Crescer', 'Quando x aumenta, f(x) aumenta.'],
  intro: 'Saber onde uma grandeza aumenta ou diminui é uma das leituras mais úteis: quando o preço sobe, em que meses as vendas caem, quando a temperatura começa a baixar. Isso é o estudo de crescimento.',
  concepts: [['Crescente', 'Andando para a direita, o gráfico sobe: quanto maior o x, maior o y.'], ['Decrescente', 'Andando para a direita, o gráfico desce: quanto maior o x, menor o y.'], ['Constante', 'O y não muda: o gráfico fica reto, na horizontal.'], ['Pontos de virada', 'Onde o gráfico para de subir e começa a descer há um máximo (um “topo”). Onde para de descer e começa a subir há um mínimo (um “fundo”).']],
  steps: [
    ['Leia o gráfico sempre da esquerda para a direita.', 'O sentido de x aumentando é a referência.'],
    ['Marque os x onde o gráfico muda de subir para descer (ou o contrário).', 'Eles separam os intervalos.'],
    ['Escreva os intervalos usando os valores de x, não de y.', 'Crescimento é descrito pelo domínio.'],
  ],
  examples: [
    ['Lendo intervalos', 'direct', 'Um gráfico sobe de x = −2 até x = 1, fica horizontal até x = 3 e desce até x = 6. Descreva.', ['Crescente em [−2, 1].', 'Constante em [1, 3].', 'Decrescente em [3, 6].'], 'cresce em [−2, 1], constante em [1, 3], decresce em [3, 6]'],
    ['Venda de sorvetes', 'context', 'Vendas mensais (mil unidades): jan 9, fev 8, mar 6, abr 4, mai 3, jun 3, jul 5. Onde as vendas decresceram?', ['De jan a mai os valores caem.', 'Mai a jun: constante. Jun a jul: sobe.'], 'de janeiro a maio'],
  ],
  mistakes: [
    ['Descrever os intervalos com valores de y.', 'Os intervalos são de x (eixo horizontal).'],
    ['Achar que função negativa é decrescente.', 'Sinal e crescimento são coisas diferentes: f(x) = x − 10 é negativa para x < 10 e sempre crescente.'],
    ['Ler o gráfico da direita para a esquerda.', 'Sempre no sentido em que x aumenta.'],
  ],
  summary: ['Sobe → crescente; desce → decrescente; horizontal → constante.', 'Leia da esquerda para a direita.', 'Intervalos em x.', 'Mudança de sentido indica máximo ou mínimo.'],
  checks: [['f(x) = −2x + 1 é crescente ou decrescente?', 'Decrescente']],
  links: [[5, 'O crescimento é lido no gráfico.'], [7, 'A taxa de variação mede o quanto cresce.'], ['m10.t03', 'Máximos e mínimos da parábola ficam no vértice.']],
  exercises: [
    mc('EASY', 'concept', 'crescente-definicao', 'Uma função é crescente num intervalo quando, nesse intervalo:', 'x maior gera f(x) maior', [['f(x) é sempre positivo', 'Sinal não indica crescimento.'], ['x maior gera f(x) menor', 'Isso é decrescente.'], ['f(x) não muda', 'Isso é constante.']], ['Crescente: x₁ < x₂ ⇒ f(x₁) < f(x₂).']),
    mc('EASY', 'direct', 'crescimento-valores', 'Para f(x) = 7 − 3x, qual afirmação é verdadeira?', 'f é decrescente', [['f é crescente', 'Teste: f(0) = 7 e f(1) = 4; diminuiu.'], ['f é constante', 'f muda com x.'], ['f cresce para x > 0', 'O coeficiente −3 faz cair em todo o domínio.']], ['f(0) = 7, f(1) = 4, f(2) = 1.', 'Valores caem: decrescente.']),
    mc('MEDIUM', 'interpretation', 'intervalo-crescimento', 'f(x) = x² − 6x tem mínimo em x = 3. Em qual intervalo f é crescente?', 'x ≥ 3', [['x ≤ 3', 'À esquerda do mínimo a parábola desce.'], ['x ≥ −9', '−9 é o valor mínimo f(3), um y; o intervalo é de x.'], ['para todo x', 'A parábola desce antes de x = 3.']], ['Parábola para cima: desce até o mínimo e depois sobe.', 'Cresce para x ≥ 3.']),
    mc('MEDIUM', 'context', 'crescimento-tabela', 'Preço do dólar (R$) em 5 dias: 5,10; 5,18; 5,18; 5,05; 4,98. Em quais dias o preço foi constante?', 'Do 2º para o 3º dia', [['Do 1º para o 2º dia', 'Subiu de 5,10 para 5,18.'], ['Do 3º para o 4º dia', 'Caiu de 5,18 para 5,05.'], ['Em nenhum', '5,18 se repetiu.']], ['5,18 → 5,18: constante.']),
    mc('HARD', 'multi-step', 'maximo-local', 'Um gráfico cresce em [0, 2], decresce em [2, 5] e cresce em [5, 8]. Em que x há um mínimo local?', 'x = 5', [['x = 2', 'Em x = 2 a função para de subir: é um máximo local.'], ['x = 0', 'x = 0 é o início, e a função sobe a partir dele.'], ['x = 8', 'Em x = 8 o gráfico ainda está subindo.']], ['Mínimo local: passa de decrescer para crescer.', 'Isso ocorre em x = 5.']),
    mc('HARD', 'context', 'crescimento-contexto', 'A altura de uma bola é h(t) = 20t − 5t² metros. Sabendo que a altura máxima ocorre em t = 2 s, em que intervalo de tempo a bola está descendo, até tocar o chão?', 'de 2 s a 4 s', [['de 0 s a 2 s', 'Nesse intervalo a bola sobe.'], ['de 2 s a 20 s', 'Ela toca o chão quando h(t) = 0: t = 4.'], ['de 4 s em diante', 'Depois de 4 s a bola já está no chão.']], ['Após o máximo (t = 2), h decresce.', 'h(t) = 0: 5t(4 − t) = 0 → t = 4.', 'Desce de 2 s a 4 s.']),
  ],
});

const t07 = lesson(8, 7, {
  title: 'Taxa de variação',
  objective: 'Calcular a taxa média de variação de uma função entre dois pontos e interpretá-la como "quanto y muda por unidade de x".',
  diagnostic: ['Um carro estava no km 40 às 2 h e no km 160 às 4 h. Quantos km por hora, em média?', '60 km/h', '(160 − 40) ÷ (4 − 2) = 60.'],
  intro: 'Velocidade, aumento de preço por mês, crescimento de uma planta por semana: todas são taxas de variação. Elas dizem quanto a saída muda para cada unidade de entrada.',
  concepts: [['Taxa média de variação', 'Diz quanto a saída muda, em média, para cada 1 de mudança na entrada: (diferença dos y) ÷ (diferença dos x). Ex.: a planta cresceu 12 cm em 4 semanas → 3 cm por semana.'], ['Unidade', 'É “unidade de y por unidade de x”: km/h, reais por mês, cm por semana.'], ['Sinal', 'Positiva: a saída aumentou. Negativa: diminuiu. Zero: terminou no mesmo valor em que começou.'], ['No gráfico', 'É a inclinação da reta que liga os dois pontos: quanto mais inclinada, maior a taxa.']],
  steps: [
    ['Ache os valores f(x₁) e f(x₂).', 'São as duas alturas.'],
    ['Calcule Δy = f(x₂) − f(x₁) e Δx = x₂ − x₁, na mesma ordem.', 'A ordem igual garante o sinal certo.'],
    ['Divida Δy por Δx e coloque a unidade.', 'A unidade dá o significado.'],
  ],
  examples: [
    ['Função quadrática', 'direct', 'Calcule a taxa média de f(x) = x² entre x = 1 e x = 4.', ['f(1) = 1; f(4) = 16.', 'Δy = 15; Δx = 3.', 'Taxa = 5.'], '5'],
    ['Peso de um bebê', 'context', 'Um bebê pesava 3,2 kg ao nascer e 6,8 kg com 4 meses. Qual a taxa média de ganho?', ['Δy = 6,8 − 3,2 = 3,6 kg.', 'Δx = 4 meses.', '3,6 ÷ 4 = 0,9 kg/mês.'], '0,9 kg por mês'],
  ],
  mistakes: [
    ['Dividir Δx por Δy.', 'A taxa é Δy/Δx: saída sobre entrada.'],
    ['Subtrair em ordens diferentes em cima e embaixo.', 'Use f(x₂) − f(x₁) e x₂ − x₁.'],
    ['Esquecer a unidade.', 'Sem unidade, o número não diz nada: 60 o quê?'],
  ],
  summary: ['Taxa = Δy/Δx.', 'Mesma ordem nas duas subtrações.', 'Unidade: y por x.', 'No gráfico é a inclinação.'],
  checks: [['Taxa de f(x) = 3x + 2 entre 0 e 5?', '3']],
  links: [[6, 'A taxa positiva indica crescimento.'], ['m09.t06', 'Na função afim a taxa é constante.'], ['m02.t07', 'Velocidade média é uma taxa de variação.']],
  exercises: [
    mc('EASY', 'context', 'taxa-media', 'Uma planta tinha 12 cm e, 5 semanas depois, 32 cm. Qual a taxa média de crescimento?', '4 cm/semana', [['6,4 cm/semana', 'Use a variação, 32 − 12 = 20, não 32.'], ['20 cm/semana', '20 cm foi em 5 semanas.'], ['0,25 cm/semana', 'Divida a variação da altura pelo tempo: 20 ÷ 5.']], ['Δy = 20 cm; Δx = 5 semanas.', '20 ÷ 5 = 4.']),
    mc('EASY', 'concept', 'taxa-sinal', 'Uma taxa média de variação negativa entre x₁ e x₂ indica que:', 'f(x₂) é menor que f(x₁)', [['f é negativa', 'O sinal da taxa fala da mudança, não do valor.'], ['x₂ é menor que x₁', 'Normalmente x₂ > x₁; é f que diminuiu.'], ['f é constante', 'Constante dá taxa zero.']], ['Δy < 0 com Δx > 0.', 'Logo, f diminuiu.']),
    mc('MEDIUM', 'direct', 'taxa-media', 'Qual a taxa média de f(x) = x² − 2x entre x = 1 e x = 5?', '4', [['3,75', 'f(1) = −1, não 0: Δy = 15 − (−1) = 16.'], ['16', '16 é Δy; divida por Δx = 4.'], ['3', 'f(5) = 25 − 10 = 15.']], ['f(1) = −1; f(5) = 15.', 'Δy = 16; Δx = 4.', 'Taxa = 4.']),
    mc('MEDIUM', 'interpretation', 'taxa-unidade', 'O nível de uma represa caiu de 85% para 61% em 8 dias. Qual a taxa média?', '−3 pontos percentuais por dia', [['3 pontos percentuais por dia', 'O nível caiu: a taxa é negativa.'], ['−24 pontos percentuais por dia', '−24 é a queda total em 8 dias.'], ['−0,33 ponto percentual por dia', 'É Δy ÷ Δx = −24 ÷ 8.']], ['Δy = 61 − 85 = −24.', 'Δx = 8.', '−3 p.p. por dia.']),
    mc('HARD', 'multi-step', 'taxa-comparar', 'Para f(x) = x², a taxa média é maior entre 0 e 2 ou entre 2 e 4? Quais são os valores?', 'Entre 2 e 4: 6 contra 2', [['Iguais, 2 e 2', 'f(4) − f(2) = 16 − 4 = 12; 12 ÷ 2 = 6.'], ['Entre 0 e 2: 4 contra 6', 'f(2) − f(0) = 4; 4 ÷ 2 = 2.'], ['Entre 2 e 4: 12 contra 4', '12 e 4 são as variações Δy; divida por Δx = 2.']], ['0 a 2: (4 − 0)/2 = 2.', '2 a 4: (16 − 4)/2 = 6.']),
    mc('HARD', 'context', 'taxa-contexto', 'Uma empresa tinha 1 200 clientes em março e 1 560 em julho. Mantida a taxa média mensal, quantos terá em outubro?', '1 830', [['1 920', 'Taxa = 360 ÷ 4 = 90 por mês; de julho a outubro são 3 meses.'], ['1 650', '3 meses × 90 = 270, não 90.'], ['1 740', 'De julho a outubro são 3 meses, não 2: 3 × 90 = 270.']], ['Taxa: (1 560 − 1 200) ÷ 4 = 90 por mês.', 'Julho a outubro: 3 meses → +270.', '1 560 + 270 = 1 830.']),
  ],
});

const t09 = lesson(8, 9, {
  title: 'Composição e função inversa (quando pertinente)',
  objective: 'Calcular funções compostas e encontrar a inversa de funções simples, entendendo quando ela existe.',
  diagnostic: ['Se f(x) = x + 3 e g(x) = 2x, quanto vale g(f(1))?', '8', 'f(1) = 4; g(4) = 8.'],
  intro: 'Muitas situações encadeiam regras: o preço em dólar vira reais, e os reais recebem imposto. Isso é composição. E às vezes queremos o caminho de volta: dado o resultado, achar a entrada. Isso é a função inversa.',
  concepts: [['Composição', 'É usar uma função e depois outra, em sequência: g(f(x)) quer dizer “aplique f e, no resultado, aplique g”. A ordem importa: em geral g(f(x)) é diferente de f(g(x)).'], ['Inversa', 'É a função que desfaz a outra. Se f leva 2 em 7, a inversa leva 7 de volta em 2. Ex.: a inversa de “somar 5” é “subtrair 5”.'], ['Quando existe', 'Só existe inversa se entradas diferentes sempre derem saídas diferentes (senão, não dá para saber de onde veio). Essa propriedade, junto com “toda saída é atingida”, se chama ser bijetora.'], ['Como achar', 'Escreva y = f(x), troque x por y e y por x, e isole o y.']],
  steps: [
    ['Na composição, calcule de dentro para fora.', 'A função de dentro é aplicada primeiro.'],
    ['Para a inversa, troque x por y e isole y.', 'Trocar as letras inverte entrada e saída.'],
    ['Confira: f(f⁻¹(x)) = x.', 'Aplicar uma e depois a outra volta ao início.'],
  ],
  examples: [
    ['Compondo', 'direct', 'f(x) = x² e g(x) = x − 1. Calcule f(g(x)) e g(f(x)).', ['f(g(x)) = (x − 1)² = x² − 2x + 1.', 'g(f(x)) = x² − 1.', 'São diferentes.'], 'x² − 2x + 1 e x² − 1'],
    ['Conversão de temperatura', 'context', 'F = 1,8C + 32 converte Celsius em Fahrenheit. Qual a inversa, e quanto é 95 °F?', ['C = (F − 32)/1,8.', '(95 − 32)/1,8 = 63/1,8 = 35.'], 'C = (F − 32)/1,8; 35 °C'],
  ],
  mistakes: [
    ['Achar que f⁻¹(x) = 1/f(x).', 'f⁻¹ é a função que desfaz f, não o inverso multiplicativo.'],
    ['Calcular g(f(x)) aplicando g primeiro.', 'A de dentro (f) vem primeiro.'],
    ['Inverter f(x) = x² em todos os reais.', 'Como f(2) = f(−2), ela não é injetora; só tem inversa com domínio restrito (x ≥ 0).'],
  ],
  summary: ['g(f(x)): primeiro f, depois g.', 'Ordem importa na composição.', 'Inversa: troque x e y e isole.', 'Só bijetoras têm inversa.'],
  checks: [['Inversa de f(x) = x + 7?', 'f⁻¹(x) = x − 7'], ['f(x) = 3x, g(x) = x + 1: f(g(2))?', '9']],
  links: [[1, 'Composição e inversa são operações com funções.'], [2, 'O domínio decide se a inversa existe.'], ['m11.t04', 'O logaritmo é a inversa da exponencial.']],
  exercises: [
    mc('EASY', 'direct', 'composicao', 'f(x) = 2x + 1 e g(x) = x². Quanto vale g(f(3))?', num(49), [['19', 'Isso é f(g(3)) = 2·9 + 1.'], ['7', '7 é f(3); falta aplicar g.'], ['36', 'g(7) = 49.']], ['f(3) = 7.', 'g(7) = 49.']),
    mc('EASY', 'concept', 'inversa-definicao', 'Se f(4) = 10 e f tem inversa, então:', 'f⁻¹(10) = 4', [['f⁻¹(4) = 10', 'A inversa leva a saída de volta à entrada.'], ['f⁻¹(10) = 1/10', 'f⁻¹ não é o inverso multiplicativo.'], ['f(10) = 4', 'Isso fala de f, não de f⁻¹.']], ['f: 4 → 10.', 'f⁻¹: 10 → 4.']),
    mc('MEDIUM', 'direct', 'inversa', 'Qual a inversa de f(x) = 3x − 6?', 'f⁻¹(x) = (x + 6)/3', [['f⁻¹(x) = (x − 6)/3', 'Para desfazer −6, some 6.'], ['f⁻¹(x) = 3x + 6', 'Para desfazer ×3, divida por 3.'], ['f⁻¹(x) = 1/(3x − 6)', 'A inversa não é 1/f.']], ['y = 3x − 6; troque: x = 3y − 6.', '3y = x + 6.', 'y = (x + 6)/3.']),
    mc('MEDIUM', 'interpretation', 'composicao-ordem', 'f(x) = x + 4 e g(x) = 5x. Qual a expressão de f(g(x))?', '5x + 4', [['5x + 20', 'Isso é g(f(x)) = 5(x + 4).'], ['6x + 4', 'g(x) = 5x entra no lugar do x de f.'], ['5x² + 4', 'Não há multiplicação de x por x.']], ['f(g(x)) = f(5x).', '= 5x + 4.']),
    mc('HARD', 'multi-step', 'composicao-equacao', 'f(x) = 2x − 3 e g(x) = x + 5. Para que x temos f(g(x)) = 15?', 'x = 4', [['x = 9', 'f(g(x)) = 2(x + 5) − 3 = 2x + 7.'], ['x = 13', '2x + 7 = 15 → x = 4.'], ['x = 6,5', 'Monte f(g(x)) antes de resolver.']], ['f(g(x)) = 2x + 7.', '2x + 7 = 15.', 'x = 4.']),
    mc('HARD', 'context', 'inversa-contexto', 'Um aplicativo cobra P(k) = 6 + 2,4k reais por uma corrida de k km. Uma corrida custou R$ 42. Usando a inversa, quantos km tinha?', '15 km', [['17,5 km', 'Desconte os R$ 6 fixos: 36 ÷ 2,4.'], ['106,8 km', 'Isso é P(42), a função direta.'], ['12 km', '36 ÷ 2,4 = 15.']], ['k = (P − 6)/2,4.', '(42 − 6)/2,4 = 15.']),
  ],
});

export const M08_LESSONS = byId([t03, t04, t01, t02, t05, t08, t06, t07, t09]);
