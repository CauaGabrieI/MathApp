// Módulo 10 · Função quadrática
import {lesson, mc, num, money, byId} from './authoring.mjs';

const t01 = lesson(10, 1, {
  title: 'Parábola e concavidade',
  objective: 'Reconhecer a função quadrática f(x) = ax² + bx + c, seu gráfico (parábola) e a concavidade dada pelo sinal de a.',
  diagnostic: ['Para f(x) = x², quanto valem f(−2) e f(2)?', '4 e 4', 'Números opostos têm o mesmo quadrado.'],
  intro: 'A trajetória de uma bola, o formato de uma antena e a curva do lucro de uma empresa têm algo em comum: são parábolas. Elas são o gráfico da função quadrática, a próxima depois da afim.',
  concepts: [['Função quadrática', 'f(x) = ax² + bx + c, com a diferente de zero. O gráfico é uma curva chamada parábola.'], ['Para onde abre (concavidade)', 'a positivo: a parábola abre para cima, como um sorriso, e tem um ponto mais baixo. a negativo: abre para baixo e tem um ponto mais alto.'], ['Onde corta o eixo y', 'Trocando x por 0, sobra c. Então a parábola corta o eixo y no ponto (0, c).'], ['Simetria', 'A parábola é espelhada: uma linha em pé passando pelo vértice (o bico) divide a curva em duas metades iguais.']],
  steps: [
    ['Identifique a, b e c.', 'Cada um dá uma informação.'],
    ['Use o sinal de a para a concavidade.', 'É a leitura mais rápida.'],
    ['Marque (0, c) e alguns pontos simétricos para esboçar.', 'A simetria economiza contas.'],
  ],
  examples: [
    ['Lendo a função', 'direct', 'Em f(x) = −2x² + 4x + 6, qual a concavidade e onde corta o eixo y?', ['a = −2 < 0: para baixo.', 'c = 6: corta em (0, 6).'], 'para baixo; (0, 6)'],
    ['Tabela simétrica', 'interpretation', 'Calcule f(x) = x² − 4x + 3 para x = 0, 1, 2, 3, 4.', ['3, 0, −1, 0, 3.', 'Valores simétricos em torno de x = 2.'], '3, 0, −1, 0, 3'],
  ],
  mistakes: [
    ['Achar que a parábola de a > 0 "sobe sempre".', 'Ela desce até o vértice e depois sobe.'],
    ['Confundir c com o vértice.', 'c é o corte no eixo y; o vértice é outro ponto (salvo quando b = 0).'],
    ['Considerar f(x) = 3x + 1 quadrática.', 'Sem x², não é quadrática (a seria 0).'],
  ],
  summary: ['f(x) = ax² + bx + c, a ≠ 0.', 'a > 0: boca para cima; a < 0: para baixo.', 'Corte no eixo y: (0, c).', 'Parábola é simétrica.'],
  checks: [['f(x) = 5 − x² tem concavidade para cima ou para baixo?', 'Para baixo']],
  links: [['m08.t05', 'Gráficos de funções.'], ['m07.t04', 'Δ diz quantas vezes a parábola corta o eixo x.'], [2, 'Zeros e vértice completam o esboço.']],
  exercises: [
    mc('EASY', 'direct', 'concavidade', 'A parábola de f(x) = −3x² + x − 7 tem a concavidade voltada para:', 'baixo', [['cima', 'a = −3 < 0.'], ['a direita', 'A concavidade é para cima ou para baixo.'], ['nenhum lado; é uma reta', 'Há termo em x²: é parábola.']], ['a = −3 < 0 → para baixo.']),
    mc('EASY', 'concept', 'corte-y-parabola', 'Em que ponto o gráfico de f(x) = x² − 6x + 8 corta o eixo y?', '(0, 8)', [['(8, 0)', 'No eixo y, x = 0.'], ['(0, −6)', '−6 é o b.'], ['(2, 0)', 'Esse é um corte no eixo x.']], ['f(0) = 8.']),
    mc('MEDIUM', 'interpretation', 'simetria-parabola', 'Uma parábola passa por (1, 5) e (7, 5). Qual a abscissa do vértice?', '4', [['5', '5 é a ordenada dos pontos.'], ['6', 'O vértice fica no meio: (1 + 7)/2.'], ['3', '(1 + 7)/2 = 4.']], ['Pontos de mesma altura são simétricos.', 'Eixo: x = (1 + 7)/2 = 4.']),
    mc('MEDIUM', 'direct', 'valor-quadratica', 'Para f(x) = 2x² − 3x + 1, quanto vale f(−2)?', num(8 + 6 + 1), [['3', '2·(−2)² = 8 e −3·(−2) = +6.'], ['−1', '(−2)² é positivo.'], ['11', '8 + 6 + 1 = 15.']], ['2·4 = 8.', '−3·(−2) = 6.', '8 + 6 + 1 = 15.']),
    mc('HARD', 'multi-step', 'determinar-quadratica', 'Uma função quadrática tem c = 3, f(1) = 6 e f(−1) = 4. Qual é ela?', 'f(x) = 2x² + x + 3', [['f(x) = x² + 2x + 3', 'f(−1) seria 2, não 4.'], ['f(x) = 2x² − x + 3', 'f(1) seria 4, não 6.'], ['f(x) = 3x² + 3', 'f(1) seria 6, mas f(−1) também seria 6.']], ['a + b + 3 = 6 e a − b + 3 = 4.', 'a + b = 3 e a − b = 1.', 'a = 2, b = 1.']),
    mc('HARD', 'context', 'parabola-contexto', 'Uma antena parabólica tem perfil y = 0,25x² (em dm). Qual a profundidade no ponto que está 4 dm à direita do centro?', '4 dm', [['1 dm', '0,25·4² = 0,25·16 = 4.'], ['16 dm', 'Multiplique 16 por 0,25.'], ['2 dm', '4² = 16, não 8.']], ['y = 0,25·4².', '= 0,25·16 = 4.']),
  ],
});

