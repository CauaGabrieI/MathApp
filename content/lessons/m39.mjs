// Módulo 39 · Cálculo de várias variáveis e vetorial (pack 31)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(39, 1, {
  title: 'Funções de várias variáveis',
  objective: 'Ler funções de duas variáveis, seus domínios, gráficos (superfícies) e curvas de nível.',
  diagnostic: ['Se f(x, y) = x + 2y, quanto vale f(3, 1)?', '5', '3 + 2 · 1.'],
  intro: 'Muitas grandezas dependem de mais de uma variável: a temperatura depende da posição (x, y) num mapa; o lucro depende de preço e propaganda. Uma função f(x, y) associa um número a cada ponto do plano, e seu gráfico é uma superfície no espaço.',
  concepts: [
    ['Função de duas variáveis', 'z = f(x, y). O domínio é o conjunto de pontos (x, y) onde a fórmula faz sentido.'],
    ['Gráfico', 'É a superfície formada pelos pontos (x, y, f(x, y)). Ex.: z = x² + y² é um paraboloide (uma “tigela”).'],
    ['Curvas de nível', 'São os pontos onde f(x, y) = k. Como as curvas de um mapa topográfico: cada curva liga pontos de mesma altura.'],
    ['Leitura das curvas', 'Curvas próximas indicam subida íngreme; afastadas, terreno suave.'],
  ],
  steps: [
    ['Substitua os valores de x e y na fórmula.', 'Calcula f no ponto.'],
    ['Para o domínio, exclua divisões por zero, raízes de negativos e logaritmos de não positivos.', 'Mesmas regras de uma variável.'],
    ['Para curvas de nível, iguale f(x, y) a uma constante k.', 'Dá uma curva no plano.'],
  ],
  examples: [
    ['Valor', 'direct', 'Calcule f(2, −1) para f(x, y) = x²y + 3y.', ['4 · (−1) + 3 · (−1) = −4 − 3.'], '−7'],
    ['Curvas de nível', 'interpretation', 'Como são as curvas de nível de f(x, y) = x² + y²?', ['x² + y² = k.', 'Para k > 0, circunferências de raio √k centradas na origem.'], 'Circunferências concêntricas'],
  ],
  mistakes: [
    ['Achar que o domínio é sempre todo o plano.', 'ln(x − y) exige x > y.'],
    ['Confundir curva de nível com o gráfico.', 'A curva de nível fica no plano xy; o gráfico, no espaço.'],
    ['Trocar x e y ao substituir.', 'f(2, −1): x = 2, y = −1.'],
  ],
  summary: ['z = f(x, y): um número para cada ponto.', 'Gráfico: superfície no espaço.', 'Curva de nível: f(x, y) = k.'],
  checks: [['f(x, y) = xy em (3, 4)?', '12']],
  links: [['m38.t01', 'Vetores no espaço.'], ['m08.t02', 'Domínio de funções.'], [2, 'Derivadas parciais.']],
  exercises: [
    mc('EASY', 'direct', 'valor', 'Se f(x, y) = 3x − y², quanto vale f(2, 3)?', '−3', [['3', '3 · 2 − 9 = −3.'], ['15', 'O y² é subtraído.'], ['0', '6 − 9 = −3.']], ['6 − 9 = −3.']),
    mc('EASY', 'concept', 'curva-nivel', 'O que é uma curva de nível de f(x, y)?', 'O conjunto de pontos (x, y) onde f vale uma constante', [['O gráfico de f no espaço', 'O gráfico é uma superfície.'], ['A derivada de f', 'A derivada é outra coisa.'], ['Os pontos onde f é máxima', 'Nível é qualquer valor fixo.']], ['f(x, y) = k.']),
    mc('MEDIUM', 'direct', 'dominio', 'Qual é o domínio de f(x, y) = √(4 − x² − y²)?', 'O disco x² + y² ≤ 4', [['Todo o plano', 'A raiz exige 4 − x² − y² ≥ 0.'], ['A circunferência x² + y² = 4', 'Os pontos de dentro também servem.'], ['x² + y² ≥ 4', 'É o contrário: ≤ 4.']], ['4 − x² − y² ≥ 0 → x² + y² ≤ 4.']),
    mc('MEDIUM', 'interpretation', 'nivel-reta', 'As curvas de nível de f(x, y) = 2x + y são:', 'retas paralelas', [['circunferências', 'Circunferências viriam de x² + y².'], ['parábolas', '2x + y = k é linear.'], ['um único ponto', 'Cada k dá uma reta.']], ['2x + y = k → y = −2x + k: retas de inclinação −2.']),
    mc('HARD', 'interpretation', 'mapa', 'Num mapa topográfico, as curvas de nível ficam muito próximas numa região. Isso indica:', 'um terreno íngreme', [['um terreno plano', 'Plano teria curvas afastadas.'], ['um vale com água', 'As curvas não indicam água.'], ['um erro no mapa', 'É comum em encostas.']], ['A altura muda muito em pouca distância.']),
    mc('HARD', 'context', 'custo', 'O custo de uma caixa é C(x, y) = 2xy + 3x² (reais), com x e y em metros. Qual é o custo para x = 1 e y = 2?', 'R$ 7', [['R$ 10', '2 · 1 · 2 + 3 · 1 = 7.'], ['R$ 5', '4 + 3 = 7.'], ['R$ 16', 'Substitua x = 1, não 2.']], ['2 · 1 · 2 + 3 · 1² = 4 + 3 = 7.']),
  ],
});

