// Módulo 17 · Geometria analítica
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(17, 1, {
  title: 'Distância entre pontos',
  objective: 'Calcular a distância entre dois pontos do plano cartesiano usando Pitágoras.',
  diagnostic: ['Qual a distância entre (0, 0) e (3, 4)?', '5', 'Catetos 3 e 4, hipotenusa 5.'],
  intro: 'No plano cartesiano, dois pontos formam com as diferenças de x e de y um triângulo retângulo. A distância é a hipotenusa: é Pitágoras escrito com coordenadas.',
  concepts: [['A ideia', 'Ligue os dois pontos e desenhe um triângulo retângulo embaixo: os catetos são a diferença dos x (Δx = x₂ − x₁) e a diferença dos y (Δy = y₂ − y₁).'], ['Fórmula', 'Pelo Teorema de Pitágoras: d = √(Δx² + Δy²). Ex.: de (1, 1) até (4, 5): √(3² + 4²) = √25 = 5.'], ['A ordem não importa', 'Como as diferenças são elevadas ao quadrado, o sinal some. Tanto faz qual ponto é o primeiro.'], ['Pontos na mesma linha', 'Se os dois têm o mesmo y, a distância é só a diferença dos x (sem sinal). Se têm o mesmo x, é a diferença dos y.']],
  steps: [
    ['Calcule Δx e Δy.', 'São os catetos.'],
    ['Eleve ao quadrado e some.', 'Pitágoras.'],
    ['Tire a raiz e simplifique.', 'A distância é sempre positiva.'],
  ],
  examples: [
    ['Direto', 'direct', 'Distância entre A(1, 2) e B(7, 10).', ['Δx = 6; Δy = 8.', '36 + 64 = 100.', 'd = 10.'], '10'],
    ['Mapa', 'context', 'Num mapa em quadras de 100 m, a escola está em (2, 1) e a casa em (5, 5). Qual a distância em linha reta?', ['Δx = 3; Δy = 4.', 'd = 5 quadras.', '5·100 = 500 m.'], '500 m'],
  ],
  mistakes: [
    ['Somar Δx e Δy sem Pitágoras.', 'Isso é o caminho pelas ruas, não a linha reta.'],
    ['Errar o sinal ao subtrair coordenadas negativas.', '3 − (−2) = 5.'],
    ['Esquecer a raiz no final.', 'Δx² + Δy² é d².'],
  ],
  summary: ['d = √(Δx² + Δy²).', 'É Pitágoras no plano.', 'A ordem dos pontos não altera d.'],
  checks: [['Distância entre (−1, 2) e (2, 6)?', '5']],
  links: [['m13.t07', 'Teorema de Pitágoras.'], ['m08.t04', 'Plano cartesiano.'], [2, 'Ponto médio.']],
  exercises: [
    mc('EASY', 'direct', 'distancia', 'Qual a distância entre (2, 3) e (5, 7)?', '5', [['7', '3 + 4 é o caminho em "L", não a reta.'], ['25', '25 é d²; tire a raiz.'], ['√7', 'Use 3² + 4² = 25.']], ['Δx = 3; Δy = 4.', 'd = √25 = 5.']),
    mc('EASY', 'concept', 'distancia-horizontal', 'Qual a distância entre (−3, 4) e (5, 4)?', '8', [['2', '5 − (−3) = 8.'], ['0', 'Os pontos são diferentes.'], ['√8', 'Mesma altura: d = |Δx| = 8.']], ['y igual: d = |5 − (−3)| = 8.']),
    mc('MEDIUM', 'direct', 'distancia-negativos', 'Qual a distância entre (−2, −1) e (4, 7)?', '10', [['√52', 'Δx = 6 e Δy = 8.'], ['14', '6 + 8 não é a distância em linha reta.'], ['100', '100 é d².']], ['Δx = 6; Δy = 8.', 'd = √100 = 10.']),
    mc('MEDIUM', 'interpretation', 'distancia-raiz', 'Qual a distância entre (1, 1) e (4, 4)?', '3√2', [['6', '3 + 3 é o caminho em "L".'], ['3', 'Δx e Δy valem 3: d = √18.'], ['18', '18 é d².']], ['d = √(9 + 9) = √18 = 3√2.']),
    mc('HARD', 'multi-step', 'distancia-incognita', 'O ponto P(x, 3) está a 5 unidades de A(1, −1), com x > 1. Quanto vale x?', '4', [['−2', '−2 também dá distância 5, mas x > 1.'], ['6', 'Δy = 4 → Δx = 3 → x = 4.'], ['5', '(5 − 1)² + 16 = 32 ≠ 25.']], ['(x − 1)² + 16 = 25.', '(x − 1)² = 9 → x = 4 (x > 1).']),
    mc('HARD', 'context', 'perimetro', 'Qual o perímetro do triângulo de vértices (0, 0), (6, 0) e (6, 8)?', '24', [['14', 'Falta a hipotenusa 10.'], ['48', '48 é o dobro da área.'], ['20', '6 + 8 + 10 = 24.']], ['Lados: 6, 8 e √100 = 10.', 'Perímetro: 24.']),
  ],
});