const t02 = lesson(10, 2, {
  title: 'Zeros e vértice',
  objective: 'Calcular os zeros e o vértice V = (−b/(2a), −Δ/(4a)) de uma função quadrática e usar esses pontos para esboçar a parábola.',
  diagnostic: ['Quais os zeros de f(x) = x² − 6x + 8?', '2 e 4', 'x² − 6x + 8 = 0 → x = 2 ou 4.'],
  intro: 'Três pontos resumem uma parábola: os cortes no eixo x (zeros) e a "ponta" (vértice). Com eles você desenha o gráfico e responde quase qualquer pergunta sobre a função.',
  concepts: [['Zeros', 'São os x onde a parábola corta o eixo x: as soluções de ax² + bx + c = 0 (por Bhaskara). Pelo Δ, podem ser 2, 1 ou nenhum.'], ['x do vértice', 'O vértice é o bico da parábola. Seu x é −b/(2a), que é exatamente o meio entre os dois zeros.'], ['y do vértice', 'É só calcular f no x do vértice. (Também dá para usar −Δ/(4a).)'], ['Eixo de simetria', 'É a linha em pé x = x do vértice, que divide a parábola ao meio.']],
  steps: [
    ['Calcule Δ e os zeros (se existirem).', 'Mostram onde a parábola cruza o eixo x.'],
    ['Calcule xᵥ = −b/(2a) e depois yᵥ = f(xᵥ).', 'Substituir é muitas vezes mais fácil que −Δ/(4a).'],
    ['Marque zeros, vértice e (0, c) e trace.', 'Com a concavidade, o esboço sai.'],
  ],
  examples: [
    ['Esboço completo', 'direct', 'Ache zeros e vértice de f(x) = x² − 2x − 3.', ['Zeros: x = 3 e x = −1.', 'xᵥ = 2/2 = 1.', 'yᵥ = 1 − 2 − 3 = −4 → V(1, −4).'], 'zeros −1 e 3; V(1, −4)'],
    ['Pela média', 'interpretation', 'Uma parábola tem zeros 2 e 8 e a = −1. Qual o vértice?', ['xᵥ = (2 + 8)/2 = 5.', 'f(x) = −(x − 2)(x − 8); f(5) = −3·(−3) = 9.'], 'V(5, 9)'],
  ],
  mistakes: [
    ['Usar xᵥ = b/(2a).', 'xᵥ = −b/(2a).'],
    ['Esquecer o sinal em −Δ/(4a).', 'Mais seguro: calcule yᵥ = f(xᵥ).'],
    ['Achar que sem zeros não há vértice.', 'Toda parábola tem vértice.'],
  ],
  summary: ['Zeros: Bhaskara.', 'xᵥ = −b/(2a) = média dos zeros.', 'yᵥ = f(xᵥ).', 'Esboço: zeros, vértice e (0, c).'],
  checks: [['Vértice de f(x) = x² + 4x?', '(−2, −4)']],
  links: [['m07.t02', 'Os zeros vêm de Bhaskara.'], [3, 'O vértice dá o máximo ou o mínimo.'], [5, 'Deslocamentos movem o vértice.']],
  exercises: [
    mc('EASY', 'direct', 'xv', 'Qual o x do vértice de f(x) = x² − 10x + 7?', '5', [['−5', 'xᵥ = −b/(2a) = 10/2.'], ['10', 'Divida por 2a = 2.'], ['7', '7 é o c.']], ['xᵥ = −(−10)/2 = 5.']),
    mc('EASY', 'concept', 'vertice-media', 'Se os zeros de uma parábola são −3 e 5, o x do vértice é:', '1', [['4', '(−3 + 5)/2 = 1.'], ['2', 'Divida a soma por 2.'], ['8', '8 é a distância entre os zeros.']], ['Média dos zeros: (−3 + 5)/2 = 1.']),
    mc('MEDIUM', 'direct', 'vertice', 'Qual o vértice de f(x) = −x² + 6x − 5?', '(3, 4)', [['(−3, −32)', 'xᵥ = −6/(2·(−1)) = 3.'], ['(3, −4)', 'f(3) = −9 + 18 − 5 = 4.'], ['(6, −5)', 'xᵥ = 3, não 6.']], ['xᵥ = −6/(−2) = 3.', 'yᵥ = −9 + 18 − 5 = 4.']),
    mc('MEDIUM', 'interpretation', 'zeros-parabola', 'Quantas vezes a parábola de f(x) = 2x² − 4x + 5 corta o eixo x?', 'Nenhuma', [['Duas', 'Δ = 16 − 40 < 0.'], ['Uma', 'Δ ≠ 0.'], ['Depende do vértice', 'O vértice (1, 3) está acima do eixo e a boca é para cima: nenhum corte.']], ['Δ = 16 − 40 = −24 < 0.', 'Sem zeros reais.']),
    mc('HARD', 'multi-step', 'vertice-parametro', 'A parábola f(x) = x² + bx + 10 tem vértice em x = 3. Qual o valor mínimo de f?', '1', [['10', '10 é f(0).'], ['−6', '−6 é o b.'], ['19', 'f(3) = 9 − 18 + 10 = 1.']], ['−b/2 = 3 → b = −6.', 'f(3) = 9 − 18 + 10 = 1.']),
    mc('HARD', 'context', 'vertice-contexto', 'Um arco de ponte tem forma y = −0,05x² + 2x (metros), com y a altura. Qual a altura máxima e o vão (distância entre os pés)?', 'altura 20 m e vão de 40 m', [['altura 40 m e vão de 20 m', 'xᵥ = 20 e yᵥ = −0,05·400 + 40 = 20.'], ['altura 20 m e vão de 20 m', 'Os pés estão em x = 0 e x = 40.'], ['altura 2 m e vão de 40 m', 'f(20) = −20 + 40 = 20.']], ['Zeros: x(−0,05x + 2) = 0 → 0 e 40.', 'xᵥ = 20.', 'yᵥ = −20 + 40 = 20.']),
  ],
});

