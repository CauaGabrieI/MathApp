// Módulo 40 · Equações diferenciais (pack 32)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(40, 1, {
  title: 'O que é uma equação diferencial',
  objective: 'Reconhecer equações diferenciais, sua ordem, e verificar se uma função é solução.',
  diagnostic: ['Qual a derivada de e^(3x)?', '3e^(3x)', 'Regra da cadeia.'],
  intro: 'Uma equação diferencial relaciona uma função com suas derivadas. Em vez de dizer quanto vale y, ela diz como y muda: “a população cresce proporcionalmente ao seu tamanho” vira y′ = ky. Resolver é encontrar as funções que obedecem a essa regra.',
  concepts: [
    ['Definição', 'Equação envolvendo uma função desconhecida y(x) e derivadas dela. Ex.: y′ = 2x, y″ + y = 0.'],
    ['Ordem', 'É a maior derivada que aparece: y′ = ky é de 1ª ordem; y″ + 4y = 0 é de 2ª ordem.'],
    ['Solução', 'Função que, substituída, torna a equação verdadeira. A solução geral tem constantes (uma por ordem).'],
    ['Problema de valor inicial', 'Uma condição como y(0) = 5 escolhe a constante e dá uma solução particular.'],
  ],
  steps: [
    ['Calcule as derivadas da função candidata.', 'Precisa delas para substituir.'],
    ['Substitua na equação.', 'Teste.'],
    ['Confira se os dois lados ficam iguais para todo x.', 'Se sim, é solução.'],
  ],
  examples: [
    ['Verificar', 'direct', 'y = e^(3x) é solução de y′ = 3y?', ['y′ = 3e^(3x).', '3y = 3e^(3x).', 'Iguais.'], 'Sim'],
    ['Valor inicial', 'multi-step', 'Resolva y′ = 2x com y(0) = 5.', ['y = x² + C.', 'y(0) = C = 5.'], 'y = x² + 5'],
  ],
  mistakes: [
    ['Confundir ordem com grau (expoente).', 'Ordem é a maior derivada: (y′)² = x é de 1ª ordem.'],
    ['Esquecer a constante na solução geral.', 'Cada integração gera uma constante.'],
    ['Testar a solução em um só ponto.', 'A igualdade deve valer para todo x.'],
  ],
  summary: ['Equação com a função e suas derivadas.', 'Ordem = maior derivada.', 'Condição inicial fixa a constante.'],
  checks: [['Ordem de y‴ + y′ = 0?', '3']],
  links: [['m35.t02', 'Derivadas.'], ['m36.t02', 'Antiderivadas.'], [2, 'Equações separáveis.']],
  exercises: [
    mc('EASY', 'concept', 'ordem', 'Qual é a ordem de y″ − 3y′ + 2y = x?', '2', [['1', 'Aparece y″.'], ['3', 'Não aparece y‴.'], ['0', 'Há derivadas na equação.']], ['Maior derivada: y″.']),
    mc('EASY', 'direct', 'verificar', 'Qual destas funções é solução de y′ = y?', 'y = 4eˣ', [['y = x²', 'y′ = 2x ≠ x².'], ['y = e^(2x)', 'y′ = 2e^(2x) ≠ y.'], ['y = 4x', 'y′ = 4 ≠ 4x.']], ['(4eˣ)′ = 4eˣ.']),
    mc('MEDIUM', 'multi-step', 'pvi', 'Resolva y′ = 6x² com y(0) = 1.', 'y = 2x³ + 1', [['y = 12x + 1', 'Isso deriva em vez de integrar.'], ['y = 2x³', 'Falta a condição y(0) = 1.'], ['y = 6x³ + 1', '∫ 6x² dx = 2x³.']], ['y = 2x³ + C.', 'C = 1.']),
    mc('MEDIUM', 'direct', 'segunda-ordem', 'y = sen(2x) é solução de qual equação?', 'y″ + 4y = 0', [['y″ + y = 0', 'y″ = −4 sen(2x).'], ['y′ = 2y', 'y′ = 2cos(2x).'], ['y″ − 4y = 0', 'O sinal seria +.']], ['y″ = −4 sen(2x) = −4y.', 'y″ + 4y = 0.']),
    mc('HARD', 'multi-step', 'parametro', 'Para que k a função y = e^(kx) é solução de y″ − 5y′ + 6y = 0?', 'k = 2 ou k = 3', [['k = 5 ou k = 6', 'Substitua: k² − 5k + 6 = 0.'], ['k = −2 ou k = −3', 'As raízes de k² − 5k + 6 são positivas.'], ['só k = 1', '1 − 5 + 6 = 2 ≠ 0.']], ['k²e^(kx) − 5ke^(kx) + 6e^(kx) = 0.', 'k² − 5k + 6 = 0 → k = 2 ou 3.']),
    mc('HARD', 'context', 'modelar', 'Uma população cresce a uma taxa igual a 3% do seu tamanho por ano. Qual equação descreve isso?', 'P′ = 0,03P', [['P′ = 0,03', 'A taxa depende do tamanho P.'], ['P = 0,03t', 'Isso é uma função, não uma equação de taxas.'], ['P′ = 3P', '3% = 0,03.']], ['Taxa (P′) proporcional ao tamanho (P).']),
  ],
});