const t02 = lesson(17, 2, {
  title: 'Ponto médio',
  objective: 'Calcular o ponto médio de um segmento e usá-lo para achar extremidades e centros.',
  diagnostic: ['Qual o número no meio entre 2 e 8?', '5', '(2 + 8)/2 = 5.'],
  intro: 'O ponto médio fica exatamente no meio de um segmento. Basta fazer a média das coordenadas x e a média das coordenadas y.',
  concepts: [['Fórmula', 'O ponto do meio tem x = média dos x e y = média dos y: M = ((x₁ + x₂)/2, (y₁ + y₂)/2). Ex.: entre (2, 4) e (6, 8), M = (4, 6).'], ['Achar a outra ponta', 'Se você sabe o meio M e uma ponta A, a outra ponta é B = (2 · x do meio − x de A, 2 · y do meio − y de A).'], ['Onde aparece', 'Centro de uma circunferência a partir do diâmetro; mediana de triângulo; e as diagonais de um paralelogramo se cortam no ponto médio.']],
  steps: [
    ['Some os x e divida por 2.', 'Média.'],
    ['Some os y e divida por 2.', 'Média.'],
    ['Para achar uma extremidade, use B = 2M − A.', 'M é a média de A e B.'],
  ],
  examples: [
    ['Direto', 'direct', 'Ponto médio de A(2, 5) e B(8, −1).', ['x: (2 + 8)/2 = 5.', 'y: (5 − 1)/2 = 2.'], '(5, 2)'],
    ['Extremidade', 'interpretation', 'M(3, 4) é ponto médio de AB com A(1, 1). Ache B.', ['x_B = 6 − 1 = 5.', 'y_B = 8 − 1 = 7.'], 'B(5, 7)'],
  ],
  mistakes: [
    ['Subtrair em vez de somar.', 'Ponto médio usa a soma dividida por 2.'],
    ['Esquecer de dividir por 2.', 'Sem dividir, não é a média.'],
    ['Achar a extremidade com (x_M + x_A)/2.', 'Isso daria outro ponto médio. Use 2M − A.'],
  ],
  summary: ['M = média das coordenadas.', 'B = 2M − A.', 'Centro de circunferência = ponto médio do diâmetro.'],
  checks: [['Ponto médio de (−4, 2) e (6, 8)?', '(1, 5)']],
  links: [[1, 'Distância.'], [7, 'Centro da circunferência.'], ['m14.t01', 'Diagonais do paralelogramo.']],
  exercises: [
    mc('EASY', 'direct', 'ponto-medio', 'Qual o ponto médio de (0, 0) e (10, 6)?', '(5, 3)', [['(10, 6)', 'Divida cada coordenada por 2.'], ['(5, 6)', 'Divida também o y.'], ['(3, 5)', 'A ordem é (x, y).']], ['(10/2, 6/2) = (5, 3).']),
    mc('EASY', 'concept', 'ponto-medio-conceito', 'O ponto médio de um segmento é obtido:', 'fazendo a média dos x e a média dos y', [['subtraindo as coordenadas', 'Subtração dá Δx e Δy.'], ['somando as coordenadas sem dividir', 'Falta dividir por 2.'], ['multiplicando as coordenadas', 'Não há multiplicação.']], ['M = ((x₁ + x₂)/2, (y₁ + y₂)/2).']),
    mc('MEDIUM', 'direct', 'ponto-medio-negativo', 'Qual o ponto médio de (−3, 7) e (5, −1)?', '(1, 3)', [['(4, 4)', '(−3 + 5)/2 = 1.'], ['(−4, 4)', 'Some com cuidado: −3 + 5 = 2.'], ['(2, 6)', 'Divida por 2.']], ['x: 2/2 = 1.', 'y: 6/2 = 3.']),
    mc('MEDIUM', 'interpretation', 'extremidade', 'M(4, −2) é o ponto médio de AB, com A(1, 3). Quais as coordenadas de B?', '(7, −7)', [['(2,5; 0,5)', 'Esse é o ponto médio de A e M.'], ['(5, 1)', 'B = 2M − A.'], ['(3, −5)', 'Isso é M − A.']], ['x_B = 8 − 1 = 7.', 'y_B = −4 − 3 = −7.']),
    mc('HARD', 'multi-step', 'centro-circunferencia', 'Um diâmetro de uma circunferência vai de (−2, 1) a (6, 7). Qual o centro e o raio?', 'Centro (2, 4) e raio 5', [['Centro (2, 4) e raio 10', '10 é o diâmetro.'], ['Centro (4, 3) e raio 5', 'Some as coordenadas: (−2 + 6)/2 = 2.'], ['Centro (8, 6) e raio 5', 'Divida as somas por 2.']], ['Centro: (2, 4).', 'Diâmetro: √(64 + 36) = 10.', 'Raio: 5.']),
    mc('HARD', 'context', 'paralelogramo', 'ABCD é paralelogramo com A(0, 0), B(4, 1) e C(6, 5). Qual é D, sabendo que as diagonais se cortam no meio?', '(2, 4)', [['(10, 6)', '(10, 6) = B + C; use A + C − B.'], ['(3; 2,5)', 'Esse é o ponto médio de AC.'], ['(2, 6)', 'y: 0 + 5 − 1 = 4.']], ['Médio de AC: (3; 2,5).', 'D = 2·(3; 2,5) − B = (2, 4).']),
  ],
});

