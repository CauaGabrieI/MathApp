// Módulo 07 · Equações e polinômios
import {lesson, mc, num, byId} from './authoring.mjs';

const t01 = lesson(7, 1, {
  title: 'Equação de segundo grau',
  objective: 'Reconhecer equações do 2º grau ax² + bx + c = 0 e resolver as incompletas por fatoração ou raiz quadrada.',
  diagnostic: ['Quais números ao quadrado dão 49?', '7 e −7', '7² = 49 e (−7)² = 49.'],
  intro: 'Quando a incógnita aparece ao quadrado, a equação é do 2º grau. Ela surge em áreas, em movimento de objetos lançados e em lucros. Pode ter duas, uma ou nenhuma solução real.',
  concepts: [['Forma geral', 'É toda equação que pode ser escrita como ax² + bx + c = 0, com a diferente de zero (senão não teria x²). Os números a, b e c são os coeficientes. Ex.: em 2x² − 3x + 1 = 0, a = 2, b = −3 e c = 1.'], ['Quando falta o b', 'ax² + c = 0: isole o x² e tire a raiz dos dois lados, lembrando do ±. Ex.: x² − 9 = 0 → x² = 9 → x = 3 ou x = −3. Se der x² negativo, não há solução real.'], ['Quando falta o c', 'ax² + bx = 0: coloque x em evidência: x(ax + b) = 0. Uma raiz é sempre 0; a outra é −b/a. Ex.: x² − 5x = 0 → x = 0 ou x = 5.'], ['Produto igual a zero', 'Se uma multiplicação dá zero, pelo menos um dos fatores é zero. É por isso que fatorar ajuda a resolver.']],
  steps: [
    ['Passe tudo para um lado, deixando = 0, e identifique a, b, c.', 'Só assim as regras se aplicam.'],
    ['Se b = 0, isole x² e tire a raiz (com ±).', 'Os dois sinais dão quadrado igual.'],
    ['Se c = 0, coloque x em evidência e use o produto zero.', 'Uma das raízes é sempre 0.'],
  ],
  examples: [
    ['Sem o termo em x', 'direct', 'Resolva 3x² − 75 = 0.', ['3x² = 75 → x² = 25.', 'x = ±5.'], 'x = 5 ou x = −5'],
    ['Área de um quadrado', 'context', 'Um quadrado teve o lado aumentado em 2 m e a área passou a ser 81 m². Qual era o lado?', ['(x + 2)² = 81.', 'x + 2 = 9 (lado positivo).', 'x = 7.'], '7 m'],
  ],
  mistakes: [
    ['Em x² = 25, responder só x = 5.', 'Há duas raízes: ±5.'],
    ['Dividir os dois lados por x em x² = 4x.', 'Isso perde a raiz x = 0. Fatore: x(x − 4) = 0.'],
    ['Achar que x² = −9 tem solução real.', 'Nenhum real ao quadrado é negativo.'],
  ],
  summary: ['ax² + bx + c = 0, a ≠ 0.', 'b = 0: x = ±√(−c/a).', 'c = 0: x = 0 ou x = −b/a.', 'Nunca divida por x.'],
  checks: [['Resolva x² − 16 = 0.', '±4'], ['Resolva x² + 5x = 0.', '0 e −5']],
  links: [['m06.t04', 'Fatorar é a ferramenta das incompletas.'], [4, 'O discriminante diz quantas raízes existem.'], ['m10.t02', 'As raízes são os zeros da função quadrática.']],
  exercises: [
    mc('EASY', 'direct', 'incompleta-b0', 'Resolva x² − 36 = 0.', 'x = 6 ou x = −6', [['x = 6', 'Falta a raiz negativa: (−6)² = 36.'], ['x = 18 ou x = −18', 'x² = 36, não 2x = 36.'], ['Não tem solução real', 'x² = 36 é positivo: há duas raízes.']], ['x² = 36.', 'x = ±6.']),
    mc('EASY', 'concept', 'coeficientes-2grau', 'Na equação 5 − 2x² + 3x = 0, quais são a, b e c?', 'a = −2, b = 3, c = 5', [['a = 5, b = −2, c = 3', 'a é o coeficiente de x², b o de x.'], ['a = 2, b = 3, c = 5', 'O sinal de −2x² faz parte de a.'], ['a = −2, b = 5, c = 3', 'c é o termo sem x: 5.']], ['Reordene: −2x² + 3x + 5 = 0.']),
    mc('MEDIUM', 'direct', 'incompleta-c0', 'Resolva 4x² = 12x.', 'x = 0 ou x = 3', [['x = 3', 'Dividir por x perde a raiz 0.'], ['x = 0 ou x = −3', '4x(x − 3) = 0 → x = 3.'], ['x = ±√3', 'Não há como isolar x² aqui; fatore.']], ['4x² − 12x = 0.', '4x(x − 3) = 0.', 'x = 0 ou x = 3.']),
    mc('MEDIUM', 'interpretation', 'sem-raiz-real', 'Quantas soluções reais tem 2x² + 18 = 0?', 'Nenhuma', [['Duas: ±3', 'x² = −9; nenhum real ao quadrado é negativo.'], ['Uma: x = 0', '2·0 + 18 = 18 ≠ 0.'], ['Duas: ±9', 'x² = −9 não tem solução real.']], ['2x² = −18 → x² = −9.', 'Sem solução real.']),
    mc('HARD', 'multi-step', 'produto-zero', 'Resolva (2x − 1)² = 9.', 'x = 2 ou x = −1', [['x = 2', '2x − 1 = −3 também vale: x = −1.'], ['x = 5 ou x = −4', '2x − 1 = ±3, então 2x = 4 ou 2x = −2.'], ['x = ±√5', 'Tire a raiz dos dois lados primeiro: 2x − 1 = ±3.']], ['2x − 1 = 3 ou 2x − 1 = −3.', 'x = 2 ou x = −1.']),
    mc('HARD', 'context', 'equacao-2grau-contexto', 'Um objeto cai de 80 m; sua altura é h(t) = 80 − 5t² (metros, segundos). Em quanto tempo toca o chão?', '4 s', [['16 s', '5t² = 80 → t² = 16 → t = 4.'], ['8 s', '80 ÷ 10 não segue a fórmula.'], ['−4 s ou 4 s', 'Tempo negativo não faz sentido aqui.']], ['80 − 5t² = 0 → t² = 16.', 't = 4 (positivo).']),
  ],
});

