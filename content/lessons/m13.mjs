// Módulo 13 · Geometria plana I
import {lesson, mc, num, byId} from './authoring.mjs';

const t01 = lesson(13, 1, {
  title: 'Ponto, reta, segmento e ângulo',
  objective: 'Reconhecer os elementos básicos da geometria e classificar e relacionar ângulos (complementares, suplementares e opostos pelo vértice).',
  diagnostic: ['Dois ângulos opostos pelo vértice medem 3x e 60°. Quanto vale x?', '20', 'Ângulos opostos pelo vértice são iguais: 3x = 60°.'],
  intro: 'Toda figura geométrica é feita de pontos, retas e ângulos. Antes de calcular áreas ou usar Pitágoras, vale dominar essa linguagem e as relações mais simples entre ângulos.',
  concepts: [['Reta, semirreta e segmento', 'A reta não tem começo nem fim. A semirreta tem um ponto de partida e segue para um lado só (como um raio de lanterna). O segmento AB vai de A até B: tem começo, fim e medida.'], ['Ângulo', 'É a abertura entre duas semirretas que saem do mesmo ponto (o vértice). Agudo: menos de 90°. Reto: 90° (canto de folha). Obtuso: entre 90° e 180°. Raso: 180° (meia volta).'], ['Complementares e suplementares', 'Complementares somam 90°; suplementares somam 180°. Dois ângulos lado a lado sobre uma reta sempre somam 180°.'], ['Opostos pelo vértice', 'Quando duas retas se cruzam, formam um “X”. Os ângulos de frente um para o outro são iguais.']],
  steps: [
    ['Identifique no desenho quais ângulos estão juntos numa reta (somam 180°) ou opostos (iguais).', 'São as duas relações mais usadas.'],
    ['Escreva a equação com as medidas.', 'Transforma o desenho em álgebra.'],
    ['Resolva e confira se os ângulos fazem sentido (positivos, coerentes com o desenho).', 'Evita respostas impossíveis.'],
  ],
  examples: [
    ['Retas que se cruzam', 'direct', 'Duas retas se cruzam formando, lado a lado, ângulos de (2x + 10)° e (4x + 50)°. Quanto mede cada um?', ['Lado a lado numa reta: somam 180°.', '6x + 60 = 180 → x = 20.', 'Ângulos: 50° e 130°.'], '50° e 130°'],
    ['Complemento e suplemento', 'interpretation', 'O suplemento de um ângulo é o triplo do seu complemento. Quanto mede?', ['180 − x = 3(90 − x).', '180 − x = 270 − 3x → 2x = 90.', 'x = 45°.'], '45°'],
  ],
  mistakes: [
    ['Confundir complementar (90°) com suplementar (180°).', 'Complementar completa um ângulo reto; suplementar, um raso.'],
    ['Achar que ângulos lado a lado são iguais.', 'Lado a lado numa reta, eles somam 180°; os opostos é que são iguais.'],
    ['Tratar reta e segmento como a mesma coisa.', 'Segmento tem medida; reta é infinita.'],
  ],
  summary: ['Agudo < 90°, reto 90°, obtuso entre 90° e 180°.', 'Complementares: 90°; suplementares: 180°.', 'Opostos pelo vértice são iguais.'],
  checks: [['Complemento de 35°?', '55°'], ['Suplemento de 110°?', '70°']],
  links: [['m05.t04', 'Medidas de ângulos em graus.'], [2, 'Paralelas cortadas por transversal geram ângulos iguais.'], [4, 'A soma dos ângulos do triângulo usa essas relações.']],
  exercises: [
    mc('EASY', 'direct', 'complementar', 'Qual o complemento de 28°?', '62°', [['152°', '152° é o suplemento.'], ['28°', 'Complemento é o que falta para 90°.'], ['72°', '90 − 28 = 62.']], ['90° − 28° = 62°.']),
    mc('EASY', 'concept', 'opostos-vertice', 'Quando duas retas se cruzam, os ângulos opostos pelo vértice são:', 'iguais', [['complementares', 'Eles não precisam somar 90°.'], ['suplementares', 'Suplementares são os ângulos lado a lado.'], ['sempre retos', 'Só se as retas forem perpendiculares.']], ['Opostos pelo vértice têm a mesma medida.']),
    mc('MEDIUM', 'direct', 'suplementares-equacao', 'Dois ângulos lado a lado numa reta medem 3x e x + 20°. Quanto mede o maior?', '120°', [['40°', '40 é o x; o maior é 3x.'], ['60°', 'Esse é o menor, x + 20.'], ['45°', '4x + 20 = 180 → x = 40.']], ['3x + x + 20 = 180.', 'x = 40.', 'Maior: 3·40 = 120°.']),
    mc('MEDIUM', 'interpretation', 'complemento-suplemento', 'O suplemento de um ângulo mede 130°. Quanto mede o complemento desse mesmo ângulo?', '40°', [['50°', '50° é o ângulo; o complemento é 90 − 50.'], ['140°', 'Complemento é para 90°.'], ['130°', '130° é o suplemento.']], ['Ângulo: 180 − 130 = 50°.', 'Complemento: 90 − 50 = 40°.']),
    mc('HARD', 'multi-step', 'angulos-equacao', 'Um ângulo mede o dobro do seu complemento. Qual o seu suplemento?', '120°', [['60°', '60° é o próprio ângulo.'], ['30°', '30° é o complemento.'], ['90°', 'x = 2(90 − x) → x = 60; 180 − 60 = 120.']], ['x = 2(90 − x) → 3x = 180 → x = 60°.', 'Suplemento: 120°.']),
    mc('HARD', 'context', 'angulos-relogio', 'Às 3 h 30 min, qual o menor ângulo entre os ponteiros de um relógio?', '75°', [['90°', 'O ponteiro das horas já andou meia hora: 15° além do 3.'], ['105°', '105° é a posição do ponteiro das horas, medida a partir do 12.'], ['60°', 'O ponteiro dos minutos está no 6 (180°) e o das horas em 105°.']], ['Minutos no 6: 180°.', 'Horas: 3·30° + 15° = 105°.', 'Diferença: 75°.']),
  ],
});

