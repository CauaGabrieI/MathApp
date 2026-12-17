// Pack de Matemática · Módulo 23 · Geometria espacial
export default {
  number: 23, id: 'math.m16', title: 'Geometria espacial', level: 'Nível 3 · Médio',
  lessons: {cubo: 'math.m16.t02', prisma: 'math.m16.t01', redondos: 'math.m16.t03', planif: 'math.m16.t04', vistas: 'math.m16.t09', area: 'math.m16.t05', vol: 'math.m16.t06', secoes: 'math.m16.t07', troncos: 'math.m16.t08', conv: 'math.m24.t04'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- reconhecer prismas, pirâmides, cilindros, cones e esferas, com seus elementos (faces, arestas, vértices, altura, geratriz);
- relacionar sólidos com suas planificações e com suas vistas (frontal, lateral e superior);
- calcular áreas laterais e totais e volumes dos principais sólidos;
- usar a relação de Euler e as relações de escala entre sólidos semelhantes;
- trabalhar com troncos e com conversões entre volume e capacidade.

**Pré-requisitos.** Módulo 11 (geometria plana: áreas e Pitágoras) e módulo 7 (unidades de área, volume e capacidade).

**Por que importa.**

- **Escola:** é a geometria dos objetos reais: caixas, latas, bolas, casquinhas.
- **ENEM:** volumes de reservatórios, embalagens, planificações, vistas e escalas de maquetes aparecem em quase toda prova.
- **Vestibular:** sólidos inscritos, troncos e razões de semelhança são clássicos.
- **Concurso:** volume e capacidade em provas técnicas.
- **Faculdade:** engenharia, arquitetura, design de produto e impressão 3D dependem desses cálculos.
`,

  theory: `
## 2.1 Poliedros, prismas e pirâmides

Um **poliedro** é um sólido limitado por polígonos (as **faces**); os lados das faces são as **arestas**, e os cantos, os **vértices**.

**Relação de Euler** (para poliedros convexos):

$$
V - A + F = 2
$$

Ex.: cubo: 8 − 12 + 6 = 2.

- **Prisma:** duas bases iguais e paralelas, ligadas por faces laterais retangulares (no prisma reto). O **cubo** e o **paralelepípedo** são prismas.
- **Pirâmide:** uma base poligonal e faces laterais triangulares que se encontram no **vértice**.

## 2.2 Corpos redondos

- **Cilindro:** duas bases circulares paralelas de raio r e altura h.
- **Cone:** base circular de raio r, altura h e **geratriz** g (a distância do vértice a um ponto da borda da base). Pelo triângulo retângulo formado: g² = h² + r².
- **Esfera:** todos os pontos a distância r do centro.

## 2.3 Planificações e vistas

A **planificação** é o sólido "desmontado" no plano. O cubo planifica em 6 quadrados (há 11 planificações diferentes). A superfície lateral do cilindro é um **retângulo** de lados 2πr e h; a do cone é um **setor circular** de raio g.

As **vistas ortogonais** mostram o objeto olhado de frente, de lado e de cima, como num desenho técnico. Um cilindro em pé tem vista frontal retangular e vista superior circular.

## 2.4 Áreas

A **área total** é a soma das áreas de todas as faces (é a área da planificação).

| Sólido | Área lateral | Área total |
| --- | --- | --- |
| Cubo de aresta a | 4a² | 6a² |
| Paralelepípedo a × b × c | — | 2(ab + ac + bc) |
| Cilindro | 2πrh | 2πrh + 2πr² |
| Cone | πrg | πrg + πr² |
| Esfera | — | 4πr² |

**Por que a lateral do cilindro é 2πrh.** Desenrolada, ela vira um retângulo com um lado igual ao contorno da base (2πr) e o outro igual à altura (h).

## 2.5 Volumes

$$
V_{\\text{prisma}} = V_{\\text{cilindro}} = A_{\\text{base}} \\cdot h \\qquad V_{\\text{pirâmide}} = V_{\\text{cone}} = \\frac{A_{\\text{base}} \\cdot h}{3} \\qquad V_{\\text{esfera}} = \\frac{4}{3} \\pi r^3
$$

**Por que "base × altura".** Empilhe camadas finas iguais à base, uma sobre a outra, até a altura h.

**Por que a pirâmide é 1/3 do prisma.** Um cubo pode ser dividido em 3 pirâmides iguais, cada uma com a base de uma face e o vértice no canto oposto. Por isso uma pirâmide (ou cone) tem um terço do volume do prisma (ou cilindro) de mesma base e mesma altura.

Lembre: 1 dm³ = 1 L e 1 m³ = 1 000 L (Módulo 7).

## 2.6 Seções, semelhança e troncos

Cortando uma pirâmide ou cone por um plano paralelo à base, obtém-se uma pirâmide (ou cone) menor **semelhante** à original, e o que sobra embaixo é o **tronco**.

Se a razão entre as alturas (ou qualquer medida linear) é k:

- áreas ficam multiplicadas por **k²**;
- volumes ficam multiplicados por **k³**.

Ex.: cortando um cone à metade da altura, o cone de cima tem (1/2)³ = 1/8 do volume; o tronco fica com 7/8.

**Volume do tronco:** volume do sólido grande menos o do pequeno.
`,

  examples: `
**Exemplo 1 (Euler).** Um poliedro convexo tem 12 vértices e 30 arestas. Quantas faces tem?

1. V − A + F = 2 → 12 − 30 + F = 2.
2. F = 20.

**Resposta:** 20 faces (é o icosaedro).

**Exemplo 2 (caixa-d'água cilíndrica).** Uma caixa-d'água cilíndrica tem raio 1 m e altura 1,5 m. Quantos litros cabem? (Use π = 3,14.)

1. V = πr²h = 3,14 · 1 · 1,5 = 4,71 m³.
2. 1 m³ = 1 000 L.
3. 4,71 · 1 000 = 4 710 L.

**Resposta:** 4 710 litros.

**Exemplo 3 (cone).** Uma casquinha de sorvete tem forma de cone com raio 3 cm e altura 10 cm. Qual o volume? (Use π = 3,14.)

1. V = πr²h/3 = 3,14 · 9 · 10/3.
2. = 3,14 · 30 = 94,2 cm³.

**Resposta:** 94,2 cm³ (cerca de 94 mL).

**Exemplo 4 (área de embalagem).** Uma lata cilíndrica tem raio 4 cm e altura 10 cm. Quanto de chapa é preciso para fazê-la, com tampa e fundo? (Use π = 3,14.)

1. Lateral: 2πrh = 2 · 3,14 · 4 · 10 = 251,2 cm².
2. Bases: 2πr² = 2 · 3,14 · 16 = 100,48 cm².
3. Total: 351,68 cm².

**Resposta:** cerca de 351,7 cm².

**Exemplo 5 (semelhança).** Uma maquete de um prédio está na escala 1 : 100. A maquete tem volume de 600 cm³. Qual é o volume real?

1. Razão linear k = 100; volume × k³ = 10⁶.
2. 600 cm³ · 10⁶ = 6 · 10⁸ cm³.
3. 1 m³ = 10⁶ cm³ → 600 m³.

**Resposta:** 600 m³.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esquecer o 1/3 da pirâmide e do cone | Cone r = 3, h = 10: 90π | V = 90π/3 = 30π |
| Usar o diâmetro como raio | d = 2 m → V = π · 4 · h | r = 1 m |
| Confundir altura e geratriz no cone | Área lateral πrh | Área lateral πrg |
| Esquecer as bases na área total | Cilindro: só 2πrh | Some 2πr² |
| Escalar volume pelo fator linear | Maquete 1 : 100 → volume × 100 | Volume × 100³ |
| Esquecer de converter para litros | V = 4,71 m³ = 4,71 L | 4,71 m³ = 4 710 L |
| Esfera: área = πr² | Esfera r = 2: 4π | Área 4πr² = 16π |
`,

  shortcut: `
**O atalho (sólidos "irmãos").** Volumes vêm em pares com mesma base e mesma altura:

- prisma ↔ pirâmide: a pirâmide é **1/3** do prisma;
- cilindro ↔ cone: o cone é **1/3** do cilindro;
- cilindro ↔ esfera: uma esfera dentro de um cilindro que a envolve (h = 2r) ocupa **2/3** do cilindro.

Ex.: cone, esfera e cilindro de mesmo raio r e altura 2r têm volumes na razão **1 : 2 : 3**.

**Por que funciona.** Cilindro: πr² · 2r = 2πr³. Cone: 2πr³/3. Esfera: 4πr³/3. Dividindo por 2πr³/3: 1, 2 e 3. (Arquimedes descobriu essa relação e pediu que a figura fosse gravada em seu túmulo.)

**Quando não usar.**

- Só vale se a base e a altura forem **iguais** nos dois sólidos comparados.
- Para troncos, a relação de 1/3 não se aplica diretamente; subtraia volumes.
- Para áreas, as razões são outras.
`,

  application: `
**Quanto concreto para uma coluna?** Uma obra tem 12 colunas cilíndricas de 30 cm de diâmetro e 3 m de altura. O concreto é comprado em m³, com 5% a mais por perdas.

$$
V_{\\text{coluna}} = \\pi \\cdot 0{,}15^2 \\cdot 3 \\approx 3{,}14 \\cdot 0{,}0225 \\cdot 3 \\approx 0{,}212\\text{ m}^3
$$

Para 12 colunas: 12 · 0,212 ≈ 2,54 m³; com 5% a mais, cerca de **2,67 m³**. Note que o diâmetro foi convertido em raio e em metros antes da conta (0,15 m). Um erro de unidade aqui (usar 15 em vez de 0,15) multiplicaria o volume por 10 000. Engenheiros, mestres de obras e quem compra materiais fazem essas contas todo dia.
`,

  exercises: [
    {level: 'easy', lesson: 'cubo', skill: 'volume-cubo', kind: 'direct',
      q: 'Qual é o volume de um cubo de aresta 4 cm?', a: '64 cm³',
      wrong: [['16 cm³', '16 é a área de uma face (a²).'], ['96 cm³', '96 cm² é a área total (6a²).'], ['12 cm³', '4 · 3 não é o volume.']],
      steps: ['V = a³ = 4³ = 64 cm³.']},
    {level: 'easy', lesson: 'prisma', skill: 'euler', kind: 'direct',
      q: 'Um poliedro convexo tem 12 vértices e 30 arestas. Quantas faces tem?', a: '20',
      wrong: [['16', 'V − A + F = 2 → F = 2 − 12 + 30 = 20.'], ['44', 'A relação é V − A + F = 2, não V + A + F.'], ['18', '12 − 30 + 18 = 0, não 2.']],
      steps: ['12 − 30 + F = 2 → F = 20.']},
    {level: 'easy', lesson: 'cubo', skill: 'volume-paralelepipedo', kind: 'direct',
      q: 'Qual é o volume de uma caixa de 30 cm × 20 cm × 10 cm, em litros?', a: '6 L',
      wrong: [['60 L', '6 000 cm³ = 6 dm³ = 6 L.'], ['6 000 L', '6 000 é o volume em cm³.'], ['0,6 L', '1 L = 1 000 cm³: 6 000/1 000 = 6.']],
      steps: ['30 · 20 · 10 = 6 000 cm³.', '6 000 cm³ = 6 L.']},
    {level: 'easy', lesson: 'redondos', skill: 'volume-cilindro', kind: 'direct',
      q: 'Qual é o volume de um cilindro de raio 2 cm e altura 5 cm? (Use π = 3,14.)', a: '62,8 cm³',
      wrong: [['31,4 cm³', 'O raio vai ao quadrado: π · 4 · 5.'], ['20,93 cm³', 'O 1/3 é do cone, não do cilindro.'], ['251,2 cm³', 'Isso usa o diâmetro (4 cm) como raio.']],
      steps: ['V = πr²h = 3,14 · 4 · 5 = 62,8 cm³.']},
    {level: 'easy', lesson: 'planif', skill: 'planificacao', kind: 'concept',
      q: 'A planificação da superfície lateral de um cilindro é:', a: 'um retângulo',
      wrong: [['um círculo', 'Os círculos são as bases.'], ['um setor circular', 'O setor é a lateral do cone.'], ['um triângulo', 'Triângulos aparecem nas pirâmides.']],
      steps: ['Desenrolando a lateral: retângulo de lados 2πr e h.']},
    {level: 'easy', lesson: 'vistas', skill: 'vistas', kind: 'concept',
      q: 'Um cone apoiado pela base numa mesa é visto de cima. Que figura se vê?', a: 'um círculo (com o vértice no centro)',
      wrong: [['um triângulo', 'O triângulo é a vista frontal ou lateral.'], ['um retângulo', 'O retângulo é a vista frontal do cilindro.'], ['um quadrado', 'O cone não tem faces planas laterais.']],
      steps: ['De cima, vê-se a base circular; o vértice aparece como um ponto no centro.']},
    {level: 'easy', lesson: 'area', skill: 'area-cubo', kind: 'direct',
      q: 'Qual é a área total de um cubo de aresta 5 cm?', a: '150 cm²',
      wrong: [['125 cm²', '125 cm³ é o volume.'], ['25 cm²', '25 é a área de uma face só.'], ['100 cm²', '100 é a área lateral (4 faces).']],
      steps: ['6a² = 6 · 25 = 150 cm².']},
    {level: 'easy', lesson: 'redondos', skill: 'volume-esfera', kind: 'direct',
      q: 'Qual é o volume de uma esfera de raio 3 cm? (Deixe em função de π.)', a: '36π cm³',
      wrong: [['12π cm³', '(4/3)π · 27 = 36π, não 12π.'], ['36π cm²', 'Volume é em cm³; 36π cm² é a área da superfície.'], ['108π cm³', 'Faltou dividir por 3.']],
      steps: ['V = (4/3)π · 27 = 36π cm³.']},
    {level: 'medium', lesson: 'vol', skill: 'volume-cone', kind: 'direct',
      q: 'Uma casquinha em forma de cone tem raio 3 cm e altura 10 cm. Qual é o volume? (Use π = 3,14.)', a: '94,2 cm³',
      wrong: [['282,6 cm³', 'Esse é o volume do cilindro; o cone é 1/3.'], ['31,4 cm³', 'O raio vai ao quadrado.'], ['188,4 cm³', 'Divida por 3, não por 1,5.']],
      steps: ['V = 3,14 · 9 · 10/3 = 94,2 cm³.']},
    {level: 'medium', lesson: 'conv', skill: 'cilindro-litros', kind: 'context',
      q: 'Uma caixa-d\'água cilíndrica tem raio 1 m e altura 1,5 m. Quantos litros cabem? (Use π = 3,14.)', a: '4 710 L',
      wrong: [['4,71 L', '4,71 é o volume em m³; 1 m³ = 1 000 L.'], ['18 840 L', 'Isso usou o diâmetro (2 m) como raio.'], ['1 570 L', 'O 1/3 é do cone.']],
      steps: ['V = 3,14 · 1 · 1,5 = 4,71 m³.', '4 710 L.']},
    {level: 'medium', lesson: 'area', skill: 'area-cilindro', kind: 'context',
      q: 'Uma lata cilíndrica tem raio 4 cm e altura 10 cm. Qual é a área total (com tampa e fundo)? (Use π = 3,14.)', a: '351,68 cm²',
      wrong: [['251,2 cm²', '251,2 é só a lateral.'], ['502,4 cm²', '502,4 é o volume em cm³.'], ['301,44 cm²', 'São duas bases (2πr²), não uma.']],
      steps: ['Lateral: 2 · 3,14 · 4 · 10 = 251,2.', 'Bases: 2 · 3,14 · 16 = 100,48.', 'Total: 351,68 cm².']},
    {level: 'medium', lesson: 'redondos', skill: 'geratriz', kind: 'direct',
      q: 'Um cone tem raio 6 cm e altura 8 cm. Quanto mede a geratriz?', a: '10 cm',
      wrong: [['14 cm', 'A geratriz é a hipotenusa: √(36 + 64).'], ['√28 cm', 'Somam-se os quadrados: 36 + 64.'], ['100 cm', '100 é g²; falta a raiz.']],
      steps: ['g² = 6² + 8² = 100 → g = 10 cm.']},
    {level: 'medium', lesson: 'vol', skill: 'volume-piramide', kind: 'direct',
      q: 'Uma pirâmide tem base quadrada de lado 6 m e altura 10 m. Qual é o volume?', a: '120 m³',
      wrong: [['360 m³', '360 é o volume do prisma de mesma base e altura.'], ['60 m³', '36 · 10/3 = 120, não 60.'], ['20 m³', 'A área da base é 6², não 6.']],
      steps: ['Base: 36 m².', 'V = 36 · 10/3 = 120 m³.']},
    {level: 'medium', lesson: 'area', skill: 'area-esfera', kind: 'direct',
      q: 'Qual é a área da superfície de uma esfera de raio 5 cm? (Deixe em função de π.)', a: '100π cm²',
      wrong: [['25π cm²', '25π é a área de um círculo de raio 5; a esfera tem 4 vezes isso.'], ['(500/3)π cm²', 'Esse é o volume.'], ['20π cm²', 'A fórmula é 4πr², com r ao quadrado.']],
      steps: ['A = 4π · 25 = 100π cm².']},
    {level: 'medium', lesson: 'prisma', skill: 'prisma-triangular', kind: 'direct',
      q: 'Um prisma reto tem base triangular com catetos 3 cm e 4 cm e altura 10 cm. Qual é o volume?', a: '60 cm³',
      wrong: [['120 cm³', 'A área do triângulo é 3 · 4/2 = 6.'], ['20 cm³', 'O 1/3 é da pirâmide.'], ['50 cm³', '50 usa a hipotenusa (5) como lado da base.']],
      steps: ['Base: 3 · 4/2 = 6 cm².', 'V = 6 · 10 = 60 cm³.']},
    {level: 'hard', lesson: 'secoes', skill: 'semelhanca-volume', kind: 'multi-step',
      q: 'Um cone é cortado por um plano paralelo à base, na metade da altura. Que fração do volume total fica no tronco (parte de baixo)?', a: '7/8',
      wrong: [['1/2', 'O cone de cima tem 1/8 do volume (k³), não 1/2.'], ['3/4', '3/4 = 1 − 1/4 usa k² (área) em vez de k³.'], ['1/8', '1/8 é o cone de cima.']],
      steps: ['k = 1/2 → cone pequeno: (1/2)³ = 1/8.', 'Tronco: 1 − 1/8 = 7/8.']},
    {level: 'hard', lesson: 'conv', skill: 'maquete-volume', kind: 'multi-step',
      q: 'A maquete de um prédio, na escala 1 : 100, tem volume de 600 cm³. Qual é o volume real?', a: '600 m³',
      wrong: [['60 000 cm³', 'Volume escala com k³ = 10⁶, não com k.'], ['6 m³', 'Isso usa k² = 10⁴.'], ['0,06 m³', 'Faltou aplicar a escala ao cubo.']],
      steps: ['600 · 10⁶ = 6 · 10⁸ cm³.', '1 m³ = 10⁶ cm³ → 600 m³.']},
    {level: 'hard', lesson: 'redondos', skill: 'arquimedes', kind: 'multi-step',
      q: 'Uma esfera de raio r cabe exatamente num cilindro (raio r, altura 2r). Que fração do volume do cilindro a esfera ocupa?', a: '2/3',
      wrong: [['1/3', '1/3 é a razão do cone para o cilindro.'], ['1/2', '(4/3)πr³ ÷ 2πr³ = 2/3.'], ['3/4', 'Confira: 4/3 dividido por 2 dá 2/3.']],
      steps: ['Esfera: (4/3)πr³. Cilindro: πr² · 2r = 2πr³.', 'Razão: (4/3)/2 = 2/3.']},
    {level: 'hard', lesson: 'troncos', skill: 'tronco-piramide', kind: 'multi-step',
      q: 'Uma pirâmide de base quadrada com lado 6 m e altura 9 m é cortada a 6 m do vértice, paralelamente à base. Qual é o volume do tronco?', a: '76 m³',
      wrong: [['108 m³', '108 é o volume da pirâmide inteira.'], ['32 m³', '32 é o volume da pirâmide pequena.'], ['54 m³', 'O volume não escala com k = 2/3; escala com k³.']],
      steps: ['Grande: 36 · 9/3 = 108 m³.', 'k = 6/9 = 2/3 → pequena: 108 · 8/27 = 32 m³.', 'Tronco: 108 − 32 = 76 m³.']},
    {level: 'hard', lesson: 'conv', skill: 'concreto', kind: 'context',
      q: 'Uma obra tem 12 colunas cilíndricas de 30 cm de diâmetro e 3 m de altura. Qual é o volume total de concreto, aproximadamente? (Use π = 3,14.)', a: '2,54 m³',
      wrong: [['10,17 m³', 'Isso usou o diâmetro (0,30 m) como raio.'], ['0,21 m³', '0,21 é o volume de uma coluna só.'], ['25 434 m³', 'O raio deve estar em metros: 0,15, não 15.']],
      steps: ['Uma coluna: 3,14 · 0,15² · 3 ≈ 0,212 m³.', '12 colunas: ≈ 2,54 m³.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'conv', skill: 'embalagem', kind: 'context',
      q: 'Um suco é vendido em caixas de 6 cm × 4 cm × 10 cm. Quantas caixas são necessárias para conter 12 litros de suco?', a: '50',
      wrong: [['5', '240 cm³ = 0,24 L por caixa: 12/0,24 = 50.'], ['500', 'Confira a conversão: 1 L = 1 000 cm³.'], ['12', 'Cada caixa tem bem menos que 1 L.'], ['48', '12 000/240 = 50 exatamente.']],
      steps: ['Volume: 6 · 4 · 10 = 240 cm³ = 0,24 L.', '12 ÷ 0,24 = 50 caixas.']},
    {style: 'vestibular', lesson: 'redondos', skill: 'cone-cilindro', kind: 'multi-step',
      q: 'Um copo cônico e um copo cilíndrico têm o mesmo raio e a mesma altura. Quantos copos cônicos cheios enchem o cilíndrico?', a: '3',
      wrong: [['2', 'O cone tem 1/3 do volume do cilindro.'], ['1,5', 'A razão é 3, não 3/2.'], ['4', 'V(cone) = V(cilindro)/3.'], ['6', 'Não é 2 · 3: a razão é 3.']],
      steps: ['V(cone) = πr²h/3; V(cilindro) = πr²h.', '3 cones = 1 cilindro.']},
    {style: 'concurso', lesson: 'vol', skill: 'nivel-agua', kind: 'context',
      q: 'Um aquário de 50 cm × 30 cm de base tem água até 20 cm de altura. Uma pedra é colocada e a água sobe para 22 cm. Qual é o volume da pedra?', a: '3 000 cm³',
      wrong: [['33 000 cm³', '33 000 cm³ é o volume total de água com a pedra.'], ['30 000 cm³', '30 000 cm³ é o volume de água inicial.'], ['1 500 cm³', 'A subida é de 2 cm: 1 500 · 2.'], ['300 cm³', 'A área da base é 1 500 cm², não 150.']],
      steps: ['Subida: 2 cm.', 'Volume da pedra: 50 · 30 · 2 = 3 000 cm³.']},
    {style: 'concurso', lesson: 'prisma', skill: 'euler', kind: 'direct',
      q: 'Um prisma de base hexagonal tem quantos vértices, arestas e faces?', a: '12 vértices, 18 arestas e 8 faces',
      wrong: [['6 vértices, 12 arestas e 8 faces', 'São 6 vértices em cada base: 12.'], ['12 vértices, 12 arestas e 6 faces', '6 + 6 arestas das bases + 6 laterais = 18; faces: 2 bases + 6 laterais = 8.'], ['12 vértices, 18 arestas e 6 faces', 'Faltaram as 2 bases na contagem de faces.'], ['7 vértices, 12 arestas e 7 faces', 'Essa é a pirâmide hexagonal.']],
      steps: ['V = 12; A = 18; F = 8.', 'Euler: 12 − 18 + 8 = 2. ✓']},
    {style: 'faculdade', lesson: 'secoes', skill: 'escala-k3', kind: 'interpretation',
      q: 'Uma empresa dobra todas as medidas de uma embalagem cúbica. O que acontece com o material (área) e com a capacidade (volume)?', a: 'A área fica 4 vezes maior e o volume, 8 vezes maior',
      wrong: [['Os dois dobram', 'Áreas escalam com k² e volumes com k³.'], ['A área dobra e o volume quadruplica', 'Com k = 2: área × 4, volume × 8.'], ['A área fica 8 vezes maior e o volume, 4', 'Os fatores estão trocados.'], ['Os dois ficam 4 vezes maiores', 'O volume escala com o cubo: 8.']],
      steps: ['k = 2 → área × 2² = 4; volume × 2³ = 8.']},
  ],

  summary: `
- **Euler:** V − A + F = 2.
- **Prisma e cilindro:** V = A(base) · h. **Pirâmide e cone:** V = A(base) · h/3.
- **Esfera:** V = (4/3)πr³; área 4πr².
- **Cilindro:** lateral 2πrh; total 2πrh + 2πr².
- **Cone:** g² = h² + r²; lateral πrg; total πrg + πr².
- **Cubo:** área 6a², volume a³.
- **Planificação:** lateral do cilindro = retângulo; do cone = setor.
- **Semelhança:** comprimentos × k, áreas × k², volumes × k³.
- **Tronco:** volume grande − volume pequeno.
- **1 dm³ = 1 L; 1 m³ = 1 000 L.**
`,

  cards: [
    ['Relação de Euler', 'V − A + F = 2.'],
    ['Volume do cilindro', 'πr²h.'],
    ['Volume do cone', 'πr²h/3.'],
    ['Volume da esfera', '(4/3)πr³.'],
    ['Área da esfera', '4πr².'],
    ['Geratriz do cone', 'g² = h² + r².'],
    ['Planificação da lateral do cilindro', 'Retângulo 2πr × h.'],
    ['Pirâmide × prisma (mesma base e altura)', 'A pirâmide tem 1/3 do volume.'],
    ['Medidas × k: e o volume?', 'Fica × k³.'],
    ['1 m³ em litros', '1 000 L.'],
  ],

  minitest: [
    {lesson: 'cubo', skill: 'volume-paralelepipedo', kind: 'direct', q: 'Qual é o volume de um paralelepípedo de 2 m × 3 m × 4 m?', a: '24 m³',
      wrong: [['9 m³', 'Volume é produto, não soma.'], ['52 m²', '52 m² é a área total.'], ['12 m³', 'Faltou multiplicar pela 3ª medida.'], ['26 m³', '2 · 3 · 4 = 24.']],
      steps: ['2 · 3 · 4 = 24 m³.']},
    {lesson: 'redondos', skill: 'volume-cilindro', kind: 'direct', q: 'Qual é o volume de um cilindro de raio 3 cm e altura 4 cm, em função de π?', a: '36π cm³',
      wrong: [['12π cm³', 'O 1/3 é do cone.'], ['24π cm³', '24π é a área lateral.'], ['48π cm³', 'r² = 9, não 12.'], ['144π cm³', 'Isso usou o diâmetro.']],
      steps: ['π · 9 · 4 = 36π cm³.']},
    {lesson: 'vol', skill: 'volume-cone', kind: 'direct', q: 'Qual é o volume de um cone de raio 3 cm e altura 4 cm, em função de π?', a: '12π cm³',
      wrong: [['36π cm³', 'Esse é o cilindro.'], ['4π cm³', 'r² = 9: 9 · 4/3 = 12.'], ['15π cm³', '15π é a área lateral (πrg com g = 5).'], ['48π cm³', 'Faltou dividir por 3.']],
      steps: ['π · 9 · 4/3 = 12π cm³.']},
    {lesson: 'prisma', skill: 'euler', kind: 'direct', q: 'Um poliedro convexo tem 8 faces e 6 vértices. Quantas arestas tem?', a: '12',
      wrong: [['14', '6 + 8 − 2 = 12.'], ['16', 'V − A + F = 2 → A = V + F − 2.'], ['10', 'Confira: 6 − 12 + 8 = 2.'], ['2', '2 é o valor da relação, não o número de arestas.']],
      steps: ['A = V + F − 2 = 6 + 8 − 2 = 12 (octaedro).']},
    {lesson: 'secoes', skill: 'semelhanca-volume', kind: 'direct', q: 'Dois cubos têm arestas 2 cm e 6 cm. Quantas vezes o volume do maior é o do menor?', a: '27',
      wrong: [['3', '3 é a razão das arestas.'], ['9', '9 é a razão das áreas.'], ['216', '216 é o volume do maior.'], ['4', '6 − 2 não é a razão.']],
      steps: ['k = 3 → volume × 27.']},
  ],
  review: 'questões 1 e 2 → seção 2.5; questão 3 → seção 2.5 (cone); questão 4 → seção 2.1; questão 5 → seção 2.6.',
};