const t02 = lesson(39, 2, {
  title: 'Derivadas parciais e gradiente',
  objective: 'Calcular derivadas parciais, montar o vetor gradiente e usá-lo para achar a direção de maior crescimento.',
  diagnostic: ['Qual a derivada de 5x³ em relação a x?', '15x²', 'Regra da potência.'],
  intro: 'Numa função de várias variáveis, podemos derivar em relação a uma variável mantendo as outras fixas: é a derivada parcial. Juntando as parciais num vetor obtemos o gradiente, que aponta para onde a função cresce mais rápido.',
  concepts: [
    ['Derivada parcial', '∂f/∂x: derive em x tratando y como constante. ∂f/∂y: derive em y tratando x como constante.'],
    ['Gradiente', '∇f = (∂f/∂x, ∂f/∂y). Aponta na direção de maior crescimento; seu módulo é a taxa máxima de crescimento.'],
    ['Perpendicularidade', 'O gradiente é perpendicular às curvas de nível.'],
    ['Derivada direcional', 'A taxa de variação na direção do vetor unitário u é ∇f · u.'],
  ],
  steps: [
    ['Escolha a variável e trate as outras como números.', 'Define a parcial.'],
    ['Derive com as regras usuais.', 'Potência, produto, cadeia.'],
    ['Monte o gradiente e calcule no ponto.', 'Dá a direção de maior subida.'],
  ],
  examples: [
    ['Parciais', 'direct', 'Calcule as parciais de f(x, y) = x²y + 3y².', ['∂f/∂x = 2xy.', '∂f/∂y = x² + 6y.'], '∂f/∂x = 2xy; ∂f/∂y = x² + 6y'],
    ['Gradiente', 'multi-step', 'Calcule ∇f em (1, 2) para f(x, y) = x² + y².', ['∇f = (2x, 2y).', 'Em (1, 2): (2, 4).'], '(2, 4)'],
  ],
  mistakes: [
    ['Derivar y quando se calcula ∂f/∂x.', 'Na parcial em x, y é constante.'],
    ['Esquecer que x²y tem derivada x² em y.', 'O x² é um coeficiente fixo.'],
    ['Achar que o gradiente é um número.', 'É um vetor.'],
  ],
  summary: ['Parcial: derive numa variável, fixe as outras.', '∇f = (fₓ, f_y).', 'Gradiente aponta para a maior subida e é ⟂ às curvas de nível.'],
  checks: [['∂/∂y de 4xy?', '4x']],
  links: [[1, 'Funções de várias variáveis.'], ['m35.t02', 'Regras de derivação.'], [3, 'Máximos e mínimos.']],
  exercises: [
    mc('EASY', 'direct', 'parcial-x', 'Qual é ∂f/∂x de f(x, y) = 3x²y?', '6xy', [['3x²', 'Essa é ∂f/∂y.'], ['6x', 'O y continua multiplicando.'], ['6xy + 3x²', 'Na parcial em x, y é constante.']], ['3y · 2x = 6xy.']),
    mc('EASY', 'direct', 'parcial-y', 'Qual é ∂f/∂y de f(x, y) = x³ + 5y²?', '10y', [['3x² + 10y', '3x² é a parcial em x.'], ['10y + x³', 'x³ é constante em y: derivada 0.'], ['5y', '(5y²)′ = 10y.']], ['0 + 10y.']),
    mc('MEDIUM', 'multi-step', 'gradiente', 'Qual é o gradiente de f(x, y) = x² + 3xy no ponto (1, 2)?', '(8, 3)', [['(2, 3)', '∂f/∂x = 2x + 3y = 2 + 6 = 8.'], ['(8, 6)', '∂f/∂y = 3x = 3.'], ['(5, 3)', '2 · 1 + 3 · 2 = 8.']], ['∇f = (2x + 3y, 3x).', 'Em (1, 2): (8, 3).']),
    mc('MEDIUM', 'concept', 'significado', 'O vetor gradiente ∇f num ponto indica:', 'a direção em que f cresce mais rápido', [['a direção em que f fica constante', 'Essa é a direção da curva de nível.'], ['o valor máximo de f', 'Indica direção, não valor máximo.'], ['a direção de maior decrescimento', 'Essa é −∇f.']], ['Propriedade do gradiente.']),
    mc('HARD', 'multi-step', 'direcional', 'Para f(x, y) = x² + y², qual é a taxa de variação em (1, 1) na direção de u = (1, 0)?', '2', [['2√2', 'Essa é a taxa máxima |∇f|.'], ['0', '∇f · u = (2, 2) · (1, 0) = 2.'], ['4', 'Só a componente x conta.']], ['∇f(1, 1) = (2, 2).', '∇f · u = 2.']),
    mc('HARD', 'context', 'montanha', 'A altura de um morro é h(x, y) = 100 − x² − 2y². Uma pessoa em (1, 1) quer subir o mais rápido possível. Em que direção deve andar?', '(−2, −4)', [['(2, 4)', '∇h = (−2x, −4y); em (1, 1): (−2, −4).'], ['(−1, −1)', 'É paralelo ao gradiente só se as parciais forem iguais.'], ['(1, 1)', 'Isso desce o morro.']], ['∇h = (−2x, −4y).', 'Em (1, 1): (−2, −4), rumo ao topo.']),
  ],
});

