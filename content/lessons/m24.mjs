// Módulo 24 · Problemas integrados (revisão final)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(24, 1, {
  title: 'Proporção + geometria',
  objective: 'Resolver problemas que combinam razões, escalas e semelhança com cálculos de comprimento e área.',
  diagnostic: ['Num mapa de escala 1 : 1 000, 5 cm representam quantos metros?', '50 m', '5 000 cm = 50 m.'],
  intro: 'Problemas integrados misturam assuntos. Aqui, proporção e geometria andam juntas: escalas de plantas, sombras de prédios e ampliações de fotos. A chave é lembrar que comprimentos variam com k e áreas com k².',
  concepts: [['Escala', 'Escala = medida no desenho : medida real, as duas na mesma unidade.'], ['Semelhança', 'Triângulos com os mesmos ângulos têm lados proporcionais. É assim que se mede a altura de um prédio pela sombra: sombras medidas na mesma hora formam triângulos semelhantes.'], ['Área e escala', 'Se os comprimentos são multiplicados por k, as áreas são multiplicadas por k · k.']],
  steps: [
    ['Identifique a razão de proporcionalidade (escala ou semelhança).', 'É o elo entre as partes.'],
    ['Converta as medidas para a realidade.', 'Atenção às unidades.'],
    ['Calcule a grandeza pedida (comprimento, área).', 'Use k ou k².'],
  ],
  examples: [
    ['Sombra', 'direct', 'Um poste de 4 m faz sombra de 6 m. No mesmo instante, um prédio faz sombra de 30 m. Qual a altura do prédio?', ['4/6 = h/30.', 'h = 20 m.'], '20 m'],
    ['Planta', 'context', 'Numa planta de escala 1 : 500, uma sala mede 4 cm × 3 cm. Qual a área real?', ['Real: 20 m × 15 m.', 'Área: 300 m².'], '300 m²'],
  ],
  mistakes: [
    ['Multiplicar a área do desenho só pela escala.', 'Áreas usam o quadrado da escala.'],
    ['Esquecer de converter cm para m.', 'Converta antes do resultado final.'],
    ['Montar a proporção com lados não correspondentes.', 'Altura com altura, sombra com sombra.'],
  ],
  summary: ['Escala: converta unidades.', 'Semelhança: lados proporcionais.', 'Área: ×k².'],
  checks: [['Foto ampliada 3×: área fica quantas vezes maior?', '9']],
  links: [['m02.t06', 'Escalas.'], ['m13.t05', 'Semelhança.'], ['m14.t03', 'Áreas.']],
  exercises: [
    mc('EASY', 'direct', 'sombra', 'Uma pessoa de 1,8 m faz uma sombra de 1,2 m. No mesmo instante, uma árvore faz sombra de 6 m. Qual a altura da árvore?', '9 m', [['4 m', 'A árvore é mais alta que a sombra, como a pessoa.'], ['7,2 m', 'Use a razão 1,8/1,2 = 1,5.'], ['10,8 m', '6·1,5 = 9.']], ['Razão altura/sombra: 1,5.', '6·1,5 = 9.']),
    mc('EASY', 'concept', 'area-escala', 'Uma planta é ampliada de modo que os comprimentos dobram. A área de um cômodo no desenho:', 'fica 4 vezes maior', [['dobra', 'Área depende de duas dimensões: 2².'], ['fica igual', 'A ampliação muda a área.'], ['fica 8 vezes maior', '8 seria para volume.']], ['k = 2 → área ×4.']),
    mc('MEDIUM', 'direct', 'planta-area', 'Numa planta de escala 1 : 200, um terreno retangular mede 10 cm × 6 cm. Qual a área real?', '240 m²', [['60 m²', '60 é a área no desenho em cm².'], ['12 000 m²', 'Converta: 10 cm → 20 m e 6 cm → 12 m.'], ['32 m²', '32 é o semiperímetro real.']], ['Real: 20 m × 12 m.', 'Área: 240 m².']),
    mc('MEDIUM', 'interpretation', 'maquete', 'Uma maquete na escala 1 : 100 tem um jardim de 50 cm². Qual a área real do jardim?', '50 m²', [['5 m²', 'Multiplique por 100² = 10 000: 50·10 000 cm² = 50 m².'], ['0,5 m²', '50·10 000 cm² = 500 000 cm² = 50 m².'], ['500 m²', '500 000 cm² = 50 m².']], ['Área real = 50·100² cm² = 500 000 cm².', '= 50 m².']),
    mc('HARD', 'multi-step', 'semelhanca-rampa', 'Uma rampa sobe 1,5 m a cada 10 m na horizontal. Uma rampa semelhante tem 24 m na horizontal. Que altura ela vence e qual seu comprimento inclinado, aproximadamente?', '3,6 m e cerca de 24,3 m', [['3,6 m e 27,6 m', 'O comprimento é a hipotenusa: √(24² + 3,6²).'], ['2,4 m e 24,1 m', 'A altura é 1,5·2,4 = 3,6.'], ['36 m e 43 m', 'A razão é 0,15, não 1,5.']], ['Razão: 1,5/10 = 0,15 → 0,15·24 = 3,6 m.', '√(576 + 12,96) ≈ 24,27 m.']),
    mc('HARD', 'context', 'piso', 'Uma sala real de 6 m × 4 m será coberta com piso de 50 cm × 50 cm. Quantas placas são necessárias?', '96', [['48', 'Cada placa tem 0,25 m²: 24/0,25.'], ['24', '24 é a área em m².'], ['960', '960 usaria placas de 0,025 m².']], ['Área: 24 m².', 'Placa: 0,25 m².', '24/0,25 = 96.']),
  ],
});