const t04 = lesson(7, 4, {
  title: 'Discriminante',
  objective: 'Calcular Δ = b² − 4ac e usá-lo para saber quantas raízes reais a equação do 2º grau tem.',
  diagnostic: ['Em x² − 6x + 9 = 0, quanto vale b² − 4ac?', '0', '36 − 36 = 0.'],
  intro: 'Antes de resolver, dá para saber quantas soluções reais existem. O número Δ (delta), calculado com os coeficientes, é o "detector de raízes".',
  concepts: [['O que é', 'É o número Δ (delta) = b² − 4ac. Ele aparece dentro da raiz na fórmula de Bhaskara e conta quantas soluções a equação tem, antes mesmo de resolver.'], ['Δ positivo', 'Duas soluções reais diferentes.'], ['Δ igual a zero', 'Uma solução só (as duas raízes coincidem).'], ['Δ negativo', 'Nenhuma solução real, porque não existe raiz quadrada de número negativo.']],
  steps: [
    ['Coloque a equação na forma geral e identifique a, b, c com sinais.', 'Erro de sinal muda Δ.'],
    ['Calcule b² com parênteses: (−6)² = 36.', 'b² nunca é negativo.'],
    ['Calcule Δ e leia o sinal.', 'O sinal decide quantas raízes.'],
  ],
  examples: [
    ['Calculando Δ', 'direct', 'Quantas raízes reais tem 2x² − 3x + 5 = 0?', ['Δ = (−3)² − 4·2·5 = 9 − 40 = −31.', 'Δ < 0.'], 'Nenhuma'],
    ['Escolhendo um parâmetro', 'interpretation', 'Para que k a equação x² + 4x + k = 0 tem raiz dupla?', ['Δ = 16 − 4k = 0.', 'k = 4.'], 'k = 4'],
  ],
  mistakes: [
    ['Calcular −6² = −36 para b = −6.', 'b² = (−6)² = 36.'],
    ['Esquecer o 4 ou um dos fatores em 4ac.', 'Δ = b² − 4·a·c.'],
    ['Achar que Δ < 0 significa raízes negativas.', 'Significa que não há raízes reais.'],
  ],
  summary: ['Δ = b² − 4ac.', 'Δ > 0: duas raízes.', 'Δ = 0: uma raiz.', 'Δ < 0: nenhuma raiz real.'],
  checks: [['Δ de x² − 5x + 6?', '1'], ['Quantas raízes tem x² + x + 1 = 0?', 'Nenhuma real']],
  links: [[1, 'Δ classifica equações do 2º grau.'], [2, 'Δ entra na fórmula de Bhaskara.'], ['m10.t01', 'Δ diz quantas vezes a parábola corta o eixo x.']],
  exercises: [
    mc('EASY', 'direct', 'calcular-delta', 'Qual o discriminante de x² − 7x + 10 = 0?', num(49 - 40), [['89', 'Δ = b² − 4ac = 49 − 40.'], ['−9', '(−7)² = 49, positivo.'], ['39', '4·1·10 = 40.']], ['Δ = (−7)² − 4·1·10.', '= 49 − 40 = 9.']),
    mc('EASY', 'concept', 'interpretar-delta', 'Se Δ = 0, a equação do 2º grau tem:', 'uma raiz real (dupla)', [['duas raízes reais diferentes', 'Isso é Δ > 0.'], ['nenhuma raiz real', 'Isso é Δ < 0.'], ['a raiz x = 0', 'Δ = 0 não diz que a raiz é zero.']], ['Δ = 0 → ±√0 = 0: as duas raízes coincidem.']),
    mc('MEDIUM', 'direct', 'calcular-delta', 'Quantas raízes reais tem 3x² + 2x + 1 = 0?', 'Nenhuma', [['Duas', 'Δ = 4 − 12 = −8 < 0.'], ['Uma', 'Δ ≠ 0.'], ['Três', 'Equação do 2º grau tem no máximo duas.']], ['Δ = 2² − 4·3·1 = −8.', 'Δ < 0.']),
    mc('MEDIUM', 'interpretation', 'delta-parametro', 'Para que valores de m a equação x² − 6x + m = 0 tem duas raízes reais distintas?', 'm < 9', [['m > 9', 'Δ = 36 − 4m > 0 → m < 9.'], ['m = 9', 'm = 9 dá raiz dupla.'], ['m < 36', 'Δ = 36 − 4m; divida por 4.']], ['Δ = 36 − 4m > 0.', 'm < 9.']),
    mc('HARD', 'multi-step', 'delta-parametro', 'Para qual valor positivo de k a equação kx² − 8x + 2 = 0 tem raiz dupla?', 'k = 8', [['k = 4', 'Δ = 64 − 8k = 0 → k = 8.'], ['k = 16', '64 ÷ 8 = 8.'], ['k = 32', 'O termo 4ac é 4·k·2 = 8k.']], ['Δ = 64 − 4·k·2 = 64 − 8k.', '64 − 8k = 0 → k = 8.']),
    mc('HARD', 'context', 'delta-contexto', 'A altura de uma bola é h(t) = −5t² + 20t (m). Ela atinge 25 m de altura alguma vez?', 'Não, pois −5t² + 20t − 25 = 0 tem Δ < 0', [['Sim, em t = 2,5 s', 'h(2,5) = 18,75 m.'], ['Sim, duas vezes', 'Δ = 400 − 500 = −100 < 0.'], ['Sim, uma vez, em t = 2 s', 'h(2) = 20 m, a altura máxima.']], ['−5t² + 20t = 25 → −5t² + 20t − 25 = 0.', 'Δ = 400 − 4·(−5)·(−25) = 400 − 500 = −100.', 'Δ < 0: nunca chega a 25 m.']),
  ],
});

