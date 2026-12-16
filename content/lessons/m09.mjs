// Módulo 09 · Função afim
import {lesson, mc, num, money, byId} from './authoring.mjs';

const t01 = lesson(9, 1, {
  title: 'Coeficientes angular e linear',
  objective: 'Reconhecer a função afim f(x) = ax + b e interpretar a (taxa de variação) e b (valor inicial).',
  diagnostic: ['Em f(x) = 3x + 5, quanto vale f(0)?', '5', 'Com x = 0, sobra só o b.'],
  intro: 'Muitas situações têm uma parte fixa e uma parte que cresce sempre no mesmo ritmo: taxa de entrega mais preço por km, assinatura mais valor por minuto. Essa é a função afim, f(x) = ax + b.',
  concepts: [['A forma da função afim', 'f(x) = ax + b, onde a e b são números. Ex.: corrida de táxi = 4 + 2,5 × km. Se b = 0, chamamos de função linear (f(x) = ax).'], ['O b (coeficiente linear)', 'É o valor quando x = 0: a parte fixa, o “valor de partida”. No táxi, é a bandeirada de R$ 4. No gráfico, é onde a reta corta o eixo y.'], ['O a (coeficiente angular)', 'É quanto o resultado muda quando x aumenta 1. No táxi, cada km a mais soma R$ 2,50. Ele define a inclinação da reta.'], ['O sinal de a', 'a positivo: a reta sobe (crescente). a negativo: desce (decrescente). a = 0: fica deitada (constante).']],
  steps: [
    ['Identifique a parte fixa (b) e a parte que depende de x (a).', 'São os dois ingredientes da função.'],
    ['Interprete a como "por unidade de x".', 'Ex.: R$ 2 por km.'],
    ['Use o sinal de a para saber se cresce ou decresce.', 'É a leitura mais rápida da função.'],
  ],
  examples: [
    ['Lendo os coeficientes', 'direct', 'Em f(x) = −2x + 7, quais são a e b, e a função cresce ou decresce?', ['a = −2; b = 7.', 'a < 0: decrescente.'], 'a = −2, b = 7; decrescente'],
    ['Plano de academia', 'context', 'Uma academia cobra R$ 50 de matrícula e R$ 90 por mês. Escreva o gasto G(m) após m meses.', ['Parte fixa: 50 (b).', 'Por mês: 90 (a).', 'G(m) = 90m + 50.'], 'G(m) = 90m + 50'],
  ],
  mistakes: [
    ['Achar que a é sempre o primeiro número escrito.', 'Em f(x) = 7 − 2x, a = −2 (multiplica x) e b = 7.'],
    ['Trocar os papéis: a = parte fixa.', 'A parte fixa é b; a é o que multiplica x.'],
    ['Pensar que a = 0 ainda é crescente.', 'a = 0 dá função constante.'],
  ],
  summary: ['f(x) = ax + b.', 'b = valor inicial = corte no eixo y.', 'a = variação por unidade de x.', 'a > 0 cresce; a < 0 decresce.'],
  checks: [['Em f(x) = 4 − x, quanto vale a?', '−1'], ['f(x) = 6x é linear ou só afim?', 'Linear (b = 0)']],
  links: [['m08.t07', 'O coeficiente a é a taxa de variação.'], [2, 'Com a e b escrevemos a equação da reta.'], [8, 'Tarifas são funções afins.']],
  exercises: [
    mc('EASY', 'direct', 'coeficientes', 'Em f(x) = 5 − 3x, quais são os coeficientes angular (a) e linear (b)?', 'a = −3 e b = 5', [['a = 5 e b = −3', 'a é o número que multiplica x.'], ['a = 3 e b = 5', 'O sinal de −3x faz parte de a.'], ['a = −3 e b = −5', 'O termo independente é +5.']], ['Reescreva: f(x) = −3x + 5.', 'a = −3; b = 5.']),
    mc('EASY', 'concept', 'sinal-a', 'Qual função afim é decrescente?', 'f(x) = 10 − 0,5x', [['f(x) = 2x − 10', 'a = 2 > 0: crescente.'], ['f(x) = x', 'a = 1 > 0.'], ['f(x) = 4', 'a = 0: constante.']], ['Decrescente: a < 0.', 'Em 10 − 0,5x, a = −0,5.']),
    mc('MEDIUM', 'context', 'modelar-afim', 'Um encanador cobra R$ 80 pela visita mais R$ 45 por hora. Quanto cobra por 3,5 horas?', money(80 + 45 * 3.5), [['R$ 437,50', 'A visita é cobrada uma vez: 80 + 45·3,5.'], ['R$ 157,50', '157,50 é só a parte das horas.'], ['R$ 215,00', '45·3 = 135 ignora a meia hora.']], ['P(h) = 80 + 45h.', 'P(3,5) = 80 + 157,5 = 237,5.']),
    mc('MEDIUM', 'interpretation', 'interpretar-a', 'O valor de um carro é V(t) = 60 000 − 4 500t reais, t em anos. O que significa −4 500?', 'O carro perde R$ 4 500 de valor por ano', [['O carro custava R$ 4 500', 'O valor inicial é b = 60 000.'], ['O carro vale R$ 4 500 depois de um ano', 'V(1) = 55 500.'], ['O carro perde 4 500% ao ano', 'É uma quantia em reais, não porcentagem.']], ['a = −4 500: variação por ano.', 'Negativo: perda.']),
    mc('HARD', 'multi-step', 'coeficientes-pontos', 'Uma função afim tem f(0) = −4 e f(3) = 5. Qual é a lei de f?', 'f(x) = 3x − 4', [['f(x) = −4x + 3', 'f(0) = −4 dá b = −4, e a = (5 − (−4))/3.'], ['f(x) = 3x + 4', 'f(0) = b = −4.'], ['f(x) = (1/3)x − 4', 'a = Δy/Δx = 9/3 = 3.']], ['b = f(0) = −4.', 'a = (5 − (−4))/(3 − 0) = 3.', 'f(x) = 3x − 4.']),
    mc('HARD', 'context', 'comparar-planos', 'Plano A: R$ 40 + R$ 0,20 por minuto. Plano B: R$ 0,60 por minuto, sem fixo. A partir de quantos minutos o plano A fica mais barato?', 'Mais de 100 minutos', [['Mais de 66 minutos', '40 + 0,2m < 0,6m → 40 < 0,4m → m > 100.'], ['Mais de 200 minutos', '0,6 − 0,2 = 0,4, não 0,2.'], ['Nunca', 'A tem parte por minuto menor; acaba ficando mais barato.']], ['40 + 0,2m < 0,6m.', '40 < 0,4m.', 'm > 100.']),
  ],
});