const t02 = lesson(24, 2, {
  title: 'Probabilidade + combinatória',
  objective: 'Resolver problemas de probabilidade em que os casos possíveis e favoráveis são contados com técnicas de combinatória.',
  diagnostic: ['Quantas senhas de 4 dígitos (0 a 9) existem?', '10 000', '10⁴.'],
  intro: 'Senhas, sorteios, loterias e comissões: quando os casos são muitos, contamos com o princípio multiplicativo, arranjos e combinações e depois dividimos favoráveis por possíveis.',
  concepts: [['Roteiro', '1) Conte todos os casos possíveis. 2) Conte os favoráveis do mesmo jeito. 3) Divida favoráveis por possíveis.'], ['A ordem importa?', 'Em senhas e filas, sim (arranjo/permutação). Em grupos e apostas, não (combinação).'], ['Pelo contrário', '“Pelo menos um” costuma ser mais fácil como 1 − P(nenhum).']],
  steps: [
    ['Decida se a ordem importa.', 'Escolhe o método de contagem.'],
    ['Conte total e favoráveis com o mesmo método.', 'Coerência.'],
    ['Simplifique a fração.', 'Probabilidade.'],
  ],
  examples: [
    ['Senha', 'direct', 'Chutando uma senha de 4 dígitos, qual a chance de acertar na primeira tentativa?', ['Total: 10 000.', 'P = 1/10 000.'], '1/10 000'],
    ['Comissão', 'interpretation', 'De 4 mulheres e 6 homens, sorteiam-se 3. P(exatamente 2 mulheres)?', ['Total: C(10, 3) = 120.', 'Favoráveis: C(4, 2)·C(6, 1) = 36.', '36/120 = 0,3.'], '30%'],
  ],
  mistakes: [
    ['Contar o total com ordem e os favoráveis sem.', 'Use o mesmo critério.'],
    ['Esquecer de multiplicar as escolhas de cada grupo.', 'Mulheres e homens: multiplique.'],
    ['Somar quando deveria multiplicar.', 'Escolhas simultâneas multiplicam.'],
  ],
  summary: ['Total e favoráveis do mesmo jeito.', 'Ordem importa? Arranjo; senão, combinação.', '"Pelo menos um": complemento.'],
  checks: [['Senha de 3 letras (26) chutada: chance?', '1/17 576']],
  links: [['m20.t07', 'Contagem em probabilidades.'], ['m19.t06', 'Combinação.'], ['m20.t03', 'Complementar.']],
  exercises: [
    mc('EASY', 'direct', 'senha-chance', 'Um cadeado tem 3 rodas com dígitos de 0 a 9. Qual a chance de abri-lo na primeira tentativa, chutando?', '1/1 000', [['1/30', 'São 10·10·10 combinações.'], ['3/10', 'Cada roda precisa estar certa.'], ['1/720', '720 não permite repetir dígitos.']], ['Total: 10³ = 1 000.']),
    mc('EASY', 'concept', 'roteiro', 'Para calcular uma probabilidade usando combinações, o total e os casos favoráveis devem ser contados:', 'pelo mesmo critério', [['um com ordem e outro sem', 'Misturar critérios gera erro.'], ['sempre com permutações', 'Depende do problema.'], ['somando as possibilidades', 'A contagem geralmente multiplica.']], ['Mesmo critério.']),
    mc('MEDIUM', 'direct', 'comissao-prob', 'De 4 mulheres e 6 homens, sorteiam-se 3 pessoas. Qual a probabilidade de serem exatamente 2 mulheres?', '30%', [['40%', 'Favoráveis: 6·6 = 36 de 120.'], ['20%', '36/120 = 0,3.'], ['60%', '60% seria 72 de 120.']], ['C(4, 2)·C(6, 1) = 36.', '36/120 = 0,3.']),
    mc('MEDIUM', 'interpretation', 'fila', 'Ana, Beto e Caio fazem uma fila ao acaso. Qual a probabilidade de Ana ser a primeira?', '1/3', [['1/6', '1/6 é a chance de uma fila específica.'], ['1/2', 'São 3 posições possíveis para Ana.'], ['2/3', '2/3 é a chance de ela não ser a primeira.']], ['Filas com Ana primeiro: 2 de 6.', '2/6 = 1/3.']),
    mc('HARD', 'multi-step', 'pelo-menos-defeito', 'Uma caixa tem 8 lâmpadas boas e 2 com defeito. Retirando 3 de uma vez, qual a probabilidade de pelo menos uma com defeito?', '8/15', [['7/15', '7/15 é a de nenhuma com defeito.'], ['3/10', 'Use o complemento: 1 − C(8, 3)/C(10, 3).'], ['1/5', '1/5 é a proporção de lâmpadas com defeito.']], ['Nenhuma com defeito: C(8, 3)/C(10, 3) = 56/120 = 7/15.', '1 − 7/15 = 8/15.']),
    mc('HARD', 'context', 'placa', 'Placas com 3 letras (26) seguidas de 4 dígitos. Qual a probabilidade de uma placa sorteada terminar em 0?', '1/10', [['1/10 000', 'Só o último dígito importa.'], ['1/26', '26 é o número de letras.'], ['4/10', 'Só uma posição precisa ser 0.']], ['O último dígito tem 10 opções igualmente prováveis.', 'P = 1/10.']),
  ],
});

