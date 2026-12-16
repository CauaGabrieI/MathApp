// Módulo 15 · Trigonometria
import {lesson, mc, num, byId} from './authoring.mjs';

const t01 = lesson(15, 1, {
  title: 'Seno, cosseno e tangente no triângulo retângulo',
  objective: 'Definir seno, cosseno e tangente de um ângulo agudo como razões entre lados do triângulo retângulo e usá-los para calcular medidas.',
  diagnostic: ['Num triângulo retângulo de catetos 3 e 4 e hipotenusa 5, qual a razão cateto oposto/hipotenusa para o ângulo oposto ao lado 3?', '3/5', 'Oposto 3, hipotenusa 5.'],
  intro: 'Triângulos retângulos com os mesmos ângulos são semelhantes, então as razões entre seus lados só dependem do ângulo. Essas razões têm nome: seno, cosseno e tangente. Com elas medimos alturas e distâncias sem chegar perto.',
  concepts: [['Os lados, vistos de um ângulo', 'Escolha um ângulo agudo θ do triângulo retângulo. O cateto oposto fica de frente para ele; o cateto adjacente encosta nele; a hipotenusa é o maior lado.'], ['Seno', 'sen θ = cateto oposto ÷ hipotenusa.'], ['Cosseno e tangente', 'cos θ = cateto adjacente ÷ hipotenusa. tg θ = cateto oposto ÷ cateto adjacente. Para lembrar: “SOH CAH TOA” (Seno = Oposto/Hipotenusa, Cosseno = Adjacente/Hipotenusa, Tangente = Oposto/Adjacente).'], ['Relação fundamental', 'sen²θ + cos²θ = 1, para qualquer ângulo. Ela vem do Teorema de Pitágoras.']],
  steps: [
    ['Marque o ângulo θ e identifique oposto, adjacente e hipotenusa.', 'Os nomes dependem do ângulo escolhido.'],
    ['Escolha a razão que liga o dado conhecido ao lado procurado.', 'Ex.: sabe a hipotenusa e quer o oposto → seno.'],
    ['Monte a equação e resolva.', 'Multiplique ou divida pelo valor da razão.'],
  ],
  examples: [
    ['Razões', 'direct', 'Num triângulo retângulo com catetos 5 e 12 e hipotenusa 13, calcule sen, cos e tg do ângulo oposto ao 5.', ['sen = 5/13.', 'cos = 12/13.', 'tg = 5/12.'], '5/13, 12/13 e 5/12'],
    ['Rampa', 'context', 'Uma rampa de 10 m forma ângulo θ com o chão, com sen θ = 0,1. Que altura ela vence?', ['sen θ = altura/rampa.', 'altura = 10·0,1 = 1.'], '1 m'],
  ],
  mistakes: [
    ['Trocar oposto e adjacente.', 'Oposto fica "de frente" para o ângulo; adjacente encosta nele.'],
    ['Usar a hipotenusa na tangente.', 'tg = oposto/adjacente.'],
    ['Achar que seno pode valer 2.', 'Num triângulo retângulo, seno e cosseno ficam entre 0 e 1.'],
  ],
  summary: ['sen = oposto/hipotenusa.', 'cos = adjacente/hipotenusa.', 'tg = oposto/adjacente.', 'sen² + cos² = 1.'],
  checks: [['Catetos 8 e 6, hipotenusa 10: cos do ângulo oposto ao 8?', '0,6']],
  links: [['m13.t07', 'Pitágoras completa os lados.'], ['m13.t05', 'Semelhança justifica as razões.'], [2, 'Ângulos notáveis têm valores exatos.']],
  exercises: [
    mc('EASY', 'direct', 'razoes-trig', 'Num triângulo retângulo de catetos 8 e 15 e hipotenusa 17, qual o seno do ângulo oposto ao cateto 8?', '8/17', [['15/17', '15/17 é o cosseno desse ângulo.'], ['8/15', '8/15 é a tangente.'], ['17/8', 'Seno é oposto/hipotenusa, não o inverso.']], ['sen = oposto/hipotenusa = 8/17.']),
    mc('EASY', 'concept', 'definicao-tangente', 'A tangente de um ângulo agudo do triângulo retângulo é:', 'cateto oposto ÷ cateto adjacente', [['cateto oposto ÷ hipotenusa', 'Isso é o seno.'], ['cateto adjacente ÷ hipotenusa', 'Isso é o cosseno.'], ['hipotenusa ÷ cateto oposto', 'Isso é o inverso do seno.']], ['tg θ = oposto/adjacente.']),
    mc('MEDIUM', 'direct', 'calcular-lado', 'A hipotenusa mede 20 cm e o cosseno do ângulo θ é 0,8. Quanto mede o cateto adjacente a θ?', '16 cm', [['25 cm', 'Multiplique: 20·0,8.'], ['12 cm', '12 é o cateto oposto.'], ['4 cm', '20 − 16 não é um lado.']], ['cos θ = adj/hip.', 'adj = 20·0,8 = 16.']),
    mc('MEDIUM', 'interpretation', 'relacao-fundamental', 'Se sen θ = 0,6 (θ agudo), quanto vale cos θ?', '0,8', [['0,4', 'sen² + cos² = 1, não sen + cos = 1.'], ['0,64', '0,64 é cos²θ.'], ['1,6', 'cos θ < 1 no triângulo retângulo.']], ['cos²θ = 1 − 0,36 = 0,64.', 'cos θ = 0,8.']),
    mc('HARD', 'context', 'tangente-altura', 'Do chão, a 30 m de uma árvore, vê-se o topo sob um ângulo cuja tangente é 0,4. Qual a altura da árvore?', '12 m', [['75 m', 'tg = altura/distância → altura = 30·0,4.'], ['30,4 m', 'Não se soma a tangente.'], ['7,5 m', 'Multiplique, não divida.']], ['tg θ = h/30.', 'h = 30·0,4 = 12.']),
    mc('HARD', 'multi-step', 'trig-completo', 'Num triângulo retângulo, tg θ = 3/4 e a hipotenusa mede 25. Qual o perímetro?', '60', [['32', 'Lados: 15, 20 e 25.'], ['35', '15 + 20 = 35; falta a hipotenusa.'], ['100', 'Os lados são 3k, 4k e 5k com k = 5.']], ['tg = 3/4 → lados 3k, 4k, 5k.', '5k = 25 → k = 5.', 'Perímetro: 15 + 20 + 25 = 60.']),
  ],
});

