// Pack de Matemática · Módulo 20 · Matrizes, determinantes e sistemas lineares
export default {
  number: 20, id: 'math.m32', title: 'Matrizes, determinantes e sistemas lineares', level: 'Nível 3 · Médio',
  lessons: {mat: 'math.m25.t01', sis: 'math.m25.t02'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- ler e montar matrizes, identificar seus elementos e tipos (quadrada, identidade, transposta);
- somar matrizes, multiplicar por número e multiplicar matrizes entre si;
- calcular determinantes de ordem 2 e 3 e usar suas propriedades;
- escrever sistemas lineares na forma matricial, resolvê-los por escalonamento e pela regra de Cramer;
- classificar sistemas (determinado, indeterminado, impossível).

**Pré-requisitos.** Módulo 9 (sistemas 2 × 2) e módulo 8 (expressões algébricas).

**Por que importa.**

- **Escola:** organiza dados em tabelas e resolve sistemas com mais incógnitas.
- **ENEM:** aparece como leitura de tabelas de dupla entrada e em problemas com várias incógnitas (preços de combos, misturas).
- **Vestibular:** produto de matrizes, determinantes e discussão de sistemas são clássicos.
- **Concurso:** sistemas com três incógnitas e matrizes em provas de exatas.
- **Faculdade:** é a base da Álgebra Linear, usada em computação gráfica, aprendizado de máquina, economia, engenharia e física.
`,

  theory: `
## 2.1 Matrizes

Uma **matriz** m × n é uma tabela de números com m linhas e n colunas. O elemento da linha i e coluna j é aᵢⱼ.

$$
A = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 5 \\end{pmatrix} \\quad (2 \\times 3), \\qquad a_{12} = 4,\\ a_{23} = 5
$$

- **Quadrada:** m = n. A **diagonal principal** tem os elementos a₁₁, a₂₂, …
- **Identidade** Iₙ: quadrada, com 1 na diagonal principal e 0 no resto.
- **Transposta** Aᵀ: troca linhas por colunas.

Matrizes também podem ser definidas por fórmula: aᵢⱼ = i + 2j dá, para 2 × 2, a₁₁ = 3, a₁₂ = 5, a₂₁ = 4, a₂₂ = 6.

## 2.2 Operações

**Soma:** só entre matrizes de mesma ordem; soma-se elemento a elemento. **Multiplicação por número:** multiplica cada elemento.

**Produto de matrizes:** A (m × n) · B (n × p) só existe se o **número de colunas de A** for igual ao **número de linhas de B**. O resultado é m × p, e cada elemento é "linha de A vezes coluna de B":

$$
\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} 5 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\cdot 5 + 2 \\cdot 6 \\\\ 3 \\cdot 5 + 4 \\cdot 6 \\end{pmatrix} = \\begin{pmatrix} 17 \\\\ 39 \\end{pmatrix}
$$

**Por que essa regra estranha.** Ela vem das aplicações: se uma linha tem quantidades (2 cafés, 3 pães) e uma coluna tem preços (R$ 5, R$ 1), o produto linha × coluna dá o total (2 · 5 + 3 · 1 = 13).

**Atenção:** em geral **AB ≠ BA**. A ordem importa.

A identidade funciona como o "1": A · I = I · A = A. A **inversa** A⁻¹ satisfaz A · A⁻¹ = I e só existe se det A ≠ 0.

## 2.3 Determinantes

O **determinante** é um número associado a uma matriz quadrada.

**Ordem 2:**

$$
\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc
$$

**Ordem 3 (regra de Sarrus):** repita as duas primeiras colunas à direita; some os produtos das três diagonais "descendo" e subtraia os produtos das três diagonais "subindo".

**Propriedades úteis:**

- Se uma linha (ou coluna) é toda de zeros, ou duas linhas são iguais ou proporcionais, det = 0.
- Trocar duas linhas troca o sinal do determinante.
- Multiplicar uma linha por k multiplica o det por k. Para matriz n × n: det(kA) = kⁿ · det A.
- det(AB) = det A · det B; det(Aᵀ) = det A.

**Significado geométrico (2 × 2):** |det| é a área do paralelogramo formado pelos vetores-coluna. det = 0 significa que os vetores estão alinhados.

## 2.4 Sistemas lineares

Um sistema linear pode ser escrito como **A · X = B**: A é a matriz dos coeficientes, X as incógnitas e B os termos independentes.

**Escalonamento:** use operações nas equações (trocar de ordem, multiplicar por número ≠ 0, somar múltiplo de uma a outra) para zerar coeficientes abaixo da diagonal; depois resolva de baixo para cima.

**Regra de Cramer** (para sistemas quadrados com D = det A ≠ 0):

$$
x = \\frac{D_x}{D}, \\quad y = \\frac{D_y}{D}, \\quad z = \\frac{D_z}{D}
$$

Dₓ é o determinante de A com a coluna de x trocada pela coluna B (o mesmo para y e z).

**Classificação:**

- D ≠ 0 → **possível e determinado** (uma solução).
- D = 0 → pode ser **indeterminado** (infinitas) ou **impossível** (nenhuma); escalonando, aparece 0 = 0 (indeterminado) ou 0 = número ≠ 0 (impossível).

**Sistema homogêneo** (B = 0) sempre tem a solução nula; tem outras soluções só se D = 0.
`,

  examples: `
**Exemplo 1 (matriz por fórmula).** Escreva a matriz A (2 × 3) com aᵢⱼ = 2i − j.

1. Linha 1: 2 − 1 = 1; 2 − 2 = 0; 2 − 3 = −1.
2. Linha 2: 4 − 1 = 3; 4 − 2 = 2; 4 − 3 = 1.

**Resposta:** A = [[1, 0, −1], [3, 2, 1]].

**Exemplo 2 (produto).** Calcule AB com A = [[1, 2], [0, 1]] e B = [[3, 0], [1, 4]].

1. Linha 1 · colunas: 1 · 3 + 2 · 1 = 5; 1 · 0 + 2 · 4 = 8.
2. Linha 2 · colunas: 0 · 3 + 1 · 1 = 1; 0 · 0 + 1 · 4 = 4.

**Resposta:** AB = [[5, 8], [1, 4]].

**Exemplo 3 (Sarrus).** Calcule det de [[1, 2, 3], [0, 1, 4], [5, 6, 0]].

1. Descendo: 1 · 1 · 0 + 2 · 4 · 5 + 3 · 0 · 6 = 0 + 40 + 0 = 40.
2. Subindo: 3 · 1 · 5 + 1 · 4 · 6 + 2 · 0 · 0 = 15 + 24 + 0 = 39.
3. det = 40 − 39 = 1.

**Resposta:** 1.

**Exemplo 4 (problema com 3 incógnitas).** Num café, 1 café + 1 pão + 1 suco custam R$ 14,50; 2 cafés + 1 pão custam R$ 11; 1 café + 2 sucos custam R$ 16. Quanto custa cada item?

1. c + p + s = 14,5; 2c + p = 11; c + 2s = 16.
2. Da 2ª: p = 11 − 2c. Da 3ª: s = (16 − c)/2.
3. Na 1ª, multiplicando por 2: 2c + 22 − 4c + 16 − c = 29 → −3c = −9 → c = 3.
4. p = 11 − 6 = 5; s = 13/2 = 6,5. Conferência: 3 + 5 + 6,5 = 14,5. ✓

**Resposta:** café R$ 3,00, pão R$ 5,00, suco R$ 6,50.

**Exemplo 5 (Cramer).** Resolva 2x + y = 7 e x − y = 2.

1. D = 2 · (−1) − 1 · 1 = −3.
2. Dₓ = 7 · (−1) − 1 · 2 = −9; D_y = 2 · 2 − 7 · 1 = −3.
3. x = −9/−3 = 3; y = −3/−3 = 1.

**Resposta:** (3, 1).
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Multiplicar matrizes elemento a elemento | [[1,2],[3,4]]·[[5,6],[7,8]] = [[5,12],[21,32]] | Linha × coluna: [[19,22],[43,50]] |
| Achar que AB = BA | Trocar a ordem livremente | Em geral AB ≠ BA |
| Multiplicar com ordens incompatíveis | (2 × 3) · (2 × 3) | Colunas de A = linhas de B |
| det 2 × 2 com sinal trocado | det = bc − ad | det = ad − bc |
| det(kA) = k · det A | det(2A) = 2 det A (3 × 3) | det(2A) = 2³ det A = 8 det A |
| D = 0 → "sem solução" | D = 0 sempre é impossível | Pode ser impossível ou indeterminado |
| Confundir aᵢⱼ: linha e coluna | a₂₃ = linha 3, coluna 2 | a₂₃ = linha 2, coluna 3 |
`,

  shortcut: `
**O atalho (det 2 × 2 e "inversa de bolso").** Para A = [[a, b], [c, d]] com det = ad − bc ≠ 0:

$$
A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}
$$