const t02 = lesson(9, 2, {
  title: 'Equação da reta',
  objective: 'Determinar a lei de uma função afim a partir de dois pontos ou de um ponto e da inclinação.',
  diagnostic: ['Qual a inclinação da reta que passa por (1, 2) e (3, 8)?', '3', '(8 − 2)/(3 − 1) = 3.'],
  intro: 'Dois pontos bastam para traçar uma reta. Com eles calculamos a inclinação a e depois o b. Esse é o caminho para transformar dados reais (dois registros) num modelo que prevê outros valores.',
  concepts: [['Inclinação com dois pontos', 'a = (diferença dos y) ÷ (diferença dos x) = (y₂ − y₁)/(x₂ − x₁). Ex.: de (1, 3) para (3, 7): a = 4 ÷ 2 = 2.'], ['Achar o b', 'Coloque um dos pontos em y = ax + b e isole o b. Com (1, 3) e a = 2: 3 = 2 · 1 + b, então b = 1.'], ['Atalho com um ponto e a inclinação', 'y − y₁ = a(x − x₁). É útil quando você já sabe a e um ponto (x₁, y₁).']],
  steps: [
    ['Calcule a com os dois pontos.', 'A inclinação é a mesma em toda a reta.'],
    ['Substitua um dos pontos para achar b.', 'O ponto precisa satisfazer a equação.'],
    ['Confira com o outro ponto.', 'Se não bater, houve erro de conta.'],
  ],
  examples: [
    ['Por dois pontos', 'direct', 'Ache a reta que passa por (2, 1) e (5, 10).', ['a = (10 − 1)/(5 − 2) = 3.', '1 = 3·2 + b → b = −5.', 'y = 3x − 5. Conferência: 3·5 − 5 = 10 ✓.'], 'y = 3x − 5'],
    ['Corrida de táxi', 'context', 'Uma corrida de 4 km custou R$ 17 e uma de 10 km, R$ 35. Qual a lei do preço?', ['a = (35 − 17)/(10 − 4) = 3 (R$/km).', '17 = 3·4 + b → b = 5.', 'P(x) = 3x + 5.'], 'P(x) = 3x + 5'],
  ],
  mistakes: [
    ['Calcular a = Δx/Δy.', 'a = Δy/Δx.'],
    ['Subtrair os y numa ordem e os x na outra.', 'Use (y₂ − y₁)/(x₂ − x₁) com o mesmo ponto primeiro.'],
    ['Usar b = y do primeiro ponto.', 'b só é o y quando o ponto tem x = 0.'],
  ],
  summary: ['a = Δy/Δx.', 'Substitua um ponto para achar b.', 'Confira com o outro ponto.'],
  checks: [['Reta por (0, 4) com a = −2?', 'y = −2x + 4']],
  links: [[1, 'a e b têm o significado visto antes.'], [8, 'Modelos de tarifas usam dois registros reais.'], ['m17.t04', 'Na geometria analítica a equação da reta aparece em várias formas.']],
  exercises: [
    mc('EASY', 'direct', 'inclinacao', 'Qual a inclinação da reta que passa por (0, 3) e (4, 11)?', '2', [['0,5', 'a = Δy/Δx = 8/4.'], ['8', '8 é Δy; divida por Δx = 4.'], ['3', '3 é o b.']], ['Δy = 8; Δx = 4.', 'a = 2.']),
    mc('EASY', 'concept', 'coeficiente-linear-ponto', 'Uma reta passa por (0, −6). O que isso garante?', 'b = −6', [['a = −6', 'O ponto com x = 0 dá o b, não a inclinação.'], ['A reta é decrescente', 'O sinal de a não depende de b.'], ['A reta passa pela origem', 'Passaria se fosse (0, 0).']], ['f(0) = b.', 'Logo b = −6.']),
    mc('MEDIUM', 'direct', 'reta-dois-pontos', 'Qual a lei da reta que passa por (1, 7) e (4, −2)?', 'y = −3x + 10', [['y = 3x + 4', 'Δy = −2 − 7 = −9: a é negativo.'], ['y = −3x + 7', 'b não é o y de x = 1: 7 = −3 + b → b = 10.'], ['y = −x/3 + 22/3', 'a = Δy/Δx = −9/3, não Δx/Δy.']], ['a = (−2 − 7)/(4 − 1) = −3.', '7 = −3 + b → b = 10.']),
    mc('MEDIUM', 'interpretation', 'ponto-na-reta', 'A reta y = 2x − 3 passa por qual destes pontos?', '(5, 7)', [['(7, 5)', 'Para x = 7, y = 11.'], ['(0, 3)', 'f(0) = −3.'], ['(2, 4)', 'f(2) = 1.']], ['Teste (5, 7): 2·5 − 3 = 7 ✓.']),
    mc('HARD', 'multi-step', 'reta-paralela', 'Uma reta é paralela a y = 4x − 1 e passa por (2, 3). Qual é a sua lei?', 'y = 4x − 5', [['y = 4x + 3', 'b = 3 − 4·2 = −5.'], ['y = −x/4 + 3,5', 'Paralelas têm a mesma inclinação, 4.'], ['y = 4x − 1', 'Essa é a própria reta dada; ela não passa por (2, 3).']], ['Paralela: a = 4.', '3 = 4·2 + b → b = −5.']),
    mc('HARD', 'context', 'reta-contexto', 'Uma vela tinha 18 cm após 1 h acesa e 12 cm após 4 h. Ela queima em ritmo constante. Qual era a altura inicial?', '20 cm', [['18 cm', '18 cm é a altura após 1 hora.'], ['24 cm', 'Perde (18 − 12)/3 = 2 cm/h; antes de 1 h tinha 18 + 2.'], ['22 cm', 'O ritmo é 2 cm/h, não 4.']], ['a = (12 − 18)/(4 − 1) = −2.', '18 = −2·1 + b → b = 20.']),
  ],
});

