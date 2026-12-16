// Módulo 14 · Geometria plana II
import {lesson, mc, num, byId} from './authoring.mjs';

const t01 = lesson(14, 1, {
  title: 'Quadriláteros e polígonos',
  objective: 'Reconhecer polígonos e quadriláteros notáveis (paralelogramo, retângulo, losango, quadrado, trapézio) e suas propriedades, e contar diagonais.',
  diagnostic: ['Todo quadrado é retângulo?', 'Sim', 'O quadrado tem quatro ângulos retos, que é o que define o retângulo.'],
  intro: 'Polígonos são figuras planas fechadas formadas por segmentos. Os quadriláteros são os mais comuns no dia a dia: pisos, telas, terrenos. Cada tipo tem propriedades que ajudam nos cálculos.',
  concepts: [['Polígono', 'É uma figura plana fechada formada por segmentos (os lados). Nomes pelo número de lados: triângulo (3), quadrilátero (4), pentágono (5), hexágono (6)…'], ['Paralelogramo', 'Quadrilátero com os lados opostos paralelos. Lados opostos são iguais, ângulos opostos são iguais, e as diagonais se cortam no meio.'], ['Retângulo, losango e quadrado', 'Retângulo: 4 ângulos retos. Losango: 4 lados iguais (e as diagonais se cruzam em 90°). Quadrado: é as duas coisas ao mesmo tempo.'], ['Trapézio e diagonais', 'Trapézio tem só um par de lados paralelos (as bases). Um polígono de n lados tem n(n − 3)/2 diagonais: o hexágono tem 6 · 3 ÷ 2 = 9.']],
  steps: [
    ['Verifique quais lados são paralelos e quais são iguais.', 'Define o tipo de quadrilátero.'],
    ['Confira ângulos e diagonais.', 'Distingue retângulo, losango e quadrado.'],
    ['Use as propriedades para calcular a medida pedida.', 'Ex.: ângulos opostos iguais no paralelogramo.'],
  ],
  examples: [
    ['Paralelogramo', 'direct', 'Num paralelogramo, um ângulo mede 70°. Quanto medem os outros?', ['O oposto: 70°.', 'Os vizinhos são suplementares: 110° e 110°.'], '70°, 110° e 110°'],
    ['Diagonais', 'interpretation', 'Quantas diagonais tem um octógono?', ['n = 8.', 'd = 8·5/2 = 20.'], '20'],
  ],
  mistakes: [
    ['Achar que todo losango é quadrado.', 'O losango tem lados iguais, mas os ângulos podem não ser retos.'],
    ['Usar d = n(n − 3) sem dividir por 2.', 'Cada diagonal seria contada duas vezes.'],
    ['Chamar qualquer quadrilátero de trapézio.', 'Trapézio precisa de exatamente um par de lados paralelos.'],
  ],
  summary: ['Quadrado é retângulo e losango.', 'Paralelogramo: opostos iguais e paralelos.', 'Trapézio: um par de lados paralelos.', 'Diagonais: n(n − 3)/2.'],
  checks: [['Quantas diagonais tem um pentágono?', '5']],
  links: [['m13.t04', 'Soma dos ângulos internos.'], [2, 'Polígonos regulares.'], [3, 'Áreas dos quadriláteros.']],
  exercises: [
    mc('EASY', 'concept', 'quadrilateros', 'Qual afirmação é verdadeira?', 'Todo quadrado é um losango', [['Todo losango é um quadrado', 'O losango pode ter ângulos não retos.'], ['Todo retângulo é um quadrado', 'Os lados do retângulo podem ser diferentes.'], ['Todo trapézio é um paralelogramo', 'O trapézio tem só um par de lados paralelos.']], ['Quadrado tem 4 lados iguais: é losango.']),
    mc('EASY', 'direct', 'diagonais', 'Quantas diagonais tem um hexágono?', num(6 * 3 / 2), [['18', 'Divida por 2: 6·3/2.'], ['6', 'São n(n − 3)/2.'], ['12', '6·3/2 = 9.']], ['d = 6·3/2 = 9.']),
    mc('MEDIUM', 'direct', 'paralelogramo-angulos', 'Num paralelogramo, dois ângulos consecutivos medem 3x e 2x. Quanto mede o maior?', '108°', [['72°', '72° é o menor.'], ['36°', '36 é o x.'], ['144°', '5x = 180 → x = 36; 3·36 = 108.']], ['Consecutivos somam 180°: 5x = 180.', 'x = 36; maior 108°.']),
    mc('MEDIUM', 'interpretation', 'trapezio-isosceles', 'Num trapézio isósceles, um ângulo da base maior mede 65°. Quanto mede cada ângulo da base menor?', '115°', [['65°', '65° são os ângulos da base maior.'], ['25°', '25° é o complemento, não o suplemento.'], ['130°', '180 − 65 = 115.']], ['Ângulos do mesmo lado entre as bases somam 180°.', '180 − 65 = 115°.']),
    mc('HARD', 'multi-step', 'diagonais-inverso', 'Um polígono tem 35 diagonais. Quantos lados ele tem?', '10', [['7', '7·4/2 = 14.'], ['12', '12·9/2 = 54.'], ['35', '35 é o número de diagonais.']], ['n(n − 3)/2 = 35 → n² − 3n − 70 = 0.', 'n = 10.']),
    mc('HARD', 'context', 'losango-diagonais', 'Uma pipa tem formato de losango com diagonais de 60 cm e 80 cm. Quanto mede cada lado?', '50 cm', [['70 cm', 'As diagonais se cortam ao meio e são perpendiculares: metades 30 e 40.'], ['100 cm', '100 seria com as diagonais inteiras.'], ['35 cm', '√(30² + 40²) = 50.']], ['Metades: 30 e 40, em ângulo reto.', 'Lado = √(900 + 1 600) = 50.']),
  ],
});