const t03 = lesson(10, 3, {
  title: 'Máximos e mínimos',
  objective: 'Usar o vértice para achar o valor máximo ou mínimo de uma função quadrática e o ponto em que ocorre.',
  diagnostic: ['f(x) = x² + 1 tem valor mínimo ou máximo? Qual?', 'Mínimo 1', 'x² ≥ 0, então f(x) ≥ 1, com igualdade em x = 0.'],
  intro: 'Maior lucro, menor custo, maior área com uma cerca fixa: todas essas perguntas pedem o vértice de uma parábola. É uma das aplicações mais cobradas da função quadrática.',
  concepts: [['Valor mínimo', 'Se a é positivo (abre para cima), o menor valor da função é o y do vértice.'], ['Valor máximo', 'Se a é negativo (abre para baixo), o maior valor da função é o y do vértice.'], ['Imagem', 'Com a positivo, a função vai do y do vértice para cima; com a negativo, do y do vértice para baixo.'], ['Leia a pergunta', '“Qual é o valor máximo?” pede o y do vértice. “Para qual x ele acontece?” pede o x do vértice.']],
  steps: [
    ['Veja o sinal de a: máximo (a < 0) ou mínimo (a > 0).', 'Define o tipo de extremo.'],
    ['Calcule xᵥ e yᵥ.', 'São o "onde" e o "quanto".'],
    ['Responda exatamente o que foi pedido.', 'Trocar xᵥ por yᵥ é o erro mais comum.'],
  ],
  examples: [
    ['Imagem', 'direct', 'Qual a imagem de f(x) = −x² + 4x + 1?', ['a < 0: máximo.', 'xᵥ = 2; yᵥ = −4 + 8 + 1 = 5.', 'Im = (−∞, 5].'], '(−∞, 5]'],
    ['Lucro máximo', 'context', 'O lucro diário de uma lanchonete é L(p) = −10p² + 200p − 600, com p o preço do lanche. Qual preço dá lucro máximo e quanto é?', ['pᵥ = −200/(−20) = 10.', 'L(10) = −1 000 + 2 000 − 600 = 400.'], 'R$ 10, com lucro de R$ 400'],
  ],
  mistakes: [
    ['Responder xᵥ quando pedem o valor máximo.', 'O valor máximo é yᵥ.'],
    ['Achar máximo em parábola com a > 0.', 'Com a > 0 só há mínimo; ela cresce sem limite.'],
    ['Ignorar o domínio do problema.', 'Se o vértice estiver fora do intervalo permitido, o extremo fica numa ponta.'],
  ],
  summary: ['a > 0: mínimo; a < 0: máximo.', 'Onde: xᵥ. Quanto: yᵥ.', 'Imagem começa ou termina em yᵥ.'],
  checks: [['Valor mínimo de f(x) = x² − 8x?', '−16']],
  links: [[2, 'O vértice já foi calculado.'], [6, 'Problemas de área usam máximos.'], ['m22.t04', 'Otimização em problemas contextualizados.']],
  exercises: [
    mc('EASY', 'direct', 'minimo-quadratica', 'Qual o valor mínimo de f(x) = x² − 6x + 11?', '2', [['3', '3 é o xᵥ; o valor mínimo é f(3).'], ['11', '11 é f(0).'], ['−2', 'f(3) = 9 − 18 + 11 = 2.']], ['xᵥ = 3.', 'f(3) = 2.']),
    mc('EASY', 'concept', 'tipo-extremo', 'A função f(x) = −4x² + x tem:', 'um valor máximo', [['um valor mínimo', 'a < 0: boca para baixo.'], ['máximo e mínimo', 'A parábola tem um só extremo.'], ['nenhum extremo', 'Toda parábola tem vértice.']], ['a = −4 < 0: máximo no vértice.']),
    mc('MEDIUM', 'direct', 'imagem-quadratica', 'Qual a imagem de f(x) = 2x² + 8x + 3?', '[−5, +∞)', [['(−∞, −5]', 'a > 0: a imagem vai do mínimo para cima.'], ['[−2, +∞)', '−2 é o xᵥ; yᵥ = 8 − 16 + 3 = −5.'], ['[3, +∞)', '3 é f(0), não o mínimo.']], ['xᵥ = −8/4 = −2.', 'yᵥ = 8 − 16 + 3 = −5.', 'a > 0: [−5, +∞).']),
    mc('MEDIUM', 'interpretation', 'onde-maximo', 'A altura de um projétil é h(t) = −5t² + 40t. Em que instante ela é máxima?', 't = 4 s', [['t = 8 s', '8 s é quando ele volta ao chão.'], ['t = 80 s', '80 é a altura máxima, em metros.'], ['t = 2 s', 'tᵥ = −40/(−10) = 4.']], ['tᵥ = −40/(2·(−5)) = 4.']),
    mc('HARD', 'context', 'receita-maxima', 'Um cinema cobra R$ 20 e vende 300 ingressos. Cada R$ 1 de aumento faz perder 10 ingressos. Qual preço dá a maior receita?', money(25), [['R$ 20,00', 'Com aumento x: R = (20 + x)(300 − 10x); xᵥ = 5.'], ['R$ 30,00', 'Com x = 10 a receita é 30·200 = 6 000, menor que 6 250.'], ['R$ 15,00', 'O máximo é com aumento, não desconto.']], ['R(x) = (20 + x)(300 − 10x) = −10x² + 100x + 6 000.', 'xᵥ = 5.', 'Preço: 25 (receita 6 250).']),
    mc('HARD', 'multi-step', 'produto-maximo', 'Dois números somam 18. Qual o maior produto possível entre eles?', '81', [['80', '9·9 = 81 é maior que 8·10.'], ['9', '9 é cada número; o produto é 81.'], ['324', 'É 18², não o produto x(18 − x).']], ['P(x) = x(18 − x) = −x² + 18x.', 'xᵥ = 9.', 'P(9) = 81.']),
  ],
});