const t02 = lesson(7, 2, {
  title: 'Fórmula de Bhaskara',
  objective: 'Resolver qualquer equação do 2º grau com a fórmula x = (−b ± √Δ)/(2a).',
  diagnostic: ['Resolva x² − 5x + 6 = 0.', '2 e 3', 'Δ = 1; x = (5 ± 1)/2.'],
  intro: 'Quando a equação está completa e não se fatora de cabeça, a fórmula resolve sempre. Ela vem de completar quadrados e funciona para qualquer a ≠ 0.',
  concepts: [['A fórmula', 'x = (−b ± √Δ) ÷ (2a), com Δ = b² − 4ac. Ela resolve qualquer equação do 2º grau.'], ['As duas raízes', 'O ± dá duas contas: uma com + (x₁ = (−b + √Δ)/(2a)) e outra com − (x₂ = (−b − √Δ)/(2a)).'], ['De onde vem', 'Ela sai de uma técnica chamada “completar o quadrado”: arrumar a equação para ficar (x + algo)² = número e tirar a raiz.']],
  steps: [
    ['Escreva na forma geral e anote a, b, c com sinais.', 'A fórmula usa os três.'],
    ['Calcule Δ. Se Δ < 0, pare: não há raízes reais.', 'Não existe √ de negativo nos reais.'],
    ['Aplique a fórmula, calculando separadamente o + e o −.', 'Evita misturar as raízes.'],
    ['Confira substituindo ou pela soma das raízes (−b/a).', 'Pega erros de sinal.'],
  ],
  examples: [
    ['Raízes inteiras', 'direct', 'Resolva 2x² − 3x − 2 = 0.', ['Δ = 9 + 16 = 25; √Δ = 5.', 'x = (3 ± 5)/4.', 'x₁ = 2; x₂ = −1/2.'], 'x = 2 ou x = −1/2'],
    ['Jardim retangular', 'context', 'Um jardim tem comprimento 3 m maior que a largura e área de 40 m². Quais as medidas?', ['x(x + 3) = 40 → x² + 3x − 40 = 0.', 'Δ = 9 + 160 = 169; x = (−3 ± 13)/2.', 'x = 5 (a raiz −8 não serve).'], '5 m por 8 m'],
  ],
  mistakes: [
    ['Usar −b como "−" sempre, mesmo com b negativo.', 'Se b = −3, −b = +3.'],
    ['Dividir só a raiz por 2a.', 'Todo o numerador (−b ± √Δ) é dividido por 2a.'],
    ['Manter a raiz negativa em problemas de medida.', 'Medidas são positivas: descarte a que não faz sentido.'],
  ],
  summary: ['x = (−b ± √Δ)/(2a).', 'Calcule Δ primeiro.', 'Divida todo o numerador por 2a.', 'No contexto, descarte raízes sem sentido.'],
  checks: [['Resolva x² + 2x − 15 = 0.', '3 e −5']],
  links: [[4, 'Δ é a primeira parte da fórmula.'], [3, 'Soma e produto conferem as raízes.'], ['m10.t02', 'As raízes são os zeros da parábola.']],
  exercises: [
    mc('EASY', 'direct', 'bhaskara', 'Resolva x² − 8x + 15 = 0.', 'x = 3 ou x = 5', [['x = −3 ou x = −5', 'Com b = −8, −b = +8: x = (8 ± 2)/2.'], ['x = 1 ou x = 15', '1·15 = 15, mas 1 + 15 ≠ 8.'], ['x = 4', 'Δ = 4 > 0: há duas raízes.']], ['Δ = 64 − 60 = 4.', 'x = (8 ± 2)/2.', 'x = 5 ou x = 3.']),
    mc('EASY', 'concept', 'formula-bhaskara', 'Na fórmula de Bhaskara, o que é dividido por 2a?', 'Todo o numerador, −b ± √Δ', [['Só √Δ', 'O −b também é dividido.'], ['Só −b', 'A raiz de Δ também é dividida.'], ['Só o Δ', 'Divide-se o numerador inteiro.']], ['x = (−b ± √Δ)/(2a).']),
    mc('MEDIUM', 'direct', 'bhaskara', 'Resolva 3x² + 5x − 2 = 0.', 'x = 1/3 ou x = −2', [['x = −1/3 ou x = 2', 'x = (−5 ± 7)/6: dá 2/6 e −12/6.'], ['x = 2 ou x = −12', 'Divida por 2a = 6.'], ['x = 1 ou x = −2/3', 'Δ = 25 + 24 = 49; √Δ = 7.']], ['Δ = 25 + 24 = 49.', 'x = (−5 ± 7)/6.', 'x = 1/3 ou x = −2.']),
    mc('MEDIUM', 'interpretation', 'bhaskara-dupla', 'Resolva 4x² − 12x + 9 = 0.', 'x = 3/2', [['x = −3/2', '−b = +12: x = 12/8.'], ['x = 3/2 ou x = −3/2', 'Δ = 0: uma raiz só.'], ['Não tem raiz real', 'Δ = 144 − 144 = 0.']], ['Δ = 144 − 144 = 0.', 'x = 12/8 = 3/2.']),
    mc('HARD', 'context', 'bhaskara-contexto', 'Um retângulo tem perímetro 34 cm e área 60 cm². Quais são os lados?', '5 cm e 12 cm', [['6 cm e 10 cm', 'Perímetro 32, não 34.'], ['4 cm e 15 cm', 'Perímetro 38.'], ['3 cm e 20 cm', 'Perímetro 46.']], ['x + y = 17 e xy = 60.', 'x(17 − x) = 60 → x² − 17x + 60 = 0.', 'Δ = 49 → x = (17 ± 7)/2 → 12 ou 5.']),
    mc('HARD', 'multi-step', 'bhaskara-fracao', 'Resolva x + 6/x = 5, com x ≠ 0.', 'x = 2 ou x = 3', [['x = −2 ou x = −3', 'x² − 5x + 6 = 0: −b = 5.'], ['x = 1 ou x = 6', '1 + 6 = 7 ≠ 5.'], ['x = 5', 'Multiplique tudo por x: x² + 6 = 5x.']], ['x² + 6 = 5x.', 'x² − 5x + 6 = 0.', 'x = 2 ou x = 3.']),
  ],
});

