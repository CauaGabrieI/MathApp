// Módulo 25 · Tópicos complementares
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(25, 1, {
  title: 'Matrizes e determinantes básicos',
  objective: 'Ler e operar matrizes (soma, multiplicação por número e produto simples) e calcular determinantes 2 × 2 e 3 × 3.',
  diagnostic: ['Numa tabela com 2 linhas e 3 colunas, quantos números há?', '6', '2·3 = 6.'],
  intro: 'Uma matriz é uma tabela de números organizada em linhas e colunas. Ela organiza dados (notas por bimestre, vendas por loja) e resolve sistemas. O determinante é um número associado a matrizes quadradas.',
  concepts: [['Matriz', 'É uma tabela de números em linhas e colunas. Uma matriz 2 × 3 tem 2 linhas e 3 colunas. O elemento aᵢⱼ fica na linha i e na coluna j.'], ['Soma e número vezes matriz', 'Para somar, as matrizes precisam ter o mesmo tamanho: some posição com posição. Para multiplicar por um número, multiplique todos os elementos.'], ['Multiplicar matrizes', 'A · B só existe se o número de colunas de A for igual ao número de linhas de B. Cada elemento do resultado é “linha de A vezes coluna de B”: multiplica elemento a elemento e soma.'], ['Determinante 2 × 2', 'É um número calculado da matriz: det [[a, b], [c, d]] = a · d − b · c (diagonal principal menos a outra diagonal).'], ['Determinante 3 × 3', 'Regra de Sarrus: copie as duas primeiras colunas ao lado, some os produtos das três diagonais que descem para a direita e subtraia os das três que sobem.']],
  steps: [
    ['Confira a ordem das matrizes.', 'Define se a operação existe.'],
    ['Opere elemento a elemento ou linha por coluna.', 'Soma ou produto.'],
    ['Para determinantes, use ad − bc ou Sarrus.', 'Atenção aos sinais.'],
  ],
  examples: [
    ['Determinante', 'direct', 'det [[3, 2], [1, 4]].', ['3·4 − 2·1 = 10.'], '10'],
    ['Produto', 'interpretation', 'A = [[1, 2], [3, 4]], B = [[2], [1]]. Calcule A·B.', ['Linha 1: 1·2 + 2·1 = 4.', 'Linha 2: 3·2 + 4·1 = 10.'], '[[4], [10]]'],
  ],
  mistakes: [
    ['Multiplicar matrizes elemento a elemento.', 'O produto é linha × coluna.'],
    ['Fazer ad + bc.', 'É ad − bc.'],
    ['Achar que A·B = B·A sempre.', 'O produto de matrizes não é comutativo.'],
  ],
  summary: ['m × n: linhas × colunas.', 'Produto: linha × coluna.', 'det 2 × 2 = ad − bc.'],
  checks: [['det [[2, 5], [1, 3]]?', '1']],
  links: [['m06.t08', 'Sistemas lineares.'], [2, 'Sistemas por matrizes.'], ['m17.t08', 'Área com determinante.']],
  exercises: [
    mc('EASY', 'direct', 'determinante-2x2', 'Quanto vale o determinante de [[5, 3], [2, 4]]?', '14', [['26', '26 = 5·4 + 3·2; o certo é subtrair.'], ['20', 'Falta subtrair 3·2.'], ['−14', '5·4 − 3·2 = 14.']], ['5·4 − 3·2 = 20 − 6 = 14.']),
    mc('EASY', 'concept', 'ordem-matriz', 'Uma matriz com 3 linhas e 2 colunas é de ordem:', '3 × 2', [['2 × 3', 'Linhas vêm primeiro.'], ['6', '6 é o número de elementos.'], ['3 + 2', 'A ordem é linhas × colunas.']], ['Linhas × colunas.']),
    mc('MEDIUM', 'direct', 'soma-matriz', 'A = [[1, 2], [0, 3]] e B = [[4, −1], [2, 5]]. Quanto é A + B?', '[[5, 1], [2, 8]]', [['[[4, −2], [0, 15]]', 'Isso multiplica os elementos.'], ['[[5, 3], [2, 8]]', '2 + (−1) = 1.'], ['[[3, −3], [2, 2]]', 'Isso é B − A.']], ['Some elemento a elemento.']),
    mc('MEDIUM', 'interpretation', 'produto-existe', 'A é 2 × 3 e B é 3 × 4. Qual a ordem de A·B?', '2 × 4', [['3 × 3', 'Fica: linhas de A × colunas de B.'], ['Não existe', 'Colunas de A (3) = linhas de B (3): existe.'], ['4 × 2', 'A ordem é linhas de A × colunas de B.']], ['2 × 3 · 3 × 4 → 2 × 4.']),
    mc('HARD', 'multi-step', 'sarrus', 'Qual o determinante de [[1, 2, 0], [0, 1, 3], [2, 0, 1]]?', '13', [['11', 'Principais: 1 + 12 + 0 = 13; secundárias: 0 + 0 + 0 = 0.'], ['1', 'Some todos os produtos das diagonais.'], ['7', 'Confira: 1·1·1 + 2·3·2 + 0 = 13.']], ['Principais: 1·1·1 + 2·3·2 + 0·0·0 = 13.', 'Secundárias: 0·1·2 + 1·3·0 + 2·0·1 = 0.', 'det = 13.']),
    mc('HARD', 'context', 'matriz-vendas', 'Vendas (unidades) de 2 lojas: A = [[10, 5], [8, 6]], linhas = lojas, colunas = produtos P e Q. Os preços são P = R$ 3 e Q = R$ 4. Quanto faturou a loja 2?', 'R$ 48', [['R$ 50', 'R$ 50 é o faturamento da loja 1.'], ['R$ 14', '8 + 6 soma unidades, não reais.'], ['R$ 42', '8·3 + 6·4 = 24 + 24 = 48.']], ['Loja 2: 8·3 + 6·4 = 48.']),
  ],
});