const t03 = lesson(17, 3, {
  title: 'Coeficiente angular',
  objective: 'Calcular a inclinação de uma reta a partir de dois pontos e interpretar seu sinal e valor.',
  diagnostic: ['Uma rampa sobe 2 m a cada 10 m na horizontal. Qual a inclinação?', '0,2', '2/10 = 0,2.'],
  intro: 'O coeficiente angular m mede quanto a reta sobe (ou desce) para cada unidade andada para a direita. É a mesma ideia da taxa de variação da função afim.',
  concepts: [['O que é', 'É a inclinação da reta: quanto o y sobe (ou desce) para cada 1 que o x anda para a direita. m = (y₂ − y₁) ÷ (x₂ − x₁).'], ['O sinal', 'm positivo: a reta sobe. m negativo: desce. m = 0: reta deitada. Reta em pé (vertical): não tem m.'], ['Ligação com ângulo', 'm é a tangente do ângulo que a reta faz com o eixo x. Ex.: uma reta a 45° tem m = 1.']],
  steps: [
    ['Calcule Δy e Δx na mesma ordem.', 'Trocar a ordem só num deles inverte o sinal.'],
    ['Divida Δy por Δx.', 'Subida por avanço.'],
    ['Interprete o sinal.', 'Sobe ou desce.'],
  ],
  examples: [
    ['Dois pontos', 'direct', 'Coeficiente angular da reta por (1, 2) e (4, 11).', ['Δy = 9; Δx = 3.', 'm = 3.'], '3'],
    ['Ângulo', 'interpretation', 'Uma reta faz 45° com o eixo x. Qual o coeficiente angular?', ['m = tg 45°.', 'm = 1.'], '1'],
  ],
  mistakes: [
    ['Fazer Δx/Δy.', 'É Δy/Δx: vertical sobre horizontal.'],
    ['Misturar a ordem dos pontos.', 'Use (y₂ − y₁)/(x₂ − x₁) com o mesmo ponto primeiro.'],
    ['Dizer que a reta vertical tem m = 0.', 'Vertical: Δx = 0, m não existe. Horizontal é que tem m = 0.'],
  ],
  summary: ['m = Δy/Δx.', 'm = tg θ.', 'Positivo sobe; negativo desce; zero horizontal.'],
  checks: [['m da reta por (0, 5) e (2, 1)?', '−2']],
  links: [['m09.t01', 'Coeficiente angular da função afim.'], ['m15.t01', 'Tangente.'], [4, 'Equação da reta.']],
  exercises: [
    mc('EASY', 'direct', 'coeficiente', 'Qual o coeficiente angular da reta por (0, 1) e (2, 7)?', '3', [['1/3', 'É Δy/Δx = 6/2.'], ['6', 'Divida por Δx = 2.'], ['4', '(7 − 1)/(2 − 0) = 3.']], ['m = 6/2 = 3.']),
    mc('EASY', 'concept', 'sinal-coeficiente', 'Uma reta com coeficiente angular negativo:', 'desce da esquerda para a direita', [['sobe da esquerda para a direita', 'Isso é m > 0.'], ['é horizontal', 'Horizontal tem m = 0.'], ['é vertical', 'Vertical não tem m.']], ['m < 0: y diminui quando x aumenta.']),
    mc('MEDIUM', 'direct', 'coeficiente-negativo', 'Qual o coeficiente angular da reta por (−1, 4) e (3, −4)?', '−2', [['2', 'Δy = −8 é negativo.'], ['−1/2', 'É Δy/Δx = −8/4.'], ['0', 'Os y são diferentes.']], ['m = (−4 − 4)/(3 + 1) = −8/4 = −2.']),
    mc('MEDIUM', 'interpretation', 'coeficiente-angulo', 'Uma reta forma 60° com o eixo x. Qual o coeficiente angular?', '√3', [['√3/2', '√3/2 é sen 60°.'], ['1/2', '1/2 é cos 60°.'], ['√3/3', '√3/3 = tg 30°.']], ['m = tg 60° = √3.']),
    mc('HARD', 'multi-step', 'alinhamento', 'Os pontos (1, 2), (3, 6) e (5, k) estão alinhados. Quanto vale k?', '10', [['8', 'm = 2: de x = 3 a 5, y sobe 4.'], ['12', '6 + 2·2 = 10.'], ['7', 'A inclinação é 2, não 1/2.']], ['m = (6 − 2)/(3 − 1) = 2.', 'k = 6 + 2·2 = 10.']),
    mc('HARD', 'context', 'rampa', 'Uma norma exige rampas com inclinação de no máximo 8,33%. Uma rampa vence 0,5 m de altura em 5 m de comprimento horizontal. Ela está dentro da norma?', 'Não: a inclinação é 10%', [['Sim: a inclinação é 1%', '0,5/5 = 0,1 = 10%.'], ['Sim: a inclinação é 8%', 'Calcule 0,5/5.'], ['Não: a inclinação é 100%', 'Seria 5/5.']], ['m = 0,5/5 = 0,1 = 10%.', '10% > 8,33%.']),
  ],
});