const t03 = lesson(7, 3, {
  title: 'Soma e produto das raízes',
  objective: 'Usar S = −b/a e P = c/a para achar raízes de cabeça, conferir respostas e montar equações a partir das raízes.',
  diagnostic: ['Dois números somam 7 e multiplicam 12. Quais são?', '3 e 4', '3 + 4 = 7 e 3·4 = 12.'],
  intro: 'As raízes de uma equação do 2º grau estão ligadas aos coeficientes por duas relações simples. Com elas, muitas equações se resolvem de cabeça.',
  concepts: [['Soma', 'As duas raízes somadas dão −b/a. Ex.: em x² − 5x + 6 = 0, a soma é 5.'], ['Produto', 'As duas raízes multiplicadas dão c/a. No mesmo exemplo, o produto é 6. Dois números que somam 5 e multiplicam 6: 2 e 3.'], ['Montar a equação', 'Sabendo a soma S e o produto P, com a = 1, a equação é x² − Sx + P = 0.']],
  steps: [
    ['Calcule S = −b/a e P = c/a.', 'São as pistas.'],
    ['Procure dois números com esse produto e essa soma, começando pelos divisores de P.', 'O produto restringe as opções.'],
    ['Se não achar rápido, use Bhaskara.', 'O método mental não serve para raízes irracionais.'],
  ],
  examples: [
    ['Raízes de cabeça', 'direct', 'Resolva x² − 9x + 20 = 0.', ['S = 9; P = 20.', 'Pares de produto 20: 4 e 5 somam 9.'], '4 e 5'],
    ['Montando a equação', 'interpretation', 'Escreva uma equação de raízes −2 e 5.', ['S = 3; P = −10.', 'x² − 3x − 10 = 0.'], 'x² − 3x − 10 = 0'],
  ],
  mistakes: [
    ['Usar S = b/a.', 'S = −b/a: o sinal troca.'],
    ['Em x² − Sx + P, colocar +S.', 'O termo em x leva −S.'],
    ['Esquecer de dividir por a quando a ≠ 1.', 'S e P são divididos por a.'],
  ],
  summary: ['S = −b/a; P = c/a.', 'Ache dois números com essa soma e esse produto.', 'Equação: x² − Sx + P = 0.'],
  checks: [['Soma e produto das raízes de 2x² − 6x + 4 = 0?', 'S = 3, P = 2']],
  links: [[2, 'Confere as raízes achadas pela fórmula.'], ['m06.t04', 'Equivale a fatorar x² − Sx + P = (x − x₁)(x − x₂).'], ['m10.t02', 'A média das raízes dá o x do vértice.']],
  exercises: [
    mc('EASY', 'direct', 'soma-produto', 'Quais as raízes de x² − 10x + 21 = 0?', '3 e 7', [['−3 e −7', 'S = −b/a = +10.'], ['1 e 21', '1 + 21 = 22 ≠ 10.'], ['2 e 8', '2·8 = 16 ≠ 21.']], ['S = 10; P = 21.', '3 + 7 = 10; 3·7 = 21.']),
    mc('EASY', 'concept', 'soma-produto', 'Na equação 2x² − 8x + 6 = 0, quanto vale a soma das raízes?', '4', [['−4', 'S = −b/a = −(−8)/2 = 4.'], ['8', 'Divida por a = 2.'], ['3', '3 é o produto (6/2).']], ['S = −(−8)/2 = 4.']),
    mc('MEDIUM', 'interpretation', 'montar-equacao', 'Qual equação tem raízes 3 e −4?', 'x² + x − 12 = 0', [['x² − x − 12 = 0', 'S = −1, então o termo é −S·x = +x.'], ['x² + x + 12 = 0', 'P = 3·(−4) = −12.'], ['x² − 7x − 12 = 0', 'S = 3 + (−4) = −1.']], ['S = −1; P = −12.', 'x² − (−1)x + (−12) = x² + x − 12.']),
    mc('MEDIUM', 'direct', 'soma-produto', 'As raízes de x² + 3x − 28 = 0 são:', '4 e −7', [['−4 e 7', 'S = −3: a raiz negativa é a de maior módulo.'], ['7 e 4', 'P = −28: as raízes têm sinais opostos.'], ['−2 e 14', '−2 + 14 = 12 ≠ −3.']], ['S = −3; P = −28.', '4 + (−7) = −3; 4·(−7) = −28.']),
    mc('HARD', 'multi-step', 'soma-produto-expressao', 'Sem resolver, calcule 1/x₁ + 1/x₂ para as raízes de x² − 6x + 4 = 0.', '3/2', [['2/3', '1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = S/P.'], ['10', 'Não se somam S e P.'], ['1/6', 'O numerador é S = 6, não 1.']], ['S = 6; P = 4.', '(x₁ + x₂)/(x₁x₂) = 6/4 = 3/2.']),
    mc('HARD', 'context', 'soma-produto-contexto', 'Dois números naturais consecutivos têm produto 156. Qual a soma deles?', '25', [['24', '12·13 = 156; a soma é 25.'], ['26', '13 + 13 não são consecutivos.'], ['156', '156 é o produto.']], ['x(x + 1) = 156 → x² + x − 156 = 0.', 'Raízes 12 e −13; natural: 12.', '12 + 13 = 25.']),
  ],
});