const t02 = lesson(25, 2, {
  title: 'Sistemas lineares por matrizes',
  objective: 'Escrever sistemas na forma matricial, resolvê-los pela regra de Cramer e classificá-los pelo determinante.',
  diagnostic: ['Resolva x + y = 5 e x − y = 1.', 'x = 3, y = 2', 'Somando: 2x = 6.'],
  intro: 'Todo sistema linear pode ser escrito como uma matriz dos coeficientes vezes o vetor das incógnitas. O determinante dessa matriz diz se a solução é única, e a regra de Cramer a calcula.',
  concepts: [['Sistema como matriz', 'O sistema ax + by = e e cx + dy = f pode ser escrito com a matriz dos números que acompanham x e y: [[a, b], [c, d]].'], ['Regra de Cramer', 'x = Dₓ ÷ D e y = D_y ÷ D. D é o determinante da matriz; para Dₓ, troque a coluna do x pelos resultados (e, f); para D_y, troque a coluna do y.'], ['Quantas soluções', 'D diferente de zero: uma única solução. D = 0: nenhuma ou infinitas.']],
  steps: [
    ['Monte a matriz dos coeficientes e calcule D.', 'Decide se há solução única.'],
    ['Calcule Dₓ e D_y trocando colunas.', 'Numeradores de Cramer.'],
    ['Divida e confira no sistema.', 'Solução.'],
  ],
  examples: [
    ['Cramer', 'direct', 'Resolva 2x + y = 7 e x − y = 2.', ['D = −2 − 1 = −3.', 'Dₓ = −7 − 2 = −9 → x = 3.', 'D_y = 4 − 7 = −3 → y = 1.'], 'x = 3, y = 1'],
    ['Classificar', 'interpretation', 'Classifique x + 2y = 3 e 2x + 4y = 6.', ['D = 4 − 4 = 0.', 'A 2ª equação é o dobro da 1ª.'], 'Infinitas soluções'],
  ],
  mistakes: [
    ['Trocar a coluna errada em Dₓ.', 'Substitua a coluna de x.'],
    ['Usar Cramer com D = 0.', 'Divisão por zero: classifique de outra forma.'],
    ['Esquecer de conferir.', 'Substitua na equação original.'],
  ],
  summary: ['A·X = B.', 'x = Dₓ/D; y = D_y/D.', 'D = 0: sem solução única.'],
  checks: [['D de x + y = 1 e 2x + 2y = 5?', '0']],
  links: [[1, 'Determinantes.'], ['m06.t08', 'Sistemas por substituição.'], ['m17.t06', 'Interseção de retas.']],
  exercises: [
    mc('EASY', 'concept', 'determinante-zero', 'Se o determinante da matriz dos coeficientes de um sistema 2 × 2 é diferente de zero, o sistema:', 'tem solução única', [['não tem solução', 'D ≠ 0 garante solução única.'], ['tem infinitas soluções', 'Isso só pode ocorrer com D = 0.'], ['não pode ser resolvido por matrizes', 'Pode, por Cramer.']], ['D ≠ 0 → solução única.']),
    mc('EASY', 'direct', 'determinante-sistema', 'Qual o determinante da matriz dos coeficientes de 3x + 2y = 8 e x + 4y = 6?', '10', [['14', '3·4 + 2·1 = 14; o certo é subtrair.'], ['12', 'Falta subtrair 2·1.'], ['8', '8 é um termo independente.']], ['3·4 − 2·1 = 10.']),
    mc('MEDIUM', 'direct', 'cramer', 'Pela regra de Cramer, qual o valor de x em 3x + 2y = 8 e x + 4y = 6?', '2', [['1', '1 é o valor de y.'], ['20', '20 é Dₓ; divida por D = 10.'], ['0,8', 'Dₓ = 8·4 − 2·6 = 20.']], ['Dₓ = 32 − 12 = 20.', 'x = 20/10 = 2.']),
    mc('MEDIUM', 'interpretation', 'classificar', 'O sistema x + 2y = 3 e 2x + 4y = 7 é:', 'impossível (sem solução)', [['possível com solução única', 'D = 4 − 4 = 0.'], ['possível com infinitas soluções', 'A 2ª equação dobrada daria 6, não 7.'], ['possível com duas soluções', 'Sistemas lineares não têm exatamente duas soluções.']], ['D = 0.', 'Multiplicando a 1ª por 2: 2x + 4y = 6 ≠ 7.', 'Retas paralelas: impossível.']),
    mc('HARD', 'multi-step', 'cramer-completo', 'Resolva por Cramer: x + y = 10 e 2x − y = 5.', 'x = 5, y = 5', [['x = 10, y = 0', '2·10 − 0 = 20 ≠ 5.'], ['x = 3, y = 7', '2·3 − 7 = −1 ≠ 5.'], ['x = −5, y = 15', 'D = −1 − 2 = −3; Dₓ = −10 − 5 = −15.']], ['D = −3.', 'Dₓ = −15 → x = 5.', 'D_y = 5 − 20 = −15 → y = 5.']),
    mc('HARD', 'context', 'sistema-contexto', 'Um cinema vendeu 200 ingressos, inteiros a R$ 20 e meias a R$ 10, faturando R$ 3 000. Quantas meias foram vendidas?', '100', [['50', '50 meias: 150·20 + 500 = 3 500.'], ['150', '150 meias: 50·20 + 1 500 = 2 500.'], ['200', '200 meias faturariam só R$ 2 000.']], ['i + m = 200; 20i + 10m = 3 000.', 'i = 100; m = 100.']),
  ],
});

