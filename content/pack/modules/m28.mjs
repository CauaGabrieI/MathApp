// Pack de Matemática · Módulo 28 · Integrais, técnicas e aplicações
export default {
  number: 28, id: 'math.m36', title: 'Integrais, técnicas e aplicações', level: 'Nível 4 · Avançado',
  lessons: {riem: 'math.m36.t01', anti: 'math.m36.t02', tfc: 'math.m36.t03', tec: 'math.m36.t04', apl: 'math.m36.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- aproximar áreas por somas de Riemann e interpretar a integral como total acumulado;
- encontrar antiderivadas de funções básicas;
- calcular integrais definidas pelo teorema fundamental do cálculo;
- usar substituição e integração por partes;
- calcular áreas entre curvas, volumes de revolução e valores médios.

**Pré-requisitos.** Módulo 27 (derivadas) e módulo 26 (limites).

**Por que importa.**

- **Escola:** explica de onde vêm as fórmulas de área e volume (círculo, cone, esfera).
- **ENEM:** área sob gráficos de velocidade e de vazão aparece em questões de Física e Matemática.
- **Vestibular:** IME e ITA cobram integrais; outros cobram área sob gráficos de retas.
- **Concurso:** Cálculo II em engenharia e estatística.
- **Faculdade:** probabilidade contínua, trabalho, centro de massa, fluxo, economia (excedente do consumidor): tudo é integral.
`,

  theory: `
## 2.1 Área como soma de retângulos

Divida [a, b] em n partes de largura Δx = (b − a)/n e some retângulos:

$$
\\text{Área} \\approx \\sum_{i=1}^{n} f(x_i)\\,\\Delta x
$$

Quando n → ∞, a soma tende à **integral definida**:

$$
\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i)\\,\\Delta x
$$

Se f ≥ 0, é a área sob o gráfico. Onde f < 0, a área conta como negativa. Se f é uma taxa (velocidade, vazão), a integral é o **total acumulado** (distância, volume).

## 2.2 Antiderivadas

F é **antiderivada** de f se F′ = f. Escreve-se ∫ f(x) dx = F(x) + C.

| Função | Antiderivada |
| --- | --- |
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n + 1) |
| 1/x | ln x (para x > 0) |
| eˣ | eˣ |
| cos x | sen x |
| sen x | −cos x |

A constante C existe porque constantes somem ao derivar.

## 2.3 Teorema fundamental do cálculo

Se F′ = f e f é contínua em [a, b]:

$$
\\int_a^b f(x)\\,dx = F(b) - F(a)
$$

**Por que funciona.** A área acumulada A(x) = ∫ₐˣ f(t) dt cresce, a cada instante, com velocidade f(x). Então A′ = f: a área é uma antiderivada. Derivar e integrar são operações inversas.

**Exemplo.** ∫₀² x² dx = [x³/3]₀² = 8/3.

## 2.4 Técnicas de integração

**Substituição** (desfaz a regra da cadeia): se aparecem g(x) e g′(x) dx, faça u = g(x):

$$
\\int 2x\\,(x^2 + 1)^3\\,dx = \\int u^3\\,du = \\frac{(x^2 + 1)^4}{4} + C
$$

**Por partes** (desfaz a regra do produto):

$$
\\int u\\,dv = u\\,v - \\int v\\,du
$$

Escolha u que simplifica ao derivar (polinômio, ln) e dv fácil de integrar (eˣ, sen, cos). Ex.: ∫ x·eˣ dx = x·eˣ − eˣ + C.

## 2.5 Aplicações

- **Área entre curvas** (f ≥ g): ∫ₐᵇ [f(x) − g(x)] dx.
- **Volume de revolução** (discos, girando em torno do eixo x): V = π ∫ₐᵇ [f(x)]² dx.
- **Valor médio:** f̄ = (1/(b − a)) ∫ₐᵇ f(x) dx.

**Exemplo.** Girando y = r (constante) de 0 a h, obtém-se um cilindro: V = π ∫₀ʰ r² dx = πr²h. A fórmula da escola sai da integral.
`,

  examples: `
**Exemplo 1 (soma de Riemann).** Aproxime ∫₀² x² dx com 4 retângulos pela direita.