const t02 = lesson(15, 2, {
  title: 'Ângulos notáveis',
  objective: 'Memorizar e usar os valores de seno, cosseno e tangente de 30°, 45° e 60°.',
  diagnostic: ['Quanto vale sen 30°?', '1/2', 'Metade de um triângulo equilátero.'],
  intro: 'Três ângulos aparecem o tempo todo: 30°, 45° e 60°. Seus valores vêm do quadrado (cortado pela diagonal) e do triângulo equilátero (cortado pela altura), e vale tê-los de cor.',
  concepts: [['30°', 'sen 30° = 1/2; cos 30° = √3/2; tg 30° = √3/3.'], ['45°', 'sen 45° = cos 45° = √2/2; tg 45° = 1. (É a metade de um quadrado.)'], ['60°', 'sen 60° = √3/2; cos 60° = 1/2; tg 60° = √3. (Vem da metade de um triângulo equilátero.)'], ['A troca entre 30° e 60°', 'O seno de um é o cosseno do outro, porque 30° + 60° = 90°. Em geral, sen θ = cos(90° − θ).']],
  steps: [
    ['Reconheça o ângulo notável.', 'Os valores são exatos.'],
    ['Escolha a razão adequada aos lados.', 'Como no triângulo retângulo.'],
    ['Racionalize se aparecer raiz no denominador.', 'Deixa a resposta na forma usual.'],
  ],
  examples: [
    ['Usando 30°', 'direct', 'Uma escada de 6 m forma 60° com o chão. A que altura toca a parede?', ['sen 60° = h/6.', 'h = 6·√3/2 = 3√3 ≈ 5,2 m.'], '3√3 m'],
    ['Quadrado', 'interpretation', 'A diagonal de um quadrado mede 10. Quanto mede o lado?', ['O ângulo entre lado e diagonal é 45°.', 'lado = 10·cos 45° = 5√2.'], '5√2'],
  ],
  mistakes: [
    ['Trocar sen 30° e sen 60°.', 'sen 30° = 1/2 (menor ângulo, menor seno).'],
    ['Achar tg 45° = √2/2.', 'tg 45° = 1 (catetos iguais).'],
    ['Esquecer que o cosseno diminui quando o ângulo aumenta.', 'cos 30° > cos 60°.'],
  ],
  summary: ['sen: 1/2, √2/2, √3/2.', 'cos: √3/2, √2/2, 1/2.', 'tg: √3/3, 1, √3.', 'sen θ = cos(90° − θ).'],
  checks: [['cos 60°?', '1/2'], ['tg 60°?', '√3']],
  links: [[1, 'Definições das razões.'], ['m14.t04', 'Triângulo equilátero.'], [5, 'No ciclo, os ângulos notáveis se repetem.']],
  exercises: [
    mc('EASY', 'direct', 'notaveis', 'Quanto vale cos 60°?', '1/2', [['√3/2', '√3/2 é cos 30°.'], ['√2/2', '√2/2 é cos 45°.'], ['√3', '√3 é tg 60°.']], ['cos 60° = 1/2.']),
    mc('EASY', 'concept', 'complementares', 'Qual igualdade é verdadeira?', 'sen 30° = cos 60°', [['sen 30° = sen 60°', '1/2 ≠ √3/2.'], ['tg 30° = tg 60°', '√3/3 ≠ √3.'], ['cos 30° = cos 60°', '√3/2 ≠ 1/2.']], ['Complementares: sen θ = cos(90° − θ).']),
    mc('MEDIUM', 'direct', 'notavel-lado', 'Num triângulo retângulo, a hipotenusa mede 12 e um ângulo agudo 30°. Quanto mede o cateto oposto a esse ângulo?', '6', [['6√3', '6√3 é o cateto adjacente.'], ['24', 'sen 30° = 1/2: 12·1/2.'], ['4√3', '4√3 = 12·tg 30°; use o seno.']], ['oposto = 12·sen 30° = 6.']),
    mc('MEDIUM', 'interpretation', 'notavel-tangente', 'Uma rampa sobe 2 m numa distância horizontal de 2 m. Que ângulo ela faz com o chão?', '45°', [['30°', 'tg = 2/2 = 1.'], ['60°', 'tg 60° = √3 ≈ 1,73.'], ['90°', 'Seria uma parede vertical.']], ['tg θ = 1 → θ = 45°.']),
    mc('HARD', 'multi-step', 'notaveis-expressao', 'Calcule sen 30° + cos 60° + tg 45°.', '2', [['3/2', '1/2 + 1/2 = 1; mais tg 45° = 1.'], ['1', 'Some também tg 45° = 1.'], ['√3', 'Nenhum dos termos tem √3.']], ['1/2 + 1/2 + 1 = 2.']),
    mc('HARD', 'context', 'notavel-contexto', 'Um avião decola com ângulo de 30° com a pista e voa 2 km em linha reta. A que altura está?', '1 km', [['√3 km', '√3 ≈ 1,73 km é a distância horizontal.'], ['2 km', '2 km é o trajeto inclinado.'], ['4 km', 'h = 2·sen 30° = 1.']], ['h = 2·sen 30°.', '= 1 km.']),
  ],
});