const t04 = lesson(10, 4, {
  title: 'Intervalos de sinal',
  objective: 'Ler no gráfico da parábola onde a função quadrática é positiva, negativa ou nula.',
  diagnostic: ['Se a parábola tem boca para cima e zeros 1 e 5, ela é negativa em que intervalo?', '1 < x < 5', 'Entre os zeros ela fica abaixo do eixo.'],
  intro: 'Olhando a parábola, os trechos acima do eixo x são onde a função é positiva; abaixo, negativa. Com os zeros e a concavidade, você resolve o estudo do sinal sem tabela.',
  concepts: [['Com dois zeros (Δ > 0)', 'Fora dos zeros, a função tem o sinal de a; entre eles, o sinal contrário.'], ['Com um zero (Δ = 0)', 'A parábola só encosta no eixo x. Tem o sinal de a em todo lugar, menos no zero.'], ['Sem zeros (Δ < 0)', 'A parábola não toca o eixo x: tem sempre o sinal de a.']],
  steps: [
    ['Ache os zeros e a concavidade.', 'São o esboço.'],
    ['Desenhe a parábola sobre o eixo x.', 'A posição mostra os sinais.'],
    ['Leia os intervalos de x acima e abaixo do eixo.', 'Isso é o sinal.'],
  ],
  examples: [
    ['Boca para baixo', 'direct', 'Estude o sinal de f(x) = −x² + 2x + 8.', ['Zeros: −2 e 4; a < 0.', 'Positiva entre −2 e 4.', 'Negativa para x < −2 ou x > 4.'], 'positiva em (−2, 4)'],
    ['Sem zeros', 'interpretation', 'Qual o sinal de f(x) = x² + 2x + 5?', ['Δ = 4 − 20 < 0.', 'a > 0: sempre positiva.'], 'sempre positiva'],
  ],
  mistakes: [
    ['Usar o sinal de c como sinal da função.', 'c é só f(0).'],
    ['Esquecer que Δ = 0 tem um ponto em que f = 0.', 'Em ≥ ou ≤ esse ponto entra.'],
    ['Confundir intervalos de x com valores de y.', 'O sinal é descrito por intervalos de x.'],
  ],
  summary: ['Acima do eixo: positiva; abaixo: negativa.', 'Fora dos zeros: sinal de a.', 'Δ < 0: sempre sinal de a.'],
  checks: [['f(x) = x² − 1 é negativa onde?', '−1 < x < 1']],
  links: [['m07.t08', 'É a mesma regra das inequações do 2º grau.'], [2, 'Zeros e concavidade dão o sinal.'], ['m09.t05', 'Comparar com o sinal da afim.']],
  exercises: [
    mc('EASY', 'direct', 'sinal-quadratica', 'Para quais x a função f(x) = x² − 9 é positiva?', 'x < −3 ou x > 3', [['−3 < x < 3', 'Entre os zeros ela é negativa (a > 0).'], ['x > 9', 'Os zeros são ±3.'], ['x > 3', 'Também para x < −3.']], ['Zeros ±3; a > 0.', 'Positiva fora dos zeros.']),
    mc('EASY', 'concept', 'sinal-delta-negativo', 'Uma quadrática com a < 0 e Δ < 0 é:', 'negativa para todo x', [['positiva para todo x', 'Sem zeros, tem o sinal de a.'], ['positiva entre os zeros', 'Não há zeros reais.'], ['zero em x = 0', 'Não há zeros reais.']], ['Δ < 0: sinal de a sempre.']),
    mc('MEDIUM', 'interpretation', 'sinal-quadratica', 'Onde f(x) = −2x² + 8x é positiva?', '0 < x < 4', [['x < 0 ou x > 4', 'a < 0: positiva entre os zeros.'], ['x > 4', 'Para x = 5: −50 + 40 < 0.'], ['0 ≤ x ≤ 4', 'Nos zeros f = 0, não é positiva.']], ['Zeros: 0 e 4; a < 0.', 'Positiva entre eles.']),
    mc('MEDIUM', 'direct', 'sinal-delta-zero', 'Para quais x temos x² − 6x + 9 > 0?', 'x ≠ 3', [['x > 3', 'Para x = 0: 9 > 0 também.'], ['Nenhum x', '(x − 3)² > 0 exceto em x = 3.'], ['x = 3', 'Em x = 3 vale zero.']], ['x² − 6x + 9 = (x − 3)².', 'Positivo para todo x ≠ 3.']),
    mc('HARD', 'multi-step', 'sinal-produto-quadratica', 'Para quais x temos (x² − 4)(x − 5) < 0?', 'x < −2 ou 2 < x < 5', [['−2 < x < 2 ou x > 5', 'Teste x = 0: (−4)(−5) = 20 > 0.'], ['x < 5', 'Para x = 0 o produto é positivo.'], ['2 < x < 5', 'Para x = −3: (5)(−8) < 0 também.']], ['Zeros: −2, 2, 5.', 'Teste por intervalos: x < −2 → −; −2 a 2 → +; 2 a 5 → −; > 5 → +.']),
    mc('HARD', 'context', 'sinal-contexto', 'O lucro de uma fábrica é L(q) = −q² + 120q − 2 000 (mil reais, q em milhares de unidades). Para que produção há prejuízo?', 'q < 20 ou q > 100', [['20 < q < 100', 'Nesse intervalo L > 0: há lucro.'], ['q > 60', '60 é o vértice (lucro máximo).'], ['q < 20', 'Produzir demais (q > 100) também dá prejuízo.']], ['Zeros: q² − 120q + 2 000 = 0 → 20 e 100.', 'a < 0: negativo fora dos zeros.']),
  ],
});