const t02 = lesson(13, 2, {
  title: 'Retas paralelas e transversais',
  objective: 'Identificar ângulos correspondentes, alternos e colaterais formados por paralelas e uma transversal, e usá-los para calcular medidas.',
  diagnostic: ['Duas paralelas são cortadas por uma transversal; um dos ângulos agudos mede 50°. Quanto medem os obtusos?', '130°', 'Agudo e obtuso somam 180°.'],
  intro: 'Trilhos de trem, linhas de um caderno e as ruas de um bairro planejado são paralelas. Quando uma reta as atravessa, formam-se 8 ângulos com apenas duas medidas diferentes.',
  concepts: [['Paralelas e transversal', 'Paralelas são retas que nunca se encontram, como trilhos de trem. A transversal é uma reta que corta as duas.'], ['Correspondentes', 'Estão na mesma posição em cada cruzamento (por exemplo, “em cima, à direita” nos dois). São iguais.'], ['Alternos', 'Ficam em lados opostos da transversal, os dois entre as paralelas (internos) ou os dois fora (externos). São iguais. Formam um “Z”.'], ['Colaterais', 'Ficam do mesmo lado da transversal, os dois entre as paralelas (ou os dois fora). Somam 180°.']],
  steps: [
    ['Confirme que as retas são paralelas.', 'As igualdades só valem com paralelas.'],
    ['Classifique os ângulos pela posição.', 'A posição diz se são iguais ou suplementares.'],
    ['Monte a equação e resolva.', 'Igual = iguale; colateral = some 180°.'],
  ],
  examples: [
    ['Alternos internos', 'direct', 'Alternos internos medem 2x + 15° e 85°. Quanto vale x?', ['Alternos internos são iguais.', '2x + 15 = 85 → x = 35.'], 'x = 35'],
    ['Ângulo entre paralelas', 'interpretation', 'Entre duas paralelas, um ponto P forma um "bico" com ângulos de 30° e 45° nas paralelas. Qual o ângulo em P?', ['Trace por P uma paralela às duas.', 'O ângulo em P é a soma dos alternos: 30° + 45°.'], '75°'],
  ],
  mistakes: [
    ['Usar as igualdades sem que as retas sejam paralelas.', 'Sem paralelismo não há garantia.'],
    ['Igualar ângulos colaterais.', 'Colaterais somam 180°.'],
    ['Esquecer que há só duas medidas entre os 8 ângulos.', 'Cada ângulo é igual ao agudo ou ao obtuso.'],
  ],
  summary: ['Correspondentes e alternos: iguais.', 'Colaterais: somam 180°.', 'Só duas medidas: agudo e seu suplemento.'],
  checks: [['Colaterais internos com um de 70°: o outro?', '110°']],
  links: [[1, 'Usa ângulos suplementares e opostos.'], [4, 'Prova a soma 180° dos ângulos do triângulo.'], [6, 'Tales usa feixes de paralelas.']],
  exercises: [
    mc('EASY', 'direct', 'correspondentes', 'Dois ângulos correspondentes medem 3x e 72°. Quanto vale x?', '24', [['36', '3x = 72 → x = 24.'], ['72', '72 é a medida, não x.'], ['36°', 'Divida 72 por 3.']], ['Correspondentes são iguais.', '3x = 72 → x = 24.']),
    mc('EASY', 'concept', 'colaterais', 'Ângulos colaterais internos formados por paralelas e uma transversal são:', 'suplementares', [['iguais', 'Iguais são os alternos e os correspondentes.'], ['complementares', 'Eles somam 180°, não 90°.'], ['sempre retos', 'Só se a transversal for perpendicular.']], ['Colaterais somam 180°.']),
    mc('MEDIUM', 'direct', 'colaterais-equacao', 'Colaterais internos medem x + 30° e 2x. Quanto mede o maior?', '100°', [['50°', '50 é o valor de x.'], ['80°', '80° é o menor dos dois.'], ['90°', 'Resolva 3x + 30 = 180: x = 50.']], ['x + 30 + 2x = 180.', '3x = 150 → x = 50.', 'Ângulos: 80° e 100°.']),
    mc('MEDIUM', 'interpretation', 'alternos', 'Uma transversal corta duas paralelas. Um ângulo agudo mede 65°. Quantos dos 8 ângulos medem 115°?', '4', [['2', 'Há 4 agudos e 4 obtusos.'], ['1', 'Os obtusos aparecem nos dois cruzamentos.'], ['8', 'Metade dos ângulos é aguda.']], ['Cada cruzamento: 2 agudos e 2 obtusos.', 'Dois cruzamentos: 4 obtusos de 115°.']),
    mc('HARD', 'multi-step', 'bico-paralelas', 'Entre duas paralelas, um ponto P liga-se às duas retas formando ângulos de 38° e 47° com elas (do mesmo lado). Quanto mede o ângulo em P?', '85°', [['95°', 'O ângulo em P é a soma dos alternos: 38 + 47.'], ['9°', 'Não se subtraem.'], ['180°', 'P não está sobre uma reta.']], ['Trace por P uma paralela.', 'Ângulo em P = 38° + 47° = 85°.']),
    mc('HARD', 'context', 'paralelas-contexto', 'Uma rua corta duas avenidas paralelas. Na primeira esquina, o ângulo agudo entre a rua e a avenida é 3x − 12°; na segunda, o ângulo correspondente é x + 36°. Quanto mede esse ângulo?', '60°', [['24°', '24 é o x.'], ['72°', '3x − 12 = x + 36 → x = 24; ângulo = 60°.'], ['120°', '120° é o obtuso.']], ['Correspondentes: 3x − 12 = x + 36.', 'x = 24.', 'Ângulo: 60°.']),
  ],
});