const t03 = lesson(9, 3, {
  title: 'Interpretação gráfica',
  objective: 'Ler o gráfico de uma função afim: inclinação, corte no eixo y, crescimento e comparação de retas.',
  diagnostic: ['Uma reta corta o eixo y em 4 e sobe 2 unidades a cada 1 para a direita. Qual a lei?', 'y = 2x + 4', 'b = 4 e a = 2.'],
  intro: 'O gráfico de toda função afim é uma reta. Olhando para ela você descobre de uma vez o valor inicial, a velocidade de variação e quando ela cruza outras retas.',
  concepts: [['Gráfico', 'O gráfico de uma função afim é uma reta (nunca em pé). Dois pontos bastam para desenhá-la.'], ['Onde corta o eixo y', 'No ponto (0, b).'], ['Ver a inclinação', 'Ande 1 casa para a direita: a reta sobe a casas (ou desce, se a for negativo). Quanto maior o a, sem contar o sinal, mais “em pé” fica a reta.'], ['Retas paralelas', 'Têm o mesmo a e b diferentes: andam lado a lado e nunca se cruzam.']],
  steps: [
    ['Marque (0, b).', 'É o ponto mais fácil.'],
    ['A partir dele, ande 1 na horizontal e a na vertical.', 'Isso dá o segundo ponto.'],
    ['Trace a reta e leia o que precisar (zeros, comparação).', 'O desenho confirma as contas.'],
  ],
  examples: [
    ['Do gráfico à lei', 'direct', 'Uma reta passa por (0, −1) e (2, 5). Qual a lei?', ['b = −1.', 'a = 6/2 = 3.', 'y = 3x − 1.'], 'y = 3x − 1'],
    ['Duas operadoras', 'interpretation', 'Os gráficos de duas tarifas se cruzam em (50, 30) (minutos, reais). Antes dos 50 min a reta A está abaixo da B. Qual é mais barata para 30 min?', ['Abaixo significa menor custo.', 'Antes de 50 min, A está abaixo.'], 'A'],
  ],
  mistakes: [
    ['Achar que reta mais "alta" no desenho tem a maior.', 'a mede a inclinação, não a altura.'],
    ['Ler o corte no eixo x como b.', 'b é o corte no eixo y.'],
    ['Esquecer a escala dos eixos ao medir a inclinação.', 'Conte as unidades indicadas, não os quadradinhos.'],
  ],
  summary: ['Gráfico de afim = reta.', 'Corte em y: b.', 'Para cada 1 à direita, sobe a.', 'Paralelas têm o mesmo a.'],
  checks: [['A reta y = −x + 2 sobe ou desce?', 'Desce']],
  links: [[1, 'Os coeficientes aparecem no gráfico.'], [7, 'Cruzamento de retas resolve sistemas.'], ['m08.t05', 'Leitura de gráficos em geral.']],
  exercises: [
    mc('EASY', 'direct', 'corte-eixo-y', 'Em que ponto a reta y = −2x + 9 corta o eixo y?', '(0, 9)', [['(9, 0)', 'No eixo y, x = 0.'], ['(0, −2)', '−2 é a inclinação.'], ['(4,5; 0)', 'Esse é o corte no eixo x.']], ['x = 0: y = 9.']),
    mc('EASY', 'concept', 'inclinacao-grafico', 'Qual reta é mais inclinada (mais "em pé")?', 'y = −5x + 1', [['y = 3x + 10', '|3| < |−5|.'], ['y = x', '|1| é a menor inclinação aqui.'], ['y = 0,5x − 2', '|0,5| é pequena.']], ['A inclinação é medida por |a|.', '|−5| = 5 é o maior.']),
    mc('MEDIUM', 'interpretation', 'grafico-lei', 'Uma reta corta o eixo y em 6 e o eixo x em 3. Qual a lei?', 'y = −2x + 6', [['y = 2x + 6', 'De (0, 6) a (3, 0) a reta desce.'], ['y = −0,5x + 6', 'a = (0 − 6)/(3 − 0) = −2.'], ['y = −2x + 3', 'O corte em y é b = 6.']], ['Pontos (0, 6) e (3, 0).', 'a = −6/3 = −2; b = 6.']),
    mc('MEDIUM', 'direct', 'paralelas', 'Qual reta é paralela a y = 3x + 2?', 'y = 3x − 7', [['y = −3x + 2', 'Inclinação oposta: não é paralela.'], ['y = 2x + 3', 'Inclinação 2, diferente de 3.'], ['y = −x/3 + 2', 'Essa é perpendicular, não paralela.']], ['Paralelas: mesmo a.', 'a = 3 com outro b.']),
    mc('HARD', 'context', 'grafico-contexto', 'Dois carros saem juntos: o gráfico de A é d = 80t e o de B é d = 60t + 40 (km, h). Quando A alcança B?', 'Em t = 2 h, no km 160', [['Em t = 0,5 h, no km 40', '80t = 60t + 40 → 20t = 40.'], ['Em t = 2 h, no km 120', 'd = 80·2 = 160.'], ['Nunca', 'A é mais rápido; as retas se cruzam.']], ['80t = 60t + 40.', 't = 2.', 'd = 160.']),
    mc('HARD', 'multi-step', 'area-sob-reta', 'A reta y = −x + 4 e os eixos coordenados formam um triângulo. Qual sua área?', '8', [['16', 'A área de um triângulo é base·altura ÷ 2.'], ['4', 'Base 4 e altura 4: 16 ÷ 2.'], ['2', 'Os cortes estão em 4, não em 2.']], ['Cortes: (0, 4) e (4, 0).', 'Área: 4·4 ÷ 2 = 8.']),
  ],
});

