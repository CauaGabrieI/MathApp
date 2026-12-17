// Pack de Matemática · Módulo 13 · Conjuntos, lógica e intervalos
export default {
  number: 13, id: 'math.m30', title: 'Conjuntos, lógica e intervalos', level: 'Nível 3 · Médio',
  lessons: {conj: 'math.m01.t15'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- descrever conjuntos por enumeração e por propriedade, e usar a notação ∈, ⊂, ∅;
- fazer união, interseção, diferença e complementar, e representá-los em diagramas de Venn;
- resolver problemas de contagem com dois e três conjuntos (o "princípio da inclusão-exclusão");
- escrever e operar intervalos reais na reta numérica;
- contar subconjuntos e reconhecer o conjunto das partes.

**Pré-requisitos.** Módulo 4 (conjuntos numéricos e reta) e módulo 9 (inequações).

**Por que importa.**

- **Escola:** a linguagem de conjuntos aparece em domínio de funções, soluções de inequações e probabilidade.
- **ENEM:** problemas de pesquisa ("quantos leem os dois jornais?") com diagrama de Venn são comuns.
- **Vestibular:** inclusão-exclusão com três conjuntos e operações com intervalos.
- **Concurso:** conjuntos e diagramas são clássicos de raciocínio lógico.
- **Faculdade:** é a linguagem básica de toda a matemática, da lógica, dos bancos de dados (consultas com E/OU) e da probabilidade.
`,

  theory: `
## 2.1 Conjuntos e pertinência

Um **conjunto** é uma coleção de objetos, chamados **elementos**. Pode ser descrito:

- **por enumeração:** A = {2, 4, 6, 8};
- **por propriedade:** A = {x ∈ ℕ | x é par, 0 < x < 10} (lê-se "x natural tal que...").

**Pertinência** liga elemento e conjunto: 4 ∈ A (4 pertence a A), 5 ∉ A.

**Inclusão** liga conjunto e conjunto: B ⊂ A (B está contido em A) quando todo elemento de B está em A. Assim, {2, 4} ⊂ A, mas não se escreve 2 ⊂ A.

O **conjunto vazio** ∅ = { } não tem elementos e está contido em qualquer conjunto. O **conjunto universo** U contém todos os elementos considerados.

**Número de subconjuntos.** Um conjunto com n elementos tem **2ⁿ subconjuntos**. Por quê: para montar um subconjunto, cada elemento tem 2 escolhas, entrar ou não entrar; pelo princípio multiplicativo, 2 · 2 · … · 2 = 2ⁿ. O conjunto de todos eles é o **conjunto das partes**, P(A).

## 2.2 Operações

- **União** A ∪ B: elementos que estão em A **ou** em B (ou nos dois).
- **Interseção** A ∩ B: elementos que estão em A **e** em B.
- **Diferença** A − B: elementos de A que **não** estão em B.
- **Complementar** de A (em U), Aᶜ ou Ā: elementos de U que não estão em A.

Com A = {1, 2, 3, 4} e B = {3, 4, 5}: A ∪ B = {1, 2, 3, 4, 5}, A ∩ B = {3, 4}, A − B = {1, 2}, B − A = {5}.

Se A ∩ B = ∅, os conjuntos são **disjuntos**.

**Leis de De Morgan:** (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ e (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ. "Não (A ou B)" é "não A e não B".

## 2.3 Contagem com diagramas de Venn

Representamos cada conjunto por uma região fechada; as regiões que se sobrepõem são as interseções. O número de elementos de um conjunto é indicado por n(A).

$$
n(A \\cup B) = n(A) + n(B) - n(A \\cap B)
$$

**Por que se subtrai a interseção.** Somando n(A) e n(B), os elementos que estão nos dois são contados **duas vezes**. Subtraindo n(A ∩ B) uma vez, cada um passa a ser contado uma só vez.

Para três conjuntos:

$$
n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(A \\cap C) - n(B \\cap C) + n(A \\cap B \\cap C)
$$

**Estratégia segura:** preencha o diagrama **de dentro para fora**: primeiro a interseção de todos, depois as interseções de dois (descontando o centro), depois as partes "só A", "só B".

## 2.4 Intervalos reais

Um **intervalo** é um conjunto de números reais entre dois extremos.

| Notação | Significado | Na reta |
| --- | --- | --- |
| [a, b] | a ≤ x ≤ b | bolinhas cheias |
| ]a, b[ ou (a, b) | a < x < b | bolinhas vazias |
| [a, b[ | a ≤ x < b | cheia em a, vazia em b |
| [a, +∞[ | x ≥ a | cheia em a, seta para a direita |
| ]−∞, b[ | x < b | vazia em b, seta para a esquerda |

O infinito nunca é incluído (sempre colchete aberto), porque não é um número.

**Operar intervalos:** desenhe os dois na mesma reta, um abaixo do outro. A interseção é a parte comum às duas faixas; a união, tudo o que estiver em pelo menos uma.

Exemplo: [1, 5[ ∩ [3, 8] = [3, 5[ e [1, 5[ ∪ [3, 8] = [1, 8].
`,

  examples: `
**Exemplo 1 (operações).** Sendo U = {1, 2, …, 10}, A = {números pares} e B = {múltiplos de 3}, determine A ∩ B, A ∪ B e (A ∪ B)ᶜ.

1. A = {2, 4, 6, 8, 10}; B = {3, 6, 9}.
2. A ∩ B = {6}; A ∪ B = {2, 3, 4, 6, 8, 9, 10}.
3. (A ∪ B)ᶜ = {1, 5, 7}.

**Resposta:** {6}; {2, 3, 4, 6, 8, 9, 10}; {1, 5, 7}.

**Exemplo 2 (dois conjuntos).** Numa turma de 40 alunos, 25 gostam de futebol, 18 de vôlei e 8 dos dois. Quantos não gostam de nenhum?

1. n(F ∪ V) = 25 + 18 − 8 = 35.
2. Nenhum: 40 − 35 = 5.

**Resposta:** 5 alunos.

**Exemplo 3 (três conjuntos).** Numa pesquisa com 100 pessoas sobre os aplicativos A, B e C: 50 usam A, 40 usam B, 30 usam C, 15 usam A e B, 10 usam A e C, 12 usam B e C, e 5 usam os três. Quantas não usam nenhum?

1. n(A ∪ B ∪ C) = 50 + 40 + 30 − 15 − 10 − 12 + 5 = 88.
2. Nenhum: 100 − 88 = 12.

**Resposta:** 12 pessoas.

**Exemplo 4 (subconjuntos).** Quantos subconjuntos tem {a, b, c, d}? E quantos têm exatamente 2 elementos?

1. Total: 2⁴ = 16.
2. Com 2 elementos: ab, ac, ad, bc, bd, cd = 6.

**Resposta:** 16 subconjuntos, 6 com dois elementos.

**Exemplo 5 (intervalos).** Sendo A = [−2, 4[ e B = ]1, 6], determine A ∩ B, A ∪ B e A − B.

1. Interseção (parte comum): ]1, 4[.
2. União: [−2, 6].
3. A − B: o que está em A e não em B: [−2, 1] (o 1 entra, porque não está em B).

**Resposta:** ]1, 4[; [−2, 6]; [−2, 1].
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Usar ⊂ entre elemento e conjunto | 2 ⊂ {1, 2} | 2 ∈ {1, 2}; {2} ⊂ {1, 2} |
| Somar sem tirar a interseção | 25 + 18 = 43 gostam de algum | 25 + 18 − 8 = 35 |
| Ler "só A" como n(A) | 25 gostam só de futebol | Só futebol: 25 − 8 = 17 |
| Esquecer o vazio e o próprio conjunto como subconjuntos | {a, b} tem 2 subconjuntos | ∅, {a}, {b}, {a, b}: 4 |
| Fechar o colchete no infinito | [3, +∞] | [3, +∞[ |
| Confundir "e" com "ou" | A ∩ B = "está em A ou B" | ∩ é "e"; ∪ é "ou" |
| Errar o complementar da união | (A ∪ B)ᶜ = Aᶜ ∪ Bᶜ | É Aᶜ ∩ Bᶜ (De Morgan) |
`,

  shortcut: `
**O atalho (preencher o Venn de dentro para fora).** Em problemas de pesquisa, nunca comece pelos números "totais" de cada conjunto. Comece pelo centro:

1. Escreva a interseção de todos.
2. Nas interseções de dois, escreva o dado **menos o centro**.
3. Nas regiões "só A", escreva n(A) menos tudo o que já está dentro de A.
4. Some todas as regiões e compare com o total.

**Por que funciona.** Cada região do diagrama representa um grupo de pessoas que não se sobrepõe a nenhum outro. Preenchendo de dentro para fora, cada pessoa é contada exatamente uma vez, e a soma das regiões dá a união sem precisar decorar a fórmula.

**Quando não usar.**

- Com dois conjuntos e uma única pergunta (quantos em pelo menos um?), a fórmula n(A) + n(B) − n(A ∩ B) é mais rápida.
- Quando a incógnita é justamente o centro, monte uma equação com a fórmula de três conjuntos.
- Com quatro ou mais conjuntos, o diagrama fica confuso; use a fórmula geral ou uma tabela.
`,

  application: `
**Filtros de busca.** Uma loja virtual tem 1 200 produtos. 300 estão em promoção, 450 têm frete grátis e 120 têm as duas coisas. Um cliente filtra "em promoção **ou** com frete grátis".

$$
n(P \\cup F) = 300 + 450 - 120 = 630
$$

Aparecem 630 produtos. Se ele marcar "em promoção **e** com frete grátis", aparecem só 120. Os filtros das lojas, as buscas no Google com AND/OR e as consultas em bancos de dados funcionam exatamente como união e interseção. Entender isso evita surpresas: marcar mais filtros com "E" **diminui** os resultados; com "OU", **aumenta**.
`,

  exercises: [
    {level: 'easy', lesson: 'conj', skill: 'pertinencia-inclusao', kind: 'concept',
      q: 'Sendo A = {1, 2, 3}, qual sentença é verdadeira?', a: '{2} ⊂ A',
      wrong: [['2 ⊂ A', '2 é elemento: escreve-se 2 ∈ A.'], ['{2} ∈ A', '{2} é um conjunto; os elementos de A são números.'], ['4 ∈ A', '4 não está em A.']],
      steps: ['Elemento-conjunto: ∈. Conjunto-conjunto: ⊂.', '{2} é subconjunto de A.']},
    {level: 'easy', lesson: 'conj', skill: 'uniao', kind: 'direct',
      q: 'Sendo A = {1, 2, 3, 4} e B = {3, 4, 5}, determine A ∪ B.', a: '{1, 2, 3, 4, 5}',
      wrong: [['{3, 4}', '{3, 4} é a interseção.'], ['{1, 2, 3, 4, 3, 4, 5}', 'Num conjunto, cada elemento aparece uma só vez.'], ['{1, 2, 5}', 'Os elementos comuns também estão na união.']],
      steps: ['Junte todos os elementos, sem repetir.']},
    {level: 'easy', lesson: 'conj', skill: 'intersecao', kind: 'direct',
      q: 'Sendo A = {1, 2, 3, 4} e B = {3, 4, 5}, determine A ∩ B.', a: '{3, 4}',
      wrong: [['{1, 2, 3, 4, 5}', 'Essa é a união.'], ['{1, 2}', '{1, 2} é A − B.'], ['∅', '3 e 4 estão nos dois.']],
      steps: ['Elementos que estão em A e em B: 3 e 4.']},
    {level: 'easy', lesson: 'conj', skill: 'diferenca', kind: 'direct',
      q: 'Sendo A = {1, 2, 3, 4} e B = {3, 4, 5}, determine B − A.', a: '{5}',
      wrong: [['{1, 2}', '{1, 2} é A − B.'], ['{3, 4}', 'Esses estão nos dois, então saem.'], ['{1, 2, 5}', 'Isso junta A − B e B − A.']],
      steps: ['Elementos de B que não estão em A: 5.']},
    {level: 'easy', lesson: 'conj', skill: 'numero-subconjuntos', kind: 'direct',
      q: 'Quantos subconjuntos tem um conjunto com 4 elementos?', a: '16',
      wrong: [['4', 'Além dos unitários, há o vazio, os de 2, de 3 e o próprio conjunto.'], ['8', '8 = 2³ seria para 3 elementos.'], ['15', 'Faltou contar o conjunto vazio.']],
      steps: ['2ⁿ com n = 4.', '2⁴ = 16.']},
    {level: 'easy', lesson: 'conj', skill: 'intervalo-notacao', kind: 'concept',
      q: 'Qual intervalo representa os números reais x com −2 < x ≤ 5?', a: ']−2, 5]',
      wrong: [['[−2, 5]', 'O −2 não está incluído (<).'], [']−2, 5[', 'O 5 está incluído (≤).'], ['[−2, 5[', 'Os colchetes foram trocados.']],
      steps: ['−2 excluído: ]−2. 5 incluído: 5].']},
    {level: 'easy', lesson: 'conj', skill: 'venn-dois', kind: 'context',
      q: 'Numa turma de 40 alunos, 25 gostam de futebol, 18 de vôlei e 8 dos dois. Quantos gostam de pelo menos um?', a: '35',
      wrong: [['43', 'Os 8 que gostam dos dois foram contados duas vezes.'], ['27', '27 = 35 − 8: são os que gostam de só um.'], ['5', '5 é o número dos que não gostam de nenhum.']],
      steps: ['25 + 18 − 8 = 35.']},
    {level: 'easy', lesson: 'conj', skill: 'complementar', kind: 'direct',
      q: 'Sendo U = {1, 2, …, 10} e A = {números pares de U}, qual é o complementar de A?', a: '{1, 3, 5, 7, 9}',
      wrong: [['{2, 4, 6, 8, 10}', 'Esse é o próprio A.'], ['∅', 'O complementar tem os elementos de U fora de A.'], ['{1, 2, …, 10}', 'Esse é U.']],
      steps: ['Aᶜ = U − A.', 'Os ímpares: {1, 3, 5, 7, 9}.']},
    {level: 'medium', lesson: 'conj', skill: 'venn-so-um', kind: 'context',
      q: 'Numa turma de 40 alunos, 25 gostam de futebol, 18 de vôlei e 8 dos dois. Quantos gostam só de futebol?', a: '17',
      wrong: [['25', '25 inclui os 8 que gostam dos dois.'], ['10', '10 é o número dos que gostam só de vôlei.'], ['33', '25 + 8 conta a interseção a mais.']],
      steps: ['Só futebol: 25 − 8 = 17.']},
    {level: 'medium', lesson: 'conj', skill: 'operacoes-multiplos', kind: 'direct',
      q: 'Em U = {1, …, 10}, A = {pares} e B = {múltiplos de 3}. Quantos elementos tem (A ∪ B)ᶜ?', a: '3',
      wrong: [['4', 'A ∪ B tem 7 elementos: {2, 3, 4, 6, 8, 9, 10}.'], ['7', '7 é o número de elementos de A ∪ B.'], ['2', '(A ∪ B)ᶜ = {1, 5, 7}.']],
      steps: ['A ∪ B = {2, 3, 4, 6, 8, 9, 10}.', 'Complementar: {1, 5, 7}: 3 elementos.']},
    {level: 'medium', lesson: 'conj', skill: 'intervalo-intersecao', kind: 'direct',
      q: 'Sendo A = [−2, 4[ e B = ]1, 6], determine A ∩ B.', a: ']1, 4[',
      wrong: [['[1, 4]', 'O 1 não está em B e o 4 não está em A.'], ['[−2, 6]', 'Essa é a união.'], [']1, 4]', 'O 4 não pertence a A.']],
      steps: ['Parte comum: entre 1 e 4.', '1 excluído (B) e 4 excluído (A): ]1, 4[.']},
    {level: 'medium', lesson: 'conj', skill: 'intervalo-uniao', kind: 'direct',
      q: 'Sendo A = [1, 5[ e B = [3, 8], determine A ∪ B.', a: '[1, 8]',
      wrong: [['[3, 5[', 'Essa é a interseção.'], ['[1, 8[', 'O 8 pertence a B.'], [']1, 8]', 'O 1 pertence a A.']],
      steps: ['Tudo que está em pelo menos um: de 1 a 8.', '1 e 8 incluídos: [1, 8].']},
    {level: 'medium', lesson: 'conj', skill: 'de-morgan', kind: 'concept',
      q: 'Pelas leis de De Morgan, o complementar de A ∪ B é:', a: 'Aᶜ ∩ Bᶜ',
      wrong: [['Aᶜ ∪ Bᶜ', 'Esse é o complementar de A ∩ B.'], ['A ∩ B', 'Não estar em A nem em B não é estar nos dois.'], ['A − B', 'A − B ainda contém elementos de A.']],
      steps: ['"Não (A ou B)" = "não A e não B".', '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ.']},
    {level: 'medium', lesson: 'conj', skill: 'venn-incognita', kind: 'multi-step',
      q: 'Numa pesquisa com 60 pessoas, 35 leem o jornal A, 30 leem o B e 10 não leem nenhum. Quantas leem os dois?', a: '15',
      wrong: [['5', '35 + 30 − x = 50 dá x = 15.'], ['25', 'O total dos que leem algum é 50, não 40.'], ['10', '10 é o número dos que não leem nenhum.']],
      steps: ['Leem algum: 60 − 10 = 50.', '35 + 30 − x = 50 → x = 15.']},
    {level: 'medium', lesson: 'conj', skill: 'subconjuntos-tamanho', kind: 'direct',
      q: 'Quantos subconjuntos de {a, b, c, d} têm exatamente 2 elementos?', a: '6',
      wrong: [['4', 'São ab, ac, ad, bc, bd e cd.'], ['8', '8 seria 2³, sem relação com o pedido.'], ['12', 'ab e ba são o mesmo subconjunto: a ordem não importa.']],
      steps: ['Liste: ab, ac, ad, bc, bd, cd.', 'São 6.']},
    {level: 'hard', lesson: 'conj', skill: 'venn-tres', kind: 'multi-step',
      q: 'Em 100 pessoas: 50 usam o aplicativo A, 40 o B, 30 o C; 15 usam A e B, 10 A e C, 12 B e C; 5 usam os três. Quantas não usam nenhum?', a: '12',
      wrong: [['0', 'A soma 50 + 40 + 30 conta várias pessoas mais de uma vez.'], ['17', 'Faltou somar de volta os 5 que usam os três.'], ['7', 'A interseção tripla se soma uma vez só, não duas.']],
      steps: ['n(A ∪ B ∪ C) = 120 − 37 + 5 = 88.', 'Nenhum: 100 − 88 = 12.']},
    {level: 'hard', lesson: 'conj', skill: 'venn-tres-so-um', kind: 'multi-step',
      q: 'Com os dados anteriores (A 50, B 40, C 30; A∩B 15, A∩C 10, B∩C 12; os três 5), quantas pessoas usam só o aplicativo A?', a: '30',
      wrong: [['25', 'Subtraia de 50 as regiões dentro de A: 10 (só A e B) + 5 (só A e C) + 5 (os três).'], ['50', '50 inclui quem usa A com outros.'], ['35', 'O centro (5) também deve ser descontado.']],
      steps: ['Centro: 5. Só A e B: 10. Só A e C: 5.', 'Só A: 50 − 10 − 5 − 5 = 30.']},
    {level: 'hard', lesson: 'conj', skill: 'intervalo-diferenca', kind: 'direct',
      q: 'Sendo A = [−2, 4[ e B = ]1, 6], determine A − B.', a: '[−2, 1]',
      wrong: [['[−2, 1[', 'O 1 não pertence a B, então continua em A − B.'], [']4, 6]', ']4, 6] é parte de B − A.'], ['[−2, 4[', 'É preciso tirar a parte comum ]1, 4[.']],
      steps: ['A − B = A sem a parte ]1, 6].', 'Sobra [−2, 1], com o 1 incluído.']},
    {level: 'hard', lesson: 'conj', skill: 'partes', kind: 'multi-step',
      q: 'Um conjunto A tem 64 subconjuntos. Quantos elementos tem A, e quantos subconjuntos NÃO vazios ele tem?', a: '6 elementos; 63 subconjuntos não vazios',
      wrong: [['8 elementos; 63 subconjuntos não vazios', '2⁸ = 256, não 64.'], ['6 elementos; 64 subconjuntos não vazios', 'Um dos 64 é o vazio.'], ['32 elementos; 63 subconjuntos não vazios', '64 = 2⁶, não 2 × 32.']],
      steps: ['2ⁿ = 64 → n = 6.', 'Tirando o vazio: 63.']},
    {level: 'hard', lesson: 'conj', skill: 'venn-contexto', kind: 'context',
      q: 'Uma loja tem 1 200 produtos: 300 em promoção, 450 com frete grátis e 120 com as duas coisas. Quantos produtos NÃO têm nenhum dos dois benefícios?', a: '570',
      wrong: [['450', '1 200 − 750 esquece que 120 foram contados duas vezes.'], ['630', '630 é o número dos que têm pelo menos um benefício.'], ['690', '1 200 − 630 = 570.']],
      steps: ['n(P ∪ F) = 300 + 450 − 120 = 630.', 'Nenhum: 1 200 − 630 = 570.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'conj', skill: 'venn-contexto', kind: 'context',
      q: 'Uma escola perguntou a 200 alunos que línguas estudam fora da escola: 80 estudam inglês, 50 estudam espanhol e 100 não estudam nenhuma das duas. Quantos estudam as duas?', a: '30',
      wrong: [['0', 'Os que estudam alguma são 100, e 80 + 50 = 130 passa disso.'], ['50', '50 é o número de alunos de espanhol.'], ['70', '70 = 200 − 130 não é a interseção.'], ['130', '130 é a soma sem descontar a interseção.']],
      steps: ['Estudam alguma: 200 − 100 = 100.', '80 + 50 − x = 100 → x = 30.']},
    {style: 'vestibular', lesson: 'conj', skill: 'venn-tres', kind: 'multi-step',
      q: 'Numa pesquisa, 70 pessoas usam a rede X, 60 a Y e 50 a Z; 30 usam X e Y, 25 X e Z, 20 Y e Z; 10 usam as três. Quantas pessoas usam pelo menos uma das redes?', a: '115',
      wrong: [['180', '180 é a soma sem descontar as interseções.'], ['105', 'Faltou somar de volta os 10 que usam as três.'], ['125', 'A interseção tripla se soma uma vez, não duas.'], ['95', 'A interseção tripla se soma, não se subtrai.']],
      steps: ['70 + 60 + 50 = 180.', '180 − (30 + 25 + 20) + 10 = 180 − 75 + 10 = 115.']},
    {style: 'concurso', lesson: 'conj', skill: 'venn-so-um', kind: 'context',
      q: 'Dos 120 servidores de um órgão, 70 fizeram o curso A, 50 o curso B e 20 fizeram os dois. Quantos fizeram exatamente um curso?', a: '80',
      wrong: [['100', '100 é o número dos que fizeram pelo menos um.'], ['120', 'Nem todos fizeram curso: 20 não fizeram nenhum.'], ['60', 'Só A: 50; só B: 30; total 80.'], ['20', '20 fizeram os dois.']],
      steps: ['Só A: 70 − 20 = 50. Só B: 50 − 20 = 30.', 'Exatamente um: 80.']},
    {style: 'concurso', lesson: 'conj', skill: 'intervalo-intersecao', kind: 'direct',
      q: 'A interseção dos intervalos [−3, 5] e ]2, +∞[ é:', a: ']2, 5]',
      wrong: [['[2, 5]', 'O 2 não pertence a ]2, +∞[.'], ['[−3, +∞[', 'Essa é a união.'], [']2, 5[', 'O 5 pertence aos dois.'], ['[−3, 2]', 'Essa parte está só no primeiro.']],
      steps: ['Parte comum: maior que 2 e até 5.', ']2, 5].']},
    {style: 'faculdade', lesson: 'conj', skill: 'logica-conjuntos', kind: 'interpretation',
      q: 'Numa base de dados, P é o conjunto de clientes que compraram no último mês e Q o dos que moram em SP. A consulta "clientes que NÃO (compraram no último mês OU moram em SP)" corresponde a:', a: 'clientes que não compraram e não moram em SP',
      wrong: [['clientes que não compraram ou não moram em SP', 'Isso é o complementar de P ∩ Q.'], ['clientes que compraram e moram em SP', 'Isso é P ∩ Q, sem negação.'], ['clientes que moram em SP mas não compraram', 'Isso é Q − P.'], ['todos os clientes', 'A negação exclui quem está em P ou em Q.']],
      steps: ['(P ∪ Q)ᶜ = Pᶜ ∩ Qᶜ (De Morgan).', 'Nem compraram, nem moram em SP.']},
  ],

  summary: `
- **∈** elemento-conjunto; **⊂** conjunto-conjunto. ∅ está contido em todos.
- **Subconjuntos:** 2ⁿ (cada elemento entra ou não).
- **∪ (ou):** em pelo menos um. **∩ (e):** nos dois. **A − B:** em A e fora de B. **Aᶜ:** fora de A.
- **De Morgan:** (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ; (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.
- **n(A ∪ B) = n(A) + n(B) − n(A ∩ B).**
- **Três conjuntos:** soma os três, tira as duplas, soma a tripla.
- **Venn:** preencha de dentro para fora.
- **Intervalos:** [ ] inclui; ] [ exclui; infinito sempre aberto. Opere desenhando na reta.
`,

  cards: [
    ['∈ ou ⊂ entre 2 e {1, 2}?', '2 ∈ {1, 2}.'],
    ['Número de subconjuntos de um conjunto com n elementos', '2ⁿ.'],
    ['n(A ∪ B)', 'n(A) + n(B) − n(A ∩ B).'],
    ['A ∩ B em palavras', 'Elementos que estão em A E em B.'],
    ['A − B', 'Elementos de A que não estão em B.'],
    ['(A ∪ B)ᶜ (De Morgan)', 'Aᶜ ∩ Bᶜ.'],
    ['Como preencher um diagrama de Venn?', 'De dentro para fora: comece pela interseção de todos.'],
    [']−2, 5] em desigualdade', '−2 < x ≤ 5.'],
    ['O infinito leva colchete aberto ou fechado?', 'Sempre aberto.'],
    ['Conjuntos disjuntos', 'Têm interseção vazia.'],
  ],

  minitest: [
    {lesson: 'conj', skill: 'intersecao', kind: 'direct', q: 'Sendo A = {2, 4, 6, 8} e B = {1, 2, 3, 4}, determine A ∩ B.', a: '{2, 4}',
      wrong: [['{1, 2, 3, 4, 6, 8}', 'Essa é a união.'], ['{6, 8}', '{6, 8} é A − B.'], ['{1, 3}', '{1, 3} é B − A.'], ['∅', '2 e 4 estão nos dois.']],
      steps: ['Comuns aos dois: 2 e 4.']},
    {lesson: 'conj', skill: 'numero-subconjuntos', kind: 'direct', q: 'Quantos subconjuntos tem {x, y, z}?', a: '8',
      wrong: [['3', 'Faltam o vazio, os de 2 elementos e o próprio conjunto.'], ['6', '2³ = 8.'], ['7', 'Faltou contar o vazio.'], ['9', '3² não é a regra; é 2³.']],
      steps: ['2³ = 8.']},
    {lesson: 'conj', skill: 'venn-dois', kind: 'context', q: 'Em 50 pessoas, 30 tomam café, 25 tomam chá e 10 tomam os dois. Quantas não tomam nenhum?', a: '5',
      wrong: [['0', '30 + 25 = 55 conta os 10 duas vezes.'], ['15', '15 é quem toma só chá.'], ['10', '10 tomam os dois.'], ['45', '45 tomam pelo menos um.']],
      steps: ['Pelo menos um: 30 + 25 − 10 = 45.', 'Nenhum: 50 − 45 = 5.']},
    {lesson: 'conj', skill: 'intervalo-notacao', kind: 'concept', q: 'Qual desigualdade corresponde a [3, +∞[?', a: 'x ≥ 3',
      wrong: [['x > 3', 'O colchete [ indica que o 3 está incluído.'], ['x ≤ 3', 'O intervalo vai para a direita (+∞).'], ['3 ≤ x ≤ ∞', 'O infinito não é número e não é incluído.'], ['x < 3', 'Vai para a direita e inclui o 3.']],
      steps: ['[3 → 3 incluído; +∞ → sem limite superior.', 'x ≥ 3.']},
    {lesson: 'conj', skill: 'intervalo-uniao', kind: 'direct', q: 'Sendo A = [0, 3] e B = ]2, 7[, determine A ∪ B.', a: '[0, 7[',
      wrong: [[']2, 3]', 'Essa é a interseção.'], ['[0, 7]', 'O 7 não está em B.'], [']0, 7[', 'O 0 está em A.'], ['[0, 2]', '[0, 2] é A − B.']],
      steps: ['Tudo que está em pelo menos um: de 0 a 7.', '0 incluído, 7 excluído: [0, 7[.']},
  ],
  review: 'questões 1 e 2 → seções 2.1 e 2.2; questão 3 → seção 2.3; questões 4 e 5 → seção 2.4.',
};
