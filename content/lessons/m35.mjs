// Módulo 35 · Derivadas e aplicações (pack 27)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(35, 1, {
  title: 'Taxa de variação e definição de derivada',
  objective: 'Entender a derivada como taxa de variação instantânea e inclinação da reta tangente, e calculá-la pela definição.',
  diagnostic: ['Um carro anda 120 km em 2 h. Qual a velocidade média?', '60 km/h', '120 ÷ 2.'],
  intro: 'A velocidade média divide a distância pelo tempo de um intervalo. Mas o velocímetro mostra a velocidade naquele instante. A derivada é essa taxa instantânea: o limite da taxa média quando o intervalo encolhe até zero.',
  concepts: [
    ['Taxa média', 'Entre x e x + h, a taxa média de f é [f(x + h) − f(x)]/h. No gráfico, é a inclinação da reta secante.'],
    ['Derivada', 'f′(x) = lim (h→0) [f(x + h) − f(x)]/h. É a taxa instantânea: a inclinação da reta tangente ao gráfico no ponto.'],
    ['Interpretações', 'Se s(t) é posição, s′(t) é velocidade. Se C(x) é custo, C′(x) é o custo marginal (de produzir mais uma unidade).'],
    ['Reta tangente', 'No ponto (a, f(a)), a tangente é y − f(a) = f′(a)(x − a).'],
  ],
  steps: [
    ['Escreva f(x + h) − f(x) e simplifique.', 'Os termos sem h se cancelam.'],
    ['Divida por h.', 'É a taxa média.'],
    ['Faça h → 0.', 'O resultado é a taxa instantânea.'],
  ],
  examples: [
    ['Pela definição', 'direct', 'Calcule a derivada de f(x) = x² pela definição.', ['f(x + h) − f(x) = 2xh + h².', 'Dividindo por h: 2x + h.', 'h → 0: 2x.'], "f′(x) = 2x"],
    ['Velocidade', 'context', 'Uma pedra cai com s(t) = 5t² metros. Qual a velocidade em t = 3 s?', ['s′(t) = 10t.', 's′(3) = 30.'], '30 m/s'],
  ],
  mistakes: [
    ['Confundir taxa média com instantânea.', 'A média usa um intervalo; a derivada é o limite com h → 0.'],
    ['Esquecer o termo 2xh ao expandir (x + h)².', '(x + h)² = x² + 2xh + h².'],
    ['Substituir h = 0 antes de dividir.', 'Isso dá 0/0; simplifique antes.'],
  ],
  summary: ['f′(x) = lim (h→0) [f(x + h) − f(x)]/h.', 'É a inclinação da tangente.', 'Posição → velocidade; custo → custo marginal.'],
  checks: [['Derivada de f(x) = 3x pela definição?', '3']],
  links: [['m34.t02', 'Limites com 0/0.'], ['m08.t07', 'Taxa de variação média.'], [2, 'Regras de derivação.']],
  exercises: [
    mc('EASY', 'concept', 'significado', 'O que a derivada f′(a) representa no gráfico de f?', 'A inclinação da reta tangente no ponto de abscissa a', [['A área sob a curva até a', 'Área é integral, não derivada.'], ['O valor de f em a', 'f(a) é a altura do ponto.'], ['A inclinação da secante entre 0 e a', 'Secante dá taxa média.']], ['Derivada = inclinação da tangente.']),
    mc('EASY', 'direct', 'taxa-media', 'Qual é a taxa média de f(x) = x² entre x = 1 e x = 3?', '4', [['8', '8 é a variação de f; divida por 2.'], ['2', 'Δf = 9 − 1 = 8; 8/2 = 4.'], ['6', '6 é f′(3).']], ['(9 − 1)/(3 − 1) = 4.']),
    mc('MEDIUM', 'direct', 'definicao', 'Pela definição, qual é a derivada de f(x) = x² + 3x?', '2x + 3', [['2x', 'Falta a derivada de 3x.'], ['x² + 3', 'A derivada de x² é 2x.'], ['2x + 3x', 'A derivada de 3x é 3.']], ['f(x + h) − f(x) = 2xh + h² + 3h.', 'Divida por h e faça h → 0: 2x + 3.']),
    mc('MEDIUM', 'context', 'velocidade', 'A posição de um carrinho é s(t) = 4t² metros. Qual é a velocidade em t = 2 s?', '16 m/s', [['8 m/s', 's′(t) = 8t; em 2: 16.'], ['16 m', 'Velocidade é em m/s; 16 m é s(2).'], ['32 m/s', 's′(2) = 8 · 2.']], ['s′(t) = 8t.', 's′(2) = 16 m/s.']),
    mc('HARD', 'multi-step', 'tangente', 'Qual é a reta tangente a y = x² no ponto (3, 9)?', 'y = 6x − 9', [['y = 6x + 9', 'y − 9 = 6(x − 3) → y = 6x − 9.'], ['y = 2x + 3', 'A inclinação é f′(3) = 6.'], ['y = 9x', 'A inclinação é 6, não 9.']], ['f′(x) = 2x → f′(3) = 6.', 'y − 9 = 6(x − 3).', 'y = 6x − 9.']),
    mc('HARD', 'interpretation', 'marginal', 'O custo de produzir x peças é C(x) e C′(100) = 12 reais. O que isso significa?', 'Produzir a 101ª peça custa cerca de R$ 12', [['Produzir 100 peças custa R$ 12', 'Isso seria C(100).'], ['Cada peça custa R$ 12 em média', 'Média é C(100)/100.'], ['O custo total cai R$ 12 por peça', 'C′ > 0: o custo aumenta.']], ['C′(x) é o custo marginal.', 'Aproxima o custo de uma unidade a mais.']),
  ],
});