const t02 = lesson(14, 2, {
  title: 'Polígonos regulares',
  objective: 'Calcular ângulos internos, externos e centrais de polígonos regulares e reconhecer quais pavimentam o plano.',
  diagnostic: ['Quanto mede cada ângulo interno de um hexágono regular?', '120°', '720° ÷ 6.'],
  intro: 'Polígono regular tem todos os lados e todos os ângulos iguais: o hexágono das colmeias, o octógono da placa "PARE". Por serem iguais, basta dividir as somas pelo número de lados.',
  concepts: [['Regular', 'Todos os lados iguais e todos os ângulos iguais, como o quadrado e o hexágono de um favo de mel.'], ['Ângulo interno', 'Divida a soma dos ângulos pelo número de lados: (n − 2) · 180° ÷ n. No hexágono: 720° ÷ 6 = 120°.'], ['Ângulo externo e central', 'Os dois medem 360° ÷ n. O central é o ângulo no centro da figura entre dois vértices vizinhos.'], ['Cobrir o chão', 'Um polígono regular cobre o piso sozinho, sem buracos, só se o ângulo interno couber certinho em 360°. Isso só acontece com triângulo, quadrado e hexágono.']],
  steps: [
    ['Ache n.', 'Tudo depende do número de lados.'],
    ['Comece pelo externo: 360°/n.', 'É a conta mais simples.'],
    ['Interno = 180° − externo.', 'São suplementares.'],
  ],
  examples: [
    ['Octógono', 'direct', 'Quanto medem o ângulo externo e o interno de um octógono regular?', ['Externo: 360/8 = 45°.', 'Interno: 180 − 45 = 135°.'], '45° e 135°'],
    ['Quantos lados?', 'interpretation', 'Cada ângulo interno de um polígono regular mede 150°. Quantos lados ele tem?', ['Externo: 30°.', 'n = 360/30 = 12.'], '12'],
  ],
  mistakes: [
    ['Achar que todo polígono com lados iguais é regular.', 'O losango tem lados iguais, mas ângulos diferentes.'],
    ['Usar 180°/n para o ângulo externo.', 'Os externos somam 360°: aₑ = 360°/n.'],
    ['Achar que o pentágono regular pavimenta.', '360 ÷ 108 não é inteiro.'],
  ],
  summary: ['Externo = central = 360°/n.', 'Interno = 180° − externo.', 'Pavimentam: triângulo, quadrado, hexágono.'],
  checks: [['Ângulo interno do pentágono regular?', '108°']],
  links: [[1, 'Tipos de polígonos.'], ['m13.t04', 'Soma dos ângulos internos.'], [5, 'Polígonos inscritos na circunferência.']],
  exercises: [
    mc('EASY', 'direct', 'angulo-externo-regular', 'Quanto mede o ângulo externo de um decágono regular?', '36°', [['144°', '144° é o interno.'], ['18°', '360/10 = 36.'], ['30°', '30° é do dodecágono.']], ['360°/10 = 36°.']),
    mc('EASY', 'concept', 'pavimentacao', 'Qual polígono regular, sozinho, cobre um piso sem buracos nem sobreposições?', 'Hexágono', [['Pentágono', 'Ângulo de 108°: 360/108 não é inteiro.'], ['Octógono', '135° não divide 360°.'], ['Heptágono', 'Cerca de 128,6°: não divide 360°.']], ['Hexágono: 120°; 3·120 = 360.']),
    mc('MEDIUM', 'direct', 'angulo-interno-regular', 'Quanto mede cada ângulo interno de um polígono regular de 9 lados?', '140°', [['40°', '40° é o externo.'], ['160°', '180 − 40 = 140.'], ['1 260°', '1 260° é a soma dos internos.']], ['Externo: 40°.', 'Interno: 140°.']),
    mc('MEDIUM', 'interpretation', 'lados-regular', 'O ângulo externo de um polígono regular mede 24°. Quantos lados ele tem?', '15', [['12', '360/24 = 15.'], ['24', '24 é a medida do ângulo.'], ['7,5', '180/24 usa a fórmula errada.']], ['n = 360/24 = 15.']),
    mc('HARD', 'multi-step', 'regular-diagonais', 'Num polígono regular, o ângulo interno é o quádruplo do externo. Quantas diagonais ele tem?', '35', [['10', '10 é o número de lados.'], ['20', '20 são as diagonais do octógono.'], ['70', 'Divida por 2: 10·7/2.']], ['aᵢ = 4aₑ e aᵢ + aₑ = 180 → aₑ = 36°.', 'n = 10.', 'd = 10·7/2 = 35.']),
    mc('HARD', 'context', 'pavimentacao-mista', 'Num piso, em cada vértice se encontram um quadrado e dois octógonos regulares. A soma dos ângulos nesse vértice é:', '360°, por isso o piso fecha', [['315°, sobra um buraco', '90 + 135 + 135 = 360.'], ['405°, há sobreposição', 'O octógono tem 135°, não 157,5°.'], ['270°, sobra um buraco', 'O ângulo do octógono é 135°.']], ['Quadrado: 90°; octógono: 135°.', '90 + 2·135 = 360°.']),
  ],
});