const t06 = lesson(7, 6, {
  title: 'Polinômios e operações',
  objective: 'Identificar grau e coeficientes de polinômios, somar, multiplicar, calcular valor numérico e dividir por (x − a).',
  diagnostic: ['Qual o grau de 4x³ − x + 7?', '3', 'O maior expoente de x é 3.'],
  intro: 'Polinômios são somas de termos do tipo axⁿ. Expressões que você já usa (2x + 1, x² − 4) são polinômios. Saber operar com eles é a base para equações de grau maior e para funções.',
  concepts: [['Polinômio', 'É uma soma de termos com x elevado a números naturais, como 3x³ − 2x + 5. O grau é o maior expoente que aparece (aqui, 3).'], ['Valor numérico', 'P(2) é o resultado de trocar x por 2. Curiosidade útil: P(1) é a soma de todos os coeficientes.'], ['Contas', 'Somar: junte os termos com a mesma potência de x. Multiplicar: use a distributiva e some os expoentes (x² · x³ = x⁵).'], ['Teorema do resto', 'O resto da divisão de P(x) por (x − a) é P(a). Se P(a) = 0, então a é raiz e (x − a) divide P certinho.']],
  steps: [
    ['Ordene os termos pelo expoente, do maior para o menor.', 'Facilita somar e achar o grau.'],
    ['Para somar, junte semelhantes; para multiplicar, distribua.', 'São as regras da álgebra.'],
    ['Para o resto por (x − a), calcule P(a).', 'É mais rápido que dividir.'],
  ],
  examples: [
    ['Operando', 'direct', 'Sendo P(x) = x² + 2x − 1 e Q(x) = x − 3, calcule P(x)·Q(x).', ['x²·x + x²·(−3) + 2x·x + 2x·(−3) − x + 3.', 'x³ − 3x² + 2x² − 6x − x + 3.', 'x³ − x² − 7x + 3.'], 'x³ − x² − 7x + 3'],
    ['Teorema do resto', 'interpretation', 'Qual o resto de P(x) = x³ − 2x² + 4 dividido por (x − 2)?', ['P(2) = 8 − 8 + 4.', '= 4.'], '4'],
  ],
  mistakes: [
    ['Somar expoentes ao somar polinômios: x² + x² = x⁴.', 'Na soma, os expoentes ficam: x² + x² = 2x².'],
    ['Usar P(−a) para o resto da divisão por (x − a).', 'Por (x − a) usa-se P(a); por (x + a), P(−a).'],
    ['Dizer que o grau de 0x³ + 2x + 1 é 3.', 'Coeficiente zero não conta: o grau é 1.'],
  ],
  summary: ['Grau = maior expoente com coeficiente ≠ 0.', 'Soma junta semelhantes; produto distribui.', 'Resto por (x − a) = P(a).', 'P(a) = 0 → a é raiz.'],
  checks: [['P(x) = 2x² − x + 5. Quanto vale P(1)?', '6']],
  links: [['m06.t02', 'Multiplicar polinômios é distributiva.'], [7, 'Equações de grau 4 aparecem nas biquadradas.'], ['m08.t08', 'Raízes do polinômio são zeros da função.']],
  exercises: [
    mc('EASY', 'direct', 'grau-polinomio', 'Qual o grau de P(x) = 7 − 3x² + 5x⁴ − x?', '4', [['2', 'O termo 5x⁴ tem expoente 4.'], ['7', '7 é o termo independente.'], ['5', '5 é coeficiente, não expoente.']], ['Maior expoente: 4.']),
    mc('EASY', 'concept', 'valor-numerico-polinomio', 'Se P(x) = x³ − 2x + 1, quanto vale P(2)?', num(8 - 4 + 1), [['3', '2³ = 8; 8 − 4 + 1 = 5.'], ['7', '−2·2 = −4.'], ['1', 'Calcule cada termo com x = 2.']], ['P(2) = 8 − 4 + 1 = 5.']),
    mc('MEDIUM', 'direct', 'produto-polinomios', 'Calcule (x + 2)(x² − x + 3).', 'x³ + x² + x + 6', [['x³ + x² + 6', 'Falta o termo em x: 3x − 2x = x.'], ['x³ − x² + x + 6', 'x²·... : −x² + 2x² = +x².'], ['x³ + 3x² + 5x + 6', 'Os termos em x² são −x² e 2x².']], ['x·(x² − x + 3) = x³ − x² + 3x.', '2·(x² − x + 3) = 2x² − 2x + 6.', 'Soma: x³ + x² + x + 6.']),
    mc('MEDIUM', 'interpretation', 'teorema-resto', 'Qual o resto da divisão de P(x) = 2x³ − x + 4 por (x + 1)?', num(-2 + 1 + 4), [['5', 'Por (x + 1), use P(−1), não P(1).'], ['1', '2·(−1)³ = −2; −(−1) = +1; total 3.'], ['7', 'P(−1) = −2 + 1 + 4 = 3.']], ['x + 1 = x − (−1): use P(−1).', 'P(−1) = −2 + 1 + 4 = 3.']),
    mc('HARD', 'multi-step', 'raiz-polinomio', 'P(x) = x³ − 6x² + 11x − 6 tem raiz x = 1. Quais as outras raízes?', '2 e 3', [['−2 e −3', 'P(−2) = −8 − 24 − 22 − 6 ≠ 0.'], ['1 e 6', 'Divida por (x − 1): sobra x² − 5x + 6.'], ['2 e −3', 'x² − 5x + 6 tem soma 5 e produto 6.']], ['P(x) = (x − 1)(x² − 5x + 6).', 'x² − 5x + 6 = 0 → x = 2 ou 3.']),
    mc('HARD', 'context', 'polinomio-contexto', 'Uma caixa sem tampa é feita de uma folha 10 × 16 cm, cortando quadrados de lado x nos cantos. O volume é V(x) = x(10 − 2x)(16 − 2x). Quanto vale V(2)?', '144 cm³', [['192 cm³', 'Lados da base: 10 − 4 = 6 e 16 − 4 = 12.'], ['72 cm³', 'Falta multiplicar pela altura x = 2.'], ['160 cm³', 'É a área da folha, não o volume.']], ['Base: 6 × 12 = 72.', 'Altura: 2.', 'V = 144.']),
  ],
});

