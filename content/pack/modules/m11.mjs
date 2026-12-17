// Pack de Matemática · Módulo 11 · Geometria plana
export default {
  number: 11, id: 'math.m13', title: 'Geometria plana: ângulos, triângulos, Tales, Pitágoras, círculo e áreas', level: 'Nível 2 · Fundamental',
  lessons: {ang: 'math.m13.t01', paral: 'math.m13.t02', tri: 'math.m13.t03', soma: 'math.m13.t04', tales: 'math.m13.t06', semel: 'math.m13.t05', pit: 'math.m13.t07', rel: 'math.m13.t08',
    quad: 'math.m14.t01', reg: 'math.m14.t02', area: 'math.m14.t03', heron: 'math.m14.t04', circ: 'math.m14.t05', inscr: 'math.m14.t07', setor: 'math.m14.t06', tang: 'math.m14.t08', sim: 'math.m14.t09', propgeo: 'math.m24.t01'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- reconhecer e calcular ângulos: complementares, suplementares, opostos pelo vértice, e os formados por paralelas e uma transversal;
- classificar triângulos e usar a soma dos ângulos internos de triângulos e polígonos;
- aplicar o teorema de Tales, a semelhança de triângulos e o teorema de Pitágoras;
- calcular perímetros e áreas de triângulos, quadriláteros, polígonos regulares, círculos, setores e coroas;
- usar ângulo inscrito e central, tangência e as transformações (simetria, rotação, translação).

**Pré-requisitos.** Módulo 6 (razão e proporção), módulo 5 (raízes) e módulo 10 (equação do 2º grau).

**Por que importa.**

- **Escola:** é a base da trigonometria e da geometria espacial e analítica.
- **ENEM:** áreas de terrenos e pisos, sombras (semelhança), rampas e escadas (Pitágoras), pizzas e pistas circulares estão em toda prova.
- **Vestibular:** semelhança, relações métricas e polígonos regulares inscritos aparecem combinados.
- **Concurso:** áreas e Pitágoras são frequentes em provas técnicas e de raciocínio.
- **Faculdade:** engenharia, arquitetura, design e computação gráfica usam essas relações o tempo todo.
`,

  theory: `
## 2.1 Ângulos e paralelas

Um **ângulo** é a abertura entre duas semirretas de mesma origem (o vértice), medida em graus. Uma volta completa tem 360°; um ângulo **reto**, 90°; um ângulo **raso**, 180°.

- **Complementares:** somam 90°. **Suplementares:** somam 180°.
- **Opostos pelo vértice** (formados por duas retas que se cruzam) são **iguais**.

Quando uma **transversal** corta duas **paralelas**, formam-se 8 ângulos com só dois valores, que somam 180°:

- **correspondentes** (mesma posição em cada cruzamento) são iguais;
- **alternos internos** (entre as paralelas, em lados opostos da transversal) são iguais;
- **colaterais internos** (entre as paralelas, do mesmo lado) são suplementares.

## 2.2 Triângulos

Classificação pelos **lados**: equilátero (3 iguais), isósceles (2 iguais), escaleno (todos diferentes). Pelos **ângulos**: acutângulo (todos < 90°), retângulo (um de 90°), obtusângulo (um > 90°).

**Desigualdade triangular:** cada lado é menor que a soma dos outros dois. Por isso 2, 3 e 6 não formam triângulo (2 + 3 < 6).

**Soma dos ângulos internos = 180°.**

**Por que vale.** Trace pelo vértice de cima uma reta paralela à base. Os dois ângulos da base reaparecem lá em cima como alternos internos; junto com o ângulo do vértice, formam um ângulo raso: 180°.

**Ângulo externo** = soma dos dois internos não adjacentes.

**Polígono de n lados:** soma dos internos = (n − 2) · 180° (ele se divide em n − 2 triângulos). A soma dos **externos** é sempre 360°.

## 2.3 Tales e semelhança

**Teorema de Tales.** Um feixe de retas paralelas cortado por duas transversais determina segmentos **proporcionais**: se as paralelas cortam a primeira transversal em segmentos a e b e a segunda em c e d, então a/b = c/d.

Dois triângulos são **semelhantes** quando têm os mesmos ângulos; então seus lados são proporcionais, com razão k (**razão de semelhança**).

- Basta verificar **dois ângulos iguais** (caso AA).
- Perímetros ficam multiplicados por k; **áreas, por k²**.

**Congruência** é a semelhança com k = 1: mesma forma e mesmo tamanho. Casos: LLL, LAL, ALA, LAAo.

## 2.4 Pitágoras e as relações métricas

Num triângulo retângulo, os lados que formam o ângulo reto são os **catetos** (b e c) e o lado oposto é a **hipotenusa** (a), o maior lado.

$$
a^2 = b^2 + c^2
$$

**Por que vale.** Monte um quadrado de lado b + c com quatro cópias do triângulo nos cantos. O espaço que sobra no meio é um quadrado de lado a. Área total: (b + c)² = a² + 4 · (bc/2). Desenvolvendo, b² + 2bc + c² = a² + 2bc, e sobra a² = b² + c².

Ternos pitagóricos úteis: (3, 4, 5), (5, 12, 13), (8, 15, 17) e seus múltiplos (6, 8, 10).

**Relações métricas** (h é a altura relativa à hipotenusa, m e n as projeções dos catetos): b² = a·m, c² = a·n, h² = m·n e a·h = b·c. Todas vêm da semelhança entre o triângulo grande e os dois menores que a altura forma.

## 2.5 Quadriláteros, polígonos regulares e áreas

| Figura | Área |
| --- | --- |
| Retângulo | base × altura |
| Quadrado | lado² |
| Paralelogramo | base × altura |
| Triângulo | (base × altura) ÷ 2 |
| Trapézio | (B + b) × h ÷ 2 |
| Losango | (D × d) ÷ 2 |
| Triângulo equilátero | ℓ²√3 ÷ 4 |
| Hexágono regular | 6 × ℓ²√3 ÷ 4 |

**Por que o triângulo é "base × altura ÷ 2".** Duas cópias do triângulo formam um paralelogramo de mesma base e altura.

Um **polígono regular** tem lados e ângulos iguais. Cada ângulo interno mede (n − 2) · 180° ÷ n; o hexágono regular é formado por 6 triângulos equiláteros.

**Fórmula de Heron** (quando se conhecem os três lados): com p = (a + b + c)/2, área = √[p(p − a)(p − b)(p − c)].

## 2.6 Circunferência e círculo

A **circunferência** é a linha; o **círculo** é a região interna. Com raio r:

$$
C = 2\\pi r \\qquad A = \\pi r^2
$$

π ≈ 3,14 é a razão entre o comprimento de qualquer circunferência e o seu diâmetro.

- **Setor circular** de ângulo θ (em graus): área = (θ/360°) · πr²; arco = (θ/360°) · 2πr.
- **Coroa circular** (entre raios R e r): área = π(R² − r²).

**Ângulo central** tem vértice no centro e mede o mesmo que o arco. **Ângulo inscrito** tem vértice na circunferência e mede **metade** do arco que enxerga. Consequência: todo ângulo inscrito numa semicircunferência é reto.

**Tangência:** a reta tangente toca a circunferência num só ponto e é **perpendicular ao raio** nesse ponto. Dois segmentos tangentes traçados de um mesmo ponto externo são iguais.

## 2.7 Transformações

- **Translação:** desliza a figura numa direção, sem girar.
- **Rotação:** gira em torno de um ponto, por um ângulo.
- **Reflexão (simetria axial):** espelha em relação a uma reta (eixo de simetria).

As três preservam forma e tamanho (geram figuras **congruentes**). Um quadrado tem 4 eixos de simetria; um triângulo equilátero, 3; um retângulo não quadrado, 2.
`,

  examples: `
**Exemplo 1 (paralelas).** Duas paralelas são cortadas por uma transversal. Um dos ângulos agudos mede 3x + 10° e seu colateral interno mede 5x − 10°. Quanto mede o ângulo agudo?

1. Colaterais internos são suplementares: 3x + 10 + 5x − 10 = 180.
2. 8x = 180 → x = 22,5.
3. 3 · 22,5 + 10 = 77,5°. (O outro: 102,5°; soma 180°.)

**Resposta:** 77,5°.

**Exemplo 2 (semelhança).** Um poste projeta uma sombra de 6 m no mesmo instante em que uma pessoa de 1,60 m projeta uma sombra de 1,20 m. Qual é a altura do poste?

1. Os raios de sol são paralelos: os triângulos poste-sombra e pessoa-sombra são semelhantes.
2. h/6 = 1,60/1,20.
3. h = 6 · 1,60 ÷ 1,20 = 8.

**Resposta:** 8 m.

**Exemplo 3 (Pitágoras).** Uma escada de 5 m está apoiada num muro, com o pé a 1,4 m do muro. A que altura ela toca o muro?

1. 5² = 1,4² + h².
2. h² = 25 − 1,96 = 23,04.
3. h = 4,8 m.

**Resposta:** 4,8 m.

**Exemplo 4 (área composta).** Um terreno tem forma de trapézio com bases 30 m e 20 m e altura 12 m. No meio há um canteiro circular de raio 2 m. Qual a área livre (use π = 3,14)?

1. Trapézio: (30 + 20) · 12 ÷ 2 = 300 m².
2. Círculo: 3,14 · 4 = 12,56 m².
3. 300 − 12,56 = 287,44 m².

**Resposta:** 287,44 m².

**Exemplo 5 (ângulo inscrito).** Num círculo, um ângulo central mede 110°. Quanto mede um ângulo inscrito que enxerga o mesmo arco?

1. O ângulo central mede o mesmo que o arco: 110°.
2. O inscrito mede metade do arco.
3. 110° ÷ 2 = 55°.

**Resposta:** 55°.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Somar os catetos | Catetos 3 e 4 → hipotenusa 7 | a² = 9 + 16 = 25 → a = 5 |
| Usar Pitágoras fora do triângulo retângulo | Lados 5, 6 e ? sem ângulo reto | Pitágoras só vale com ângulo de 90° |
| Esquecer o ÷ 2 na área do triângulo | base 10, altura 6 → 60 | 10 · 6 ÷ 2 = 30 |
| Usar o lado inclinado como altura | Paralelogramo 8 × 5 (lado) = 40 | A altura é perpendicular à base |
| Confundir C = 2πr com A = πr² | r = 3 → área 6π | Área = 9π; 6π é o comprimento |
| Usar o diâmetro como raio | d = 10 → A = 100π | r = 5 → A = 25π |
| Escalar a área pelo fator linear | Lados × 2 → área × 2 | Área × 4 (k²) |
| Achar que ângulo inscrito = central | Arco de 110° → inscrito 110° | Inscrito = 55° |
`,

  shortcut: `
**O atalho (ternos pitagóricos).** Antes de fazer contas com Pitágoras, procure um **terno conhecido** ou um múltiplo dele: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).

- Catetos 9 e 12 → são 3 · (3, 4) → hipotenusa 3 · 5 = 15.
- Hipotenusa 26 e cateto 10 → 2 · (5, 12, 13) → outro cateto 24.
- Escada de 5 m a 1,4 m do muro → 0,2 · (7, 24, 25) → altura 0,2 · 24 = 4,8 m.

**Por que funciona.** Se a² = b² + c², então (ka)² = k²b² + k²c² = (kb)² + (kc)²: multiplicar os três lados pelo mesmo k mantém a relação (é um triângulo semelhante).

**Quando não usar.**

- Quando os lados não são múltiplos de um terno (catetos 2 e 3 dão hipotenusa √13): faça a conta.
- Quando não se sabe se o triângulo é retângulo: 3, 4 e 6 não formam triângulo retângulo.
- Cuidado para não confundir o papel dos lados: em (5, 12, 13), o 13 é sempre a hipotenusa.
`,

  application: `
**Comprar piso para uma sala em L.** Uma sala tem forma de L: um retângulo de 6 m × 4 m unido a outro de 3 m × 2 m. O piso é vendido em caixas de 2,5 m², e recomenda-se comprar 10% a mais por causa dos recortes.

$$
6 \\cdot 4 + 3 \\cdot 2 = 24 + 6 = 30\\text{ m}^2 \\qquad 30 \\cdot 1{,}10 = 33\\text{ m}^2 \\qquad 33 \\div 2{,}5 = 13{,}2
$$

Como não se compram frações de caixa, são **14 caixas**. Dividir a figura em retângulos, somar as áreas, acrescentar a margem e arredondar para cima é exatamente o que um pedreiro ou um arquiteto faz. O mesmo raciocínio serve para tinta (área de parede menos portas e janelas) e para grama (área do terreno menos a construção).
`,

  exercises: [
    {level: 'easy', lesson: 'ang', skill: 'complementar-suplementar', kind: 'direct',
      q: 'Qual é o suplemento de um ângulo de 65°?', a: '115°',
      wrong: [['25°', '25° é o complemento (soma 90°).'], ['295°', '295° completaria 360°, não 180°.'], ['65°', 'Suplementares somam 180°.']],
      steps: ['Suplementares somam 180°.', '180° − 65° = 115°.']},
    {level: 'easy', lesson: 'soma', skill: 'soma-angulos-triangulo', kind: 'direct',
      q: 'Num triângulo, dois ângulos medem 48° e 77°. Quanto mede o terceiro?', a: '55°',
      wrong: [['125°', '125° é a soma dos dois dados.'], ['235°', 'A soma dos internos é 180°, não 360°.'], ['65°', '180 − 125 = 55.']],
      steps: ['48 + 77 = 125.', '180 − 125 = 55°.']},
    {level: 'easy', lesson: 'pit', skill: 'pitagoras', kind: 'direct',
      q: 'Os catetos de um triângulo retângulo medem 9 cm e 12 cm. Quanto mede a hipotenusa?', a: '15 cm',
      wrong: [['21 cm', 'Não se somam os catetos: a² = 81 + 144.'], ['225 cm', '225 é a²; falta tirar a raiz.'], ['√63 cm', 'Na hipotenusa se SOMAM os quadrados dos catetos.']],
      steps: ['a² = 9² + 12² = 81 + 144 = 225.', 'a = 15 cm.']},
    {level: 'easy', lesson: 'area', skill: 'area-triangulo', kind: 'direct',
      q: 'Qual é a área de um triângulo de base 10 cm e altura 6 cm?', a: '30 cm²',
      wrong: [['60 cm²', 'Faltou dividir por 2.'], ['16 cm²', 'Área é produto, não soma.'], ['15 cm²', 'Dividiu por 2 duas vezes.']],
      steps: ['A = b · h ÷ 2.', '10 · 6 ÷ 2 = 30 cm².']},
    {level: 'easy', lesson: 'circ', skill: 'area-circulo', kind: 'direct',
      q: 'Qual é a área de um círculo de diâmetro 10 cm? (Use π = 3,14.)', a: '78,5 cm²',
      wrong: [['314 cm²', 'O raio é 5, não 10.'], ['31,4 cm²', '31,4 é o comprimento da circunferência (2πr).'], ['15,7 cm²', 'Isso é π · 5, sem elevar o raio ao quadrado.']],
      steps: ['r = 5 cm.', 'A = 3,14 · 25 = 78,5 cm².']},
    {level: 'easy', lesson: 'paral', skill: 'paralelas-transversal', kind: 'concept',
      q: 'Duas paralelas são cortadas por uma transversal. Se um ângulo mede 70°, quanto mede o seu alterno interno?', a: '70°',
      wrong: [['110°', '110° é a medida do colateral interno (suplementar).'], ['20°', 'Alternos internos não são complementares.'], ['290°', 'Alternos internos são iguais.']],
      steps: ['Alternos internos são iguais.', '70°.']},
    {level: 'easy', lesson: 'tri', skill: 'desigualdade-triangular', kind: 'concept',
      q: 'Qual trio de medidas pode formar um triângulo?', a: '4, 5 e 8',
      wrong: [['2, 3 e 6', '2 + 3 = 5 < 6.'], ['1, 2 e 3', '1 + 2 = 3: os lados ficariam "deitados" uns sobre os outros.'], ['3, 4 e 9', '3 + 4 = 7 < 9.']],
      steps: ['Cada lado deve ser menor que a soma dos outros dois.', '4 + 5 = 9 > 8 ✓.']},
    {level: 'easy', lesson: 'sim', skill: 'eixos-simetria', kind: 'concept',
      q: 'Quantos eixos de simetria tem um quadrado?', a: '4',
      wrong: [['2', 'Além das duas medianas, as duas diagonais também são eixos.'], ['1', 'Um quadrado tem mais de um eixo.'], ['8', 'São 2 eixos pelos meios dos lados e 2 pelas diagonais.']],
      steps: ['2 eixos passam pelos pontos médios dos lados opostos.', '2 eixos são as diagonais.']},
    {level: 'medium', lesson: 'semel', skill: 'semelhanca-sombra', kind: 'context',
      q: 'Um poste projeta uma sombra de 6 m no mesmo instante em que uma pessoa de 1,60 m projeta uma sombra de 1,20 m. Qual é a altura do poste?', a: '8 m',
      wrong: [['4,5 m', 'A razão se inverteu: h/6 = 1,60/1,20.'], ['6,4 m', 'A diferença 0,40 não se soma; a relação é proporcional.'], ['7,2 m', '6 × 1,20 não é a proporção correta.']],
      steps: ['h/6 = 1,60/1,20.', 'h = 6 · 1,60 ÷ 1,20 = 8 m.']},
    {level: 'medium', lesson: 'pit', skill: 'pitagoras-contexto', kind: 'context',
      q: 'Uma escada de 5 m está apoiada num muro, com o pé a 1,4 m do muro. A que altura toca o muro?', a: '4,8 m',
      wrong: [['3,6 m', '5 − 1,4 = 3,6 não é a altura; use Pitágoras.'], ['5,19 m', 'A escada é a hipotenusa: subtraia os quadrados.'], ['23,04 m', '23,04 é h²; falta a raiz.']],
      steps: ['h² = 25 − 1,96 = 23,04.', 'h = 4,8 m.']},
    {level: 'medium', lesson: 'soma', skill: 'soma-angulos-poligono', kind: 'direct',
      q: 'Qual é a soma dos ângulos internos de um hexágono?', a: '720°',
      wrong: [['1 080°', '(n − 2) · 180 com n = 6 é 4 · 180.'], ['360°', '360° é a soma dos ângulos externos.'], ['540°', '540° é a soma do pentágono.']],
      steps: ['(n − 2) · 180°.', '(6 − 2) · 180° = 720°.']},
    {level: 'medium', lesson: 'reg', skill: 'angulo-poligono-regular', kind: 'direct',
      q: 'Quanto mede cada ângulo interno de um octógono regular?', a: '135°',
      wrong: [['45°', '45° é o ângulo externo.'], ['1 080°', '1 080° é a soma de todos os internos.'], ['120°', '120° é o do hexágono regular.']],
      steps: ['Soma: (8 − 2) · 180° = 1 080°.', 'Cada um: 1 080° ÷ 8 = 135°.']},
    {level: 'medium', lesson: 'area', skill: 'area-trapezio', kind: 'direct',
      q: 'Qual é a área de um trapézio com bases 30 m e 20 m e altura 12 m?', a: '300 m²',
      wrong: [['600 m²', 'Faltou dividir por 2.'], ['7 200 m²', 'As bases se somam, não se multiplicam.'], ['62 m²', 'Isso é a soma das medidas.']],
      steps: ['(B + b) · h ÷ 2.', '(30 + 20) · 12 ÷ 2 = 300 m².']},
    {level: 'medium', lesson: 'inscr', skill: 'angulo-inscrito', kind: 'direct',
      q: 'Um ângulo central de uma circunferência mede 110°. Quanto mede um ângulo inscrito que enxerga o mesmo arco?', a: '55°',
      wrong: [['110°', 'O inscrito mede metade do arco.'], ['220°', 'O inscrito é metade, não o dobro.'], ['70°', '70° é o suplemento de 110°.']],
      steps: ['Arco = 110°.', 'Inscrito = 110° ÷ 2 = 55°.']},
    {level: 'medium', lesson: 'setor', skill: 'area-setor', kind: 'direct',
      q: 'Uma pizza de raio 20 cm é cortada em 8 fatias iguais. Qual é a área de uma fatia? (Use π = 3,14.)', a: '157 cm²',
      wrong: [['1 256 cm²', '1 256 cm² é a pizza inteira.'], ['15,7 cm²', 'Faltou elevar o raio ao quadrado: 3,14 · 400.'], ['78,5 cm²', 'São 8 fatias, não 16.']],
      steps: ['Pizza: 3,14 · 400 = 1 256 cm².', '1 256 ÷ 8 = 157 cm².']},
    {level: 'hard', lesson: 'rel', skill: 'relacoes-metricas', kind: 'multi-step',
      q: 'Num triângulo retângulo, a altura relativa à hipotenusa a divide em segmentos de 4 cm e 9 cm. Quanto mede essa altura?', a: '6 cm',
      wrong: [['13 cm', '13 é a hipotenusa.'], ['36 cm', '36 é h²; falta a raiz.'], ['6,5 cm', 'h não é a média dos segmentos: h² = m · n.']],
      steps: ['h² = m · n = 4 · 9 = 36.', 'h = 6 cm.']},
    {level: 'hard', lesson: 'tales', skill: 'teorema-tales', kind: 'multi-step',
      q: 'Três ruas paralelas cortam duas avenidas. Na primeira avenida, os trechos entre as ruas medem 40 m e 60 m. Na segunda, o trecho total entre a 1ª e a 3ª rua mede 150 m. Quanto mede o primeiro trecho da segunda avenida?', a: '60 m',
      wrong: [['90 m', '90 m é o segundo trecho.'], ['75 m', 'Os trechos não são iguais: a razão é 40 : 60.'], ['100 m', '100 m é o total da primeira avenida.']],
      steps: ['Razão: 40/100 = x/150.', 'x = 150 · 0,4 = 60 m.']},
    {level: 'hard', lesson: 'heron', skill: 'heron', kind: 'multi-step',
      q: 'Qual é a área de um triângulo de lados 13, 14 e 15 cm?', a: '84 cm²',
      wrong: [['42 cm²', 'A fórmula de Heron não tem divisão por 2 no fim.'], ['91 cm²', '13 · 14 ÷ 2 supõe um ângulo reto entre esses lados, que não existe.'], ['105 cm²', '14 · 15 ÷ 2 também supõe um ângulo reto.']],
      steps: ['p = (13 + 14 + 15)/2 = 21.', 'A = √(21 · 8 · 7 · 6) = √7 056 = 84 cm².']},
    {level: 'hard', lesson: 'setor', skill: 'coroa-circular', kind: 'context',
      q: 'Uma pista circular tem raio interno de 30 m e raio externo de 34 m. Qual é a área da pista? (Use π = 3,14.)', a: '803,84 m²',
      wrong: [['50,24 m²', 'A área da coroa é π(R² − r²), não π(R − r)².'], ['3 629,84 m²', '3 629,84 é a área do círculo externo inteiro.'], ['25,12 m²', 'Isso é 2π(R − r), um comprimento.']],
      steps: ['R² − r² = 1 156 − 900 = 256.', 'A = 3,14 · 256 = 803,84 m².']},
    {level: 'hard', lesson: 'propgeo', skill: 'escala-area', kind: 'multi-step',
      q: 'Dois triângulos semelhantes têm razão de semelhança 3. Se o menor tem área 12 cm², qual é a área do maior?', a: '108 cm²',
      wrong: [['36 cm²', 'Áreas se multiplicam por k² = 9, não por k.'], ['4 cm²', 'O maior tem área maior.'], ['324 cm²', 'k² = 9, não 27.']],
      steps: ['Áreas ficam multiplicadas por k² = 9.', '12 · 9 = 108 cm².']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'area', skill: 'area-composta', kind: 'context',
      q: 'Uma sala tem forma de L: um retângulo de 6 m × 4 m unido a outro de 3 m × 2 m. O piso vem em caixas de 2,5 m² e deve-se comprar 10% a mais pelos recortes. Quantas caixas, no mínimo, devem ser compradas?', a: '14',
      wrong: [['12', '30 ÷ 2,5 = 12 esquece os 10% a mais.'], ['13', '33 ÷ 2,5 = 13,2: arredonda-se para cima.'], ['11', 'A área total é 30 m², não 27,5 m².'], ['15', '13,2 caixas pedem 14, não 15.']],
      steps: ['Área: 24 + 6 = 30 m².', 'Com 10%: 33 m².', '33 ÷ 2,5 = 13,2 → 14 caixas.']},
    {style: 'vestibular', lesson: 'reg', skill: 'hexagono-regular', kind: 'multi-step',
      q: 'Um hexágono regular está inscrito numa circunferência de raio 4 cm. Qual é a área do hexágono?', a: '24√3 cm²',
      wrong: [['16π cm²', '16π é a área do círculo, não do hexágono.'], ['4√3 cm²', '4√3 é a área de um só dos 6 triângulos equiláteros.'], ['96 cm²', 'Faltou o fator √3/4 da área do triângulo equilátero.'], ['48√3 cm²', 'Cada triângulo tem área 16√3/4 = 4√3; seis dão 24√3.']],
      steps: ['O lado do hexágono inscrito é igual ao raio: 4 cm.', 'Triângulo equilátero de lado 4: 16√3/4 = 4√3.', 'Hexágono: 6 · 4√3 = 24√3 cm².']},
    {style: 'concurso', lesson: 'pit', skill: 'pitagoras-contexto', kind: 'context',
      q: 'Uma TV de 50 polegadas (medida da diagonal) tem tela na proporção 4 : 3. Qual é a largura da tela?', a: '40 polegadas',
      wrong: [['30 polegadas', '30 é a altura.'], ['37,5 polegadas', 'A diagonal não se divide como 4/(4 + 3) da soma.'], ['28,6 polegadas', 'A largura não é 50 · 4/7.'], ['50 polegadas', '50 é a diagonal.']],
      steps: ['Lados 4k e 3k: diagonal 5k = 50 → k = 10.', 'Largura: 4 · 10 = 40 polegadas.']},
    {style: 'concurso', lesson: 'tang', skill: 'tangentes', kind: 'multi-step',
      q: 'De um ponto P externo a uma circunferência de raio 5 cm, traça-se uma tangente. O ponto P está a 13 cm do centro. Qual é o comprimento do segmento tangente?', a: '12 cm',
      wrong: [['8 cm', '13 − 5 não é o segmento tangente; o triângulo é retângulo.'], ['18 cm', 'Os segmentos não se somam.'], ['√194 cm', 'O raio e a tangente são catetos; 13 é a hipotenusa.'], ['13 cm', '13 é a distância ao centro.']],
      steps: ['A tangente é perpendicular ao raio: triângulo retângulo com hipotenusa 13 e cateto 5.', 't² = 169 − 25 = 144 → t = 12 cm.']},
    {style: 'faculdade', lesson: 'semel', skill: 'semelhanca-escala', kind: 'interpretation',
      q: 'Uma foto de 10 cm × 15 cm é ampliada para que o lado menor passe a 25 cm. O papel usado na ampliação é cobrado por área. Comparado com a foto original, a ampliação usa quantas vezes mais papel?', a: '6,25 vezes',
      wrong: [['2,5 vezes', '2,5 é o fator linear; em área ele entra ao quadrado.'], ['5 vezes', '2,5 × 2 não é o fator de área.'], ['15,6 vezes', '2,5³ ≈ 15,6 é o fator de volume.'], ['3,75 vezes', '15 × 25 não é a área ampliada (25 × 37,5).']],
      steps: ['k = 25/10 = 2,5.', 'Área: k² = 6,25. Conferência: 25 × 37,5 = 937,5 e 937,5/150 = 6,25.']},
  ],

  summary: `
- **Ângulos:** complementares 90°, suplementares 180°, opostos pelo vértice iguais.
- **Paralelas + transversal:** correspondentes e alternos iguais; colaterais somam 180°.
- **Triângulo:** internos 180°; externo = soma dos internos não adjacentes; cada lado < soma dos outros.
- **Polígono:** internos (n − 2)·180°; externos 360°.
- **Tales:** paralelas cortam transversais em segmentos proporcionais.
- **Semelhança:** lados × k, áreas × k². Caso AA.
- **Pitágoras:** a² = b² + c². Ternos 3-4-5, 5-12-13, 8-15-17.
- **Relações métricas:** h² = mn, b² = am, c² = an, ah = bc.
- **Áreas:** retângulo bh; triângulo bh/2; trapézio (B + b)h/2; losango Dd/2; equilátero ℓ²√3/4.
- **Círculo:** C = 2πr; A = πr². Setor: (θ/360)πr². Coroa: π(R² − r²).
- **Inscrito = metade do central.** Tangente ⊥ raio.
`,

  cards: [
    ['Soma dos ângulos internos de um polígono de n lados', '(n − 2) · 180°.'],
    ['Teorema de Pitágoras', 'a² = b² + c² (a é a hipotenusa).'],
    ['Área do trapézio', '(B + b) · h ÷ 2.'],
    ['Área do triângulo equilátero', 'ℓ²√3 ÷ 4.'],
    ['Área e comprimento do círculo', 'A = πr²; C = 2πr.'],
    ['Ângulo inscrito × central', 'O inscrito mede metade do central (mesmo arco).'],
    ['Lados × k em figuras semelhantes: e a área?', 'Fica × k².'],
    ['Alternos internos (paralelas)', 'São iguais.'],
    ['Fórmula de Heron', 'A = √[p(p − a)(p − b)(p − c)], p = semiperímetro.'],
    ['Tangente e raio', 'São perpendiculares no ponto de tangência.'],
  ],

  minitest: [
    {lesson: 'ang', skill: 'complementar-suplementar', kind: 'direct', q: 'Qual é o complemento de 38°?', a: '52°',
      wrong: [['142°', '142° é o suplemento.'], ['322°', 'Complementares somam 90°.'], ['62°', '90 − 38 = 52.'], ['38°', 'Complementares somam 90°, não são iguais.']],
      steps: ['90° − 38° = 52°.']},
    {lesson: 'pit', skill: 'pitagoras', kind: 'direct', q: 'A hipotenusa de um triângulo retângulo mede 13 cm e um cateto mede 5 cm. Quanto mede o outro cateto?', a: '12 cm',
      wrong: [['8 cm', 'Não se subtraem os lados; subtraem-se os quadrados.'], ['√194 cm', 'A hipotenusa é o maior lado: 169 − 25.'], ['144 cm', '144 é o quadrado do cateto.'], ['18 cm', 'Os lados não se somam.']],
      steps: ['c² = 169 − 25 = 144.', 'c = 12 cm.']},
    {lesson: 'area', skill: 'area-losango', kind: 'direct', q: 'Um losango tem diagonais de 12 cm e 8 cm. Qual é a sua área?', a: '48 cm²',
      wrong: [['96 cm²', 'Faltou dividir por 2.'], ['20 cm²', 'Área é produto, não soma.'], ['24 cm²', 'Dividiu por 4 em vez de 2.'], ['40 cm²', '12 · 8 ÷ 2 = 48.']],
      steps: ['A = D · d ÷ 2.', '12 · 8 ÷ 2 = 48 cm².']},
    {lesson: 'circ', skill: 'comprimento-circunferencia', kind: 'direct', q: 'Qual é o comprimento de uma circunferência de raio 5 cm? (Use π = 3,14.)', a: '31,4 cm',
      wrong: [['78,5 cm', '78,5 é a área (πr²).'], ['15,7 cm', 'O comprimento é 2πr, não πr.'], ['62,8 cm', '62,8 = 2π · 10: usou o diâmetro como raio.'], ['3,14 cm', 'Faltou multiplicar por 2r = 10.']],
      steps: ['C = 2πr.', '2 · 3,14 · 5 = 31,4 cm.']},
    {lesson: 'soma', skill: 'angulo-externo', kind: 'direct', q: 'Num triângulo, dois ângulos internos medem 50° e 60°. Quanto mede o ângulo externo adjacente ao terceiro?', a: '110°',
      wrong: [['70°', '70° é o terceiro ângulo interno.'], ['250°', 'O externo é suplementar do interno adjacente: 180 − 70.'], ['180°', 'O externo é a soma dos dois internos não adjacentes.'], ['60°', '60° é um dos internos.']],
      steps: ['Externo = soma dos internos não adjacentes.', '50° + 60° = 110°.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.4; questão 3 → seção 2.5; questão 4 → seção 2.6; questão 5 → seção 2.2.',
};