const t03 = lesson(39, 3, {
  title: 'Máximos e mínimos em várias variáveis',
  objective: 'Encontrar pontos críticos de f(x, y), classificá-los pelo teste da segunda derivada e resolver problemas com restrição.',
  diagnostic: ['Qual o mínimo de x² + 4?', '4', 'x² ≥ 0, mínimo em x = 0.'],
  intro: 'No topo de um morro ou no fundo de um vale, o “chão” é horizontal em todas as direções: as duas derivadas parciais são zero. Com as segundas derivadas, decidimos se o ponto é máximo, mínimo ou sela (sobe numa direção e desce em outra).',
  concepts: [
    ['Ponto crítico', 'Onde ∂f/∂x = 0 e ∂f/∂y = 0 ao mesmo tempo.'],
    ['Teste da 2ª derivada', 'D = fₓₓ·f_yy − (fₓ_y)². D > 0 e fₓₓ > 0: mínimo; D > 0 e fₓₓ < 0: máximo; D < 0: ponto de sela; D = 0: inconclusivo.'],
    ['Ponto de sela', 'Como uma sela de cavalo: é mínimo numa direção e máximo em outra.'],
    ['Restrições', 'Com uma condição g(x, y) = c, isole uma variável e substitua, ou use multiplicadores de Lagrange: ∇f = λ∇g.'],
  ],
  steps: [
    ['Resolva o sistema fₓ = 0 e f_y = 0.', 'Acha os pontos críticos.'],
    ['Calcule fₓₓ, f_yy, fₓ_y e D.', 'Prepara a classificação.'],
    ['Classifique cada ponto pelo sinal de D e de fₓₓ.', 'Máximo, mínimo ou sela.'],
  ],
  examples: [
    ['Mínimo', 'direct', 'Classifique o ponto crítico de f(x, y) = x² + y² − 4x + 6y.', ['fₓ = 2x − 4 = 0 → x = 2; f_y = 2y + 6 = 0 → y = −3.', 'D = 2 · 2 − 0 = 4 > 0, fₓₓ = 2 > 0.', 'f(2, −3) = 4 + 9 − 8 − 18 = −13.'], 'mínimo em (2, −3), valor −13'],
    ['Sela', 'interpretation', 'Classifique (0, 0) em f(x, y) = x² − y².', ['fₓₓ = 2, f_yy = −2, fₓ_y = 0.', 'D = −4 < 0.'], 'Ponto de sela'],
  ],
  mistakes: [
    ['Achar que todo ponto crítico é máximo ou mínimo.', 'Pode ser sela.'],
    ['Esquecer o termo (fₓ_y)² em D.', 'D = fₓₓf_yy − (fₓ_y)².'],
    ['Resolver só uma das equações.', 'As duas parciais precisam ser zero juntas.'],
  ],
  summary: ['Críticos: fₓ = f_y = 0.', 'D > 0: extremo (fₓₓ decide); D < 0: sela.', 'Restrição: substitua ou use Lagrange.'],
  checks: [['Ponto crítico de (x − 1)² + (y + 2)²?', '(1, −2)']],
  links: [[2, 'Derivadas parciais.'], ['m35.t04', 'Máximos e mínimos em uma variável.'], [4, 'Integrais duplas.']],
  exercises: [
    mc('EASY', 'direct', 'critico', 'Qual é o ponto crítico de f(x, y) = (x − 3)² + (y + 1)²?', '(3, −1)', [['(−3, 1)', 'fₓ = 2(x − 3) = 0 → x = 3.'], ['(0, 0)', 'Em (0, 0) as parciais valem −6 e 2.'], ['(3, 1)', 'f_y = 2(y + 1) = 0 → y = −1.']], ['x = 3; y = −1.']),
    mc('EASY', 'concept', 'sela', 'Um ponto de sela é:', 'um ponto crítico que não é máximo nem mínimo', [['o ponto mais alto da superfície', 'Isso é máximo.'], ['um ponto onde f não é definida', 'A função está definida na sela.'], ['o ponto mais baixo', 'Isso é mínimo.']], ['Sobe numa direção, desce na outra.']),
    mc('MEDIUM', 'multi-step', 'classificar', 'Em f(x, y) = x² + xy + y², o ponto (0, 0) é:', 'um mínimo', [['um máximo', 'fₓₓ = 2 > 0.'], ['uma sela', 'D = 2 · 2 − 1 = 3 > 0.'], ['não é crítico', 'fₓ = 2x + y e f_y = x + 2y valem 0 em (0, 0).']], ['D = 4 − 1 = 3 > 0; fₓₓ = 2 > 0.', 'Mínimo.']),
    mc('MEDIUM', 'interpretation', 'sela-xy', 'Em f(x, y) = xy, o ponto (0, 0) é:', 'um ponto de sela', [['um mínimo', 'f é negativa em (1, −1).'], ['um máximo', 'f é positiva em (1, 1).'], ['não crítico', 'fₓ = y e f_y = x são zero em (0, 0).']], ['D = 0 · 0 − 1² = −1 < 0.', 'Sela.']),
    mc('HARD', 'multi-step', 'valor-min', 'Qual é o valor mínimo de f(x, y) = x² + y² − 4x + 6y?', '−13', [['0', 'f(2, −3) = 4 + 9 − 8 − 18.'], ['13', 'O sinal é negativo.'], ['−5', 'Some todos os termos com cuidado.']], ['Crítico (2, −3).', 'f = 4 + 9 − 8 − 18 = −13.']),
    mc('HARD', 'context', 'caixa', 'Uma caixa sem tampa de base quadrada (lado x) e altura y deve ter volume 32 m³. A área de material é x² + 4xy. Qual é o x que minimiza o material?', '4 m', [['2 m', 'A(x) = x² + 128/x; A′ = 2x − 128/x² = 0 → x³ = 64.'], ['8 m', 'x³ = 64 → x = 4.'], ['√32 m', 'Isso seria só x² = 32.']], ['y = 32/x² → A = x² + 128/x.', 'A′ = 0 → x³ = 64 → x = 4.', 'y = 2 m.']),
  ],
});