const t04 = lesson(9, 4, {
  title: 'Zero da função',
  objective: 'Calcular e interpretar o zero da função afim, x = −b/a.',
  diagnostic: ['Qual o zero de f(x) = 4x − 12?', 'x = 3', '4x − 12 = 0 → x = 3.'],
  intro: 'O zero da função afim é o valor de x em que ela vale zero: o ponto de equilíbrio entre gasto e receita, o momento em que um tanque esvazia. No gráfico, é onde a reta cruza o eixo x.',
  concepts: [['O zero', 'É o x que faz ax + b dar zero. Resolvendo, x = −b/a (com a diferente de 0). Ex.: 2x − 6 = 0 → x = 3.'], ['No gráfico', 'É onde a reta corta o eixo x, no ponto (−b/a, 0).'], ['Se a = 0', 'A função é constante. Se b também for 0, todo x é zero; se b não for 0, não existe zero.']],
  steps: [
    ['Iguale f(x) a zero.', 'É a definição de zero.'],
    ['Resolva a equação do 1º grau.', 'x = −b/a.'],
    ['Interprete no contexto.', 'O zero costuma ser um ponto de virada.'],
  ],
  examples: [
    ['Calculando', 'direct', 'Ache o zero de f(x) = −5x + 2.', ['−5x + 2 = 0.', 'x = 2/5 = 0,4.'], 'x = 0,4'],
    ['Ponto de equilíbrio', 'context', 'Uma doceria tem custo fixo de R$ 600 e lucro de R$ 4 por bolo vendido. A partir de quantos bolos não tem prejuízo?', ['L(q) = 4q − 600.', 'L(q) = 0 → q = 150.'], '150 bolos'],
  ],
  mistakes: [
    ['Fazer x = b/a.', 'x = −b/a: o sinal muda ao passar b.'],
    ['Confundir zero com f(0).', 'f(0) = b é o corte no eixo y.'],
    ['Dar resposta fracionária a uma quantidade inteira sem arredondar no contexto.', 'Em quantidades inteiras, arredonde para o valor que atende a pergunta.'],
  ],
  summary: ['Zero: x = −b/a.', 'Corte no eixo x.', 'Interprete: equilíbrio, fim, virada.'],
  checks: [['Zero de f(x) = x + 9?', '−9']],
  links: [['m06.t06', 'É uma equação do 1º grau.'], [5, 'O zero separa os sinais da função.'], ['m08.t08', 'Zeros e interceptos em geral.']],
  exercises: [
    mc('EASY', 'direct', 'zero-afim', 'Qual o zero de f(x) = 3x + 15?', 'x = −5', [['x = 5', '3x = −15 → x = −5.'], ['x = 15', '15 é f(0).'], ['x = −45', 'Divida −15 por 3.']], ['3x + 15 = 0.', 'x = −5.']),
    mc('EASY', 'concept', 'zero-grafico', 'O zero de uma função afim corresponde, no gráfico, ao ponto:', 'em que a reta corta o eixo x', [['em que a reta corta o eixo y', 'Esse é (0, b).'], ['mais alto da reta', 'Uma reta não tem ponto mais alto.'], ['de inclinação zero', 'A inclinação é a mesma em toda a reta.']], ['f(x) = 0 → altura zero → eixo x.']),
    mc('MEDIUM', 'direct', 'zero-afim', 'Qual o zero de f(x) = (2/3)x − 4?', 'x = 6', [['x = 8/3', '(2/3)x = 4 → x = 4·3/2.'], ['x = −6', '(2/3)x = +4.'], ['x = 4', 'Falta dividir por 2/3.']], ['(2/3)x = 4.', 'x = 4 · 3/2 = 6.']),
    mc('MEDIUM', 'interpretation', 'zero-parametro', 'A função f(x) = ax + 8 tem zero em x = −2. Quanto vale a?', '4', [['−4', '−2a + 8 = 0 → a = 4.'], ['16', '−2a = −8 → a = 4.'], ['−2', '−2 é o zero.']], ['f(−2) = 0: −2a + 8 = 0.', 'a = 4.']),
    mc('HARD', 'context', 'zero-contexto', 'Um tanque com 1 200 L perde 15 L por minuto. Em quanto tempo esvazia?', '1 h 20 min', [['80 h', '80 é em minutos.'], ['1 h 08 min', '80 min = 1 h 20 min.'], ['18 h', '1 200 ÷ 15 = 80 min.']], ['V(t) = 1 200 − 15t.', 'V = 0 → t = 80 min.', '80 min = 1 h 20 min.']),
    mc('HARD', 'multi-step', 'zero-contexto', 'Uma empresa tem receita R(q) = 25q e custo C(q) = 15q + 4 000 (reais). Qual a quantidade mínima vendida para ter lucro positivo?', '401 unidades', [['400 unidades', 'Com 400 o lucro é zero, não positivo.'], ['160 unidades', '4 000 ÷ 25 ignora o custo variável.'], ['267 unidades', '4 000 ÷ 15 usa só o custo.']], ['L(q) = 25q − 15q − 4 000 = 10q − 4 000.', 'Zero: q = 400.', 'Lucro positivo: q ≥ 401.']),
  ],
});