const t03 = lesson(15, 3, {
  title: 'Lei dos senos',
  objective: 'Aplicar a lei dos senos, a/sen A = b/sen B = c/sen C = 2R, em triângulos quaisquer.',
  diagnostic: ['Num triângulo, ao maior ângulo se opõe qual lado?', 'O maior lado', 'Lado e ângulo opostos crescem juntos.'],
  intro: 'Fora do triângulo retângulo, seno e cosseno ainda servem. A lei dos senos diz que cada lado dividido pelo seno do ângulo oposto dá sempre o mesmo valor.',
  concepts: [['Para qualquer triângulo', 'Em qualquer triângulo (não só no retângulo), cada lado dividido pelo seno do ângulo de frente para ele dá o mesmo número: a/sen A = b/sen B = c/sen C.'], ['O número comum', 'Esse número é o diâmetro (2R) da circunferência que passa pelos três vértices.'], ['Quando usar', 'Quando você conhece um lado e o ângulo de frente para ele, e mais um lado ou um ângulo.'], ['Seno de ângulo obtuso', 'sen(180° − θ) = sen θ. Ex.: sen 120° = sen 60°.']],
  steps: [
    ['Ache um par completo (lado e ângulo oposto).', 'É a "chave" da proporção.'],
    ['Escreva a proporção com o que se quer.', 'Lado sobre seno do oposto.'],
    ['Use a soma 180° para achar ângulos que faltam.', 'Às vezes o ângulo oposto não é dado diretamente.'],
  ],
  examples: [
    ['Achando um lado', 'direct', 'Num triângulo, A = 30°, B = 45° e a = 10. Quanto mede b?', ['10/sen 30° = b/sen 45°.', '10/(1/2) = 20 → b = 20·√2/2 = 10√2.'], '10√2'],
    ['Raio da circunscrita', 'interpretation', 'Um lado de 6 cm se opõe a um ângulo de 30°. Qual o raio da circunferência circunscrita?', ['2R = 6/sen 30° = 12.', 'R = 6.'], '6 cm'],
  ],
  mistakes: [
    ['Usar lado e ângulo que não são opostos.', 'Cada lado vai com o seno do ângulo à sua frente.'],
    ['Esquecer que 2R, e não R, é a razão.', 'a/sen A = 2R.'],
    ['Achar que sen 150° = −1/2.', 'sen 150° = sen 30° = 1/2.'],
  ],
  summary: ['a/sen A = b/sen B = c/sen C = 2R.', 'Use com um par lado–ângulo oposto.', 'Ângulos somam 180°.'],
  checks: [['a = 8, A = 30°. Quanto vale 2R?', '16']],
  links: [[2, 'Valores notáveis.'], [4, 'A lei dos cossenos completa os casos.'], ['m14.t07', 'Circunferência circunscrita.']],
  exercises: [
    mc('EASY', 'concept', 'lei-senos', 'A lei dos senos relaciona cada lado com:', 'o seno do ângulo oposto a ele', [['o seno do ângulo adjacente', 'Usa-se o ângulo oposto.'], ['o cosseno do ângulo oposto', 'É a lei dos senos.'], ['o perímetro', 'A razão é lado/seno do oposto.']], ['a/sen A = b/sen B = c/sen C.']),
    mc('EASY', 'direct', 'lei-senos-lado', 'Num triângulo, A = 30°, B = 90° e a = 5. Quanto mede b?', '10', [['5', 'b/sen 90° = 5/sen 30° = 10.'], ['2,5', 'Divida 5 por 1/2, não multiplique.'], ['5√3', '5√3 é o outro cateto.']], ['5/(1/2) = 10 = b/1.']),
    mc('MEDIUM', 'direct', 'lei-senos-lado', 'Num triângulo, B = 60°, C = 45° e c = 4√2. Quanto mede b?', '4√3', [['4√2', 'Calcule: 4√2/sen 45° = 8; b = 8·sen 60°.'], ['8', '8 é 2R.'], ['2√6', 'b = 8·√3/2 = 4√3.']], ['c/sen C = 4√2/(√2/2) = 8.', 'b = 8·sen 60° = 4√3.']),
    mc('MEDIUM', 'interpretation', 'raio-circunscrita', 'Num triângulo, um lado de 10 cm se opõe a um ângulo de 150°. Qual o raio da circunferência circunscrita?', '10 cm', [['5 cm', '2R = 10/sen 150° = 10/0,5 = 20.'], ['20 cm', '20 é o diâmetro, 2R.'], ['Não existe', 'Todo triângulo tem circunferência circunscrita.']], ['sen 150° = 1/2.', '2R = 20 → R = 10.']),
    mc('HARD', 'multi-step', 'lei-senos-angulo-faltante', 'Num triângulo, A = 75°, B = 45° e o lado c mede 6. Quanto mede a? (sen 75° ≈ 0,97; sen 60° ≈ 0,87)', '≈ 6,7', [['≈ 4,9', 'C = 60°; a = 6·sen 75°/sen 60°.'], ['≈ 5,4', 'Use o par c ↔ C = 60°.'], ['≈ 8,2', 'Divida por sen 60°, não por sen 45°.']], ['C = 180 − 75 − 45 = 60°.', 'a = 6·0,97/0,87 ≈ 6,7.']),
    mc('HARD', 'context', 'lei-senos-contexto', 'Dois observadores A e B, a 100 m um do outro, veem um balão C. O ângulo em A é 60° e em B é 75°. Qual a distância de A ao balão? (sen 75° ≈ 0,97; sen 45° ≈ 0,71)', '≈ 137 m', [['≈ 122 m', '≈ 122 m é a distância de B, com sen 60°.'], ['≈ 73 m', 'Divida por sen 45°, não multiplique.'], ['100 m', 'AC se opõe ao ângulo B (75°), não ao ângulo C.']], ['C = 45°.', 'AC/sen 75° = 100/sen 45°.', 'AC ≈ 100·0,97/0,71 ≈ 137.']),
  ],
});

