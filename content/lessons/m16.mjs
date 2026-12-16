// Módulo 16 · Geometria espacial
import {lesson, mc, num, byId} from './authoring.mjs';

const t02 = lesson(16, 2, {
  title: 'Cubo e paralelepípedo',
  objective: 'Reconhecer elementos do cubo e do paralelepípedo e calcular área total, volume e diagonal.',
  diagnostic: ['Quantos cubinhos de 1 cm cabem numa caixa de 3 × 2 × 4 cm?', '24', '3·2·4 = 24.'],
  intro: 'Caixas de sapato, tijolos, salas e aquários são paralelepípedos; dados são cubos. São os sólidos mais simples e a porta de entrada para áreas e volumes no espaço.',
  concepts: [['As partes', 'Uma caixa de sapato (paralelepípedo) tem 6 faces retangulares, 12 arestas (as “quinas” retas) e 8 vértices (os cantos).'], ['Volume', 'Comprimento × largura × altura. No cubo, como tudo é igual: aresta × aresta × aresta = a³.'], ['Área total', 'É a soma das áreas das 6 faces: 2 · (ab + ac + bc). No cubo: 6 · a².'], ['Diagonal', 'A diagonal que atravessa a caixa de um canto ao canto oposto mede √(a² + b² + c²). No cubo: a · √3.']],
  steps: [
    ['Anote as três dimensões na mesma unidade.', 'Evita erros de conversão.'],
    ['Escolha a fórmula: volume (cabe dentro), área (reveste), diagonal (maior segmento interno).', 'Cada pergunta usa uma.'],
    ['Escreva a unidade certa: cm³, cm² ou cm.', 'Dimensões diferentes, unidades diferentes.'],
  ],
  examples: [
    ['Aquário', 'context', 'Um aquário de 60 cm × 30 cm × 40 cm tem que volume em litros?', ['V = 72 000 cm³.', '1 L = 1 000 cm³.', '72 L.'], '72 L'],
    ['Cubo', 'direct', 'Um cubo tem aresta 4 cm. Calcule área total, volume e diagonal.', ['Área: 6·16 = 96 cm².', 'Volume: 64 cm³.', 'Diagonal: 4√3 cm.'], '96 cm², 64 cm³, 4√3 cm'],
  ],
  mistakes: [
    ['Achar que dobrar a aresta dobra o volume.', 'O volume fica 2³ = 8 vezes maior.'],
    ['Somar as faces só uma vez: ab + ac + bc.', 'Cada face aparece duas vezes: multiplique por 2.'],
    ['Misturar cm e m.', 'Converta antes de multiplicar.'],
  ],
  summary: ['V = abc; cubo a³.', 'Área = 2(ab + ac + bc); cubo 6a².', 'D = √(a² + b² + c²); cubo a√3.', '1 L = 1 dm³ = 1 000 cm³.'],
  checks: [['Volume de um cubo de aresta 5?', '125']],
  links: [['m14.t03', 'Áreas das faces.'], ['m05.t03', 'Litros e m³.'], [1, 'Prismas generalizam o paralelepípedo.']],
  exercises: [
    mc('EASY', 'direct', 'volume-paralelepipedo', 'Qual o volume de uma caixa de 10 cm × 6 cm × 5 cm?', '300 cm³', [['21 cm³', 'Multiplique, não some.'], ['280 cm²', 'Volume é em cm³.'], ['150 cm³', '10·6·5 = 300.']], ['V = 10·6·5 = 300.']),
    mc('EASY', 'concept', 'elementos-cubo', 'Quantas arestas tem um cubo?', '12', [['6', '6 são as faces.'], ['8', '8 são os vértices.'], ['24', 'Cada aresta é compartilhada por duas faces.']], ['4 em cima, 4 embaixo, 4 verticais.']),
    mc('MEDIUM', 'direct', 'area-total', 'Qual a área total de um paralelepípedo de 5 cm × 4 cm × 3 cm?', '94 cm²', [['47 cm²', 'Cada face aparece duas vezes.'], ['60 cm²', '60 é o volume, em cm³.'], ['120 cm²', '2(20 + 15 + 12) = 94.']], ['2(5·4 + 5·3 + 4·3) = 2·47 = 94.']),
    mc('MEDIUM', 'interpretation', 'escala-cubo', 'Se a aresta de um cubo triplica, o volume fica multiplicado por:', '27', [['3', 'Volume depende de a³.'], ['9', '9 = 3² vale para áreas.'], ['6', '3³ = 27.']], ['(3a)³ = 27a³.']),
    mc('HARD', 'multi-step', 'diagonal-paralelepipedo', 'Um paralelepípedo tem dimensões 2, 3 e 6. Quanto mede a diagonal?', '7', [['11', 'Não se somam as dimensões.'], ['√13', '√13 é a diagonal da face 2 × 3.'], ['49', '49 é D².']], ['D² = 4 + 9 + 36 = 49.', 'D = 7.']),
    mc('HARD', 'context', 'volume-contexto', 'Uma piscina de 8 m × 5 m × 1,5 m é cheia com uma bomba de 1 000 L por minuto. Quanto tempo leva?', '1 h', [['60 h', '60 m³ = 60 000 L; 60 000 ÷ 1 000 = 60 min.'], ['6 min', 'O volume é 60 m³, não 6.'], ['10 h', '60 min = 1 h.']], ['V = 60 m³ = 60 000 L.', '60 000 ÷ 1 000 = 60 min.']),
  ],
});