const t03 = lesson(14, 3, {
  title: 'Perímetro e áreas',
  objective: 'Calcular perímetros e áreas de retângulo, quadrado, paralelogramo, triângulo, losango e trapézio, inclusive de figuras compostas.',
  diagnostic: ['Qual a área de um retângulo de 8 m por 5 m?', '40 m²', '8 × 5.'],
  intro: 'Perímetro é o contorno (quanto de rodapé), área é o que está dentro (quanto de piso). As fórmulas das figuras principais derivam todas da área do retângulo.',
  concepts: [['Perímetro e área', 'Perímetro é a medida do contorno (some os lados). Área é o tamanho da superfície (quantos quadradinhos cabem dentro).'], ['Retângulo, quadrado e paralelogramo', 'Base × altura. No quadrado, lado × lado. A altura é sempre em pé, a 90° da base.'], ['Triângulo, losango e trapézio', 'Triângulo: base × altura ÷ 2 (é meio paralelogramo). Losango: diagonal maior × diagonal menor ÷ 2. Trapézio: (base maior + base menor) × altura ÷ 2.'], ['Figuras compostas', 'Divida a figura em pedaços conhecidos e some as áreas (ou calcule a figura grande e tire o que falta).']],
  steps: [
    ['Identifique a figura (ou divida em partes).', 'Cada parte tem fórmula própria.'],
    ['Use a altura perpendicular à base.', 'O lado inclinado não é altura.'],
    ['Mantenha a mesma unidade e escreva-a ao quadrado.', 'Área tem unidade²; perímetro, unidade.'],
  ],
  examples: [
    ['Trapézio', 'direct', 'Um trapézio tem bases 10 cm e 6 cm e altura 4 cm. Qual a área?', ['(10 + 6)·4/2.', '= 32.'], '32 cm²'],
    ['Figura em L', 'context', 'Um piso em L é um retângulo 8 m × 6 m sem um canto de 3 m × 2 m. Qual a área?', ['48 − 6.', '= 42.'], '42 m²'],
  ],
  mistakes: [
    ['Usar o lado inclinado como altura.', 'A altura é perpendicular à base.'],
    ['Esquecer de dividir por 2 no triângulo.', 'Triângulo é metade do paralelogramo.'],
    ['Misturar cm e m.', 'Converta antes de calcular.'],
  ],
  summary: ['Retângulo: b·h; triângulo: b·h/2.', 'Losango: D·d/2; trapézio: (B + b)h/2.', 'Composta: divida e some.', 'Área em unidade².'],
  checks: [['Área de triângulo com base 9 e altura 4?', '18']],
  links: [['m05.t02', 'Conversão de unidades de área.'], [4, 'Fórmula de Heron usa só os lados.'], ['m16.t05', 'Áreas de faces de sólidos.']],
  exercises: [
    mc('EASY', 'direct', 'area-triangulo', 'Qual a área de um triângulo de base 12 cm e altura 7 cm?', '42 cm²', [['84 cm²', 'Divida por 2.'], ['19 cm²', 'Não se somam base e altura.'], ['38 cm²', '12·7/2 = 42.']], ['12·7/2 = 42.']),
    mc('EASY', 'concept', 'perimetro-area', 'Para saber quantos metros de cerca contornam um terreno, calcula-se:', 'o perímetro', [['a área', 'Área mede a superfície interna.'], ['a diagonal', 'A cerca segue o contorno.'], ['o volume', 'Terreno é plano.']], ['Contorno = perímetro.']),
    mc('MEDIUM', 'direct', 'area-losango', 'Um losango tem diagonais de 14 cm e 10 cm. Qual a área?', '70 cm²', [['140 cm²', 'Divida o produto das diagonais por 2.'], ['24 cm²', 'Não se somam as diagonais.'], ['35 cm²', '14·10/2 = 70.']], ['A = 14·10/2 = 70.']),
    mc('MEDIUM', 'interpretation', 'area-paralelogramo', 'Um paralelogramo tem base 10 cm, lado inclinado 6 cm e altura 5 cm. Qual a área?', '50 cm²', [['60 cm²', 'O lado inclinado não é a altura.'], ['25 cm²', 'Paralelogramo não divide por 2.'], ['32 cm²', '32 é o perímetro.']], ['A = b·h = 10·5 = 50.']),
    mc('HARD', 'context', 'area-composta', 'Uma parede de 5 m × 3 m tem uma janela de 1,5 m × 1,2 m. Uma lata pinta 6 m². Quantas latas são necessárias?', '3 latas', [['2 latas', 'Área a pintar: 15 − 1,8 = 13,2 m²; 13,2/6 = 2,2.'], ['2,2 latas', 'Não se compra fração de lata.'], ['4 latas', '3 latas cobrem 18 m², o suficiente.']], ['15 − 1,8 = 13,2 m².', '13,2/6 = 2,2 → 3 latas.']),
    mc('HARD', 'multi-step', 'area-trapezio-inverso', 'Um trapézio tem área 60 cm², altura 6 cm e base maior 13 cm. Quanto mede a base menor?', '7 cm', [['10 cm', '(13 + b)·6/2 = 60 → 13 + b = 20.'], ['20 cm', '20 é a soma das bases.'], ['4 cm', '13 + b = 20 → b = 7.']], ['(13 + b)·3 = 60.', '13 + b = 20 → b = 7.']),
  ],
});