const t05 = lesson(7, 5, {
  title: 'Sistemas com equação quadrática',
  objective: 'Resolver sistemas em que uma das equações é do 2º grau, usando substituição.',
  diagnostic: ['Se x + y = 5 e y = 2, quanto vale x?', '3', 'Substitua y.'],
  intro: 'Quando um problema dá a soma e o produto de dois números, ou cruza uma reta com uma parábola, surge um sistema com uma equação do 2º grau. A substituição transforma tudo numa equação do 2º grau que você já sabe resolver.',
  concepts: [['Estratégia', 'Isole uma letra na equação mais simples (a de 1º grau) e substitua na outra. Sobra uma equação do 2º grau com uma letra só.'], ['Quantas soluções', 'Pode haver nenhum, um ou dois pares de solução. Quem decide é o Δ dessa equação final.'], ['No gráfico', 'É o encontro de uma reta com uma parábola: elas podem não se tocar, se tocar em um ponto ou se cruzar em dois.']],
  steps: [
    ['Isole x ou y na equação do 1º grau.', 'É a mais simples.'],
    ['Substitua na outra e resolva a equação do 2º grau.', 'Sobra uma só incógnita.'],
    ['Para cada raiz, calcule a outra incógnita e escreva os pares.', 'Cada raiz gera um par.'],
  ],
  examples: [
    ['Soma e produto', 'direct', 'Resolva {x + y = 9; xy = 20}.', ['y = 9 − x.', 'x(9 − x) = 20 → x² − 9x + 20 = 0.', 'x = 4 ou 5 → pares (4, 5) e (5, 4).'], '(4, 5) e (5, 4)'],
    ['Reta e parábola', 'interpretation', 'Em que pontos a reta y = x + 2 corta a parábola y = x²?', ['x² = x + 2 → x² − x − 2 = 0.', 'x = 2 ou x = −1.', 'Pontos (2, 4) e (−1, 1).'], '(2, 4) e (−1, 1)'],
  ],
  mistakes: [
    ['Achar x e esquecer y.', 'Cada raiz gera um par completo.'],
    ['Esquecer o segundo par.', 'Duas raízes, dois pares.'],
    ['Substituir na mesma equação de onde isolou.', 'Substitua na outra equação.'],
  ],
  summary: ['Isole na equação do 1º grau.', 'Substitua e resolva o 2º grau.', 'Cada raiz → um par.'],
  checks: [['Resolva {y = x; y = x²}.', '(0, 0) e (1, 1)']],
  links: [['m06.t08', 'É a substituição dos sistemas lineares.'], [2, 'A equação final se resolve por Bhaskara.'], ['m10.t05', 'Reta e parábola no gráfico.']],
  exercises: [
    mc('EASY', 'direct', 'sistema-quadratico', 'Resolva {y = 2x; x² + y = 8} com x > 0.', '(2, 4)', [['(4, 2)', 'x = 2 e y = 2x = 4.'], ['(2, 2)', 'y = 2·2 = 4.'], ['(−4, −8)', 'Pediu-se x > 0.']], ['x² + 2x = 8 → x² + 2x − 8 = 0.', 'x = 2 ou x = −4; com x > 0, x = 2.', 'y = 4.']),
    mc('EASY', 'concept', 'sistema-quadratico', 'Num sistema com uma equação do 1º grau e outra do 2º, a melhor estratégia costuma ser:', 'isolar uma letra na equação do 1º grau e substituir na outra', [['somar as duas equações', 'Os termos ao quadrado em geral não se cancelam.'], ['tirar a raiz das duas equações', 'Não há uma regra assim.'], ['isolar uma letra na equação do 2º grau', 'Isolar na do 1º é mais simples.']], ['Substituição a partir da equação mais simples.']),
    mc('MEDIUM', 'direct', 'sistema-soma-produto', 'Resolva {x + y = 11; xy = 28}.', '(4, 7) e (7, 4)', [['(4, 7)', 'O par (7, 4) também é solução.'], ['(2, 14) e (14, 2)', '2 + 14 ≠ 11.'], ['(−4, −7) e (−7, −4)', 'A soma seria −11.']], ['y = 11 − x → x² − 11x + 28 = 0.', 'x = 4 ou 7.']),
    mc('MEDIUM', 'interpretation', 'reta-parabola', 'Em quantos pontos a reta y = 2x − 1 corta a parábola y = x²?', '1', [['2', 'x² − 2x + 1 = 0 tem Δ = 0.'], ['0', 'Δ = 0, não negativo: há um ponto.'], ['Infinitos', 'Uma reta e uma parábola não coincidem.']], ['x² = 2x − 1 → x² − 2x + 1 = 0.', 'Δ = 0: um ponto (1, 1), a reta é tangente.']),
    mc('HARD', 'multi-step', 'sistema-quadratico', 'Resolva {x − y = 2; x² + y² = 20}.', '(4, 2) e (−2, −4)', [['(4, 2) e (2, 4)', '(2, 4): 2 − 4 = −2 ≠ 2.'], ['(4, 2)', 'Também há (−2, −4).'], ['(−4, −2) e (2, 4)', 'Teste: −4 − (−2) = −2.']], ['x = y + 2 → (y + 2)² + y² = 20.', '2y² + 4y − 16 = 0 → y² + 2y − 8 = 0.', 'y = 2 ou −4 → x = 4 ou −2.']),
    mc('HARD', 'context', 'sistema-quadratico-contexto', 'Um terreno retangular tem área de 300 m² e cerca de 70 m de perímetro. Quais são as medidas?', '15 m por 20 m', [['10 m por 30 m', 'Perímetro 80 m.'], ['12 m por 25 m', 'Perímetro 74 m.'], ['17,5 m por 17,5 m', 'Área 306,25 m².']], ['x + y = 35 e xy = 300.', 'x² − 35x + 300 = 0.', 'x = 15 ou 20.']),
  ],
});