const t01 = lesson(16, 1, {
  title: 'Prismas e pirâmides',
  objective: 'Reconhecer prismas e pirâmides, seus elementos, e usar a relação de Euler V − A + F = 2.',
  diagnostic: ['Quantas faces tem uma pirâmide de base quadrada?', '5', '4 triângulos e 1 quadrado.'],
  intro: 'Prisma tem duas bases iguais e paralelas ligadas por retângulos; pirâmide tem uma base e faces triangulares que se encontram num ponto, o vértice. Barras de chocolate, telhados e tendas são exemplos.',
  concepts: [['Prisma', 'Tem duas bases iguais e paralelas (em cima e embaixo), ligadas por faces laterais que são paralelogramos (retângulos, se o prisma for reto). Ex.: uma caixa, uma barra de chocolate triangular.'], ['Pirâmide', 'Tem uma base e faces triangulares que se juntam num ponto lá em cima (o vértice).'], ['Contagem', 'Se a base tem n lados: o prisma tem 2n vértices, 3n arestas e n + 2 faces; a pirâmide tem n + 1 vértices, 2n arestas e n + 1 faces.'], ['Relação de Euler', 'Em poliedros convexos: vértices − arestas + faces = 2. Ex.: cubo: 8 − 12 + 6 = 2.']],
  steps: [
    ['Identifique o polígono da base e seu número de lados n.', 'Todos os elementos dependem de n.'],
    ['Conte vértices, arestas e faces pelas fórmulas.', 'Evita contar no desenho.'],
    ['Confira com Euler.', 'V − A + F deve dar 2.'],
  ],
  examples: [
    ['Prisma hexagonal', 'direct', 'Quantos vértices, arestas e faces tem um prisma hexagonal?', ['n = 6.', 'V = 12, A = 18, F = 8.', '12 − 18 + 8 = 2 ✓.'], 'V = 12, A = 18, F = 8'],
    ['Usando Euler', 'interpretation', 'Um poliedro tem 10 faces e 16 vértices. Quantas arestas?', ['16 − A + 10 = 2.', 'A = 24.'], '24'],
  ],
  mistakes: [
    ['Contar as bases como faces laterais.', 'Faces = laterais + bases.'],
    ['Achar que todo sólido com faces triangulares é pirâmide.', 'A pirâmide tem uma base e um vértice comum às laterais.'],
    ['Usar Euler em sólidos com superfícies curvas.', 'Euler vale para poliedros (faces planas).'],
  ],
  summary: ['Prisma: 2 bases iguais.', 'Pirâmide: 1 base e 1 vértice.', 'V − A + F = 2.'],
  checks: [['Arestas de uma pirâmide de base pentagonal?', '10']],
  links: [[2, 'O paralelepípedo é um prisma.'], ['m14.t02', 'Polígonos das bases.'], [4, 'Planificações mostram as faces.']],
  exercises: [
    mc('EASY', 'direct', 'elementos-piramide', 'Quantos vértices tem uma pirâmide de base hexagonal?', '7', [['12', '12 são as arestas.'], ['6', 'Falta o vértice do topo.'], ['8', 'n + 1 = 7.']], ['6 da base + 1 no topo.']),
    mc('EASY', 'concept', 'prisma-definicao', 'Qual sólido é um prisma?', 'Uma barra de chocolate triangular, com duas bases triangulares iguais', [['Uma casquinha de sorvete', 'Tem superfície curva: é um cone.'], ['Uma pirâmide do Egito', 'Tem uma base e um vértice.'], ['Uma bola', 'Esfera não tem faces planas.']], ['Duas bases iguais e paralelas: prisma.']),
    mc('MEDIUM', 'direct', 'euler', 'Um poliedro convexo tem 12 vértices e 30 arestas. Quantas faces tem?', '20', [['18', '12 − 30 + F = 2 → F = 20.'], ['44', 'Não se somam V e A.'], ['16', 'F = 2 − 12 + 30 = 20.']], ['V − A + F = 2.', '12 − 30 + F = 2 → F = 20.']),
    mc('MEDIUM', 'interpretation', 'prisma-contagem', 'Um prisma tem 15 arestas. Qual o polígono da base?', 'Pentágono', [['Triângulo', 'Prisma triangular tem 9 arestas.'], ['Hexágono', 'Prisma hexagonal tem 18.'], ['Quadrado', 'Prisma quadrangular tem 12.']], ['3n = 15 → n = 5.']),
    mc('HARD', 'multi-step', 'euler-faces', 'Um poliedro tem só faces triangulares, num total de 8. Quantos vértices tem?', '6', [['12', '12 são as arestas: 8·3/2.'], ['8', 'V = 2 + A − F = 2 + 12 − 8.'], ['4', '4 vértices daria o tetraedro, com 4 faces.']], ['A = 8·3/2 = 12 (cada aresta em 2 faces).', 'V = 2 + 12 − 8 = 6.']),
    mc('HARD', 'context', 'piramide-contexto', 'Uma tenda tem forma de pirâmide de base quadrada. Quantas varetas (arestas) são necessárias para a estrutura completa?', '8', [['5', '5 são as faces.'], ['4', 'Também há as 4 arestas da base.'], ['12', '12 seria um cubo.']], ['2n = 2·4 = 8.']),
  ],
});