const t04 = lesson(17, 4, {
  title: 'Retas e equações',
  objective: 'Escrever a equação da reta nas formas reduzida, ponto-inclinação e geral, e passar de uma forma a outra.',
  diagnostic: ['Na reta y = 2x + 3, quanto vale y quando x = 0?', '3', 'É o coeficiente linear.'],
  intro: 'Toda reta não vertical pode ser escrita como y = mx + n: m é a inclinação e n é onde ela corta o eixo y. Conhecendo um ponto e a inclinação, a equação sai na hora.',
  concepts: [['Forma reduzida', 'y = mx + n: m é a inclinação e n é onde a reta corta o eixo y.'], ['Com um ponto e a inclinação', 'y − y₀ = m(x − x₀), onde (x₀, y₀) é um ponto da reta.'], ['Forma geral', 'ax + by + c = 0. Se b não for zero, a inclinação é m = −a/b.'], ['Retas especiais', 'Deitada (horizontal): y = k. Em pé (vertical): x = k.']],
  steps: [
    ['Ache m (dado ou por dois pontos).', 'É a inclinação.'],
    ['Use y − y₀ = m(x − x₀) com um ponto conhecido.', 'Fórmula direta.'],
    ['Isole y para a forma reduzida.', 'Mostra m e n.'],
  ],
  examples: [
    ['Ponto e inclinação', 'direct', 'Reta com m = 2 passando por (1, 5).', ['y − 5 = 2(x − 1).', 'y = 2x + 3.'], 'y = 2x + 3'],
    ['Dois pontos', 'interpretation', 'Reta por (0, −1) e (2, 3).', ['m = 4/2 = 2.', 'n = −1.', 'y = 2x − 1.'], 'y = 2x − 1'],
  ],
  mistakes: [
    ['Trocar m e n.', 'm multiplica x; n é o termo independente.'],
    ['Errar o sinal em y − y₀ = m(x − x₀) com coordenadas negativas.', 'x − (−2) = x + 2.'],
    ['Achar que x = 3 é a reta horizontal.', 'x = 3 é vertical; y = 3 é horizontal.'],
  ],
  summary: ['y = mx + n.', 'y − y₀ = m(x − x₀).', 'Geral: ax + by + c = 0.', 'x = k vertical; y = k horizontal.'],
  checks: [['Coeficiente angular de 3x + y − 4 = 0?', '−3']],
  links: [[3, 'Coeficiente angular.'], ['m09.t02', 'Equação da reta na função afim.'], [5, 'Paralelas e perpendiculares.']],
  exercises: [
    mc('EASY', 'direct', 'equacao-reduzida', 'Qual a equação da reta com m = 3 que corta o eixo y em (0, −2)?', 'y = 3x − 2', [['y = −2x + 3', 'm = 3 multiplica x.'], ['y = 3x + 2', 'O corte é em −2.'], ['y = x − 2', 'Falta a inclinação 3.']], ['y = mx + n = 3x − 2.']),
    mc('EASY', 'concept', 'reta-vertical', 'Qual equação representa uma reta vertical?', 'x = 4', [['y = 4', 'y = 4 é horizontal.'], ['y = 4x', 'Essa reta é inclinada.'], ['y = x + 4', 'Essa reta é inclinada.']], ['Vertical: x constante.']),
    mc('MEDIUM', 'direct', 'ponto-inclinacao', 'Qual a reta com m = −2 passando por (3, 1)?', 'y = −2x + 7', [['y = −2x + 1', 'y − 1 = −2(x − 3) → y = −2x + 7.'], ['y = −2x − 5', 'Cuidado com o sinal: −2·(−3) = +6.'], ['y = 2x − 5', 'O coeficiente angular é −2.']], ['y − 1 = −2x + 6.', 'y = −2x + 7.']),
    mc('MEDIUM', 'interpretation', 'forma-geral', 'Qual o coeficiente angular da reta 2x − 4y + 8 = 0?', '1/2', [['2', 'Isole y: y = x/2 + 2.'], ['−1/2', 'm = −a/b = −2/(−4) = 1/2.'], ['−2', 'Divida por 4 ao isolar y.']], ['4y = 2x + 8.', 'y = x/2 + 2 → m = 1/2.']),
    mc('HARD', 'multi-step', 'reta-dois-pontos', 'Qual a equação da reta que passa por (−1, 5) e (3, −3)?', 'y = −2x + 3', [['y = 2x + 7', 'Os y diminuem: m é negativo.'], ['y = −2x + 7', 'Com x = −1: 2 + 7 = 9 ≠ 5.'], ['y = −x/2 + 9/2', 'm = Δy/Δx = −8/4.']], ['m = −8/4 = −2.', 'y − 5 = −2(x + 1).', 'y = −2x + 3.']),
    mc('HARD', 'context', 'reta-contexto', 'Um táxi cobra R$ 5 de bandeirada e R$ 3 por km. Na reta y = mx + n do preço em função dos km, quais são m e n?', 'm = 3 e n = 5', [['m = 5 e n = 3', 'n é o valor fixo (x = 0).'], ['m = 8 e n = 0', 'Não se somam.'], ['m = 3 e n = 0', 'A bandeirada é cobrada mesmo com 0 km.']], ['Taxa por km: m = 3.', 'Valor fixo: n = 5.']),
  ],
});