const t05 = lesson(9, 5, {
  title: 'Sinal da função',
  objective: 'Determinar onde a função afim é positiva, negativa ou nula, usando o zero e o sinal de a.',
  diagnostic: ['Para f(x) = x − 3, f(5) é positivo ou negativo?', 'Positivo', 'f(5) = 2 > 0.'],
  intro: 'Saber o sinal de uma função responde perguntas como "quando há lucro?" ou "quando o tanque ainda tem água?". Na função afim, basta o zero e o sinal de a.',
  concepts: [['A regra', 'Se a é positivo, a função é negativa antes do zero e positiva depois (a reta sobe). Se a é negativo, é o contrário.'], ['Esquema de sinais', 'Desenhe uma reta, marque o zero e escreva − de um lado e + do outro, conforme o sinal de a.'], ['Para que serve', 'Resolver ax + b > 0 é descobrir para quais x a função é positiva. O esquema dá a resposta direto.']],
  steps: [
    ['Calcule o zero x₀ = −b/a.', 'É onde o sinal troca.'],
    ['Veja o sinal de a.', 'a > 0: "sobe" de − para +.'],
    ['Escreva os intervalos de cada sinal.', 'A resposta é dada em x.'],
  ],
  examples: [
    ['Estudo de sinal', 'direct', 'Estude o sinal de f(x) = −2x + 6.', ['Zero: x = 3.', 'a < 0: positiva antes do zero.', 'f > 0 para x < 3; f = 0 em x = 3; f < 0 para x > 3.'], 'positiva para x < 3, negativa para x > 3'],
    ['Lucro', 'context', 'L(q) = 8q − 240. Para quais quantidades há lucro?', ['Zero: q = 30.', 'a > 0: positivo depois do zero.', 'Lucro para q > 30.'], 'q > 30'],
  ],
  mistakes: [
    ['Usar sempre "positiva depois do zero".', 'Só quando a > 0. Com a < 0 inverte.'],
    ['Responder com valores de f em vez de x.', 'O sinal é descrito por intervalos de x.'],
    ['Incluir o zero em "f > 0".', 'No zero f vale 0, nem positivo nem negativo.'],
  ],
  summary: ['Ache o zero.', 'a > 0: − antes, + depois.', 'a < 0: + antes, − depois.', 'Responda em intervalos de x.'],
  checks: [['Onde f(x) = 2x − 8 é negativa?', 'x < 4']],
  links: [[4, 'O zero separa os sinais.'], ['m06.t07', 'Estudar o sinal é resolver inequações.'], ['m07.t08', 'A ideia se estende às inequações do 2º grau.']],
  exercises: [
    mc('EASY', 'direct', 'sinal-afim', 'Para quais x a função f(x) = 2x − 10 é positiva?', 'x > 5', [['x < 5', 'a > 0: positiva depois do zero.'], ['x > −5', 'O zero é x = 5.'], ['x > 10', '2x > 10 → x > 5.']], ['Zero: x = 5.', 'a = 2 > 0: positiva para x > 5.']),
    mc('EASY', 'concept', 'sinal-a-negativo', 'Uma função afim com a < 0 e zero em x = 4 é positiva para:', 'x < 4', [['x > 4', 'Com a < 0 a reta desce: positiva antes do zero.'], ['todo x', 'Ela troca de sinal no zero.'], ['x = 4', 'Em x = 4 ela vale zero.']], ['a < 0: + antes do zero.']),
    mc('MEDIUM', 'direct', 'sinal-afim', 'Para quais x temos −3x + 12 ≥ 0?', 'x ≤ 4', [['x ≥ 4', 'a < 0: não negativa até o zero.'], ['x < 4', 'Com ≥, o zero (x = 4) entra.'], ['x ≤ −4', 'Zero: −3x = −12 → x = 4.']], ['Zero: x = 4.', 'a < 0: f ≥ 0 para x ≤ 4.']),
    mc('MEDIUM', 'interpretation', 'sinal-produto', 'Para quais x o produto (x − 2)(x + 3) é negativo?', '−3 < x < 2', [['x < −3 ou x > 2', 'Aí os fatores têm o mesmo sinal: produto positivo.'], ['x < 2', 'Para x < −3 os dois fatores são negativos: produto positivo.'], ['x > −3', 'Para x > 2 os dois são positivos.']], ['Zeros: −3 e 2.', 'Entre eles, um fator é + e o outro −.']),
    mc('HARD', 'context', 'sinal-contexto', 'Um freezer está a 6 °C e esfria 1,5 °C por minuto: T(t) = 6 − 1,5t. Durante quanto tempo a temperatura ainda está acima de zero?', 'Durante os primeiros 4 minutos', [['Durante os primeiros 9 minutos', 'T = 0 em 6 ÷ 1,5 = 4.'], ['A partir de 4 minutos', 'Depois de 4 min fica negativa.'], ['Durante 6 minutos', '6 é a temperatura inicial.']], ['T(t) = 0 → t = 4.', 'a < 0: positiva para t < 4.']),
    mc('HARD', 'multi-step', 'sinal-quociente', 'Para quais x a fração (x − 1)/(x − 5) é positiva?', 'x < 1 ou x > 5', [['1 < x < 5', 'Entre 1 e 5 os sinais são opostos: fração negativa.'], ['x > 1', 'Para 1 < x < 5 a fração é negativa.'], ['x < 1 ou x ≥ 5', 'x = 5 zera o denominador: não pode.']], ['Zeros/restrição: 1 e 5.', 'Antes de 1: (−)/(−) = +; entre: (+)/(−) = −; depois de 5: +.']),
  ],
});