const t03 = lesson(24, 3, {
  title: 'Função + finanças',
  objective: 'Modelar situações financeiras com funções afins, quadráticas e exponenciais e comparar opções.',
  diagnostic: ['Um plano cobra R$ 40 fixos mais R$ 2 por GB. Quanto custa com 5 GB?', 'R$ 50', '40 + 2·5.'],
  intro: 'Contas de celular, lucro de empresas e investimentos são funções. Escrever a lei da função permite comparar planos, achar o ponto de equilíbrio e prever o futuro.',
  concepts: [['Afim', 'Custo = parte fixa + preço por unidade × quantidade. Aparece em planos e tarifas.'], ['Quadrática', 'Lucro = receita − custo. Muitas vezes dá uma parábola, com o lucro máximo no vértice.'], ['Exponencial', 'Montante = capital × (1 + taxa)ⁿ, nos juros compostos.'], ['Ponto de equilíbrio', 'Igualando as funções de duas opções, você descobre a partir de quando uma passa a compensar mais que a outra.']],
  steps: [
    ['Escreva a função de cada opção.', 'Modelo.'],
    ['Iguale ou compare valores.', 'Ponto de equilíbrio ou melhor opção.'],
    ['Interprete no contexto.', 'Responda a pergunta real.'],
  ],
  examples: [
    ['Planos', 'interpretation', 'A: R$ 30 + R$ 3/GB. B: R$ 60 + R$ 1/GB. A partir de quantos GB B compensa?', ['30 + 3x = 60 + x → x = 15.', 'Acima de 15 GB, B é mais barato.'], 'Acima de 15 GB'],
    ['Investimento', 'direct', 'R$ 1 000 a 10% ao ano por 3 anos (compostos).', ['1 000·1,1³ = 1 331.'], 'R$ 1 331'],
  ],
  mistakes: [
    ['Comparar só o valor fixo.', 'O custo variável muda a decisão.'],
    ['Usar juros simples para crescimento composto.', 'Composto é exponencial.'],
    ['Confundir receita com lucro.', 'Lucro = receita − custo.'],
  ],
  summary: ['Afim: fixo + variável.', 'Lucro: receita − custo.', 'Equilíbrio: iguale as funções.'],
  checks: [['Custo 100 + 5x, receita 15x. Equilíbrio?', 'x = 10']],
  links: [['m21.t03', 'Valor presente e futuro.'], ['m22.t07', 'Linear × exponencial.'], ['m09.t08', 'Tarifas.']],
  exercises: [
    mc('EASY', 'direct', 'plano', 'Um plano de celular custa R$ 35 fixos mais R$ 4 por GB extra. Quanto paga quem usa 6 GB extras?', 'R$ 59', [['R$ 45', '4·6 = 24, não 10.'], ['R$ 210', 'Não se multiplica o fixo.'], ['R$ 24', 'Falta o valor fixo.']], ['35 + 4·6 = 59.']),
    mc('EASY', 'concept', 'lucro', 'O lucro de uma empresa é dado por:', 'receita menos custo', [['receita mais custo', 'O custo é descontado.'], ['só a receita', 'Receita sem descontar custos não é lucro.'], ['custo menos receita', 'Isso seria o prejuízo, com sinal trocado.']], ['L = R − C.']),
    mc('MEDIUM', 'direct', 'equilibrio', 'Uma fábrica tem custo C(x) = 2 000 + 30x e receita R(x) = 50x. Quantas unidades precisa vender para não ter prejuízo?', '100', [['40', '2 000/50 ignora o custo por unidade.'], ['67', '2 000/30 usa só o custo variável.'], ['2 000', '2 000 é o custo fixo.']], ['50x = 2 000 + 30x.', '20x = 2 000 → x = 100.']),
    mc('MEDIUM', 'interpretation', 'comparar-planos', 'Plano A: R$ 30 + R$ 3 por GB. Plano B: R$ 60 + R$ 1 por GB. Para 20 GB, qual é mais barato?', 'B, com R$ 80 contra R$ 90', [['A, com R$ 90 contra R$ 80', 'R$ 80 < R$ 90: B é mais barato.'], ['São iguais', 'Eles se igualam em 15 GB.'], ['A, porque tem fixo menor', 'Com muito uso, o custo por GB pesa mais.']], ['A: 30 + 60 = 90.', 'B: 60 + 20 = 80.']),
    mc('HARD', 'multi-step', 'lucro-maximo', 'Uma loja vende x camisetas por mês com lucro L(x) = −x² + 80x − 700 reais. Qual o lucro máximo?', 'R$ 900', [['R$ 40', '40 é a quantidade que maximiza, não o lucro.'], ['R$ 1 600', 'Subtraia os 700: 1 600 − 700.'], ['R$ 700', '700 é o custo fixo.']], ['Vértice: x = 40.', 'L(40) = −1 600 + 3 200 − 700 = 900.']),
    mc('HARD', 'context', 'investir-ou-pagar', 'Uma pessoa tem R$ 1 000. Pode aplicar a 10% ao ano por 3 anos (compostos) ou quitar hoje uma dívida que, em 3 anos, custaria R$ 1 400. Qual é melhor?', 'Quitar a dívida, pois a aplicação renderia só R$ 1 331', [['Aplicar, pois R$ 1 331 é um bom rendimento', 'A dívida cresceria para R$ 1 400, mais que a aplicação.'], ['São equivalentes', '1 331 ≠ 1 400.'], ['Aplicar, pois rende R$ 1 300 em juros simples', 'Em compostos rende R$ 1 331, ainda menor que R$ 1 400.']], ['Aplicação: 1 000·1,1³ = 1 331.', 'Dívida: 1 400 > 1 331.']),
  ],
});