const t02 = lesson(35, 2, {
  title: 'Regras de derivação',
  objective: 'Derivar polinômios, potências, exponenciais, logaritmos, seno e cosseno, e usar as regras do produto e do quociente.',
  diagnostic: ['Escreva √x como potência.', 'x^(1/2)', 'Raiz quadrada é expoente 1/2.'],
  intro: 'Calcular toda derivada pela definição é trabalhoso. Algumas regras, todas provadas com limites, resolvem quase todos os casos. A mais usada é a regra da potência: a derivada de xⁿ é n·xⁿ⁻¹.',
  concepts: [
    ['Básicas', '(c)′ = 0; (xⁿ)′ = n·xⁿ⁻¹; (c·f)′ = c·f′; (f + g)′ = f′ + g′.'],
    ['Funções especiais', '(eˣ)′ = eˣ; (ln x)′ = 1/x; (sen x)′ = cos x; (cos x)′ = −sen x.'],
    ['Produto', '(f·g)′ = f′·g + f·g′. Não é f′·g′.'],
    ['Quociente', '(f/g)′ = (f′·g − f·g′)/g². A ordem no numerador importa.'],
  ],
  steps: [
    ['Reescreva raízes e frações como potências.', '√x = x^(1/2); 1/x² = x⁻².'],
    ['Aplique a regra a cada termo.', 'A derivada da soma é a soma das derivadas.'],
    ['Use produto ou quociente quando há funções multiplicadas ou divididas.', 'Não se deriva fator por fator.'],
  ],
  examples: [
    ['Polinômio', 'direct', 'Derive f(x) = 4x³ − 5x² + 7x − 2.', ['12x² − 10x + 7 − 0.'], "12x² − 10x + 7"],
    ['Produto', 'multi-step', 'Derive f(x) = x²·eˣ.', ['f′ = 2x·eˣ + x²·eˣ.', '= eˣ(x² + 2x).'], 'eˣ(x² + 2x)'],
  ],
  mistakes: [
    ['Derivar o produto como f′·g′.', 'Use f′g + fg′.'],
    ['Achar que (eˣ)′ = x·eˣ⁻¹.', 'A regra da potência não vale para eˣ: (eˣ)′ = eˣ.'],
    ['Errar o sinal de (cos x)′.', '(cos x)′ = −sen x.'],
  ],
  summary: ['(xⁿ)′ = n·xⁿ⁻¹.', '(eˣ)′ = eˣ; (ln x)′ = 1/x; (sen)′ = cos; (cos)′ = −sen.', 'Produto: f′g + fg′. Quociente: (f′g − fg′)/g².'],
  checks: [['(x⁵)′?', '5x⁴']],
  links: [[1, 'Definição de derivada.'], [3, 'Regra da cadeia.'], ['m11.t06', 'Função logarítmica.']],
  exercises: [
    mc('EASY', 'direct', 'potencia', 'Qual é a derivada de f(x) = x⁷?', '7x⁶', [['x⁶', 'Falta o fator 7.'], ['7x⁷', 'O expoente diminui 1.'], ['6x⁷', 'Desce o expoente 7 e diminui para 6.']], ['n·xⁿ⁻¹ = 7x⁶.']),
    mc('EASY', 'direct', 'polinomio', 'Qual é a derivada de f(x) = 3x² − 4x + 9?', '6x − 4', [['6x − 4 + 9', 'A derivada da constante é 0.'], ['3x − 4', '(3x²)′ = 6x.'], ['6x² − 4', 'O expoente de x² cai para 1.']], ['6x − 4 + 0.']),
    mc('MEDIUM', 'concept', 'especiais', 'Qual é a derivada de f(x) = sen x + eˣ?', 'cos x + eˣ', [['−cos x + eˣ', '(sen x)′ = cos x, sem sinal.'], ['cos x + x·eˣ⁻¹', '(eˣ)′ = eˣ.'], ['−sen x + eˣ', 'Essa seria a derivada de cos x + eˣ.']], ['(sen x)′ = cos x; (eˣ)′ = eˣ.']),
    mc('MEDIUM', 'direct', 'raiz', 'Qual é a derivada de f(x) = √x?', '1/(2√x)', [['2√x', 'x^(1/2) → (1/2)x^(−1/2).'], ['√x/2', 'O expoente vira −1/2.'], ['1/√x', 'Falta o fator 1/2.']], ['√x = x^(1/2).', 'Derivada: (1/2)x^(−1/2) = 1/(2√x).']),
    mc('HARD', 'multi-step', 'produto', 'Qual é a derivada de f(x) = x³·ln x?', 'x²(3 ln x + 1)', [['3x²·(1/x)', 'Isso é f′·g′; use f′g + fg′.'], ['3x² ln x', 'Falta o termo x³ · (1/x) = x².'], ['x² + 3 ln x', 'Fatore corretamente: 3x² ln x + x².']], ['f′g = 3x² ln x.', 'fg′ = x³ · 1/x = x².', 'Soma: x²(3 ln x + 1).']),
    mc('HARD', 'multi-step', 'quociente', 'Qual é a derivada de f(x) = x/(x + 1)?', '1/(x + 1)²', [['1', 'Isso é f′/g′.'], ['−1/(x + 1)²', 'Numerador: 1·(x + 1) − x·1 = 1.'], ['x/(x + 1)²', 'O numerador simplifica para 1.']], ['(1·(x + 1) − x·1)/(x + 1)².', '= 1/(x + 1)².']),
  ],
});

