// Pack de Matemática · Módulo 32 · Equações diferenciais
export default {
  number: 32, id: 'math.m40', title: 'Equações diferenciais', level: 'Nível 4 · Avançado',
  lessons: {intro: 'math.m40.t01', sep: 'math.m40.t02', lin: 'math.m40.t03', seg: 'math.m40.t04', mod: 'math.m40.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- reconhecer equações diferenciais, sua ordem, e verificar soluções;
- resolver equações separáveis, incluindo crescimento e decaimento exponencial;
- resolver equações lineares de 1ª ordem com fator integrante;
- resolver equações de 2ª ordem com coeficientes constantes;
- modelar resfriamento, crescimento logístico, juros contínuos e osciladores.

**Pré-requisitos.** Módulo 27 (derivadas), módulo 28 (integrais), módulo 16 (exponencial e logaritmo) e módulo 25 (números complexos).

**Por que importa.**

- **Escola:** explica de onde vêm as fórmulas de crescimento exponencial e de meia-vida.
- **ENEM:** decaimento radioativo, resfriamento e populações aparecem como funções exponenciais.
- **Vestibular:** meia-vida e crescimento exponencial são temas frequentes.
- **Concurso:** equações diferenciais são cobradas em engenharia e física.
- **Faculdade:** são a linguagem da Física, da Engenharia, da Biologia (epidemias) e da Economia.
`,

  theory: `
## 2.1 O que é uma equação diferencial

É uma equação que envolve uma função y e suas derivadas. A **ordem** é a maior derivada que aparece. Resolver é encontrar as funções que satisfazem a equação.

Ex.: y′ = 3y tem solução geral y = Ce^(3x). A **condição inicial** (como y(0) = 2) escolhe C: y = 2e^(3x).

## 2.2 Equações separáveis

Se dy/dx = g(x)·h(y), separe e integre:

$$
\\int \\frac{dy}{h(y)} = \\int g(x)\\,dx
$$

**Crescimento e decaimento exponencial:**

$$
y' = k\\,y \\quad \\Longrightarrow \\quad y = y_0\\,e^{kt}
$$

Com k < 0, a **meia-vida** é t = ln 2/|k|.

## 2.3 Lineares de 1ª ordem

Forma y′ + p(x)y = q(x). Multiplique pelo **fator integrante**

$$
\\mu(x) = e^{\\int p(x)\\,dx}
$$

O lado esquerdo vira (μy)′, e basta integrar: μy = ∫ μq dx + C.

Com coeficientes constantes, y′ + ay = b tem solução y = b/a + Ce^(−ax): para a > 0, y tende ao **equilíbrio** b/a.

## 2.4 Segunda ordem com coeficientes constantes

Para ay″ + by′ + cy = 0, tente y = e^(rx): obtém-se a **equação característica** ar² + br + c = 0.

| Raízes | Solução geral |
| --- | --- |
| reais distintas r₁, r₂ | C₁e^(r₁x) + C₂e^(r₂x) |
| real dupla r | (C₁ + C₂x)e^(rx) |
| complexas α ± βi | e^(αx)(C₁ cos βx + C₂ sen βx) |

Raízes complexas geram **oscilações**; com α < 0, elas são amortecidas.

## 2.5 Modelos

- **Resfriamento de Newton:** T′ = −k(T − Tₐ) → T = Tₐ + (T₀ − Tₐ)e^(−kt).
- **Logístico:** P′ = rP(1 − P/K): estabiliza na capacidade K; cresce mais rápido em P = K/2.
- **Juros contínuos:** M′ = iM → M = M₀e^(it).
- **Mola sem atrito:** y″ + ω²y = 0 → oscilação de período 2π/ω.
`,

  examples: `
**Exemplo 1 (verificação).** Para que k a função y = e^(kx) resolve y″ − 5y′ + 6y = 0?

1. Substituindo: (k² − 5k + 6)e^(kx) = 0.
2. k² − 5k + 6 = 0 → k = 2 ou k = 3.

**Resposta:** k = 2 ou k = 3.

**Exemplo 2 (meia-vida).** O carbono-14 tem meia-vida de cerca de 5 730 anos. Que fração resta após 11 460 anos?

1. 11 460 = 2 meias-vidas.
2. (1/2)² = 1/4.

**Resposta:** 1/4 (25%).

**Exemplo 3 (linear).** Resolva y′ + 2y = 6 com y(0) = 0.

1. Equilíbrio: 6/2 = 3. Solução geral: y = 3 + Ce^(−2x).
2. y(0) = 3 + C = 0 → C = −3.
3. Conferência: y′ = 6e^(−2x); y′ + 2y = 6e^(−2x) + 6 − 6e^(−2x) = 6. ✓

**Resposta:** y = 3 − 3e^(−2x).

**Exemplo 4 (2ª ordem).** Resolva y″ + 2y′ + 5y = 0.

1. r² + 2r + 5 = 0 → r = (−2 ± √(−16))/2 = −1 ± 2i.
2. α = −1, β = 2.

**Resposta:** y = e^(−x)(C₁ cos 2x + C₂ sen 2x), uma oscilação amortecida.

**Exemplo 5 (resfriamento).** Um objeto a 100 °C, numa sala a 20 °C, chega a 60 °C em 10 min. Quando chega a 30 °C?

1. Diferença para o ambiente: 80 → 40 em 10 min (cai à metade a cada 10 min).
2. 30 °C é diferença 10 = 80/8: três “meias-vidas”.

**Resposta:** 30 min.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Confundir ordem com expoente | (y′)³ = x é de 3ª ordem | É de 1ª ordem |
| Integrar dy/y como y²/2 | ∫ dy/y = y²/2 | ln y + C (y > 0) |
| Esquecer a constante | y′ = 2x → y = x² | y = x² + C |
| Fator integrante sem integrar p | y′ + 3y: μ = e³ | μ = e^(3x) |
| Raiz dupla sem o fator x | y = C₁e^(2x) + C₂e^(2x) | (C₁ + C₂x)e^(2x) |
| Resfriamento com T em vez de T − Tₐ | T = T₀e^(−kt) | T = Tₐ + (T₀ − Tₐ)e^(−kt) |
| Logística crescendo para sempre | P → ∞ | P → K |
`,

  shortcut: `
**O atalho (equilíbrio sem resolver).** Em y′ = f(y), as soluções constantes saem de **f(y) = 0**, sem integrar nada. E o sinal de f diz para onde y vai:

- y′ = 10 − y/20: equilíbrio em y = 200; abaixo disso y′ > 0 (sobe), acima y′ < 0 (desce). Logo, qualquer começo tende a **200**.
- P′ = 0,4P(1 − P/1 000): equilíbrios 0 e 1 000; entre eles P sobe; tende a **1 000**.

**Por que funciona.** Se y′ = 0, y não muda: é um equilíbrio. Entre equilíbrios, f tem sinal fixo, então y só sobe ou só desce até encostar no próximo equilíbrio.

**Quando não usar.**

- Quando a pergunta é o valor num instante (T após 10 min), é preciso a solução completa.
- Se a equação depende explicitamente de x (y′ = x − y), os equilíbrios mudam com x.
- Equações de 2ª ordem podem oscilar em torno do equilíbrio em vez de ir direto a ele.
`,

  application: `
**A curva de uma epidemia (ou de um produto novo).** A adoção de um aplicativo numa cidade de 100 mil pessoas segue o modelo logístico:

$$
P' = 0{,}5\\,P\\left(1 - \\frac{P}{100\\,000}\\right)
$$

No começo, quase todos ainda não usam, e P cresce quase exponencialmente (dobra a cada ln 2/0,5 ≈ 1,4 mês). A taxa de novos usuários é máxima quando P = 50 000, metade da cidade. Depois, como restam poucas pessoas para convencer, o crescimento desacelera e P se aproxima de 100 000.

Epidemiologistas usam modelos parecidos para prever o pico de uma epidemia, e empresas usam para planejar servidores e estoques.
`,

  exercises: [
    {level: 'easy', lesson: 'intro', skill: 'ordem', kind: 'concept',
      q: 'Qual é a ordem da equação y‴ + 2y′ = sen x?', a: '3',
      wrong: [['1', 'Aparece y‴.'], ['2', 'O 2 é coeficiente, não ordem.'], ['0', 'Há derivadas.']],
      steps: ['A maior derivada é y‴.']},
    {level: 'easy', lesson: 'intro', skill: 'verificar', kind: 'direct',
      q: 'Qual função é solução de y′ = −2y?', a: 'y = 7e^(−2x)',
      wrong: [['y = e^(2x)', 'y′ = 2y.'], ['y = −2x', 'y′ = −2 ≠ 4x.'], ['y = 7e^(−x)', 'y′ = −y.']],
      steps: ['(7e^(−2x))′ = −14e^(−2x) = −2y.']},
    {level: 'easy', lesson: 'sep', skill: 'exponencial', kind: 'direct',
      q: 'Qual é a solução de y′ = 0,5y com y(0) = 4?', a: 'y = 4e^(0,5x)',
      wrong: [['y = 0,5e^(4x)', 'Fator = y(0); expoente = k.'], ['y = 4 + 0,5x', 'A taxa depende de y.'], ['y = 4e^(2x)', 'k = 0,5.']],
      steps: ['y₀e^(kx) = 4e^(0,5x).']},
    {level: 'easy', lesson: 'lin', skill: 'equilibrio', kind: 'direct',
      q: 'Qual é o equilíbrio de y′ = 12 − 3y?', a: 'y = 4',
      wrong: [['y = 12', '12 − 3y = 0 → y = 4.'], ['y = 36', 'Divide-se 12 por 3.'], ['y = −4', '3y = 12.']],
      steps: ['y′ = 0 → y = 4.']},
    {level: 'easy', lesson: 'seg', skill: 'caracteristica', kind: 'direct',
      q: 'Qual é a equação característica de 2y″ − y′ + 3y = 0?', a: '2r² − r + 3 = 0',
      wrong: [['2r − 1 + 3 = 0', 'y″ vira r².'], ['r² − r + 3 = 0', 'O coeficiente 2 permanece.'], ['2r² + r + 3 = 0', 'O sinal de −y′ se mantém.']],
      steps: ['y″ → r², y′ → r, y → 1.']},
    {level: 'easy', lesson: 'mod', skill: 'logistico', kind: 'concept',
      q: 'No modelo P′ = 0,3P(1 − P/800), para que valor P tende?', a: '800',
      wrong: [['0,3', '0,3 é a taxa.'], ['400', '400 é onde cresce mais rápido.'], ['cresce sem limite', 'O logístico se estabiliza em K.']],
      steps: ['K = 800.']},
    {level: 'easy', lesson: 'sep', skill: 'separavel', kind: 'concept',
      q: 'Qual destas equações é separável?', a: 'y′ = eˣ·y²',
      wrong: [['y′ = x + y', 'Soma não separa.'], ['y′ = ln(x + y)', 'Não separa.'], ['y′ = x² + y²', 'Soma não separa.']],
      steps: ['eˣ·y² = g(x)·h(y).']},
    {level: 'easy', lesson: 'mod', skill: 'juros', kind: 'context',
      q: 'R$ 2 000 rendem juros contínuos de 5% ao ano. Qual fórmula dá o montante?', a: 'M = 2 000e^(0,05t)',
      wrong: [['M = 2 000(1 + 0,05t)', 'Isso é juros simples.'], ['M = 2 000e^(5t)', '5% = 0,05.'], ['M = 0,05e^(2 000t)', 'Os papéis estão trocados.']],
      steps: ['M′ = 0,05M → M = M₀e^(0,05t).']},
    {level: 'medium', lesson: 'sep', skill: 'com-x', kind: 'multi-step',
      q: 'Qual é a solução de y′ = 3x²y com y(0) = 5?', a: 'y = 5e^(x³)',
      wrong: [['y = 5e^(3x²)', '∫ 3x² dx = x³.'], ['y = 5 + x³', 'ln y = x³ + C.'], ['y = e^(x³) + 5', 'y(0) seria 6.']],
      steps: ['dy/y = 3x² dx → ln y = x³ + C.', 'y = 5e^(x³).']},
    {level: 'medium', lesson: 'sep', skill: 'meia-vida', kind: 'context',
      q: 'Um isótopo tem meia-vida de 8 dias. Que fração de uma amostra resta após 24 dias?', a: '1/8',
      wrong: [['1/3', '24 dias = 3 meias-vidas: (1/2)³.'], ['1/24', 'Não é divisão por 24.'], ['1/6', '(1/2)³ = 1/8.']],
      steps: ['3 meias-vidas.', '(1/2)³ = 1/8.']},
    {level: 'medium', lesson: 'lin', skill: 'constantes', kind: 'multi-step',
      q: 'Qual é a solução de y′ + 4y = 8 com y(0) = 5?', a: 'y = 2 + 3e^(−4x)',
      wrong: [['y = 2 − 3e^(−4x)', 'y(0) seria −1.'], ['y = 5e^(−4x)', 'Falta o equilíbrio 2.'], ['y = 8 − 3e^(−4x)', 'O equilíbrio é 8/4 = 2.']],
      steps: ['y = 2 + Ce^(−4x).', 'C = 3.']},
    {level: 'medium', lesson: 'lin', skill: 'fator', kind: 'direct',
      q: 'Qual é o fator integrante de y′ + (2/x)y = x (x > 0)?', a: 'x²',
      wrong: [['e^(2/x)', 'Integre 2/x antes: 2 ln x.'], ['2 ln x', 'É e^(2 ln x) = x².'], ['e^(2x)', 'p = 2/x, não 2.']],
      steps: ['∫ 2/x dx = 2 ln x.', 'e^(2 ln x) = x².']},
    {level: 'medium', lesson: 'seg', skill: 'reais', kind: 'direct',
      q: 'Qual é a solução geral de y″ − y′ − 6y = 0?', a: 'y = C₁e^(3x) + C₂e^(−2x)',
      wrong: [['y = C₁e^(−3x) + C₂e^(2x)', 'r² − r − 6 = (r − 3)(r + 2).'], ['y = C₁cos 3x + C₂sen 2x', 'As raízes são reais.'], ['y = (C₁ + C₂x)e^(3x)', 'Não é raiz dupla.']],
      steps: ['r = 3 ou r = −2.']},
    {level: 'medium', lesson: 'seg', skill: 'complexas', kind: 'direct',
      q: 'Qual é a solução geral de y″ + 25y = 0?', a: 'y = C₁cos 5x + C₂sen 5x',
      wrong: [['y = C₁e^(5x) + C₂e^(−5x)', 'r² = −25: raízes ±5i.'], ['y = C₁cos 25x + C₂sen 25x', 'β = 5.'], ['y = (C₁ + C₂x)e^(5x)', 'Não há raiz real.']],
      steps: ['r = ±5i.']},
    {level: 'medium', lesson: 'mod', skill: 'cafe', kind: 'context',
      q: 'Um chá a 80 °C numa sala a 20 °C segue T = 20 + 60e^(−0,2t) (t em min). Qual é T em t = 5?', 'a': 'cerca de 42 °C',
      wrong: [['cerca de 22 °C', '22 °C é só a parte 60e^(−1); some 20.'], ['cerca de 29 °C', '80e^(−1) ignora o ambiente.'], ['50 °C', 'e^(−1) ≈ 0,37, não 0,5.']],
      steps: ['60e^(−1) ≈ 22,1.', 'T ≈ 42,1 °C.']},
    {level: 'hard', lesson: 'lin', skill: 'fator-integrante', kind: 'multi-step',
      q: 'Qual é a solução geral de y′ + (2/x)y = x (x > 0)?', a: 'y = x²/4 + C/x²',
      wrong: [['y = x²/2 + C/x²', '(x²y)′ = x³ → x²y = x⁴/4 + C.'], ['y = x²/4 + C', 'Divida C por x².'], ['y = x/3 + C/x', 'O fator é x², não x.']],
      steps: ['μ = x²; (x²y)′ = x³.', 'x²y = x⁴/4 + C.', 'y = x²/4 + C/x².']},
    {level: 'hard', lesson: 'seg', skill: 'pvi', kind: 'multi-step',
      q: 'Resolva y″ + 4y = 0 com y(0) = 3 e y′(0) = 4.', a: 'y = 3cos 2x + 2sen 2x',
      wrong: [['y = 3cos 2x + 4sen 2x', 'y′(0) = 2C₂ = 4 → C₂ = 2.'], ['y = 4cos 2x + 3sen 2x', 'y(0) = C₁ = 3.'], ['y = 3e^(2x) + 2e^(−2x)', 'As raízes são ±2i.']],
      steps: ['y = C₁cos 2x + C₂sen 2x.', 'C₁ = 3; 2C₂ = 4 → C₂ = 2.']},
    {level: 'hard', lesson: 'mod', skill: 'resfriamento', kind: 'multi-step',
      q: 'Um objeto a 100 °C numa sala a 20 °C chega a 60 °C em 10 min. Em quanto tempo (desde o início) chega a 30 °C?', a: '30 min',
      wrong: [['20 min', 'Em 20 min a diferença é 20: T = 40 °C.'], ['17,5 min', 'O resfriamento não é linear.'], ['40 min', 'Em 40 min a diferença é 5: T = 25 °C.']],
      steps: ['A diferença cai à metade a cada 10 min.', '80 → 40 → 20 → 10: três períodos.']},
    {level: 'hard', lesson: 'mod', skill: 'logistico-pico', kind: 'interpretation',
      q: 'Em P′ = 0,5P(1 − P/100 000), para qual P a taxa de crescimento é máxima, e quanto ela vale?', a: 'P = 50 000, com 12 500 por unidade de tempo',
      wrong: [['P = 100 000, com 50 000', 'Em K a taxa é zero.'], ['P = 50 000, com 25 000', '0,5 · 50 000 · 0,5 = 12 500.'], ['P = 25 000, com 9 375', 'O máximo é em K/2.']],
      steps: ['A taxa é uma parábola em P, máxima em K/2.', '0,5 · 50 000 · (1 − 0,5) = 12 500.']},
    {level: 'hard', lesson: 'seg', skill: 'amortecida', kind: 'interpretation',
      q: 'A solução de y″ + 2y′ + 10y = 0 representa:', a: 'uma oscilação amortecida',
      wrong: [['um crescimento exponencial', 'As raízes −1 ± 3i têm parte real negativa.'], ['uma oscilação de amplitude constante', 'O fator e^(−x) reduz a amplitude.'], ['um decaimento sem oscilar', 'As raízes são complexas: oscila.']],
      steps: ['r = −1 ± 3i.', 'y = e^(−x)(C₁cos 3x + C₂sen 3x).']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'sep', skill: 'meia-vida', kind: 'context',
      q: 'Um medicamento tem meia-vida de 6 horas no sangue. Um paciente recebe 400 mg. Quanto resta após 1 dia?', a: '25 mg',
      wrong: [['100 mg', '24 h = 4 meias-vidas: 400/16.'], ['50 mg', 'Isso seria após 18 h.'], ['0 mg', 'O decaimento exponencial não zera.'], ['200 mg', 'Isso seria após 6 h.']],
      steps: ['24/6 = 4 meias-vidas.', '400/2⁴ = 25 mg.']},
    {style: 'vestibular', lesson: 'sep', skill: 'populacao', kind: 'context',
      q: 'Uma cultura de bactérias cresce segundo N′ = kN e dobra a cada 3 horas. Partindo de 1 000 bactérias, quantas haverá após 12 horas?', a: '16 000',
      wrong: [['4 000', '12 h = 4 duplicações: 2⁴ = 16.'], ['8 000', 'Isso seria após 9 h.'], ['5 000', 'O crescimento é exponencial, não linear.'], ['12 000', 'Não é proporcional ao tempo.']],
      steps: ['4 duplicações.', '1 000 · 16 = 16 000.']},
    {style: 'vestibular', lesson: 'mod', skill: 'resfriamento', kind: 'multi-step',
      q: 'Pela lei de Newton, T(t) = Tₐ + (T₀ − Tₐ)e^(−kt). Um corpo a 37 °C numa sala a 17 °C esfria para 27 °C em 2 h. Qual será sua temperatura após mais 2 h?', a: '22 °C',
      wrong: [['17 °C', 'Ele nunca chega exatamente ao ambiente.'], ['20 °C', 'A diferença cai à metade: 10 → 5.'], ['24,5 °C', 'Diferença 5: 17 + 5 = 22.'], ['25 °C', 'O resfriamento não é linear.']],
      steps: ['A diferença foi de 20 para 10 em 2 h.', 'Mais 2 h: 5. T = 22 °C.']},
    {style: 'concurso', lesson: 'seg', skill: 'caracteristica', kind: 'direct',
      q: 'A solução geral de y″ − 6y′ + 9y = 0 é:', a: 'y = (C₁ + C₂x)e^(3x)',
      wrong: [['y = C₁e^(3x) + C₂e^(−3x)', '(r − 3)² = 0: raiz dupla 3.'], ['y = C₁cos 3x + C₂sen 3x', 'A raiz é real.'], ['y = C₁e^(3x)', 'Falta a segunda solução xe^(3x).'], ['y = C₁e^(9x) + C₂e^(−6x)', 'Resolva r² − 6r + 9 = 0.']],
      steps: ['r² − 6r + 9 = (r − 3)².', 'Raiz dupla: (C₁ + C₂x)e^(3x).']},
    {style: 'faculdade', lesson: 'mod', skill: 'equilibrio', kind: 'interpretation',
      q: 'Num tanque, a quantidade de sal satisfaz S′ = 10 − S/20. O que acontece a longo prazo, qualquer que seja S(0)?', a: 'S tende a 200',
      wrong: [['S tende a 10', '10 é a taxa de entrada.'], ['S cresce sem limite', 'A saída aumenta com S e equilibra a entrada.'], ['S tende a 0', 'Há entrada constante de sal.'], ['S oscila em torno de 200', 'Equação de 1ª ordem linear não oscila.']],
      steps: ['Equilíbrio: 10 = S/20 → S = 200.', 'S = 200 + Ce^(−t/20) → 200.']},
  ],

  summary: `
- **Equação diferencial:** relaciona y e suas derivadas; ordem = maior derivada.
- **Separável:** ∫ dy/h(y) = ∫ g(x) dx. **y′ = ky → y = y₀e^(kt)**; meia-vida ln 2/|k|.
- **Linear de 1ª ordem:** μ = e^(∫p dx); (μy)′ = μq. Coeficientes constantes → equilíbrio b/a.
- **2ª ordem:** ar² + br + c = 0; raízes reais, dupla (fator x) ou complexas (senos e cossenos).
- **Modelos:** resfriamento → Tₐ; logístico → K (pico em K/2); juros contínuos M₀e^(it).
`,

  cards: [
    ['Ordem de uma equação diferencial', 'Maior derivada que aparece.'],
    ['Solução de y′ = ky', 'y = y₀e^(kt).'],
    ['Meia-vida', 't = ln 2/|k|.'],
    ['Método para dy/dx = g(x)h(y)', 'Separar variáveis e integrar.'],
    ['Fator integrante de y′ + py = q', 'e^(∫p dx).'],
    ['Equilíbrio de y′ = b − ay', 'y = b/a.'],
    ['Equação característica', 'ar² + br + c = 0.'],
    ['Raízes complexas α ± βi', 'e^(αx)(C₁cos βx + C₂sen βx).'],
    ['Resfriamento de Newton', 'T = Tₐ + (T₀ − Tₐ)e^(−kt).'],
    ['Modelo logístico', 'Estabiliza em K; cresce mais rápido em K/2.'],
  ],

  minitest: [
    {lesson: 'intro', skill: 'ordem', kind: 'concept', q: 'Qual é a ordem de y″ = 3y′ + x?', a: '2',
      wrong: [['1', 'Aparece y″.'], ['3', '3 é coeficiente.'], ['0', 'Há derivadas.'], ['4', 'Não há derivada de ordem 4.']],
      steps: ['y″ → 2ª ordem.']},
    {lesson: 'sep', skill: 'exponencial', kind: 'direct', q: 'Qual é a solução de y′ = −0,2y com y(0) = 10?', a: 'y = 10e^(−0,2t)',
      wrong: [['y = 10e^(0,2t)', 'O sinal é negativo.'], ['y = 10 − 0,2t', 'A taxa depende de y.'], ['y = −0,2e^(10t)', 'Papéis trocados.'], ['y = e^(−0,2t)', 'Falta y(0) = 10.']],
      steps: ['y₀e^(kt).']},
    {lesson: 'lin', skill: 'equilibrio', kind: 'direct', q: 'Qual é o equilíbrio de y′ + 2y = 10?', a: '5',
      wrong: [['10', '2y = 10.'], ['20', 'Divide-se.'], ['2', '10/2 = 5.'], ['0', 'Há entrada constante.']],
      steps: ['y = 10/2 = 5.']},
    {lesson: 'seg', skill: 'reais', kind: 'direct', q: 'Quais são as raízes características de y″ − 3y′ + 2y = 0?', a: '1 e 2',
      wrong: [['−1 e −2', 'r² − 3r + 2 = (r − 1)(r − 2).'], ['3 e 2', 'Resolva a equação.'], ['±i√2', 'Δ = 1 > 0.'], ['0 e 3', '0 não é raiz.']],
      steps: ['(r − 1)(r − 2) = 0.']},
    {lesson: 'mod', skill: 'logistico', kind: 'concept', q: 'No modelo P′ = 0,1P(1 − P/600), o crescimento é mais rápido quando P vale:', a: '300',
      wrong: [['600', 'Em K a taxa é zero.'], ['0', 'Em 0 a taxa é zero.'], ['60', '60 = 0,1 · 600, sem relação.'], ['150', 'O pico é em K/2.']],
      steps: ['Pico em K/2 = 300.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