const t03 = lesson(13, 3, {
  title: 'Triângulos e classificação',
  objective: 'Classificar triângulos pelos lados e pelos ângulos e verificar a condição de existência (desigualdade triangular).',
  diagnostic: ['Existe triângulo com lados 2, 3 e 7?', 'Não', '2 + 3 = 5 < 7: os lados não se fecham.'],
  intro: 'O triângulo é a figura mais simples e mais rígida: por isso aparece em telhados, pontes e torres. Saber classificá-lo e reconhecer quando ele existe é o primeiro passo.',
  concepts: [['Pelos lados', 'Equilátero: os 3 lados iguais. Isósceles: 2 lados iguais. Escaleno: os 3 lados diferentes.'], ['Pelos ângulos', 'Acutângulo: os 3 ângulos agudos. Retângulo: tem um ângulo de 90°. Obtusângulo: tem um ângulo maior que 90°.'], ['Existe ou não existe?', 'Cada lado precisa ser menor que a soma dos outros dois. Basta conferir o maior lado: com 2, 3 e 6 não dá, porque 6 é maior que 2 + 3.'], ['Lado grande, ângulo grande', 'De frente para o maior lado fica o maior ângulo. No isósceles, os dois ângulos da base são iguais.']],
  steps: [
    ['Ordene os lados e verifique se o maior é menor que a soma dos outros.', 'Garante que o triângulo existe.'],
    ['Classifique pelos lados comparando as medidas.', 'Conta quantos são iguais.'],
    ['Classifique pelos ângulos olhando o maior ângulo.', 'Ele decide se é acutângulo, retângulo ou obtusângulo.'],
  ],
  examples: [
    ['Existência', 'direct', 'Para quais valores inteiros de x existe triângulo de lados 4, 7 e x?', ['|7 − 4| < x < 7 + 4.', '3 < x < 11.', 'x = 4, 5, …, 10.'], '7 valores (4 a 10)'],
    ['Isósceles', 'interpretation', 'Um triângulo isósceles tem ângulo do vértice de 40°. Quanto mede cada ângulo da base?', ['Base: dois ângulos iguais.', '2b + 40 = 180 → b = 70.'], '70°'],
  ],
  mistakes: [
    ['Verificar só um par de lados.', 'Confira o maior lado contra a soma dos outros dois.'],
    ['Achar que todo isósceles é equilátero.', 'Equilátero é um caso especial de isósceles, não o contrário.'],
    ['Classificar pelo lado o que é pelo ângulo.', 'Retângulo e obtusângulo falam de ângulos.'],
  ],
  summary: ['Lados: equilátero, isósceles, escaleno.', 'Ângulos: acutângulo, retângulo, obtusângulo.', 'Maior lado < soma dos outros.', 'Maior lado ↔ maior ângulo.'],
  checks: [['Lados 5, 5, 8: classificação pelos lados?', 'Isósceles']],
  links: [[1, 'Classificação de ângulos.'], [4, 'Soma dos ângulos internos.'], [7, 'Triângulos retângulos e Pitágoras.']],
  exercises: [
    mc('EASY', 'concept', 'classificar-triangulo', 'Um triângulo com lados 6 cm, 6 cm e 9 cm é:', 'isósceles', [['equilátero', 'Os três lados precisariam ser iguais.'], ['escaleno', 'Há dois lados iguais.'], ['retângulo', 'Retângulo é classificação por ângulo.']], ['Dois lados iguais: isósceles.']),
    mc('EASY', 'direct', 'existencia-triangulo', 'Com qual trio de medidas é possível formar um triângulo?', '5, 7 e 10', [['2, 4 e 7', '2 + 4 = 6 < 7.'], ['3, 5 e 8', '3 + 5 = 8: os lados ficam "deitados".'], ['1, 1 e 3', '1 + 1 < 3.']], ['10 < 5 + 7 = 12 ✓.']),
    mc('MEDIUM', 'interpretation', 'existencia-intervalo', 'Dois lados de um triângulo medem 6 e 9. Quantos valores inteiros pode ter o terceiro lado?', '11', [['15', '3 < x < 15: inteiros de 4 a 14.'], ['12', 'x = 3 e x = 15 não valem.'], ['9', 'Conte 4, 5, …, 14.']], ['9 − 6 < x < 9 + 6.', '3 < x < 15.', '4 a 14: 11 valores.']),
    mc('MEDIUM', 'direct', 'isosceles-angulos', 'Num triângulo isósceles, cada ângulo da base mede 52°. Quanto mede o ângulo do vértice?', '76°', [['52°', 'O vértice é o ângulo diferente.'], ['128°', '180 − 52 conta só um ângulo da base.'], ['64°', '180 − 104 = 76.']], ['180 − 2·52 = 76°.']),
    mc('HARD', 'multi-step', 'perimetro-isosceles', 'Um triângulo isósceles tem perímetro 30 cm e um lado de 12 cm. Quais as possíveis medidas dos outros lados?', '12 e 6, ou 9 e 9', [['Só 9 e 9', '12 também pode ser um dos lados iguais: 12, 12, 6.'], ['Só 12 e 6', '12 também pode ser a base: 9, 9, 12.'], ['15 e 3', 'Nenhum par igual.']], ['Se 12 é lado igual: 12, 12, 6 (existe).', 'Se 12 é a base: 9, 9, 12 (existe).']),
    mc('HARD', 'context', 'maior-angulo', 'Num terreno triangular os lados medem 30 m, 40 m e 60 m. Qual é a classificação quanto aos ângulos?', 'obtusângulo', [['retângulo', '30² + 40² = 2 500, mas 60² = 3 600.'], ['acutângulo', '60² > 30² + 40²: o maior ângulo é obtuso.'], ['equiângulo', 'Lados diferentes, ângulos diferentes.']], ['Compare o quadrado do maior lado com a soma dos outros dois.', '3 600 > 2 500 → obtusângulo.']),
  ],
});