const t03 = lesson(16, 3, {
  title: 'Cilindros, cones e esferas',
  objective: 'Reconhecer os corpos redondos e seus elementos (raio, altura, geratriz) e calcular volumes básicos.',
  diagnostic: ['Que figura plana é a base de um cilindro?', 'Um círculo', 'Cilindro tem duas bases circulares.'],
  intro: 'Latas, casquinhas de sorvete e bolas são corpos redondos. Eles têm superfícies curvas, mas seus volumes seguem as mesmas ideias de prismas e pirâmides.',
  concepts: [['Cilindro', 'Como uma lata: duas bases redondas e paralelas. Volume = área da base × altura = π · r² · h.'], ['Cone', 'Como uma casquinha de sorvete: uma base redonda e uma ponta. Volume = π · r² · h ÷ 3. A geratriz g (a “lateral inclinada”) obedece g² = r² + h².'], ['Esfera', 'Como uma bola: todos os pontos à mesma distância r do centro. Volume = (4/3) · π · r³.'], ['Cone × cilindro', 'Com a mesma base e a mesma altura, o cone tem 1/3 do volume do cilindro.']],
  steps: [
    ['Identifique o sólido e seus elementos (r, h, g).', 'Cada fórmula usa elementos diferentes.'],
    ['Use o raio, não o diâmetro.', 'Erro mais comum.'],
    ['Deixe em π ou use a aproximação pedida.', 'Siga o enunciado.'],
  ],
  examples: [
    ['Lata', 'context', 'Uma lata cilíndrica tem raio 3 cm e altura 10 cm. Qual o volume? (π ≈ 3,14)', ['V = π·9·10 = 90π.', '≈ 282,6 cm³.'], '≈ 282,6 cm³'],
    ['Cone', 'direct', 'Um cone tem raio 3 e altura 4. Quanto mede a geratriz e qual o volume?', ['g² = 9 + 16 = 25 → g = 5.', 'V = π·9·4/3 = 12π.'], 'g = 5; V = 12π'],
  ],
  mistakes: [
    ['Esquecer o 1/3 do cone.', 'Cone = 1/3 do cilindro equivalente.'],
    ['Usar o diâmetro como raio.', 'r = d/2.'],
    ['Confundir altura e geratriz no cone.', 'A geratriz vai da base ao vértice pela lateral; a altura é perpendicular.'],
  ],
  summary: ['Cilindro: πr²h.', 'Cone: πr²h/3; g² = r² + h².', 'Esfera: (4/3)πr³.'],
  checks: [['Volume de uma esfera de raio 3, em π?', '36π']],
  links: [['m14.t05', 'Círculo.'], [6, 'Volumes em geral.'], ['m13.t07', 'Pitágoras para a geratriz.']],
  exercises: [
    mc('EASY', 'direct', 'volume-cilindro', 'Qual o volume de um cilindro de raio 2 e altura 5, em função de π?', '20π', [['10π', 'r² = 4: π·4·5.'], ['20π/3', '1/3 é do cone.'], ['100π', 'O raio é 2, não 10.']], ['V = π·4·5 = 20π.']),
    mc('EASY', 'concept', 'cone-cilindro', 'Um cone e um cilindro têm a mesma base e a mesma altura. O volume do cone é:', 'um terço do volume do cilindro', [['metade', 'É 1/3.'], ['igual', 'O cone afina até o vértice.'], ['o dobro', 'O cone é menor.']], ['V_cone = V_cil/3.']),
    mc('MEDIUM', 'direct', 'geratriz', 'Um cone tem raio 5 e altura 12. Quanto mede a geratriz?', '13', [['17', 'Pitágoras: √(25 + 144).'], ['√119', 'Some os quadrados.'], ['7', 'Não se subtraem.']], ['g² = 25 + 144 = 169.', 'g = 13.']),
    mc('MEDIUM', 'interpretation', 'volume-esfera', 'Qual o volume de uma esfera de diâmetro 6 cm, em função de π?', '36π cm³', [['288π cm³', 'Use o raio 3, não 6.'], ['12π cm³', '(4/3)·27π = 36π.'], ['108π cm³', 'Multiplique por 4/3, não por 4.']], ['r = 3.', 'V = (4/3)π·27 = 36π.']),
    mc('HARD', 'multi-step', 'esfera-cilindro', 'Uma esfera de raio 3 cm cabe exatamente num cilindro (raio 3, altura 6). Que fração do cilindro ela ocupa?', '2/3', [['1/3', 'Esfera: 36π; cilindro: 54π.'], ['1/2', '36/54 = 2/3.'], ['3/4', '36/54 se simplifica para 2/3.']], ['Esfera: 36π.', 'Cilindro: π·9·6 = 54π.', '36/54 = 2/3.']),
    mc('HARD', 'context', 'cone-contexto', 'Uma casquinha cônica tem 4 cm de raio e 9 cm de altura. Quantos mL de sorvete cabem dentro dela (sem a bola de cima)? (π ≈ 3,14)', '≈ 150,7 mL', [['≈ 452,2 mL', 'Esse é o cilindro; o cone tem 1/3.'], ['≈ 113 mL', 'π·16·9/3 = 48π ≈ 150,7.'], ['≈ 37,7 mL', 'O raio entra ao quadrado.']], ['V = π·16·9/3 = 48π.', '≈ 150,7 cm³ = 150,7 mL.']),
  ],
});