const t04 = lesson(15, 4, {
  title: 'Lei dos cossenos',
  objective: 'Aplicar a² = b² + c² − 2bc·cos A para achar lados e ângulos de triângulos quaisquer.',
  diagnostic: ['Se o ângulo entre dois lados for 90°, a que fórmula a lei dos cossenos se reduz?', 'Pitágoras', 'cos 90° = 0.'],
  intro: 'Se você conhece dois lados e o ângulo entre eles, ou os três lados, a lei dos cossenos resolve o triângulo. É um Pitágoras "corrigido" para qualquer ângulo.',
  concepts: [['A fórmula', 'a² = b² + c² − 2 · b · c · cos A, onde A é o ângulo entre os lados b e c (de frente para o lado a). É um “Pitágoras com correção”.'], ['Quando usar', 'Sabe dois lados e o ângulo entre eles? Ache o terceiro lado. Sabe os três lados? Ache os ângulos.'], ['Ângulo obtuso', 'O cosseno de um ângulo obtuso é negativo (cos 120° = −1/2). Aí o termo “− 2bc · cos A” acaba somando, e o lado fica maior.']],
  steps: [
    ['Identifique o ângulo entre os dois lados conhecidos.', 'A fórmula usa exatamente esse ângulo.'],
    ['Substitua com cuidado no sinal do cosseno.', 'Ângulo obtuso muda o sinal.'],
    ['Tire a raiz (para lado) ou isole o cos (para ângulo).', 'Termina o cálculo.'],
  ],
  examples: [
    ['Terceiro lado', 'direct', 'Dois lados medem 5 e 8, com ângulo de 60° entre eles. Quanto mede o terceiro?', ['a² = 25 + 64 − 2·5·8·(1/2).', '= 89 − 40 = 49.', 'a = 7.'], '7'],
    ['Ângulo pelos lados', 'interpretation', 'Um triângulo tem lados 3, 5 e 7. Quanto mede o maior ângulo?', ['49 = 9 + 25 − 30·cos θ.', 'cos θ = −15/30 = −1/2.', 'θ = 120°.'], '120°'],
  ],
  mistakes: [
    ['Usar um ângulo que não fica entre os dois lados.', 'O ângulo é o oposto ao lado procurado.'],
    ['Esquecer o sinal negativo do cos de obtuso.', 'cos 120° = −1/2: o termo vira +bc.'],
    ['Fazer (b + c)² em vez de b² + c².', 'São quadrados separados.'],
  ],
  summary: ['a² = b² + c² − 2bc·cos A.', 'cos 90° = 0 → Pitágoras.', 'Obtuso: cos < 0.'],
  checks: [['Lados 3 e 4 com ângulo de 90°: terceiro lado?', '5']],
  links: [[3, 'Lei dos senos.'], ['m13.t07', 'Pitágoras é o caso de 90°.'], ['m17.t01', 'Distâncias no plano.']],
  exercises: [
    mc('EASY', 'concept', 'lei-cossenos', 'Na fórmula a² = b² + c² − 2bc·cos A, o ângulo A é:', 'o ângulo entre os lados b e c', [['o ângulo entre a e b', 'A é oposto ao lado a.'], ['sempre 90°', 'Vale para qualquer ângulo.'], ['o maior ângulo', 'É o ângulo oposto ao lado a.']], ['A fica entre b e c, oposto a a.']),
    mc('EASY', 'direct', 'lei-cossenos-lado', 'Dois lados medem 3 e 8 com ângulo de 60° entre eles. Quanto mede o terceiro lado?', '7', [['√73', 'Faltou subtrair 2·3·8·cos 60° = 24.'], ['5', '9 + 64 − 24 = 49.'], ['11', 'Não se somam os lados.']], ['a² = 9 + 64 − 24 = 49.', 'a = 7.']),
    mc('MEDIUM', 'direct', 'lei-cossenos-obtuso', 'Dois lados medem 4 e 6 com ângulo de 120° entre eles. Quanto mede o terceiro lado?', '2√19', [['2√7', 'cos 120° é negativo: o termo soma 24.'], ['10', 'Não se somam os lados.'], ['√52', '16 + 36 + 24 = 76 = 4·19.']], ['a² = 16 + 36 − 2·4·6·(−1/2) = 76.', 'a = √76 = 2√19.']),
    mc('MEDIUM', 'interpretation', 'lei-cossenos-angulo', 'Um triângulo tem lados 5, 7 e 8. Quanto mede o ângulo oposto ao lado 7?', '60°', [['90°', '5² + 8² = 89 ≠ 49.'], ['120°', 'cos θ = (25 + 64 − 49)/80 = 1/2.'], ['45°', 'cos θ = 1/2 → 60°.']], ['49 = 25 + 64 − 80 cos θ.', 'cos θ = 40/80 = 1/2.', 'θ = 60°.']),
    mc('HARD', 'multi-step', 'classificar-cossenos', 'Um triângulo tem lados 6, 8 e 11. Pelo sinal do cosseno do maior ângulo, ele é:', 'obtusângulo', [['acutângulo', '121 > 36 + 64 = 100: cos negativo.'], ['retângulo', 'Seria se 11² = 100.'], ['equilátero', 'Os lados são diferentes.']], ['cos θ = (36 + 64 − 121)/96 < 0.', 'Ângulo obtuso.']),
    mc('HARD', 'context', 'lei-cossenos-contexto', 'Dois barcos saem do mesmo porto: um navega 30 km e o outro 50 km, em rotas que formam 120°. Qual a distância entre eles?', '70 km', [['80 km', 'Isso seria com as rotas opostas (180°).'], ['√1 900 km', 'cos 120° é negativo: soma 1 500.'], ['40 km', 'd² = 900 + 2 500 + 1 500 = 4 900.']], ['d² = 30² + 50² − 2·30·50·(−1/2).', '= 4 900 → d = 70.']),
  ],
});

