// Módulo 36 · Integrais, técnicas e aplicações (pack 28)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(36, 1, {
  title: 'Área sob a curva e somas de Riemann',
  objective: 'Aproximar a área sob um gráfico somando retângulos e entender a integral definida como o limite dessas somas.',
  diagnostic: ['Qual a área de um retângulo de base 0,5 e altura 4?', '2', '0,5 · 4.'],
  intro: 'Como calcular a área de uma região de borda curva? A ideia é cortá-la em retângulos finos, somar as áreas e afinar os retângulos cada vez mais. O limite dessa soma é a integral definida.',
  concepts: [
    ['Soma de Riemann', 'Divida [a, b] em n partes de largura Δx = (b − a)/n. Em cada uma, a altura é f num ponto da parte. A soma das áreas Σ f(xᵢ)·Δx aproxima a área.'],
    ['Integral definida', '∫ₐᵇ f(x) dx = limite das somas de Riemann quando n → ∞. Se f ≥ 0, é a área entre o gráfico e o eixo x, de a até b.'],
    ['Área com sinal', 'Onde f < 0, a integral conta a área como negativa.'],
    ['Interpretação', 'Se f é uma taxa (velocidade, vazão), a integral é o total acumulado (distância, volume).'],
  ],
  steps: [
    ['Calcule Δx = (b − a)/n.', 'É a largura de cada retângulo.'],
    ['Calcule f nos pontos escolhidos (esquerda, direita ou meio).', 'São as alturas.'],
    ['Some f(xᵢ)·Δx.', 'É a aproximação da área.'],
  ],
  examples: [
    ['Retângulos', 'direct', 'Aproxime a área sob f(x) = x² entre 0 e 2 com 4 retângulos pela direita.', ['Δx = 0,5; pontos 0,5; 1; 1,5; 2.', 'Alturas: 0,25; 1; 2,25; 4 (soma 7,5).', 'Área ≈ 7,5 · 0,5 = 3,75.'], '3,75 (o valor exato é 8/3 ≈ 2,67)'],
    ['Distância', 'context', 'Um carro anda a 20 m/s por 10 s e depois a 30 m/s por 5 s. Qual a distância (área sob o gráfico da velocidade)?', ['20 · 10 = 200.', '30 · 5 = 150.'], '350 m'],
  ],
  mistakes: [
    ['Esquecer de multiplicar pela largura Δx.', 'Cada retângulo tem área altura × largura.'],
    ['Achar que a integral é sempre positiva.', 'Partes abaixo do eixo contam com sinal negativo.'],
    ['Usar poucos retângulos e chamar de valor exato.', 'Só o limite (n → ∞) dá o valor exato.'],
  ],
  summary: ['Área ≈ Σ f(xᵢ)·Δx.', 'Integral definida = limite das somas.', 'Integral de uma taxa = total acumulado.'],
  checks: [['∫₀³ 2 dx (área de um retângulo)?', '6']],
  links: [['m35.t01', 'Derivada como taxa.'], ['m12.t03', 'Somas de sequências.'], [2, 'Antiderivadas.']],
  exercises: [
    mc('EASY', 'direct', 'retangulo', 'Qual é o valor de ∫₁⁵ 3 dx?', '12', [['15', 'A base é 5 − 1 = 4, não 5.'], ['3', 'Multiplique pela largura 4.'], ['18', '3 · 4 = 12.']], ['Retângulo de base 4 e altura 3: 12.']),
    mc('EASY', 'concept', 'significado', 'Se v(t) é a velocidade de um carro, o que representa ∫₀¹⁰ v(t) dt?', 'A distância percorrida (deslocamento) entre t = 0 e t = 10', [['A aceleração média', 'Aceleração é a derivada da velocidade.'], ['A velocidade no instante 10', 'Isso é v(10).'], ['O tempo gasto', 'O tempo é 10.']], ['Integral de taxa = total acumulado.']),
    mc('MEDIUM', 'direct', 'triangulo', 'Qual é o valor de ∫₀⁴ x dx, usando geometria?', '8', [['16', 'É um triângulo: 4 · 4/2.'], ['4', 'Área do triângulo de base 4 e altura 4: 8.'], ['2', 'A altura no fim é 4.']], ['Triângulo com base 4 e altura 4.', 'Área = 8.']),
    mc('MEDIUM', 'multi-step', 'riemann', 'Aproxime ∫₀² x² dx com 2 retângulos pela direita.', '5', [['1', 'Isso seria pela esquerda: (0 + 1) · 1.'], ['8/3', '8/3 é o valor exato, não a aproximação.'], ['4', 'Alturas 1 e 4, largura 1: soma 5.']], ['Δx = 1; pontos 1 e 2.', '(1 + 4) · 1 = 5.']),
    mc('HARD', 'interpretation', 'sinal', 'A área entre o gráfico de f e o eixo x vale 5 acima do eixo (de 0 a 2) e 3 abaixo (de 2 a 4). Quanto vale ∫₀⁴ f(x) dx?', '2', [['8', 'A parte de baixo conta como negativa.'], ['−2', '5 − 3 = 2.'], ['15', 'Não se multiplicam as áreas.']], ['5 + (−3) = 2.']),
    mc('HARD', 'context', 'vazao', 'Uma torneira despeja água a 4 L/min por 3 min e depois a 2 L/min por 5 min. Quantos litros saíram?', '22 L', [['14 L', '4 · 3 + 2 · 5 = 22.'], ['6 L', 'Multiplique cada vazão pelo tempo.'], ['48 L', 'Some as duas partes.']], ['12 + 10 = 22 L.']),
  ],
});