const t04 = lesson(16, 4, {
  title: 'Planificações',
  objective: 'Reconhecer planificações de sólidos e associar cada figura plana à face correspondente.',
  diagnostic: ['Ao desmontar uma caixa de sapatos, quantos retângulos aparecem?', '6', 'Uma caixa tem 6 faces retangulares.'],
  intro: 'Planificar é "abrir" um sólido e deitá-lo no plano, como desmontar uma caixa. As planificações mostram todas as faces e são a base para calcular áreas de superfície.',
  concepts: [['O que é', 'É o “molde” do sólido aberto e esticado na mesa, como uma caixa desmontada.'], ['Cubo', 'Sempre 6 quadrados. Existem 11 jeitos diferentes de arrumá-los num molde.'], ['Prisma e pirâmide', 'Prisma: as duas bases iguais mais os retângulos das laterais. Pirâmide: a base com triângulos em volta.'], ['Cilindro e cone', 'Cilindro: 2 círculos e um retângulo, cujo comprimento é o contorno da base (2πr). Cone: um círculo e uma “fatia de pizza” (setor circular).']],
  steps: [
    ['Conte as faces e identifique suas formas.', 'Compare com o sólido.'],
    ['Imagine dobrar a planificação: as faces se sobrepõem?', 'Faces sobrepostas indicam planificação errada.'],
    ['Use a planificação para calcular a área total.', 'Área total = soma das faces.'],
  ],
  examples: [
    ['Cilindro', 'direct', 'Um cilindro tem raio 2 cm e altura 5 cm. Quais as medidas do retângulo da planificação?', ['Altura: 5.', 'Comprimento: 2π·2 = 4π.'], '4π cm × 5 cm'],
    ['Faces opostas', 'interpretation', 'Numa planificação em cruz do cubo, que face fica oposta à de cima da cruz?', ['Na tira vertical de 4 quadrados, faces separadas por uma ficam opostas.'], 'a terceira da tira'],
  ],
  mistakes: [
    ['Achar que qualquer arranjo de 6 quadrados forma um cubo.', 'Alguns arranjos se sobrepõem ao dobrar.'],
    ['Usar o raio como largura do retângulo do cilindro.', 'A largura é o comprimento da circunferência, 2πr.'],
    ['Pensar que a lateral do cone planificada é um triângulo.', 'É um setor circular.'],
  ],
  summary: ['Planificação = sólido aberto no plano.', 'Cilindro: 2 círculos + retângulo 2πr × h.', 'Cone: círculo + setor.', 'Área total = soma das faces.'],
  checks: [['Quantas faces tem a planificação de uma pirâmide quadrada?', '5']],
  links: [[1, 'Elementos dos poliedros.'], [5, 'Área lateral e total.'], [9, 'Vistas mostram o sólido por fora.']],
  exercises: [
    mc('EASY', 'concept', 'planificacao-solido', 'Uma planificação tem 2 triângulos iguais e 3 retângulos. Que sólido ela forma?', 'Prisma triangular', [['Pirâmide triangular', 'A pirâmide teria só triângulos.'], ['Cubo', 'O cubo tem 6 quadrados.'], ['Pirâmide quadrada', 'Teria um quadrado e 4 triângulos.']], ['2 bases triangulares + 3 laterais.']),
    mc('EASY', 'direct', 'planificacao-cone', 'A planificação da superfície lateral de um cone é:', 'um setor circular', [['um triângulo', 'A lateral do cone é curva.'], ['um retângulo', 'Retângulo é a lateral do cilindro.'], ['um círculo', 'O círculo é a base.']], ['Lateral do cone → setor.']),
    mc('MEDIUM', 'direct', 'planificacao-cilindro', 'Um rótulo cobre exatamente a lateral de uma lata de raio 4 cm e altura 11 cm. Quanto mede o comprimento do rótulo? (π ≈ 3,14)', '25,12 cm', [['12,56 cm', 'Use 2πr, não πr.'], ['50,24 cm', '50,24 = πr², a área da base.'], ['11 cm', '11 cm é a altura.']], ['2·3,14·4 = 25,12.']),
    mc('MEDIUM', 'interpretation', 'faces-opostas', 'Num dado, faces opostas somam 7. Na planificação, a face 2 fica ao lado das faces 1, 3, 4 e 6. Qual face é oposta a ela?', '5', [['6', '2 + 6 ≠ 7.'], ['1', 'O 1 é vizinho do 2.'], ['4', '2 + 4 ≠ 7.']], ['Oposta ao 2: 7 − 2 = 5.']),
    mc('HARD', 'multi-step', 'area-planificacao', 'Qual a área da planificação de uma pirâmide de base quadrada de lado 6 cm e faces laterais com altura (apótema) 5 cm?', '96 cm²', [['60 cm²', 'Falta a base de 36 cm².'], ['36 cm²', '36 é só a base.'], ['156 cm²', 'Cada triângulo tem 6·5/2 = 15.']], ['Base: 36.', '4 triângulos: 4·15 = 60.', 'Total: 96.']),
    mc('HARD', 'context', 'planificacao-caixa', 'Uma caixa sem tampa de 20 × 10 × 5 cm é feita de papelão. Quanto papelão é usado?', '500 cm²', [['700 cm²', 'Sem tampa: tire 20 × 10 = 200.'], ['1 000 cm³', 'Isso é o volume.'], ['350 cm²', 'São duas laterais de cada tipo.']], ['Fundo: 200.', 'Laterais: 2·100 + 2·50 = 300.', 'Total: 500.']),
  ],
});

const t09 = lesson(16, 9, {
  title: 'Vistas e projeções ortogonais',
  objective: 'Associar um sólido a suas vistas frontal, lateral e superior e reconstruir sólidos a partir de vistas.',
  diagnostic: ['Que forma tem a vista de cima de um cilindro em pé?', 'Um círculo', 'Olhando de cima vemos a base.'],
  intro: 'Arquitetos e engenheiros desenham objetos vistos de frente, de lado e de cima. Cada vista é uma projeção ortogonal: o objeto "achatado" num plano, como uma sombra sob luz perpendicular.',
  concepts: [['Projeção ortogonal', 'É a “sombra” do objeto num plano, com a luz vindo reta (perpendicular). Ela mostra o contorno do objeto visto de um lado.'], ['As três vistas', 'Frontal (olhando de frente), lateral (de lado) e superior (de cima).'], ['Sólidos comuns', 'Cilindro em pé: de frente e de lado é um retângulo; de cima, um círculo. Cone em pé: de frente e de lado, um triângulo; de cima, um círculo com um ponto no meio. Esfera: um círculo de qualquer lado.'], ['Reconstruir o sólido', 'Duas vistas às vezes não bastam para saber qual é o sólido; com três, em geral dá.']],
  steps: [
    ['Imagine-se olhando o objeto de frente, de lado e de cima.', 'Cada vista mostra só o contorno daquela direção.'],
    ['Desenhe o contorno em cada direção.', 'Profundidade não aparece na vista.'],
    ['Para reconstruir, cruze as informações das vistas.', 'Uma vista sozinha é ambígua.'],
  ],
  examples: [
    ['Cone', 'direct', 'Quais as vistas frontal e superior de um cone em pé?', ['Frente: triângulo.', 'Cima: círculo com o vértice no centro.'], 'triângulo e círculo'],
    ['Pilha de cubos', 'interpretation', 'Uma pilha tem 3 cubos em linha no chão e 1 cubo em cima do cubo do meio. Como é a vista frontal (de frente para a linha)?', ['Linha de baixo: 3 quadrados.', 'Em cima do meio: 1 quadrado.'], 'forma de "T" invertido'],
  ],
  mistakes: [
    ['Desenhar a vista em perspectiva.', 'A vista é plana, sem profundidade.'],
    ['Achar que uma vista define o sólido.', 'Um quadrado pode ser vista de um cubo ou de um cilindro deitado (de lado).'],
    ['Confundir vista lateral e frontal.', 'Defina a frente antes de desenhar.'],
  ],
  summary: ['Vistas: frontal, lateral, superior.', 'Projeção ortogonal: sem profundidade.', 'Três vistas ajudam a definir o sólido.'],
  checks: [['Vista superior de uma pirâmide quadrada?', 'Um quadrado com as diagonais']],
  links: [[4, 'Planificações.'], [3, 'Corpos redondos.'], ['m14.t09', 'Simetrias aparecem nas vistas.']],
  exercises: [
    mc('EASY', 'direct', 'vista-superior', 'Qual a vista superior de um cilindro em pé?', 'Um círculo', [['Um retângulo', 'O retângulo aparece de frente ou de lado.'], ['Um triângulo', 'Triângulo é a vista frontal do cone.'], ['Um quadrado', 'A base do cilindro é circular.']], ['De cima vemos a base circular.']),
    mc('EASY', 'concept', 'projecao-ortogonal', 'Numa projeção ortogonal, as linhas que levam o objeto ao plano são:', 'perpendiculares ao plano', [['paralelas ao plano', 'Assim nada chegaria ao plano.'], ['inclinadas de 45°', 'Ortogonal significa perpendicular.'], ['curvas', 'São retas perpendiculares.']], ['Ortogonal = perpendicular.']),
    mc('MEDIUM', 'interpretation', 'vista-frontal', 'Um sólido tem vista frontal triângulo, lateral triângulo e superior círculo. Que sólido é?', 'Cone', [['Pirâmide quadrada', 'A vista de cima seria um quadrado.'], ['Cilindro', 'De frente o cilindro é retângulo.'], ['Esfera', 'A esfera é círculo em todas as vistas.']], ['Triângulos de frente e lado + círculo de cima: cone.']),
    mc('MEDIUM', 'direct', 'vista-esfera', 'Qual sólido tem a mesma vista (um círculo) de frente, de lado e de cima?', 'Esfera', [['Cilindro', 'De frente o cilindro é retângulo.'], ['Cone', 'De frente o cone é triângulo.'], ['Cubo', 'O cubo mostra quadrados.']], ['Esfera: círculo em qualquer direção.']),
    mc('HARD', 'multi-step', 'vistas-cubos', 'Uma construção de cubinhos tem vista superior em forma de L com 3 quadrados, e vista frontal com 2 colunas, sendo a da esquerda com 2 cubos de altura. Qual o número mínimo de cubinhos?', '4', [['3', 'A coluna da esquerda precisa de 2 cubos empilhados.'], ['6', 'Não é preciso empilhar em todas as posições.'], ['5', 'Basta 1 cubo extra sobre uma posição da esquerda.']], ['3 posições no chão (L).', '+1 cubo para a coluna de altura 2.', 'Mínimo: 4.']),
    mc('HARD', 'context', 'vistas-contexto', 'Uma peça vista de frente é um quadrado, vista de lado é um quadrado e vista de cima é um círculo. Que peça é essa?', 'Um cilindro com altura igual ao diâmetro', [['Um cubo', 'De cima o cubo seria um quadrado.'], ['Uma esfera', 'A esfera seria círculo também de frente.'], ['Um cone', 'De frente o cone é triângulo.']], ['Círculo de cima: base circular.', 'Quadrado de frente: h = diâmetro.']),
  ],
});