const t04 = lesson(14, 4, {
  title: 'Triângulo e fórmula de Heron (aprofundamento)',
  objective: 'Calcular a área de triângulos pela fórmula de Heron (conhecendo os 3 lados) e por A = (1/2)·a·b·sen θ.',
  diagnostic: ['Qual o semiperímetro de um triângulo de lados 5, 6 e 7?', '9', '(5 + 6 + 7)/2.'],
  intro: 'Nem sempre a altura do triângulo é conhecida. Com os três lados, a fórmula de Heron dá a área; com dois lados e o ângulo entre eles, usa-se o seno.',
  concepts: [['Semiperímetro', 'É a metade do perímetro: p = (a + b + c) ÷ 2.'], ['Fórmula de Heron', 'Área = √[p(p − a)(p − b)(p − c)]. Serve quando você sabe os três lados, mas não a altura. Ex.: lados 3, 4, 5 → p = 6 → área = √(6 · 3 · 2 · 1) = 6.'], ['Com dois lados e o ângulo entre eles', 'Área = ½ · a · b · sen θ.'], ['Triângulo equilátero', 'Área = lado² · √3 ÷ 4.']],
  steps: [
    ['Calcule p.', 'É o primeiro passo de Heron.'],
    ['Calcule p − a, p − b, p − c (todos devem ser positivos).', 'Se um for ≤ 0, o triângulo não existe.'],
    ['Multiplique tudo e tire a raiz.', 'Dá a área.'],
  ],
  examples: [
    ['Heron', 'direct', 'Área do triângulo de lados 13, 14 e 15.', ['p = 21.', '21·8·7·6 = 7 056.', '√7 056 = 84.'], '84'],
    ['Com o ângulo', 'interpretation', 'Dois lados medem 8 e 10 com ângulo de 30° entre eles. Qual a área?', ['A = 0,5·8·10·sen 30°.', '= 40·0,5 = 20.'], '20'],
  ],
  mistakes: [
    ['Usar o perímetro no lugar de p.', 'Heron usa o semiperímetro.'],
    ['Usar um ângulo que não está entre os dois lados.', 'θ precisa ser o ângulo entre a e b.'],
    ['Esquecer a raiz quadrada.', 'Heron termina com √.'],
  ],
  summary: ['p = (a + b + c)/2.', 'A = √[p(p − a)(p − b)(p − c)].', 'A = ab·sen θ/2.', 'Equilátero: ℓ²√3/4.'],
  checks: [['Área do triângulo 3-4-5 por Heron?', '6']],
  links: [[3, 'Área com base e altura.'], ['m04.t05', 'Raízes quadradas.'], ['m15.t03', 'Lei dos senos e trigonometria em triângulos quaisquer.']],
  exercises: [
    mc('EASY', 'direct', 'heron', 'Use Heron para a área do triângulo de lados 5, 5 e 6.', '12', [['15', 'p = 8; 8·3·3·2 = 144; √144 = 12.'], ['144', '144 é o valor dentro da raiz.'], ['30', '30 seria 5·6; Heron dá 12.']], ['p = 8.', '√(8·3·3·2) = √144 = 12.']),
    mc('EASY', 'concept', 'semiperimetro', 'Na fórmula de Heron, p é:', 'a metade do perímetro', [['o perímetro', 'É o semiperímetro.'], ['o maior lado', 'p = (a + b + c)/2.'], ['a altura', 'Heron dispensa a altura.']], ['p = (a + b + c)/2.']),
    mc('MEDIUM', 'direct', 'area-equilatero', 'Qual a área de um triângulo equilátero de lado 6 cm?', '9√3 cm²', [['36√3 cm²', 'Divida ℓ²√3 por 4.'], ['18 cm²', 'Falta o √3.'], ['6√3 cm²', '36√3/4 = 9√3.']], ['A = 36√3/4 = 9√3.']),
    mc('MEDIUM', 'interpretation', 'area-seno', 'Dois lados de 6 e 9 formam ângulo de 90°. Qual a área pela fórmula com seno?', '27', [['54', 'Multiplique por 1/2.'], ['0', 'sen 90° = 1, não 0.'], ['13,5', '0,5·6·9·1 = 27.']], ['A = 0,5·6·9·sen 90° = 27.']),
    mc('HARD', 'multi-step', 'heron-altura', 'Um triângulo tem lados 13, 14 e 15. Quanto mede a altura relativa ao lado 14?', '12', [['6', 'Área 84 = 14·h/2 → h = 12.'], ['84', '84 é a área.'], ['11,2', '11,2 é a altura relativa ao lado 15.']], ['Heron: A = 84.', '84 = 14·h/2 → h = 12.']),
    mc('HARD', 'context', 'heron-contexto', 'Um terreno triangular tem lados 20 m, 21 m e 29 m. Qual a área?', '210 m²', [['420 m²', 'p = 35; 35·15·14·6 = 44 100; √44 100 = 210.'], ['35 m²', '35 é o semiperímetro.'], ['290 m²', 'É triângulo retângulo (20² + 21² = 29²): área 20·21/2.']], ['p = 35.', '√(35·15·14·6) = √44 100 = 210.']),
  ],
});

const t05 = lesson(14, 5, {
  title: 'Circunferência e círculo',
  objective: 'Calcular o comprimento da circunferência (C = 2πr) e a área do círculo (A = πr²).',
  diagnostic: ['Se o diâmetro mede 10 cm, quanto mede o raio?', '5 cm', 'O raio é metade do diâmetro.'],
  intro: 'Rodas, pizzas, relógios: em qualquer forma redonda, o contorno é cerca de 3,14 vezes o diâmetro. Esse número é π, e com ele calculamos comprimentos e áreas.',
  concepts: [['Circunferência e círculo', 'Circunferência é só a linha de contorno (o aro). Círculo é a região de dentro (a pizza inteira).'], ['Raio e diâmetro', 'O raio vai do centro até a borda. O diâmetro atravessa passando pelo centro e vale dois raios.'], ['Comprimento do contorno', 'C = 2 · π · r. O π vale cerca de 3,14.'], ['Área', 'A = π · r². Ex.: raio 10 cm → área ≈ 3,14 · 100 = 314 cm².']],
  steps: [
    ['Ache o raio (metade do diâmetro, se for o caso).', 'As fórmulas usam r.'],
    ['Escolha: contorno → 2πr; superfície → πr².', 'Perguntas diferentes, fórmulas diferentes.'],
    ['Deixe em função de π ou use a aproximação pedida.', 'Siga o enunciado.'],
  ],
  examples: [
    ['Roda de bicicleta', 'context', 'Uma roda tem raio 35 cm. Quanto a bicicleta anda em 100 voltas? (π ≈ 3,14)', ['C = 2·3,14·35 = 219,8 cm.', '100 voltas: 21 980 cm ≈ 219,8 m.'], '≈ 219,8 m'],
    ['Pizza', 'interpretation', 'Uma pizza de 40 cm de diâmetro tem quantas vezes a área de uma de 20 cm?', ['Raio dobra.', 'Área: (2)² = 4 vezes.'], '4 vezes'],
  ],
  mistakes: [
    ['Usar o diâmetro em πr².', 'Use o raio: metade do diâmetro.'],
    ['Confundir 2πr e πr².', 'Contorno: 2πr (cm). Área: πr² (cm²).'],
    ['Achar que dobrar o raio dobra a área.', 'A área fica 4 vezes maior.'],
  ],
  summary: ['d = 2r.', 'C = 2πr.', 'A = πr².', 'Raio ×k → área ×k².'],
  checks: [['Área de um círculo de raio 3, em função de π?', '9π']],
  links: [[3, 'Áreas de figuras planas.'], [6, 'Arcos e setores são partes do círculo.'], ['m16.t03', 'Cilindros, cones e esferas.']],
  exercises: [
    mc('EASY', 'direct', 'comprimento-circunferencia', 'Qual o comprimento de uma circunferência de raio 5 cm, em função de π?', '10π cm', [['25π cm', '25π é a área.'], ['5π cm', 'C = 2πr = 10π.'], ['10 cm', 'Falta o π.']], ['C = 2π·5 = 10π.']),
    mc('EASY', 'concept', 'area-circulo', 'A área de um círculo de diâmetro 8 cm é:', '16π cm²', [['64π cm²', 'Use o raio, 4: π·4².'], ['8π cm²', '8π é o comprimento.'], ['4π cm²', 'r² = 16.']], ['r = 4.', 'A = 16π.']),
    mc('MEDIUM', 'direct', 'raio-por-comprimento', 'Uma circunferência mede 31,4 m. Qual o raio? (π ≈ 3,14)', '5 m', [['10 m', '10 é o diâmetro.'], ['2,5 m', '31,4 = 2·3,14·r → r = 5.'], ['3,14 m', 'π não é o raio.']], ['2·3,14·r = 31,4.', 'r = 5.']),
    mc('MEDIUM', 'interpretation', 'escala-area-circulo', 'Se o raio de um círculo triplica, a área fica multiplicada por:', '9', [['3', 'A área depende de r².'], ['6', '3² = 9.'], ['27', '27 = 3³ seria volume.']], ['A = πr²: fator 3² = 9.']),
    mc('HARD', 'context', 'circulo-contexto', 'Uma pista circular tem 50 m de raio. Quantas voltas completas um atleta dá para correr pelo menos 5 km? (π ≈ 3,14)', '16 voltas', [['15 voltas', '15·314 = 4 710 m < 5 000.'], ['16 m', 'A resposta é em voltas.'], ['32 voltas', 'Use C = 2πr = 314 m, não πr.']], ['C = 2·3,14·50 = 314 m.', '5 000/314 ≈ 15,9 → 16 voltas.']),
    mc('HARD', 'multi-step', 'quadrado-inscrito', 'Um círculo de raio 10 cm tem um quadrado inscrito. Qual a área fora do quadrado e dentro do círculo? (π ≈ 3,14)', '114 cm²', [['214 cm²', 'Diagonal do quadrado = 20 → área 200; 314 − 200 = 114.'], ['14 cm²', 'O quadrado tem área 200, não 300.'], ['314 cm²', '314 é a área do círculo inteiro.']], ['Círculo: 3,14·100 = 314.', 'Quadrado de diagonal 20: área 20²/2 = 200.', '314 − 200 = 114.']),
  ],
});