const t03 = lesson(35, 3, {
  title: 'Regra da cadeia',
  objective: 'Derivar funções compostas multiplicando a derivada de fora (calculada no de dentro) pela derivada de dentro.',
  diagnostic: ['Se f(u) = u² e u = 3x + 1, quanto vale f em x = 1?', '16', 'u = 4; 4² = 16.'],
  intro: 'Muitas funções são “uma dentro da outra”: (3x + 1)⁵, sen(x²), e^(2x). A regra da cadeia diz que a taxa total é o produto das taxas: quanto a de fora varia com a de dentro, vezes quanto a de dentro varia com x.',
  concepts: [
    ['Composta', 'f(g(x)): g é a função de dentro, f a de fora.'],
    ['Regra da cadeia', '[f(g(x))]′ = f′(g(x)) · g′(x). Derive a de fora mantendo a de dentro, e multiplique pela derivada de dentro.'],
    ['Casos frequentes', '[g(x)ⁿ]′ = n·g(x)ⁿ⁻¹·g′(x); [e^(g(x))]′ = e^(g(x))·g′(x); [sen g(x)]′ = cos g(x)·g′(x); [ln g(x)]′ = g′(x)/g(x).'],
    ['Intuição', 'Se u cresce 3 vezes mais rápido que x, e y cresce 2 vezes mais rápido que u, então y cresce 6 vezes mais rápido que x.'],
  ],
  steps: [
    ['Identifique a função de dentro u = g(x).', 'É o que está “dentro” do parêntese, do expoente ou do seno.'],
    ['Derive a de fora em relação a u.', 'Mantenha u escrito como está.'],
    ['Multiplique por u′.', 'É o fator que os alunos mais esquecem.'],
  ],
  examples: [
    ['Potência', 'direct', 'Derive f(x) = (3x + 1)⁵.', ['Fora: 5u⁴; dentro: u = 3x + 1, u′ = 3.', 'f′ = 5(3x + 1)⁴ · 3.'], '15(3x + 1)⁴'],
    ['Exponencial', 'multi-step', 'Derive f(x) = e^(x²).', ['Dentro: x², derivada 2x.', 'f′ = e^(x²) · 2x.'], '2x·e^(x²)'],
  ],
  mistakes: [
    ['Esquecer de multiplicar pela derivada de dentro.', '(3x + 1)⁵ → 5(3x + 1)⁴ · 3, não só 5(3x + 1)⁴.'],
    ['Derivar a de dentro também “por dentro”.', 'Na de fora, a de dentro fica como está.'],
    ['Achar que (sen 2x)′ = cos 2.', 'É cos(2x) · 2.'],
  ],
  summary: ['[f(g(x))]′ = f′(g(x)) · g′(x).', 'Derive a de fora, mantenha a de dentro, multiplique pela derivada de dentro.', '[ln g]′ = g′/g; [e^g]′ = e^g · g′.'],
  checks: [['(sen 3x)′?', '3 cos 3x']],
  links: [[2, 'Regras básicas.'], ['m08.t09', 'Composição de funções.'], [4, 'Derivada e gráfico.']],
  exercises: [
    mc('EASY', 'direct', 'cadeia-potencia', 'Qual é a derivada de (2x + 5)³?', '6(2x + 5)²', [['3(2x + 5)²', 'Falta multiplicar pela derivada de dentro (2).'], ['6(2x + 5)³', 'O expoente diminui 1.'], ['3(2)²', 'A de dentro fica como está na de fora.']], ['3(2x + 5)² · 2 = 6(2x + 5)².']),
    mc('EASY', 'concept', 'identificar', 'Em f(x) = cos(x³), qual é a função de dentro?', 'x³', [['cos x', 'cos é a de fora.'], ['3x²', '3x² é a derivada de dentro.'], ['−sen x', 'Isso é a derivada de cos x.']], ['O que está dentro do cosseno: x³.']),
    mc('MEDIUM', 'direct', 'cadeia-exp', 'Qual é a derivada de e^(3x)?', '3e^(3x)', [['e^(3x)', 'Falta o fator 3.'], ['3x·e^(3x − 1)', 'A regra da potência não vale para eˣ.'], ['e³', 'A derivada continua dependendo de x.']], ['e^(3x) · 3.']),
    mc('MEDIUM', 'direct', 'cadeia-seno', 'Qual é a derivada de sen(x²)?', '2x·cos(x²)', [['cos(x²)', 'Falta multiplicar por 2x.'], ['cos(2x)', 'A de dentro fica x² no cosseno.'], ['−2x·sen(x²)', 'A derivada do seno é cosseno, sem sinal.']], ['cos(x²) · 2x.']),
    mc('HARD', 'multi-step', 'cadeia-ln', 'Qual é a derivada de ln(x² + 1)?', '2x/(x² + 1)', [['1/(x² + 1)', 'Falta multiplicar por 2x.'], ['2x', 'Falta dividir por x² + 1.'], ['1/(2x)', 'É g′/g = 2x/(x² + 1).']], ['[ln g]′ = g′/g.', 'g = x² + 1, g′ = 2x.']),
    mc('HARD', 'context', 'resfriamento', 'A temperatura de um café é T(t) = 20 + 60e^(−0,1t) (°C, t em minutos). Qual é a taxa de variação em t = 0?', '−6 °C/min', [['−0,1 °C/min', 'Multiplique 60 por −0,1.'], ['80 °C/min', '80 °C é T(0), não a taxa.'], ['6 °C/min', 'O café esfria: a taxa é negativa.']], ['T′(t) = 60 · e^(−0,1t) · (−0,1) = −6e^(−0,1t).', 'T′(0) = −6.']),
  ],
});