const t05 = lesson(16, 5, {
  title: 'Área lateral e total',
  objective: 'Calcular áreas lateral e total de prismas, pirâmides, cilindros, cones e esferas.',
  diagnostic: ['Qual a área de um retângulo de 2πr por h?', '2πrh', 'É a lateral do cilindro.'],
  intro: 'Para saber quanto papel embrulha uma caixa, quanta tinta cobre um tanque ou quanto material faz uma lata, calculamos a área da superfície do sólido.',
  concepts: [['Lateral e total', 'Área lateral é só a “parede” do sólido. Área total é a parede mais as bases (tampa e fundo).'], ['Cilindro', 'Lateral: 2πr · h (o retângulo do molde). Total: lateral + 2 círculos (2πr²).'], ['Cone', 'Lateral: π · r · g, com g a geratriz. Total: lateral + o círculo da base (πr²).'], ['Esfera', 'Área = 4πr².']],
  steps: [
    ['Separe lateral e bases (use a planificação).', 'Facilita somar.'],
    ['Calcule cada parte com a fórmula da figura plana.', 'Retângulos, triângulos, círculos, setores.'],
    ['Some o que foi pedido (só lateral ou total).', 'Leia o enunciado.'],
  ],
  examples: [
    ['Cilindro', 'direct', 'Área total de um cilindro de raio 3 e altura 7, em π.', ['Lateral: 2π·3·7 = 42π.', 'Bases: 2·9π = 18π.', 'Total: 60π.'], '60π'],
    ['Esfera', 'interpretation', 'Uma bola de raio 10 cm é revestida de couro. Quanto couro? (π ≈ 3,14)', ['A = 4π·100 = 400π.', '≈ 1 256 cm².'], '≈ 1 256 cm²'],
  ],
  mistakes: [
    ['Usar a altura do cone em πrg.', 'Use a geratriz g.'],
    ['Esquecer uma das bases do cilindro.', 'São duas: 2πr².'],
    ['Usar 4πr³ para a esfera.', 'Área é 4πr²; volume tem r³.'],
  ],
  summary: ['Total = lateral + bases.', 'Cilindro: 2πrh + 2πr².', 'Cone: πrg + πr².', 'Esfera: 4πr².'],
  checks: [['Área de uma esfera de raio 2, em π?', '16π']],
  links: [[4, 'Planificações.'], ['m14.t03', 'Áreas planas.'], [6, 'Volumes.']],
  exercises: [
    mc('EASY', 'direct', 'area-esfera', 'Qual a área de uma esfera de raio 5, em função de π?', '100π', [['25π', 'Multiplique por 4: 4π·25.'], ['500π/3', '500π/3 é o volume.'], ['20π', 'r² = 25.']], ['A = 4π·25 = 100π.']),
    mc('EASY', 'concept', 'area-lateral-cilindro', 'A área lateral de um cilindro de raio r e altura h é:', '2πrh', [['πr²h', 'Isso é o volume.'], ['2πr²', 'Isso são as duas bases.'], ['πrh', 'O comprimento da circunferência é 2πr.']], ['Retângulo 2πr × h.']),
    mc('MEDIUM', 'direct', 'area-cone', 'Um cone tem raio 6 e geratriz 10. Qual a área total, em π?', '96π', [['60π', '60π é a lateral; some a base 36π.'], ['36π', '36π é só a base.'], ['120π', 'Lateral: π·6·10 = 60π.']], ['Lateral: 60π.', 'Base: 36π.', 'Total: 96π.']),
    mc('MEDIUM', 'interpretation', 'area-prisma', 'Um prisma de base triangular equilátera de lado 4 cm tem altura 10 cm. Qual a área lateral?', '120 cm²', [['40 cm²', 'Há três faces de 4 × 10.'], ['80 cm²', '3·40 = 120.'], ['120 cm³', 'Área é em cm².']], ['3 retângulos de 4 × 10.', '3·40 = 120.']),
    mc('HARD', 'multi-step', 'area-cone-altura', 'Um cone tem raio 5 e altura 12. Qual a área lateral, em π?', '65π', [['60π', 'Use a geratriz 13, não a altura 12.'], ['90π', '90π é a área total.'], ['25π', '25π é a base.']], ['g = 13.', 'A_l = π·5·13 = 65π.']),
    mc('HARD', 'context', 'area-contexto', 'Um tanque cilíndrico fechado de raio 2 m e altura 5 m será pintado por fora. Uma lata pinta 10 m². Quantas latas? (π ≈ 3,14)', '9 latas', [['7 latas', 'A área total é 28π ≈ 87,9 m².'], ['8 latas', '8 latas cobrem 80 m² < 87,9.'], ['6 latas', 'Some as duas bases: 8π.']], ['A_t = 2π·2·5 + 2π·4 = 28π ≈ 87,92.', '87,92/10 → 9 latas.']),
  ],
});

