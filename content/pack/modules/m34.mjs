// Pack de Matemática · Módulo 34 · Demonstrações, teoria dos números e matemática discreta
export default {
  number: 34, id: 'math.m42', title: 'Demonstrações, teoria dos números e matemática discreta', level: 'Nível 4 · Avançado',
  lessons: {log: 'math.m42.t01', ind: 'math.m42.t02', euc: 'math.m42.t03', mod: 'math.m42.t04', gra: 'math.m42.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- ler implicações, negar afirmações e escrever demonstrações diretas, por contrapositiva e por absurdo;
- provar fórmulas e propriedades por indução matemática;
- calcular o MDC pelo algoritmo de Euclides e escrevê-lo como combinação (Bézout);
- calcular restos de potências grandes com congruências;
- modelar problemas com grafos e usar graus, caminhos eulerianos e árvores.

**Pré-requisitos.** Módulo 1 (divisibilidade, MMC e MDC), módulo 12 (progressões), módulo 19 (combinatória) e o raciocínio lógico do módulo 25.

**Por que importa.**

- **Escola:** explica por que as regras de divisibilidade funcionam.
- **ENEM:** calendários, ciclos e restos aparecem em problemas de padrão.
- **Vestibular:** restos de potências, MDC e lógica são temas clássicos.
- **Concurso:** raciocínio lógico (negação, contrapositiva) é cobrado em quase todas as provas.
- **Faculdade:** base de Computação (algoritmos, criptografia, redes) e de toda a Matemática pura.
`,

  theory: `
## 2.1 Lógica e técnicas de demonstração

“Se P, então Q” (P → Q) só é falsa quando P é verdadeira e Q é falsa.

| Forma | Escrita | Equivale a P → Q? |
| --- | --- | --- |
| Recíproca | Q → P | Não |
| Inversa | não P → não Q | Não |
| Contrapositiva | não Q → não P | Sim |

A negação de “todo x é P” é “**existe** x que não é P”. Um **contraexemplo** derruba uma afirmação universal.

Técnicas: **direta** (de P até Q), **contrapositiva** e **absurdo** (supor o contrário e chegar a uma contradição). Traduções úteis: par = 2k; ímpar = 2k + 1.

## 2.2 Indução matemática

Para provar que uma afirmação vale para todo n ≥ 1:

1. **Base:** verifique para n = 1.
2. **Passo:** supondo que vale para n (hipótese de indução), prove para n + 1.

Exemplo clássico:

$$
1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}
$$

## 2.3 Divisibilidade e algoritmo de Euclides

**Divisão euclidiana:** a = bq + r, com 0 ≤ r < b.

**Algoritmo de Euclides:** MDC(a, b) = MDC(b, r). Repita até o resto zerar; o último resto não nulo é o MDC.

**Bézout:** existem inteiros x e y com ax + by = MDC(a, b). Se o MDC é 1, a e b são **primos entre si**.

## 2.4 Congruências

$$
a \\equiv b \\pmod n \\iff n \\text{ divide } a - b
$$

Somas, produtos e potências preservam congruências. Para restos de potências, ache o **ciclo**: por exemplo, 2³ ≡ 1 (mod 7), então 2¹⁰⁰ = (2³)³³·2 ≡ 2.

O **inverso** de a módulo n existe quando MDC(a, n) = 1. Só se pode “cancelar” um fator quando ele é primo com n.

## 2.5 Grafos

Um grafo tem **vértices** e **arestas**; o **grau** de um vértice é o número de arestas nele.

- Soma dos graus = 2 × número de arestas (sempre par).
- Grafo completo Kₙ: n(n − 1)/2 arestas.
- **Caminho euleriano** (cada aresta uma vez) num grafo conexo: existe com 0 ou 2 vértices de grau ímpar.
- **Árvore:** conexa, sem ciclos; com n vértices tem n − 1 arestas.
`,

  examples: `
**Exemplo 1 (contrapositiva).** Prove: se n² é ímpar, então n é ímpar.

1. Contrapositiva: se n é par, então n² é par.
2. n = 2k → n² = 4k² = 2(2k²), que é par.

**Resposta:** provado pela contrapositiva.

**Exemplo 2 (indução).** Prove que 2ⁿ ≥ n + 1 para todo n ≥ 1.

1. Base: 2¹ = 2 ≥ 2.
2. Passo: 2ⁿ⁺¹ = 2·2ⁿ ≥ 2(n + 1) = 2n + 2 ≥ n + 2.

**Resposta:** vale para todo n ≥ 1.

**Exemplo 3 (Euclides).** Calcule MDC(1 071, 462).

1. 1 071 = 462·2 + 147.
2. 462 = 147·3 + 21.
3. 147 = 21·7 + 0.

**Resposta:** 21.

**Exemplo 4 (congruência).** Qual o resto de 5²⁰²⁶ na divisão por 6?

1. 5 ≡ −1 (mod 6).
2. (−1)²⁰²⁶ = 1.

**Resposta:** 1.

**Exemplo 5 (grafos).** Numa festa com 10 pessoas, é possível que cada uma aperte a mão de exatamente 3 outras?

1. Soma dos graus = 10·3 = 30, que é par.
2. Arestas = 15. É possível (ex.: dois pentágonos ligados ponto a ponto).

**Resposta:** sim, com 15 apertos de mão.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Provar com exemplos | “Vale para 1, 2 e 3, logo para todos” | Use variáveis ou indução |
| Recíproca no lugar da contrapositiva | “Par → múltiplo de 4” | Só não Q → não P equivale |
| Negar “todo” com “nenhum” | não (todos passaram) = ninguém passou | Algum não passou |
| Pular a base da indução | Só o passo | Sem base, nada começa |
| MDC = 0 no fim de Euclides | último resto 0 | Último resto não nulo |
| Reduzir expoente módulo n | 2¹⁰⁰ mod 7 com 100 mod 7 | Use o tamanho do ciclo (3) |
| Soma dos graus ímpar | graus 3, 3, 3 | Impossível: a soma é sempre par |
`,

  shortcut: `
**O atalho (−1 simplifica tudo).** Quando a base é “um a menos” que o módulo, troque por −1:

- 9¹⁰⁰ mod 10: 9 ≡ −1 → (−1)¹⁰⁰ = 1 → o último algarismo é **1**.
- 6⁵⁵ mod 7: 6 ≡ −1 → (−1)⁵⁵ = −1 ≡ **6**.
- 10ⁿ mod 11 alterna entre 1 e −1: daí a regra de divisibilidade por 11 (soma alternada dos algarismos).

**Por que funciona.** Se a ≡ −1 (mod n), então aᵏ ≡ (−1)ᵏ, que é 1 para k par e −1 (ou seja, n − 1) para k ímpar.

**Quando não usar.**

- Quando a base não é próxima de um múltiplo do módulo: procure o ciclo das potências.
- No resultado final, troque −1 por n − 1 (restos ficam entre 0 e n − 1).
- O expoente nunca se reduz módulo n; só pelo tamanho do ciclo.
`,

  application: `
**Criptografia RSA, a que protege a internet.** Quando você entra num site com cadeado, seu celular usa aritmética modular:

1. O site escolhe dois primos enormes p e q e publica n = p·q e um número e.
2. Para cifrar uma mensagem m, calcula-se c = mᵉ mod n: uma potência modular, feita rapidamente com o truque dos ciclos.
3. Só quem conhece p e q consegue achar a chave d, o **inverso de e** módulo (p − 1)(q − 1), calculado com o algoritmo de Euclides estendido (Bézout).

Exemplo de brinquedo: p = 3, q = 11, n = 33, (p − 1)(q − 1) = 20, e = 3. O inverso de 3 módulo 20 é d = 7 (3·7 = 21 ≡ 1). A mensagem 4 vira 4³ = 64 ≡ 31 (mod 33); decifrando, 31⁷ ≡ 4 (mod 33).

Toda a segurança depende de que fatorar n gigante é muito difícil, enquanto Euclides e potências modulares são rapidíssimos.
`,

  exercises: [
    {level: 'easy', lesson: 'log', skill: 'contrapositiva', kind: 'concept',
      q: 'Qual é a contrapositiva de “se um quadrilátero é quadrado, então é retângulo”?', a: 'Se não é retângulo, então não é quadrado.',
      wrong: [['Se é retângulo, então é quadrado.', 'Essa é a recíproca, e é falsa.'], ['Se não é quadrado, então não é retângulo.', 'Essa é a inversa.'], ['É quadrado e não é retângulo.', 'Isso é a negação.']],
      steps: ['não Q → não P.']},
    {level: 'easy', lesson: 'log', skill: 'contraexemplo', kind: 'concept',
      q: 'Qual número é contraexemplo para “todo múltiplo de 3 é ímpar”?', a: '6',
      wrong: [['9', '9 é ímpar.'], ['3', '3 é ímpar.'], ['4', '4 não é múltiplo de 3.']],
      steps: ['6 é múltiplo de 3 e par.']},
    {level: 'easy', lesson: 'ind', skill: 'formula', kind: 'direct',
      q: 'Usando 1 + 2 + … + n = n(n + 1)/2, quanto é 1 + 2 + … + 50?', a: '1 275',
      wrong: [['2 550', 'Faltou dividir por 2.'], ['1 250', '50·51/2 = 1 275.'], ['1 225', 'Isso é até 49.']],
      steps: ['50·51/2 = 1 275.']},
    {level: 'easy', lesson: 'euc', skill: 'divisao', kind: 'direct',
      q: 'Na divisão de 100 por 7, quais são o quociente e o resto?', a: 'q = 14, r = 2',
      wrong: [['q = 14, r = 3', '7·14 = 98; 100 − 98 = 2.'], ['q = 13, r = 9', 'O resto deve ser menor que 7.'], ['q = 15, r = −5', 'O resto não pode ser negativo.']],
      steps: ['100 = 7·14 + 2.']},
    {level: 'easy', lesson: 'euc', skill: 'mdc', kind: 'direct',
      q: 'Qual é o MDC(84, 36)?', a: '12',
      wrong: [['6', '84 = 36·2 + 12; 36 = 12·3.'], ['4', '12 também divide os dois.'], ['252', '252 é o MMC.']],
      steps: ['Último resto não nulo: 12.']},
    {level: 'easy', lesson: 'mod', skill: 'resto', kind: 'direct',
      q: 'Quanto vale 58 mod 9?', a: '4',
      wrong: [['6', '9·6 = 54; o resto é 4.'], ['13', 'O resto é menor que 9.'], ['5', '5 + 8 = 13 → 1 + 3 = 4.']],
      steps: ['58 = 9·6 + 4.']},
    {level: 'easy', lesson: 'gra', skill: 'soma-graus', kind: 'direct',
      q: 'Um grafo tem 12 arestas. Qual é a soma dos graus?', a: '24',
      wrong: [['12', 'Cada aresta conta duas vezes.'], ['6', 'Multiplica-se por 2.'], ['144', 'Não é 12².']],
      steps: ['2·12 = 24.']},
    {level: 'easy', lesson: 'gra', skill: 'arvore', kind: 'concept',
      q: 'Uma árvore com 20 vértices tem quantas arestas?', a: '19',
      wrong: [['20', 'Árvore: n − 1.'], ['190', '190 é K₂₀.'], ['40', 'Não é 2n.']],
      steps: ['n − 1 = 19.']},
    {level: 'medium', lesson: 'log', skill: 'negacao', kind: 'concept',
      q: 'Qual é a negação de “existe um número real x com x² < 0”?', a: 'Para todo real x, x² ≥ 0.',
      wrong: [['Existe x com x² > 0.', 'Isso não contradiz a frase original.'], ['Para todo real x, x² > 0.', 'x = 0 dá x² = 0; a negação é ≥.'], ['Não existe x com x² ≥ 0.', 'Troca a desigualdade errada.']],
      steps: ['não (existe x: P) = para todo x: não P.']},
    {level: 'medium', lesson: 'ind', skill: 'passo', kind: 'multi-step',
      q: 'No passo indutivo de 1 + 2 + … + n = n(n + 1)/2, o que se obtém ao somar (n + 1) ao lado direito?', a: '(n + 1)(n + 2)/2',
      wrong: [['n(n + 2)/2', 'Coloque (n + 1) em evidência.'], ['(n + 1)²/2', 'Fica (n + 1)(n/2 + 1).'], ['(n + 2)/2', 'Falta o fator (n + 1).']],
      steps: ['n(n + 1)/2 + (n + 1) = (n + 1)(n + 2)/2.']},
    {level: 'medium', lesson: 'euc', skill: 'euclides', kind: 'multi-step',
      q: 'Qual é o MDC(1 071, 462)?', a: '21',
      wrong: [['147', '147 é o primeiro resto.'], ['7', '21 também divide os dois.'], ['3', '21 é maior e divide os dois.']],
      steps: ['1 071 = 462·2 + 147.', '462 = 147·3 + 21.', '147 = 21·7.']},
    {level: 'medium', lesson: 'mod', skill: 'potencia', kind: 'multi-step',
      q: 'Qual é o resto de 2⁵⁰ por 7?', a: '4',
      wrong: [['1', '50 não é múltiplo de 3.'], ['2', '50 = 3·16 + 2 → 2² = 4.'], ['50 mod 7 = 1', 'O expoente se reduz pelo ciclo 3.']],
      steps: ['2³ ≡ 1 (mod 7).', '50 = 48 + 2 → 2² = 4.']},
    {level: 'medium', lesson: 'mod', skill: 'calendario', kind: 'context',
      q: 'Hoje é sábado. Que dia da semana será daqui a 100 dias?', a: 'Segunda-feira',
      wrong: [['Sábado', '100 não é múltiplo de 7.'], ['Domingo', '100 ≡ 2 (mod 7).'], ['Terça-feira', 'São 2 dias à frente.']],
      steps: ['100 = 7·14 + 2.', 'Sábado + 2 = segunda.']},
    {level: 'medium', lesson: 'gra', skill: 'completo', kind: 'context',
      q: 'Num grupo de 15 pessoas, cada uma troca mensagem com todas as outras uma vez. Quantas conversas há?', a: '105',
      wrong: [['210', 'Cada conversa foi contada duas vezes.'], ['225', 'Não é 15².'], ['14', 'Isso é por pessoa.']],
      steps: ['15·14/2 = 105.']},
    {level: 'medium', lesson: 'gra', skill: 'euler', kind: 'interpretation',
      q: 'Um grafo conexo tem 4 vértices de grau ímpar. Existe caminho que use cada aresta exatamente uma vez?', a: 'Não',
      wrong: [['Sim, começando em qualquer vértice', 'Precisa de 0 ou 2 vértices ímpares.'], ['Sim, começando num vértice ímpar', 'Com 4 ímpares não existe.'], ['Depende do número de arestas', 'Depende só dos graus ímpares.']],
      steps: ['4 vértices ímpares > 2.']},
    {level: 'hard', lesson: 'log', skill: 'absurdo', kind: 'multi-step',
      q: 'Na prova por absurdo de que √2 é irracional, de p² = 2q² conclui-se primeiro que:', a: 'p é par',
      wrong: [['q é par', 'Isso vem depois, substituindo p = 2k.'], ['p = q', 'Não decorre.'], ['p é ímpar', 'p² é par, então p é par.']],
      steps: ['p² par → p par.', 'p = 2k → q² = 2k² → q par.']},
    {level: 'hard', lesson: 'ind', skill: 'divisibilidade', kind: 'multi-step',
      q: 'Para provar por indução que 7ⁿ − 1 é múltiplo de 6, qual reescrita o passo usa?', a: '7ⁿ⁺¹ − 1 = 7(7ⁿ − 1) + 6',
      wrong: [['7ⁿ⁺¹ − 1 = 7ⁿ − 1 + 7', '7ⁿ⁺¹ = 7·7ⁿ.'], ['7ⁿ⁺¹ − 1 = 6(7ⁿ − 1) + 1', '7·7ⁿ − 1 = 7(7ⁿ − 1) + 6.'], ['7ⁿ⁺¹ − 1 = (7 − 1)ⁿ⁺¹', 'Potência não se distribui.']],
      steps: ['7·7ⁿ − 7 + 6 = 7(7ⁿ − 1) + 6.']},
    {level: 'hard', lesson: 'euc', skill: 'bezout', kind: 'multi-step',
      q: 'Quais inteiros satisfazem 13x + 5y = 1?', a: 'x = 2, y = −5',
      wrong: [['x = 1, y = −2', '13 − 10 = 3.'], ['x = 2, y = 5', '26 + 25 = 51.'], ['x = −2, y = 3', '−26 + 15 = −11.']],
      steps: ['13·2 − 5·5 = 26 − 25 = 1.']},
    {level: 'hard', lesson: 'mod', skill: 'linear', kind: 'multi-step',
      q: 'Resolva 4x ≡ 3 (mod 9).', a: 'x ≡ 3 (mod 9)',
      wrong: [['x ≡ 3/4', 'Use o inverso de 4 módulo 9.'], ['x ≡ 7 (mod 9)', '7 é o inverso de 4 (28 ≡ 1).'], ['x ≡ 6 (mod 9)', '4·6 = 24 ≡ 6.']],
      steps: ['Inverso de 4: 7.', 'x ≡ 7·3 = 21 ≡ 3.', 'Conferência: 4·3 = 12 ≡ 3.']},
    {level: 'hard', lesson: 'gra', skill: 'graus-impossivel', kind: 'interpretation',
      q: 'Numa festa com 7 pessoas, é possível que cada uma cumprimente exatamente 3 outras?', a: 'Não, pois a soma dos graus seria 21, ímpar',
      wrong: [['Sim, com 21 apertos', 'Arestas = soma/2.'], ['Sim, com 10,5 apertos', 'O número de arestas é inteiro.'], ['Não, porque 3 é ímpar', 'Com 8 pessoas seria possível.']],
      steps: ['7·3 = 21, ímpar.']},
  ],

  exam: [
    {style: 'concurso', lesson: 'log', skill: 'negacao', kind: 'concept',
      q: 'A negação de “todos os servidores chegaram no horário” é:', a: 'Pelo menos um servidor não chegou no horário.',
      wrong: [['Nenhum servidor chegou no horário.', 'Basta um não ter chegado.'], ['Todos os servidores chegaram atrasados.', 'Exagera a negação.'], ['Algum servidor chegou no horário.', 'Compatível com a frase original.'], ['Se um servidor chegou, então todos chegaram.', 'Não é negação.']],
      steps: ['não (todo x é P) = existe x não P.']},
    {style: 'ENEM', lesson: 'mod', skill: 'calendario', kind: 'context',
      q: 'Uma pessoa toma um remédio a cada 8 horas, começando às 7 h de uma segunda-feira. Em que horário será a 20ª dose?', a: '15 h',
      wrong: [['7 h', 'Após 19 intervalos: 152 h.'], ['23 h', '152 ≡ 8 (mod 24): 7 + 8 = 15.'], ['8 h', 'Some 8 ao horário de início.'], ['19 h', '19 é o número de intervalos.']],
      steps: ['20ª dose: 19 intervalos de 8 h = 152 h.', '152 = 24·6 + 8.', '7 + 8 = 15 h.']},
    {style: 'vestibular', lesson: 'mod', skill: 'ultimo-algarismo', kind: 'multi-step',
      q: 'Qual é o algarismo das unidades de 3²⁰²⁵?', a: '3',
      wrong: [['9', '2025 ≡ 1 (mod 4).'], ['7', '3³ termina em 7.'], ['1', '3⁴ termina em 1.'], ['5', 'Potências de 3 não terminam em 5.']],
      steps: ['Ciclo 3, 9, 7, 1.', '2025 = 4·506 + 1 → 3.']},
    {style: 'vestibular', lesson: 'euc', skill: 'mdc', kind: 'context',
      q: 'Duas peças de tecido, de 156 m e 234 m, serão cortadas em pedaços iguais, do maior tamanho possível, sem sobras. Quantos pedaços serão obtidos?', a: '5',
      wrong: [['78', '78 é o tamanho do pedaço.'], ['3', '234/78 = 3, mas falta somar 156/78 = 2.'], ['13', 'Use o MDC 78.'], ['2', 'Falta a outra peça.']],
      steps: ['MDC(156, 234) = 78.', '2 + 3 = 5 pedaços.']},
    {style: 'faculdade', lesson: 'gra', skill: 'euler', kind: 'interpretation',
      q: 'Um carteiro quer percorrer cada rua de um bairro exatamente uma vez. O grafo das esquinas é conexo e tem graus 2, 4, 3, 2, 5, 4. O que se conclui?', a: 'É possível, começando numa esquina de grau ímpar e terminando na outra',
      wrong: [['É impossível, pois há graus ímpares', 'Dois vértices ímpares são permitidos.'], ['É possível começando em qualquer esquina', 'Com 2 ímpares, o caminho vai de um ao outro.'], ['É possível e termina onde começou', 'Circuito exige todos os graus pares.'], ['É impossível, pois há grau 5', 'O valor do grau ímpar não importa.']],
      steps: ['Graus ímpares: 3 e 5.', 'Exatamente 2 → caminho euleriano entre eles.']},
  ],

  summary: `
- **Lógica:** P → Q equivale a não Q → não P; negação de “todo” é “existe… não”.
- **Indução:** base + passo (de n para n + 1).
- **Euclides:** MDC(a, b) = MDC(b, r); último resto não nulo; Bézout ax + by = MDC.
- **Congruências:** mesmo resto; ache o ciclo das potências; use −1 quando possível.
- **Grafos:** soma dos graus = 2 × arestas; Kₙ tem n(n − 1)/2; euleriano com 0 ou 2 ímpares; árvore tem n − 1 arestas.
`,

  cards: [
    ['Contrapositiva de P → Q', 'não Q → não P.'],
    ['Negação de “todo x é P”', 'Existe x que não é P.'],
    ['Etapas da indução', 'Base e passo indutivo.'],
    ['Divisão euclidiana', 'a = bq + r, 0 ≤ r < b.'],
    ['Algoritmo de Euclides', 'MDC(a, b) = MDC(b, r).'],
    ['Teorema de Bézout', 'ax + by = MDC(a, b).'],
    ['a ≡ b (mod n)', 'n divide a − b.'],
    ['Soma dos graus', '2 × número de arestas.'],
    ['Arestas de Kₙ', 'n(n − 1)/2.'],
    ['Arestas de uma árvore', 'n − 1.'],
  ],

  minitest: [
    {lesson: 'log', skill: 'contrapositiva', kind: 'concept', q: 'Qual frase equivale a “se estudo, passo”?', a: 'Se não passo, não estudei.',
      wrong: [['Se passo, estudei.', 'Recíproca.'], ['Se não estudo, não passo.', 'Inversa.'], ['Estudo e não passo.', 'Negação.'], ['Passo se e somente se estudo.', 'Bicondicional é mais forte.']],
      steps: ['Contrapositiva.']},
    {lesson: 'ind', skill: 'etapas', kind: 'concept', q: 'Na indução, além do passo, o que é obrigatório provar?', a: 'A base',
      wrong: [['Um contraexemplo', 'Contraexemplo derruba afirmações.'], ['O caso n = 100', 'A base é o primeiro caso.'], ['A recíproca', 'Não faz parte da indução.'], ['Nada', 'Sem base a cadeia não começa.']],
      steps: ['Base + passo.']},
    {lesson: 'euc', skill: 'mdc', kind: 'direct', q: 'Qual é o MDC(105, 45)?', a: '15',
      wrong: [['5', '15 também divide os dois.'], ['45', '45 não divide 105.'], ['3', '15 é maior.'], ['315', '315 é o MMC.']],
      steps: ['105 = 45·2 + 15; 45 = 15·3.']},
    {lesson: 'mod', skill: 'potencia', kind: 'direct', q: 'Qual é o resto de 4¹⁰¹ por 5?', a: '4',
      wrong: [['1', '4 ≡ −1 e 101 é ímpar.'], ['0', '4¹⁰¹ não é múltiplo de 5.'], ['3', '(−1)¹⁰¹ = −1 ≡ 4.'], ['2', 'Use 4 ≡ −1.']],
      steps: ['4 ≡ −1 (mod 5).', '(−1)¹⁰¹ = −1 ≡ 4.']},
    {lesson: 'gra', skill: 'completo', kind: 'direct', q: 'Quantas arestas tem K₉?', a: '36',
      wrong: [['72', 'Divida por 2.'], ['81', 'Não é 9².'], ['9', 'Número de vértices.'], ['45', '45 é K₁₀.']],
      steps: ['9·8/2 = 36.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