const t02 = lesson(40, 2, {
  title: 'Equações separáveis',
  objective: 'Resolver equações da forma dy/dx = g(x)·h(y) separando as variáveis e integrando.',
  diagnostic: ['Quanto é ∫ (1/y) dy?', 'ln|y| + C', 'Antiderivada de 1/y.'],
  intro: 'Quando a taxa é um produto de uma parte só em x e outra só em y, podemos “separar” os y de um lado e os x do outro e integrar cada lado. É o método mais usado em modelos simples, como crescimento exponencial.',
  concepts: [
    ['Forma', 'dy/dx = g(x)·h(y). Ex.: y′ = xy, y′ = ky.'],
    ['Separar', 'Escreva dy/h(y) = g(x) dx e integre os dois lados.'],
    ['Crescimento exponencial', 'y′ = ky → y = y₀·e^(kt). Com k > 0 cresce; com k < 0 decai.'],
    ['Soluções constantes', 'Valores de y com h(y) = 0 também são soluções (equilíbrios), e podem se perder ao dividir.'],
  ],
  steps: [
    ['Passe tudo com y para o lado de dy e tudo com x para o lado de dx.', 'Separação.'],
    ['Integre os dois lados (uma só constante basta).', 'Obtém relação entre x e y.'],
    ['Isole y e use a condição inicial.', 'Solução particular.'],
  ],
  examples: [
    ['Exponencial', 'direct', 'Resolva y′ = 0,2y com y(0) = 50.', ['dy/y = 0,2 dt → ln y = 0,2t + C.', 'y = 50e^(0,2t).'], 'y = 50e^(0,2t)'],
    ['Com x', 'multi-step', 'Resolva y′ = 2xy com y(0) = 3.', ['dy/y = 2x dx → ln|y| = x² + C.', 'y = 3e^(x²).'], 'y = 3e^(x²)'],
  ],
  mistakes: [
    ['Integrar dy/y como y²/2.', '∫ dy/y = ln|y|.'],
    ['Pôr a constante só depois de isolar y de forma errada.', 'e^(x² + C) = e^C · e^(x²) = A·e^(x²).'],
    ['Esquecer de usar a condição inicial.', 'Ela define a constante.'],
  ],
  summary: ['Separe: dy/h(y) = g(x) dx.', 'Integre e isole y.', 'y′ = ky → y = y₀e^(kt).'],
  checks: [['Solução de y′ = −y com y(0) = 2?', 'y = 2e^(−x)']],
  links: [[1, 'Equações diferenciais.'], ['m11.t01', 'Crescimento exponencial.'], [3, 'Lineares de 1ª ordem.']],
  exercises: [
    mc('EASY', 'direct', 'exponencial', 'Qual é a solução de y′ = 3y com y(0) = 2?', 'y = 2e^(3x)', [['y = 3e^(2x)', 'O coeficiente do expoente é 3; o fator é y(0) = 2.'], ['y = 2 + 3x', 'Isso é linear; a taxa depende de y.'], ['y = e^(3x)', 'Falta y(0) = 2.']], ['y = y₀e^(kx) = 2e^(3x).']),
    mc('EASY', 'concept', 'separavel', 'Qual destas equações é separável?', 'y′ = x²·y', [['y′ = x + y', 'x + y não é produto de uma parte em x e outra em y.'], ['y′ = sen(xy)', 'sen(xy) não separa.'], ['y′ = x + y²', 'Soma não separa.']], ['x²·y = g(x)·h(y).']),
    mc('MEDIUM', 'multi-step', 'com-x', 'Qual é a solução de y′ = 2xy com y(0) = 3?', 'y = 3e^(x²)', [['y = 3e^(2x)', '∫ 2x dx = x².'], ['y = 3 + x²', 'ln|y| = x² + C → y = Ae^(x²).'], ['y = e^(x²) + 3', 'y(0) seria 4.']], ['ln|y| = x² + C.', 'y = 3e^(x²).']),
    mc('MEDIUM', 'context', 'decaimento', 'Uma substância decai segundo m′ = −0,1m, com m(0) = 80 g. Quanto resta em t = 10?', 'cerca de 29,4 g', [['72 g', 'Isso seria perder 10%, uma vez.'], ['0 g', 'O decaimento exponencial não zera.'], ['cerca de 40 g', '80e^(−1) ≈ 29,4.']], ['m = 80e^(−0,1t).', 'm(10) = 80e^(−1) ≈ 29,4 g.']),
    mc('HARD', 'multi-step', 'potencia', 'Qual é a solução de y′ = x/y com y(0) = 2 (y > 0)?', 'y = √(x² + 4)', [['y = x + 2', 'Derivando: 1 ≠ x/(x + 2).'], ['y = √(x² + 2)', 'y(0)² = 4.'], ['y = x²/2 + 2', 'Separe: y dy = x dx.']], ['y dy = x dx → y²/2 = x²/2 + C.', 'y² = x² + 4.']),
    mc('HARD', 'context', 'meia-vida', 'Um material tem meia-vida de 5 anos (m′ = −km). Quanto vale k?', 'ln 2/5 ≈ 0,139 por ano', [['1/5 = 0,2 por ano', 'e^(−5k) = 1/2 → k = ln 2/5.'], ['0,5 por ano', 'Meia-vida não é a taxa.'], ['5 ln 2 ≈ 3,47 por ano', 'Divide-se ln 2 por 5.']], ['e^(−5k) = 1/2.', '5k = ln 2 → k ≈ 0,139.']),
  ],
});