1. Δx = 0,5; pontos 0,5; 1; 1,5; 2.
2. Alturas: 0,25 + 1 + 2,25 + 4 = 7,5.
3. Área ≈ 7,5 · 0,5 = 3,75. O valor exato é 8/3 ≈ 2,67: com mais retângulos a aproximação melhora.

**Resposta:** 3,75.

**Exemplo 2 (antiderivada).** Calcule ∫ (6x² − 4x + 5) dx.

1. 6 · x³/3 = 2x³; −4 · x²/2 = −2x²; 5x.
2. Conferência: (2x³ − 2x² + 5x)′ = 6x² − 4x + 5. ✓

**Resposta:** 2x³ − 2x² + 5x + C.

**Exemplo 3 (TFC).** Calcule ∫₀^π sen x dx.

1. F(x) = −cos x.
2. F(π) − F(0) = −(−1) − (−1) = 2.

**Resposta:** 2.

**Exemplo 4 (por partes).** Calcule ∫ x·eˣ dx.

1. u = x, dv = eˣ dx → du = dx, v = eˣ.
2. x·eˣ − ∫ eˣ dx = x·eˣ − eˣ.
3. Conferência: (x·eˣ − eˣ)′ = eˣ + x·eˣ − eˣ = x·eˣ. ✓

**Resposta:** eˣ(x − 1) + C.

**Exemplo 5 (volume).** Gire y = x/2, de 0 a 6, em torno do eixo x. Qual o volume?

1. V = π ∫₀⁶ (x/2)² dx = (π/4) ∫₀⁶ x² dx.
2. = (π/4) · 216/3 = 18π.
3. Conferência: é um cone de raio 3 e altura 6: π · 9 · 6/3 = 18π. ✓

**Resposta:** 18π.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esquecer o + C | ∫ 2x dx = x² | x² + C |
| Multiplicar pelo expoente | ∫ x³ dx = 3x⁴ | x⁴/4 + C |
| Regra da potência em 1/x | ∫ x⁻¹ dx = x⁰/0 | ln x + C (x > 0) |
| Inverter os extremos | F(a) − F(b) | F(b) − F(a) |
| Integrar produto fator a fator | ∫ x·eˣ dx = (x²/2)·eˣ | Use por partes |
| Baixo menos cima | ∫ (x² − x) dx em [0, 1] | ∫ (x − x²) dx |
| Esquecer o quadrado no volume | V = π ∫ f(x) dx | V = π ∫ f(x)² dx |
`,

  shortcut: `
**O atalho (conferir derivando).** Toda integral indefinida pode ser **conferida em segundos**: derive a resposta. Se voltar ao integrando, está certa.

- ∫ ln x dx = x ln x − x? Derivando: ln x + x · (1/x) − 1 = ln x. ✓
- ∫ e^(4x) dx = 4e^(4x)? Derivando: 16e^(4x). ✗ O certo é e^(4x)/4.

Um segundo atalho: em **integrais de funções lineares por partes** (velocidade constante em trechos, gráficos de retas), use áreas de retângulos, triângulos e trapézios em vez de antiderivadas.

**Por que funciona.** Derivar é sempre mecânico; integrar nem sempre. Usar a operação fácil para conferir a difícil evita erros de sinal e de constante.

**Quando não usar.**

- Em integrais definidas, conferir derivando não verifica os extremos: confira também F(b) − F(a).
- Com módulos e funções por partes, derive trecho a trecho.
- Algumas funções (como e^(−x²)) não têm antiderivada elementar: aí usam-se tabelas ou aproximações numéricas.
`,

  application: `
**Quanto andou o carro?** O gráfico da velocidade de um carro numa arrancada é v(t) = 3t m/s nos primeiros 10 s, e depois fica constante em 30 m/s. A distância é a área sob o gráfico:

$$
d = \\int_0^{10} 3t\\,dt + \\int_{10}^{20} 30\\,dt = \\left[\\frac{3t^2}{2}\\right]_0^{10} + 30 \\cdot 10 = 150 + 300 = 450 \\text{ m}
$$