const t07 = lesson(14, 7, {
  title: 'Ângulo inscrito e central',
  objective: 'Relacionar ângulo central, ângulo inscrito e arco: o inscrito mede metade do central que enxerga o mesmo arco.',
  diagnostic: ['Um ângulo central mede 80°. Quanto mede o arco correspondente?', '80°', 'O ângulo central tem a mesma medida do arco.'],
  intro: 'Numa circunferência, um ângulo com vértice no centro e outro com vértice na própria circunferência podem "olhar" o mesmo arco. O segundo sempre mede metade do primeiro.',
  concepts: [['Ângulo central', 'Tem o vértice no centro da circunferência. Mede o mesmo que o arco que ele “abraça”.'], ['Ângulo inscrito', 'Tem o vértice em cima da circunferência. Mede a metade do arco que ele “enxerga”.'], ['Mesmo arco, mesmo ângulo', 'Ângulos inscritos que enxergam o mesmo arco são iguais.'], ['Olhando um diâmetro', 'Um ângulo inscrito que enxerga um diâmetro (meia volta, 180°) mede 90°.']],
  steps: [
    ['Localize o vértice: no centro ou na circunferência?', 'Define se é central ou inscrito.'],
    ['Ache o arco que ele enxerga.', 'A medida depende do arco.'],
    ['Central = arco; inscrito = arco/2.', 'Aplique a relação.'],
  ],
  examples: [
    ['Inscrito e central', 'direct', 'Um ângulo inscrito mede 35°. Quanto mede o central que enxerga o mesmo arco?', ['Central = 2 × inscrito.', '70°.'], '70°'],
    ['Diâmetro', 'interpretation', 'Um triângulo inscrito tem um lado igual ao diâmetro. Como é o ângulo oposto a esse lado?', ['Enxerga a semicircunferência (180°).', 'Mede 90°.'], 'reto'],
  ],
  mistakes: [
    ['Achar que inscrito e central do mesmo arco são iguais.', 'O inscrito é a metade.'],
    ['Esquecer que o arco total mede 360°.', 'Arcos que completam a volta somam 360°.'],
    ['Confundir o arco menor com o maior.', 'Veja qual arco fica "dentro" do ângulo.'],
  ],
  summary: ['Central = arco.', 'Inscrito = arco/2.', 'Mesmo arco → inscritos iguais.', 'Enxerga diâmetro → 90°.'],
  checks: [['Inscrito que enxerga arco de 140°?', '70°']],
  links: [[5, 'Circunferência.'], ['m13.t01', 'Medidas de ângulos.'], [6, 'Arcos e setores.']],
  exercises: [
    mc('EASY', 'direct', 'inscrito', 'Um ângulo inscrito enxerga um arco de 110°. Quanto mede?', '55°', [['110°', 'O inscrito mede metade do arco.'], ['220°', 'Isso seria o dobro.'], ['70°', '180 − 110 não é a regra.']], ['110/2 = 55°.']),
    mc('EASY', 'concept', 'diametro-reto', 'Um ângulo inscrito cujos lados passam pelas extremidades de um diâmetro mede:', '90°', [['180°', '180° é o arco; o inscrito é metade.'], ['45°', 'O arco é 180°: metade dá 90°.'], ['Depende do raio', 'É sempre 90°.']], ['Arco de 180° → inscrito de 90°.']),
    mc('MEDIUM', 'direct', 'central-inscrito', 'Um ângulo central mede 124°. Quanto mede um inscrito que enxerga o mesmo arco?', '62°', [['124°', 'Inscrito = metade.'], ['248°', 'É a metade, não o dobro.'], ['56°', '180 − 124 = 56 não é a relação.']], ['124/2 = 62°.']),
    mc('MEDIUM', 'interpretation', 'inscritos-iguais', 'Dois ângulos inscritos enxergam o mesmo arco; um mede 3x e o outro x + 40°. Quanto mede cada um?', '60°', [['20°', '20 é o x.'], ['40°', '3x = x + 40 → x = 20; ângulo 60°.'], ['120°', '120° seria o central.']], ['Mesmo arco → iguais: 3x = x + 40.', 'x = 20 → 60°.']),
    mc('HARD', 'multi-step', 'quadrilatero-inscrito', 'Num quadrilátero inscrito numa circunferência, um ângulo mede 75°. Quanto mede o ângulo oposto?', '105°', [['75°', 'Opostos de quadrilátero inscrito são suplementares.'], ['285°', 'Os dois arcos somam 360°; os ângulos somam 180°.'], ['15°', '180 − 75 = 105.']], ['Ângulos opostos enxergam arcos que somam 360°.', 'Somam 180°: 105°.']),
    mc('HARD', 'context', 'inscrito-contexto', 'Num estádio circular, de dois pontos da arquibancada se vê o gol, que corresponde a um arco de 40° da circunferência. Qual o ângulo de visão de cada torcedor (na circunferência)?', '20°, igual para os dois', [['40° para os dois', 'O ângulo inscrito é metade do arco.'], ['Depende da posição de cada um', 'Inscritos no mesmo arco são iguais.'], ['80° para os dois', 'É a metade, não o dobro.']], ['Inscrito = 40/2 = 20°.', 'Mesmo arco → mesmo ângulo.']),
  ],
});