const t03 = lesson(40, 3, {
  title: 'Equações lineares de 1ª ordem',
  objective: 'Resolver y′ + p(x)y = q(x) com fator integrante e interpretar soluções de equilíbrio.',
  diagnostic: ['Derive eˣ·y pela regra do produto.', 'eˣy + eˣy′', 'Produto: eˣ·y + eˣ·y′.'],
  intro: 'Muitos modelos têm a forma “taxa = entrada − saída proporcional”: um tanque com sal, a temperatura de um café, um capacitor carregando. São equações lineares de 1ª ordem, resolvidas com um truque: multiplicar por um fator que transforma o lado esquerdo na derivada de um produto.',
  concepts: [
    ['Forma', 'y′ + p(x)·y = q(x).'],
    ['Fator integrante', 'μ(x) = e^(∫p dx). Multiplicando, o lado esquerdo vira (μ·y)′.'],
    ['Solução', 'μy = ∫ μq dx + C → y = (∫ μq dx + C)/μ.'],
    ['Coeficientes constantes', 'y′ + ay = b: equilíbrio y* = b/a, e y = b/a + C·e^(−ax). A solução se aproxima do equilíbrio se a > 0.'],
  ],
  steps: [
    ['Coloque na forma y′ + p(x)y = q(x).', 'Identifica p e q.'],
    ['Calcule μ = e^(∫p dx) e multiplique a equação.', 'Lado esquerdo vira (μy)′.'],
    ['Integre, isole y e use a condição inicial.', 'Solução.'],
  ],
  examples: [
    ['Constantes', 'direct', 'Resolva y′ + 2y = 6 com y(0) = 0.', ['Equilíbrio: 6/2 = 3.', 'y = 3 + Ce^(−2x); y(0) = 0 → C = −3.'], 'y = 3 − 3e^(−2x)'],
    ['Fator integrante', 'multi-step', 'Resolva y′ + y = eˣ.', ['μ = eˣ.', '(eˣy)′ = e^(2x) → eˣy = e^(2x)/2 + C.'], 'y = eˣ/2 + Ce^(−x)'],
  ],
  mistakes: [
    ['Esquecer de multiplicar q(x) pelo fator.', 'Os dois lados são multiplicados por μ.'],
    ['Usar μ = e^p em vez de e^(∫p dx).', 'Integre p antes.'],
    ['Dividir só o primeiro termo por μ no fim.', 'Divida também a constante: C/μ.'],
  ],
  summary: ['y′ + py = q.', 'μ = e^(∫p dx); (μy)′ = μq.', 'Coeficientes constantes: tende ao equilíbrio b/a.'],
  checks: [['Equilíbrio de y′ + 4y = 20?', '5']],
  links: [[2, 'Separáveis.'], ['m35.t02', 'Regra do produto.'], [5, 'Modelos.']],
  exercises: [
    mc('EASY', 'direct', 'equilibrio', 'Qual é a solução de equilíbrio de y′ + 5y = 15?', 'y = 3', [['y = 15', 'No equilíbrio y′ = 0: 5y = 15.'], ['y = 5', 'Divida 15 por 5.'], ['y = 75', 'Divide-se, não se multiplica.']], ['y′ = 0 → y = 15/5 = 3.']),
    mc('EASY', 'concept', 'fator', 'Para y′ + 3y = x, qual é o fator integrante?', 'e^(3x)', [['3x', 'É a exponencial da integral de p.'], ['e^(x²)', 'p = 3, não 2x.'], ['e^(−3x)', 'O sinal de ∫p dx é positivo.']], ['μ = e^(∫3 dx) = e^(3x).']),
    mc('MEDIUM', 'multi-step', 'constantes', 'Qual é a solução de y′ + 2y = 6 com y(0) = 0?', 'y = 3 − 3e^(−2x)', [['y = 3 + 3e^(−2x)', 'y(0) seria 6.'], ['y = 6 − 6e^(−2x)', 'O equilíbrio é 6/2 = 3.'], ['y = 3e^(−2x)', 'y(0) seria 3.']], ['y = 3 + Ce^(−2x).', 'C = −3.']),
    mc('MEDIUM', 'interpretation', 'longo-prazo', 'A solução de y′ + 0,5y = 10 tende a que valor quando x → ∞?', '20', [['10', 'Equilíbrio = 10/0,5.'], ['5', '10/0,5 = 20.'], ['∞', 'O termo Ce^(−0,5x) vai a 0.']], ['y = 20 + Ce^(−0,5x) → 20.']),
    mc('HARD', 'multi-step', 'fator-integrante', 'Qual é a solução geral de y′ + y = eˣ?', 'y = eˣ/2 + Ce^(−x)', [['y = eˣ + Ce^(−x)', 'Derivando: eˣ − Ce^(−x); somando y: 2eˣ ≠ eˣ.'], ['y = xeˣ + C', 'μ = eˣ; (eˣy)′ = e^(2x).'], ['y = Ceˣ', 'Não satisfaz a equação.']], ['μ = eˣ.', 'eˣy = e^(2x)/2 + C.', 'y = eˣ/2 + Ce^(−x).']),
    mc('HARD', 'context', 'tanque', 'Um tanque com 100 L de água recebe salmoura com 2 g/L a 5 L/min e perde a mistura a 5 L/min. A quantidade de sal satisfaz S′ = 10 − S/20. A longo prazo, quanto sal haverá?', '200 g', [['10 g', '10 é a entrada por minuto.'], ['100 g', 'Equilíbrio: S/20 = 10.'], ['20 g', 'S = 10 · 20.']], ['Equilíbrio: 10 = S/20.', 'S = 200 g (2 g/L × 100 L).']),
  ],
});