const t04 = lesson(35, 4, {
  title: 'Derivada e gráfico: crescimento, máximos e mínimos',
  objective: 'Usar o sinal de f′ para achar intervalos de crescimento e pontos críticos, e o sinal de f″ para classificar máximos e mínimos.',
  diagnostic: ['A parábola y = x² − 4x tem vértice em que x?', '2', 'x = −b/2a = 4/2.'],
  intro: 'A derivada é a inclinação. Inclinação positiva: a função sobe. Negativa: desce. Nos topos e fundos do gráfico, a tangente fica horizontal: f′ = 0. Assim a derivada encontra máximos e mínimos de qualquer função, não só de parábolas.',
  concepts: [
    ['Crescimento', 'f′ > 0 num intervalo → f crescente; f′ < 0 → decrescente.'],
    ['Pontos críticos', 'São os x onde f′(x) = 0 (ou f′ não existe). Candidatos a máximo ou mínimo.'],
    ['Teste da 1ª derivada', 'Se f′ passa de + para −, é máximo local; de − para +, mínimo local.'],
    ['2ª derivada', 'f″ > 0: concavidade para cima (mínimo se f′ = 0); f″ < 0: para baixo (máximo). f″ = 0 com troca de sinal: ponto de inflexão.'],
  ],
  steps: [
    ['Calcule f′ e resolva f′(x) = 0.', 'Encontra os pontos críticos.'],
    ['Estude o sinal de f′ entre eles (ou use f″).', 'Decide crescimento e tipo de extremo.'],
    ['Calcule f nos pontos críticos.', 'Dá os valores máximo e mínimo.'],
  ],
  examples: [
    ['Extremos', 'direct', 'Ache os extremos de f(x) = x³ − 3x.', ['f′ = 3x² − 3 = 0 → x = ±1.', 'f″ = 6x: f″(−1) < 0 → máximo; f″(1) > 0 → mínimo.', 'f(−1) = 2; f(1) = −2.'], 'máx. em (−1, 2); mín. em (1, −2)'],
    ['Crescimento', 'interpretation', 'Onde f(x) = x³ − 3x é decrescente?', ['f′ = 3(x² − 1) < 0 quando −1 < x < 1.'], 'entre −1 e 1'],
  ],
  mistakes: [
    ['Achar que f′ = 0 sempre dá máximo ou mínimo.', 'x³ tem f′(0) = 0 e não tem extremo ali.'],
    ['Confundir o x do extremo com o valor máximo.', 'O valor é f(x), não x.'],
    ['Trocar o teste da 2ª derivada.', 'f″ > 0 → mínimo (concavidade para cima).'],
  ],
  summary: ['f′ > 0: sobe; f′ < 0: desce.', 'Extremos locais estão entre os pontos com f′ = 0.', 'f″ > 0: mínimo; f″ < 0: máximo.'],
  checks: [['Ponto crítico de f(x) = x² − 6x?', 'x = 3']],
  links: [[3, 'Regra da cadeia.'], ['m10.t03', 'Máximos e mínimos da parábola.'], [5, 'Otimização.']],
  exercises: [
    mc('EASY', 'concept', 'sinal-derivada', 'Se f′(x) < 0 em todo o intervalo (2, 5), então f é:', 'decrescente em (2, 5)', [['crescente em (2, 5)', 'Derivada negativa: a função desce.'], ['constante em (2, 5)', 'Constante teria f′ = 0.'], ['negativa em (2, 5)', 'O sinal de f′ não diz o sinal de f.']], ['f′ < 0 → decrescente.']),
    mc('EASY', 'direct', 'critico', 'Qual é o ponto crítico de f(x) = x² − 8x + 3?', 'x = 4', [['x = 8', 'f′ = 2x − 8 = 0 → x = 4.'], ['x = −4', '2x = 8 → x = 4.'], ['x = 3', '3 é o termo constante.']], ['f′(x) = 2x − 8 = 0 → x = 4.']),
    mc('MEDIUM', 'direct', 'extremos', 'Quais são os pontos críticos de f(x) = x³ − 12x?', 'x = −2 e x = 2', [['x = 0 e x = 12', 'f′ = 3x² − 12 = 0 → x² = 4.'], ['x = 4', 'x² = 4 → x = ±2.'], ['x = −12 e x = 12', 'Resolva 3x² = 12.']], ['f′ = 3x² − 12 = 0.', 'x² = 4 → x = ±2.']),
    mc('MEDIUM', 'interpretation', 'segunda', 'Em x = 2, f′(2) = 0 e f″(2) = 5. O ponto x = 2 é:', 'um mínimo local', [['um máximo local', 'f″ > 0: concavidade para cima → mínimo.'], ['um ponto de inflexão', 'f″(2) ≠ 0.'], ['não dá para saber', 'O teste da 2ª derivada decide.']], ['f′ = 0 e f″ > 0 → mínimo local.']),
    mc('HARD', 'multi-step', 'valor-maximo', 'Qual é o valor máximo local de f(x) = −x³ + 3x + 1?', '3', [['1', 'Máximo em x = 1: −1 + 3 + 1 = 3.'], ['−1', '−1 é o valor mínimo local (em x = −1).'], ['x = 1', 'Pede-se o valor de f, não o x.']], ['f′ = −3x² + 3 = 0 → x = ±1.', 'f″ = −6x: f″(1) < 0 → máximo.', 'f(1) = 3.']),
    mc('HARD', 'concept', 'inflexao', 'f(x) = x³ tem f′(0) = 0. O que acontece em x = 0?', 'Não há extremo: é um ponto de inflexão', [['Mínimo local', 'f′ = 3x² ≥ 0 dos dois lados: não troca de sinal.'], ['Máximo local', 'A função cresce antes e depois de 0.'], ['A função não está definida', 'f(0) = 0.']], ['f′ = 3x² não troca de sinal em 0.', 'f″ = 6x troca de sinal: inflexão.']),
  ],
});