const t04 = lesson(39, 4, {
  title: 'Integrais duplas',
  objective: 'Calcular integrais duplas em retângulos e regiões simples, e interpretá-las como volume, área e massa.',
  diagnostic: ['Quanto vale ∫₀² 3x² dx?', '8', '[x³]₀² = 8.'],
  intro: 'A integral simples soma faixas sob uma curva. A integral dupla soma pequenos “prédios” sob uma superfície, sobre uma região do plano: dá o volume. Calcula-se como duas integrais simples, uma dentro da outra.',
  concepts: [
    ['Integral iterada', '∬_R f dA = ∫ₐᵇ (∫ᶜᵈ f(x, y) dy) dx em retângulos. Integra-se primeiro numa variável, tratando a outra como constante.'],
    ['Teorema de Fubini', 'Em retângulos (e funções contínuas), a ordem não importa.'],
    ['Regiões não retangulares', 'Os limites internos dependem da variável externa: ∫₀¹ ∫₀ˣ f dy dx.'],
    ['Interpretações', 'f ≥ 0: volume. f = 1: área da região. f = densidade: massa. Dividindo pela área: valor médio.'],
  ],
  steps: [
    ['Desenhe a região e escreva os limites.', 'Define a ordem.'],
    ['Integre a função interna, tratando a outra variável como constante.', 'Primeira integral.'],
    ['Integre o resultado na variável externa.', 'Dá o número final.'],
  ],
  examples: [
    ['Retângulo', 'direct', 'Calcule ∬ (x + y) dA em [0, 1] × [0, 2].', ['Interna em y: ∫₀² (x + y) dy = 2x + 2.', 'Externa: ∫₀¹ (2x + 2) dx = 1 + 2.'], '3'],
    ['Triângulo', 'multi-step', 'Calcule a área da região 0 ≤ x ≤ 1, 0 ≤ y ≤ x com integral dupla.', ['∫₀¹ ∫₀ˣ 1 dy dx = ∫₀¹ x dx.', '= 1/2.'], '1/2'],
  ],
  mistakes: [
    ['Integrar nas duas variáveis ao mesmo tempo.', 'Uma de cada vez, a outra fica constante.'],
    ['Usar limites com x na integral externa em x.', 'Os limites externos são números.'],
    ['Esquecer que f = 1 dá área, não volume.', '∬ 1 dA = área da região.'],
  ],
  summary: ['∬ f dA = integral iterada.', 'Integre uma variável por vez.', 'f = 1: área; f ≥ 0: volume.'],
  checks: [['∬ 1 dA em [0, 2] × [0, 3]?', '6']],
  links: [[3, 'Máximos e mínimos.'], ['m36.t03', 'Teorema fundamental do cálculo.'], [5, 'Campos vetoriais.']],
  exercises: [
    mc('EASY', 'direct', 'area', 'Quanto vale ∬ 1 dA no retângulo [0, 4] × [0, 3]?', '12', [['7', 'É a área: 4 · 3.'], ['1', 'Integra-se sobre toda a região.'], ['24', '4 · 3 = 12.']], ['Área do retângulo: 12.']),
    mc('EASY', 'concept', 'volume', 'Se f(x, y) ≥ 0, o que ∬_R f dA representa?', 'O volume sob a superfície z = f(x, y), sobre R', [['A área de R', 'Isso é com f = 1.'], ['O valor máximo de f', 'A integral soma, não maximiza.'], ['O perímetro de R', 'Não tem relação.']], ['Soma de “prédios” de base dA e altura f.']),
    mc('MEDIUM', 'direct', 'iterada', 'Quanto vale ∬ (x + y) dA em [0, 1] × [0, 2]?', '3', [['2', 'Interna: 2x + 2; externa: 1 + 2.'], ['4', '∫₀¹ (2x + 2) dx = 3.'], ['1,5', 'Não divida pela área.']], ['∫₀² (x + y) dy = 2x + 2.', '∫₀¹ (2x + 2) dx = 3.']),
    mc('MEDIUM', 'direct', 'produto', 'Quanto vale ∫₀¹ ∫₀² xy dy dx?', '1', [['2', '∫₀² y dy = 2; ∫₀¹ 2x dx = 1.'], ['1/2', '∫₀² xy dy = 2x.'], ['4', 'Integre x de 0 a 1: 1/2 · 2.']], ['∫₀² xy dy = 2x.', '∫₀¹ 2x dx = 1.']),
    mc('HARD', 'multi-step', 'triangulo', 'Quanto vale ∫₀¹ ∫₀ˣ 6y dy dx?', '1', [['3', '∫₀ˣ 6y dy = 3x²; ∫₀¹ 3x² dx = 1.'], ['1/2', 'Faltou o 6.'], ['2', '[x³]₀¹ = 1.']], ['∫₀ˣ 6y dy = 3x².', '∫₀¹ 3x² dx = 1.']),
    mc('HARD', 'context', 'massa', 'Uma placa ocupa [0, 2] × [0, 1] (metros) e tem densidade ρ(x, y) = 3x kg/m². Qual é sua massa?', '6 kg', [['3 kg', '∫₀² 3x dx = 6, vezes ∫₀¹ dy = 1.'], ['12 kg', '∫₀² 3x dx = 6, não 12.'], ['2 kg', 'Integre a densidade, não só a área.']], ['∫₀¹ ∫₀² 3x dx dy = 6 · 1.']),
  ],
});