const t04 = lesson(24, 4, {
  title: 'Geometria espacial + conversões',
  objective: 'Calcular volumes e áreas de sólidos em situações reais e converter entre cm³, dm³, m³ e litros e entre unidades de tempo.',
  diagnostic: ['Quantos litros cabem em 1 m³?', '1 000 L', '1 m³ = 1 000 dm³ = 1 000 L.'],
  intro: 'Caixas d’água, piscinas, latas e embalagens: calcular volumes e converter unidades é uma das aplicações mais frequentes da matemática. A geometria dá o volume; as conversões dão a resposta na unidade pedida.',
  concepts: [['Conversões', '1 L = 1 dm³ = 1 000 cm³; 1 m³ = 1 000 L; 1 mL = 1 cm³.'], ['Volumes', 'Prisma e cilindro: área da base × altura. Pirâmide e cone: área da base × altura ÷ 3. Esfera: (4/3) · π · r³.'], ['Vazão', 'Tempo para encher = volume ÷ vazão, com as unidades combinando (litros com litros por minuto).']],
  steps: [
    ['Converta as medidas para a mesma unidade.', 'De preferência a que facilita (dm para litros).'],
    ['Calcule o volume.', 'Fórmula do sólido.'],
    ['Converta para a unidade pedida e interprete.', 'Litros, horas etc.'],
  ],
  examples: [
    ['Caixa d’água', 'direct', 'Uma caixa de 1,5 m × 1 m × 0,8 m tem quantos litros?', ['V = 1,2 m³.', '1 200 L.'], '1 200 L'],
    ['Cilindro', 'context', 'Um tanque cilíndrico tem raio 0,5 m e altura 2 m. Quantos litros? (π ≈ 3,14)', ['V = 3,14·0,25·2 = 1,57 m³.', '1 570 L.'], '1 570 L'],
  ],
  mistakes: [
    ['Converter m³ para L multiplicando por 100.', '1 m³ = 1 000 L.'],
    ['Misturar cm e m no mesmo cálculo.', 'Converta antes.'],
    ['Esquecer de converter minutos em horas.', 'Atenção às unidades de tempo.'],
  ],
  summary: ['1 m³ = 1 000 L; 1 L = 1 000 cm³.', 'Volume com a fórmula do sólido.', 'Tempo = volume ÷ vazão.'],
  checks: [['2,5 m³ em litros?', '2 500 L']],
  links: [['m16.t06', 'Volumes.'], ['m05.t03', 'Unidades de volume.'], ['m02.t08', 'Vazão.']],
  exercises: [
    mc('EASY', 'direct', 'conversao-litros', 'Um aquário de 50 cm × 30 cm × 40 cm comporta quantos litros?', '60 L', [['600 L', '60 000 cm³ = 60 L.'], ['6 L', '1 L = 1 000 cm³: 60 000/1 000.'], ['60 000 L', '60 000 é o volume em cm³.']], ['V = 60 000 cm³.', '= 60 L.']),
    mc('EASY', 'concept', 'conversao-conceito', 'Quantos litros há em 1 m³?', '1 000', [['100', '1 m³ = 1 000 dm³.'], ['10', '1 m³ = 1 000 L.'], ['1 000 000', '1 000 000 é a quantidade de cm³.']], ['1 m³ = 1 000 dm³ = 1 000 L.']),
    mc('MEDIUM', 'direct', 'cilindro-litros', 'Um tanque cilíndrico tem raio 1 m e altura 1,5 m. Quantos litros cabem nele? (π ≈ 3,14)', '4 710 L', [['471 L', '4,71 m³ = 4 710 L.'], ['9 420 L', 'O raio entra ao quadrado: 1² = 1, e a altura é 1,5.'], ['1 570 L', 'Use a altura 1,5, não 0,5.']], ['V = 3,14·1·1,5 = 4,71 m³.', '= 4 710 L.']),
    mc('MEDIUM', 'interpretation', 'tempo-encher', 'Uma piscina de 6 m × 4 m × 1,5 m é cheia por uma mangueira de 20 L por minuto. Quanto tempo leva, aproximadamente?', '30 horas', [['1 800 horas', '36 000/20 = 1 800 minutos, não horas.'], ['3 horas', '1 800 min = 30 h.'], ['36 horas', 'O volume é 36 000 L: 1 800 min.']], ['V = 36 m³ = 36 000 L.', '36 000/20 = 1 800 min = 30 h.']),
    mc('HARD', 'multi-step', 'latas', 'Uma lata cilíndrica tem 6 cm de diâmetro e 10 cm de altura. Quantas latas são preciso para encher um recipiente de 2,826 L? (π ≈ 3,14)', '10', [['3', 'Use o raio 3 cm: V = 282,6 cm³.'], ['100', '2 826/282,6 = 10.'], ['28', 'O volume de cada lata é 282,6 cm³.']], ['V = 3,14·9·10 = 282,6 cm³.', '2 826/282,6 = 10.']),
    mc('HARD', 'context', 'chuva', 'Choveu 20 mm num telhado plano de 50 m². Quantos litros de água caíram sobre ele?', '1 000 L', [['100 L', '50 m²·0,02 m = 1 m³.'], ['10 000 L', '20 mm = 0,02 m.'], ['1 L', '1 m³ = 1 000 L.']], ['V = 50·0,02 = 1 m³.', '= 1 000 L.']),
  ],
});