const t06 = lesson(9, 6, {
  title: 'Taxa constante',
  objective: 'Reconhecer que a função afim tem taxa de variação constante e identificar modelos afins em tabelas.',
  diagnostic: ['Na tabela x: 0, 1, 2, 3 e y: 5, 8, 11, 14, quanto y aumenta por unidade de x?', '3', 'Cada passo soma 3.'],
  intro: 'A marca registrada da função afim é que ela cresce (ou decresce) sempre no mesmo ritmo. Se numa tabela os acréscimos iguais de x geram acréscimos iguais de y, o modelo é afim.',
  concepts: [['Sempre o mesmo ritmo', 'Na função afim, a taxa de variação é sempre a mesma, entre quaisquer dois pontos: é o próprio a.'], ['Teste na tabela', 'Se os x andam de passo igual (1, 2, 3…), os y também andam de passo igual. Se as diferenças dos y mudam, não é afim.'], ['Proporcional ou não?', 'Na função linear (b = 0), y e x são diretamente proporcionais: y ÷ x é sempre igual. Com b diferente de 0, isso não vale; só as variações são proporcionais.']],
  steps: [
    ['Calcule Δy/Δx entre pontos consecutivos.', 'Precisa dar sempre o mesmo valor.'],
    ['Se der, use esse valor como a e ache b.', 'A tabela vira fórmula.'],
    ['Use a fórmula para prever valores.', 'É o objetivo do modelo.'],
  ],
  examples: [
    ['É afim?', 'interpretation', 'x: 1, 3, 5, 7 e y: 4, 10, 16, 22. Ache a lei.', ['Δy/Δx = 6/2 = 3 em todos os passos.', '4 = 3·1 + b → b = 1.', 'y = 3x + 1.'], 'y = 3x + 1'],
    ['Cisterna', 'context', 'Uma cisterna tem 500 L às 8 h, 380 L às 10 h e 260 L às 12 h. Em que hora esvazia?', ['Taxa: −120 L em 2 h = −60 L/h.', 'De 260 L a 0: 260/60 ≈ 4,33 h.', '12 h + 4 h 20 min = 16 h 20 min.'], '16 h 20 min'],
  ],
  mistakes: [
    ['Ver diferenças constantes em y sem olhar o passo de x.', 'Se x anda de forma irregular, divida por Δx.'],
    ['Achar que toda afim é proporcional.', 'Só a linear (b = 0) tem y/x constante.'],
    ['Confundir taxa constante com valor constante.', 'Valor constante é a = 0.'],
  ],
  summary: ['Afim ⇔ taxa de variação constante.', 'Em tabela: Δy/Δx igual sempre.', 'Proporcional só quando b = 0.'],
  checks: [['x: 0, 2, 4; y: 1, 2, 4. É afim?', 'Não']],
  links: [[1, 'A taxa constante é o coeficiente a.'], ['m02.t02', 'Proporcionalidade direta é o caso b = 0.'], ['m12.t02', 'Uma PA é uma função afim nos números naturais.']],
  exercises: [
    mc('EASY', 'interpretation', 'tabela-afim', 'Qual tabela representa uma função afim (x = 0, 1, 2, 3)?', 'y: 7, 4, 1, −2', [['y: 1, 2, 4, 8', 'As diferenças 1, 2, 4 não são constantes.'], ['y: 0, 1, 4, 9', 'São quadrados; as diferenças crescem.'], ['y: 5, 6, 8, 11', 'As diferenças 1, 2, 3 variam.']], ['7 → 4 → 1 → −2: sempre −3.', 'Taxa constante: afim.']),
    mc('EASY', 'concept', 'linear-proporcional', 'Qual função representa grandezas diretamente proporcionais?', 'f(x) = 2,5x', [['f(x) = 2,5x + 1', 'Com b ≠ 0, y/x não é constante.'], ['f(x) = x²', 'Não tem taxa constante.'], ['f(x) = 10 − x', 'É afim decrescente, não proporcional.']], ['Proporcional: y = kx (b = 0).']),
    mc('MEDIUM', 'direct', 'tabela-lei', 'Uma função afim tem f(2) = 9 e f(6) = 21. Quanto vale f(10)?', '33', [['45', 'A taxa é (21 − 9)/4 = 3; de 6 a 10 somam-se 12.'], ['30', '21 + 3·4 = 33.'], ['42', 'f(10) não é o dobro de f(5); b ≠ 0.']], ['a = 12/4 = 3.', 'f(10) = f(6) + 3·4 = 33.']),
    mc('MEDIUM', 'context', 'taxa-contexto', 'Uma assinatura de streaming tinha 2,4 milhões de usuários em 2020 e 3,6 milhões em 2023, crescendo em ritmo constante. Quantos em 2026?', '4,8 milhões', [['5,4 milhões', 'O ritmo é 0,4 milhão por ano: +1,2 milhão em 3 anos.'], ['7,2 milhões', 'Não dobra; soma 1,2 milhão a cada 3 anos.'], ['4,2 milhões', '3 anos × 0,4 = 1,2, não 0,6.']], ['Taxa: 1,2 milhão em 3 anos = 0,4 por ano.', '2023 a 2026: +1,2.', '3,6 + 1,2 = 4,8.']),
    mc('HARD', 'multi-step', 'tabela-irregular', 'Na tabela x: 1, 2, 4, 7 e y: 5, 8, 14, 23, o modelo é afim? Qual a lei?', 'Sim: y = 3x + 2', [['Não, pois as diferenças de y são 3, 6, 9', 'Divida pelas diferenças de x (1, 2, 3): sempre 3.'], ['Sim: y = 5x', 'Para x = 2 daria 10, não 8.'], ['Sim: y = 3x + 5', 'Para x = 1 daria 8.']], ['Δy/Δx: 3/1, 6/2, 9/3 = 3.', '5 = 3 + b → b = 2.']),
    mc('HARD', 'context', 'taxa-contexto', 'Um motorista registrou o hodômetro: 12 350 km no dia 1 e 12 890 km no dia 10, rodando o mesmo por dia. Uma revisão é feita aos 13 250 km. Em que dia ela vence?', 'Dia 16', [['Dia 17', '60 km/dia; faltam 360 km = 6 dias depois do dia 10.'], ['Dia 15', '(13 250 − 12 890)/60 = 6, e 10 + 6 = 16.'], ['Dia 25', 'O ritmo é 540 km em 9 dias, não em 10.']], ['Taxa: 540 km em 9 dias = 60 km/dia.', 'Faltam 360 km → 6 dias.', 'Dia 16.']),
  ],
});