const t04 = lesson(25, 4, {
  title: 'Identidades trigonométricas básicas',
  objective: 'Usar a relação fundamental sen²x + cos²x = 1 e as definições de tg, sec, cossec e cotg para calcular valores e simplificar expressões.',
  diagnostic: ['Quanto vale sen²30° + cos²30°?', '1', '1/4 + 3/4 = 1.'],
  intro: 'Identidades são igualdades válidas para todos os ângulos. A principal vem do ciclo trigonométrico e de Pitágoras: sen²x + cos²x = 1. Com ela, conhecendo um valor, achamos os outros.',
  concepts: [['A principal', 'sen²x + cos²x = 1, para qualquer ângulo. Sabendo o seno, dá para achar o cosseno (e vice-versa).'], ['Tangente', 'tg x = sen x ÷ cos x (quando cos x não é zero).'], ['As “inversas”', 'secante = 1 ÷ cos x; cossecante = 1 ÷ sen x; cotangente = cos x ÷ sen x.'], ['Outra útil', 'Dividindo a principal por cos²x: 1 + tg²x = sec²x.'], ['Sinal', 'O quadrante onde o ângulo está diz se seno e cosseno são positivos ou negativos.']],
  steps: [
    ['Use sen²x + cos²x = 1 para achar o valor que falta.', 'Isola sen² ou cos².'],
    ['Tire a raiz e escolha o sinal pelo quadrante.', 'Evita sinal errado.'],
    ['Calcule as outras razões pelas definições.', 'tg, sec etc.'],
  ],
  examples: [
    ['Achar cosseno', 'direct', 'sen x = 3/5, x no 1º quadrante. Calcule cos x e tg x.', ['cos² = 1 − 9/25 = 16/25.', 'cos = 4/5.', 'tg = 3/4.'], 'cos x = 4/5; tg x = 3/4'],
    ['Simplificar', 'interpretation', 'Simplifique (1 − cos²x)/sen x.', ['1 − cos²x = sen²x.', 'sen²x/sen x = sen x.'], 'sen x'],
  ],
  mistakes: [
    ['Escrever sen x + cos x = 1.', 'São os quadrados que somam 1.'],
    ['Esquecer o sinal do quadrante.', 'No 2º quadrante, cos é negativo.'],
    ['Confundir sec com 1/sen.', 'sec = 1/cos; cossec = 1/sen.'],
  ],
  summary: ['sen² + cos² = 1.', 'tg = sen/cos.', 'Sinal pelo quadrante.'],
  checks: [['cos x = 0,6 (1º quadrante). sen x?', '0,8']],
  links: [['m15.t06', 'Funções seno e cosseno.'], ['m15.t05', 'Ciclo trigonométrico.'], ['m13.t07', 'Pitágoras.']],
  exercises: [
    mc('EASY', 'direct', 'fundamental', 'Se sen x = 0,6 e x está no 1º quadrante, quanto vale cos x?', '0,8', [['0,4', '1 − 0,6 = 0,4 esquece os quadrados.'], ['0,64', '0,64 é cos²x.'], ['1,6', 'Não se somam.']], ['cos² = 1 − 0,36 = 0,64.', 'cos = 0,8.']),
    mc('EASY', 'concept', 'identidade-conceito', 'A relação fundamental da trigonometria é:', 'sen²x + cos²x = 1', [['sen x + cos x = 1', 'São os quadrados.'], ['tg x = cos x/sen x', 'tg = sen/cos.'], ['sen x·cos x = 1', 'Não é uma identidade.']], ['sen² + cos² = 1.']),
    mc('MEDIUM', 'direct', 'tangente', 'Se sen x = 5/13 e x está no 1º quadrante, quanto vale tg x?', '5/12', [['12/5', '12/5 é cotg x.'], ['5/13', '5/13 é sen x.'], ['12/13', '12/13 é cos x.']], ['cos = 12/13.', 'tg = (5/13)/(12/13) = 5/12.']),
    mc('MEDIUM', 'interpretation', 'quadrante', 'Se sen x = 4/5 e x está no 2º quadrante, quanto vale cos x?', '−3/5', [['3/5', 'No 2º quadrante, o cosseno é negativo.'], ['−4/5', '−4/5 troca seno por cosseno.'], ['1/5', 'Use cos² = 1 − 16/25.']], ['cos² = 9/25.', '2º quadrante: cos = −3/5.']),
    mc('HARD', 'multi-step', 'simplificar', 'Simplifique (sen²x + cos²x)/cos²x.', 'sec²x', [['1', 'O numerador vale 1, mas ainda há o denominador.'], ['tg²x', 'Isso seria sen²x/cos²x.'], ['cos²x', 'Divida 1 por cos²x.']], ['Numerador = 1.', '1/cos²x = sec²x.']),
    mc('HARD', 'context', 'rampa-trig', 'Uma rampa tem sen α = 0,28. Qual a tangente de α (α agudo)?', '7/24', [['0,28', '0,28 é o seno.'], ['24/7', '24/7 é a cotangente.'], ['0,96', '0,96 é o cosseno.']], ['cos² = 1 − 0,0784 = 0,9216 → cos = 0,96.', 'tg = 0,28/0,96 = 7/24.']),
  ],
});