const t05 = lesson(10, 5, {
  title: 'Gráfico e deslocamentos',
  objective: 'Usar a forma canônica f(x) = a(x − h)² + k para ler o vértice e entender translações e aberturas da parábola.',
  diagnostic: ['Onde está o vértice de f(x) = (x − 2)² + 3?', '(2, 3)', 'O menor valor de (x − 2)² é 0, em x = 2.'],
  intro: 'Toda parábola é a parábola y = x² "movida" e "esticada". Escrevendo a função na forma a(x − h)² + k, você enxerga o vértice e o tipo de deslocamento sem contas.',
  concepts: [['Forma com o vértice à vista', 'f(x) = a(x − h)² + k. Escrita assim, o vértice é o ponto (h, k).'], ['Mover para os lados', 'Trocar x por (x − h) empurra a parábola h casas para a direita (para a esquerda se h for negativo).'], ['Mover para cima e para baixo', 'Somar k no final sobe a parábola k casas (desce, se k for negativo).'], ['Mais aberta ou mais fechada', 'Com a grande (sem contar o sinal), a parábola fica mais fechada; com a entre 0 e 1, mais aberta. a negativo vira de cabeça para baixo.']],
  steps: [
    ['Compare com a(x − h)² + k e leia h e k (atenção ao sinal de h).', '(x + 3)² = (x − (−3))², então h = −3.'],
    ['Para passar da forma geral à canônica, complete o quadrado.', 'h = −b/(2a) e k = f(h).'],
    ['Descreva o movimento a partir de y = x².', 'Facilita o esboço.'],
  ],
  examples: [
    ['Lendo deslocamentos', 'direct', 'Descreva f(x) = −2(x + 1)² + 5 a partir de y = x².', ['h = −1: 1 para a esquerda.', 'k = 5: 5 para cima.', 'a = −2: invertida e mais fechada. V(−1, 5).'], 'V(−1, 5), boca para baixo'],
    ['Completando quadrado', 'interpretation', 'Escreva x² − 6x + 11 na forma canônica.', ['x² − 6x = (x − 3)² − 9.', 'x² − 6x + 11 = (x − 3)² + 2.'], '(x − 3)² + 2'],
  ],
  mistakes: [
    ['Ler (x + 4)² como deslocamento para a direita.', '(x + 4)² = (x − (−4))²: vai 4 para a esquerda.'],
    ['Achar que a muda o vértice.', 'a muda abertura e concavidade; o vértice é (h, k).'],
    ['Somar k dentro do parêntese.', 'k fica fora: desloca para cima ou para baixo.'],
  ],
  summary: ['f(x) = a(x − h)² + k → V(h, k).', 'x − h: direita; x + h: esquerda.', '+k: cima; −k: baixo.', 'a: abertura e concavidade.'],
  checks: [['Vértice de y = 3(x + 2)² − 1?', '(−2, −1)']],
  links: [[2, 'O vértice da forma canônica é o mesmo do cálculo −b/(2a).'], ['m06.t03', 'Completar quadrado usa produtos notáveis.'], ['m14.t09', 'Translações também aparecem nas transformações geométricas.']],
  exercises: [
    mc('EASY', 'direct', 'forma-canonica', 'Qual o vértice de f(x) = (x − 5)² − 2?', '(5, −2)', [['(−5, −2)', '(x − 5): h = +5.'], ['(5, 2)', 'k = −2.'], ['(−2, 5)', 'O vértice é (h, k) = (5, −2).']], ['h = 5; k = −2.']),
    mc('EASY', 'concept', 'translacao', 'O gráfico de y = x² + 4 em relação ao de y = x² está:', '4 unidades acima', [['4 unidades à direita', 'Somar fora do quadrado desloca na vertical.'], ['4 unidades à esquerda', 'Seria (x + 4)².'], ['4 vezes mais fechado', 'Isso seria y = 4x².']], ['+4 fora do quadrado: sobe 4.']),
    mc('MEDIUM', 'direct', 'completar-quadrado', 'Qual a forma canônica de f(x) = x² + 8x + 10?', '(x + 4)² − 6', [['(x − 4)² − 6', 'h = −b/(2a) = −4: (x + 4)².'], ['(x + 4)² + 10', '(x + 4)² = x² + 8x + 16; falta subtrair 6.'], ['(x + 8)² + 10', 'Metade de 8 é 4.']], ['x² + 8x = (x + 4)² − 16.', '−16 + 10 = −6.']),
    mc('MEDIUM', 'interpretation', 'abertura', 'Qual parábola é a mais "fechada" (estreita)?', 'y = −5x²', [['y = 2x²', '|2| < |−5|.'], ['y = 0,5x²', '0,5 abre a parábola.'], ['y = x² + 10', 'Deslocar não muda a abertura.']], ['A abertura depende de |a|.', '|−5| é o maior.']),
    mc('HARD', 'multi-step', 'translacao-composta', 'A parábola y = x² é deslocada 3 para a esquerda e 2 para baixo. Qual a nova função na forma geral?', 'y = x² + 6x + 7', [['y = x² − 6x + 7', '3 para a esquerda é (x + 3)².'], ['y = x² + 6x + 11', '(x + 3)² − 2 = x² + 6x + 9 − 2.'], ['y = x² + 3x − 2', '(x + 3)² tem termo 6x.']], ['y = (x + 3)² − 2.', '= x² + 6x + 9 − 2 = x² + 6x + 7.']),
    mc('HARD', 'context', 'canonica-contexto', 'Um chafariz lança água com altura h(x) = −0,5(x − 4)² + 8 (metros). Qual a altura máxima e a que distância horizontal ela ocorre?', '8 m, a 4 m do bico', [['4 m, a 8 m do bico', 'Na forma a(x − h)² + k, o máximo é k = 8 em x = h = 4.'], ['8 m, a −4 m do bico', '(x − 4): h = +4.'], ['0,5 m, a 4 m do bico', '0,5 é a abertura, não a altura.']], ['Vértice (4, 8).', 'a < 0: máximo de 8 m em x = 4.']),
  ],
});