const t04 = lesson(13, 4, {
  title: 'Soma dos ângulos',
  objective: 'Usar a soma dos ângulos internos do triângulo (180°), o ângulo externo e a soma dos ângulos internos de polígonos.',
  diagnostic: ['Dois ângulos de um triângulo medem 50° e 60°. Quanto mede o terceiro?', '70°', '180 − 110 = 70.'],
  intro: 'Recorte os três cantos de um triângulo de papel e junte-os: eles formam um ângulo raso, 180°. Essa propriedade resolve muitos problemas e se estende a qualquer polígono.',
  concepts: [['No triângulo', 'Os três ângulos de qualquer triângulo somam 180°.'], ['Ângulo externo', 'É o ângulo de fora, formado ao prolongar um lado. Ele é igual à soma dos dois ângulos internos que não estão encostados nele.'], ['Nos polígonos', 'Um polígono de n lados pode ser dividido em n − 2 triângulos. Por isso a soma dos ângulos internos é (n − 2) · 180°. Quadrilátero: 2 · 180° = 360°.'], ['Ângulos externos', 'Em qualquer polígono convexo (sem “bico para dentro”), os ângulos externos somam 360°: é uma volta completa.']],
  steps: [
    ['Identifique quantos lados tem a figura.', 'Define a soma total.'],
    ['Escreva a equação: soma dos ângulos = total.', 'Traduz o problema.'],
    ['Resolva e confira se todos os ângulos são positivos.', 'Garante que a figura existe.'],
  ],
  examples: [
    ['Ângulo externo', 'direct', 'Num triângulo, dois ângulos internos medem 45° e 70°. Quanto mede o externo no terceiro vértice?', ['Externo = soma dos internos não adjacentes.', '45° + 70° = 115°.'], '115°'],
    ['Hexágono', 'interpretation', 'Qual a soma dos ângulos internos de um hexágono?', ['n = 6.', '(6 − 2)·180° = 720°.'], '720°'],
  ],
  mistakes: [
    ['Usar 360° para triângulo.', '360° é a soma do quadrilátero.'],
    ['Usar n·180° para polígonos.', 'São (n − 2)·180°: o polígono se divide em n − 2 triângulos.'],
    ['Somar o externo com os três internos.', 'O externo é suplementar do interno adjacente.'],
  ],
  summary: ['Triângulo: 180°.', 'Externo = soma dos dois internos opostos.', 'Polígono: (n − 2)·180°.', 'Externos: 360°.'],
  checks: [['Soma dos internos de um pentágono?', '540°']],
  links: [[2, 'A prova usa paralelas e ângulos alternos.'], [3, 'Classificação de triângulos.'], ['m14.t02', 'Polígonos regulares dividem a soma igualmente.']],
  exercises: [
    mc('EASY', 'direct', 'soma-triangulo', 'Os ângulos de um triângulo medem x, 2x e 3x. Quanto vale x?', '30°', [['60°', '6x = 180 → x = 30.'], ['45°', 'Use 180°, não 270°.'], ['20°', 'Isso seria 9x = 180.']], ['x + 2x + 3x = 180.', 'x = 30°.']),
    mc('EASY', 'concept', 'soma-poligono', 'Qual a soma dos ângulos internos de um quadrilátero?', '360°', [['180°', '180° é do triângulo.'], ['540°', '540° é do pentágono.'], ['720°', '(4 − 2)·180° = 360°.']], ['(4 − 2)·180° = 360°.']),
    mc('MEDIUM', 'direct', 'angulo-externo', 'Um ângulo externo de um triângulo mede 130° e um dos internos não adjacentes mede 55°. Quanto mede o outro interno não adjacente?', '75°', [['50°', '50° é o interno adjacente ao externo.'], ['125°', 'Externo = soma: 130 − 55.'], ['185°', 'Não se somam.']], ['130° = 55° + x.', 'x = 75°.']),
    mc('MEDIUM', 'interpretation', 'lados-poligono', 'A soma dos ângulos internos de um polígono é 1 440°. Quantos lados ele tem?', '10', [['8', '(8 − 2)·180 = 1 080.'], ['12', '(12 − 2)·180 = 1 800.'], ['16', '1 440 ÷ 90 não é a fórmula.']], ['(n − 2)·180 = 1 440.', 'n − 2 = 8 → n = 10.']),
    mc('HARD', 'multi-step', 'angulos-poligono', 'Num pentágono, os ângulos internos medem x, x + 10°, x + 20°, x + 30° e x + 40°. Quanto mede o maior?', '128°', [['88°', '88° é o x, o menor.'], ['108°', '108° é a média.'], ['140°', '5x + 100 = 540 → x = 88.']], ['Soma: 540°.', '5x + 100 = 540 → x = 88.', 'Maior: 128°.']),
    mc('HARD', 'context', 'angulos-contexto', 'Uma pipa tem forma de quadrilátero com ângulos de 120°, 60° e 90°. Quanto mede o quarto ângulo?', '90°', [['270°', 'A soma de um quadrilátero é 360°.'], ['30°', '120 + 60 + 90 = 270; 360 − 270 = 90.'], ['180°', 'Faltam 90° para completar 360°.']], ['360 − (120 + 60 + 90) = 90°.']),
  ],
});