Geometricamente: um triângulo (10 · 30/2 = 150) mais um retângulo (10 · 30 = 300). Sensores de GPS e velocímetros fazem esse cálculo o tempo todo, somando pequenos trechos para estimar a distância percorrida, com somas de Riemann.
`,

  exercises: [
    {level: 'easy', lesson: 'anti', skill: 'potencia', kind: 'direct',
      q: 'Quanto é ∫ x⁵ dx?', a: 'x⁶/6 + C',
      wrong: [['5x⁴ + C', 'Isso é a derivada.'], ['x⁶ + C', 'Divida por 6.'], ['6x⁶ + C', 'Divide-se, não se multiplica.']],
      steps: ['xⁿ⁺¹/(n + 1) = x⁶/6.']},
    {level: 'easy', lesson: 'riem', skill: 'retangulo', kind: 'direct',
      q: 'Quanto vale ∫₂⁷ 4 dx?', a: '20',
      wrong: [['28', 'A largura é 7 − 2 = 5.'], ['4', 'Multiplique pela largura.'], ['36', '4 · 5 = 20.']],
      steps: ['Retângulo 5 × 4 = 20.']},
    {level: 'easy', lesson: 'tfc', skill: 'tfc-basico', kind: 'direct',
      q: 'Quanto vale ∫₀³ 2x dx?', a: '9',
      wrong: [['6', '6 é o valor de 2x em 3.'], ['18', 'F = x²: 9 − 0.'], ['3', 'F(3) = 9.']],
      steps: ['F = x²; 9 − 0 = 9.']},
    {level: 'easy', lesson: 'anti', skill: 'especiais', kind: 'direct',
      q: 'Quanto é ∫ cos x dx?', a: 'sen x + C',
      wrong: [['−sen x + C', '(sen x)′ = cos x, sem sinal.'], ['−cos x + C', 'Essa é ∫ sen x dx.'], ['cos x + C', 'cos x não é antiderivada de si mesmo.']],
      steps: ['(sen x)′ = cos x.']},
    {level: 'easy', lesson: 'riem', skill: 'significado', kind: 'concept',
      q: 'Se r(t) é a vazão de um rio (m³/s), o que é ∫₀⁶⁰ r(t) dt?', a: 'O volume de água que passou em 60 s',
      wrong: [['A vazão no instante 60', 'Isso é r(60).'], ['A variação da vazão', 'Seria r(60) − r(0).'], ['A vazão média', 'A média é a integral dividida por 60.']],
      steps: ['Integral de uma taxa = total acumulado.']},
    {level: 'easy', lesson: 'anti', skill: 'constante', kind: 'concept',
      q: 'Qual destas é uma antiderivada de 2x?', a: 'x² + 7',
      wrong: [['2', '2 é a derivada de 2x.'], ['2x²', '(2x²)′ = 4x.'], ['x²/2', '(x²/2)′ = x.']],
      steps: ['(x² + 7)′ = 2x.']},
    {level: 'easy', lesson: 'apl', skill: 'media', kind: 'direct',
      q: 'Qual é o valor médio de f(x) = 3 em [0, 10]?', a: '3',
      wrong: [['30', '30 é a integral; divida por 10.'], ['0,3', '(1/10) · 30 = 3.'], ['10', '10 é a largura.']],
      steps: ['Função constante: média = 3.']},
    {level: 'easy', lesson: 'tec', skill: 'escolher', kind: 'concept',
      q: 'Qual técnica serve para ∫ x·cos x dx?', a: 'Integração por partes',
      wrong: [['Substituição com u = cos x', 'Não aparece a derivada de cos x (−sen x).'], ['Regra da potência', 'Há um produto de funções diferentes.'], ['Não tem primitiva', 'Tem: x sen x + cos x + C.']],
      steps: ['Produto de polinômio por cosseno: partes, com u = x.']},
    {level: 'medium', lesson: 'anti', skill: 'polinomio', kind: 'direct',
      q: 'Quanto é ∫ (3x² + 4x − 1) dx?', a: 'x³ + 2x² − x + C',
      wrong: [['6x + 4 + C', 'Isso é derivar.'], ['3x³ + 4x² − x + C', 'Divida pelos novos expoentes.'], ['x³ + 2x² + C', 'Falta integrar −1.']],
      steps: ['x³ + 2x² − x + C.']},
    {level: 'medium', lesson: 'tfc', skill: 'polinomio-def', kind: 'direct',
      q: 'Quanto vale ∫₁² (6x² − 2x) dx?', a: '11',
      wrong: [['14', 'F(2) − F(1) = (16 − 4) − (2 − 1) = 11.'], ['12', '12 é F(2); subtraia F(1) = 1.'], ['20', 'F = 2x³ − x².']],
      steps: ['F = 2x³ − x².', 'F(2) = 12; F(1) = 1.', '12 − 1 = 11.']},
    {level: 'medium', lesson: 'tec', skill: 'substituicao', kind: 'direct',
      q: 'Quanto é ∫ 3x²(x³ + 5)⁶ dx?', a: '(x³ + 5)⁷/7 + C',
      wrong: [['(x³ + 5)⁷ + C', 'Divida por 7.'], ['6(x³ + 5)⁵ · 3x² + C', 'Isso deriva.'], ['x³(x³ + 5)⁷/7 + C', 'O 3x² dx vira du.']],
      steps: ['u = x³ + 5, du = 3x² dx.', '∫ u⁶ du = u⁷/7.']},
    {level: 'medium', lesson: 'tec', skill: 'ajuste', kind: 'direct',
      q: 'Quanto é ∫ sen(5x) dx?', a: '−cos(5x)/5 + C',
      wrong: [['cos(5x)/5 + C', 'A antiderivada do seno é −cos.'], ['−5cos(5x) + C', 'Divide-se por 5.'], ['−cos(5x) + C', 'Falta dividir por 5.']],
      steps: ['u = 5x, du = 5 dx.', '(1/5)∫ sen u du = −cos(5x)/5.']},
    {level: 'medium', lesson: 'apl', skill: 'area-entre', kind: 'direct',
      q: 'Qual é a área entre y = x e y = x², de 0 a 1?', a: '1/6',
      wrong: [['1/2', 'Subtraia ∫ x² dx.'], ['−1/6', 'É cima menos baixo: x − x².'], ['5/6', '1/2 − 1/3, não soma.']],
      steps: ['∫₀¹ (x − x²) dx = 1/6.']},
    {level: 'medium', lesson: 'riem', skill: 'riemann', kind: 'multi-step',
      q: 'Aproxime ∫₀⁴ x dx com 4 retângulos pela esquerda.', a: '6',
      wrong: [['8', '8 é o valor exato; pela esquerda as alturas são 0, 1, 2, 3.'], ['10', 'Pela direita daria 1 + 2 + 3 + 4 = 10.'], ['4', 'Some as alturas: 0 + 1 + 2 + 3 = 6.']],
      steps: ['Δx = 1; alturas 0, 1, 2, 3.', 'Soma 6.']},
    {level: 'medium', lesson: 'apl', skill: 'volume', kind: 'multi-step',
      q: 'Girando y = √x, de 0 a 2, em torno do eixo x, qual é o volume?', a: '2π',
      wrong: [['4π', 'π ∫₀² x dx = π · 2.'], ['π', '[x²/2]₀² = 2.'], ['√2·π', 'Eleve √x ao quadrado.']],
      steps: ['V = π ∫₀² x dx = π · 4/2 = 2π.']},
    {level: 'hard', lesson: 'tec', skill: 'partes', kind: 'multi-step',
      q: 'Quanto é ∫ x·cos x dx?', a: 'x sen x + cos x + C',
      wrong: [['x sen x − cos x + C', '−∫ sen x dx = +cos x.'], ['(x²/2) sen x + C', 'Não se integra fator por fator.'], ['−x sen x + C', 'u = x, v = sen x: x sen x − ∫ sen x dx.']],
      steps: ['u = x, dv = cos x dx → v = sen x.', 'x sen x − ∫ sen x dx = x sen x + cos x + C.']},
    {level: 'hard', lesson: 'apl', skill: 'intersecao', kind: 'multi-step',
      q: 'Qual é a área da região entre a parábola y = 4 − x² e o eixo x?', a: '32/3',
      wrong: [['16/3', 'Os limites são −2 e 2.'], ['16', 'Subtraia ∫ x² dx = 16/3.'], ['8', '16 − 16/3 = 32/3.']],
      steps: ['Raízes: ±2.', '∫₋₂² (4 − x²) dx = 16 − 16/3 = 32/3.']},
    {level: 'hard', lesson: 'apl', skill: 'distancia', kind: 'context',
      q: 'Um carro tem v(t) = 3t m/s nos primeiros 10 s e depois 30 m/s constante. Que distância percorre em 20 s?', a: '450 m',
      wrong: [['600 m', 'Nos 10 s iniciais ele não estava a 30 m/s.'], ['300 m', 'Falta o trecho inicial (150 m).'], ['150 m', 'Falta o trecho a 30 m/s (300 m).']],
      steps: ['∫₀¹⁰ 3t dt = 150.', '30 · 10 = 300.', 'Total 450 m.']},
    {level: 'hard', lesson: 'tfc', skill: 'ln', kind: 'multi-step',
      q: 'Quanto vale ∫₁^e (1/x) dx?', a: '1',
      wrong: [['e − 1', 'A antiderivada de 1/x é ln x, não x.'], ['0', 'ln e − ln 1 = 1 − 0.'], ['1/e', 'ln e = 1.']],
      steps: ['F = ln x.', 'ln e − ln 1 = 1.']},
    {level: 'hard', lesson: 'tec', skill: 'partes-ln', kind: 'multi-step',
      q: 'Quanto é ∫ ln x dx?', a: 'x ln x − x + C',
      wrong: [['1/x + C', 'Isso é derivar.'], ['x ln x + C', 'Falta subtrair x.'], ['(ln x)²/2 + C', 'Essa é ∫ (ln x)/x dx.']],
      steps: ['u = ln x, dv = dx.', 'x ln x − ∫ 1 dx = x ln x − x.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'riem', skill: 'area-grafico', kind: 'context',
      q: 'Uma caixa-d’água recebe água a 20 L/min durante 15 min e depois a 10 L/min durante 30 min. Quantos litros recebeu no total?', a: '600 L',
      wrong: [['450 L', '20 · 15 + 10 · 30 = 300 + 300.'], ['300 L', 'Falta um dos trechos.'], ['1 350 L', 'Não se multiplica 30 · 45.'], ['900 L', '20 · 45 superestima o segundo trecho.']],
      steps: ['300 + 300 = 600 L.']},
    {style: 'vestibular', lesson: 'tfc', skill: 'tfc', kind: 'direct',
      q: 'O valor de ∫₀² (x³ − x) dx é:', a: '2',
      wrong: [['4', 'Falta subtrair x²/2 em 2 = 2.'], ['6', 'F = x⁴/4 − x²/2: 4 − 2.'], ['0', 'F(2) = 2.'], ['−2', 'A ordem é F(2) − F(0).']],
      steps: ['F = x⁴/4 − x²/2.', 'F(2) = 4 − 2 = 2.']},
    {style: 'vestibular', lesson: 'apl', skill: 'area-entre', kind: 'multi-step',
      q: 'A área da região limitada por y = x² e y = 2x é:', a: '4/3',
      wrong: [['4', '∫₀² 2x dx = 4; subtraia ∫₀² x² dx = 8/3.'], ['8/3', 'Isso é só a área sob a parábola.'], ['2/3', '4 − 8/3 = 4/3.'], ['16/3', 'Subtraia, não some.']],
      steps: ['x² = 2x → x = 0 ou 2.', '∫₀² (2x − x²) dx = 4 − 8/3 = 4/3.']},
    {style: 'concurso', lesson: 'tec', skill: 'substituicao', kind: 'direct',
      q: 'Uma primitiva de f(x) = 2x·e^(x²) é:', a: 'e^(x²)',
      wrong: [['2e^(x²)', '(2e^(x²))′ = 4x·e^(x²).'], ['x²·e^(x²)', 'Use u = x².'], ['e^(2x)', 'A derivada é 2e^(2x).'], ['2x·e^(x²)', 'Essa é a própria função.']],
      steps: ['u = x², du = 2x dx.', '∫ eᵘ du = e^(x²).']},
    {style: 'faculdade', lesson: 'tfc', skill: 'tfc-interpretacao', kind: 'interpretation',
      q: 'Se A(x) = ∫₀ˣ f(t) dt, com f contínua, o que é A′(x)?', a: 'f(x)',
      wrong: [['F(x) − F(0)', 'Isso é o próprio A(x).'], ['f′(x)', 'Derivar a área acumulada devolve f, não f′.'], ['0', 'A área acumulada varia com x.'], ['f(x) − f(0)', 'A derivada é f(x).']],
      steps: ['Teorema fundamental, 1ª parte: d/dx ∫₀ˣ f(t) dt = f(x).']},
  ],

  summary: `