const t05 = lesson(24, 5, {
  title: 'Trigonometria + topografia',
  objective: 'Calcular alturas e distâncias inacessíveis com razões trigonométricas e as leis dos senos e dos cossenos.',
  diagnostic: ['Num triângulo retângulo, qual razão relaciona cateto oposto e cateto adjacente?', 'Tangente', 'tg = oposto/adjacente.'],
  intro: 'Topógrafos e engenheiros medem alturas de prédios, larguras de rios e distâncias entre pontos sem chegar até eles. Com um ângulo e uma distância conhecida, a trigonometria faz o resto.',
  concepts: [['Ângulo de elevação', 'É o ângulo entre a linha do chão (horizontal) e a linha do olhar, quando olhamos para cima.'], ['Calcular a altura', 'Altura = distância até o objeto × tangente do ângulo. Se a pessoa mediu da altura dos olhos, some a altura dela no final.'], ['Triângulos sem ângulo reto', 'Use a lei dos cossenos (a² = b² + c² − 2bc · cos A) ou a lei dos senos (a/sen A = b/sen B).']],
  steps: [
    ['Desenhe o triângulo e marque o que é conhecido.', 'Organiza o problema.'],
    ['Escolha a razão ou a lei adequada.', 'Retângulo: sen, cos, tg. Qualquer: leis.'],
    ['Calcule e some alturas adicionais (olhos do observador).', 'Resposta completa.'],
  ],
  examples: [
    ['Prédio', 'direct', 'A 30 m de um prédio, vê-se o topo sob 60°. Qual a altura (ignorando o observador)? (√3 ≈ 1,73)', ['h = 30·tg 60° = 30√3.', '≈ 51,9 m.'], '≈ 51,9 m'],
    ['Distância', 'interpretation', 'De um ponto, duas árvores estão a 100 m e 80 m, com ângulo de 60° entre as visadas. Distância entre elas?', ['d² = 10 000 + 6 400 − 2·100·80·0,5 = 8 400.', 'd ≈ 91,7 m.'], '≈ 91,7 m'],
  ],
  mistakes: [
    ['Usar seno quando se tem cateto adjacente e oposto.', 'Use tangente.'],
    ['Esquecer a altura do observador.', 'Some-a quando o ângulo é medido dos olhos.'],
    ['Usar Pitágoras em triângulo não retângulo.', 'Use a lei dos cossenos.'],
  ],
  summary: ['h = d·tg α.', 'Some a altura do observador.', 'Triângulo qualquer: leis dos senos e cossenos.'],
  checks: [['A 10 m, ângulo de 45°: altura?', '10 m']],
  links: [['m15.t01', 'Razões trigonométricas.'], ['m15.t04', 'Lei dos cossenos.'], ['m15.t03', 'Lei dos senos.']],
  exercises: [
    mc('EASY', 'direct', 'altura-45', 'A 25 m de uma torre, o topo é visto sob um ângulo de 45° (do chão). Qual a altura da torre?', '25 m', [['12,5 m', 'tg 45° = 1: h = 25.'], ['35,4 m', '35,4 seria a distância até o topo.'], ['50 m', 'tg 45° = 1, não 2.']], ['h = 25·tg 45° = 25.']),
    mc('EASY', 'concept', 'escolher-razao', 'Conhecendo a distância horizontal até um prédio e o ângulo de elevação, para achar a altura usamos:', 'a tangente', [['o seno', 'Seno usa a hipotenusa, que é desconhecida.'], ['o cosseno', 'Cosseno relaciona adjacente e hipotenusa.'], ['Pitágoras', 'Pitágoras precisa de dois lados.']], ['tg = oposto/adjacente.']),
    mc('MEDIUM', 'direct', 'altura-30', 'A 50 m de uma árvore, vê-se o topo sob 30°. Qual a altura, aproximadamente? (√3 ≈ 1,73)', '28,9 m', [['25 m', '25 = 50·sen 30°; use a tangente.'], ['86,5 m', '86,5 = 50·tg 60°.'], ['43,3 m', '43,3 = 50·cos 30°.']], ['h = 50·tg 30° = 50·√3/3 ≈ 28,9.']),
    mc('MEDIUM', 'interpretation', 'observador', 'Uma pessoa com olhos a 1,6 m do chão está a 20 m de um prédio e vê o topo sob 45°. Qual a altura do prédio?', '21,6 m', [['20 m', 'Some a altura dos olhos.'], ['18,4 m', 'A altura dos olhos se soma, não se subtrai.'], ['31,6 m', 'tg 45° = 1: 20 + 1,6.']], ['20·tg 45° = 20.', '20 + 1,6 = 21,6.']),
    mc('HARD', 'multi-step', 'lei-cossenos', 'De um ponto, avistam-se duas casas a 100 m e 80 m, com 60° entre as visadas. Qual a distância entre as casas, aproximadamente?', '91,7 m', [['128,1 m', 'Isso usa Pitágoras; o ângulo é 60°.'], ['20 m', 'Não se subtraem as distâncias.'], ['156,2 m', 'Subtraia 2·100·80·cos 60°.']], ['d² = 10 000 + 6 400 − 8 000 = 8 400.', 'd ≈ 91,7 m.']),
    mc('HARD', 'context', 'largura-rio', 'Para medir a largura de um rio, um topógrafo marca 40 m na margem e mede 60° entre essa linha e a visada para uma árvore em frente ao ponto inicial, na outra margem. Qual a largura, aproximadamente? (√3 ≈ 1,73)', '69,2 m', [['23,1 m', '23,1 = 40·tg 30°.'], ['34,6 m', '34,6 = 40·sen 60°.'], ['80 m', '80 seria a hipotenusa.']], ['Triângulo retângulo com cateto 40 m.', 'Largura = 40·tg 60° ≈ 69,2 m.']),
  ],
});