const t06 = lesson(10, 6, {
  title: 'Problemas de área/otimização',
  objective: 'Modelar problemas de área, receita e custo com funções quadráticas e encontrar o valor ótimo pelo vértice.',
  diagnostic: ['Um retângulo tem perímetro 20. Se um lado é x, quanto mede o outro?', '10 − x', 'Dois lados somam metade do perímetro.'],
  intro: 'Qual o maior cercado possível com 100 m de tela? Qual preço maximiza a receita? Problemas assim viram uma função quadrática, e a resposta está no vértice.',
  concepts: [['Montar a função', 'Escreva o que você quer maximizar ou minimizar (área, lucro) usando uma letra só. A condição do problema (por exemplo, o tamanho da cerca) ajuda a eliminar a outra letra.'], ['O melhor está no vértice', 'Se a função ficou do 2º grau, o máximo ou o mínimo está no vértice: x = −b/(2a).'], ['Faz sentido?', 'A resposta precisa caber na realidade: medidas positivas e quantidades possíveis.']],
  steps: [
    ['Nomeie a variável e use a restrição para escrever as outras medidas.', 'Fica uma única variável.'],
    ['Monte a função a otimizar e simplifique.', 'Deve virar ax² + bx + c.'],
    ['Calcule o vértice e responda com as medidas pedidas.', 'O vértice é o ótimo.'],
  ],
  examples: [
    ['Cercado junto ao muro', 'context', 'Com 60 m de tela, cerca-se um retângulo encostado num muro (o muro dispensa um lado). Qual a maior área?', ['Lados perpendiculares ao muro: x; lado paralelo: 60 − 2x.', 'A(x) = x(60 − 2x) = −2x² + 60x.', 'xᵥ = 15 → A = 15·30 = 450.'], '450 m² (15 m × 30 m)'],
    ['Retângulo de perímetro fixo', 'interpretation', 'Entre os retângulos de perímetro 40 cm, qual tem maior área?', ['A(x) = x(20 − x).', 'xᵥ = 10: quadrado 10 × 10.', 'Área 100 cm².'], 'o quadrado de lado 10 cm'],
  ],
  mistakes: [
    ['Esquecer de usar a restrição e ficar com duas variáveis.', 'Escreva tudo em função de uma.'],
    ['Responder só xᵥ quando pedem a área.', 'A área máxima é A(xᵥ).'],
    ['Esquecer que o muro dispensa um lado.', 'A tela cobre só três lados.'],
  ],
  summary: ['Restrição → uma variável.', 'Função quadrática a otimizar.', 'Ótimo no vértice.', 'Responda o que foi pedido.'],
  checks: [['Maior área de um retângulo com perímetro 24?', '36']],
  links: [[3, 'Máximos e mínimos estão no vértice.'], ['m14.t03', 'Fórmulas de perímetro e área.'], ['m22.t04', 'Otimização em outros contextos.']],
  exercises: [
    mc('EASY', 'direct', 'area-maxima', 'Qual a maior área de um retângulo de perímetro 32 cm?', '64 cm²', [['256 cm²', 'Os lados somam 16; o quadrado tem lado 8.'], ['60 cm²', '6 × 10 = 60 é menor que 8 × 8.'], ['16 cm²', '16 é a soma de dois lados.']], ['A(x) = x(16 − x).', 'xᵥ = 8.', 'A = 64.']),
    mc('EASY', 'concept', 'otimizacao-quadrado', 'Entre os retângulos de mesmo perímetro, o de maior área é:', 'o quadrado', [['o mais comprido', 'Alongar diminui a área.'], ['qualquer um; todos têm a mesma área', 'Perímetro igual não garante área igual.'], ['o que tem um lado igual ao dobro do outro', 'O máximo ocorre com lados iguais.']], ['A(x) = x(p/2 − x) tem máximo em x = p/4.']),
    mc('MEDIUM', 'context', 'area-muro', 'Com 80 m de cerca e um rio servindo de um dos lados, qual a maior área retangular possível?', '800 m²', [['400 m²', 'Com o rio, A(x) = x(80 − 2x); xᵥ = 20.'], ['1 600 m²', '40 × 40 usaria 120 m de cerca.'], ['20 m²', '20 é o lado perpendicular, não a área.']], ['A(x) = x(80 − 2x).', 'xᵥ = 20; outro lado 40.', 'A = 800.']),
    mc('MEDIUM', 'interpretation', 'produto-minimo', 'Dois números diferem de 10. Qual o menor produto possível?', '−25', [['0', '5·(−5) = −25 < 0.'], ['25', 'Pode ser negativo: x e x − 10.'], ['−5', '−5 é um dos números.']], ['P(x) = x(x − 10) = x² − 10x.', 'xᵥ = 5.', 'P(5) = −25.']),
    mc('HARD', 'context', 'receita-otimizacao', 'Uma pousada aluga 40 quartos a R$ 200. A cada R$ 10 de aumento, 1 quarto fica vazio. Qual diária dá a maior receita?', money(300), [['R$ 200,00', 'R(n) = (200 + 10n)(40 − n), com n aumentos; nᵥ = 10.'], ['R$ 400,00', 'Com R$ 400 sobrariam 20 quartos: receita 8 000.'], ['R$ 250,00', 'R(5) = 250·35 = 8 750; R(10) = 300·30 = 9 000.']], ['R(n) = −10n² + 200n + 8 000.', 'nᵥ = 10.', 'Diária: 300 (receita 9 000).']),
    mc('HARD', 'multi-step', 'area-triangulo-retangulo', 'Um retângulo tem um vértice na origem e o vértice oposto sobre a reta y = 12 − 2x (x > 0, y > 0). Qual a maior área?', '18', [['36', 'A(x) = x(12 − 2x); xᵥ = 3 → 3·6 = 18.'], ['72', 'A área é x·y, com y = 12 − 2x.'], ['24', 'A(4) = 4·4 = 16; A(3) = 18 é maior.']], ['A(x) = x(12 − 2x) = −2x² + 12x.', 'xᵥ = 3; y = 6.', 'A = 18.']),
  ],
});