const t06 = lesson(13, 6, {
  title: 'Teorema de Tales',
  objective: 'Aplicar o teorema de Tales: um feixe de paralelas determina segmentos proporcionais em duas transversais.',
  diagnostic: ['Se a/b = 3/4 e b = 12, quanto vale a?', '9', 'a = 3·12/4.'],
  intro: 'Tales teria medido a altura de uma pirâmide comparando sombras. O teorema que leva seu nome diz que retas paralelas "cortam" outras retas em partes proporcionais.',
  concepts: [['Feixe de paralelas', 'São três ou mais retas paralelas, como as linhas de um caderno.'], ['O teorema', 'Se duas retas transversais cortam essas paralelas, os pedaços que se formam numa transversal são proporcionais aos pedaços da outra. Ex.: se numa os pedaços medem 2 e 3, e na outra o primeiro mede 4, o segundo mede 6.'], ['No triângulo', 'Uma reta paralela a um dos lados divide os outros dois lados na mesma proporção.']],
  steps: [
    ['Identifique as paralelas e as transversais.', 'O teorema exige paralelas.'],
    ['Escreva a proporção ligando segmentos correspondentes.', 'Mesma posição nas duas transversais.'],
    ['Multiplique cruzado e resolva.', 'É uma proporção.'],
  ],
  examples: [
    ['Feixe', 'direct', 'Numa transversal os segmentos medem 4 e 6; na outra, x e 9. Quanto vale x?', ['4/6 = x/9.', 'x = 36/6 = 6.'], 'x = 6'],
    ['Terrenos', 'context', 'Três ruas paralelas cortam duas avenidas. Na avenida A os quarteirões medem 30 m e 45 m; na B o primeiro mede 40 m. Quanto mede o segundo?', ['30/45 = 40/x.', 'x = 40·45/30 = 60.'], '60 m'],
  ],
  mistakes: [
    ['Montar a proporção com segmentos que não se correspondem.', 'Compare o mesmo "andar" das paralelas nas duas transversais.'],
    ['Aplicar sem paralelas.', 'Sem paralelismo não há proporção garantida.'],
    ['Somar em vez de multiplicar cruzado.', 'a/b = c/d → a·d = b·c.'],
  ],
  summary: ['Paralelas cortam transversais em partes proporcionais.', 'Compare segmentos correspondentes.', 'Resolva com produto cruzado.'],
  checks: [['Segmentos 2 e 5 numa transversal; 4 e x na outra. x?', '10']],
  links: [['m02.t02', 'Proporções.'], [2, 'Feixe de paralelas.'], [5, 'Tales leva à semelhança de triângulos.']],
  exercises: [
    mc('EASY', 'direct', 'tales', 'Num feixe de paralelas, uma transversal tem segmentos 3 e 5, e a outra 6 e x. Quanto vale x?', '10', [['8', 'Proporção: 3/5 = 6/x.'], ['2,5', 'x = 5·6/3.'], ['15', '5·6 ÷ 3 = 10.']], ['3/5 = 6/x.', 'x = 10.']),
    mc('EASY', 'concept', 'tales-condicao', 'O teorema de Tales exige que:', 'as retas que cortam as transversais sejam paralelas', [['as transversais sejam paralelas', 'As paralelas são as do feixe; as transversais podem se cruzar.'], ['os segmentos sejam iguais', 'Eles são proporcionais, não iguais.'], ['haja um ângulo reto', 'Não é necessário.']], ['Feixe de paralelas + transversais.']),
    mc('MEDIUM', 'direct', 'tales-triangulo', 'No triângulo ABC, uma reta paralela a BC corta AB em D e AC em E, com AD = 4, DB = 6 e AE = 6. Quanto mede EC?', '9', [['4', 'AD/DB = AE/EC → 4/6 = 6/EC.'], ['6', 'EC = 6·6/4.'], ['15', '15 é AC − nada: EC = 9.']], ['4/6 = 6/EC.', 'EC = 36/4 = 9.']),
    mc('MEDIUM', 'interpretation', 'tales-expressao', 'Segmentos numa transversal: x e 8. Na outra: 3 e 12. Quanto vale x?', '2', [['32', 'x/8 = 3/12 → x = 24/12.'], ['4,5', 'Confira a correspondência: x ↔ 3, 8 ↔ 12.'], ['6', 'x = 8·3/12 = 2.']], ['x/8 = 3/12.', 'x = 2.']),
    mc('HARD', 'multi-step', 'tales-total', 'Três paralelas cortam uma transversal em segmentos de 12 e 18 cm. Na outra transversal o total entre a 1ª e a 3ª paralela é 40 cm. Quanto mede o maior segmento nela?', '24 cm', [['16 cm', '16 é o menor: 40·12/30.'], ['20 cm', 'Divida 40 na razão 12 : 18, não ao meio.'], ['18 cm', '18 é da primeira transversal.']], ['Razão 12 : 18 = 2 : 3.', '40 em 5 partes: 8 cada.', 'Maior: 3·8 = 24.']),
    mc('HARD', 'context', 'tales-sombra', 'Uma vara de 2 m projeta sombra de 1,5 m no mesmo instante em que um prédio projeta sombra de 12 m. Qual a altura do prédio?', '16 m', [['9 m', 'A razão é altura/sombra = 2/1,5.'], ['18 m', '12·2/1,5 = 16.'], ['24 m', 'Não é 12·2.']], ['Raios de sol paralelos: 2/1,5 = h/12.', 'h = 16.']),
  ],
});

