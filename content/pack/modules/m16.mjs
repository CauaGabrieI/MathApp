// Pack de Matemática · Módulo 16 · Funções exponencial e logarítmica
export default {
  number: 16, id: 'math.m11', title: 'Funções exponencial e logarítmica', level: 'Nível 3 · Médio',
  lessons: {cresc: 'math.m11.t01', fexp: 'math.m11.t02', eqexp: 'math.m11.t03', log: 'math.m11.t04', prop: 'math.m11.t05', flog: 'math.m11.t06', escal: 'math.m11.t07', apl: 'math.m11.t08',
    linexp: 'math.m22.t07', nlin: 'math.m22.t06', compm: 'math.m22.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- reconhecer crescimento e decaimento exponencial e diferenciá-los do crescimento linear;
- trabalhar com a função exponencial f(x) = aˣ e resolver equações exponenciais;
- entender o logaritmo como "o expoente que falta" e usar suas propriedades;
- trabalhar com a função logarítmica e com escalas logarítmicas (pH, decibéis, Richter);
- modelar juros compostos, populações, meia-vida e escolher entre modelos lineares e exponenciais.

**Pré-requisitos.** Módulo 5 (potências e raízes), módulo 6 (porcentagem e fator multiplicador) e módulo 15 (funções).

**Por que importa.**

- **Escola:** aparece em biologia (bactérias), química (pH, meia-vida) e física (som).
- **ENEM:** crescimento de populações, depreciação, juros compostos, meia-vida de medicamentos e escalas logarítmicas são frequentes.
- **Vestibular:** equações exponenciais e propriedades dos logaritmos estão em toda prova.
- **Concurso:** juros compostos com logaritmos para achar o tempo.
- **Faculdade:** modelos de crescimento, a constante e, complexidade de algoritmos (log n) e escalas em engenharia.
`,

  theory: `
## 2.1 Crescimento linear × exponencial

- **Linear:** soma-se sempre a **mesma quantidade** a cada passo (taxa constante). Ex.: ganhar R$ 100 por mês.
- **Exponencial:** multiplica-se sempre pelo **mesmo fator** a cada passo. Ex.: uma população que cresce 10% ao ano é multiplicada por 1,1 a cada ano.

Começando em 1 000: linear com +100 por ano dá 1 100, 1 200, 1 300…; exponencial com × 1,1 dá 1 100, 1 210, 1 331… No começo parecem iguais, mas a exponencial sempre acaba ultrapassando qualquer crescimento linear.

**Decaimento exponencial:** fator entre 0 e 1. Um carro que perde 15% do valor por ano é multiplicado por 0,85 a cada ano.

**Meia-vida:** tempo para a quantidade cair à metade. Depois de n meias-vidas, sobra (1/2)ⁿ do inicial.

## 2.2 Função exponencial

$$
f(x) = a^x, \\quad a > 0, \\ a \\neq 1
$$

- Se a > 1, é **crescente**; se 0 < a < 1, é **decrescente**.
- Passa sempre por (0, 1), porque a⁰ = 1.
- É sempre **positiva**: o gráfico nunca toca o eixo x.

Modelo geral: Q(t) = Q₀ · fatorᵗ, com Q₀ o valor inicial.

**Equações exponenciais:** escreva os dois lados como potências de **mesma base** e iguale os expoentes.

$$
2^{x+1} = 32 = 2^5 \\;\\Rightarrow\\; x + 1 = 5 \\;\\Rightarrow\\; x = 4
$$

**Por que pode igualar os expoentes.** A função aˣ é crescente (ou decrescente) e, portanto, nunca repete valores: se aᵐ = aⁿ, então m = n.

## 2.3 Logaritmo

O logaritmo responde: **"a que expoente devo elevar a base para obter o número?"**

$$
\\log_a b = x \\iff a^x = b \\qquad (a > 0,\\ a \\neq 1,\\ b > 0)
$$

- log₂ 8 = 3, porque 2³ = 8.
- log 1 000 = 3 (base 10 quando não se escreve a base).
- log_a 1 = 0 e log_a a = 1.
- Não existe log de zero nem de número negativo.

**Propriedades:**

$$
\\log_a (b \\cdot c) = \\log_a b + \\log_a c \\qquad \\log_a \\frac{b}{c} = \\log_a b - \\log_a c \\qquad \\log_a b^n = n \\log_a b
$$

**Mudança de base:**

$$
\\log_a b = \\frac{\\log b}{\\log a}
$$

**Por que o log do produto é a soma.** Se b = aᵐ e c = aⁿ, então bc = aᵐ⁺ⁿ. Os logaritmos são expoentes, e multiplicar potências de mesma base é somar expoentes.

Valores úteis: log 2 ≈ 0,301; log 3 ≈ 0,477; log 5 ≈ 0,699.

## 2.4 Função logarítmica e escalas

f(x) = log_a x é a **inversa** da exponencial: o gráfico é o reflexo de aˣ em relação à reta y = x. Domínio: x > 0. Passa por (1, 0). Cresce cada vez mais devagar.

**Escalas logarítmicas** comprimem números enormes:

- **pH** = −log[H⁺]: pH 3 é 10 vezes mais ácido que pH 4.
- **Decibéis:** cada +10 dB multiplica a intensidade do som por 10.
- **Richter:** cada ponto a mais corresponde a 10 vezes mais amplitude de onda.

## 2.5 Aplicações

**Juros compostos:** M = C(1 + i)ᵗ. Para achar o tempo, aplique log:

$$
(1{,}1)^t = 2 \\;\\Rightarrow\\; t = \\frac{\\log 2}{\\log 1{,}1} \\approx \\frac{0{,}301}{0{,}0414} \\approx 7{,}3
$$

Um capital a 10% ao mês dobra em pouco mais de 7 meses.

**Escolher o modelo:** olhe a tabela. Diferenças constantes → linear; **razões** constantes → exponencial; nem uma nem outra → outro modelo (quadrático, por exemplo).

**Composição de modelos:** às vezes um modelo alimenta outro, como uma população exponencial P(t) que determina o consumo de água C(P) = 0,15 · P.
`,

  examples: `
**Exemplo 1 (equação exponencial).** Resolva 9ˣ = 27.

1. 9 = 3² e 27 = 3³: (3²)ˣ = 3³ → 3²ˣ = 3³.
2. 2x = 3.
3. x = 3/2.

**Resposta:** x = 1,5.

**Exemplo 2 (meia-vida).** Um medicamento tem meia-vida de 6 horas. Uma pessoa toma 400 mg. Quanto resta no organismo após 24 horas?

1. 24 h = 4 meias-vidas.
2. 400 · (1/2)⁴ = 400 ÷ 16.
3. = 25 mg.

**Resposta:** 25 mg.

**Exemplo 3 (propriedades).** Sendo log 2 ≈ 0,301 e log 3 ≈ 0,477, calcule log 72.

1. 72 = 8 · 9 = 2³ · 3².
2. log 72 = 3 log 2 + 2 log 3.
3. = 0,903 + 0,954 = 1,857.

**Resposta:** log 72 ≈ 1,857.

**Exemplo 4 (tempo com log).** Uma cidade tem 50 000 habitantes e cresce 4% ao ano. Em quantos anos chega a 100 000? (log 2 ≈ 0,301; log 1,04 ≈ 0,017.)

1. 50 000 · 1,04ᵗ = 100 000 → 1,04ᵗ = 2.
2. t = log 2 / log 1,04 ≈ 0,301 / 0,017.
3. t ≈ 17,7.

**Resposta:** cerca de 18 anos.

**Exemplo 5 (escala).** Um terremoto de magnitude 7 tem quantas vezes a amplitude de um de magnitude 5?

1. Cada ponto multiplica a amplitude por 10.
2. 7 − 5 = 2 pontos: 10² = 100.

**Resposta:** 100 vezes.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Achar que exponencial soma | +10% ao ano em 2 anos = +20% | 1,1² = 1,21: +21% |
| Igualar expoentes com bases diferentes | 2ˣ = 3² → x = 2 | Só com bases iguais; use log |
| log da soma | log(2 + 3) = log 2 + log 3 | log(2 · 3) = log 2 + log 3; a soma não tem regra |
| Tirar o expoente errado | log 5² = (log 5)² | log 5² = 2 log 5 |
| log de zero ou negativo | log 0 = 0 | Não existe |
| log_a 1 = 1 | log 1 = 1 | log 1 = 0 (a⁰ = 1) |
| Ler pH como escala linear | pH 3 é "um pouco" mais ácido que pH 4 | É 10 vezes mais ácido |
| Dividir logs como números | log 8 / log 2 = log 4 | log 8 / log 2 = 3 (mudança de base) |
`,

  shortcut: `
**O atalho (regra do 70).** Para saber em quanto tempo algo **dobra** com crescimento de i% por período, divida 70 por i.

- 7% ao ano → dobra em cerca de 70/7 = 10 anos.
- 2% ao mês → dobra em cerca de 35 meses.
- Inflação de 5% ao ano → os preços dobram em cerca de 14 anos.

**Por que funciona.** O tempo exato é t = ln 2 / ln(1 + i). Para i pequeno, ln(1 + i) ≈ i e ln 2 ≈ 0,693. Então t ≈ 0,693/i ≈ 70/(i em %).

**Quando não usar.**

- Para taxas altas (acima de uns 15%), o erro cresce: a 50% por período, a regra dá 1,4, mas o valor exato é 1,7.
- Quando a pergunta pede triplicar ou outro fator (para triplicar, use 110/i, pois ln 3 ≈ 1,10).
- Em provas com log dado, faça a conta exata.
`,

  application: `
**Quanto tempo o remédio age.** Um antibiótico tem meia-vida de 8 horas e só faz efeito acima de 50 mg no organismo. Uma dose de 400 mg é tomada às 8 h. Quando é preciso tomar a próxima?

$$
400 \\cdot \\left(\\frac{1}{2}\\right)^{t/8} = 50 \\;\\Rightarrow\\; \\left(\\frac{1}{2}\\right)^{t/8} = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3 \\;\\Rightarrow\\; t = 24
$$

São 24 horas: 400 → 200 → 100 → 50 a cada 8 h. Por isso alguns remédios são tomados "de 8 em 8 horas" e com doses diferentes: a próxima dose entra antes de a quantidade cair abaixo do nível eficaz. O mesmo modelo serve para a cafeína (meia-vida de 5 a 6 horas), para o carbono-14 na datação de fósseis e para o resfriamento de uma xícara de café.
`,

  exercises: [
    {level: 'easy', lesson: 'eqexp', skill: 'equacao-exponencial', kind: 'direct',
      q: 'Resolva 2ˣ = 32.', a: 'x = 5',
      wrong: [['x = 16', '32 ÷ 2 = 16 não resolve a potência: 2⁵ = 32.'], ['x = 6', '2⁶ = 64.'], ['x = 4', '2⁴ = 16.']],
      steps: ['32 = 2⁵.', 'x = 5.']},
    {level: 'easy', lesson: 'log', skill: 'definicao-log', kind: 'direct',
      q: 'Quanto vale log₂ 8?', a: '3',
      wrong: [['4', '8 ÷ 2 = 4 não é o logaritmo.'], ['16', '16 = 2 · 8 não tem relação.'], ['1/3', 'O logaritmo é o expoente: 2³ = 8.']],
      steps: ['2³ = 8.', 'log₂ 8 = 3.']},
    {level: 'easy', lesson: 'log', skill: 'log-base10', kind: 'direct',
      q: 'Quanto vale log 0,01?', a: '−2',
      wrong: [['2', '10² = 100; 0,01 = 10⁻².'], ['−0,01', 'O logaritmo é o expoente, não o número.'], ['0', 'log 1 = 0; log 0,01 é negativo.']],
      steps: ['0,01 = 10⁻².', 'log 0,01 = −2.']},
    {level: 'easy', lesson: 'fexp', skill: 'exponencial-crescente', kind: 'concept',
      q: 'Qual das funções é decrescente?', a: 'f(x) = (0,5)ˣ',
      wrong: [['f(x) = 2ˣ', 'Base maior que 1: crescente.'], ['f(x) = 1,1ˣ', 'Base 1,1 > 1: crescente.'], ['f(x) = 10ˣ', 'Base 10 > 1: crescente.']],
      steps: ['Base entre 0 e 1 → decrescente.']},
    {level: 'easy', lesson: 'cresc', skill: 'linear-ou-exponencial', kind: 'interpretation',
      q: 'A tabela 3, 6, 12, 24, 48 mostra um crescimento:', a: 'exponencial, com fator 2',
      wrong: [['linear, com taxa 3', 'As diferenças (3, 6, 12, 24) não são constantes.'], ['linear, com taxa 2', 'É a razão que é 2, não a diferença.'], ['quadrático', 'As razões constantes indicam exponencial.']],
      steps: ['Razões: 6/3 = 12/6 = 2.', 'Fator constante → exponencial.']},
    {level: 'easy', lesson: 'prop', skill: 'log-1', kind: 'concept',
      q: 'Para qualquer base válida, quanto vale log_a 1?', a: '0',
      wrong: [['1', 'log_a a = 1; log_a 1 = 0.'], ['a', 'a¹ = a, mas o pedido é log de 1.'], ['não existe', 'a⁰ = 1, então existe e vale 0.']],
      steps: ['a⁰ = 1.', 'log_a 1 = 0.']},
    {level: 'easy', lesson: 'escal', skill: 'escala-ph', kind: 'interpretation',
      q: 'Uma solução de pH 3 é quantas vezes mais ácida que uma de pH 5?', a: '100 vezes',
      wrong: [['2 vezes', 'A escala é logarítmica: cada unidade vale 10 vezes.'], ['20 vezes', '2 unidades = 10 · 10 = 100.'], ['1,67 vez', '5/3 não tem relação com a escala.']],
      steps: ['Diferença de 2 unidades de pH.', '10² = 100.']},
    {level: 'easy', lesson: 'cresc', skill: 'meia-vida', kind: 'context',
      q: 'Um medicamento tem meia-vida de 6 horas. Uma pessoa tomou 400 mg. Quanto resta após 24 horas?', a: '25 mg',
      wrong: [['100 mg', '24 h são 4 meias-vidas, não 2.'], ['0 mg', 'A quantidade cai à metade a cada período, sem zerar.'], ['50 mg', '400 → 200 → 100 → 50 → 25.']],
      steps: ['24 ÷ 6 = 4 meias-vidas.', '400 ÷ 2⁴ = 25 mg.']},
    {level: 'medium', lesson: 'eqexp', skill: 'equacao-exponencial', kind: 'direct',
      q: 'Resolva 9ˣ = 27.', a: 'x = 3/2',
      wrong: [['x = 3', '9³ é muito maior que 27.'], ['x = 2/3', '(3²)ˣ = 3³ → 2x = 3.'], ['x = 18', '27 − 9 não resolve a potência.']],
      steps: ['3²ˣ = 3³.', '2x = 3 → x = 3/2.']},
    {level: 'medium', lesson: 'prop', skill: 'propriedades-log', kind: 'multi-step',
      q: 'Sendo log 2 ≈ 0,301 e log 3 ≈ 0,477, quanto vale log 72?', a: '≈ 1,857',
      wrong: [['≈ 0,778', '0,778 = log 6 (log 2 + log 3).'], ['≈ 2,033', 'Os expoentes foram trocados: 72 = 2³ · 3², não 2² · 3³.'], ['≈ 0,954', '0,954 = 2 log 3; faltou somar 3 log 2.']],
      steps: ['72 = 2³ · 3².', '3 · 0,301 + 2 · 0,477 = 0,903 + 0,954 = 1,857.']},
    {level: 'medium', lesson: 'prop', skill: 'mudanca-base', kind: 'direct',
      q: 'Quanto vale log 8 / log 2?', a: '3',
      wrong: [['log 4', 'Divisão de logs não é log da divisão; é mudança de base.'], ['4', 'log 8/log 2 = log₂ 8 = 3.'], ['log 6', 'Subtrair não se aplica aqui.']],
      steps: ['log 8 / log 2 = log₂ 8.', '= 3.']},
    {level: 'medium', lesson: 'apl', skill: 'juros-compostos', kind: 'context',
      q: 'R$ 1 000 aplicados a 10% ao ano, em juros compostos, rendem quanto em 3 anos (montante)?', a: 'R$ 1 331',
      wrong: [['R$ 1 300', 'Isso é juros simples.'], ['R$ 1 030', '10% ao ano não é 1% ao ano.'], ['R$ 3 000', 'Multiplicar pelo número de anos não é juros.']],
      steps: ['M = 1 000 · 1,1³.', '1,1³ = 1,331 → M = 1 331.']},
    {level: 'medium', lesson: 'flog', skill: 'dominio-log', kind: 'direct',
      q: 'Qual é o domínio de f(x) = log(x − 4)?', a: 'x > 4',
      wrong: [['x ≥ 4', 'log 0 não existe.'], ['x > 0', 'Quem precisa ser positivo é x − 4.'], ['todos os reais', 'O logaritmando deve ser positivo.']],
      steps: ['x − 4 > 0.', 'x > 4.']},
    {level: 'medium', lesson: 'escal', skill: 'decibeis', kind: 'interpretation',
      q: 'Um som de 80 dB tem intensidade quantas vezes maior que um de 50 dB?', a: '1 000 vezes',
      wrong: [['30 vezes', 'Cada 10 dB multiplica por 10: 30 dB → 10³.'], ['1,6 vez', '80/50 não tem relação com a escala.'], ['3 vezes', 'São 3 degraus de 10 dB, cada um vale × 10.']],
      steps: ['80 − 50 = 30 dB = 3 degraus.', '10³ = 1 000.']},
    {level: 'medium', lesson: 'linexp', skill: 'comparar-crescimentos', kind: 'interpretation',
      q: 'Uma cidade A ganha 1 000 habitantes por ano; uma cidade B cresce 5% ao ano. As duas têm hoje 20 000 habitantes. Qual afirmação é correta?', a: 'No primeiro ano crescem igual, mas depois B cresce cada vez mais',
      wrong: [['A sempre cresce mais, porque 1 000 é fixo', '5% de uma população maior é cada vez mais de 1 000.'], ['As duas crescem sempre igual', 'Só no primeiro ano: 5% de 20 000 = 1 000.'], ['B cresce menos, porque 5% é pouco', 'Porcentagem sobre um valor que cresce gera crescimento acelerado.']],
      steps: ['Ano 1: A +1 000; B +5% de 20 000 = +1 000.', 'Ano 2: A +1 000; B +5% de 21 000 = +1 050.']},
    {level: 'hard', lesson: 'apl', skill: 'tempo-log', kind: 'multi-step',
      q: 'Uma cidade de 50 000 habitantes cresce 4% ao ano. Em quantos anos, aproximadamente, chega a 100 000? (log 2 ≈ 0,301; log 1,04 ≈ 0,017.)', a: 'cerca de 18 anos',
      wrong: [['25 anos', '25 anos seria crescimento linear de 4% de 50 000 por ano (juros simples).'], ['cerca de 8 anos', 'Confira: 0,301/0,017 ≈ 17,7.'], ['50 anos', 'O crescimento composto é mais rápido que isso.']],
      steps: ['1,04ᵗ = 2.', 't = log 2 / log 1,04 ≈ 17,7.']},
    {level: 'hard', lesson: 'eqexp', skill: 'equacao-exponencial-substituicao', kind: 'multi-step',
      q: 'Resolva 4ˣ − 6 · 2ˣ + 8 = 0.', a: 'x = 1 ou x = 2',
      wrong: [['x = 2 ou x = 4', '2 e 4 são os valores de y = 2ˣ; volte para x.'], ['x = 1', 'Faltou a outra solução: 2ˣ = 4 → x = 2.'], ['x = −1 ou x = −2', 'Os valores de 2ˣ são positivos, e os expoentes também.']],
      steps: ['y = 2ˣ: y² − 6y + 8 = 0 → y = 2 ou 4.', '2ˣ = 2 → x = 1; 2ˣ = 4 → x = 2.']},
    {level: 'hard', lesson: 'prop', skill: 'equacao-log', kind: 'multi-step',
      q: 'Resolva log₂ x + log₂(x − 2) = 3.', a: 'x = 4',
      wrong: [['x = −2', 'log de número negativo não existe.'], ['x = 4 ou x = −2', 'x = −2 não está no domínio.'], ['x = 5', 'log₂ 5 + log₂ 3 = log₂ 15 ≠ 3.']],
      steps: ['log₂[x(x − 2)] = 3 → x² − 2x = 8.', 'x = 4 ou x = −2; só x = 4 tem x > 2.']},
    {level: 'hard', lesson: 'nlin', skill: 'escolher-modelo', kind: 'interpretation',
      q: 'Uma tabela mostra x = 0, 1, 2, 3 e y = 5, 8, 13, 20. Qual modelo é mais adequado?', a: 'quadrático, porque as segundas diferenças são constantes',
      wrong: [['linear, porque y sempre cresce', 'As diferenças (3, 5, 7) não são constantes.'], ['exponencial, porque cresce cada vez mais', 'As razões (1,6; 1,625; 1,54) não são constantes.'], ['exponencial de fator 2', '5 · 2 = 10, não 8.']],
      steps: ['Diferenças: 3, 5, 7. Segundas diferenças: 2, 2.', 'Segunda diferença constante → quadrático (y = x² + 2x + 5).']},
    {level: 'hard', lesson: 'compm', skill: 'composicao-modelos', kind: 'context',
      q: 'A população de uma cidade é P(t) = 10 000 · 1,02ᵗ (t em anos) e o consumo diário de água é C = 0,15 · P (m³). Qual é o consumo daqui a 2 anos?', a: '1 560,6 m³',
      wrong: [['1 500 m³', 'Esse é o consumo de hoje (t = 0).'], ['1 560 m³', '1,02² = 1,0404, não 1,04.'], ['10 404 m³', '10 404 é a população; falta multiplicar por 0,15.']],
      steps: ['P(2) = 10 000 · 1,0404 = 10 404.', 'C = 0,15 · 10 404 = 1 560,6 m³.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'cresc', skill: 'depreciacao', kind: 'context',
      q: 'Um carro de R$ 60 000 perde 20% do valor a cada ano. Qual será o valor após 2 anos?', a: 'R$ 38 400',
      wrong: [['R$ 36 000', 'Isso tira 40% de uma vez; a perda é sobre o valor do ano anterior.'], ['R$ 48 000', 'Esse é o valor após 1 ano.'], ['R$ 24 000', 'Isso é 60% de perda.'], ['R$ 40 000', 'O fator anual é 0,8: 60 000 · 0,64.']],
      steps: ['Fator 0,8 por ano.', '60 000 · 0,8² = 60 000 · 0,64 = 38 400.']},
    {style: 'vestibular', lesson: 'prop', skill: 'propriedades-log', kind: 'direct',
      q: 'Se log a = 2 e log b = 3, então log(a²/b) vale:', a: '1',
      wrong: [['4/3', 'log(a²/b) = 2 log a − log b, não (2 log a)/log b.'], ['−1', '2 · 2 − 3 = 1.'], ['7', 'A divisão vira subtração, não soma.'], ['1/3', 'Divisão de logaritmos não é a propriedade.']],
      steps: ['log(a²/b) = 2 log a − log b.', '= 4 − 3 = 1.']},
    {style: 'concurso', lesson: 'apl', skill: 'tempo-log', kind: 'multi-step',
      q: 'Um capital aplicado a juros compostos de 25% ao ano é multiplicado por 4 em quantos anos, aproximadamente? (log 2 ≈ 0,30; log 1,25 ≈ 0,10.)', a: '6 anos',
      wrong: [['12 anos', 'Isso dobra a resposta: log 4 / log 1,25 = 0,60 / 0,10.'], ['16 anos', '4 ÷ 0,25 é um raciocínio linear.'], ['3 anos', 'Em 3 anos o capital só dobra (0,30/0,10).'], ['4 anos', '1,25⁴ ≈ 2,44, longe de 4.']],
      steps: ['1,25ᵗ = 4 → t = log 4 / log 1,25.', 'log 4 = 2 log 2 = 0,60; t = 0,60 / 0,10 = 6.']},
    {style: 'concurso', lesson: 'escal', skill: 'richter', kind: 'interpretation',
      q: 'Na escala Richter, cada ponto corresponde a 10 vezes mais amplitude. Um tremor de magnitude 6,0 tem quantas vezes a amplitude de um de magnitude 4,0?', a: '100',
      wrong: [['2', 'A diferença de 2 pontos não é uma razão de 2.'], ['1,5', '6/4 não tem relação com a escala.'], ['20', '2 pontos = 10 · 10.'], ['1 000', '1 000 seria para 3 pontos.']],
      steps: ['6 − 4 = 2 pontos.', '10² = 100.']},
    {style: 'faculdade', lesson: 'flog', skill: 'crescimento-log', kind: 'interpretation',
      q: 'Um algoritmo de busca binária leva cerca de log₂ n passos para uma lista de n itens. Se a lista passa de 1 000 para 1 000 000 de itens, o número de passos:', a: 'dobra, de cerca de 10 para cerca de 20',
      wrong: [['fica 1 000 vezes maior', 'O logaritmo cresce muito devagar: log₂(10⁶) ≈ 20.'], ['aumenta em 1 000 passos', 'log₂ 10⁶ − log₂ 10³ = log₂ 10³ ≈ 10.'], ['não muda', 'Ele aumenta, mas só cerca de 10 passos.'], ['fica 3 vezes maior', 'log(10⁶) = 2 · log(10³), não 3 vezes.']],
      steps: ['log₂ 1 000 ≈ 10 (2¹⁰ = 1 024).', 'log₂ 10⁶ = 2 · log₂ 10³ ≈ 20.']},
  ],

  summary: `
- **Linear:** soma constante. **Exponencial:** fator constante (+i% → × (1 + i)).
- **f(x) = aˣ:** a > 1 crescente; 0 < a < 1 decrescente; passa por (0, 1); sempre positiva.
- **Equação exponencial:** iguale as bases e depois os expoentes; ou use log.
- **log_a b = x ⇔ aˣ = b.** log_a 1 = 0; log_a a = 1; só de números positivos.
- **log(bc) = log b + log c; log(b/c) = log b − log c; log bⁿ = n log b.**
- **Mudança de base:** log_a b = log b / log a.
- **Escalas log (pH, dB, Richter):** cada unidade = × 10 (no dB, cada 10 dB).
- **Meia-vida:** resta (1/2)ⁿ após n períodos.
- **Tempo de dobrar:** t = log 2 / log(1 + i) ≈ 70/i%.
`,

  cards: [
    ['Diferença entre crescimento linear e exponencial', 'Linear soma sempre o mesmo; exponencial multiplica sempre pelo mesmo fator.'],
    ['Definição de logaritmo', 'log_a b = x ⇔ aˣ = b.'],
    ['log(b · c)', 'log b + log c.'],
    ['log bⁿ', 'n · log b.'],
    ['Mudança de base', 'log_a b = log b / log a.'],
    ['log_a 1', '0.'],
    ['pH 3 × pH 5', 'pH 3 é 100 vezes mais ácido.'],
    ['Meia-vida', 'Tempo para a quantidade cair à metade.'],
    ['Regra do 70', 'Tempo para dobrar ≈ 70 ÷ taxa em %.'],
    ['Domínio de log(x)', 'x > 0.'],
  ],

  minitest: [
    {lesson: 'eqexp', skill: 'equacao-exponencial', kind: 'direct', q: 'Resolva 3ˣ⁺¹ = 81.', a: 'x = 3',
      wrong: [['x = 4', 'x + 1 = 4, então x = 3.'], ['x = 26', '81 ÷ 3 − 1 não resolve a potência.'], ['x = 27', '81 ÷ 3 = 27 é o valor de 3ˣ, não de x.'], ['x = 2', '3³ = 27, não 81.']],
      steps: ['81 = 3⁴.', 'x + 1 = 4 → x = 3.']},
    {lesson: 'log', skill: 'definicao-log', kind: 'direct', q: 'Quanto vale log₅ 125?', a: '3',
      wrong: [['25', '125 ÷ 5 = 25 não é o logaritmo.'], ['5', '5⁵ = 3 125.'], ['2', '5² = 25.'], ['1/3', '5³ = 125.']],
      steps: ['5³ = 125.']},
    {lesson: 'prop', skill: 'propriedades-log', kind: 'direct', q: 'Sendo log 2 ≈ 0,301, quanto vale log 8?', a: '≈ 0,903',
      wrong: [['≈ 0,602', '0,602 = log 4.'], ['≈ 2,408', 'log 8 = 3 log 2, não 8 log 2.'], ['≈ 0,027', 'log 2³ = 3 log 2, não (log 2)³.'], ['≈ 1,204', '1,204 = log 16.']],
      steps: ['log 8 = log 2³ = 3 · 0,301 = 0,903.']},
    {lesson: 'apl', skill: 'juros-compostos', kind: 'context', q: 'R$ 2 000 a 5% ao mês, juros compostos, por 2 meses. Qual é o montante?', a: 'R$ 2 205',
      wrong: [['R$ 2 200', 'Isso é juros simples.'], ['R$ 2 100', 'Esse é o montante de 1 mês.'], ['R$ 2 020', '5% não é 1%.'], ['R$ 4 410', '2 000 · 1,05² = 2 205.']],
      steps: ['2 000 · 1,05² = 2 000 · 1,1025 = 2 205.']},
    {lesson: 'flog', skill: 'dominio-log', kind: 'direct', q: 'Qual é o domínio de f(x) = log(2x − 6)?', a: 'x > 3',
      wrong: [['x > 6', '2x − 6 > 0 → x > 3.'], ['x ≥ 3', 'log 0 não existe.'], ['x > 0', 'Quem precisa ser positivo é 2x − 6.'], ['x < 3', 'Para x < 3, o logaritmando é negativo.']],
      steps: ['2x − 6 > 0.', 'x > 3.']},
  ],
  review: 'questão 1 → seção 2.2; questões 2 e 3 → seção 2.3; questão 4 → seção 2.5; questão 5 → seção 2.4.',
};