const t07 = lesson(9, 7, {
  title: 'Sistemas representados graficamente',
  objective: 'Interpretar a solução de um sistema 2x2 como a interseção de duas retas e classificar o sistema pelo gráfico.',
  diagnostic: ['As retas y = x + 1 e y = −x + 5 se cruzam em que ponto?', '(2, 3)', 'x + 1 = −x + 5 → x = 2; y = 3.'],
  intro: 'Cada equação do 1º grau com duas incógnitas é uma reta. Resolver o sistema é achar o ponto que está nas duas retas ao mesmo tempo: o cruzamento.',
  concepts: [['Solução = encontro', 'Cada equação do sistema é uma reta. O ponto onde as duas se cruzam é a solução.'], ['Retas que se cruzam', 'Inclinações diferentes: um único ponto de encontro. O sistema tem uma solução.'], ['Retas paralelas', 'Mesma inclinação e b diferente: nunca se encontram. O sistema não tem solução (impossível).'], ['Retas iguais', 'É a mesma reta desenhada duas vezes: infinitos pontos em comum (indeterminado).']],
  steps: [
    ['Escreva cada equação na forma y = ax + b.', 'Fica fácil comparar inclinações.'],
    ['Compare os a: diferentes → um ponto; iguais → paralelas ou coincidentes.', 'Classifica sem resolver.'],
    ['Para achar o ponto, iguale as expressões de y.', 'No cruzamento os y são iguais.'],
  ],
  examples: [
    ['Classificando', 'interpretation', 'Classifique {2x − y = 3; 4x − 2y = 8}.', ['y = 2x − 3 e y = 2x − 4.', 'Mesma inclinação, b diferente: paralelas.', 'Sistema impossível.'], 'Impossível'],
    ['Encontro de preços', 'context', 'Loja A: y = 20 + 3x; loja B: y = 5x (reais, x unidades). Em que ponto os preços se igualam?', ['20 + 3x = 5x → x = 10.', 'y = 50.'], '(10, 50)'],
  ],
  mistakes: [
    ['Achar que retas que "parecem" se cruzar no desenho sempre se cruzam no ponto lido.', 'Confirme algebricamente; o desenho dá só uma estimativa.'],
    ['Classificar como impossível retas coincidentes.', 'Coincidentes têm infinitas soluções.'],
    ['Dar só o x do cruzamento.', 'A solução é o par (x, y).'],
  ],
  summary: ['Solução = ponto de cruzamento.', 'a diferentes: uma solução.', 'Paralelas: nenhuma. Coincidentes: infinitas.', 'Iguale os y para achar o ponto.'],
  checks: [['y = 3x + 1 e y = 3x − 2 se cruzam?', 'Não (paralelas)']],
  links: [['m06.t08', 'É o mesmo sistema resolvido algebricamente.'], [3, 'Interpretação gráfica das retas.'], ['m17.t06', 'Interseção de retas na geometria analítica.']],
  exercises: [
    mc('EASY', 'direct', 'intersecao-retas', 'Em que ponto se cruzam y = 2x e y = x + 4?', '(4, 8)', [['(8, 4)', 'x = 4 e y = 8; a ordem é (x, y).'], ['(2, 4)', '2x = x + 4 → x = 4.'], ['(4, 4)', 'y = 2·4 = 8.']], ['2x = x + 4 → x = 4.', 'y = 8.']),
    mc('EASY', 'concept', 'classificar-sistema', 'Duas retas paralelas e distintas representam um sistema:', 'impossível', [['com uma solução', 'Paralelas não se cruzam.'], ['com infinitas soluções', 'Isso é quando as retas coincidem.'], ['com duas soluções', 'Duas retas não podem se cruzar em exatamente dois pontos.']], ['Sem ponto comum → sem solução.']),
    mc('MEDIUM', 'interpretation', 'classificar-sistema', 'O sistema {x + 2y = 6; 3x + 6y = 18} é:', 'indeterminado (retas coincidentes)', [['impossível (retas paralelas)', 'A 2ª é a 1ª multiplicada por 3, inclusive o 18.'], ['determinado com solução (2, 2)', '(2, 2) é uma das infinitas soluções.'], ['determinado com solução (0, 3)', '(0, 3) é só uma das infinitas.']], ['3·(x + 2y = 6) dá 3x + 6y = 18.', 'Mesma reta.']),
    mc('MEDIUM', 'direct', 'intersecao-retas', 'Em que ponto se cruzam y = −x + 7 e y = 2x − 5?', '(4, 3)', [['(3, 4)', 'x = 4; y = −4 + 7 = 3.'], ['(4, −3)', 'y = 2·4 − 5 = 3, positivo.'], ['(−4, 11)', '−x + 7 = 2x − 5 → 12 = 3x.']], ['−x + 7 = 2x − 5 → x = 4.', 'y = 3.']),
    mc('HARD', 'multi-step', 'parametro-paralelas', 'Para qual valor de k o sistema {y = kx + 1; y = 4x − 3} não tem solução?', 'k = 4', [['k = −4', 'Sem solução: retas paralelas, mesma inclinação 4.'], ['k = 1/4', 'Inclinações 1/4 e 4 são diferentes: se cruzam.'], ['k = −1/4', 'Essa inclinação daria retas perpendiculares, que se cruzam.']], ['Paralelas: k = 4.', 'b diferentes (1 e −3): distintas.']),
    mc('HARD', 'context', 'intersecao-contexto', 'Uma gráfica cobra R$ 60 + R$ 0,10 por folha; outra, R$ 0,25 por folha. Quantas folhas tornam os preços iguais e qual o preço?', '400 folhas, R$ 100,00', [['240 folhas, R$ 60,00', '60 + 0,1f = 0,25f → f = 400.'], ['400 folhas, R$ 40,00', '0,25 · 400 = 100.'], ['600 folhas, R$ 120,00', '60 ÷ 0,15 = 400.']], ['60 + 0,1f = 0,25f.', '0,15f = 60 → f = 400.', 'Preço: 100.']),
  ],
});