const t05 = lesson(13, 5, {
  title: 'Congruência e semelhança',
  objective: 'Reconhecer triângulos congruentes e semelhantes pelos casos clássicos e calcular medidas pela razão de semelhança.',
  diagnostic: ['Um triângulo tem lados 3, 4 e 5; outro, semelhante, tem o menor lado 6. Quais os outros?', '8 e 10', 'Razão 2: tudo dobra.'],
  intro: 'Uma foto ampliada, uma maquete e um mapa são figuras semelhantes: mesma forma, tamanhos diferentes. Quando também o tamanho é igual, as figuras são congruentes.',
  concepts: [['Congruentes', 'Mesma forma e mesmo tamanho: um encaixa perfeitamente sobre o outro. Para triângulos, basta conferir alguns casos: LLL (três lados iguais), LAL, ALA ou LAAo (L = lado, A = ângulo).'], ['Semelhantes', 'Mesma forma, tamanhos diferentes, como uma foto ampliada. Os ângulos são iguais e os lados são proporcionais. Para triângulos, basta ter dois ângulos iguais (caso AA).'], ['Razão de semelhança', 'Se os lados de um são k vezes os do outro, o perímetro também é k vezes maior, mas a área é k · k vezes maior.']],
  steps: [
    ['Ache os ângulos iguais para identificar os lados correspondentes.', 'Lados opostos a ângulos iguais se correspondem.'],
    ['Calcule k com um par de lados conhecidos.', 'É a razão de ampliação.'],
    ['Multiplique ou divida por k (ou k² para áreas).', 'Dá as medidas pedidas.'],
  ],
  examples: [
    ['Triângulos encaixados', 'direct', 'Num triângulo, uma paralela à base de 12 cm corta a altura de 9 cm a 3 cm do vértice. Quanto mede o segmento paralelo?', ['O triângulo pequeno é semelhante, com razão 3/9 = 1/3.', '12·1/3 = 4.'], '4 cm'],
    ['Área de maquete', 'interpretation', 'Uma maquete na escala 1 : 50 tem área de piso 80 cm². Qual a área real?', ['k = 50; área multiplica por k² = 2 500.', '80·2 500 = 200 000 cm² = 20 m².'], '20 m²'],
  ],
  mistakes: [
    ['Usar k para áreas.', 'Áreas usam k².'],
    ['Comparar lados que não se correspondem.', 'Correspondem os lados opostos a ângulos iguais.'],
    ['Achar que "parecidos" já são semelhantes.', 'Precisa de ângulos iguais (ou lados proporcionais).'],
  ],
  summary: ['Congruentes: iguais em tudo.', 'Semelhantes: ângulos iguais, lados proporcionais.', 'Triângulos: AA basta.', 'Lados ×k; áreas ×k².'],
  checks: [['Razão de semelhança 3. As áreas ficam quantas vezes maiores?', '9']],
  links: [[6, 'Tales é a base da semelhança.'], [7, 'Semelhança prova Pitágoras.'], ['m02.t06', 'Escalas são semelhança.']],
  exercises: [
    mc('EASY', 'direct', 'semelhanca-lados', 'Dois triângulos são semelhantes com razão 3. Um lado do menor mede 5 cm. Quanto mede o correspondente no maior?', '15 cm', [['8 cm', 'Semelhança multiplica, não soma.'], ['45 cm', '45 seria usar k² = 9.'], ['1,67 cm', 'O maior é 3 vezes o menor.']], ['5·3 = 15.']),
    mc('EASY', 'concept', 'caso-semelhanca', 'Para garantir que dois triângulos são semelhantes, basta que tenham:', 'dois ângulos respectivamente iguais', [['um lado igual', 'Um lado não define a forma.'], ['a mesma área', 'Áreas iguais não garantem mesma forma.'], ['o mesmo perímetro', 'Perímetro não define forma.']], ['Caso AA.']),
    mc('MEDIUM', 'interpretation', 'semelhanca-area', 'Uma foto de 10 cm × 15 cm é ampliada para 30 cm × 45 cm. A área ficou quantas vezes maior?', '9', [['3', 'Lados ×3; áreas ×3² = 9.'], ['6', 'k² = 9, não 2k.'], ['27', '27 seria volume (k³).']], ['k = 3.', 'Área: k² = 9.']),
    mc('MEDIUM', 'direct', 'semelhanca-paralela', 'Num triângulo de base 15 cm e altura 10 cm, uma paralela à base está a 4 cm do vértice. Quanto mede o segmento paralelo?', '6 cm', [['9 cm', 'A razão é 4/10, não 6/10.'], ['11 cm', 'Não se subtrai 4 de 15.'], ['3,75 cm', '15·4/10 = 6.']], ['Razão: 4/10.', '15·0,4 = 6.']),
    mc('HARD', 'multi-step', 'semelhanca-k-area', 'Dois terrenos semelhantes têm áreas 200 m² e 800 m². O menor tem perímetro 60 m. Qual o perímetro do maior?', '120 m', [['240 m', 'Áreas ×4 → lados ×2, não ×4.'], ['180 m', 'k² = 4 → k = 2.'], ['960 m', 'Perímetro usa k, não k².']], ['k² = 800/200 = 4 → k = 2.', 'Perímetro: 60·2 = 120.']),
    mc('HARD', 'context', 'semelhanca-contexto', 'Uma pessoa de 1,60 m está a 4 m de um poste e sua sombra mede 2 m (a sombra termina no mesmo ponto que a do poste). Qual a altura do poste?', '4,8 m', [['3,2 m', 'A sombra do poste é 4 + 2 = 6 m.'], ['6,4 m', '1,6·6/2 = 4,8.'], ['8 m', 'Não é 4·2.']], ['Triângulos semelhantes: 1,6/2 = h/6.', 'h = 4,8.']),
  ],
});