const t07 = lesson(15, 7, {
  title: 'Graus e radianos',
  objective: 'Converter ângulos entre graus e radianos e entender o radiano como razão entre arco e raio.',
  diagnostic: ['Quantos graus tem meia volta?', '180°', 'Uma volta tem 360°.'],
  intro: 'O grau divide a volta em 360 partes, uma escolha antiga. O radiano mede o ângulo pelo arco: quantos raios cabem no arco. Ele é a unidade natural das funções trigonométricas.',
  concepts: [['Radiano', 'É outra forma de medir ângulos: 1 radiano é o ângulo cujo arco tem o mesmo comprimento do raio. Em geral, ângulo em radianos = arco ÷ raio.'], ['A volta', 'Uma volta inteira, 360°, é 2π radianos. Meia volta, 180°, é π radianos.'], ['Converter', 'De graus para radianos, multiplique por π/180. De radianos para graus, multiplique por 180/π. Ex.: 90° = π/2 rad.'], ['Comprimento do arco', 'Com o ângulo em radianos, arco = ângulo × raio.']],
  steps: [
    ['Use a proporção 180° ↔ π rad.', 'É a única relação a lembrar.'],
    ['Simplifique a fração com π.', 'Ex.: 60° = 60π/180 = π/3.'],
    ['Para arcos, use ℓ = θr com θ em radianos.', 'A fórmula exige radianos.'],
  ],
  examples: [
    ['Graus para radianos', 'direct', 'Converta 135° em radianos.', ['135·π/180.', '= 3π/4.'], '3π/4 rad'],
    ['Arco', 'interpretation', 'Um arco de 2 rad numa circunferência de raio 5 cm mede quanto?', ['ℓ = θ·r.', '2·5 = 10.'], '10 cm'],
  ],
  mistakes: [
    ['Achar que π = 180.', 'π rad corresponde a 180°; π ≈ 3,14.'],
    ['Usar graus em ℓ = θr.', 'θ precisa estar em radianos.'],
    ['Inverter o fator de conversão.', 'Graus → rad: × π/180.'],
  ],
  summary: ['180° = π rad.', '× π/180 e × 180/π.', '1 rad ≈ 57,3°.', 'ℓ = θr.'],
  checks: [['π/6 rad em graus?', '30°']],
  links: [['m05.t04', 'Medidas de ângulos em graus.'], ['m14.t06', 'Comprimento de arcos.'], [5, 'O ciclo trigonométrico usa radianos.']],
  exercises: [
    mc('EASY', 'direct', 'graus-radianos', 'Quanto é 90° em radianos?', 'π/2', [['π', 'π rad = 180°.'], ['2π', '2π = 360°.'], ['π/4', 'π/4 = 45°.']], ['90·π/180 = π/2.']),
    mc('EASY', 'concept', 'definicao-radiano', 'Um ângulo de 1 radiano é aquele cujo arco mede:', 'o mesmo que o raio', [['1 cm', 'Depende do raio.'], ['1°', '1 rad ≈ 57,3°.'], ['π vezes o raio', 'Isso é π rad = 180°.']], ['θ = arco/raio = 1.']),
    mc('MEDIUM', 'direct', 'radianos-graus', 'Quanto é 5π/6 rad em graus?', '150°', [['300°', '5·180/6 = 150.'], ['120°', '120° = 2π/3.'], ['5,24°', '5π/6 ≈ 2,62 rad, que são 150°.']], ['5π/6 · 180/π = 150°.']),
    mc('MEDIUM', 'interpretation', 'arco-radianos', 'Numa pista circular de raio 40 m, um atleta percorre um ângulo de π/4 rad. Quantos metros andou? (π ≈ 3,14)', '31,4 m', [['10 m', 'ℓ = θr = (π/4)·40 = 10π.'], ['1 800 m', 'Use radianos, não 45°·40.'], ['62,8 m', '62,8 = π/2 · 40.']], ['ℓ = (π/4)·40 = 10π ≈ 31,4.']),
    mc('HARD', 'multi-step', 'ponteiro-radianos', 'Em 20 minutos, o ponteiro dos minutos gira quantos radianos?', '2π/3', [['π/3', '20 min = 1/3 de volta = 2π/3.'], ['20', '20 são minutos, não radianos.'], ['120', '120° é a medida em graus.']], ['20/60 = 1/3 de volta.', '2π/3 rad.']),
    mc('HARD', 'context', 'radiano-contexto', 'Uma roda de raio 0,3 m gira 10 radianos. Quanto ela avança no chão?', '3 m', [['30 m', 'ℓ = 10·0,3 = 3.'], ['0,03 m', 'Multiplique, não divida.'], ['18,84 m', 'Isso seria 10 voltas completas.']], ['ℓ = θr = 10·0,3 = 3.']),
  ],
});