Troque os elementos da diagonal principal de lugar, troque o sinal dos outros dois e divida pelo determinante.

Ex.: A = [[2, 1], [5, 3]], det = 1 → A⁻¹ = [[3, −1], [−5, 2]].

**Por que funciona.** Multiplicando A pela matriz [[d, −b], [−c, a]], o resultado é [[ad − bc, 0], [0, ad − bc]] = det · I. Dividindo pelo det, chega-se à identidade.

**Quando não usar.**

- Se det = 0, não existe inversa.
- Para matrizes 3 × 3 ou maiores, o atalho não vale; use escalonamento ou cofatores.
- Para resolver um único sistema 2 × 2, Cramer ou substituição costumam ser mais rápidos que calcular a inversa.
`,

  application: `
**Imagens e transformações.** Num computador, cada ponto (x, y) de uma imagem pode ser girado, ampliado ou espelhado multiplicando-o por uma matriz. Ampliar 2 vezes na horizontal e 3 na vertical:

$$
\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 2x \\\\ 3y \\end{pmatrix}
$$

O determinante dessa matriz é 6: as **áreas** da imagem ficam multiplicadas por 6. Um quadrado de 1 × 1 vira um retângulo de 2 × 3. Espelhar em relação ao eixo y usa [[−1, 0], [0, 1]], de determinante −1 (a área não muda, mas a orientação se inverte). Editores de fotos, jogos e aplicativos de mapas fazem milhões dessas multiplicações por segundo.
`,

  exercises: [
    {level: 'easy', lesson: 'mat', skill: 'elemento-matriz', kind: 'direct',
      q: 'Na matriz A = [[1, 4, −2], [0, 3, 5]], qual é o elemento a₂₃?', a: '5',
      wrong: [['−2', '−2 é a₁₃.'], ['3', '3 é a₂₂.'], ['4', '4 é a₁₂.']],
      steps: ['Linha 2, coluna 3: 5.']},
    {level: 'easy', lesson: 'mat', skill: 'ordem-matriz', kind: 'concept',
      q: 'Qual é a ordem da matriz [[1, 2, 3], [4, 5, 6]]?', a: '2 × 3',
      wrong: [['3 × 2', 'Primeiro vem o número de linhas.'], ['6', '6 é o número de elementos.'], ['2 × 2', 'Há 3 colunas.']],
      steps: ['2 linhas e 3 colunas.']},
    {level: 'easy', lesson: 'mat', skill: 'soma-matrizes', kind: 'direct',
      q: 'Calcule [[1, 2], [3, 4]] + [[5, 0], [−1, 2]].', a: '[[6, 2], [2, 6]]',
      wrong: [['[[5, 0], [−3, 8]]', 'Isso é o produto elemento a elemento.'], ['[[6, 2], [4, 6]]', '3 + (−1) = 2.'], ['[[−4, 2], [4, 2]]', 'Isso é a subtração.']],
      steps: ['Some elemento a elemento.']},
    {level: 'easy', lesson: 'mat', skill: 'det2', kind: 'direct',
      q: 'Qual é o determinante de [[3, 2], [1, 4]]?', a: '10',
      wrong: [['14', 'det = ad − bc, não ad + bc.'], ['−10', 'det = 3 · 4 − 2 · 1 = 10.'], ['7', '7 = 3 + 4 é a soma da diagonal, não o determinante.']],
      steps: ['3 · 4 − 2 · 1 = 10.']},
    {level: 'easy', lesson: 'mat', skill: 'transposta', kind: 'direct',
      q: 'Qual é a transposta de [[1, 2, 3], [4, 5, 6]]?', a: '[[1, 4], [2, 5], [3, 6]]',
      wrong: [['[[4, 5, 6], [1, 2, 3]]', 'Isso troca as linhas de lugar, não linhas por colunas.'], ['[[3, 2, 1], [6, 5, 4]]', 'Isso inverte a ordem dentro das linhas.'], ['[[1, 2], [3, 4], [5, 6]]', 'A 1ª coluna da transposta é a 1ª linha original: 1, 2, 3.']],
      steps: ['Linhas viram colunas.']},
    {level: 'easy', lesson: 'mat', skill: 'condicao-produto', kind: 'concept',
      q: 'Se A é 2 × 3 e B é 3 × 4, qual é a ordem de AB?', a: '2 × 4',
      wrong: [['3 × 3', 'Os números "do meio" (3 e 3) desaparecem.'], ['não existe', 'Existe: colunas de A (3) = linhas de B (3).'], ['4 × 2', 'A ordem é linhas de A × colunas de B.']],
      steps: ['(2 × 3)(3 × 4) → 2 × 4.']},
    {level: 'easy', lesson: 'mat', skill: 'identidade', kind: 'concept',
      q: 'Qual é a matriz identidade de ordem 2?', a: '[[1, 0], [0, 1]]',
      wrong: [['[[1, 1], [1, 1]]', 'Fora da diagonal principal, os elementos são 0.'], ['[[0, 1], [1, 0]]', 'Os 1 ficam na diagonal principal.'], ['[[0, 0], [0, 0]]', 'Essa é a matriz nula.']],
      steps: ['1 na diagonal principal, 0 no resto.']},
    {level: 'easy', lesson: 'mat', skill: 'matriz-formula', kind: 'direct',
      q: 'A matriz 2 × 2 com aᵢⱼ = i + 2j é:', a: '[[3, 5], [4, 6]]',
      wrong: [['[[3, 4], [5, 6]]', 'a₁₂ = 1 + 4 = 5 e a₂₁ = 2 + 2 = 4.'], ['[[2, 4], [3, 5]]', 'a₁₁ = 1 + 2 = 3.'], ['[[3, 6], [4, 8]]', 'a₁₂ = 1 + 2 · 2 = 5.']],
      steps: ['a₁₁ = 3, a₁₂ = 5, a₂₁ = 4, a₂₂ = 6.']},
    {level: 'medium', lesson: 'mat', skill: 'produto-matrizes', kind: 'direct',
      q: 'Calcule AB com A = [[1, 2], [0, 1]] e B = [[3, 0], [1, 4]].', a: '[[5, 8], [1, 4]]',
      wrong: [['[[3, 0], [0, 4]]', 'Isso multiplica elemento a elemento.'], ['[[3, 6], [1, 6]]', 'Isso é BA.'], ['[[4, 2], [1, 5]]', 'Isso é A + B.']],
      steps: ['Linha 1: 1·3 + 2·1 = 5; 1·0 + 2·4 = 8.', 'Linha 2: 0·3 + 1·1 = 1; 0·0 + 1·4 = 4.']},
    {level: 'medium', lesson: 'mat', skill: 'det3', kind: 'direct',
      q: 'Calcule o determinante de [[1, 2, 3], [0, 1, 4], [5, 6, 0]].', a: '1',
      wrong: [['79', 'As diagonais "subindo" se subtraem: 40 − 39.'], ['−1', '40 − 39 = 1.'], ['0', 'As linhas não são proporcionais.']],
      steps: ['Descendo: 0 + 40 + 0 = 40.', 'Subindo: 15 + 24 + 0 = 39.', '40 − 39 = 1.']},
    {level: 'medium', lesson: 'sis', skill: 'cramer', kind: 'direct',
      q: 'Resolva por Cramer: 2x + y = 7 e x − y = 2.', a: '(3, 1)',
      wrong: [['(1, 3)', 'x = Dₓ/D = 3.'], ['(−3, −1)', 'Os sinais de D e Dₓ se cancelam: −9/−3 = 3.'], ['(9, 3)', 'Faltou dividir por D = −3.']],
      steps: ['D = −3; Dₓ = −9; D_y = −3.', 'x = 3; y = 1.']},
    {level: 'medium', lesson: 'mat', skill: 'propriedades-det', kind: 'concept',
      q: 'Qual é o determinante de [[2, 4, 6], [1, 2, 3], [7, 0, 5]]?', a: '0',
      wrong: [['14', 'A 1ª linha é o dobro da 2ª: det = 0.'], ['−14', 'Linhas proporcionais dão det zero.'], ['70', 'Não é preciso calcular: as linhas 1 e 2 são proporcionais.']],
      steps: ['Linha 1 = 2 · linha 2.', 'Linhas proporcionais → det = 0.']},
    {level: 'medium', lesson: 'mat', skill: 'det-kA', kind: 'concept',
      q: 'Se A é 3 × 3 e det A = 5, quanto vale det(2A)?', a: '40',
      wrong: [['10', 'Cada uma das 3 linhas é multiplicada por 2: 2³ · 5.'], ['20', '2² seria para matriz 2 × 2.'], ['25', 'det(2A) não é (det A)².']],
      steps: ['det(kA) = kⁿ det A.', '2³ · 5 = 40.']},
    {level: 'medium', lesson: 'mat', skill: 'inversa-2x2', kind: 'direct',
      q: 'Qual é a inversa de [[2, 1], [5, 3]]?', a: '[[3, −1], [−5, 2]]',
      wrong: [['[[1/2, 1], [1/5, 1/3]]', 'A inversa não é inverter cada elemento.'], ['[[3, 1], [5, 2]]', 'Os elementos fora da diagonal trocam de sinal.'], ['[[−3, 1], [5, −2]]', 'Os sinais foram trocados na diagonal errada.']],
      steps: ['det = 6 − 5 = 1.', 'Troque a diagonal principal e o sinal dos outros: [[3, −1], [−5, 2]].']},
    {level: 'medium', lesson: 'sis', skill: 'classificacao', kind: 'concept',
      q: 'O sistema x + 2y = 3 e 2x + 4y = 6 é:', a: 'possível e indeterminado',
      wrong: [['possível e determinado', 'D = 4 − 4 = 0: não há solução única.'], ['impossível', 'A 2ª equação é o dobro da 1ª: não há contradição.'], ['homogêneo', 'Os termos independentes não são zero.']],
      steps: ['D = 1 · 4 − 2 · 2 = 0.', '2ª = 2 × 1ª: as equações são a mesma → infinitas soluções.']},
    {level: 'hard', lesson: 'sis', skill: 'escalonamento', kind: 'multi-step',
      q: 'Resolva o sistema x + y + z = 6; y + z = 5; z = 3.', a: '(1, 2, 3)',
      wrong: [['(3, 2, 1)', 'z = 3 é dado na 3ª equação.'], ['(1, 5, 3)', 'y = 5 − z = 2.'], ['(6, 5, 3)', 'Esses são os termos independentes.']],
      steps: ['z = 3.', 'y = 5 − 3 = 2.', 'x = 6 − 2 − 3 = 1.']},
    {level: 'hard', lesson: 'sis', skill: 'sistema-3-contexto', kind: 'context',
      q: 'Num café: 1 café + 1 pão + 1 suco = R$ 14,50; 2 cafés + 1 pão = R$ 11; 1 café + 2 sucos = R$ 16. Quanto custa o suco?', a: 'R$ 6,50',
      wrong: [['R$ 5,00', 'R$ 5 é o preço do pão.'], ['R$ 3,00', 'R$ 3 é o preço do café.'], ['R$ 8,00', 'R$ 8 = 16 ÷ 2 ignora o café na 3ª equação.']],
      steps: ['p = 11 − 2c; s = (16 − c)/2.', '2c + 22 − 4c + 16 − c = 29 → c = 3.', 'p = 5; s = 6,5.']},
    {level: 'hard', lesson: 'sis', skill: 'parametro', kind: 'multi-step',
      q: 'Para qual valor de k o sistema x + ky = 1 e 2x + 6y = 3 NÃO tem solução única?', a: 'k = 3',
      wrong: [['k = 6', 'D = 6 − 2k = 0 → k = 3.'], ['k = 2', 'Com k = 2, D = 2 ≠ 0.'], ['k = 0', 'Com k = 0, D = 6 ≠ 0.']],
      steps: ['D = 1 · 6 − k · 2 = 6 − 2k.', 'D = 0 → k = 3.']},
    {level: 'hard', lesson: 'mat', skill: 'produto-nao-comutativo', kind: 'concept',
      q: 'Sendo A = [[1, 1], [0, 1]] e B = [[1, 0], [1, 1]], qual afirmação é correta?', a: 'AB = [[2, 1], [1, 1]] e BA = [[1, 1], [1, 2]], logo AB ≠ BA',
      wrong: [['AB = BA, porque as duas são triangulares', 'Calcule os dois produtos: são diferentes.'], ['AB = BA = I', 'Nenhum dos produtos é a identidade.'], ['AB não existe', 'São 2 × 2: o produto existe.']],
      steps: ['AB: linha 1 → (1 + 1, 0 + 1) = (2, 1); linha 2 → (1, 1).', 'BA: linha 1 → (1, 1); linha 2 → (1, 1 + 1) = (1, 2).']},
    {level: 'hard', lesson: 'mat', skill: 'det-area', kind: 'interpretation',
      q: 'A matriz [[2, 0], [0, 3]] transforma figuras do plano. Um quadrado de área 5 cm² vira uma figura de que área?', a: '30 cm²',
      wrong: [['10 cm²', 'As áreas ficam multiplicadas pelo determinante (6), não por 2.'], ['25 cm²', '5 · 5 não tem relação.'], ['11 cm²', 'Somar 2 + 3 ao valor não é a regra.']],
      steps: ['det = 6.', 'Área nova: 5 · 6 = 30 cm².']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'mat', skill: 'tabela-matriz', kind: 'context',
      q: 'Uma loja vende camisas (R$ 40) e bermudas (R$ 60). A matriz de vendas tem linhas = dias (seg, ter) e colunas = produtos (camisa, bermuda): [[3, 2], [5, 1]]. Qual é o faturamento de terça?', a: 'R$ 260',
      wrong: [['R$ 240', 'R$ 240 é o faturamento de segunda.'], ['R$ 500', 'R$ 500 soma os dois dias.'], ['R$ 600', '5 · 60 + 1 · 40 troca os preços.'], ['R$ 6', '5 + 1 conta peças, não reais.']],
      steps: ['Terça: 5 camisas e 1 bermuda.', '5 · 40 + 1 · 60 = 260.']},
    {style: 'vestibular', lesson: 'mat', skill: 'det3', kind: 'direct',
      q: 'O determinante de [[2, 0, 1], [1, 3, 0], [0, 1, 4]] é:', a: '25',
      wrong: [['24', 'Faltou o produto 1 · 1 · 1 = 1 na diagonal descendo.'], ['23', 'O produto 1 · 1 · 1 é de uma diagonal descendo: soma-se, não se subtrai.'], ['−25', 'As diagonais subindo dão 0.'], ['26', 'Descendo: 2·3·4 + 0·0·0 + 1·1·1 = 25.']],
      steps: ['Descendo: 24 + 0 + 1 = 25.', 'Subindo: 1·3·0 + 2·0·1 + 0·1·4 = 0.', 'det = 25.']},
    {style: 'concurso', lesson: 'sis', skill: 'sistema-3-contexto', kind: 'context',
      q: 'Três amigos, A, B e C, têm juntos R$ 90. A tem R$ 10 a mais que B, e C tem o dobro de B. Quanto tem C?', a: 'R$ 40',
      wrong: [['R$ 20', 'R$ 20 é o valor de B.'], ['R$ 30', 'R$ 30 é o valor de A.'], ['R$ 45', 'B + 10 + B + 2B = 90 → B = 20; C = 40.'], ['R$ 50', 'C é o dobro de B = 20.']],
      steps: ['(B + 10) + B + 2B = 90 → 4B = 80 → B = 20.', 'C = 40.']},
    {style: 'concurso', lesson: 'mat', skill: 'det-produto', kind: 'concept',
      q: 'Se det A = 3 e det B = −2 (ambas 2 × 2), quanto vale det(AB)?', a: '−6',
      wrong: [['1', 'det(AB) = det A · det B, não a soma.'], ['6', '3 · (−2) = −6.'], ['−1,5', 'Não se dividem os determinantes.'], ['5', 'det A − det B não é a propriedade.']],
      steps: ['det(AB) = det A · det B = −6.']},
    {style: 'faculdade', lesson: 'sis', skill: 'homogeneo', kind: 'interpretation',
      q: 'Um sistema homogêneo A·X = 0, com A quadrada e det A ≠ 0, tem:', a: 'apenas a solução nula',
      wrong: [['infinitas soluções', 'Isso acontece quando det A = 0.'], ['nenhuma solução', 'X = 0 sempre é solução de um sistema homogêneo.'], ['exatamente duas soluções', 'Sistemas lineares têm 0, 1 ou infinitas soluções.'], ['soluções que dependem de B', 'Num sistema homogêneo, B = 0.']],
      steps: ['X = 0 é sempre solução.', 'det A ≠ 0 → solução única: a nula.']},
  ],

  summary: `