const t07 = lesson(10, 7, {
  title: 'Modelagem de trajetórias',
  objective: 'Interpretar trajetórias e movimentos com funções quadráticas: altura máxima, tempo de voo e alcance.',
  diagnostic: ['Uma bola tem altura h(t) = 20t − 5t². Quando ela volta ao chão?', 't = 4 s', '5t(4 − t) = 0 → t = 0 ou 4.'],
  intro: 'Uma bola chutada, a água de um chafariz e um salto em distância descrevem parábolas. Com a função da altura, descobrimos a altura máxima, o tempo no ar e o alcance.',
  concepts: [['Altura ao longo do tempo', 'Algo lançado para cima segue h(t) = −5t² + v₀t + h₀ (usando gravidade de 10 m/s²): v₀ é a velocidade inicial e h₀ a altura inicial.'], ['Altura máxima', 'É o y do vértice. Ela acontece no instante t = −b/(2a).'], ['Tempo no ar', 'É o zero positivo de h(t): o momento em que a altura volta a ser zero (bate no chão).'], ['Caminho no espaço', 'A altura em função da distância percorrida também é uma parábola. O alcance (até onde vai) é o zero positivo.']],
  steps: [
    ['Identifique a variável (tempo ou distância) e o que se pede.', 'Altura máxima, instante, alcance.'],
    ['Use o vértice para máximos e os zeros para chegadas ao chão.', 'Cada pergunta tem sua ferramenta.'],
    ['Descarte tempos negativos.', 'O movimento começa em t = 0.'],
  ],
  examples: [
    ['Lançamento vertical', 'direct', 'h(t) = −5t² + 30t + 35. Qual a altura máxima e quando toca o chão?', ['tᵥ = 3 → h(3) = −45 + 90 + 35 = 80 m.', 'Zeros: t² − 6t − 7 = 0 → t = 7 (t = −1 descartado).'], '80 m; t = 7 s'],
    ['Chute a gol', 'context', 'A bola segue y = −0,02x² + 0,8x (m). Qual o alcance e a altura máxima?', ['Zeros: x(−0,02x + 0,8) = 0 → x = 40.', 'xᵥ = 20 → y = −8 + 16 = 8.'], 'alcance 40 m; altura 8 m'],
  ],
  mistakes: [
    ['Confundir tempo da altura máxima com tempo total.', 'Sem altura inicial, o tempo total é o dobro de tᵥ; com altura inicial, não.'],
    ['Dar o tempo negativo como resposta.', 'Só t ≥ 0 tem sentido.'],
    ['Achar que a trajetória mostra a altura no tempo.', 'Verifique se a variável é t (tempo) ou x (distância).'],
  ],
  summary: ['Máximo: vértice.', 'Chão: zero positivo.', 'Atenção: t ou x?', 'Descarte valores sem sentido.'],
  checks: [['h(t) = −5t² + 10t. Altura máxima?', '5 m']],
  links: [[2, 'Zeros e vértice da parábola.'], ['m07.t02', 'O tempo de voo vem de Bhaskara.'], ['m22.t06', 'Outros modelos não lineares.']],
  exercises: [
    mc('EASY', 'direct', 'tempo-voo', 'Uma pedra lançada para cima tem h(t) = −5t² + 25t. Em quanto tempo volta ao chão?', '5 s', [['2,5 s', '2,5 s é o instante da altura máxima.'], ['25 s', '5t(5 − t) = 0 → t = 5.'], ['10 s', 'Os zeros são 0 e 5.']], ['−5t² + 25t = 0 → 5t(5 − t) = 0.', 't = 5.']),
    mc('EASY', 'concept', 'altura-maxima', 'Na função h(t) = −5t² + bt + c de um lançamento, a altura máxima é:', 'a ordenada do vértice', [['o valor de c', 'c é a altura inicial.'], ['o zero positivo', 'O zero é o instante em que chega ao chão.'], ['o coeficiente b', 'b é a velocidade inicial.']], ['Máximo de uma parábola para baixo: yᵥ.']),
    mc('MEDIUM', 'direct', 'altura-maxima', 'Uma bola segue h(t) = −5t² + 20t + 1,5 (m). Qual a altura máxima?', '21,5 m', [['20 m', 'Some a altura inicial: h(2) = −20 + 40 + 1,5.'], ['2 m', '2 s é o instante do máximo.'], ['41,5 m', '−5·2² = −20, não +20.']], ['tᵥ = 2.', 'h(2) = −20 + 40 + 1,5 = 21,5.']),
    mc('MEDIUM', 'interpretation', 'alcance', 'Um salto segue y = −0,25x² + 2x (m). Qual o alcance horizontal?', '8 m', [['4 m', '4 m é onde a altura é máxima.'], ['2 m', 'Zeros: x(−0,25x + 2) = 0 → x = 8.'], ['16 m', '2 ÷ 0,25 = 8.']], ['Zeros: x = 0 e x = 8.']),
    mc('HARD', 'multi-step', 'tempo-voo-altura', 'Do alto de um prédio de 60 m, uma bola é lançada para cima com h(t) = −5t² + 20t + 60. Em quanto tempo toca o chão?', '6 s', [['4 s', 'Com altura inicial, o voo dura mais que 2·tᵥ.'], ['2 s', '2 s é o instante da altura máxima (80 m).'], ['8 s', 't² − 4t − 12 = 0 → t = 6.']], ['−5t² + 20t + 60 = 0 → t² − 4t − 12 = 0.', 't = 6 ou t = −2.', 't = 6.']),
    mc('HARD', 'context', 'trajetoria-obstaculo', 'Uma bola segue y = −0,05x² + x (m). Uma barreira de 3 m de altura está a 6 m do ponto de chute. A bola passa por cima?', 'Sim: a 6 m ela está a 4,2 m', [['Não: a 6 m ela está a 1,8 m', '−0,05·36 = −1,8; 6 − 1,8 = 4,2.'], ['Sim: a 6 m ela está a 6 m', 'Falta descontar 0,05·36.'], ['Não: a altura máxima é 3 m', 'A altura máxima é 5 m, em x = 10.']], ['y(6) = −0,05·36 + 6 = 4,2.', '4,2 > 3: passa.']),
  ],
});

export const M10_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07]);