const t04 = lesson(40, 4, {
  title: 'Equações de 2ª ordem com coeficientes constantes',
  objective: 'Resolver ay″ + by′ + cy = 0 pela equação característica, nos casos de raízes reais distintas, iguais e complexas.',
  diagnostic: ['Raízes de r² + 4 = 0?', '±2i', 'r² = −4.'],
  intro: 'Molas, pêndulos e circuitos elétricos obedecem a equações como my″ + by′ + ky = 0. Tentando y = e^(rx), a equação vira uma do 2º grau em r: a equação característica. O tipo de raiz decide se o sistema oscila ou não.',
  concepts: [
    ['Equação característica', 'Para ay″ + by′ + cy = 0, resolva ar² + br + c = 0.'],
    ['Raízes reais distintas r₁, r₂', 'y = C₁e^(r₁x) + C₂e^(r₂x).'],
    ['Raiz dupla r', 'y = (C₁ + C₂x)e^(rx).'],
    ['Raízes complexas α ± βi', 'y = e^(αx)(C₁ cos βx + C₂ sen βx): oscilação (amortecida se α < 0).'],
  ],
  steps: [
    ['Escreva a equação característica.', 'Troque y″ por r², y′ por r, y por 1.'],
    ['Resolva (Bhaskara).', 'Ache r₁, r₂.'],
    ['Escolha a forma da solução pelo tipo de raiz e use as condições iniciais.', 'Duas constantes, duas condições.'],
  ],
  examples: [
    ['Reais distintas', 'direct', 'Resolva y″ − 5y′ + 6y = 0.', ['r² − 5r + 6 = 0 → r = 2, 3.'], 'y = C₁e^(2x) + C₂e^(3x)'],
    ['Complexas', 'multi-step', 'Resolva y″ + 4y = 0 com y(0) = 1, y′(0) = 0.', ['r = ±2i.', 'y = C₁cos 2x + C₂sen 2x.', 'y(0) = C₁ = 1; y′(0) = 2C₂ = 0.'], 'y = cos 2x'],
  ],
  mistakes: [
    ['Esquecer o fator x na raiz dupla.', 'y = (C₁ + C₂x)e^(rx).'],
    ['Usar e^(βx) com raízes complexas.', 'A parte imaginária gera seno e cosseno.'],
    ['Usar só uma condição inicial.', '2ª ordem precisa de duas.'],
  ],
  summary: ['ar² + br + c = 0.', 'Reais: exponenciais. Dupla: fator x. Complexas: senos e cossenos.', 'Duas condições iniciais.'],
  checks: [['Equação característica de y″ + 3y′ + 2y = 0?', 'r² + 3r + 2 = 0']],
  links: [[3, 'Lineares de 1ª ordem.'], ['m25.t03', 'Números complexos.'], ['m10.t01', 'Equação do 2º grau.']],
  exercises: [
    mc('EASY', 'direct', 'caracteristica', 'Qual é a equação característica de y″ + 3y′ − 4y = 0?', 'r² + 3r − 4 = 0', [['r² + 3r + 4 = 0', 'O sinal de −4 se mantém.'], ['r + 3 − 4 = 0', 'y″ vira r².'], ['3r − 4 = 0', 'Falta o r².']], ['y″ → r², y′ → r, y → 1.']),
    mc('EASY', 'direct', 'reais', 'Qual é a solução geral de y″ − 5y′ + 6y = 0?', 'y = C₁e^(2x) + C₂e^(3x)', [['y = C₁e^(−2x) + C₂e^(−3x)', 'As raízes são 2 e 3.'], ['y = C₁cos 2x + C₂sen 3x', 'Raízes reais não geram senos.'], ['y = (C₁ + C₂x)e^(5x)', 'Não há raiz dupla.']], ['r = 2, 3.']),
    mc('MEDIUM', 'direct', 'complexas', 'Qual é a solução geral de y″ + 9y = 0?', 'y = C₁cos 3x + C₂sen 3x', [['y = C₁e^(3x) + C₂e^(−3x)', 'r² = −9: raízes complexas ±3i.'], ['y = C₁cos 9x + C₂sen 9x', 'β = 3, não 9.'], ['y = (C₁ + C₂x)e^(3x)', 'Não há raiz dupla real.']], ['r = ±3i.']),
    mc('MEDIUM', 'direct', 'dupla', 'Qual é a solução geral de y″ − 4y′ + 4y = 0?', 'y = (C₁ + C₂x)e^(2x)', [['y = C₁e^(2x) + C₂e^(2x)', 'Isso é uma constante só; falta o fator x.'], ['y = C₁e^(2x) + C₂e^(−2x)', 'r = 2 é raiz dupla.'], ['y = C₁cos 2x + C₂sen 2x', 'A raiz é real.']], ['(r − 2)² = 0.']),
    mc('HARD', 'multi-step', 'amortecida', 'Qual é a solução geral de y″ + 2y′ + 5y = 0?', 'y = e^(−x)(C₁cos 2x + C₂sen 2x)', [['y = eˣ(C₁cos 2x + C₂sen 2x)', 'α = −2/2 = −1.'], ['y = e^(−x)(C₁cos x + C₂sen x)', 'β = √(20 − 4)/2 = 2.'], ['y = C₁e^(−x) + C₂e^(−5x)', 'Δ = 4 − 20 < 0: raízes complexas.']], ['r = (−2 ± √(−16))/2 = −1 ± 2i.']),
    mc('HARD', 'context', 'mola', 'Uma massa numa mola obedece y″ + 16y = 0 (sem atrito). Qual é o período da oscilação?', 'π/2', [['2π', 'ω = 4: período 2π/4.'], ['16', '16 é ω².'], ['π/4', '2π/4 = π/2.']], ['r = ±4i: ω = 4.', 'Período = 2π/ω = π/2.']),
  ],
});