const t05 = lesson(39, 5, {
  title: 'Campos vetoriais e integrais de linha',
  objective: 'Ler campos vetoriais, calcular integrais de linha (trabalho) e reconhecer campos conservativos.',
  diagnostic: ['Trabalho de F = (2, 0) N num deslocamento d = (3, 0) m?', '6 J', 'F · d.'],
  intro: 'Um campo vetorial associa um vetor a cada ponto: o vento num mapa, a força da gravidade, a corrente de um rio. A integral de linha soma, ao longo de um caminho, o quanto o campo “empurra” na direção do movimento: é o trabalho.',
  concepts: [
    ['Campo vetorial', 'F(x, y) = (P(x, y), Q(x, y)). Desenha-se uma seta em cada ponto.'],
    ['Integral de linha', 'Com o caminho r(t) = (x(t), y(t)), a ≤ t ≤ b: ∫_C F · dr = ∫ₐᵇ F(r(t)) · r′(t) dt.'],
    ['Campo conservativo', 'F = ∇f para alguma f (potencial). Então ∫_C F · dr = f(fim) − f(início): não depende do caminho.'],
    ['Teste no plano', 'F = (P, Q) (num domínio sem buracos) é conservativo se ∂P/∂y = ∂Q/∂x.'],
  ],
  steps: [
    ['Parametrize o caminho: r(t) e r′(t).', 'Descreve o movimento.'],
    ['Calcule F(r(t)) · r′(t).', 'Vira uma função de t.'],
    ['Integre em t (ou, se for conservativo, use o potencial).', 'Dá o trabalho.'],
  ],
  examples: [
    ['Segmento', 'direct', 'Calcule ∫ F · dr com F = (y, x) ao longo de r(t) = (t, t), 0 ≤ t ≤ 1.', ['F(r(t)) = (t, t); r′(t) = (1, 1).', 'F · r′ = 2t.', '∫₀¹ 2t dt = 1.'], '1'],
    ['Conservativo', 'interpretation', 'F = (y, x) é conservativo?', ['∂P/∂y = 1 e ∂Q/∂x = 1.', 'Potencial f = xy.'], 'Sim, F = ∇(xy)'],
  ],
  mistakes: [
    ['Esquecer de multiplicar por r′(t).', 'O integrando é F(r(t)) · r′(t).'],
    ['Achar que todo campo é conservativo.', 'Teste ∂P/∂y = ∂Q/∂x.'],
    ['Usar o potencial em campo não conservativo.', 'Aí o resultado depende do caminho.'],
  ],
  summary: ['Campo: vetor em cada ponto.', '∫ F · dr = ∫ F(r(t)) · r′(t) dt.', 'Conservativo: só importam início e fim.'],
  checks: [['F = (2x, 2y) é gradiente de quem?', 'x² + y²']],
  links: [[2, 'Gradiente.'], ['m38.t02', 'Produto escalar e trabalho.'], [4, 'Integrais duplas.']],
  exercises: [
    mc('EASY', 'concept', 'campo', 'O que é um campo vetorial no plano?', 'Uma regra que associa um vetor a cada ponto', [['Uma regra que associa um número a cada ponto', 'Isso é uma função escalar.'], ['Um único vetor fixo', 'O vetor varia de ponto a ponto.'], ['Uma curva no plano', 'Curvas são caminhos, não campos.']], ['Ex.: o vento em cada ponto de um mapa.']),
    mc('EASY', 'direct', 'avaliar', 'Para F(x, y) = (x − y, 2x), quanto vale F(3, 1)?', '(2, 6)', [['(4, 6)', 'x − y = 3 − 1 = 2.'], ['(2, 2)', '2x = 6.'], ['(3, 1)', 'Esse é o ponto, não o vetor.']], ['(3 − 1, 2 · 3) = (2, 6).']),
    mc('MEDIUM', 'multi-step', 'linha', 'Quanto vale ∫ F · dr com F = (y, x) ao longo de r(t) = (t, t), 0 ≤ t ≤ 1?', '1', [['2', '∫₀¹ 2t dt = 1.'], ['1/2', 'F · r′ = t + t = 2t.'], ['0', 'O campo ajuda o movimento.']], ['F · r′ = 2t.', '∫₀¹ 2t dt = 1.']),
    mc('MEDIUM', 'direct', 'teste', 'O campo F = (2xy, x²) é conservativo?', 'Sim, ∂P/∂y = ∂Q/∂x = 2x', [['Não, porque P ≠ Q', 'O teste compara derivadas cruzadas.'], ['Sim, porque P e Q são polinômios', 'Polinômios podem falhar o teste.'], ['Não, ∂P/∂y = 2y', '∂(2xy)/∂y = 2x.']], ['∂P/∂y = 2x; ∂Q/∂x = 2x.', 'Potencial: x²y.']),
    mc('HARD', 'multi-step', 'potencial', 'F = ∇f com f = x²y. Qual é o trabalho de F de (0, 0) a (2, 3), por qualquer caminho?', '12', [['6', 'f(2, 3) = 4 · 3 = 12.'], ['0', 'f(fim) − f(início) = 12 − 0.'], ['18', 'f = x²y, não xy².']], ['Conservativo: f(2, 3) − f(0, 0).', '= 12.']),
    mc('HARD', 'context', 'rio', 'Um barco atravessa um rio e a correnteza é F = (0, 2) (constante). O trabalho da correnteza num caminho que vai de (0, 0) a (5, 0) é:', '0', [['10', 'A correnteza é perpendicular ao deslocamento (5, 0).'], ['2', 'F · d = 0 · 5 + 2 · 0.'], ['5', 'Só a componente na direção do movimento conta.']], ['Campo constante: W = F · d = (0, 2) · (5, 0) = 0.']),
  ],
});

export const M39_LESSONS = byId([t01, t02, t03, t04, t05]);