const t02 = lesson(36, 2, {
  title: 'Antiderivada e integral indefinida',
  objective: 'Encontrar antiderivadas (primitivas) de funções básicas e entender a constante de integração.',
  diagnostic: ['Qual função tem derivada 2x?', 'x² (mais uma constante)', '(x²)′ = 2x.'],
  intro: 'Integrar é o caminho de volta da derivada: dada f, procuramos F com F′ = f. Como constantes somem ao derivar, há infinitas respostas, que diferem por uma constante C.',
  concepts: [
    ['Antiderivada', 'F é antiderivada de f se F′(x) = f(x). Escreve-se ∫ f(x) dx = F(x) + C.'],
    ['Regra da potência', '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, para n ≠ −1. Aumenta o expoente e divide pelo novo.'],
    ['Outras', '∫ 1/x dx = ln|x| + C; ∫ eˣ dx = eˣ + C; ∫ cos x dx = sen x + C; ∫ sen x dx = −cos x + C.'],
    ['Linearidade', '∫ (a·f + b·g) dx = a∫f dx + b∫g dx.'],
  ],
  steps: [
    ['Separe a soma em termos e tire as constantes.', 'Linearidade.'],
    ['Integre cada termo pela tabela.', 'Regra da potência e funções especiais.'],
    ['Some + C e confira derivando.', 'A derivada deve voltar à função original.'],
  ],
  examples: [
    ['Polinômio', 'direct', 'Calcule ∫ (6x² − 4x + 5) dx.', ['6 · x³/3 = 2x³.', '−4 · x²/2 = −2x².', '5x.'], '2x³ − 2x² + 5x + C'],
    ['Com condição', 'multi-step', 'Ache F com F′(x) = 2x e F(1) = 5.', ['F(x) = x² + C.', '1 + C = 5 → C = 4.'], 'F(x) = x² + 4'],
  ],
  mistakes: [
    ['Esquecer o + C.', 'Toda antiderivada vem com uma constante.'],
    ['Multiplicar pelo expoente em vez de dividir.', '∫ x³ dx = x⁴/4, não 3x⁴.'],
    ['Usar a regra da potência em 1/x.', '∫ 1/x dx = ln|x| + C.'],
  ],
  summary: ['∫ f dx = F + C, com F′ = f.', '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1).', 'Confira sempre derivando.'],
  checks: [['∫ 3x² dx?', 'x³ + C']],
  links: [['m35.t02', 'Regras de derivação.'], [1, 'Área e somas de Riemann.'], [3, 'Teorema fundamental.']],
  exercises: [
    mc('EASY', 'direct', 'potencia', 'Quanto é ∫ x⁴ dx?', 'x⁵/5 + C', [['4x³ + C', 'Isso é a derivada de x⁴.'], ['x⁵ + C', 'Divida pelo novo expoente 5.'], ['5x⁵ + C', 'Divide-se por 5, não se multiplica.']], ['Aumenta o expoente: 5; divide por 5.']),
    mc('EASY', 'concept', 'constante', 'Por que se escreve + C numa integral indefinida?', 'Porque funções que diferem por uma constante têm a mesma derivada', [['Porque C é a área', 'A integral indefinida é uma família de funções, não uma área.'], ['Por convenção, sem motivo', 'A constante some ao derivar.'], ['Porque C é sempre zero', 'C pode ser qualquer número.']], ['(F + C)′ = F′.']),
    mc('MEDIUM', 'direct', 'polinomio', 'Quanto é ∫ (6x² − 4x + 5) dx?', '2x³ − 2x² + 5x + C', [['12x − 4 + C', 'Isso é derivar.'], ['6x³ − 4x² + 5x + C', 'Divida pelos novos expoentes.'], ['2x³ − 2x² + C', 'Falta integrar o 5.']], ['2x³ − 2x² + 5x + C.']),
    mc('MEDIUM', 'direct', 'especiais', 'Quanto é ∫ (eˣ + cos x) dx?', 'eˣ + sen x + C', [['eˣ − sen x + C', '∫ cos x dx = sen x.'], ['eˣ⁺¹/(x + 1) + sen x + C', 'A regra da potência não vale para eˣ.'], ['xeˣ + sen x + C', '∫ eˣ dx = eˣ.']], ['eˣ + sen x + C.']),
    mc('HARD', 'multi-step', 'condicao', 'Ache F com F′(x) = 3x² − 2 e F(2) = 10.', 'F(x) = x³ − 2x + 6', [['F(x) = x³ − 2x + 10', 'F(2) = 8 − 4 + C = 10 → C = 6.'], ['F(x) = x³ − 2x', 'F(2) seria 4.'], ['F(x) = 6x + 10', 'Isso deriva em vez de integrar.']], ['F = x³ − 2x + C.', '8 − 4 + C = 10 → C = 6.']),
    mc('HARD', 'context', 'posicao', 'A velocidade de um objeto é v(t) = 4t + 1 (m/s) e ele parte da posição s(0) = 3 m. Qual é s(t)?', 's(t) = 2t² + t + 3', [['s(t) = 4', 'Isso é a derivada de v.'], ['s(t) = 2t² + t', 'Falta a posição inicial 3.'], ['s(t) = 4t² + t + 3', '∫ 4t dt = 2t².']], ['s = 2t² + t + C.', 's(0) = 3 → C = 3.']),
  ],
});