const t05 = lesson(25, 5, {
  title: 'Equações modulares',
  objective: 'Resolver equações e inequações com módulo, incluindo casos com variável dos dois lados, verificando as soluções.',
  diagnostic: ['Quais números têm módulo 6?', '6 e −6', 'Distância 6 do zero.'],
  intro: 'Equações modulares aparecem quando falamos de distância ou erro. A estratégia é abrir o módulo em casos e verificar as soluções, porque nem todas sobrevivem.',
  concepts: [['|algo| = número', 'Se o número é positivo, “algo” vale o número ou o oposto dele. Se o número é negativo, não há solução (módulo nunca é negativo).'], ['|A| = |B|', 'Então A = B ou A = −B.'], ['|A| = expressão com x', 'O lado direito precisa ser positivo ou zero. Resolva A = B e A = −B e confira cada resposta na equação original.'], ['Troca de letra', 'Como |x|² = x², a equação x² − 5|x| + 6 = 0 vira y² − 5y + 6 = 0, com y = |x| (e y não pode ser negativo).']],
  steps: [
    ['Isole o módulo.', 'Deixa a forma |A| = algo.'],
    ['Abra em casos.', 'Positivo e negativo.'],
    ['Verifique cada solução na equação original.', 'Elimina soluções falsas.'],
  ],
  examples: [
    ['Dois módulos', 'direct', 'Resolva |x − 1| = |2x + 4|.', ['x − 1 = 2x + 4 → x = −5.', 'x − 1 = −2x − 4 → x = −1.'], 'x = −5 ou x = −1'],
    ['Com verificação', 'interpretation', 'Resolva |x − 2| = 2x − 1.', ['x − 2 = 2x − 1 → x = −1 (2x − 1 = −3 < 0: descarta).', 'x − 2 = −2x + 1 → x = 1 (2·1 − 1 = 1 ≥ 0: ok).'], 'x = 1'],
  ],
  mistakes: [
    ['Não verificar soluções quando o lado direito tem x.', 'Ele precisa ser ≥ 0.'],
    ['Aceitar |A| = número negativo.', 'Não há solução.'],
    ['Esquecer y ≥ 0 na substituição y = |x|.', 'Descarte y negativo.'],
  ],
  summary: ['Abra em casos.', '|A| = |B|: A = ±B.', 'Verifique sempre.'],
  checks: [['|3x| = 12?', 'x = 4 ou x = −4']],
  links: [['m22.t02', 'Valor absoluto.'], ['m07.t02', 'Bhaskara.'], ['m06.t06', 'Equações de 1º grau.']],
  exercises: [
    mc('EASY', 'direct', 'modular-simples', 'Quais são as soluções de |x − 4| = 3?', 'x = 7 ou x = 1', [['x = 7', 'Falta o caso x − 4 = −3.'], ['x = 1 ou x = −7', 'x − 4 = 3 → x = 7.'], ['Não há solução', '3 é positivo.']], ['x − 4 = 3 → 7.', 'x − 4 = −3 → 1.']),
    mc('EASY', 'concept', 'modular-negativo', 'A equação |2x + 1| = −5:', 'não tem solução', [['tem x = −3', '|−5| = 5 ≠ −5.'], ['tem x = 2', '|5| = 5 ≠ −5.'], ['tem infinitas soluções', 'Módulo nunca é negativo.']], ['Módulo ≥ 0.']),
    mc('MEDIUM', 'direct', 'dois-modulos', 'Quais as soluções de |x + 2| = |x − 6|?', 'x = 2', [['x = 2 ou x = −2', 'O caso x + 2 = x − 6 não tem solução.'], ['x = 4', '|6| ≠ |−2|.'], ['Não há solução', 'x = 2 é equidistante de −2 e 6.']], ['x + 2 = −(x − 6) → 2x = 4 → x = 2.', 'x + 2 = x − 6: impossível.']),
    mc('MEDIUM', 'interpretation', 'verificacao', 'Qual a solução de |x − 3| = x − 5?', 'Não há solução', [['x = 4', 'x − 5 = −1 < 0: descarte.'], ['x = 3', '|0| = 0 ≠ −2.'], ['x = 8', '|5| = 5 ≠ 3.']], ['x − 3 = x − 5: impossível.', 'x − 3 = −x + 5 → x = 4, mas x − 5 = −1 < 0.']),
    mc('HARD', 'multi-step', 'substituicao', 'Quais as soluções de x² − 5|x| + 6 = 0?', 'x = ±2 ou x = ±3', [['x = 2 ou x = 3', 'Faltam os negativos: |x| = 2 dá x = ±2.'], ['x = −2 ou x = −3', 'Faltam os positivos.'], ['x = 5 ou x = 6', 'Resolva y² − 5y + 6 = 0.']], ['y = |x|: y² − 5y + 6 = 0.', 'y = 2 ou 3.', 'x = ±2 ou ±3.']),
    mc('HARD', 'context', 'erro-medida', 'Uma balança tem erro máximo de 0,3 kg: |m − 70| ≤ 0,3 para uma pessoa de 70 kg. Qual o intervalo de leituras possíveis?', '69,7 kg a 70,3 kg', [['69,3 kg a 70,3 kg', 'O erro vale 0,3 para os dois lados.'], ['70 kg a 70,3 kg', 'Também pode marcar menos.'], ['67 kg a 73 kg', 'O erro é 0,3 kg, não 3 kg.']], ['−0,3 ≤ m − 70 ≤ 0,3.', '69,7 ≤ m ≤ 70,3.']),
  ],
});