const t06 = lesson(24, 6, {
  title: 'Estatística + interpretação',
  objective: 'Interpretar dados combinando medidas de centro e dispersão, gráficos e contexto para tirar conclusões corretas.',
  diagnostic: ['Salários 2, 2, 3, 3, 30 (mil). A média representa bem o grupo?', 'Não', 'O 30 puxa a média; a mediana (3) representa melhor.'],
  intro: 'Interpretar dados é mais do que calcular: é escolher a medida certa, desconfiar de gráficos e considerar a variação. Esta aula junta tudo o que você viu em estatística.',
  concepts: [['O valor típico', 'Use a média quando os dados são equilibrados; use a mediana quando há valores extremos que puxam a média.'], ['O espalhamento', 'Amplitude, quartis e desvio padrão mostram se os dados são parecidos entre si ou muito diferentes.'], ['Leitura crítica', 'Confira os eixos do gráfico, se a amostra representa bem a população e se a relação entre duas coisas é mesmo de causa ou só uma correlação.']],
  steps: [
    ['Leia o contexto e os dados com atenção.', 'O que se quer saber.'],
    ['Escolha e calcule as medidas adequadas.', 'Centro e dispersão.'],
    ['Conclua com cuidado, apontando limitações.', 'Interpretação honesta.'],
  ],
  examples: [
    ['Escolha da medida', 'interpretation', 'Preços de casas: 200, 210, 220, 240, 1 200 (mil). Qual medida usar?', ['Média: 414; mediana: 220.', 'A mediana representa melhor.'], 'Mediana'],
    ['Comparação', 'direct', 'Turma A: média 7, σ = 0,5. Turma B: média 7, σ = 2,5. Qual mais homogênea?', ['Menor σ.'], 'A'],
  ],
  mistakes: [
    ['Usar a média com valores extremos.', 'Prefira a mediana.'],
    ['Ignorar a dispersão.', 'Mesma média pode esconder grupos diferentes.'],
    ['Concluir causa a partir de correlação.', 'Procure outras explicações.'],
  ],
  summary: ['Média ou mediana conforme os dados.', 'Olhe a dispersão.', 'Leia gráficos e amostras com senso crítico.'],
  checks: [['Dados 1, 2, 3, 100: média ou mediana?', 'Mediana']],
  links: [['m23.t08', 'Variabilidade e decisões.'], ['m18.t04', 'Mediana e moda.'], ['m18.t08', 'Gráficos enganosos.']],
  exercises: [
    mc('EASY', 'direct', 'mediana-extremo', 'Os tempos de entrega (dias) foram 2, 3, 3, 4 e 18. Qual a mediana?', '3', [['6', '6 é a média, puxada pelo 18.'], ['16', '16 é a amplitude.'], ['18', '18 é o valor extremo.']], ['Ordenados: 2, 3, 3, 4, 18.', 'Centro: 3.']),
    mc('EASY', 'concept', 'escolha-medida', 'Num conjunto com um valor muito maior que os demais, a medida de centro mais representativa costuma ser:', 'a mediana', [['a média', 'A média é puxada pelo extremo.'], ['a amplitude', 'Amplitude mede dispersão.'], ['o maior valor', 'Não representa o centro.']], ['Mediana resiste a extremos.']),
    mc('MEDIUM', 'interpretation', 'media-desvio', 'Dois vendedores vendem em média 20 itens por dia. A tem desvio padrão 2 e B, 9. O que se conclui?', 'As vendas de A são mais regulares', [['B vende mais', 'As médias são iguais.'], ['A vende menos', 'As médias são iguais.'], ['As vendas são iguais todos os dias', 'Há variação, maior em B.']], ['Menor σ: mais regular.']),
    mc('MEDIUM', 'direct', 'media-ponderada', 'Uma prova tem peso 2 e um trabalho peso 1. Um aluno tirou 6 na prova e 9 no trabalho. Qual a média?', '7', [['7,5', '7,5 é a média simples.'], ['21', '21 é a soma ponderada; divida por 3.'], ['8', '(12 + 9)/3 = 7.']], ['(6·2 + 9·1)/3 = 21/3 = 7.']),
    mc('HARD', 'multi-step', 'pesquisa-margem', 'Uma pesquisa com amostra aleatória dá 52% para A e 48% para B, com margem de 3 pontos. O que se pode afirmar?', 'Há empate técnico', [['A vence com certeza', 'Os intervalos (49–55 e 45–51) se sobrepõem.'], ['B vence', 'B está numericamente atrás.'], ['A pesquisa está errada', 'Ela só não permite apontar um vencedor.']], ['A: 49% a 55%.', 'B: 45% a 51%.', 'Sobreposição: empate técnico.']),
    mc('HARD', 'context', 'grafico-critico', 'Um gráfico de barras com eixo começando em 95 mostra a nota média de uma escola subir de 96 para 98, parecendo triplicar. Qual a variação real?', 'Cerca de 2%', [['200%', 'A barra parece triplicar por causa do eixo cortado.'], ['300%', 'O aumento foi de 2 pontos em 96.'], ['20%', '2/96 ≈ 2%.']], ['2/96 ≈ 0,021 ≈ 2%.']),
  ],
});