const t03 = lesson(36, 3, {
  title: 'Teorema fundamental do cálculo',
  objective: 'Calcular integrais definidas usando antiderivadas: ∫ₐᵇ f(x) dx = F(b) − F(a).',
  diagnostic: ['Se F(x) = x², quanto é F(3) − F(1)?', '8', '9 − 1.'],
  intro: 'Somar infinitos retângulos parece impossível, mas o teorema fundamental do cálculo resolve tudo: a área é a diferença de uma antiderivada nos extremos. Ele mostra que derivar e integrar são operações inversas.',
  concepts: [
    ['Enunciado', 'Se F′ = f e f é contínua em [a, b], então ∫ₐᵇ f(x) dx = F(b) − F(a).'],
    ['Notação', 'Escreve-se [F(x)]ₐᵇ = F(b) − F(a). A constante C se cancela na subtração.'],
    ['Propriedades', '∫ₐᵃ f = 0; ∫ₐᵇ f = −∫ᵦₐ f; ∫ₐᵇ f + ∫ᵦᶜ f = ∫ₐᶜ f.'],
    ['Por que funciona', 'A área acumulada A(x) = ∫ₐˣ f cresce, em cada instante, à taxa f(x). Logo A′ = f, e A é uma antiderivada.'],
  ],
  steps: [
    ['Ache uma antiderivada F.', 'Sem precisar do + C.'],
    ['Calcule F(b) e F(a).', 'Substitua os extremos.'],
    ['Subtraia: F(b) − F(a).', 'É o valor da integral.'],
  ],
  examples: [
    ['Parábola', 'direct', 'Calcule ∫₀² x² dx.', ['F(x) = x³/3.', 'F(2) − F(0) = 8/3 − 0.'], '8/3'],
    ['Seno', 'multi-step', 'Calcule a área sob y = sen x de 0 a π.', ['F(x) = −cos x.', '−cos π − (−cos 0) = 1 + 1.'], '2'],
  ],
  mistakes: [
    ['Calcular F(a) − F(b).', 'É F(b) − F(a): superior menos inferior.'],
    ['Esquecer o sinal ao calcular −cos.', '−cos π = −(−1) = 1.'],
    ['Usar o TFC em função descontínua no intervalo (como 1/x² de −1 a 1).', 'Exige continuidade em [a, b].'],
  ],
  summary: ['∫ₐᵇ f dx = F(b) − F(a).', 'O + C se cancela.', 'Derivar e integrar são inversas.'],
  checks: [['∫₁³ 2x dx?', '8']],
  links: [[2, 'Antiderivadas.'], [1, 'Área como limite.'], [4, 'Técnicas de integração.']],
  exercises: [
    mc('EASY', 'direct', 'tfc-basico', 'Quanto vale ∫₁³ 2x dx?', '8', [['9', 'F(3) − F(1) = 9 − 1.'], ['4', '2x em 3 menos em 1 é derivar, não integrar.'], ['10', '9 + 1: subtraia.']], ['F = x².', '9 − 1 = 8.']),
    mc('EASY', 'concept', 'enunciado', 'O teorema fundamental do cálculo diz que ∫ₐᵇ f(x) dx é igual a:', 'F(b) − F(a), com F′ = f', [['f(b) − f(a)', 'Usa-se a antiderivada F, não f.'], ['F(a) − F(b)', 'A ordem é superior menos inferior.'], ['F′(b) − F′(a)', 'F′ = f; isso seria f(b) − f(a).']], ['Antiderivada nos extremos.']),
    mc('MEDIUM', 'direct', 'parabola', 'Quanto vale ∫₀³ x² dx?', '9', [['27', 'F = x³/3: 27/3 = 9.'], ['6', '6 é a derivada de x² em 3.'], ['3', 'F(3) = 9.']], ['F = x³/3.', '27/3 − 0 = 9.']),
    mc('MEDIUM', 'direct', 'polinomio', 'Quanto vale ∫₀² (3x² + 1) dx?', '10', [['8', 'Falta o termo ∫ 1 dx = 2.'], ['14', 'F(2) = 8 + 2 = 10.'], ['12', '[x³ + x]₀² = 10.']], ['F = x³ + x.', 'F(2) − F(0) = 10.']),
    mc('HARD', 'multi-step', 'seno', 'Quanto vale ∫₀^π sen x dx?', '2', [['0', '−cos π + cos 0 = 1 + 1.'], ['−2', 'Cuidado com o sinal: F = −cos x.'], ['1', 'Somam-se as duas parcelas: 2.']], ['F = −cos x.', '−cos π − (−cos 0) = 1 + 1 = 2.']),
    mc('HARD', 'context', 'consumo', 'A taxa de consumo de energia de uma casa é c(t) = 3t² kWh por hora, de t = 0 a t = 2 h. Quanto foi consumido?', '8 kWh', [['12 kWh', 'c(2) = 12 é a taxa no instante 2.'], ['6 kWh', '∫ 3t² dt = t³: 8.'], ['24 kWh', 'Integre: t³ em 2 = 8.']], ['∫₀² 3t² dt = [t³]₀² = 8.']),
  ],
});