const t08 = lesson(9, 8, {
  title: 'Modelagem de tarifas e consumos',
  objective: 'Modelar tarifas, contas e consumos com funções afins (inclusive por faixas) e usá-las para decidir.',
  diagnostic: ['Uma conta tem taxa fixa de R$ 15 e R$ 0,80 por kWh. Quanto custa 200 kWh?', 'R$ 175,00', '15 + 0,8·200 = 175.'],
  intro: 'Contas de luz, água, planos de telefone e corridas por aplicativo quase sempre seguem uma função afim. Saber modelá-las permite comparar planos e prever gastos.',
  concepts: [['Tarifa com parte fixa', 'Valor a pagar = parte fixa + preço por unidade × consumo. Ex.: plano de R$ 30 + R$ 0,50 por minuto.'], ['Tarifa por faixas', 'O preço por unidade muda depois de certo consumo (como na conta de luz). Cada faixa é um pedaço de reta diferente.'], ['Comparar planos', 'O consumo em que dois planos custam o mesmo é o ponto onde as retas se cruzam. Antes dele, um é mais barato; depois, o outro.']],
  steps: [
    ['Separe a parte fixa e o preço por unidade.', 'São b e a.'],
    ['Se houver faixas, calcule cada faixa separadamente e some.', 'Cada faixa tem seu preço.'],
    ['Para comparar, iguale as funções e veja qual fica abaixo depois do ponto de encontro.', 'Diz a partir de quando um plano compensa.'],
  ],
  examples: [
    ['Conta por faixas', 'context', 'Água: até 10 m³ paga R$ 40 fixos; o que passar de 10 m³ custa R$ 6 por m³. Quanto paga quem gasta 16 m³?', ['Excesso: 16 − 10 = 6 m³.', '6·6 = 36.', 'Total: 40 + 36 = 76.'], 'R$ 76,00'],
    ['Qual plano?', 'interpretation', 'Plano A: R$ 50 + R$ 0,05/MB. Plano B: R$ 80 + R$ 0,02/MB. A partir de quantos MB o B compensa?', ['50 + 0,05x = 80 + 0,02x → 0,03x = 30 → x = 1 000.', 'Acima de 1 000 MB, B é mais barato.'], 'acima de 1 000 MB'],
  ],
  mistakes: [
    ['Cobrar a faixa mais cara sobre todo o consumo.', 'Cada faixa paga o seu preço só na parte que lhe cabe.'],
    ['Esquecer a parte fixa.', 'Ela entra uma vez, qualquer que seja o consumo.'],
    ['Concluir que o plano com menor fixo é sempre melhor.', 'Depende do consumo: compare pelo ponto de encontro.'],
  ],
  summary: ['Valor = fixo + unitário × consumo.', 'Faixas: calcule cada uma e some.', 'Planos: iguale e compare depois do encontro.'],
  checks: [['Fixo R$ 12 e R$ 0,50 por item. Quanto por 30 itens?', 'R$ 27,00']],
  links: [[1, 'A parte fixa é b e o preço unitário é a.'], [7, 'Comparar planos é achar a interseção.'], ['m03.t02', 'Impostos e taxas percentuais entram nas contas.']],
  exercises: [
    mc('EASY', 'context', 'tarifa-afim', 'Uma corrida custa R$ 5,50 de bandeirada mais R$ 2,20 por km. Quanto custa uma corrida de 8 km?', money(5.5 + 2.2 * 8), [['R$ 17,60', 'Faltou a bandeirada.'], ['R$ 61,60', 'A bandeirada não é multiplicada pelos km.'], ['R$ 21,30', '2,20·8 = 17,60; mais 5,50 = 23,10.']], ['2,20·8 = 17,60.', '17,60 + 5,50 = 23,10.']),
    mc('EASY', 'concept', 'tarifa-componentes', 'Na tarifa C(x) = 25 + 0,9x (x em kWh), o número 25 representa:', 'a taxa fixa, paga mesmo sem consumo', [['o preço de cada kWh', 'O preço por kWh é 0,9.'], ['o consumo máximo', '25 é dinheiro, não kWh.'], ['o desconto mensal', 'É somado, não subtraído.']], ['C(0) = 25: valor sem consumo.']),
    mc('MEDIUM', 'context', 'tarifa-faixas', 'Energia: os primeiros 100 kWh custam R$ 0,60 cada e o que passar custa R$ 0,90 por kWh. Quanto custa um consumo de 180 kWh?', money(100 * 0.6 + 80 * 0.9), [['R$ 162,00', 'Só os 80 kWh excedentes custam 0,90.'], ['R$ 108,00', 'O excedente custa 0,90, não 0,60.'], ['R$ 72,00', 'Faltou a primeira faixa, R$ 60.']], ['1ª faixa: 100·0,60 = 60.', '2ª faixa: 80·0,90 = 72.', 'Total: 132.']),
    mc('MEDIUM', 'interpretation', 'tarifa-inversa', 'Com tarifa C(x) = 18 + 4,5x reais por m³ de gás, uma conta foi de R$ 76,50. Qual foi o consumo?', '13 m³', [['17 m³', 'Tire o fixo antes de dividir: 58,50 ÷ 4,5.'], ['21 m³', '76,50 + 18 não faz sentido.'], ['12 m³', '4,5·12 = 54; faltam 4,50.']], ['4,5x = 76,50 − 18 = 58,50.', 'x = 13.']),
    mc('HARD', 'multi-step', 'comparar-tarifas', 'Locadora A: R$ 120 por dia + R$ 0,50 por km. Locadora B: R$ 150 por dia, km livre. Num passeio de 1 dia, a partir de quantos km B compensa?', 'Mais de 60 km', [['Mais de 300 km', '120 + 0,5k > 150 → 0,5k > 30.'], ['Mais de 30 km', '0,5k > 30 → k > 60.'], ['B nunca compensa', 'Com muitos km, A fica mais caro.']], ['120 + 0,5k > 150.', '0,5k > 30 → k > 60.']),
    mc('HARD', 'context', 'tarifa-faixas', 'Água: R$ 35 fixos dão direito a 10 m³; de 10 a 20 m³, R$ 5 por m³; acima de 20 m³, R$ 8 por m³. Quanto paga quem consome 26 m³?', money(35 + 10 * 5 + 6 * 8), [['R$ 208,00', 'Os R$ 8 valem só para o que passar de 20 m³.'], ['R$ 165,00', 'Faltou separar as faixas: 10 m³ a R$ 5 e 6 m³ a R$ 8.'], ['R$ 98,00', 'Faltou a parte fixa de R$ 35.']], ['Fixo: 35 (até 10 m³).', '10 a 20: 10·5 = 50.', 'Acima de 20: 6·8 = 48.', 'Total: 133.']),
  ],
});

export const M09_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