const t05 = lesson(15, 5, {
  title: 'Ciclo trigonométrico (noções)',
  objective: 'Localizar ângulos no ciclo trigonométrico e determinar o sinal e os valores de seno e cosseno por simetria.',
  diagnostic: ['Em que quadrante fica o ângulo de 150°?', '2º quadrante', 'Entre 90° e 180°.'],
  intro: 'Para ângulos maiores que 90°, usamos uma circunferência de raio 1 centrada na origem. O cosseno é a coordenada x do ponto e o seno, a coordenada y. Assim seno e cosseno valem para qualquer ângulo.',
  concepts: [['O ciclo', 'É uma circunferência de raio 1 com centro na origem. Os ângulos começam no eixo x positivo e giram no sentido contrário ao do relógio.'], ['Seno e cosseno no ciclo', 'Cada ângulo marca um ponto P no ciclo. O cosseno é o x desse ponto e o seno é o y. Por isso os dois ficam sempre entre −1 e 1.'], ['Sinais por quadrante', '1º quadrante: seno + e cosseno +. 2º: seno +, cosseno −. 3º: seno −, cosseno −. 4º: seno −, cosseno +.'], ['Ângulos espelhados', 'sen(180° − θ) = sen θ e cos(180° − θ) = −cos θ. Ângulos que diferem por uma volta (360°) caem no mesmo ponto.']],
  steps: [
    ['Reduza o ângulo a uma volta (subtraia 360°).', 'Ângulos côngruos têm os mesmos valores.'],
    ['Ache o quadrante e o ângulo de referência no 1º quadrante.', 'O valor absoluto vem dele.'],
    ['Aplique o sinal do quadrante.', 'Completa o resultado.'],
  ],
  examples: [
    ['Redução', 'direct', 'Calcule sen 150° e cos 150°.', ['2º quadrante; referência 30°.', 'sen 150° = 1/2; cos 150° = −√3/2.'], '1/2 e −√3/2'],
    ['Ângulo grande', 'interpretation', 'Quanto vale cos 420°?', ['420 − 360 = 60°.', 'cos 60° = 1/2.'], '1/2'],
  ],
  mistakes: [
    ['Esquecer o sinal do quadrante.', 'No 2º quadrante o cosseno é negativo.'],
    ['Trocar seno (y) e cosseno (x).', 'Cosseno é a abscissa; seno, a ordenada.'],
    ['Achar que sen pode passar de 1.', 'No ciclo de raio 1, −1 ≤ sen ≤ 1.'],
  ],
  summary: ['cos = x; sen = y.', 'Sinais por quadrante.', 'Reduza ao 1º quadrante.', 'Some/subtraia 360° à vontade.'],
  checks: [['sen 270°?', '−1'], ['cos 180°?', '−1']],
  links: [[2, 'Ângulos notáveis.'], [7, 'Medidas em radianos.'], [6, 'As funções seno e cosseno percorrem o ciclo.']],
  exercises: [
    mc('EASY', 'direct', 'valores-eixos', 'Quanto vale sen 90°?', '1', [['0', '0 é cos 90°.'], ['−1', '−1 é sen 270°.'], ['1/2', '1/2 é sen 30°.']], ['P = (0, 1): sen = 1.']),
    mc('EASY', 'concept', 'sinal-quadrante', 'No 3º quadrante, seno e cosseno são:', 'ambos negativos', [['ambos positivos', 'Isso ocorre no 1º quadrante.'], ['seno positivo e cosseno negativo', 'Isso é no 2º quadrante.'], ['seno negativo e cosseno positivo', 'Isso é no 4º quadrante.']], ['3º: x < 0 e y < 0.']),
    mc('MEDIUM', 'direct', 'reducao', 'Quanto vale cos 135°?', '−√2/2', [['√2/2', 'No 2º quadrante o cosseno é negativo.'], ['−1/2', 'A referência é 45°.'], ['−√3/2', '−√3/2 é cos 150°.']], ['Referência: 45°.', '2º quadrante: cos negativo.']),
    mc('MEDIUM', 'interpretation', 'angulo-congruo', 'Quanto vale sen 750°?', '1/2', [['−1/2', '750 − 720 = 30°, no 1º quadrante.'], ['√3/2', '√3/2 é sen 60°.'], ['0', '750° não é múltiplo de 180°.']], ['750 − 2·360 = 30°.', 'sen 30° = 1/2.']),
    mc('HARD', 'multi-step', 'reducao-4q', 'Calcule sen 300° + cos 300°.', '(1 − √3)/2', [['(1 + √3)/2', 'No 4º quadrante, sen 300° = −√3/2.'], ['(−1 − √3)/2', 'cos 300° = +1/2.'], ['0', 'Os valores não se anulam.']], ['Referência 60°, 4º quadrante.', 'sen = −√3/2; cos = 1/2.', 'Soma: (1 − √3)/2.']),
    mc('HARD', 'context', 'roda-gigante', 'Uma roda-gigante de raio 1 (em dezenas de metros) tem centro na origem. A cabine parte de (1, 0) e gira 210°. Qual a sua altura em relação ao centro?', '−1/2 (abaixo do centro)', [['1/2 (acima do centro)', '210° está no 3º quadrante: sen negativo.'], ['−√3/2', '−√3/2 é o cos 210°, a posição horizontal.'], ['0', 'Só em 0° ou 180° a altura é zero.']], ['Altura = sen 210°.', 'Referência 30°, 3º quadrante: −1/2.']),
  ],
});