const t05 = lesson(17, 5, {
  title: 'Paralelismo e perpendicularismo',
  objective: 'Reconhecer retas paralelas e perpendiculares pelos coeficientes angulares e escrever suas equações.',
  diagnostic: ['As retas y = 2x + 1 e y = 2x − 5 se cruzam?', 'Não', 'Mesma inclinação: são paralelas.'],
  intro: 'Retas com a mesma inclinação nunca se encontram; retas perpendiculares formam 90° e têm inclinações que, multiplicadas, dão −1.',
  concepts: [['Paralelas', 'Mesma inclinação (mesmo m) e cortes diferentes no eixo y. Nunca se encontram.'], ['Coincidentes', 'Mesmo m e mesmo n: são a mesma reta.'], ['Perpendiculares', 'Cruzam formando 90°. A inclinação de uma é a outra invertida e com o sinal trocado: se uma tem m = 2, a outra tem m = −1/2. (Multiplicadas, dão −1.)']],
  steps: [
    ['Ache o m de cada reta (forma reduzida).', 'Compare.'],
    ['Paralela: mesmo m. Perpendicular: inverta e troque o sinal.', 'm₂ = −1/m₁.'],
    ['Use o ponto dado para achar a equação.', 'y − y₀ = m(x − x₀).'],
  ],
  examples: [
    ['Perpendicular', 'direct', 'Reta perpendicular a y = 2x + 1 passando por (0, 3).', ['m = −1/2.', 'y = −x/2 + 3.'], 'y = −x/2 + 3'],
    ['Classificar', 'interpretation', 'Classifique y = 3x + 2 e x + 3y = 6.', ['Segunda: y = −x/3 + 2.', '3·(−1/3) = −1.'], 'perpendiculares'],
  ],
  mistakes: [
    ['Achar que perpendicular só troca o sinal.', 'Também inverte: m = 2 → −1/2.'],
    ['Comparar retas sem isolar y.', 'Na forma geral, m = −a/b.'],
    ['Chamar de paralelas retas com mesmo m e mesmo n.', 'São coincidentes.'],
  ],
  summary: ['Paralelas: m iguais.', 'Perpendiculares: m₁·m₂ = −1.', 'Isole y para comparar.'],
  checks: [['m da perpendicular a uma reta com m = −4?', '1/4']],
  links: [[4, 'Equações da reta.'], ['m13.t02', 'Retas paralelas na geometria plana.'], [6, 'Interseção.']],
  exercises: [
    mc('EASY', 'direct', 'paralela', 'Qual reta é paralela a y = 4x − 1?', 'y = 4x + 7', [['y = −4x − 1', 'Paralela tem o mesmo m = 4.'], ['y = x/4 − 1', 'm = 1/4 ≠ 4.'], ['y = −x/4 + 2', 'Essa é perpendicular.']], ['Mesmo m: 4.']),
    mc('EASY', 'concept', 'perpendicular-conceito', 'Se uma reta tem m = 2, uma perpendicular a ela tem m igual a:', '−1/2', [['−2', 'Também se inverte.'], ['1/2', 'Também se troca o sinal.'], ['2', 'Isso é paralela.']], ['m₂ = −1/2.']),
    mc('MEDIUM', 'interpretation', 'classificar-retas', 'As retas 2x − y + 3 = 0 e 4x − 2y − 1 = 0 são:', 'paralelas', [['perpendiculares', 'Ambas têm m = 2.'], ['coincidentes', 'Os cortes no eixo y são 3 e −1/2.'], ['concorrentes não perpendiculares', 'Mesmo m: não se cruzam.']], ['y = 2x + 3 e y = 2x − 1/2.', 'Mesmo m, n diferente.']),
    mc('MEDIUM', 'direct', 'paralela-ponto', 'Qual a reta paralela a y = −3x + 2 passando por (1, 4)?', 'y = −3x + 7', [['y = −3x + 4', 'Com x = 1: −3 + 4 = 1 ≠ 4.'], ['y = x/3 + 11/3', 'Essa é perpendicular.'], ['y = 3x + 1', 'Paralela mantém m = −3.']], ['y − 4 = −3(x − 1).', 'y = −3x + 7.']),
    mc('HARD', 'multi-step', 'perpendicular-ponto', 'Qual a reta perpendicular a 2x + 3y = 6 passando por (2, 1)?', 'y = 3x/2 − 2', [['y = −2x/3 + 7/3', 'Essa é paralela.'], ['y = 3x/2 + 1', 'Com x = 2: 3 + 1 = 4 ≠ 1.'], ['y = −3x/2 + 4', 'Perpendicular a m = −2/3 tem m = +3/2.']], ['m = −2/3.', 'm⊥ = 3/2.', 'y − 1 = 3(x − 2)/2 → y = 3x/2 − 2.']),
    mc('HARD', 'context', 'retangulo-coordenadas', 'Os pontos A(0, 0), B(4, 2) e C(3, 4) formam um triângulo. Ele é retângulo em B?', 'Sim, porque m_AB·m_BC = −1', [['Não, porque m_AB = m_BC', 'm_AB = 1/2 e m_BC = −2.'], ['Sim, porque m_AB = m_BC', 'Lados iguais em inclinação seriam paralelos.'], ['Não, porque m_AB·m_BC = 1', '(1/2)·(−2) = −1.']], ['m_AB = 2/4 = 1/2.', 'm_BC = 2/(−1) = −2.', 'Produto −1: ângulo reto em B.']),
  ],
});