const t04 = lesson(36, 4, {
  title: 'Substituição e integração por partes',
  objective: 'Integrar funções compostas por substituição e produtos de funções por partes.',
  diagnostic: ['Qual a derivada de (x² + 1)³?', '6x(x² + 1)²', 'Regra da cadeia.'],
  intro: 'Nem toda integral sai direto da tabela. A substituição desfaz a regra da cadeia; a integração por partes desfaz a regra do produto. As duas transformam uma integral difícil numa conhecida.',
  concepts: [
    ['Substituição', 'Se aparece g(x) e também g′(x) dx, faça u = g(x), du = g′(x) dx. Ex.: ∫ 2x(x² + 1)³ dx = ∫ u³ du.'],
    ['Ajuste de constante', 'Se falta só um número, ajuste: ∫ x·e^(x²) dx → u = x², du = 2x dx → (1/2)∫ eᵘ du.'],
    ['Por partes', '∫ u dv = u·v − ∫ v du. Escolha u para simplificar ao derivar (polinômio, ln) e dv fácil de integrar (eˣ, sen, cos).'],
    ['Na definida', 'Na substituição, troque também os limites (ou volte para x antes de substituir).'],
  ],
  steps: [
    ['Procure uma função e sua derivada (substituição) ou um produto (partes).', 'Decide a técnica.'],
    ['Faça a troca e integre a forma simples.', 'Use a tabela.'],
    ['Volte para x e confira derivando.', 'A derivada deve dar o integrando.'],
  ],
  examples: [
    ['Substituição', 'direct', 'Calcule ∫ 2x(x² + 1)³ dx.', ['u = x² + 1, du = 2x dx.', '∫ u³ du = u⁴/4.'], '(x² + 1)⁴/4 + C'],
    ['Por partes', 'multi-step', 'Calcule ∫ x·eˣ dx.', ['u = x, dv = eˣ dx → du = dx, v = eˣ.', 'x·eˣ − ∫ eˣ dx = x·eˣ − eˣ.'], 'eˣ(x − 1) + C'],
  ],
  mistakes: [
    ['Substituir sem trocar dx por du.', 'Escreva du = g′(x) dx e use-o.'],
    ['Escolher u = eˣ em ∫ x·eˣ dx.', 'Aí a nova integral fica pior; escolha u = x.'],
    ['Esquecer o sinal de menos na fórmula por partes.', 'uv − ∫ v du.'],
  ],
  summary: ['Substituição: u = g(x), du = g′(x) dx.', 'Partes: ∫ u dv = uv − ∫ v du.', 'Confira derivando.'],
  checks: [['∫ cos(3x) dx?', 'sen(3x)/3 + C']],
  links: [['m35.t03', 'Regra da cadeia.'], ['m35.t02', 'Regra do produto.'], [5, 'Aplicações.']],
  exercises: [
    mc('EASY', 'concept', 'escolher', 'Qual técnica é a mais indicada para ∫ 3x²·(x³ + 5)⁶ dx?', 'Substituição com u = x³ + 5', [['Por partes com u = 3x²', 'A derivada de x³ + 5 já aparece: substitua.'], ['Regra da potência direto', 'Expandir (x³ + 5)⁶ seria enorme.'], ['Não tem primitiva', 'Tem: (x³ + 5)⁷/7 + C.']], ['du = 3x² dx aparece no integrando.']),
    mc('EASY', 'direct', 'linear', 'Quanto é ∫ e^(4x) dx?', 'e^(4x)/4 + C', [['4e^(4x) + C', 'Isso é a derivada.'], ['e^(4x) + C', 'Falta dividir por 4.'], ['e^(4x + 1)/(4x + 1) + C', 'Regra da potência não vale para exponencial.']], ['u = 4x, du = 4 dx.', '(1/4)eᵘ.']),
    mc('MEDIUM', 'direct', 'substituicao', 'Quanto é ∫ 2x(x² + 1)³ dx?', '(x² + 1)⁴/4 + C', [['(x² + 1)⁴ + C', 'Divida por 4.'], ['x²(x² + 1)⁴/4 + C', 'O 2x vira du; não sobra x².'], ['6x(x² + 1)² + C', 'Isso é derivar.']], ['u = x² + 1.', '∫ u³ du = u⁴/4.']),
    mc('MEDIUM', 'multi-step', 'ajuste', 'Quanto é ∫ x·e^(x²) dx?', 'e^(x²)/2 + C', [['e^(x²) + C', 'du = 2x dx: falta o 1/2.'], ['x²·e^(x²)/2 + C', 'O x dx vira du/2.'], ['2x·e^(x²) + C', 'Isso é derivar e^(x²).']], ['u = x², du = 2x dx.', '(1/2)∫ eᵘ du = e^(x²)/2.']),
    mc('HARD', 'multi-step', 'partes', 'Quanto é ∫ x·eˣ dx?', 'eˣ(x − 1) + C', [['x·eˣ + C', 'Falta subtrair ∫ eˣ dx.'], ['eˣ(x + 1) + C', 'É uv − ∫ v du: x·eˣ − eˣ.'], ['x²·eˣ/2 + C', 'Não se integra fator por fator.']], ['u = x, dv = eˣ dx.', 'x·eˣ − eˣ + C.']),
    mc('HARD', 'multi-step', 'partes-ln', 'Quanto é ∫ ln x dx?', 'x ln x − x + C', [['1/x + C', 'Isso é a derivada de ln x.'], ['x ln x + C', 'Falta subtrair ∫ x · (1/x) dx = x.'], ['(ln x)²/2 + C', 'Essa é ∫ (ln x)/x dx.']], ['u = ln x, dv = dx → du = dx/x, v = x.', 'x ln x − ∫ 1 dx = x ln x − x.']),
  ],
});