const t06 = lesson(15, 6, {
  title: 'Funções seno e cosseno',
  objective: 'Conhecer os gráficos de y = sen x e y = cos x e interpretar amplitude, período e deslocamento em y = a + b·sen(cx).',
  diagnostic: ['Qual o maior valor que sen x pode ter?', '1', 'No ciclo de raio 1, a ordenada máxima é 1.'],
  intro: 'Ao percorrer o ciclo várias vezes, seno e cosseno repetem seus valores. Desenhados num gráfico, formam ondas: a base para modelar marés, sons e temperaturas.',
  concepts: [['Os gráficos', 'y = sen x e y = cos x são ondas que sobem e descem entre −1 e 1, repetindo-se a cada 2π.'], ['Imagem e período', 'Em y = a + b · sen(cx), a onda vai de a − |b| até a + |b| e se repete a cada 2π ÷ |c|.'], ['Amplitude', '|b| é a altura da onda acima da linha do meio: metade da distância entre o ponto mais alto e o mais baixo.'], ['Linha do meio', 'a é o valor médio: a linha central em torno da qual a onda oscila.']],
  steps: [
    ['Identifique a, b e c.', 'Cada um muda um aspecto da onda.'],
    ['Imagem: a ± |b|.', 'Dá máximo e mínimo.'],
    ['Período: 2π/|c|.', 'Diz de quanto em quanto a onda se repete.'],
  ],
  examples: [
    ['Lendo a função', 'direct', 'Para f(x) = 3 + 2·sen(4x), dê imagem e período.', ['Imagem: [3 − 2, 3 + 2] = [1, 5].', 'Período: 2π/4 = π/2.'], '[1, 5]; π/2'],
    ['Comparando', 'interpretation', 'Em que x, entre 0 e 2π, sen x = cos x?', ['Ocorre em π/4 (ambos √2/2).', 'E em 5π/4 (ambos −√2/2).'], 'π/4 e 5π/4'],
  ],
  mistakes: [
    ['Achar que o período de sen(2x) é 4π.', 'O período encurta: 2π/2 = π.'],
    ['Esquecer o módulo da amplitude.', 'Com b negativo, a imagem continua a ± |b|.'],
    ['Somar a ao período.', 'a desloca na vertical; não muda o período.'],
  ],
  summary: ['sen e cos: ondas de −1 a 1, período 2π.', 'y = a + b·sen(cx).', 'Imagem: [a − |b|, a + |b|].', 'Período: 2π/|c|.'],
  checks: [['Período de y = cos(3x)?', '2π/3']],
  links: [[5, 'Valores no ciclo.'], ['m08.t05', 'Gráficos de funções.'], [8, 'Fenômenos periódicos.']],
  exercises: [
    mc('EASY', 'concept', 'imagem-seno', 'Qual a imagem de y = sen x?', '[−1, 1]', [['[0, 1]', 'O seno também é negativo.'], ['ℝ', 'O seno é limitado.'], ['[0, 2π]', '[0, 2π] é um intervalo de x.']], ['−1 ≤ sen x ≤ 1.']),
    mc('EASY', 'direct', 'periodo', 'Qual o período de y = sen(2x)?', 'π', [['2π', '2π é o período de sen x.'], ['4π', 'Multiplicar x por 2 encurta o período.'], ['2', 'Período: 2π/2 = π.']], ['2π/2 = π.']),
    mc('MEDIUM', 'direct', 'imagem-transformada', 'Qual a imagem de f(x) = 5 − 3·cos x?', '[2, 8]', [['[−3, 5]', 'Imagem: 5 ± 3.'], ['[−8, 8]', 'O 5 é o valor central.'], ['[5, 8]', 'O cos também é negativo: mínimo 2.']], ['Centro 5, amplitude 3.', '[2, 8].']),
    mc('MEDIUM', 'interpretation', 'amplitude', 'Uma onda vai de mínimo −2 a máximo 6. Qual a amplitude e o valor central?', 'amplitude 4, centro 2', [['amplitude 8, centro 2', '8 é a distância total; a amplitude é metade.'], ['amplitude 4, centro 4', 'Centro: (6 + (−2))/2 = 2.'], ['amplitude 6, centro 0', 'Use (máx − mín)/2 e (máx + mín)/2.']], ['Amplitude: (6 − (−2))/2 = 4.', 'Centro: (6 − 2)/2 = 2.']),
    mc('HARD', 'multi-step', 'maximo-seno', 'Para f(x) = 1 + 4·sen(x/2), qual o valor máximo e o período?', 'máximo 5, período 4π', [['máximo 5, período π', 'Período: 2π/(1/2) = 4π.'], ['máximo 4, período 4π', 'Some o 1: 1 + 4 = 5.'], ['máximo 3, período 2π', 'Máximo = 1 + 4.']], ['Máximo: 1 + 4 = 5.', 'Período: 2π ÷ (1/2) = 4π.']),
    mc('HARD', 'context', 'temperatura-onda', 'A temperatura de uma cidade é T(h) = 22 + 6·sen(πh/12) (h em horas). Quais a máxima, a mínima e o período?', '28 °C, 16 °C e 24 h', [['28 °C, 16 °C e 12 h', 'Período: 2π/(π/12) = 24.'], ['22 °C, 6 °C e 24 h', '22 é o centro e 6 a amplitude.'], ['28 °C, 22 °C e 24 h', 'Mínima: 22 − 6 = 16.']], ['Máx: 22 + 6 = 28; mín: 22 − 6 = 16.', 'Período: 2π ÷ (π/12) = 24 h.']),
  ],
});