const t07 = lesson(7, 7, {
  title: 'Equações biquadradas (aprofundamento)',
  objective: 'Resolver equações ax⁴ + bx² + c = 0 pela troca de variável y = x².',
  diagnostic: ['Se x² = 9, quais os valores de x?', '3 e −3', 'Dois números têm quadrado 9.'],
  intro: 'Algumas equações de grau 4 só têm potências pares de x. Chamando x² de y, elas viram uma equação do 2º grau. Depois, voltamos para x.',
  concepts: [['Biquadrada', 'É uma equação com x⁴, x² e um número, mas sem x³ nem x. Ex.: x⁴ − 5x² + 4 = 0.'], ['Troca de letra', 'Chame x² de y. Como x⁴ = (x²)² = y², a equação vira y² − 5y + 4 = 0, que é do 2º grau.'], ['Voltar para o x', 'Para cada y positivo (ou zero), x = ±√y. Se o y der negativo, não gera solução real.']],
  steps: [
    ['Faça y = x² e resolva a equação em y.', 'É do 2º grau.'],
    ['Descarte valores de y negativos.', 'x² não pode ser negativo.'],
    ['Para cada y válido, x = ±√y.', 'Até 4 raízes reais.'],
  ],
  examples: [
    ['Quatro raízes', 'direct', 'Resolva x⁴ − 13x² + 36 = 0.', ['y² − 13y + 36 = 0 → y = 4 ou 9.', 'x² = 4 → ±2; x² = 9 → ±3.'], '±2 e ±3'],
    ['Descartando', 'interpretation', 'Resolva x⁴ + 3x² − 4 = 0.', ['y² + 3y − 4 = 0 → y = 1 ou y = −4.', 'y = −4 não serve.', 'x² = 1 → x = ±1.'], '±1'],
  ],
  mistakes: [
    ['Responder com os valores de y.', 'A pergunta é sobre x: volte com x = ±√y.'],
    ['Esquecer o ± ao voltar.', 'Cada y positivo gera duas raízes.'],
    ['Aceitar y negativo.', 'x² = −4 não tem solução real.'],
  ],
  summary: ['y = x².', 'Resolva o 2º grau em y.', 'Descarte y < 0.', 'x = ±√y.'],
  checks: [['Quantas raízes reais tem x⁴ − 5x² + 4 = 0?', '4']],
  links: [[2, 'A equação em y se resolve por Bhaskara.'], [6, 'Biquadradas são polinômios de grau 4.'], ['m04.t05', 'Voltar para x exige raiz quadrada.']],
  exercises: [
    mc('EASY', 'direct', 'biquadrada', 'Resolva x⁴ − 10x² + 9 = 0.', '±1 e ±3', [['1 e 9', '1 e 9 são os valores de y = x²; volte para x.'], ['1 e 3', 'Faltam as negativas.'], ['±1 e ±9', 'x² = 9 dá x = ±3.']], ['y² − 10y + 9 = 0 → y = 1 ou 9.', 'x = ±1 ou ±3.']),
    mc('EASY', 'concept', 'troca-variavel', 'Para resolver 2x⁴ − 7x² + 3 = 0, a troca adequada é:', 'y = x²', [['y = x⁴', 'Com y = x⁴ não dá para escrever x² em y.'], ['y = 2x', 'Não elimina as potências.'], ['y = √x', 'O certo é y = x²: x⁴ = y².']], ['x⁴ = (x²)² = y².']),
    mc('MEDIUM', 'interpretation', 'biquadrada-descarte', 'Quantas raízes reais tem x⁴ + 5x² − 36 = 0?', '2', [['4', 'y = −9 não gera raiz real.'], ['0', 'y = 4 gera x = ±2.'], ['1', 'y = 4 dá duas raízes: ±2.']], ['y² + 5y − 36 = 0 → y = 4 ou −9.', 'Só y = 4: x = ±2.']),
    mc('MEDIUM', 'direct', 'biquadrada', 'Resolva x⁴ − 16 = 0 nos reais.', 'x = 2 ou x = −2', [['x = ±4', 'x² = 4, não x = 4.'], ['x = 2', 'Também −2.'], ['x = ±2 e x = ±4', 'x⁴ = 16 → x² = 4 (x² = −4 não serve).']], ['x⁴ = 16 → x² = 4 ou x² = −4.', 'Reais: x = ±2.']),
    mc('HARD', 'multi-step', 'biquadrada-soma', 'Qual a soma dos quadrados das raízes reais de x⁴ − 13x² + 36 = 0?', '26', [['13', 'Há quatro raízes: 4 + 4 + 9 + 9.'], ['0', '0 é a soma das raízes, não dos quadrados.'], ['36', '36 é o produto das raízes.']], ['Raízes: ±2, ±3.', 'Quadrados: 4, 4, 9, 9.', 'Soma: 26.']),
    mc('HARD', 'context', 'biquadrada-contexto', 'A área de um quadrado de lado x, ao quadrado, menos 5 vezes a área, dá 36: (x²)² − 5x² = 36. Qual o lado?', '3', [['9', '9 é a área x².'], ['±3', 'Lado não é negativo.'], ['2', 'x² = 4 daria 16 − 20 = −4.']], ['y² − 5y − 36 = 0 → y = 9 ou −4.', 'x² = 9 → x = 3.']),
  ],
});