const t05 = lesson(35, 5, {
  title: 'Otimização e taxas relacionadas',
  objective: 'Modelar problemas de máximo e mínimo com uma função de uma variável e resolver problemas em que duas grandezas variam juntas no tempo.',
  diagnostic: ['Um retângulo tem perímetro 20. Se um lado é x, quanto mede o outro?', '10 − x', '2x + 2y = 20 → y = 10 − x.'],
  intro: 'Otimizar é achar o melhor: a maior área, o menor custo, o maior lucro. O roteiro é sempre o mesmo: escreva a grandeza a otimizar em função de uma única variável e use a derivada. Em taxas relacionadas, derivamos uma relação entre grandezas em relação ao tempo.',
  concepts: [
    ['Roteiro de otimização', '1) Nomeie as variáveis; 2) escreva a função objetivo; 3) use a restrição para deixar uma só variável; 4) derive e iguale a zero; 5) confira se é máximo ou mínimo e se está no domínio.'],
    ['Domínio', 'Medidas são positivas e limitadas pelo problema. Teste também as extremidades do intervalo.'],
    ['Taxas relacionadas', 'Se duas grandezas estão ligadas por uma equação (como A = πr²), derive os dois lados em relação a t: dA/dt = 2πr · dr/dt.'],
  ],
  steps: [
    ['Escreva a função a otimizar com uma só variável.', 'Use a restrição para eliminar a outra.'],
    ['Derive, iguale a zero e resolva.', 'Acha o candidato.'],
    ['Confira (f″ ou sinal de f′) e responda com unidades.', 'Garante que é o máximo ou mínimo pedido.'],
  ],
  examples: [
    ['Cercado', 'context', 'Com 40 m de cerca, qual é a maior área retangular possível?', ['Lados x e 20 − x: A = x(20 − x) = 20x − x².', 'A′ = 20 − 2x = 0 → x = 10.', 'A = 10 · 10 = 100.'], '100 m²'],
    ['Taxa relacionada', 'multi-step', 'O raio de uma mancha circular cresce 2 cm/s. Com que rapidez cresce a área quando r = 5 cm?', ['A = πr² → dA/dt = 2πr · dr/dt.', '= 2π · 5 · 2 = 20π.'], '20π cm²/s'],
  ],
  mistakes: [
    ['Derivar com duas variáveis soltas.', 'Use a restrição para ficar com uma só.'],
    ['Esquecer de conferir se é máximo ou mínimo.', 'Use f″ ou o sinal de f′.'],
    ['Em taxas relacionadas, substituir o valor de r antes de derivar.', 'Derive primeiro; depois substitua.'],
  ],
  summary: ['Otimização: função objetivo com uma variável, f′ = 0, conferir.', 'Teste os extremos do domínio.', 'Taxas relacionadas: derive a relação em t e substitua no fim.'],
  checks: [['Dois números somam 10. Qual o maior produto?', '25']],
  links: [[4, 'Máximos e mínimos.'], ['m10.t06', 'Otimização com parábolas.'], ['m22.t04', 'Otimização contextualizada.']],
  exercises: [
    mc('EASY', 'direct', 'produto-maximo', 'Dois números positivos somam 12. Qual é o maior produto possível?', '36', [['35', '5 · 7 = 35 < 6 · 6.'], ['144', '12² não é produto de dois números que somam 12.'], ['72', 'P = x(12 − x) tem máximo 36.']], ['P = x(12 − x); P′ = 12 − 2x = 0 → x = 6.', 'P = 36.']),
    mc('EASY', 'concept', 'roteiro', 'Num problema de otimização com duas variáveis e uma restrição, qual é o primeiro passo depois de montar a função?', 'Usar a restrição para deixar a função com uma só variável', [['Derivar em relação às duas variáveis', 'Com uma só variável, basta uma derivada.'], ['Igualar a função a zero', 'Iguala-se a derivada a zero, não a função.'], ['Escolher valores ao acaso', 'A derivada evita tentativas.']], ['Elimine uma variável pela restrição.']),
    mc('MEDIUM', 'context', 'cercado', 'Um fazendeiro tem 60 m de cerca para um cercado retangular encostado num muro (o muro dispensa um lado). Qual é a maior área?', '450 m²', [['225 m²', '225 m² é o quadrado de 15 m de lado, que gastaria cerca nos 4 lados.'], ['900 m²', 'A = x(60 − 2x) tem máximo em x = 15: 15 · 30.'], ['400 m²', 'Com x = 15, o outro lado é 30: área 450.']], ['A = x(60 − 2x) = 60x − 2x².', 'A′ = 60 − 4x = 0 → x = 15.', 'A = 15 · 30 = 450.']),
    mc('MEDIUM', 'multi-step', 'taxa-circulo', 'O raio de um círculo cresce 3 cm/s. Com que rapidez cresce a área quando r = 4 cm?', '24π cm²/s', [['12π cm²/s', 'dA/dt = 2πr · dr/dt = 2π · 4 · 3.'], ['16π cm²/s', '16π é a área, não a taxa.'], ['48π cm²/s', 'É 2π · 4 · 3 = 24π.']], ['dA/dt = 2πr · dr/dt.', '2π · 4 · 3 = 24π.']),
    mc('HARD', 'context', 'lucro', 'O lucro de uma loja é L(x) = −2x² + 120x − 1 000 reais, onde x é o preço. Qual preço dá o lucro máximo e qual é esse lucro?', 'preço R$ 30, lucro R$ 800', [['preço R$ 60, lucro R$ 0', 'L′ = −4x + 120 = 0 → x = 30.'], ['preço R$ 30, lucro R$ 1 800', 'L(30) = −1 800 + 3 600 − 1 000 = 800.'], ['preço R$ 120, lucro R$ 800', '120 é coeficiente, não o preço ótimo.']], ['L′(x) = −4x + 120 = 0 → x = 30.', 'L(30) = 800.', 'L″ = −4 < 0: máximo.']),
    mc('HARD', 'context', 'caixa', 'De uma folha quadrada de 12 cm de lado, cortam-se quadrados de lado x nos cantos e dobram-se as abas para formar uma caixa aberta. Que x dá o maior volume?', '2 cm', [['3 cm', 'V(3) = 3 · 6² = 108 < V(2) = 128.'], ['6 cm', 'Com x = 6, a base some: volume 0.'], ['4 cm', 'V(4) = 4 · 4² = 64.']], ['V = x(12 − 2x)².', 'V′ = (12 − 2x)(12 − 6x) = 0 → x = 2 (x = 6 zera a caixa).', 'V(2) = 2 · 64 = 128 cm³.']),
  ],
});

export const M35_LESSONS = byId([t01, t02, t03, t04, t05]);