const t07 = lesson(13, 7, {
  title: 'Teorema de Pitágoras',
  objective: 'Usar a² = b² + c² para calcular lados de triângulos retângulos e verificar se um triângulo é retângulo.',
  diagnostic: ['Um triângulo retângulo tem catetos 3 e 4. Quanto mede a hipotenusa?', '5', '3² + 4² = 25 = 5².'],
  intro: 'Quanto mede a diagonal da TV? Qual o comprimento da escada encostada no muro? Sempre que aparece um ângulo reto, Pitágoras liga os três lados.',
  concepts: [['Hipotenusa e catetos', 'Num triângulo retângulo, a hipotenusa é o lado de frente para o ângulo reto, o maior de todos. Os outros dois lados são os catetos.'], ['O teorema', 'Hipotenusa² = cateto² + cateto² (a² = b² + c²). Ex.: catetos 3 e 4 → a² = 9 + 16 = 25 → a = 5.'], ['Ao contrário também vale', 'Se os lados de um triângulo obedecem a a² = b² + c², então ele é retângulo.'], ['Ternas famosas', '3-4-5, 5-12-13, 8-15-17 e seus múltiplos (6-8-10, 9-12-15…). Decorar ajuda a ganhar tempo.']],
  steps: [
    ['Identifique o ângulo reto e a hipotenusa.', 'A hipotenusa fica sozinha num lado da igualdade.'],
    ['Escreva a² = b² + c² com os dados.', 'Monta a equação.'],
    ['Resolva e tire a raiz (valor positivo).', 'Medidas são positivas.'],
  ],
  examples: [
    ['Achando um cateto', 'direct', 'Hipotenusa 13 e um cateto 5. Quanto mede o outro cateto?', ['13² = 5² + c².', '169 − 25 = 144.', 'c = 12.'], '12'],
    ['Escada', 'context', 'Uma escada de 5 m encosta num muro com o pé a 1,4 m da parede. A que altura ela toca o muro?', ['5² = 1,4² + h².', 'h² = 25 − 1,96 = 23,04.', 'h = 4,8.'], '4,8 m'],
  ],
  mistakes: [
    ['Somar quadrados quando se procura um cateto.', 'Cateto: subtraia — c² = a² − b².'],
    ['Somar os lados: 3 + 4 = 7.', 'São os quadrados que se somam.'],
    ['Usar Pitágoras em triângulo não retângulo.', 'Só vale com ângulo de 90°.'],
  ],
  summary: ['a² = b² + c².', 'Hipotenusa: maior lado, oposto ao reto.', 'Cateto: c² = a² − b².', 'Ternas: 3-4-5, 5-12-13.'],
  checks: [['Diagonal de um quadrado de lado 1?', '√2']],
  links: [['m04.t05', 'É preciso extrair raízes.'], [8, 'Outras relações do triângulo retângulo.'], ['m17.t01', 'A distância entre pontos é Pitágoras no plano.']],
  exercises: [
    mc('EASY', 'direct', 'pitagoras-hipotenusa', 'Os catetos de um triângulo retângulo medem 6 e 8. Quanto mede a hipotenusa?', '10', [['14', 'Some os quadrados, não os lados.'], ['100', '100 é a²; a = 10.'], ['√28', '6² + 8² = 100.']], ['a² = 36 + 64 = 100.', 'a = 10.']),
    mc('EASY', 'concept', 'reciproca-pitagoras', 'Qual trio de medidas forma um triângulo retângulo?', '9, 12 e 15', [['4, 5 e 6', '4² + 5² = 41 ≠ 36.'], ['5, 6 e 8', '25 + 36 = 61 ≠ 64.'], ['7, 8 e 10', '49 + 64 = 113 ≠ 100.']], ['81 + 144 = 225 = 15².']),
    mc('MEDIUM', 'direct', 'pitagoras-cateto', 'A hipotenusa mede 17 e um cateto mede 8. Quanto mede o outro?', '15', [['9', 'Subtraia os quadrados: 289 − 64.'], ['√353', 'Para cateto, subtraia: 289 − 64 = 225.'], ['25', '17 + 8 não é a regra.']], ['c² = 289 − 64 = 225.', 'c = 15.']),
    mc('MEDIUM', 'interpretation', 'diagonal-retangulo', 'Uma TV tem tela de 80 cm × 60 cm. Quanto mede a diagonal?', '100 cm', [['140 cm', 'A diagonal é a hipotenusa: √(80² + 60²).'], ['70 cm', 'Não é a média.'], ['10 000 cm', '10 000 é d²; d = 100.']], ['d² = 6 400 + 3 600 = 10 000.', 'd = 100.']),
    mc('HARD', 'multi-step', 'diagonal-cubo', 'Qual a diagonal de uma caixa de 3 cm × 4 cm × 12 cm (de um canto ao oposto)?', '13 cm', [['19 cm', 'Não se somam as arestas.'], ['5 cm', '5 é a diagonal da base 3 × 4.'], ['√153 cm', 'd² = 3² + 4² + 12² = 169.']], ['Diagonal da base: 5.', 'd² = 5² + 12² = 169.', 'd = 13.']),
    mc('HARD', 'context', 'pitagoras-contexto', 'Um barco sai do porto, navega 9 km para o norte e depois 12 km para o leste. A que distância está do porto?', '15 km', [['21 km', '21 é o caminho percorrido, não a distância.'], ['3 km', '12 − 9 não é a distância.'], ['√63 km', '81 + 144 = 225.']], ['d² = 9² + 12² = 225.', 'd = 15.']),
  ],
});