const t06 = lesson(14, 6, {
  title: 'Arcos, setores e coroas',
  objective: 'Calcular comprimento de arco, área de setor circular e área de coroa circular por proporção com a volta completa.',
  diagnostic: ['Que fração do círculo é um setor de 90°?', '1/4', '90/360 = 1/4.'],
  intro: 'Uma fatia de pizza é um setor; a borda dela é um arco; o espaço entre duas circunferências de mesmo centro é uma coroa, como uma pista em volta de um lago.',
  concepts: [['Arco', 'É um pedaço do contorno. Seu comprimento é a fração da volta (ângulo ÷ 360°) vezes 2πr. Um ângulo de 90° é 1/4 da volta.'], ['Setor', 'É uma “fatia de pizza”. Área = (ângulo ÷ 360°) · πr².'], ['Coroa', 'É o anel entre duas circunferências de mesmo centro. Área = π · (R² − r²), com R o raio maior e r o menor.']],
  steps: [
    ['Calcule a fração α/360.', 'O setor é essa fração do círculo.'],
    ['Multiplique pelo comprimento total (2πr) ou pela área total (πr²).', 'Depende do que se pede.'],
    ['Para coroa, subtraia as áreas dos círculos.', 'É o que sobra entre eles.'],
  ],
  examples: [
    ['Setor', 'direct', 'Área de um setor de 60° num círculo de raio 6, em função de π.', ['Fração: 1/6.', 'π·36/6 = 6π.'], '6π'],
    ['Calçada', 'context', 'Uma calçada de 2 m de largura contorna uma praça circular de raio 10 m. Qual a área da calçada? (π ≈ 3,14)', ['R = 12, r = 10.', 'π(144 − 100) = 44π ≈ 138,16.'], '≈ 138,16 m²'],
  ],
  mistakes: [
    ['Usar π(R − r)² para a coroa.', 'É π(R² − r²).'],
    ['Esquecer a fração α/360.', 'Setor é só uma parte do círculo.'],
    ['Usar área para arco.', 'Arco é comprimento: fração de 2πr.'],
  ],
  summary: ['Arco: (α/360)·2πr.', 'Setor: (α/360)·πr².', 'Coroa: π(R² − r²).'],
  checks: [['Arco de 180° num círculo de raio 4?', '4π']],
  links: [[5, 'Comprimento e área do círculo.'], [7, 'Ângulos centrais e arcos.'], ['m15.t07', 'Radianos medem ângulos pelo arco.']],
  exercises: [
    mc('EASY', 'direct', 'area-setor', 'Qual a área de um setor de 90° num círculo de raio 8 cm, em função de π?', '16π cm²', [['64π cm²', '64π é o círculo inteiro.'], ['4π cm²', '4π é o arco (1/4 de 16π).'], ['32π cm²', '90° é 1/4: 64π/4 = 16π.']], ['Fração 1/4.', '64π/4 = 16π.']),
    mc('EASY', 'concept', 'fracao-setor', 'Um setor de 120° corresponde a que fração do círculo?', '1/3', [['1/4', '1/4 seria 90°.'], ['1/2', '1/2 seria 180°.'], ['1/6', '1/6 seria 60°.']], ['120/360 = 1/3.']),
    mc('MEDIUM', 'direct', 'comprimento-arco', 'Qual o comprimento de um arco de 45° numa circunferência de raio 12 cm, em função de π?', '3π cm', [['18π cm', '18π é a área do setor.'], ['24π cm', '24π é a circunferência inteira.'], ['6π cm', '45° é 1/8: 24π/8 = 3π.']], ['C = 24π.', '1/8 de 24π = 3π.']),
    mc('MEDIUM', 'interpretation', 'coroa', 'Qual a área da coroa entre circunferências de raios 5 e 3, em função de π?', '16π', [['4π', 'π(R − r)² está errado; use R² − r².'], ['8π', 'π(25 − 9) = 16π.'], ['34π', 'Subtraia as áreas, não some.']], ['π(25 − 9) = 16π.']),
    mc('HARD', 'multi-step', 'setor-angulo', 'Um setor de raio 10 cm tem área 25π cm². Qual o seu ângulo central?', '90°', [['25°', 'Fração = 25π/100π = 1/4.'], ['45°', '1/4 de 360° = 90°.'], ['250°', 'Compare com a área total 100π.']], ['Fração: 25π/100π = 1/4.', '360°/4 = 90°.']),
    mc('HARD', 'context', 'setor-contexto', 'Um irrigador gira 120° e molha até 9 m de distância. Qual a área molhada? (π ≈ 3,14)', '84,78 m²', [['254,34 m²', 'Esse é o círculo inteiro.'], ['18,84 m²', '18,84 é o comprimento do arco.'], ['28,26 m²', 'É 1/3 de 81π: 27π ≈ 84,78.']], ['Fração 1/3.', '81π/3 = 27π ≈ 84,78.']),
  ],
});