const t06 = lesson(17, 6, {
  title: 'Interseção de retas',
  objective: 'Encontrar o ponto de encontro de duas retas resolvendo o sistema formado por suas equações.',
  diagnostic: ['Onde y = x e y = 4 se cruzam?', '(4, 4)', 'y = 4 e x = y.'],
  intro: 'O ponto onde duas retas se cruzam satisfaz as duas equações ao mesmo tempo. Achar esse ponto é resolver um sistema de duas equações.',
  concepts: [['O encontro', 'O ponto onde duas retas se cruzam é a solução comum das duas equações (um sistema).'], ['Casos', 'Inclinações diferentes: um ponto de encontro. Paralelas: nenhum. Coincidentes: infinitos.'], ['Como achar', 'Se as duas estão na forma y = …, iguale os dois lados direitos. Também dá por substituição ou adição.']],
  steps: [
    ['Escreva as duas equações.', 'Forma reduzida facilita.'],
    ['Resolva o sistema (igualando, substituindo ou somando).', 'Ache x.'],
    ['Substitua x numa das equações para achar y.', 'Confira na outra.'],
  ],
  examples: [
    ['Igualando', 'direct', 'Interseção de y = 2x + 1 e y = −x + 7.', ['2x + 1 = −x + 7.', 'x = 2; y = 5.'], '(2, 5)'],
    ['Planos de celular', 'context', 'Plano A: R$ 30 + R$ 2 por GB. Plano B: R$ 50 + R$ 1 por GB. Quando custam o mesmo?', ['30 + 2x = 50 + x.', 'x = 20 GB, preço R$ 70.'], '20 GB, R$ 70'],
  ],
  mistakes: [
    ['Achar x e esquecer y.', 'O ponto tem duas coordenadas.'],
    ['Dizer que paralelas se cruzam no infinito como resposta.', 'Paralelas: sistema sem solução.'],
    ['Não conferir na segunda equação.', 'A verificação pega erros de sinal.'],
  ],
  summary: ['Interseção = solução do sistema.', '1, 0 ou infinitos pontos.', 'Confira nas duas equações.'],
  checks: [['Interseção de y = x + 1 e y = 3x − 3?', '(2, 3)']],
  links: [['m06.t08', 'Sistemas lineares.'], [5, 'Paralelas não se cruzam.'], [8, 'Área por coordenadas.']],
  exercises: [
    mc('EASY', 'direct', 'intersecao', 'Qual o ponto de interseção de y = x + 2 e y = −x + 4?', '(1, 3)', [['(3, 1)', 'x = 1 e y = 3.'], ['(2, 4)', '2 + 2 = 4, mas −2 + 4 = 2.'], ['(1, 1)', 'y = 1 + 2 = 3.']], ['x + 2 = −x + 4 → x = 1.', 'y = 3.']),
    mc('EASY', 'concept', 'paralelas-intersecao', 'Quantos pontos em comum têm y = 2x + 1 e y = 2x + 5?', 'Nenhum', [['Um', 'Mesmo m e n diferente: paralelas.'], ['Infinitos', 'Infinitos seria reta coincidente.'], ['Dois', 'Retas distintas se cruzam no máximo uma vez.']], ['Paralelas distintas: nenhum ponto.']),
    mc('MEDIUM', 'direct', 'intersecao-geral', 'Qual a interseção de x + y = 5 e x − y = 1?', '(3, 2)', [['(2, 3)', 'Somando: 2x = 6 → x = 3.'], ['(6, 4)', 'Divida 2x = 6 por 2.'], ['(3, 1)', 'y = 5 − 3 = 2.']], ['Somando: 2x = 6 → x = 3.', 'y = 2.']),
    mc('MEDIUM', 'interpretation', 'intersecao-eixos', 'Em que ponto a reta y = 3x − 6 corta o eixo x?', '(2, 0)', [['(0, −6)', 'Esse é o corte no eixo y.'], ['(−2, 0)', '3x − 6 = 0 → x = 2.'], ['(6, 0)', 'Divida 6 por 3.']], ['Eixo x: y = 0.', '3x = 6 → x = 2.']),
    mc('HARD', 'multi-step', 'intersecao-fracao', 'Qual a interseção de 2x + 3y = 12 e x − y = 1?', '(3, 2)', [['(2, 3)', 'x = y + 1: 2y + 2 + 3y = 12 → y = 2.'], ['(4, 3)', '2·4 + 3·3 = 17 ≠ 12.'], ['(3, 1)', '3 − 1 = 2 ≠ 1.']], ['x = y + 1.', '2(y + 1) + 3y = 12 → y = 2.', 'x = 3.']),
    mc('HARD', 'context', 'intersecao-contexto', 'Uma empresa tem custo C = 20x + 300 e receita R = 35x (x unidades). A partir de quantas unidades há lucro?', 'Mais de 20 unidades', [['Mais de 15 unidades', '35x = 20x + 300 → x = 20.'], ['Mais de 300 unidades', '300 é o custo fixo.'], ['Mais de 8,6 unidades', '300/35 ignora o custo variável.']], ['15x = 300 → x = 20.', 'Lucro para x > 20.']),
  ],
});