const t06 = lesson(16, 6, {
  title: 'Volume',
  objective: 'Calcular volumes de prismas, pirâmides, cilindros, cones e esferas e usar o princípio de Cavalieri.',
  diagnostic: ['Volume de um prisma com base de área 12 e altura 5?', '60', 'V = área da base × altura.'],
  intro: 'Volume é quanto cabe dentro. Para prismas e cilindros, multiplica-se a área da base pela altura; pirâmides e cones são um terço disso; a esfera tem fórmula própria.',
  concepts: [['Prisma e cilindro', 'Volume = área da base × altura. É como empilhar a base várias vezes.'], ['Pirâmide e cone', 'Volume = área da base × altura ÷ 3.'], ['Esfera', 'Volume = (4/3) · π · r³.'], ['Princípio de Cavalieri', 'Dois sólidos com a mesma altura que, cortados em qualquer nível, dão fatias de mesma área, têm o mesmo volume. Pense numa pilha de moedas reta e outra torta: o volume é o mesmo.']],
  steps: [
    ['Calcule a área da base.', 'É a parte que muda de sólido para sólido.'],
    ['Multiplique pela altura (e divida por 3 para pirâmide e cone).', 'Altura perpendicular à base.'],
    ['Converta a unidade se necessário (1 L = 1 dm³).', 'Problemas pedem litros com frequência.'],
  ],
  examples: [
    ['Pirâmide', 'direct', 'Pirâmide de base quadrada de lado 6 e altura 10.', ['A_b = 36.', 'V = 36·10/3 = 120.'], '120'],
    ['Prisma triangular', 'context', 'Uma calha tem seção triangular de base 20 cm e altura 15 cm e 3 m de comprimento. Quantos litros cabem?', ['A_b = 150 cm².', 'V = 150·300 = 45 000 cm³.', '45 L.'], '45 L'],
  ],
  mistakes: [
    ['Esquecer o 1/3 de pirâmides e cones.', 'Eles têm 1/3 do prisma ou cilindro correspondente.'],
    ['Usar a aresta lateral como altura.', 'A altura é perpendicular à base.'],
    ['Errar a conversão para litros.', '1 L = 1 000 cm³; 1 m³ = 1 000 L.'],
  ],
  summary: ['Prisma/cilindro: A_b·h.', 'Pirâmide/cone: A_b·h/3.', 'Esfera: (4/3)πr³.', '1 L = 1 dm³.'],
  checks: [['Cone com base de área 30 e altura 4?', '40']],
  links: [[2, 'Volume do paralelepípedo.'], [3, 'Corpos redondos.'], [7, 'Escala muda volume por k³.']],
  exercises: [
    mc('EASY', 'direct', 'volume-prisma', 'Um prisma tem base de área 25 cm² e altura 8 cm. Qual o volume?', '200 cm³', [['33 cm³', 'Multiplique, não some.'], ['66,7 cm³', 'Prisma não divide por 3.'], ['200 cm²', 'Volume é em cm³.']], ['V = 25·8 = 200.']),
    mc('EASY', 'concept', 'volume-piramide', 'Uma pirâmide e um prisma têm a mesma base e a mesma altura. O volume da pirâmide é:', '1/3 do volume do prisma', [['igual ao do prisma', 'A pirâmide afina até o vértice.'], ['1/2 do volume do prisma', 'É 1/3.'], ['3 vezes o do prisma', 'É o contrário.']], ['V_pir = A_b·h/3.']),
    mc('MEDIUM', 'direct', 'volume-cone', 'Qual o volume de um cone de raio 6 cm e altura 5 cm, em π?', '60π cm³', [['180π cm³', 'Divida por 3.'], ['30π cm³', 'π·36·5/3 = 60π.'], ['10π cm³', 'O raio entra ao quadrado.']], ['V = π·36·5/3 = 60π.']),
    mc('MEDIUM', 'interpretation', 'cavalieri', 'Uma pilha reta e uma pilha inclinada de 20 moedas iguais têm volumes:', 'iguais', [['diferentes; a inclinada tem mais', 'As seções são as mesmas moedas: Cavalieri.'], ['diferentes; a reta tem mais', 'As mesmas moedas têm o mesmo volume total.'], ['impossíveis de comparar', 'Cavalieri garante igualdade.']], ['Mesma altura e mesmas seções → mesmo volume.']),
    mc('HARD', 'multi-step', 'volume-composto', 'Um silo é um cilindro de raio 2 m e altura 6 m com um cone de mesma base e altura 3 m em cima. Qual o volume total, em π?', '28π m³', [['24π m³', 'Some o cone: 4π.'], ['36π m³', 'O cone tem 1/3: π·4·3/3 = 4π.'], ['32π m³', 'Cilindro: 24π; cone: 4π.']], ['Cilindro: π·4·6 = 24π.', 'Cone: π·4·3/3 = 4π.', 'Total: 28π.']),
    mc('HARD', 'context', 'volume-litros', 'Uma caixa d’água em forma de cubo tem aresta interna de 1,2 m. Quantos litros ela comporta?', '1 728 L', [['1,728 L', '1,728 m³ = 1 728 L.'], ['172,8 L', '1 m³ = 1 000 L.'], ['1 440 L', '1,44 m² é só a área da base; multiplique pela altura 1,2.']], ['V = 1,2³ = 1,728 m³.', '= 1 728 L.']),
  ],
});