const t08 = lesson(14, 8, {
  title: 'Tangência e relações geométricas',
  objective: 'Usar a perpendicularidade entre raio e tangente, a igualdade dos segmentos tangentes e a posição relativa de circunferências.',
  diagnostic: ['A tangente a uma circunferência forma que ângulo com o raio no ponto de contato?', '90°', 'Raio e tangente são perpendiculares.'],
  intro: 'Uma roda tocando o chão, uma correia passando por duas polias: tangência é encostar sem cortar. Isso cria ângulos retos e segmentos iguais que resolvem muitos problemas.',
  concepts: [['Raio e tangente', 'Tangente é a reta que só encosta na circunferência, num ponto. Nesse ponto, ela forma 90° com o raio.'], ['Tangentes de um ponto de fora', 'De um ponto fora da circunferência saem duas tangentes, e os dois pedaços até a circunferência têm o mesmo tamanho.'], ['Reta e circunferência', 'Compare a distância d do centro até a reta com o raio r. d menor que r: a reta corta em dois pontos (secante). d = r: encosta (tangente). d maior que r: não toca (externa).'], ['Duas circunferências encostadas', 'Encostadas por fora: a distância entre os centros é R + r. Uma dentro da outra, encostadas: R − r.']],
  steps: [
    ['Ligue o centro ao ponto de tangência.', 'Aparece o ângulo reto.'],
    ['Procure triângulos retângulos e aplique Pitágoras.', 'É a ferramenta usual.'],
    ['Use a igualdade dos segmentos tangentes quando houver ponto externo.', 'Simplifica perímetros.'],
  ],
  examples: [
    ['Segmento tangente', 'direct', 'Um ponto P está a 13 cm do centro de uma circunferência de raio 5 cm. Quanto mede a tangente de P até a circunferência?', ['Triângulo retângulo com hipotenusa 13 e cateto 5.', 't² = 169 − 25 = 144 → t = 12.'], '12 cm'],
    ['Circunferências tangentes', 'interpretation', 'Duas moedas de raios 1,2 cm e 1,8 cm se tocam por fora. Qual a distância entre os centros?', ['Tangentes externas: R + r.', '3 cm.'], '3 cm'],
  ],
  mistakes: [
    ['Usar o segmento PO como tangente.', 'A tangente é o cateto; PO é a hipotenusa.'],
    ['Achar que tangente corta a circunferência em dois pontos.', 'Toca em um só ponto.'],
    ['Somar raios para tangência interna.', 'Interna: R − r.'],
  ],
  summary: ['Raio ⟂ tangente.', 'Tangentes de um ponto externo são iguais.', 'd = r: tangente.', 'Centros: R + r (externas), R − r (internas).'],
  checks: [['Raio 6, distância do centro à reta 6. Posição?', 'Tangente']],
  links: [[5, 'Elementos da circunferência.'], ['m13.t07', 'Pitágoras nos triângulos com a tangente.'], ['m17.t07', 'Circunferência no plano cartesiano.']],
  exercises: [
    mc('EASY', 'concept', 'raio-tangente', 'O ângulo entre o raio e a reta tangente no ponto de contato é:', '90°', [['45°', 'Raio e tangente são perpendiculares.'], ['180°', 'Eles não estão alinhados.'], ['Depende do raio', 'É sempre 90°.']], ['Propriedade da tangente.']),
    mc('EASY', 'direct', 'posicao-reta', 'Uma reta está a 4 cm do centro de uma circunferência de raio 7 cm. Ela é:', 'secante', [['tangente', 'Tangente teria d = r = 7.'], ['externa', 'Externa teria d > 7.'], ['diâmetro', 'O diâmetro passa pelo centro (d = 0).']], ['d = 4 < 7: corta em dois pontos.']),
    mc('MEDIUM', 'direct', 'tangente-pitagoras', 'Um ponto está a 10 cm do centro de uma circunferência de raio 6 cm. Quanto mede o segmento tangente?', '8 cm', [['4 cm', '10 − 6 não é a tangente.'], ['16 cm', 'Use Pitágoras: 100 − 36.'], ['√136 cm', 'Subtraia: t² = 100 − 36.']], ['t² = 10² − 6² = 64.', 't = 8.']),
    mc('MEDIUM', 'interpretation', 'tangentes-iguais', 'De um ponto P traçam-se tangentes PA e PB a uma circunferência. Se PA = 3x − 2 e PB = x + 6, quanto mede PA?', '10', [['4', '4 é o x.'], ['12', '3x − 2 = x + 6 → x = 4; PA = 10.'], ['6', 'PA = 3·4 − 2.']], ['Tangentes iguais: 3x − 2 = x + 6.', 'x = 4 → PA = 10.']),
    mc('HARD', 'multi-step', 'circunferencias-tangentes', 'Duas circunferências tangentes internamente têm centros a 3 cm um do outro e o raio maior mede 8 cm. Quanto mede o menor?', '5 cm', [['11 cm', 'Interna: R − r = 3.'], ['3 cm', '3 é a distância.'], ['2,67 cm', 'r = 8 − 3 = 5.']], ['R − r = d.', 'r = 8 − 3 = 5.']),
    mc('HARD', 'context', 'correia', 'Duas polias de raio 10 cm cada, com centros a 50 cm, são ligadas por uma correia esticada (sem cruzar). Quanto mede a correia? (π ≈ 3,14)', '162,8 cm', [['100 cm', 'Faltam as duas meias-voltas nas polias.'], ['131,4 cm', 'São duas metades: 2·(π·10) = 62,8.'], ['162,8 m', 'A unidade é centímetro.']], ['Trechos retos: 2·50 = 100.', 'Duas meias-voltas = uma volta: 2π·10 = 62,8.', 'Total: 162,8 cm.']),
  ],
});

