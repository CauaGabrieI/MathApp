// Pack de Matemática · Módulo 26 · Limites e continuidade
export default {
  number: 26, id: 'math.m34', title: 'Limites e continuidade', level: 'Nível 4 · Avançado',
  lessons: {ideia: 'math.m34.t01', calc: 'math.m34.t02', lat: 'math.m34.t03', cont: 'math.m34.t04', ass: 'math.m34.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- explicar o que é limite e estimá-lo por tabelas e gráficos;
- calcular limites por substituição, fatoração e racionalização;
- calcular limites laterais, infinitos e no infinito;
- decidir se uma função é contínua e usar o teorema do valor intermediário;
- encontrar assíntotas e usar os limites fundamentais.

**Pré-requisitos.** Módulo 15 (funções), módulo 16 (exponencial e logaritmo), módulo 17 (trigonometria) e módulo 8 (fatoração).

**Por que importa.**

- **Escola:** é a ponte entre o Ensino Médio e o Cálculo.
- **ENEM:** não cai diretamente, mas a ideia de “tender a” aparece em gráficos de crescimento e saturação.
- **Vestibular:** algumas provas (IME, ITA) cobram limites fundamentais e assíntotas.
- **Concurso:** cargos de exatas e engenharia cobram Cálculo I.
- **Faculdade:** limite é o alicerce de derivadas, integrais e séries: todo o Cálculo começa aqui.
`,

  theory: `
## 2.1 A ideia de limite

O limite descreve para onde f(x) vai quando x se aproxima de um número a:

$$
\\lim_{x \\to a} f(x) = L
$$

Lê-se: “o limite de f(x), quando x tende a a, é L”. Importa o que acontece **perto** de a, não **em** a.

**Exemplo.** f(x) = (x² − 4)/(x − 2) não existe em x = 2. Mas, perto de 2:

| x | 1,9 | 1,99 | 2,01 | 2,1 |
| --- | --- | --- | --- | --- |
| f(x) | 3,9 | 3,99 | 4,01 | 4,1 |

Os valores se aproximam de 4. Logo o limite é 4, mesmo sem f(2) existir.

## 2.2 Calculando limites

**Substituição direta.** Para polinômios, e para frações cujo denominador não zera em a, o limite é f(a).

**Indeterminação 0/0.** Quando a substituição dá 0/0, há um fator (x − a) escondido. Fatore e cancele:

$$
\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6
$$

**Racionalização.** Com raízes, multiplique pelo conjugado:

$$
\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4} = \\lim_{x \\to 4} \\frac{1}{\\sqrt{x} + 2} = \\frac{1}{4}
$$

**Por que cancelar é permitido.** O limite só olha para x ≠ a. Para esses valores, (x − 3)/(x − 3) = 1 de verdade.

## 2.3 Limites laterais e no infinito

- **Pela esquerda** (x → a⁻): x < a. **Pela direita** (x → a⁺): x > a.
- O limite existe **se e somente se** os dois laterais existem e são iguais.

**No infinito**, a pergunta é: o que acontece com f(x) quando x cresce sem parar?

$$
\\lim_{x \\to \\infty} \\frac{1}{x} = 0
$$

Para frações de polinômios P(x)/Q(x), compare os graus:

- grau de P **menor** que o de Q → limite 0;
- graus **iguais** → razão dos coeficientes líderes;
- grau de P **maior** → ±∞.

## 2.4 Continuidade

f é **contínua** em a quando:

$$
\\lim_{x \\to a} f(x) = f(a)
$$

Isso exige três coisas: f(a) existe, o limite existe, e os dois são iguais. Intuitivamente: dá para desenhar o gráfico sem tirar o lápis do papel.

Tipos de descontinuidade: **removível** (buraco), **salto** (laterais diferentes) e **infinita** (assíntota vertical).

**Teorema do valor intermediário.** Se f é contínua em [a, b] e f(a), f(b) têm sinais opostos, então existe c entre a e b com f(c) = 0.

## 2.5 Assíntotas e limites fundamentais

- **Assíntota vertical** x = a: f(x) → ±∞ quando x → a.
- **Assíntota horizontal** y = L: f(x) → L quando x → ±∞.

Dois limites aparecem em todo o Cálculo:

$$
\\lim_{x \\to 0} \\frac{\\operatorname{sen} x}{x} = 1 \\qquad \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2{,}718
$$

O primeiro vale com x em **radianos**. O segundo define o número e, base dos logaritmos naturais e dos juros contínuos.
`,

  examples: `
**Exemplo 1 (fatoração).** Calcule lim (x→2) (x² − 5x + 6)/(x − 2).

1. Substituindo: (4 − 10 + 6)/0 = 0/0.
2. x² − 5x + 6 = (x − 2)(x − 3).
3. Cancelando: x − 3 → 2 − 3 = −1.

**Resposta:** −1.

**Exemplo 2 (no infinito).** Calcule lim (x→∞) (3x² + 1)/(x² − 4).

1. Graus iguais (2 e 2).
2. Razão dos coeficientes líderes: 3/1.
3. Conferência: x = 1 000 → 3 000 001/999 996 ≈ 3,00001.

**Resposta:** 3.

**Exemplo 3 (continuidade com parâmetro).** Para que k a função f(x) = x² (x < 2) e f(x) = kx (x ≥ 2) é contínua?

1. Pela esquerda: 2² = 4.
2. Pela direita e f(2): 2k.
3. 2k = 4 → k = 2.

**Resposta:** k = 2.

**Exemplo 4 (assíntotas).** Ache as assíntotas de f(x) = (2x + 1)/(x − 3).

1. O denominador zera em x = 3; o numerador vale 7 ≠ 0 → vertical x = 3.
2. Graus iguais: 2/1 → horizontal y = 2.

**Resposta:** x = 3 e y = 2.

**Exemplo 5 (limite fundamental).** Calcule lim (x→0) sen(5x)/x.

1. Multiplique e divida por 5: 5 · sen(5x)/(5x).
2. Quando x → 0, 5x → 0, e sen(5x)/(5x) → 1.
3. Resultado: 5 · 1 = 5.

**Resposta:** 5.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Achar que 0/0 vale 0 | lim (x→3) (x² − 9)/(x − 3) = 0 | Fatore: o limite é 6 |
| Cancelar parcelas | (x² − 9)/(x − 3) = x² − 3 | Só se cancelam fatores |
| Confundir limite com valor | f(1) = 5, então o limite é 5 | O limite olha para perto de 1 |
| Olhar só um lado | Pela esquerda vale 3, logo o limite é 3 | Confira a direita também |
| Tratar ∞ como número | ∞ − ∞ = 0 | É indeterminação |
| Usar sen x/x → 1 em graus | sen(1°)/1 ≈ 1 | Vale com x em radianos |
| Assíntota onde há buraco | (x² − 1)/(x − 1): vertical em x = 1 | Simplifica para x + 1: é só um buraco |
`,

  shortcut: `
**O atalho (graus no infinito).** Para lim (x→∞) de P(x)/Q(x), olhe **só os termos de maior grau** de cima e de baixo:

- (4x³ − x + 7)/(2x³ + 5x²) → 4x³/2x³ = **2**;
- (5x + 2)/(x² + 1) → 5x/x² = 5/x → **0**;
- (x² + 1)/(x − 3) → x²/x = x → **∞**.

**Por que funciona.** Dividindo tudo pela maior potência, os outros termos viram k/xⁿ, que vão a 0.

**Quando não usar.**

- Quando x → a (um número), não no infinito: aí use substituição e fatoração.
- Com raízes, como √(x² + 1) − x: o atalho dá ∞ − ∞; racionalize.
- Com exponenciais e logaritmos: eˣ cresce mais rápido que qualquer polinômio.
`,

  application: `
**Até onde cresce uma população?** Num lago, a quantidade de peixes segue o modelo

$$
P(t) = \\frac{800\\,t}{t + 4} \\qquad (t \\text{ em anos})
$$

Em 1 ano: P(1) = 160. Em 4 anos: P(4) = 400. Em 20 anos: P(20) ≈ 667. E a longo prazo?

$$
\\lim_{t \\to \\infty} \\frac{800\\,t}{t + 4} = 800
$$

A população se aproxima de 800 peixes, mas nunca passa disso: é a **capacidade de suporte** do lago (a assíntota horizontal y = 800). Biólogos usam esse limite para decidir quantos peixes podem ser pescados por ano sem esgotar o lago.
`,

  exercises: [
    {level: 'easy', lesson: 'ideia', skill: 'limite-polinomio', kind: 'direct',
      q: 'Quanto vale lim (x→−1) (x² + 3x)?', a: '−2',
      wrong: [['4', '(−1)² = 1 e 3 · (−1) = −3.'], ['2', '1 − 3 = −2.'], ['−4', '(−1)² = 1, não −1.']],
      steps: ['Substitua: (−1)² + 3 · (−1) = 1 − 3 = −2.']},
    {level: 'easy', lesson: 'ideia', skill: 'limite-valor', kind: 'concept',
      q: 'Uma função tem f(2) = 7, mas lim (x→2) f(x) = 3. Isso é possível?', a: 'Sim; o limite não depende do valor em 2',
      wrong: [['Não; o limite é sempre igual a f(2)', 'Isso só vale para funções contínuas.'], ['Não; se f(2) existe, o limite é 7', 'O limite olha para perto de 2.'], ['Só se f não estiver definida em 2', 'f(2) = 7 está definida.']],
      steps: ['O limite descreve a tendência perto de 2.', 'f(2) pode ser outro valor.']},
    {level: 'easy', lesson: 'lat', skill: 'infinito', kind: 'direct',
      q: 'Quanto vale lim (x→∞) 10/x²?', a: '0',
      wrong: [['10', 'O denominador cresce sem parar.'], ['∞', 'Numerador fixo, denominador crescendo: a fração encolhe.'], ['1', '10/x² vai a 0.']],
      steps: ['x² → ∞, logo 10/x² → 0.']},
    {level: 'easy', lesson: 'cont', skill: 'descontinuidade', kind: 'direct',
      q: 'Em qual ponto f(x) = (x + 2)/(x − 5) é descontínua?', a: 'x = 5',
      wrong: [['x = −2', 'Em −2 o numerador zera; f(−2) = 0 existe.'], ['x = 0', 'f(0) = −2/5 existe.'], ['em nenhum ponto', 'Em 5 o denominador zera.']],
      steps: ['x − 5 = 0 → x = 5.']},
    {level: 'easy', lesson: 'ass', skill: 'fundamental', kind: 'concept',
      q: 'Quanto vale lim (x→0) sen x/x, com x em radianos?', a: '1',
      wrong: [['0', 'A razão vai a 1, não a 0.'], ['não existe', 'O limite existe e vale 1.'], ['∞', 'sen x ≈ x perto de 0.']],
      steps: ['Limite fundamental trigonométrico.']},
    {level: 'easy', lesson: 'calc', skill: 'indeterminacao', kind: 'concept',
      q: 'Substituindo x = a num limite, obteve-se 0/0. O que fazer?', a: 'Simplificar (fatorar ou racionalizar) e substituir de novo',
      wrong: [['Responder 0', '0/0 não vale 0.'], ['Responder que o limite não existe', 'Muitas vezes existe.'], ['Responder 1', '0/0 não vale 1.']],
      steps: ['0/0 é indeterminação.', 'Fatore ou racionalize para revelar e cancelar (x − a).']},
    {level: 'easy', lesson: 'lat', skill: 'laterais', kind: 'interpretation',
      q: 'Os limites laterais de f em 2 valem 5 (esquerda) e 5 (direita). Então:', a: 'lim (x→2) f(x) = 5',
      wrong: [['f(2) = 5', 'Laterais iguais garantem o limite, não o valor f(2).'], ['o limite não existe', 'Os laterais são iguais.'], ['o limite vale 10', 'Não se somam os laterais.']],
      steps: ['Laterais iguais → o limite existe e vale 5.']},
    {level: 'easy', lesson: 'ass', skill: 'vertical', kind: 'direct',
      q: 'Qual é a assíntota vertical de f(x) = 3/(x − 1)?', a: 'x = 1',
      wrong: [['x = 3', '3 é o numerador.'], ['y = 0', 'Essa é a horizontal.'], ['x = −1', 'x − 1 = 0 → x = 1.']],
      steps: ['O denominador zera em x = 1.']},
    {level: 'medium', lesson: 'calc', skill: 'fatoracao', kind: 'direct',
      q: 'Quanto vale lim (x→2) (x² − 5x + 6)/(x − 2)?', a: '−1',
      wrong: [['1', '(x − 2)(x − 3)/(x − 2) = x − 3 → −1.'], ['0', '0/0 é indeterminação.'], ['6', '6 é o termo independente.']],
      steps: ['(x − 2)(x − 3)/(x − 2) = x − 3.', 'x → 2: −1.']},
    {level: 'medium', lesson: 'calc', skill: 'racionalizacao', kind: 'multi-step',
      q: 'Quanto vale lim (x→9) (√x − 3)/(x − 9)?', a: '1/6',
      wrong: [['1/3', 'O fator que sobra é 1/(√x + 3) = 1/6.'], ['0', '0/0 é indeterminação.'], ['6', 'É o inverso: 1/6.']],
      steps: ['x − 9 = (√x − 3)(√x + 3).', 'Fica 1/(√x + 3).', 'x → 9: 1/6.']},
    {level: 'medium', lesson: 'lat', skill: 'graus-iguais', kind: 'direct',
      q: 'Quanto vale lim (x→∞) (3x² + 1)/(x² − 4)?', a: '3',
      wrong: [['0', 'Os graus são iguais.'], ['−1/4', 'Use os coeficientes líderes, não os constantes.'], ['∞', 'Graus iguais dão limite finito.']],
      steps: ['Graus iguais: 3/1 = 3.']},
    {level: 'medium', lesson: 'cont', skill: 'parametro', kind: 'multi-step',
      q: 'Para que k a função f(x) = x + 3 (x < 1) e f(x) = kx² (x ≥ 1) é contínua em 1?', a: '4',
      wrong: [['3', 'Esquerda: 1 + 3 = 4; direita: k · 1² = k.'], ['1', 'Com k = 1, a direita vale 1 e a esquerda 4.'], ['2', 'k · 1 = 4.']],
      steps: ['Esquerda: 4.', 'Direita: k.', 'k = 4.']},
    {level: 'medium', lesson: 'ass', skill: 'horizontal', kind: 'direct',
      q: 'Qual é a assíntota horizontal de f(x) = (8x − 3)/(2x + 1)?', a: 'y = 4',
      wrong: [['y = 8', 'Divida 8 por 2.'], ['x = −1/2', 'Essa é a vertical.'], ['y = −3', 'Use os coeficientes líderes.']],
      steps: ['Graus iguais: 8/2 = 4.']},
    {level: 'medium', lesson: 'ass', skill: 'seno', kind: 'multi-step',
      q: 'Quanto vale lim (x→0) sen(4x)/(2x)?', a: '2',
      wrong: [['1', 'sen(4x)/(2x) = 2 · sen(4x)/(4x) → 2.'], ['4', 'O denominador tem 2x, não x.'], ['1/2', 'É 4/2 = 2, não 2/4.']],
      steps: ['sen(4x)/(2x) = 2 · sen(4x)/(4x).', '→ 2 · 1 = 2.']},
    {level: 'medium', lesson: 'cont', skill: 'tvi', kind: 'interpretation',
      q: 'f é contínua em [0, 3], com f(0) = −2 e f(3) = 5. O que se pode garantir?', a: 'f tem pelo menos uma raiz entre 0 e 3',
      wrong: [['f tem exatamente uma raiz entre 0 e 3', 'O teorema garante pelo menos uma; pode haver mais.'], ['f é crescente em [0, 3]', 'Pode subir e descer.'], ['f(1,5) = 1,5', 'Não se sabe o valor no meio.']],
      steps: ['Sinais opostos nos extremos + continuidade.', 'Teorema do valor intermediário: há raiz no meio.']},
    {level: 'hard', lesson: 'calc', skill: 'fatoracao-cubo', kind: 'multi-step',
      q: 'Quanto vale lim (x→2) (x³ − 8)/(x − 2)?', a: '12',
      wrong: [['4', 'x³ − 8 = (x − 2)(x² + 2x + 4); em 2: 4 + 4 + 4.'], ['8', 'Faltou somar 2x.'], ['0', '0/0 é indeterminação.']],
      steps: ['x³ − 8 = (x − 2)(x² + 2x + 4).', 'Limite de x² + 2x + 4 em 2: 12.']},
    {level: 'hard', lesson: 'lat', skill: 'grau-maior', kind: 'concept',
      q: 'O que acontece com (x² + 1)/(x − 3) quando x → +∞?', a: 'Cresce sem limite (tende a +∞)',
      wrong: [['Tende a 1', 'Os graus são diferentes: 2 em cima, 1 embaixo.'], ['Tende a 0', 'O grau maior está no numerador.'], ['Tende a −1/3', 'Isso é f(0).']],
      steps: ['x²/x = x → +∞.']},
    {level: 'hard', lesson: 'ass', skill: 'buraco', kind: 'interpretation',
      q: 'f(x) = (x² − 4)/(x − 2). Em x = 2 há:', a: 'uma descontinuidade removível (o limite vale 4)',
      wrong: [['uma assíntota vertical', 'O numerador também zera: simplifica para x + 2.'], ['um salto', 'Os laterais são iguais (4).'], ['continuidade', 'f(2) não está definida.']],
      steps: ['(x² − 4)/(x − 2) = x + 2 para x ≠ 2.', 'Limite 4; f(2) não existe: removível.']},
    {level: 'hard', lesson: 'lat', skill: 'capacidade', kind: 'context',
      q: 'Os peixes de um lago seguem P(t) = 800t/(t + 4), t em anos. Qual é a capacidade de suporte (limite a longo prazo)?', a: '800 peixes',
      wrong: [['400 peixes', '400 é P(4).'], ['200 peixes', '800/4 não é o limite.'], ['cresce sem limite', 'Graus iguais: o limite é finito.']],
      steps: ['Graus iguais: 800/1.', 'P(t) → 800.']},
    {level: 'hard', lesson: 'ass', skill: 'numero-e', kind: 'context',
      q: 'R$ 5 000 rendem 100% ao ano com capitalização contínua. Quanto haverá após 1 ano, aproximadamente?', a: 'R$ 13 591',
      wrong: [['R$ 10 000', 'Isso é capitalização anual (1 + 1)¹.'], ['R$ 12 500', '(1 + 1/2)² = 2,25 dá R$ 11 250; o limite é e.'], ['R$ 15 000', 'e ≈ 2,718, não 3.']],
      steps: ['(1 + 1/n)ⁿ → e ≈ 2,71828.', '5 000 · 2,71828 ≈ 13 591.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'lat', skill: 'saturacao', kind: 'context',
      q: 'O número de pessoas que conhecem um aplicativo, em milhares, é N(t) = 50t/(t + 2), com t em meses. Segundo o modelo, a longo prazo esse número se aproxima de:', a: '50 mil',
      wrong: [['25 mil', '25 mil é N(2).'], ['100 mil', '50/1, não 50 · 2.'], ['cresce sem parar', 'Graus iguais: o limite é finito.'], ['0', 'Numerador e denominador crescem juntos.']],
      steps: ['Graus iguais: 50/1 = 50.', '50 mil pessoas.']},
    {style: 'vestibular', lesson: 'calc', skill: 'racionalizacao', kind: 'multi-step',
      q: 'O valor de lim (x→0) (√(x + 1) − 1)/x é:', a: '1/2',
      wrong: [['0', '0/0 é indeterminação.'], ['1', 'O fator que sobra é 1/(√(x + 1) + 1) = 1/2.'], ['2', 'É o inverso.'], ['não existe', 'Após racionalizar, existe.']],
      steps: ['Multiplique por √(x + 1) + 1.', 'Numerador: x + 1 − 1 = x.', 'Fica 1/(√(x + 1) + 1) → 1/2.']},
    {style: 'vestibular', lesson: 'ass', skill: 'seno', kind: 'direct',
      q: 'O valor de lim (x→0) sen(7x)/sen(2x) é:', a: '7/2',
      wrong: [['1', 'Cada seno se comporta como o próprio argumento.'], ['2/7', 'É 7x/2x.'], ['0', 'Os dois vão a 0, mas a razão não.'], ['14', 'Divide, não multiplica.']],
      steps: ['sen(7x) ≈ 7x e sen(2x) ≈ 2x.', 'Razão: 7/2.']},
    {style: 'concurso', lesson: 'cont', skill: 'parametro', kind: 'multi-step',
      q: 'A função f(x) = (x² − 1)/(x − 1) para x ≠ 1 e f(1) = k é contínua em x = 1 se k vale:', a: '2',
      wrong: [['0', '(x² − 1)/(x − 1) = x + 1 → 2.'], ['1', 'O limite em 1 é 2.'], ['−1', 'x + 1 em 1 vale 2.'], ['qualquer valor', 'Só k = 2 iguala o limite.']],
      steps: ['Limite: x + 1 → 2.', 'Contínua se f(1) = 2.']},
    {style: 'faculdade', lesson: 'cont', skill: 'tvi', kind: 'interpretation',
      q: 'Por que a equação x⁵ + x − 1 = 0 tem pelo menos uma solução entre 0 e 1?', a: 'Porque o polinômio é contínuo e vale −1 em 0 e 1 em 1',
      wrong: [['Porque todo polinômio de grau ímpar tem raiz em [0, 1]', 'Tem raiz real, mas não necessariamente em [0, 1].'], ['Porque o polinômio é crescente', 'Crescer não garante raiz sem a troca de sinal.'], ['Porque f(0,5) = 0', 'f(0,5) ≈ −0,47.'], ['Porque o grau é 5', 'O grau não diz onde está a raiz.']],
      steps: ['f(0) = −1 < 0; f(1) = 1 > 0.', 'Contínuo + troca de sinal → raiz em (0, 1).']},
  ],

  summary: `
- **Limite:** para onde f(x) vai quando x se aproxima de a. Não depende de f(a).
- **Cálculo:** substitua; se der 0/0, fatore ou racionalize e cancele (x − a).
- **Laterais:** o limite existe se esquerda = direita.
- **No infinito:** lim 1/x = 0; em P/Q compare os graus.
- **Contínua em a:** lim (x→a) f(x) = f(a).
- **Valor intermediário:** contínua + sinais opostos → existe raiz.
- **Assíntotas:** vertical onde f → ∞; horizontal no limite no infinito.
- **Fundamentais:** sen x/x → 1 (radianos); (1 + 1/n)ⁿ → e.
`,

  cards: [
    ['O que é lim (x→a) f(x) = L?', 'f(x) fica tão perto de L quanto se queira quando x está perto de a.'],
    ['0/0 num limite', 'Indeterminação: fatore ou racionalize.'],
    ['Quando o limite existe?', 'Quando os limites laterais são iguais.'],
    ['lim (x→∞) 1/x', '0.'],
    ['P/Q no infinito com graus iguais', 'Razão dos coeficientes líderes.'],
    ['Função contínua em a', 'lim (x→a) f(x) = f(a).'],
    ['Teorema do valor intermediário', 'Contínua com sinais opostos nos extremos → há raiz no meio.'],
    ['Assíntota vertical', 'Onde o denominador zera e o numerador não.'],
    ['lim (x→0) sen x/x', '1 (x em radianos).'],
    ['lim (1 + 1/n)ⁿ', 'e ≈ 2,718.'],
  ],

  minitest: [
    {lesson: 'ideia', skill: 'limite-polinomio', kind: 'direct', q: 'Quanto vale lim (x→2) (x³ − x)?', a: '6',
      wrong: [['8', 'Falta subtrair 2.'], ['4', '2³ = 8; 8 − 2 = 6.'], ['2', '2³ − 2 = 6.'], ['0', 'Não há indeterminação.']],
      steps: ['8 − 2 = 6.']},
    {lesson: 'calc', skill: 'fatoracao', kind: 'direct', q: 'Quanto vale lim (x→1) (x² − 1)/(x − 1)?', a: '2',
      wrong: [['0', '0/0 é indeterminação.'], ['1', 'x + 1 em 1 vale 2.'], ['não existe', 'Após cancelar, existe.'], ['−1', '(x − 1)(x + 1)/(x − 1) = x + 1.']],
      steps: ['= x + 1 → 2.']},
    {lesson: 'lat', skill: 'graus', kind: 'direct', q: 'Quanto vale lim (x→∞) (2x + 7)/(x² + 1)?', a: '0',
      wrong: [['2', 'O grau maior está no denominador.'], ['7', '7 é constante.'], ['∞', 'O denominador cresce mais rápido.'], ['1', 'Grau menor em cima → 0.']],
      steps: ['Grau 1 em cima, 2 embaixo: 0.']},
    {lesson: 'cont', skill: 'definicao', kind: 'concept', q: 'f é contínua em a quando:', a: 'o limite de f em a existe e é igual a f(a)',
      wrong: [['f(a) existe', 'Também é preciso o limite e a igualdade.'], ['f(a) = 0', 'O valor pode ser qualquer um.'], ['os laterais existem', 'Eles também precisam ser iguais a f(a).'], ['f é crescente', 'Crescimento não tem relação.']],
      steps: ['Definição de continuidade.']},
    {lesson: 'ass', skill: 'horizontal', kind: 'direct', q: 'Qual é a assíntota horizontal de y = (5x + 1)/(x − 2)?', a: 'y = 5',
      wrong: [['x = 2', 'Essa é a vertical.'], ['y = 1', 'Use os coeficientes líderes.'], ['y = −1/2', 'Isso é f(0).'], ['y = 0', 'Graus iguais: 5/1.']],
      steps: ['Graus iguais: 5/1 = 5.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