- **Matriz m × n:** m linhas, n colunas; aᵢⱼ = linha i, coluna j.
- **Soma:** elemento a elemento (mesma ordem). **Produto:** linha × coluna; (m × n)(n × p) = m × p. **AB ≠ BA** em geral.
- **Identidade:** 1 na diagonal, 0 no resto. A·I = A.
- **det 2 × 2:** ad − bc. **3 × 3:** Sarrus.
- **det = 0** se há linha nula, linhas iguais ou proporcionais.
- **det(kA) = kⁿ det A; det(AB) = det A · det B.**
- **Inversa 2 × 2:** (1/det)·[[d, −b], [−c, a]].
- **Cramer:** x = Dₓ/D, y = D_y/D.
- **D ≠ 0:** uma solução. **D = 0:** infinitas ou nenhuma.
`,

  cards: [
    ['a₂₃ significa', 'Elemento da linha 2, coluna 3.'],
    ['Quando existe o produto AB?', 'Quando o número de colunas de A = número de linhas de B.'],
    ['det [[a, b], [c, d]]', 'ad − bc.'],
    ['AB = BA sempre?', 'Não; o produto de matrizes não é comutativo.'],
    ['Linhas proporcionais', 'Determinante zero.'],
    ['det(kA) para A n × n', 'kⁿ · det A.'],
    ['Regra de Cramer', 'x = Dₓ/D (troca a coluna de x pelos termos independentes).'],
    ['Sistema com D ≠ 0', 'Possível e determinado (uma solução).'],
    ['Inversa de [[a, b], [c, d]]', '(1/(ad − bc))·[[d, −b], [−c, a]].'],
    ['Sistema homogêneo', 'Termos independentes zero; sempre tem a solução nula.'],
  ],

  minitest: [
    {lesson: 'mat', skill: 'det2', kind: 'direct', q: 'Qual é o determinante de [[5, 2], [3, 4]]?', a: '14',
      wrong: [['26', 'det = ad − bc, não ad + bc.'], ['−14', '20 − 6 = 14.'], ['7', 'Faltou multiplicar: 5 · 4 − 2 · 3.'], ['0', 'As linhas não são proporcionais.']],
      steps: ['5 · 4 − 2 · 3 = 14.']},
    {lesson: 'mat', skill: 'condicao-produto', kind: 'concept', q: 'Se A é 3 × 2 e B é 2 × 5, qual é a ordem de AB?', a: '3 × 5',
      wrong: [['2 × 2', 'Os números do meio somem.'], ['5 × 3', 'É linhas de A × colunas de B.'], ['não existe', 'Colunas de A (2) = linhas de B (2).'], ['6 × 10', 'Não se multiplicam as ordens.']],
      steps: ['(3 × 2)(2 × 5) → 3 × 5.']},
    {lesson: 'mat', skill: 'produto-matrizes', kind: 'direct', q: 'Calcule [[1, 2], [3, 4]] · [[5], [6]].', a: '[[17], [39]]',
      wrong: [['[[5, 12], [15, 24]]', 'Isso não é o produto linha × coluna.'], ['[[11], [23]]', '1 · 5 + 2 · 6 = 17.'], ['[[6], [8]]', 'Isso soma em vez de multiplicar.'], ['[[17, 39]]', 'O resultado é 2 × 1.']],
      steps: ['1·5 + 2·6 = 17; 3·5 + 4·6 = 39.']},
    {lesson: 'sis', skill: 'cramer', kind: 'direct', q: 'No sistema x + y = 5 e x − y = 1, quanto vale D (determinante dos coeficientes)?', a: '−2',
      wrong: [['2', '1 · (−1) − 1 · 1 = −2.'], ['0', 'As retas não são paralelas.'], ['6', '6 é a soma dos termos independentes.'], ['−1', 'D = ad − bc = −1 − 1.']],
      steps: ['D = 1 · (−1) − 1 · 1 = −2.']},
    {lesson: 'sis', skill: 'classificacao', kind: 'concept', q: 'O sistema x + y = 2 e x + y = 5 é:', a: 'impossível',
      wrong: [['possível e determinado', 'x + y não pode valer 2 e 5 ao mesmo tempo.'], ['possível e indeterminado', 'Não há solução nenhuma.'], ['homogêneo', 'Os termos independentes não são zero.'], ['com solução (1, 1)', '(1, 1) não satisfaz a 2ª equação.']],
      steps: ['As duas equações se contradizem.', 'Sistema impossível.']},
  ],
  review: 'questões 1 e 3 → seções 2.2 e 2.3; questão 2 → seção 2.2; questões 4 e 5 → seção 2.4.',
};