const t09 = lesson(14, 9, {
  title: 'Simetria, rotação e translação',
  objective: 'Reconhecer eixos de simetria e aplicar reflexões, rotações e translações a figuras e a pontos do plano cartesiano.',
  diagnostic: ['Quantos eixos de simetria tem um quadrado?', '4', '2 pelas diagonais e 2 pelos pontos médios dos lados.'],
  intro: 'Borboletas, logotipos, azulejos e mandalas usam simetria. Mover uma figura sem deformá-la (refletir, girar ou deslizar) é uma transformação que preserva forma e tamanho.',
  concepts: [['Reflexão (espelho)', 'Cada ponto vai para o outro lado de uma reta (o eixo), à mesma distância, como num espelho. Pelo eixo x: (a, b) vira (a, −b). Pelo eixo y: (a, b) vira (−a, b).'], ['Rotação (giro)', 'Gira a figura em torno de um ponto. Girando 90° no sentido anti-horário em torno da origem: (a, b) vira (−b, a). Girando 180°: (a, b) vira (−a, −b).'], ['Translação (deslizar)', 'Arrasta a figura sem girar: (a, b) vira (a + h, b + k).'], ['O que não muda', 'Nesses três movimentos a figura não muda de tamanho nem de forma: distâncias, ângulos e áreas continuam iguais.']],
  steps: [
    ['Identifique o tipo de movimento: espelhar, girar ou deslizar.', 'Cada tipo tem uma regra.'],
    ['Aplique a regra a cada vértice.', 'A figura é definida pelos vértices.'],
    ['Ligue os novos vértices e confira que forma e tamanho se mantêm.', 'Isometria não deforma.'],
  ],
  examples: [
    ['Transformando um ponto', 'direct', 'Aplique a P(3, 1): reflexão no eixo y, depois translação de (2, 4).', ['Reflexão: (−3, 1).', 'Translação: (−1, 5).'], '(−1, 5)'],
    ['Eixos de simetria', 'interpretation', 'Quantos eixos de simetria tem um hexágono regular?', ['3 eixos por vértices opostos.', '3 eixos por pontos médios de lados opostos.'], '6'],
  ],
  mistakes: [
    ['Achar que o retângulo tem eixos pelas diagonais.', 'Refletindo pela diagonal o retângulo não coincide consigo (só no quadrado).'],
    ['Na reflexão no eixo x, trocar o sinal de x.', 'No eixo x muda o sinal de y.'],
    ['Achar que a figura muda de tamanho.', 'Isometrias preservam medidas.'],
  ],
  summary: ['Reflexão: espelho em um eixo.', 'Rotação: giro em torno de um centro.', 'Translação: deslizamento (a + h, b + k).', 'Nenhuma muda tamanho ou forma.'],
  checks: [['Rotação de 180° de (2, −5) em torno da origem?', '(−2, 5)']],
  links: [[1, 'Polígonos e suas propriedades.'], ['m08.t04', 'Coordenadas no plano cartesiano.'], ['m10.t05', 'Deslocamentos de gráficos são translações.']],
  exercises: [
    mc('EASY', 'direct', 'reflexao-eixo-x', 'Qual a imagem de P(4, −2) pela reflexão no eixo x?', '(4, 2)', [['(−4, −2)', 'Essa é a reflexão no eixo y.'], ['(−4, 2)', 'Essa é a rotação de 180°.'], ['(2, 4)', 'Trocar coordenadas é reflexão na reta y = x.']], ['Eixo x: troca o sinal de y.']),
    mc('EASY', 'concept', 'eixos-simetria', 'Quantos eixos de simetria tem um triângulo equilátero?', '3', [['1', '1 eixo é do isósceles não equilátero.'], ['6', '6 é do hexágono regular.'], ['0', 'Cada altura é um eixo.']], ['Um eixo por vértice: 3.']),
    mc('MEDIUM', 'direct', 'rotacao-90', 'Qual a imagem de P(3, 1) pela rotação de 90° no sentido anti-horário em torno da origem?', '(−1, 3)', [['(1, −3)', 'Essa é a rotação de 90° no sentido horário.'], ['(−3, −1)', 'Essa é a rotação de 180°.'], ['(1, 3)', 'Essa é a reflexão na reta y = x.']], ['(a, b) → (−b, a).', '(3, 1) → (−1, 3).']),
    mc('MEDIUM', 'interpretation', 'isometria', 'Um triângulo de área 12 cm² sofre uma rotação de 60°. Qual a área da imagem?', '12 cm²', [['24 cm²', 'Rotação não muda o tamanho.'], ['6 cm²', 'Área é preservada.'], ['72 cm²', 'O ângulo de rotação não multiplica a área.']], ['Rotações são isometrias: área igual.']),
    mc('HARD', 'multi-step', 'composicao-transformacoes', 'O ponto A(−2, 5) é transladado por (4, −3) e depois refletido no eixo y. Qual o resultado?', '(−2, 2)', [['(2, 2)', 'Depois da translação, (2, 2); a reflexão no eixo y troca o sinal de x.'], ['(2, −2)', 'Reflexão no eixo y não muda y.'], ['(−6, 8)', 'A translação soma (4, −3).']], ['Translação: (2, 2).', 'Reflexão no eixo y: (−2, 2).']),
    mc('HARD', 'context', 'simetria-contexto', 'Um logotipo é formado por um quadrado com um círculo centrado nele. Quantos eixos de simetria tem o logotipo?', '4', [['1', 'O círculo centrado não reduz as simetrias do quadrado.'], ['Infinitos', 'O círculo tem infinitos, mas o quadrado limita a 4.'], ['2', 'As diagonais também são eixos.']], ['O conjunto mantém as simetrias comuns às duas figuras.', 'Quadrado: 4 eixos, todos também do círculo.']),
  ],
});

export const M14_LESSONS = byId([t01, t02, t03, t04, t05, t07, t06, t08, t09]);