const t05 = lesson(36, 5, {
  title: 'Aplicações: áreas entre curvas e volumes',
  objective: 'Calcular áreas entre dois gráficos, volumes de sólidos de revolução e valores médios com integrais.',
  diagnostic: ['Onde y = x e y = x² se cruzam?', 'x = 0 e x = 1', 'x = x² → x(x − 1) = 0.'],
  intro: 'A integral soma fatias. Fatias verticais entre duas curvas dão área; fatias circulares de um sólido girado dão volume; e a integral dividida pela largura dá a média de uma função.',
  concepts: [
    ['Área entre curvas', 'Se f ≥ g em [a, b], a área entre elas é ∫ₐᵇ [f(x) − g(x)] dx (de cima menos de baixo).'],
    ['Limites de integração', 'Muitas vezes são os pontos onde as curvas se cruzam: resolva f(x) = g(x).'],
    ['Volume de revolução', 'Girando y = f(x) em torno do eixo x, cada fatia é um disco de raio f(x): V = π ∫ₐᵇ [f(x)]² dx.'],
    ['Valor médio', 'A média de f em [a, b] é (1/(b − a)) ∫ₐᵇ f(x) dx.'],
  ],
  steps: [
    ['Desenhe e ache os pontos de interseção.', 'Dão os limites e mostram quem está em cima.'],
    ['Monte a integral (cima − baixo, ou π·raio²).', 'Cada fatia vira um termo.'],
    ['Calcule pelo teorema fundamental.', 'F(b) − F(a).'],
  ],
  examples: [
    ['Área entre curvas', 'direct', 'Calcule a área entre y = x e y = x², de 0 a 1.', ['Em [0, 1], x ≥ x².', '∫₀¹ (x − x²) dx = 1/2 − 1/3.'], '1/6'],
    ['Volume', 'multi-step', 'Gire y = √x, de 0 a 4, em torno do eixo x. Qual o volume?', ['V = π ∫₀⁴ x dx.', '= π · 16/2 = 8π.'], '8π'],
  ],
  mistakes: [
    ['Fazer baixo menos cima.', 'Dá área negativa; é cima menos baixo.'],
    ['Esquecer de elevar f ao quadrado no volume.', 'Disco tem área π·r² = π·f(x)².'],
    ['Usar limites errados.', 'Ache as interseções resolvendo f = g.'],
  ],
  summary: ['Área = ∫ (cima − baixo) dx.', 'Volume (disco) = π ∫ f(x)² dx.', 'Média = (1/(b − a)) ∫ f dx.'],
  checks: [['Média de f(x) = 2x em [0, 4]?', '4']],
  links: [[3, 'Teorema fundamental.'], ['m16.t06', 'Volumes de sólidos.'], [1, 'Somas de Riemann.'], ['m37.t01', 'Sequências e séries.']],
  exercises: [
    mc('EASY', 'concept', 'cima-baixo', 'Para a área entre f e g em [a, b], com f(x) ≥ g(x), qual integral se usa?', '∫ₐᵇ [f(x) − g(x)] dx', [['∫ₐᵇ [g(x) − f(x)] dx', 'Isso dá o negativo da área.'], ['∫ₐᵇ f(x)·g(x) dx', 'Não se multiplicam as funções.'], ['∫ₐᵇ f(x) dx + ∫ₐᵇ g(x) dx', 'A área entre elas é a diferença.']], ['Cima menos baixo.']),
    mc('EASY', 'direct', 'media', 'Qual é o valor médio de f(x) = 2x em [0, 4]?', '4', [['16', '16 é a integral; divida por 4.'], ['8', '8 é f(4).'], ['2', '(1/4) · 16 = 4.']], ['∫₀⁴ 2x dx = 16.', '16/4 = 4.']),
    mc('MEDIUM', 'direct', 'area-entre', 'Qual é a área entre y = x e y = x², de 0 a 1?', '1/6', [['1/2', 'Isso é só ∫ x dx; subtraia ∫ x² dx.'], ['1/3', 'Isso é só ∫ x² dx.'], ['5/6', 'É 1/2 − 1/3, não soma.']], ['∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.']),
    mc('MEDIUM', 'multi-step', 'volume', 'Girando y = √x, de 0 a 4, em torno do eixo x, qual é o volume?', '8π', [['16π', 'π ∫ x dx = π · x²/2 em 4: 8π.'], ['4π', '16/2 = 8.'], ['(16/3)π', 'Não se integra √x; integra-se (√x)² = x.']], ['V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx.', '= 8π.']),
    mc('HARD', 'multi-step', 'intersecao', 'Qual é a área entre y = 4 − x² e o eixo x?', '32/3', [['16/3', 'Os limites são −2 e 2, não 0 e 2.'], ['8', '∫ (4 − x²) dx de −2 a 2 = 16 − 16/3.'], ['16', 'Falta subtrair ∫ x² dx = 16/3.']], ['4 − x² = 0 → x = ±2.', '[4x − x³/3] de −2 a 2 = (8 − 8/3) − (−8 + 8/3) = 32/3.']),
    mc('HARD', 'context', 'cone', 'Girando y = x/2, de 0 a 6, em torno do eixo x, obtém-se um cone. Qual é seu volume?', '18π', [['36π', 'π ∫ x²/4 dx = π · 216/12 = 18π.'], ['54π', 'O raio é x/2: eleve ao quadrado.'], ['9π', '216/12 = 18.']], ['V = π ∫₀⁶ (x/2)² dx = π ∫₀⁶ x²/4 dx.', '= π · 216/12 = 18π.', 'Confere com πr²h/3 = π · 9 · 6/3.']),
  ],
});

export const M36_LESSONS = byId([t01, t02, t03, t04, t05]);