const t03 = lesson(25, 3, {
  title: 'Números complexos noções',
  objective: 'Entender a unidade imaginária i (i² = −1), escrever números na forma a + bi e fazer operações básicas.',
  diagnostic: ['Existe número real cujo quadrado é −1?', 'Não', 'Todo quadrado real é ≥ 0.'],
  intro: 'A equação x² = −1 não tem solução real. Inventou-se a unidade imaginária i, com i² = −1, criando os números complexos a + bi. Eles resolvem toda equação do 2º grau e são usados em eletricidade e engenharia.',
  concepts: [['A unidade imaginária', 'Criou-se um número i tal que i² = −1. Com ele, raiz de negativo passa a existir: √(−4) = 2i.'], ['Forma a + bi', 'Todo número complexo é escrito como a + bi: a é a parte real e b é a parte imaginária.'], ['Contas', 'Para somar, junte real com real e imaginário com imaginário. Para multiplicar, use a distributiva e troque i² por −1.'], ['Conjugado', 'O conjugado de a + bi é a − bi. Multiplicando os dois, sai um número real: a² + b².'], ['Potências de i', 'i⁰ = 1, i¹ = i, i² = −1, i³ = −i, e depois tudo se repete de 4 em 4.']],
  steps: [
    ['Escreva os números na forma a + bi.', 'Organiza as partes.'],
    ['Opere como polinômios em i.', 'Distributiva.'],
    ['Troque i² por −1 e agrupe.', 'Resultado na forma a + bi.'],
  ],
  examples: [
    ['Produto', 'direct', 'Calcule (2 + 3i)(1 − i).', ['2 − 2i + 3i − 3i².', '= 2 + i + 3 = 5 + i.'], '5 + i'],
    ['Equação', 'interpretation', 'Resolva x² + 4 = 0.', ['x² = −4.', 'x = ±2i.'], 'x = 2i ou x = −2i'],
  ],
  mistakes: [
    ['Achar que i² = 1.', 'i² = −1.'],
    ['Somar parte real com imaginária.', '3 + 2i não vira 5i.'],
    ['Esquecer de trocar i² no produto.', 'Sempre substitua i² = −1.'],
  ],
  summary: ['i² = −1.', 'z = a + bi.', 'Potências de i repetem a cada 4.'],
  checks: [['i³?', '−i']],
  links: [['m07.t02', 'Bhaskara com Δ < 0.'], ['m01.t14', 'Conjuntos numéricos.'], [4, 'Trigonometria (forma polar, aprofundamento).']],
  exercises: [
    mc('EASY', 'direct', 'soma-complexos', 'Quanto é (3 + 2i) + (1 − 5i)?', '4 − 3i', [['4 + 7i', '2i + (−5i) = −3i.'], ['−3i', 'Some as partes reais também: 3 + 1 = 4.'], ['3 − 10i', 'Não se multiplicam as partes.']], ['Real: 4.', 'Imaginária: −3.']),
    mc('EASY', 'concept', 'unidade-imaginaria', 'A unidade imaginária i é definida por:', 'i² = −1', [['i = −1', 'É o quadrado de i que vale −1.'], ['i² = 1', 'i² = −1.'], ['i = √1', '√1 = 1.']], ['i² = −1.']),
    mc('MEDIUM', 'direct', 'produto-complexos', 'Quanto é (1 + 2i)(3 − i)?', '5 + 5i', [['1 + 5i', 'Troque −2i² por +2: 3 + 2 = 5.'], ['3 − 2i', 'Use a distributiva completa.'], ['5 − 5i', '−i + 6i = +5i.']], ['3 − i + 6i − 2i².', '= 3 + 5i + 2 = 5 + 5i.']),
    mc('MEDIUM', 'interpretation', 'equacao-complexa', 'Quais as soluções de x² − 2x + 5 = 0?', '1 + 2i e 1 − 2i', [['Não há solução', 'Não há solução real, mas há complexas.'], ['1 e −5', '1·(−5) ≠ 5 e a soma não é 2.'], ['2 + i e 2 − i', 'A soma das raízes é 2: 1 + 1.']], ['Δ = 4 − 20 = −16.', 'x = (2 ± 4i)/2 = 1 ± 2i.']),
    mc('HARD', 'multi-step', 'potencia-i', 'Quanto vale i²⁰²⁶?', '−1', [['1', '2 026 ÷ 4 deixa resto 2: i².'], ['i', 'Resto 1 daria i.'], ['−i', 'Resto 3 daria −i.']], ['2 026 = 4·506 + 2.', 'i²⁰²⁶ = i² = −1.']),
    mc('HARD', 'context', 'conjugado', 'Qual o produto de z = 3 + 4i pelo seu conjugado?', '25', [['9 − 16i²', 'Simplifique: −16i² = +16.'], ['7', '3 + 4 não é o produto.'], ['−7', '9 − 16 esqueceu que i² = −1.']], ['(3 + 4i)(3 − 4i) = 9 − 16i².', '= 9 + 16 = 25.']),
  ],
});