const t05 = lesson(40, 5, {
  title: 'Modelos com equações diferenciais',
  objective: 'Montar e resolver modelos de crescimento, resfriamento, crescimento logístico e circuitos simples.',
  diagnostic: ['Se y = 100e^(−0,1t), quanto vale y(0)?', '100', 'e⁰ = 1.'],
  intro: 'A força das equações diferenciais está em traduzir uma regra de variação em uma fórmula. Lei de Newton do resfriamento, crescimento com recursos limitados, juros contínuos e circuitos seguem o mesmo roteiro: escrever a taxa, resolver e interpretar.',
  concepts: [
    ['Resfriamento de Newton', 'T′ = −k(T − Tₐ): T = Tₐ + (T₀ − Tₐ)e^(−kt). A temperatura tende à do ambiente.'],
    ['Logístico', 'P′ = rP(1 − P/K): cresce quase exponencialmente no início e se estabiliza na capacidade K.'],
    ['Juros contínuos', 'M′ = iM → M = M₀e^(it).'],
    ['Interpretação', 'Equilíbrios (taxa zero) mostram para onde o sistema vai; o sinal da taxa mostra se sobe ou desce.'],
  ],
  steps: [
    ['Traduza a frase para uma equação com a taxa.', 'Modelagem.'],
    ['Resolva (separável ou linear).', 'Obtém a fórmula.'],
    ['Use os dados para achar as constantes e responda com unidades.', 'Interpretação.'],
  ],
  examples: [
    ['Café', 'context', 'Um café a 90 °C numa sala a 20 °C esfria com k = 0,1 por minuto. Qual a temperatura após 10 min?', ['T = 20 + 70e^(−0,1t).', 'T(10) = 20 + 70e^(−1) ≈ 20 + 25,8.'], '≈ 45,8 °C'],
    ['Logístico', 'interpretation', 'No modelo P′ = 0,5P(1 − P/1 000), quais são os equilíbrios?', ['P′ = 0 quando P = 0 ou P = 1 000.'], 'P = 0 e P = 1 000'],
  ],
  mistakes: [
    ['Usar T em vez de T − Tₐ no resfriamento.', 'O que decai é a diferença para o ambiente.'],
    ['Achar que a população logística cresce para sempre.', 'Ela se estabiliza em K.'],
    ['Trocar o sinal de k.', 'No resfriamento, a diferença diminui: e^(−kt).'],
  ],
  summary: ['Resfriamento: T = Tₐ + (T₀ − Tₐ)e^(−kt).', 'Logístico: estabiliza em K.', 'Equilíbrios: taxa zero.'],
  checks: [['Capacidade em P′ = 0,2P(1 − P/500)?', '500']],
  links: [[2, 'Separáveis.'], [3, 'Lineares.'], ['m11.t08', 'Aplicações de exponenciais.']],
  exercises: [
    mc('EASY', 'concept', 'logistico', 'No modelo logístico P′ = rP(1 − P/K), o que é K?', 'A capacidade máxima (população de equilíbrio)', [['A taxa de crescimento', 'A taxa é r.'], ['A população inicial', 'A inicial é P(0).'], ['O tempo de duplicação', 'Não aparece diretamente.']], ['P → K a longo prazo.']),
    mc('EASY', 'direct', 'resfriamento-limite', 'Um bolo sai do forno a 180 °C numa cozinha a 25 °C. Segundo Newton, a longo prazo sua temperatura tende a:', '25 °C', [['0 °C', 'Tende à temperatura do ambiente.'], ['180 °C', 'Ele esfria.'], ['102,5 °C', 'Não é a média.']], ['T → Tₐ = 25 °C.']),
    mc('MEDIUM', 'context', 'cafe', 'Um café a 90 °C numa sala a 20 °C segue T = 20 + 70e^(−0,1t) (t em min). Qual é T após 10 min?', 'cerca de 45,8 °C', [['cerca de 25,8 °C', '25,8 é só a parte 70e^(−1); some 20.'], ['cerca de 33,1 °C', '90e^(−1) ≈ 33,1 ignora o ambiente.'], ['20 °C', 'Ainda não chegou ao ambiente.']], ['70e^(−1) ≈ 25,75.', 'T ≈ 45,8 °C.']),
    mc('MEDIUM', 'multi-step', 'juros', 'R$ 1 000 rendem juros contínuos de 10% ao ano (M′ = 0,1M). Quanto haverá em 5 anos?', 'cerca de R$ 1 649', [['R$ 1 500', 'Isso seria juros simples.'], ['cerca de R$ 1 611', '1 000 · 1,1⁵ ≈ 1 611 (juros compostos anuais).'], ['R$ 1 050', '0,1 · 5 = 0,5 → e^0,5 ≈ 1,649.']], ['M = 1 000e^(0,5) ≈ 1 648,7.']),
    mc('HARD', 'multi-step', 'resfriamento-k', 'Um objeto a 100 °C numa sala a 20 °C chega a 60 °C em 10 min. Qual é k (por minuto)?', 'ln 2/10 ≈ 0,069', [['0,4', 'A diferença caiu à metade: e^(−10k) = 1/2.'], ['4', 'Diferença caiu de 80 para 40.'], ['ln 2 ≈ 0,693', 'Divida por 10.']], ['60 − 20 = 80e^(−10k) → e^(−10k) = 1/2.', 'k = ln 2/10.']),
    mc('HARD', 'interpretation', 'logistico-taxa', 'No modelo P′ = 0,4P(1 − P/1 000), qual é a população em que o crescimento é mais rápido?', '500', [['1 000', 'Em 1 000 a taxa é zero.'], ['0', 'Em 0 a taxa é zero.'], ['400', 'A parábola P(1 − P/1 000) tem vértice em K/2.']], ['P′ = 0,4(P − P²/1 000) é máxima no vértice.', 'P = K/2 = 500.']),
  ],
});

export const M40_LESSONS = byId([t01, t02, t03, t04, t05]);