const t08 = lesson(13, 8, {
  title: 'Relações métricas do triângulo retângulo',
  objective: 'Usar as relações entre altura, projeções, catetos e hipotenusa: h² = mn, b² = am, c² = an e ah = bc.',
  diagnostic: ['Num triângulo retângulo de catetos 6 e 8, quanto mede a altura relativa à hipotenusa?', '4,8', 'ah = bc: 10h = 48.'],
  intro: 'A altura baixada do ângulo reto divide o triângulo retângulo em dois triângulos semelhantes ao original. Dessa semelhança saem relações rápidas entre todas as medidas.',
  concepts: [['Os nomes', 'a é a hipotenusa; b e c são os catetos; h é a altura que sai do ângulo reto até a hipotenusa; m e n são os dois pedaços em que a altura divide a hipotenusa (m + n = a).'], ['As relações', 'h² = m · n; b² = a · m; c² = a · n; a · h = b · c.'], ['De onde vêm', 'A altura divide o triângulo grande em dois menores, e os três são semelhantes (mesma forma). As relações saem das proporções entre eles.']],
  steps: [
    ['Desenhe e nomeie a, b, c, h, m, n.', 'Evita trocar as projeções.'],
    ['Escolha a relação que liga os dados ao que se pede.', 'Cada relação usa três medidas.'],
    ['Resolva e confira com Pitágoras, se possível.', 'Pega erros de correspondência.'],
  ],
  examples: [
    ['Projeções', 'direct', 'As projeções dos catetos sobre a hipotenusa medem 4 e 9. Quanto mede a altura?', ['h² = m·n = 36.', 'h = 6.'], '6'],
    ['Catetos a partir das projeções', 'interpretation', 'Com m = 4 e n = 9, calcule os catetos.', ['a = 13.', 'b² = 13·4 = 52 → b = 2√13.', 'c² = 13·9 = 117 → c = 3√13.'], '2√13 e 3√13'],
  ],
  mistakes: [
    ['Associar o cateto à projeção errada.', 'Cada cateto se liga à sua própria projeção (a vizinha a ele).'],
    ['Usar h² = m + n.', 'É o produto: h² = m·n.'],
    ['Esquecer que a = m + n.', 'As projeções somam a hipotenusa.'],
  ],
  summary: ['h² = mn.', 'b² = am e c² = an.', 'ah = bc.', 'a = m + n.'],
  checks: [['Catetos 9 e 12: hipotenusa e altura?', '15 e 7,2']],
  links: [[5, 'Vêm da semelhança.'], [7, 'Confira com Pitágoras.'], ['m15.t01', 'Trigonometria no triângulo retângulo.']],
  exercises: [
    mc('EASY', 'direct', 'altura-projecoes', 'As projeções dos catetos medem 2 e 8. Quanto mede a altura relativa à hipotenusa?', '4', [['10', '10 é a hipotenusa (m + n).'], ['5', 'h = √(2·8) = 4, não a média.'], ['16', '16 é h².']], ['h² = 2·8 = 16.', 'h = 4.']),
    mc('EASY', 'concept', 'relacao-ah-bc', 'Qual relação liga hipotenusa, altura e catetos?', 'a·h = b·c', [['a + h = b + c', 'É uma relação de produtos.'], ['h² = b·c', 'h² = m·n.'], ['a² = h² + b²', 'Isso mistura Pitágoras com a altura.']], ['Área = b·c/2 = a·h/2.']),
    mc('MEDIUM', 'direct', 'altura-catetos', 'Catetos 15 e 20. Quanto mede a altura relativa à hipotenusa?', '12', [['25', '25 é a hipotenusa.'], ['17,5', 'Não é a média dos catetos.'], ['300', '300 = b·c; divida por a = 25.']], ['a = 25.', 'h = 15·20/25 = 12.']),
    mc('MEDIUM', 'interpretation', 'cateto-projecao', 'A hipotenusa mede 25 e a projeção de um cateto mede 9. Quanto mede esse cateto?', '15', [['16', '16 é a outra projeção.'], ['12', '12 é a altura: √(9·16).'], ['225', '225 é b²; b = 15.']], ['b² = a·m = 25·9 = 225.', 'b = 15.']),
    mc('HARD', 'multi-step', 'relacoes-completas', 'Num triângulo retângulo, a altura relativa à hipotenusa mede 6 e uma projeção mede 3. Quanto mede a hipotenusa?', '15', [['9', 'm·n = 36 → n = 12; a = 3 + 12.'], ['12', '12 é a outra projeção.'], ['√45', '√45 é um cateto.']], ['h² = m·n → 36 = 3n → n = 12.', 'a = 3 + 12 = 15.']),
    mc('HARD', 'context', 'relacoes-contexto', 'Uma rampa forma um triângulo retângulo com catetos 3 m (altura) e 4 m (chão). Um suporte vai do canto reto até a rampa, perpendicular a ela. Quanto mede o suporte?', '2,4 m', [['2,5 m', 'h = 3·4/5 = 2,4.'], ['5 m', '5 m é a rampa (hipotenusa).'], ['3,5 m', 'Não é a média dos catetos.']], ['Rampa: 5 m.', 'Suporte = altura: 3·4/5 = 2,4.']),
  ],
});

export const M13_LESSONS = byId([t01, t02, t03, t04, t06, t05, t07, t08]);