const t07 = lesson(17, 7, {
  title: 'Circunferência no plano',
  objective: 'Escrever e interpretar a equação reduzida da circunferência e verificar a posição de pontos.',
  diagnostic: ['Todos os pontos a distância 3 da origem formam que figura?', 'Uma circunferência', 'Centro na origem e raio 3.'],
  intro: 'A circunferência é o conjunto dos pontos a uma mesma distância r do centro (a, b). Usando a fórmula da distância, chegamos à equação dela.',
  concepts: [['Equação', '(x − a)² + (y − b)² = r²: são todos os pontos a uma distância r do centro (a, b).'], ['Ler centro e raio', 'O centro tem os sinais trocados em relação à equação: (x − 3)² + (y + 2)² = 16 tem centro (3, −2). O raio é a raiz do número da direita: √16 = 4.'], ['Ponto dentro ou fora', 'Coloque o ponto no lado esquerdo. Deu menos que r²: está dentro. Deu igual: está na circunferência. Deu mais: está fora.']],
  steps: [
    ['Identifique a e b (cuidado com o sinal).', '(x + 2)² significa a = −2.'],
    ['Identifique r² e tire a raiz.', 'O lado direito é r², não r.'],
    ['Para pontos, substitua e compare com r².', 'Decide a posição.'],
  ],
  examples: [
    ['Ler a equação', 'direct', 'Centro e raio de (x − 3)² + (y + 1)² = 16.', ['Centro: (3, −1).', 'Raio: 4.'], 'C(3, −1), r = 4'],
    ['Escrever', 'interpretation', 'Circunferência de centro (−2, 5) e raio 3.', ['(x + 2)² + (y − 5)² = 9.'], '(x + 2)² + (y − 5)² = 9'],
  ],
  mistakes: [
    ['Ler o centro com o sinal da equação.', '(x − 3) → a = 3; (x + 3) → a = −3.'],
    ['Usar r² como raio.', 'Tire a raiz: r² = 16 → r = 4.'],
    ['Escrever r em vez de r² na equação.', 'Raio 3 → lado direito 9.'],
  ],
  summary: ['(x − a)² + (y − b)² = r².', 'Centro (a, b); sinais trocados.', 'Compare com r² para a posição do ponto.'],
  checks: [['Raio de x² + y² = 25?', '5']],
  links: [[1, 'A equação vem da distância.'], ['m14.t05', 'Círculo e circunferência.'], [2, 'Centro como ponto médio do diâmetro.']],
  exercises: [
    mc('EASY', 'direct', 'centro-raio', 'Qual o centro e o raio de (x − 1)² + (y − 4)² = 9?', 'Centro (1, 4) e raio 3', [['Centro (−1, −4) e raio 3', 'x − 1 indica a = 1.'], ['Centro (1, 4) e raio 9', '9 é r²; r = 3.'], ['Centro (4, 1) e raio 3', 'A ordem é (x, y).']], ['a = 1; b = 4; r = √9 = 3.']),
    mc('EASY', 'concept', 'circunferencia-definicao', 'A circunferência é o conjunto dos pontos que:', 'estão a uma mesma distância de um ponto fixo', [['estão dentro de um círculo', 'Isso é o círculo (região).'], ['têm x igual a y', 'Isso é a reta y = x.'], ['estão sobre os eixos', 'Os eixos são retas.']], ['Distância fixa (raio) ao centro.']),
    mc('MEDIUM', 'direct', 'escrever-circunferencia', 'Qual a equação da circunferência de centro (−3, 2) e raio 5?', '(x + 3)² + (y − 2)² = 25', [['(x − 3)² + (y + 2)² = 25', 'Centro (−3, 2): x + 3 e y − 2.'], ['(x + 3)² + (y − 2)² = 5', 'O lado direito é r² = 25.'], ['(x + 3)² + (y + 2)² = 25', 'b = 2 dá (y − 2).']], ['(x − (−3))² + (y − 2)² = 5².']),
    mc('MEDIUM', 'interpretation', 'posicao-ponto', 'Em relação à circunferência x² + y² = 25, o ponto (3, 3) está:', 'dentro', [['sobre a circunferência', '9 + 9 = 18 ≠ 25.'], ['fora', '18 < 25.'], ['no centro', 'O centro é (0, 0).']], ['3² + 3² = 18 < 25: dentro.']),
    mc('HARD', 'multi-step', 'circunferencia-ponto', 'Qual a equação da circunferência de centro (2, −1) que passa por (5, 3)?', '(x − 2)² + (y + 1)² = 25', [['(x − 2)² + (y + 1)² = 5', 'O lado direito é r² = 25.'], ['(x + 2)² + (y − 1)² = 25', 'Centro (2, −1): x − 2 e y + 1.'], ['(x − 5)² + (y − 3)² = 25', '(5, 3) é um ponto da curva, não o centro.']], ['r = √(9 + 16) = 5.', '(x − 2)² + (y + 1)² = 25.']),
    mc('HARD', 'context', 'circunferencia-contexto', 'Uma antena em (0, 0) alcança 10 km. Uma casa em (6, 9) (em km) recebe o sinal?', 'Não, pois está a cerca de 10,8 km da antena', [['Sim, pois 6 + 9 = 15 é maior que 10', 'Use a distância: √(36 + 81).'], ['Sim, pois está a 9 km', '9 é só a coordenada y.'], ['Sim, pois 36 + 81 = 117 < 100', '117 > 100.']], ['d² = 36 + 81 = 117 > 100.', 'd ≈ 10,8 km > 10 km.']),
  ],
});