const t06 = lesson(25, 6, {
  title: 'Cônicas em nível interpretativo',
  objective: 'Reconhecer circunferência, elipse, parábola e hipérbole por suas equações e propriedades e identificar aplicações.',
  diagnostic: ['Cortando um cone com um plano inclinado, que figura aparece?', 'Uma elipse', 'Cortes de cone geram as cônicas.'],
  intro: 'Cônicas são as curvas obtidas cortando um cone com um plano: circunferência, elipse, parábola e hipérbole. Aparecem em órbitas de planetas, antenas parabólicas, faróis e navegação.',
  concepts: [['Circunferência', '(x − a)² + (y − b)² = r²: todos os pontos à mesma distância do centro.'], ['Elipse', 'x²/a² + y²/b² = 1: uma “circunferência achatada”. A soma das distâncias até dois pontos fixos (os focos) é sempre a mesma. É a forma das órbitas dos planetas.'], ['Parábola', 'y = ax²: cada ponto está à mesma distância de um ponto (o foco) e de uma reta (a diretriz). Por isso antenas parabólicas concentram o sinal no foco.'], ['Hipérbole', 'x²/a² − y²/b² = 1: duas curvas abertas. A diferença das distâncias até os dois focos é sempre a mesma.']],
  steps: [
    ['Veja quais variáveis aparecem ao quadrado.', 'Só uma: parábola. Duas: as outras.'],
    ['Observe os sinais e coeficientes.', 'Soma com coeficientes iguais: circunferência; diferentes: elipse; diferença: hipérbole.'],
    ['Relacione à propriedade geométrica ou à aplicação.', 'Interpretação.'],
  ],
  examples: [
    ['Identificar', 'direct', 'Que cônica é x²/25 + y²/9 = 1?', ['Soma de quadrados com denominadores diferentes.'], 'Elipse'],
    ['Aplicação', 'interpretation', 'Por que antenas têm forma parabólica?', ['Sinais paralelos ao eixo refletem para o foco.'], 'Concentram os sinais no foco'],
  ],
  mistakes: [
    ['Chamar toda curva fechada de circunferência.', 'Elipse é "achatada".'],
    ['Confundir elipse e hipérbole.', 'Elipse: soma (+); hipérbole: diferença (−).'],
    ['Achar que a parábola tem dois quadrados.', 'Só uma variável ao quadrado.'],
  ],
  summary: ['Circunferência: x² + y² com mesmo coeficiente.', 'Elipse: soma, coeficientes diferentes.', 'Parábola: um quadrado.', 'Hipérbole: diferença.'],
  checks: [['x² − y² = 1 é que cônica?', 'Hipérbole']],
  links: [['m17.t07', 'Circunferência no plano.'], ['m10.t01', 'Parábola.'], ['m16.t07', 'Seções de sólidos.']],
  exercises: [
    mc('EASY', 'direct', 'identificar-parabola', 'Que cônica é representada por y = 3x²?', 'Parábola', [['Elipse', 'Só x aparece ao quadrado.'], ['Hipérbole', 'Não há diferença de quadrados.'], ['Circunferência', 'Faltaria y².']], ['Uma variável ao quadrado: parábola.']),
    mc('EASY', 'concept', 'elipse-aplicacao', 'A órbita da Terra em torno do Sol tem a forma aproximada de:', 'uma elipse', [['uma parábola', 'A parábola é aberta; a órbita é fechada.'], ['uma hipérbole', 'Hipérbole é aberta.'], ['um quadrado', 'Órbitas são curvas.']], ['Órbitas fechadas: elipses.']),
    mc('MEDIUM', 'direct', 'identificar-elipse', 'Que cônica é 4x² + 9y² = 36?', 'Elipse', [['Circunferência', 'Os coeficientes de x² e y² são diferentes.'], ['Hipérbole', 'Os termos se somam.'], ['Parábola', 'As duas variáveis estão ao quadrado.']], ['Dividindo por 36: x²/9 + y²/4 = 1.']),
    mc('MEDIUM', 'interpretation', 'hipérbole', 'Que cônica é x²/16 − y²/9 = 1?', 'Hipérbole', [['Elipse', 'Há uma diferença, não uma soma.'], ['Circunferência', 'Haveria soma com coeficientes iguais.'], ['Parábola', 'As duas variáveis estão ao quadrado.']], ['Diferença de quadrados: hipérbole.']),
    mc('HARD', 'multi-step', 'elipse-eixos', 'Na elipse x²/25 + y²/9 = 1, qual a medida do eixo maior?', '10', [['5', '5 é o semieixo; o eixo é 2·5.'], ['6', '6 é o eixo menor (2·3).'], ['25', '25 é a².']], ['a² = 25 → a = 5.', 'Eixo maior: 2a = 10.']),
    mc('HARD', 'context', 'farol', 'Nos faróis de carro, a lâmpada fica no foco de um espelho parabólico. Por quê?', 'A luz que sai do foco reflete paralela ao eixo, formando um feixe', [['Para espalhar a luz em todas as direções', 'A parábola concentra em um feixe.'], ['Porque o foco é o ponto mais frio', 'A razão é óptica.'], ['Para a luz voltar à lâmpada', 'Ela sai paralela ao eixo.']], ['Propriedade refletora da parábola.']),
  ],
});