const t08 = lesson(15, 8, {
  title: 'Interpretação de fenômenos periódicos',
  objective: 'Modelar e interpretar fenômenos que se repetem (marés, rodas, batimentos, estações) com funções seno e cosseno.',
  diagnostic: ['Se uma maré se repete a cada 12 horas, qual é o período?', '12 horas', 'Período é o tempo de um ciclo completo.'],
  intro: 'Marés sobem e descem, a altura de uma cadeira na roda-gigante sobe e desce, a pressão do sangue oscila a cada batimento. Fenômenos assim são bem descritos por senos e cossenos.',
  concepts: [['O modelo', 'Fenômenos que se repetem (marés, temperatura ao longo do dia, roda-gigante) podem ser descritos por f(t) = a + b · sen(ct) ou a + b · cos(ct).'], ['Ler o modelo', 'a é o valor médio; |b| é a amplitude (quanto sobe e desce); o período, tempo de um ciclo completo, é T = 2π ÷ |c|.'], ['Frequência', 'Quantos ciclos acontecem por unidade de tempo: 1 ÷ T.'], ['Seno ou cosseno?', 'O cosseno (com b positivo) começa no ponto mais alto. O seno começa no valor médio, subindo.']],
  steps: [
    ['Ache máximo e mínimo: a = (máx + mín)/2 e |b| = (máx − mín)/2.', 'São os valores extremos do fenômeno.'],
    ['Ache o período T e calcule c = 2π/T.', 'Ajusta o "ritmo" da onda.'],
    ['Escolha seno ou cosseno conforme o ponto de partida.', 'Garante o valor em t = 0.'],
  ],
  examples: [
    ['Maré', 'context', 'A maré varia de 1 m a 5 m, com período de 12 h, e está no máximo em t = 0. Escreva o modelo.', ['a = 3; b = 2.', 'c = 2π/12 = π/6.', 'f(t) = 3 + 2·cos(πt/6).'], 'f(t) = 3 + 2·cos(πt/6)'],
    ['Roda-gigante', 'interpretation', 'h(t) = 20 − 18·cos(πt/5) (m, min). Qual a altura mais baixa, a mais alta e o tempo de uma volta?', ['Mín: 2 m; máx: 38 m.', 'Período: 2π/(π/5) = 10 min.'], '2 m, 38 m e 10 min'],
  ],
  mistakes: [
    ['Usar o período no lugar de c.', 'c = 2π/T.'],
    ['Tomar a amplitude como máx − mín.', 'A amplitude é metade disso.'],
    ['Ignorar o valor inicial.', 'Escolha seno ou cosseno (e o sinal de b) pelo valor em t = 0.'],
  ],
  summary: ['a = (máx + mín)/2.', '|b| = (máx − mín)/2.', 'c = 2π/T.', 'cos começa no máx; sen, no meio.'],
  checks: [['Período de 4 s: quanto vale c?', 'π/2']],
  links: [[6, 'Gráficos de seno e cosseno.'], ['m22.t06', 'Outros modelos não lineares.'], ['m18.t01', 'Dados medidos ao longo do tempo.']],
  exercises: [
    mc('EASY', 'concept', 'periodo-fenomeno', 'Num modelo de pressão arterial, o período corresponde a:', 'o tempo de um batimento completo', [['a pressão máxima', 'Isso é o máximo da função.'], ['a diferença entre máxima e mínima', 'Isso é o dobro da amplitude.'], ['o valor médio', 'O valor médio é o termo a.']], ['Período = duração de um ciclo.']),
    mc('EASY', 'direct', 'amplitude-fenomeno', 'Uma maré varia entre 0,8 m e 3,2 m. Qual a amplitude?', '1,2 m', [['2,4 m', '2,4 m é a variação total; a amplitude é metade.'], ['2 m', '2 m é o nível médio.'], ['4 m', 'Não se somam máx e mín.']], ['(3,2 − 0,8)/2 = 1,2.']),
    mc('MEDIUM', 'direct', 'coeficiente-c', 'Um fenômeno se repete a cada 6 horas. No modelo a + b·sen(ct), quanto vale c?', 'π/3', [['6', 'c = 2π/T, não T.'], ['12π', '2π·6 inverte a conta.'], ['π/6', 'c = 2π/6 = π/3.']], ['c = 2π/6 = π/3.']),
    mc('MEDIUM', 'interpretation', 'leitura-modelo', 'A altura de uma cadeira é h(t) = 12 + 10·sen(πt/4) (m, min). Quanto tempo dura uma volta?', '8 min', [['4 min', 'T = 2π/(π/4) = 8.'], ['10 min', '10 é a amplitude.'], ['12 min', '12 é a altura média.']], ['T = 2π ÷ (π/4) = 8.']),
    mc('HARD', 'multi-step', 'montar-modelo', 'A temperatura de um forno oscila entre 170 °C e 190 °C, com período de 10 min, e começa no máximo. Qual modelo serve?', 'T(t) = 180 + 10·cos(πt/5)', [['T(t) = 180 + 10·sen(πt/5)', 'Com seno, começaria em 180 °C, não no máximo.'], ['T(t) = 180 + 20·cos(πt/5)', 'A amplitude é 10.'], ['T(t) = 180 + 10·cos(10t)', 'c = 2π/10 = π/5.']], ['a = 180; b = 10.', 'c = π/5.', 'Começa no máximo: cosseno.']),
    mc('HARD', 'context', 'fenomeno-valor', 'O nível de um rio é N(t) = 4 + 1,5·sen(πt/6) (m, t em meses). Qual o nível em t = 3 e em t = 9?', '5,5 m e 2,5 m', [['4 m e 4 m', 'sen(π/2) = 1 e sen(3π/2) = −1.'], ['2,5 m e 5,5 m', 'Em t = 3 o seno vale 1: máximo.'], ['5,5 m e 4 m', 'Em t = 9: 4 − 1,5 = 2,5.']], ['t = 3: 4 + 1,5·sen(π/2) = 5,5.', 't = 9: 4 + 1,5·sen(3π/2) = 2,5.']),
  ],
});

export const M15_LESSONS = byId([t01, t02, t03, t04, t07, t05, t06, t08]);