const t07 = lesson(16, 7, {
  title: 'Seções e relações de escala',
  objective: 'Identificar seções planas de sólidos e usar a semelhança: em sólidos semelhantes de razão k, áreas multiplicam por k² e volumes por k³.',
  diagnostic: ['Se um cubo tem aresta duplicada, quantas vezes cresce o volume?', '8', '2³ = 8.'],
  intro: 'Cortar um sólido com um plano gera uma seção: fatiar um pão, cortar uma laranja. E maquetes ou miniaturas são sólidos semelhantes: medidas proporcionais, mas áreas e volumes crescem muito mais rápido.',
  concepts: [['Seção', 'É a forma que aparece quando se corta o sólido com um plano (uma “fatia”). No cubo pode dar quadrado, retângulo, triângulo ou até hexágono. No cilindro: círculo, retângulo ou elipse. Na esfera: sempre círculo.'], ['Corte paralelo à base', 'Numa pirâmide ou num cone, cortando paralelo à base, a fatia tem a mesma forma da base, só que menor.'], ['Ampliar k vezes', 'Comprimentos ficam k vezes maiores; áreas, k² vezes; volumes, k³ vezes. Dobrar as medidas de uma caixa multiplica o volume por 8.']],
  steps: [
    ['Ache a razão k entre comprimentos correspondentes.', 'É a base de tudo.'],
    ['Use k² para áreas e k³ para volumes.', 'Cada dimensão contribui com um fator k.'],
    ['Para seções de cone e pirâmide, k = distância ao vértice ÷ altura total.', 'A seção é semelhante à base.'],
  ],
  examples: [
    ['Miniatura', 'direct', 'Uma miniatura de carro está na escala 1 : 20. O tanque real tem 50 L. Qual o "volume" do tanque da miniatura?', ['k = 1/20 → volume ×1/8 000.', '50 000 cm³ / 8 000 = 6,25 cm³.'], '6,25 cm³'],
    ['Seção de cone', 'interpretation', 'Um cone de altura 12 e raio 6 é cortado paralelamente à base, a 4 do vértice. Qual o raio da seção?', ['k = 4/12 = 1/3.', 'r = 6/3 = 2.'], '2'],
  ],
  mistakes: [
    ['Usar k para volumes.', 'Volume usa k³.'],
    ['Medir a distância da seção a partir da base para k.', 'k é a distância ao vértice dividida pela altura total.'],
    ['Achar que a seção da esfera pode ser quadrada.', 'Qualquer corte plano de esfera é um círculo.'],
  ],
  summary: ['Comprimento ×k; área ×k²; volume ×k³.', 'Seção paralela à base é semelhante à base.', 'Esfera: seções circulares.'],
  checks: [['Razão 1/2: volume fica multiplicado por?', '1/8']],
  links: [['m13.t05', 'Semelhança de figuras planas.'], [6, 'Volumes.'], [8, 'Troncos são sólidos menos uma parte semelhante.']],
  exercises: [
    mc('EASY', 'concept', 'secao-esfera', 'Qualquer seção plana de uma esfera é:', 'um círculo', [['um quadrado', 'A esfera não tem faces planas.'], ['um triângulo', 'Cortes de esfera são sempre circulares.'], ['uma elipse alongada', 'Na esfera, sempre círculo.']], ['Esfera: seção circular.']),
    mc('EASY', 'direct', 'escala-volume', 'Duas caixas semelhantes têm arestas na razão 1 : 3. Os volumes estão na razão:', '1 : 27', [['1 : 3', 'Volume usa k³.'], ['1 : 9', '1 : 9 é a razão das áreas.'], ['1 : 6', '3³ = 27.']], ['k³ = 27.']),
    mc('MEDIUM', 'direct', 'secao-piramide', 'Uma pirâmide de altura 10 cm e base de área 200 cm² é cortada paralelamente à base a 5 cm do vértice. Qual a área da seção?', '50 cm²', [['100 cm²', 'k = 1/2 → área ×1/4.'], ['25 cm²', '200/4 = 50.'], ['20 cm²', 'Use k², não 1/10.']], ['k = 5/10 = 1/2.', 'Área: 200·1/4 = 50.']),
    mc('MEDIUM', 'interpretation', 'escala-area', 'Uma estátua real tem 6 m de altura e sua réplica, 30 cm. A estátua real gasta 120 L de tinta. Quanto gastaria a réplica (mesma camada)?', '0,3 L', [['6 L', 'k = 1/20 → área ×1/400.'], ['0,015 L', '0,015 usaria k³ (volume).'], ['1,2 L', '120/400 = 0,3.']], ['k = 0,3/6 = 1/20.', 'Tinta ~ área: 120/400 = 0,3 L.']),
    mc('HARD', 'multi-step', 'secao-cone-volume', 'Um cone de volume 270 cm³ é cortado paralelamente à base a 1/3 da altura, a partir do vértice. Qual o volume do cone menor?', '10 cm³', [['90 cm³', 'k = 1/3 → volume ×1/27.'], ['30 cm³', '30 usaria k² = 1/9.'], ['260 cm³', '260 é o tronco que sobra.']], ['k = 1/3.', '270/27 = 10.']),
    mc('HARD', 'context', 'escala-contexto', 'Uma lata de 10 cm de altura custa R$ 4. Uma lata semelhante, com 15 cm de altura, deveria custar quanto, se o preço for proporcional ao volume?', 'R$ 13,50', [['R$ 6,00', 'k = 1,5 → volume ×1,5³ = 3,375.'], ['R$ 9,00', '9 usaria k² (área).'], ['R$ 20,00', '4·3,375 = 13,50.']], ['k = 1,5.', 'k³ = 3,375.', '4·3,375 = 13,50.']),
  ],
});