const t07 = lesson(24, 7, {
  title: 'Estimativa e análise dimensional',
  objective: 'Fazer estimativas com ordem de grandeza e usar as unidades para checar se uma conta faz sentido.',
  diagnostic: ['Quantos segundos há aproximadamente em um dia?', 'Cerca de 86 000', '24·60·60 = 86 400.'],
  intro: 'Muitas vezes não precisamos de um valor exato, mas de uma boa estimativa. E as unidades funcionam como um verificador: se o resultado de uma conta de velocidade sai em kg, algo está errado.',
  concepts: [['Ordem de grandeza', 'É a potência de 10 mais perto do valor: ajuda a saber se a resposta está na casa das centenas, dos milhares ou dos milhões.'], ['Estimar', 'Arredonde os dados para números fáceis e faça a conta de cabeça.'], ['Análise dimensional', 'As unidades entram na conta como se fossem números: multiplicam e se cancelam. Ex.: km/h × h = km. Se a unidade final não é a esperada, a conta está errada.'], ['Fator de conversão', 'Multiplique por uma fração que vale 1, como (1 h ÷ 60 min). O número muda, mas o valor fica igual.']],
  steps: [
    ['Arredonde os dados.', 'Facilita a conta.'],
    ['Escreva as unidades junto aos números.', 'Permite checar.'],
    ['Confira se a unidade final e a ordem de grandeza fazem sentido.', 'Valida o resultado.'],
  ],
  examples: [
    ['Estimativa', 'direct', 'Estime quantos litros de água uma pessoa bebe em um ano, se bebe cerca de 2 L por dia.', ['2·365 ≈ 730.', 'Ordem de grandeza: 10³ L.'], '≈ 700 L'],
    ['Unidades', 'interpretation', 'Converta 72 km/h para m/s.', ['72 km/h·(1 000 m/1 km)·(1 h/3 600 s).', '= 20 m/s.'], '20 m/s'],
  ],
  mistakes: [
    ['Converter km/h em m/s multiplicando por 3,6.', 'De km/h para m/s, divida por 3,6.'],
    ['Ignorar as unidades nas contas.', 'Elas mostram erros.'],
    ['Buscar precisão excessiva numa estimativa.', 'O objetivo é a ordem de grandeza.'],
  ],
  summary: ['Arredonde para estimar.', 'Unidades se cancelam como números.', 'km/h ÷ 3,6 = m/s.'],
  checks: [['36 km/h em m/s?', '10 m/s']],
  links: [['m04.t04', 'Ordem de grandeza.'], ['m05.t05', 'Estimativas.'], ['m05.t02', 'Conversões de unidades.'], ['m02.t07', 'Velocidade média.']],
  exercises: [
    mc('EASY', 'direct', 'conversao-velocidade', 'Quanto é 90 km/h em m/s?', '25 m/s', [['324 m/s', 'De km/h para m/s, divida por 3,6.'], ['90 m/s', 'É preciso converter.'], ['1,5 m/s', '90/60 converte só as horas em minutos.']], ['90/3,6 = 25.']),
    mc('EASY', 'concept', 'analise-dimensional', 'Dividindo uma distância em metros por um tempo em segundos, obtém-se uma grandeza em:', 'm/s', [['m·s', 'Divisão de unidades vira fração.'], ['s/m', 'A ordem é distância/tempo.'], ['m²', 'Não há multiplicação de metros.']], ['m ÷ s = m/s.']),
    mc('MEDIUM', 'direct', 'ordem-grandeza', 'Qual a ordem de grandeza do número de segundos em um ano?', '10⁷', [['10⁵', '10⁵ s é pouco mais de 1 dia.'], ['10⁹', '10⁹ s são cerca de 32 anos.'], ['10³', '10³ s são cerca de 17 minutos.']], ['365·24·3 600 ≈ 3,15·10⁷.', 'Ordem: 10⁷.']),
    mc('MEDIUM', 'interpretation', 'unidade-errada', 'Um aluno calculou a área de uma sala e obteve 12 m³. O que a unidade indica?', 'Há um erro: área deve estar em m²', [['A conta está certa', 'm³ é unidade de volume.'], ['A sala é muito grande', 'O problema é a unidade, não o tamanho.'], ['A sala é tridimensional, então m³ está certo', 'Área é sempre em unidade ao quadrado.']], ['Área: m². Volume: m³.']),
    mc('HARD', 'multi-step', 'estimativa-coracao', 'Um coração bate cerca de 70 vezes por minuto. Qual a ordem de grandeza dos batimentos em 80 anos?', '10⁹', [['10⁷', '10⁷ batidas são cerca de 3 meses.'], ['10¹¹', 'O resultado fica perto de 3·10⁹.'], ['10⁵', '10⁵ é cerca de um dia de batimentos.']], ['70·60·24·365 ≈ 3,7·10⁷ por ano.', '·80 ≈ 2,9·10⁹ → 10⁹.']),
    mc('HARD', 'context', 'consumo-agua', 'Uma torneira pinga 1 gota por segundo; 20 gotas formam 1 mL. Quantos litros ela desperdiça por dia, aproximadamente?', '4,3 L', [['86,4 L', 'Divida também pelas 20 gotas por mL.'], ['0,43 L', '86 400/20 = 4 320 mL = 4,32 L.'], ['43 L', '4 320 mL ≈ 4,3 L.']], ['Gotas por dia: 86 400.', '86 400/20 = 4 320 mL ≈ 4,3 L.']),
  ],
});

export const M24_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07]);