const t07 = lesson(25, 7, {
  title: 'Raciocínio lógico (proposições e conectivos)',
  objective: 'Identificar proposições, usar conectivos (não, e, ou, se… então) com tabelas-verdade e negar proposições corretamente.',
  diagnostic: ['"Está chovendo e faz frio" é verdade se só estiver chovendo?', 'Não', 'O "e" exige as duas partes verdadeiras.'],
  intro: 'A lógica organiza o raciocínio: diz quando uma frase composta é verdadeira a partir das partes. É a base de provas matemáticas, programação e questões de concursos.',
  concepts: [['Proposição', 'É uma frase que afirma algo e pode ser verdadeira (V) ou falsa (F). “2 + 2 = 5” é proposição (falsa). Perguntas e ordens não são.'], ['Conectivos', 'Juntam proposições: “não” (~p), “e” (p ∧ q), “ou” (p ∨ q) e “se… então” (p → q).'], ['Quando é verdade', '“p e q” só é V se as duas forem V. “p ou q” só é F se as duas forem F. “se p então q” só é F quando p é V e q é F (a promessa foi quebrada).'], ['Negar frases compostas', 'Negar “p e q” dá “não p ou não q”. Negar “p ou q” dá “não p e não q”. Negar “se p então q” dá “p e não q”.'], ['Negar “todo”', 'O contrário de “todo A é B” é “algum A não é B” (e não “nenhum A é B”).']],
  steps: [
    ['Separe as proposições simples.', 'Dê nomes: p, q.'],
    ['Identifique o conectivo principal.', 'Define a regra.'],
    ['Aplique a tabela-verdade ou a regra de negação.', 'Conclusão.'],
  ],
  examples: [
    ['Condicional', 'direct', '"Se chover, levo guarda-chuva." Choveu e não levei. A frase foi verdadeira?', ['p V, q F.', 'p → q é F.'], 'Falsa'],
    ['Negação', 'interpretation', 'Negue "Todos os alunos passaram".', ['Basta um não ter passado.'], '"Algum aluno não passou"'],
  ],
  mistakes: [
    ['Negar "todos passaram" com "nenhum passou".', 'A negação é "algum não passou".'],
    ['Achar que p → q falso quando p é falso.', 'Com p falso, a condicional é verdadeira.'],
    ['Negar "p e q" com "não p e não q".', 'É "não p ou não q".'],
  ],
  summary: ['∧: só V com tudo V.', '∨: só F com tudo F.', '→: só F com V → F.', '~(todo) = algum não.'],
  checks: [['p V e q F. p ∨ q?', 'V']],
  links: [['m01.t15', 'Conjuntos e Venn.'], ['m20.t04', 'União e interseção.'], ['m24.t07', 'Raciocínio em problemas.']],
  exercises: [
    mc('EASY', 'concept', 'proposicao', 'Qual das frases é uma proposição?', '"Brasília é a capital do Brasil."', [['"Que horas são?"', 'Perguntas não são V nem F.'], ['"Feche a porta."', 'Ordens não são V nem F.'], ['"Que dia lindo!"', 'Exclamações não são V nem F.']], ['Declarativa com valor V ou F.']),
    mc('EASY', 'direct', 'conjuncao', 'p: "2 + 2 = 4" (V). q: "3 é par" (F). Qual o valor de p ∧ q?', 'Falso', [['Verdadeiro', 'O "e" exige as duas verdadeiras.'], ['Depende', 'Os valores de p e q estão dados.'], ['Não é uma proposição', 'É uma proposição composta.']], ['V ∧ F = F.']),
    mc('MEDIUM', 'direct', 'condicional', 'p é falsa e q é falsa. Qual o valor de p → q?', 'Verdadeiro', [['Falso', 'A condicional só é falsa com V → F.'], ['Indefinido', 'A tabela define: F → F é V.'], ['Igual a p ∧ q', 'p ∧ q seria F.']], ['F → F = V.']),
    mc('MEDIUM', 'interpretation', 'negacao-e', 'Qual a negação de "João estuda e trabalha"?', '"João não estuda ou não trabalha"', [['"João não estuda e não trabalha"', '~(p ∧ q) = ~p ∨ ~q.'], ['"João estuda ou trabalha"', 'Isso não nega a frase.'], ['"João não estuda e trabalha"', 'Basta uma das partes falhar.']], ['~(p ∧ q) = ~p ∨ ~q.']),
    mc('HARD', 'multi-step', 'negacao-condicional', 'Qual a negação de "Se estudo, então passo"?', '"Estudo e não passo"', [['"Se não estudo, então não passo"', 'Essa é a inversa, não a negação.'], ['"Não estudo e passo"', '~(p → q) = p ∧ ~q.'], ['"Se passo, então estudo"', 'Essa é a recíproca.']], ['~(p → q) = p ∧ ~q.']),
    mc('HARD', 'context', 'negacao-todo', 'Um gerente diz: "Todos os produtos foram entregues no prazo." Qual frase prova que ele está errado?', '"Pelo menos um produto não foi entregue no prazo"', [['"Nenhum produto foi entregue no prazo"', 'Não é preciso que todos falhem; basta um.'], ['"Alguns produtos foram entregues no prazo"', 'Isso é compatível com a frase.'], ['"Todos os produtos foram entregues fora do prazo"', 'Basta um atraso para negar.']], ['~(todo) = algum não.']),
  ],
});

export const M25_LESSONS = byId([t01, t02, t04, t05, t03, t06, t07]);