const t08 = lesson(16, 8, {
  title: 'Troncos de cone e pirâmide',
  objective: 'Calcular o volume de troncos como diferença entre o sólido completo e a parte superior semelhante.',
  diagnostic: ['Um copo de plástico tem forma de quê?', 'Tronco de cone', 'Um cone com a ponta cortada.'],
  intro: 'Baldes, copos, abajures e vasos têm forma de tronco: um cone ou pirâmide cujo topo foi cortado paralelamente à base. O volume sai de uma subtração.',
  concepts: [['Tronco', 'É o que sobra de um cone ou de uma pirâmide quando se corta a ponta com um corte paralelo à base. Ex.: um balde.'], ['Pela diferença', 'Volume do tronco = volume do sólido inteiro − volume da ponta que foi tirada. A ponta é uma miniatura do sólido.'], ['Fórmula direta', 'V = (h ÷ 3) · (B + √(B · b) + b), com B e b as áreas das duas bases e h a altura do tronco.']],
  steps: [
    ['Calcule as áreas das duas bases.', 'Ambas entram na fórmula.'],
    ['Use a fórmula direta ou complete o sólido e subtraia.', 'As duas dão o mesmo resultado.'],
    ['Confira: o tronco fica entre o volume do cilindro (ou prisma) de base menor e o de base maior.', 'Teste de plausibilidade.'],
  ],
  examples: [
    ['Pela diferença', 'interpretation', 'Uma pirâmide de volume 64 cm³ é cortada na metade da altura. Qual o volume do tronco?', ['Pirâmide pequena: k = 1/2 → 64/8 = 8.', 'Tronco: 64 − 8 = 56.'], '56 cm³'],
    ['Fórmula direta', 'direct', 'Tronco de pirâmide com bases de área 36 e 16 e altura 3.', ['√(36·16) = 24.', 'V = (3/3)(36 + 24 + 16) = 76.'], '76'],
  ],
  mistakes: [
    ['Fazer a média das bases vezes a altura.', 'O volume usa B + √(Bb) + b, dividido por 3.'],
    ['Usar o volume do pequeno como metade do grande quando se corta na metade da altura.', 'É 1/8 (k³).'],
    ['Usar raios no lugar de áreas na fórmula direta.', 'B e b são áreas.'],
  ],
  summary: ['Tronco = grande − pequeno.', 'V = (h/3)(B + √(Bb) + b).', 'Cortar na metade da altura deixa 7/8 no tronco.'],
  checks: [['Pirâmide de 54 cm³ cortada a 1/3 da altura (do vértice). Tronco?', '52 cm³']],
  links: [[7, 'Semelhança dá o volume do pequeno.'], [6, 'Volumes de cone e pirâmide.'], ['m04.t05', 'Raízes na fórmula direta.']],
  exercises: [
    mc('EASY', 'concept', 'tronco-definicao', 'O tronco de cone é obtido:', 'cortando um cone por um plano paralelo à base e retirando a ponta', [['juntando dois cones pela base', 'Isso forma um sólido duplo.'], ['cortando um cilindro ao meio', 'O cilindro dá dois cilindros.'], ['girando um triângulo', 'Girar um triângulo retângulo gera um cone inteiro.']], ['Tronco = cone sem a ponta.']),
    mc('EASY', 'direct', 'tronco-diferenca', 'Um cone de 120 cm³ teve a ponta (cone de 15 cm³) retirada. Qual o volume do tronco?', '105 cm³', [['135 cm³', 'Subtraia a ponta.'], ['8 cm³', 'Não se divide.'], ['60 cm³', '120 − 15 = 105.']], ['120 − 15 = 105.']),
    mc('MEDIUM', 'direct', 'tronco-formula', 'Um tronco de pirâmide tem bases de área 25 e 9 e altura 6. Qual o volume?', '98', [['102', '√(25·9) = 15; (6/3)(25 + 15 + 9) = 98.'], ['294', 'Divida a altura por 3: 6/3 = 2.'], ['68', 'Falta o termo √(Bb) = 15.']], ['√225 = 15.', 'V = 2·(25 + 15 + 9) = 98.']),
    mc('MEDIUM', 'interpretation', 'tronco-metade', 'Um cone é cortado na metade da altura. Que fração do volume fica no tronco?', '7/8', [['1/2', 'O cone pequeno tem 1/8 do volume.'], ['3/4', '1 − 1/8 = 7/8.'], ['1/8', '1/8 é a ponta.']], ['k = 1/2 → ponta = 1/8.', 'Tronco = 7/8.']),
    mc('HARD', 'multi-step', 'tronco-cone', 'Um balde tem forma de tronco de cone com raios 10 cm e 20 cm e altura 30 cm. Qual o volume, em π?', '7 000π cm³', [['3 000π cm³', 'B = 400π e b = 100π; √(Bb) = 200π.'], ['21 000π cm³', 'Divida por 3.'], ['5 000π cm³', 'Some também o termo 200π.']], ['B = 400π; b = 100π; √(Bb) = 200π.', 'V = (30/3)·700π = 7 000π.']),
    mc('HARD', 'context', 'tronco-contexto', 'Um balde em tronco de cone tem volume 7 000π cm³. Com π ≈ 3,14, quantos litros cabem nele?', '≈ 22 L', [['≈ 2,2 L', '7 000·3,14 ≈ 21 980 cm³ ≈ 22 L.'], ['≈ 220 L', '1 L = 1 000 cm³.'], ['≈ 7 L', 'Faltou multiplicar por π.']], ['7 000π ≈ 21 980 cm³.', '≈ 22 L.']),
  ],
});

export const M16_LESSONS = byId([t02, t01, t03, t04, t09, t05, t06, t07, t08]);