const t08 = lesson(7, 8, {
  title: 'Inequações quadráticas',
  objective: 'Resolver inequações do 2º grau estudando o sinal de ax² + bx + c a partir das raízes e da concavidade.',
  diagnostic: ['Para x = 0, a expressão x² − 4 é positiva ou negativa?', 'Negativa', '0 − 4 = −4.'],
  intro: 'Perguntas como "para quais preços o lucro é positivo?" levam a inequações do 2º grau. A resposta sai das raízes e de um esboço da parábola: ela fica acima do eixo de um lado e abaixo do outro.',
  concepts: [['A ideia', 'Queremos saber onde ax² + bx + c é positivo ou negativo. Pense no desenho da parábola em relação ao eixo x.'], ['Com duas raízes (Δ > 0)', 'Fora das raízes, o sinal é o mesmo de a; entre as raízes, é o contrário. Ex.: x² − 4 é negativo entre −2 e 2.'], ['Com uma raiz (Δ = 0)', 'O sinal é o de a em todo lugar, menos na raiz, onde vale zero.'], ['Sem raízes (Δ < 0)', 'O sinal é sempre o de a: a parábola nem toca o eixo x.']],
  steps: [
    ['Passe tudo para um lado (… > 0, < 0, ≥ 0 ou ≤ 0).', 'Só se estuda sinal comparando com zero.'],
    ['Ache as raízes e veja o sinal de a.', 'Elas desenham o esboço.'],
    ['Escolha os intervalos com o sinal pedido; inclua as raízes só em ≥ ou ≤.', 'As raízes zeram a expressão.'],
  ],
  examples: [
    ['Entre as raízes', 'direct', 'Resolva x² − 5x + 6 < 0.', ['Raízes: 2 e 3; a > 0.', 'Negativo entre as raízes.', '2 < x < 3.'], '2 < x < 3'],
    ['Lucro positivo', 'context', 'O lucro é L(p) = −p² + 30p − 200 (p em reais). Para que preços L > 0?', ['Raízes: p² − 30p + 200 = 0 → p = 10 ou 20.', 'a < 0: positivo entre as raízes.', '10 < p < 20.'], 'entre R$ 10 e R$ 20'],
  ],
  mistakes: [
    ['Resolver como equação e responder só as raízes.', 'A resposta é um intervalo (ou união de intervalos).'],
    ['Usar "entre as raízes" sempre para < 0.', 'Depende do sinal de a.'],
    ['Dividir por x ou por expressão com sinal desconhecido.', 'Isso pode inverter o sinal sem você saber; passe tudo para um lado.'],
  ],
  summary: ['Compare com zero.', 'Ache raízes e sinal de a.', 'Fora das raízes: sinal de a; entre: contrário.', 'Raízes entram só com ≥ ou ≤.'],
  checks: [['Resolva x² − 9 > 0.', 'x < −3 ou x > 3']],
  links: [[2, 'As raízes vêm da fórmula.'], ['m09.t05', 'É a mesma ideia do sinal da função afim.'], ['m10.t04', 'No gráfico da parábola o sinal fica visível.']],
  exercises: [
    mc('EASY', 'direct', 'inequacao-2grau', 'Resolva x² − 16 < 0.', '−4 < x < 4', [['x < −4 ou x > 4', 'Aí x² − 16 é positivo.'], ['x < 4', 'Para x = −5: 25 − 16 > 0.'], ['x = ±4', 'Nas raízes a expressão vale zero.']], ['Raízes ±4; a > 0.', 'Negativo entre as raízes.']),
    mc('EASY', 'concept', 'sinal-trinomio', 'Se a > 0 e Δ < 0, o trinômio ax² + bx + c é:', 'sempre positivo', [['sempre negativo', 'Sem raízes, ele tem sempre o sinal de a.'], ['positivo só entre as raízes', 'Não há raízes reais.'], ['zero em algum ponto', 'Δ < 0: nunca zera.']], ['Δ < 0: sem raízes, sinal de a.']),
    mc('MEDIUM', 'direct', 'inequacao-2grau', 'Resolva x² − 2x − 15 ≥ 0.', 'x ≤ −3 ou x ≥ 5', [['−3 ≤ x ≤ 5', 'Entre as raízes o trinômio é negativo (a > 0).'], ['x < −3 ou x > 5', 'Com ≥, as raízes entram.'], ['x ≤ −5 ou x ≥ 3', 'Raízes: (2 ± 8)/2 = 5 e −3.']], ['Raízes −3 e 5; a > 0.', 'Não negativo fora das raízes, incluindo-as.']),
    mc('MEDIUM', 'interpretation', 'inequacao-a-negativo', 'Resolva −x² + 4x > 0.', '0 < x < 4', [['x < 0 ou x > 4', 'Com a < 0, positivo fica entre as raízes.'], ['x > 4', 'Para x = 5: −25 + 20 < 0.'], ['x > 0', 'Para x = 5 a expressão é negativa.']], ['Raízes 0 e 4; a < 0.', 'Positivo entre as raízes.']),
    mc('HARD', 'multi-step', 'inequacao-inteiros', 'Quantos números inteiros satisfazem x² − 3x − 10 < 0?', '6', [['8', 'Entre −2 e 5, sem incluir: −1, 0, 1, 2, 3, 4.'], ['7', '5 e −2 não entram (desigualdade estrita).'], ['5', 'Conte também o −1.']], ['Raízes −2 e 5; a > 0.', '−2 < x < 5.', 'Inteiros: −1, 0, 1, 2, 3, 4 → 6.']),
    mc('HARD', 'context', 'inequacao-contexto', 'Uma pedra lançada tem altura h(t) = −5t² + 30t metros. Durante quanto tempo ela fica acima de 40 m?', '2 segundos', [['6 segundos', '6 s é o tempo total no ar.'], ['4 segundos', 'Fica acima de 40 m entre t = 2 e t = 4.'], ['Nunca passa de 40 m', 'A altura máxima é 45 m.']], ['−5t² + 30t > 40 → t² − 6t + 8 < 0.', 'Raízes 2 e 4: 2 < t < 4.', 'Duração: 2 s.']),
  ],
});

export const M07_LESSONS = byId([t01, t04, t02, t03, t06, t05, t07, t08]);