- **Integral definida:** limite das somas Σ f(xᵢ)Δx; área com sinal; total acumulado de uma taxa.
- **Antiderivada:** F′ = f; ∫ f dx = F + C.
- **Tabela:** xⁿ → xⁿ⁺¹/(n + 1); 1/x → ln|x|; eˣ → eˣ; cos → sen; sen → −cos.
- **TFC:** ∫ₐᵇ f dx = F(b) − F(a). Derivar e integrar são inversas.
- **Substituição:** u = g(x), du = g′(x) dx. **Partes:** ∫ u dv = uv − ∫ v du.
- **Área entre curvas:** ∫ (cima − baixo). **Volume:** π ∫ f². **Média:** (1/(b − a)) ∫ f.
`,

  cards: [
    ['Integral definida', 'Limite das somas de Riemann; área com sinal.'],
    ['∫ xⁿ dx', 'xⁿ⁺¹/(n + 1) + C (n ≠ −1).'],
    ['∫ 1/x dx', 'ln|x| + C.'],
    ['∫ sen x dx', '−cos x + C.'],
    ['Teorema fundamental', '∫ₐᵇ f dx = F(b) − F(a).'],
    ['Integral de uma taxa', 'Total acumulado.'],
    ['Substituição', 'u = g(x), du = g′(x) dx.'],
    ['Por partes', '∫ u dv = uv − ∫ v du.'],
    ['Área entre curvas', '∫ (cima − baixo) dx.'],
    ['Volume por discos', 'π ∫ f(x)² dx.'],
  ],

  minitest: [
    {lesson: 'anti', skill: 'potencia', kind: 'direct', q: 'Quanto é ∫ 4x³ dx?', a: 'x⁴ + C',
      wrong: [['12x² + C', 'Isso é derivar.'], ['4x⁴ + C', 'Divida por 4.'], ['x⁴/4 + C', '4 · x⁴/4 = x⁴.'], ['4x⁴/3 + C', 'O novo expoente é 4.']],
      steps: ['4 · x⁴/4 = x⁴.']},
    {lesson: 'tfc', skill: 'tfc', kind: 'direct', q: 'Quanto vale ∫₀¹ 3x² dx?', a: '1',
      wrong: [['3', 'F = x³: 1 − 0.'], ['6', '6 é a derivada de 3x² em 1.'], ['1/3', '∫ 3x² dx = x³.'], ['0', 'F(1) = 1.']],
      steps: ['[x³]₀¹ = 1.']},
    {lesson: 'riem', skill: 'significado', kind: 'concept', q: 'A integral de uma velocidade num intervalo de tempo dá:', a: 'o deslocamento nesse intervalo',
      wrong: [['a aceleração', 'Aceleração é a derivada.'], ['a velocidade final', 'Isso é v no fim.'], ['o tempo', 'O tempo é o intervalo.'], ['a velocidade média', 'A média divide pelo tempo.']],
      steps: ['Integral de uma taxa = total acumulado.']},
    {lesson: 'tec', skill: 'ajuste', kind: 'direct', q: 'Quanto é ∫ e^(2x) dx?', a: 'e^(2x)/2 + C',
      wrong: [['2e^(2x) + C', 'Isso é derivar.'], ['e^(2x) + C', 'Divida por 2.'], ['e^(2x + 1)/(2x + 1) + C', 'Regra da potência não vale aqui.'], ['2x·e^(2x) + C', 'Use u = 2x.']],
      steps: ['u = 2x: (1/2)eᵘ.']},
    {lesson: 'apl', skill: 'area-entre', kind: 'direct', q: 'Qual é a área entre y = 2 e y = x², de 0 a 1?', a: '5/3',
      wrong: [['2', 'Subtraia ∫₀¹ x² dx = 1/3.'], ['1/3', 'Isso é a área sob x².'], ['7/3', '2 − 1/3, não soma.'], ['1', '2 − 1/3 = 5/3.']],
      steps: ['∫₀¹ (2 − x²) dx = 2 − 1/3 = 5/3.']},
  ],
  review: 'questão 1 → seção 2.2; questão 2 → seção 2.3; questão 3 → seção 2.1; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