const t08 = lesson(17, 8, {
  title: 'Área por coordenadas',
  objective: 'Calcular a área de triângulos e polígonos a partir das coordenadas dos vértices.',
  diagnostic: ['Área do triângulo de vértices (0, 0), (4, 0) e (0, 3)?', '6', 'Base 4, altura 3: 4·3/2.'],
  intro: 'Quando os vértices de um polígono são dados por coordenadas, podemos calcular a área direto, sem medir alturas: com um determinante (para triângulos) ou com a fórmula do cadarço.',
  concepts: [['Triângulo pelos vértices', 'Área = |D| ÷ 2, com D = x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂). As barras | | querem dizer “sem o sinal”.'], ['Método do cadarço', 'Para qualquer polígono: liste os vértices em ordem, faça os produtos “cruzados” (x de um vezes y do próximo, menos x do próximo vezes y de um), some tudo e divida por 2, sem o sinal.'], ['Pontos alinhados', 'Se D = 0, a “área” é zero: os três pontos estão na mesma reta.']],
  steps: [
    ['Liste os vértices em ordem (horário ou anti-horário).', 'Ordem fora de sequência dá área errada.'],
    ['Calcule D (ou a soma do cadarço).', 'Produtos cruzados.'],
    ['Tome o valor absoluto e divida por 2.', 'Área é positiva.'],
  ],
  examples: [
    ['Triângulo', 'direct', 'Área do triângulo A(1, 1), B(5, 2), C(2, 6).', ['D = 1(2 − 6) + 5(6 − 1) + 2(1 − 2) = −4 + 25 − 2 = 19.', 'A = 19/2.'], '9,5'],
    ['Alinhamento', 'interpretation', '(1, 2), (2, 4) e (3, 6) estão alinhados?', ['D = 1(4 − 6) + 2(6 − 2) + 3(2 − 4) = −2 + 8 − 6 = 0.'], 'Sim'],
  ],
  mistakes: [
    ['Esquecer de dividir por 2.', 'O determinante dá o dobro da área.'],
    ['Deixar a área negativa.', 'Use o valor absoluto.'],
    ['Listar os vértices fora de ordem num quadrilátero.', 'Siga o contorno.'],
  ],
  summary: ['A = |D|/2.', 'D = 0: pontos alinhados.', 'Polígonos: fórmula do cadarço com os vértices em ordem.'],
  checks: [['Área do triângulo (0, 0), (6, 0), (6, 4)?', '12']],
  links: [[1, 'Distância e perímetro.'], ['m14.t03', 'Áreas de figuras planas.'], ['m06.t08', 'Sistemas e determinantes.']],
  exercises: [
    mc('EASY', 'direct', 'area-triangulo-eixos', 'Qual a área do triângulo de vértices (0, 0), (8, 0) e (0, 5)?', '20', [['40', 'Divida por 2.'], ['13', 'Multiplique base e altura.'], ['10', '8·5/2 = 20.']], ['Base 8, altura 5.', '8·5/2 = 20.']),
    mc('EASY', 'concept', 'determinante-zero', 'Se o determinante dos três pontos dá zero, então:', 'os pontos estão alinhados', [['o triângulo é retângulo', 'Área zero significa sem triângulo.'], ['o triângulo é equilátero', 'Área zero: não há triângulo.'], ['os pontos coincidem', 'Podem ser distintos e alinhados.']], ['D = 0 → área 0 → alinhados.']),
    mc('MEDIUM', 'direct', 'area-determinante', 'Qual a área do triângulo A(0, 0), B(4, 1), C(1, 3)?', '5,5', [['11', '11 é |D|; divida por 2.'], ['6', 'D = 0(1 − 3) + 4(3 − 0) + 1(0 − 1) = 11.'], ['12', 'Some −1 ao 12.']], ['D = 0 + 12 − 1 = 11.', 'A = 5,5.']),
    mc('MEDIUM', 'interpretation', 'alinhamento-k', 'Para que valor de k os pontos (0, 1), (2, 5) e (3, k) estão alinhados?', '7', [['6', 'm = 2: de x = 2 a 3, y sobe 2.'], ['8', '5 + 2 = 7.'], ['9', 'm = (5 − 1)/2 = 2.']], ['m = 2.', 'k = 5 + 2 = 7.']),
    mc('HARD', 'multi-step', 'area-quadrilatero', 'Qual a área do quadrilátero de vértices, em ordem, (0, 0), (5, 0), (6, 4) e (1, 3)?', '17', [['34', '34 é a soma do cadarço; divida por 2.'], ['20', 'O quadrilátero não é um retângulo 5 × 4.'], ['15', 'Soma do cadarço: 0 + 20 + 14 + 0 = 34; metade: 17.']], ['Cadarço: 0·0 − 5·0 = 0; 5·4 − 6·0 = 20; 6·3 − 1·4 = 14; 1·0 − 0·3 = 0.', 'Soma: 34.', 'Área: 34/2 = 17.']),
    mc('HARD', 'context', 'area-terreno', 'Um terreno triangular tem vértices (0, 0), (40, 0) e (10, 30), em metros. Qual a área?', '600 m²', [['1 200 m²', '1 200 é |D|; divida por 2.'], ['400 m²', 'A altura é 30.'], ['300 m²', 'Base 40, altura 30: 600.']], ['Base 40, altura 30 (y do terceiro vértice).', 'A = 40·30/2 = 600.']),
  ],
});

export const M17_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
