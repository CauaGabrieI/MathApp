// Pack de Matemática · Módulo 14 · Raciocínio lógico
export default {
  number: 14, id: 'math.m31', title: 'Raciocínio lógico', level: 'Nível 3 · Médio',
  lessons: {log: 'math.m25.t07'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- reconhecer proposições e determinar o valor lógico (verdadeiro ou falso) de proposições compostas;
- usar os conectivos "e", "ou", "ou… ou", "se… então" e "se e somente se" e montar tabelas-verdade;
- negar corretamente proposições compostas e frases com "todo", "algum" e "nenhum";
- reconhecer equivalências (contrapositiva) e argumentos válidos;
- resolver problemas de lógica de associação e de verdades e mentiras.

**Pré-requisitos.** Módulo 13 (conjuntos, união, interseção e complementar).

**Por que importa.**

- **Escola:** a lógica organiza demonstrações em matemática e argumentos em todas as disciplinas.
- **ENEM:** aparece em interpretação de regras, condições e afirmações em textos.
- **Vestibular:** negação de frases e implicações aparecem em provas de matemática e de linguagem.
- **Concurso:** "raciocínio lógico" é disciplina própria em boa parte dos editais, com tabelas-verdade, negações e equivalências.
- **Faculdade:** é a base da computação (circuitos, condições em programas), do direito (argumentação) e da matemática (demonstrações).
`,

  theory: `
## 2.1 Proposições

Uma **proposição** é uma frase declarativa que é **verdadeira (V)** ou **falsa (F)**, nunca as duas.

- "Brasília é a capital do Brasil." é proposição (V).
- "7 é par." é proposição (F).
- "Feche a porta!" e "Que horas são?" **não** são proposições (ordem e pergunta).
- "x + 2 = 5" não é proposição enquanto não se sabe o valor de x (é uma **sentença aberta**).

Proposições simples são indicadas por letras: p, q, r. A **negação** de p, escrita ~p (ou ¬p), tem o valor oposto.

## 2.2 Conectivos e tabela-verdade

| p | q | p ∧ q (e) | p ∨ q (ou) | p → q (se… então) | p ↔ q (se e somente se) |
| --- | --- | --- | --- | --- | --- |
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | F | V | V | F |
| F | F | F | F | V | V |

- **Conjunção (e):** só é V quando as duas são V.
- **Disjunção (ou):** só é F quando as duas são F.
- **Disjunção exclusiva (ou… ou):** V quando exatamente uma é V.
- **Condicional (se p, então q):** só é F quando p é V e q é F.
- **Bicondicional (p se e somente se q):** V quando p e q têm o mesmo valor.

**Por que "F → qualquer coisa" é verdadeiro.** Pense numa promessa: "Se chover, levo o guarda-chuva". A promessa só é quebrada se chover e eu não levar. Se não chover, a promessa não foi descumprida, leve eu o guarda-chuva ou não.

Uma proposição composta com n proposições simples tem uma tabela-verdade de **2ⁿ linhas**.

## 2.3 Negações

$$
\\sim(p \\wedge q) \\equiv \\sim p \\vee \\sim q \\qquad \\sim(p \\vee q) \\equiv \\sim p \\wedge \\sim q
$$

$$
\\sim(p \\rightarrow q) \\equiv p \\wedge \\sim q
$$

(São as leis de De Morgan do Módulo 13: "e" vira "ou", "ou" vira "e".)

- Negar "Ana estuda e trabalha": "Ana não estuda **ou** não trabalha".
- Negar "Se chover, levo o guarda-chuva": "Chove **e** não levo o guarda-chuva".

**Quantificadores:**

| Frase | Negação |
| --- | --- |
| Todo A é B | Algum A não é B |
| Algum A é B | Nenhum A é B |
| Nenhum A é B | Algum A é B |

A negação de "Todos os alunos passaram" **não** é "Nenhum aluno passou": basta um aluno ter reprovado.

## 2.4 Equivalências e argumentos

**Contrapositiva:** p → q é equivalente a ~q → ~p. "Se é carioca, é brasileiro" equivale a "Se não é brasileiro, não é carioca".

**Cuidado:** a **recíproca** (q → p) **não** é equivalente. "Se é brasileiro, é carioca" é falsa.

Outra equivalência útil: p → q ≡ ~p ∨ q ("ou não chove, ou levo o guarda-chuva").

Um **argumento** é **válido** quando, se as premissas forem verdadeiras, a conclusão é obrigatoriamente verdadeira.

- **Modus ponens:** p → q; p; logo q. (Válido.)
- **Modus tollens:** p → q; ~q; logo ~p. (Válido.)
- **Afirmar o consequente:** p → q; q; logo p. (**Inválido**: "se chove, a rua molha; a rua está molhada; logo choveu" ignora que alguém pode ter lavado a rua.)

## 2.5 Problemas de lógica

**Associação:** monte uma **tabela** com pessoas nas linhas e características nas colunas; marque ✗ no que é impossível e ✓ no que é certo. Quando uma linha tem só uma possibilidade, ela é a resposta.

**Verdades e mentiras:** **suponha** que um personagem diz a verdade e veja se aparece contradição. Se aparecer, a suposição é falsa.
`,

  examples: `
**Exemplo 1 (valor lógico).** Sendo p: "3 > 2" (V) e q: "5 é par" (F), determine o valor de p ∧ q, p ∨ q, p → q e q → p.

1. p ∧ q: V e F → F.
2. p ∨ q: V ou F → V.
3. p → q: V → F → F.
4. q → p: F → V → V.

**Resposta:** F, V, F, V.

**Exemplo 2 (negação da condicional).** Negue "Se estudo, passo na prova".

1. ~(p → q) ≡ p ∧ ~q.
2. p: estudo. ~q: não passo.

**Resposta:** "Estudo e não passo na prova."

**Exemplo 3 (quantificador).** Negue "Todos os funcionários usam crachá".

1. Para negar "todo", basta um contraexemplo.
2. "Algum funcionário não usa crachá."

**Resposta:** "Algum funcionário não usa crachá" (ou "Pelo menos um funcionário não usa crachá").

**Exemplo 4 (argumento).** "Se o alarme toca, há fumaça. Não há fumaça. Logo, o alarme não toca." É válido?

1. Forma: p → q; ~q; logo ~p.
2. É o modus tollens.

**Resposta:** válido.

**Exemplo 5 (verdades e mentiras).** Ana, Bruno e Carla: um deles quebrou o vaso. Ana diz: "Foi Bruno". Bruno diz: "Não fui eu". Carla diz: "Não fui eu". Só um diz a verdade. Quem quebrou?

1. Se Ana diz a verdade, Bruno quebrou. Então Bruno mente (ok) e Carla diz a verdade: seriam duas verdades. Contradição.
2. Se Bruno diz a verdade, Ana e Carla mentem. Carla mentindo → Carla quebrou. Ana mentindo → não foi Bruno. Consistente.
3. Conferência: Carla quebrou; Ana mente, Bruno fala a verdade, Carla mente. Só uma verdade. ✓

**Resposta:** Carla.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Negar "todo" com "nenhum" | ~(Todos passaram) = Nenhum passou | Algum não passou |
| Negar o "e" mantendo o "e" | ~(estuda e trabalha) = não estuda e não trabalha | Não estuda OU não trabalha |
| Negar a condicional com outra condicional | ~(Se chove, molha) = Se chove, não molha | Chove E não molha |
| Achar que a recíproca é equivalente | (p → q) ≡ (q → p) | A equivalente é a contrapositiva ~q → ~p |
| Achar que F → V é falso | "Se 2 + 2 = 5, então Lua existe" é F | É V: a condicional só é F em V → F |
| Afirmar o consequente | A rua molhou, logo choveu | Argumento inválido |
| Contar linhas da tabela errado | 3 proposições → 6 linhas | 2³ = 8 linhas |
`,

  shortcut: `
**O atalho (a condicional só falha em "V → F").** Para decidir o valor de uma condicional, procure só a linha proibida: antecedente verdadeiro e consequente falso. Em qualquer outro caso, é verdadeira.

Para negar uma condicional, escreva justamente essa linha: **"p e não q"**. É a "regra do MANÉ": **MA**ntém a primeira, **N**ega a segunda, **E** no meio.

**Por que funciona.** A condicional afirma só que "p acontecendo, q acontece". A única situação que a desmente é p acontecer sem q. A negação de "nunca ocorre p sem q" é "ocorre p sem q".

**Quando não usar.**

- Para a **bicondicional** (se e somente se), a negação é diferente: ~(p ↔ q) ≡ "ou p ou q" (exatamente um).
- Quando a frase tem quantificador ("Todo aluno que estuda passa"), negue o quantificador: "Algum aluno estuda e não passa".
- O "MANÉ" serve para **negar**, não para achar equivalentes; a equivalente é a contrapositiva.
`,

  application: `
**Regras de um sistema.** Um aplicativo de banco tem a regra: "Se a transferência passa de R$ 5 000, então é pedida a senha forte". Um auditor quer testar se a regra é cumprida. Que casos ele precisa verificar?

$$
p \\rightarrow q \\text{ só falha em } p \\wedge \\sim q
$$

Basta procurar transferências **acima** de R$ 5 000 feitas **sem** senha forte. Transferências menores, com ou sem senha forte, não violam a regra. E encontrar uma transferência com senha forte não prova que ela era grande (seria afirmar o consequente). Programadores e auditores usam exatamente esse raciocínio para escrever testes: a lógica diz qual caso pode quebrar a regra e, por isso, onde procurar erros.
`,

  exercises: [
    {level: 'easy', lesson: 'log', skill: 'proposicao', kind: 'concept',
      q: 'Qual das frases é uma proposição?', a: '"O número 15 é primo."',
      wrong: [['"Estude para a prova!"', 'Ordens não são verdadeiras nem falsas.'], ['"Que dia é hoje?"', 'Perguntas não têm valor lógico.'], ['"x + 3 = 10"', 'É uma sentença aberta: depende de x.']],
      steps: ['Proposição é declarativa e tem valor V ou F.', '"15 é primo" é uma afirmação (falsa).']},
    {level: 'easy', lesson: 'log', skill: 'conjuncao', kind: 'direct',
      q: 'Sendo p verdadeira e q falsa, qual é o valor lógico de p ∧ q?', a: 'Falso',
      wrong: [['Verdadeiro', 'A conjunção só é V quando as duas são V.'], ['Depende do assunto', 'O valor depende só dos valores de p e q.'], ['Não tem valor lógico', 'Toda proposição composta tem valor V ou F.']],
      steps: ['V e F = F.']},
    {level: 'easy', lesson: 'log', skill: 'disjuncao', kind: 'direct',
      q: 'Sendo p falsa e q verdadeira, qual é o valor lógico de p ∨ q?', a: 'Verdadeiro',
      wrong: [['Falso', 'A disjunção só é F quando as duas são F.'], ['Depende de qual vem primeiro', 'A ordem não muda o valor do "ou".'], ['Verdadeiro e falso ao mesmo tempo', 'Uma proposição não pode ter os dois valores.']],
      steps: ['F ou V = V.']},
    {level: 'easy', lesson: 'log', skill: 'condicional', kind: 'direct',
      q: 'Qual é o valor lógico de "Se 2 + 2 = 5, então a Terra é plana"?', a: 'Verdadeiro',
      wrong: [['Falso', 'A condicional só é F quando o antecedente é V e o consequente é F; aqui o antecedente é F.'], ['Não tem valor lógico', 'As duas partes são proposições, então a frase tem valor.'], ['Falso, porque a Terra não é plana', 'Com antecedente falso, a condicional é verdadeira.']],
      steps: ['F → F = V.']},
    {level: 'easy', lesson: 'log', skill: 'negacao-simples', kind: 'direct',
      q: 'Qual é a negação de "Ana estuda e trabalha"?', a: 'Ana não estuda ou não trabalha',
      wrong: [['Ana não estuda e não trabalha', 'A negação do "e" troca para "ou".'], ['Ana estuda e não trabalha', 'Basta que uma das duas falhe; essa é só uma possibilidade.'], ['Ana estuda ou trabalha', 'Faltou negar as partes.']],
      steps: ['~(p ∧ q) ≡ ~p ∨ ~q.']},
    {level: 'easy', lesson: 'log', skill: 'negacao-todo', kind: 'direct',
      q: 'Qual é a negação de "Todos os alunos passaram"?', a: 'Algum aluno não passou',
      wrong: [['Nenhum aluno passou', 'Para negar "todos", basta um aluno não ter passado.'], ['Todos os alunos reprovaram', 'Isso é muito mais forte que a negação.'], ['Algum aluno passou', 'Isso é compatível com "todos passaram".']],
      steps: ['~(todo A é B) ≡ algum A não é B.']},
    {level: 'easy', lesson: 'log', skill: 'linhas-tabela', kind: 'direct',
      q: 'Quantas linhas tem a tabela-verdade de uma proposição com 3 proposições simples?', a: '8',
      wrong: [['6', 'Cada proposição tem 2 valores: 2 · 2 · 2.'], ['9', '3² não é a regra; é 2³.'], ['3', 'São todas as combinações de V e F: 2³.']],
      steps: ['2ⁿ com n = 3.', '2³ = 8.']},
    {level: 'easy', lesson: 'log', skill: 'bicondicional', kind: 'direct',
      q: 'Sendo p falsa e q falsa, qual é o valor de p ↔ q?', a: 'Verdadeiro',
      wrong: [['Falso', 'A bicondicional é V quando p e q têm o mesmo valor.'], ['Depende de p → q', 'Basta comparar os valores: iguais → V.'], ['Não está definido', 'A tabela da bicondicional cobre todos os casos.']],
      steps: ['F ↔ F: mesmos valores → V.']},
    {level: 'medium', lesson: 'log', skill: 'negacao-condicional', kind: 'direct',
      q: 'Qual é a negação de "Se estudo, então passo na prova"?', a: 'Estudo e não passo na prova',
      wrong: [['Se não estudo, então não passo na prova', 'Isso é a inversa, não a negação.'], ['Se estudo, então não passo na prova', 'A negação de uma condicional não é outra condicional.'], ['Não estudo e passo na prova', 'Isso não desmente a promessa.']],
      steps: ['~(p → q) ≡ p ∧ ~q.']},
    {level: 'medium', lesson: 'log', skill: 'contrapositiva', kind: 'concept',
      q: 'Qual proposição é equivalente a "Se é carioca, então é brasileiro"?', a: 'Se não é brasileiro, então não é carioca',
      wrong: [['Se é brasileiro, então é carioca', 'Essa é a recíproca, que não é equivalente.'], ['Se não é carioca, então não é brasileiro', 'Essa é a inversa, que não é equivalente.'], ['É carioca e é brasileiro', 'Isso afirma algo sobre uma pessoa específica; não é equivalente à regra.']],
      steps: ['p → q ≡ ~q → ~p (contrapositiva).']},
    {level: 'medium', lesson: 'log', skill: 'negacao-algum', kind: 'direct',
      q: 'Qual é a negação de "Algum político é honesto"?', a: 'Nenhum político é honesto',
      wrong: [['Algum político não é honesto', 'As duas frases podem ser verdadeiras juntas, então não são negação uma da outra.'], ['Todo político é honesto', 'Isso reforça a frase original.'], ['Nem todo político é honesto', 'Isso nega "todo político é honesto", não "algum".']],
      steps: ['~(algum A é B) ≡ nenhum A é B.']},
    {level: 'medium', lesson: 'log', skill: 'valor-composta', kind: 'multi-step',
      q: 'Sendo p: "3 > 2" e q: "5 é par", qual é o valor de (p ∨ q) → q?', a: 'Falso',
      wrong: [['Verdadeiro', 'p ∨ q é V e q é F: V → F = F.'], ['Verdadeiro, porque p é verdadeira', 'O consequente é q, que é F.'], ['Não dá para saber', 'p e q têm valores conhecidos.']],
      steps: ['p = V, q = F.', 'p ∨ q = V.', 'V → F = F.']},
    {level: 'medium', lesson: 'log', skill: 'argumento-valido', kind: 'concept',
      q: '"Se o alarme toca, há fumaça. Não há fumaça. Logo, o alarme não toca." Esse argumento é:', a: 'válido (modus tollens)',
      wrong: [['inválido, porque o alarme pode ter tocado por outro motivo', 'Pela premissa, alarme tocando implica fumaça; sem fumaça, ele não tocou.'], ['válido só se o alarme estiver ligado', 'A validade depende só da forma do argumento.'], ['inválido (afirmação do consequente)', 'Aqui se nega o consequente, que é válido.']],
      steps: ['p → q; ~q; logo ~p: modus tollens.']},
    {level: 'medium', lesson: 'log', skill: 'argumento-invalido', kind: 'concept',
      q: '"Se chove, a rua fica molhada. A rua está molhada. Logo, choveu." Esse argumento é:', a: 'inválido',
      wrong: [['válido (modus ponens)', 'Modus ponens afirma o antecedente; aqui se afirma o consequente.'], ['válido (modus tollens)', 'Modus tollens nega o consequente.'], ['válido, porque chuva molha a rua', 'A rua pode ter sido molhada de outra forma.']],
      steps: ['p → q; q; logo p: afirmar o consequente é inválido.']},
    {level: 'medium', lesson: 'log', skill: 'equivalencia-ou', kind: 'concept',
      q: '"Se chover, levo o guarda-chuva" é equivalente a:', a: 'Não chove ou levo o guarda-chuva',
      wrong: [['Chove ou levo o guarda-chuva', 'p → q ≡ ~p ∨ q: o primeiro termo é negado.'], ['Chove e levo o guarda-chuva', 'Isso afirma que chove.'], ['Não chove e não levo o guarda-chuva', 'Isso é só uma das situações compatíveis.']],
      steps: ['p → q ≡ ~p ∨ q.']},
    {level: 'hard', lesson: 'log', skill: 'verdades-mentiras', kind: 'multi-step',
      q: 'Um vaso foi quebrado por Ana, Bruno ou Carla. Ana: "Foi o Bruno". Bruno: "Não fui eu". Carla: "Não fui eu". Só um deles diz a verdade. Quem quebrou o vaso?', a: 'Carla',
      wrong: [['Bruno', 'Se fosse Bruno, Ana e Carla diriam a verdade.'], ['Ana', 'Se fosse Ana, Bruno e Carla diriam a verdade.'], ['Não é possível saber', 'Só uma hipótese é consistente: Carla.']],
      steps: ['Ana verdadeira → Carla também seria: contradição.', 'Bruno verdadeiro → Carla mente → foi Carla; Ana mente (não foi Bruno). Consistente.']},
    {level: 'hard', lesson: 'log', skill: 'negacao-quantificador-condicional', kind: 'direct',
      q: 'Qual é a negação de "Todo aluno que estuda é aprovado"?', a: 'Algum aluno estuda e não é aprovado',
      wrong: [['Nenhum aluno que estuda é aprovado', 'Basta um contraexemplo.'], ['Todo aluno que não estuda é reprovado', 'Isso não nega a frase.'], ['Algum aluno não estuda e é aprovado', 'Esse caso não contradiz a regra.']],
      steps: ['Negue o "todo" com "algum" e a condicional com "p e não q".']},
    {level: 'hard', lesson: 'log', skill: 'associacao', kind: 'multi-step',
      q: 'Lia, Rui e Téo têm um cão, um gato e um peixe, um animal cada. Lia não tem o cão. Quem tem o peixe é Rui ou Téo. Téo não tem o gato nem o peixe. Quem tem o gato?', a: 'Lia',
      wrong: [['Rui', 'Téo tem o cão; o peixe é de Rui (Lia não pode ter o peixe pela 2ª pista).'], ['Téo', 'Téo não tem o gato.'], ['Não é possível saber', 'As pistas fecham uma única associação.']],
      steps: ['Téo: nem gato nem peixe → cão.', 'Peixe é de Rui ou Téo → Rui.', 'Sobra o gato para Lia.']},
    {level: 'hard', lesson: 'log', skill: 'tautologia', kind: 'concept',
      q: 'Qual proposição é sempre verdadeira (tautologia), quaisquer que sejam p e q?', a: 'p ∨ ~p',
      wrong: [['p ∧ ~p', 'p e ~p nunca são V juntas: é sempre F (contradição).'], ['p → q', 'Falha quando p é V e q é F.'], ['p ∧ q', 'Falha quando alguma é F.']],
      steps: ['p ∨ ~p: uma das duas é sempre V.']},
    {level: 'hard', lesson: 'log', skill: 'negacao-ou-exclusivo', kind: 'direct',
      q: 'Qual é a negação de "Ou Rui viaja, ou Rui trabalha" (exatamente uma das duas)?', a: 'Rui viaja se e somente se trabalha',
      wrong: [['Rui não viaja e não trabalha', 'Esse é só um dos casos da negação; viajar e trabalhar também a torna verdadeira.'], ['Rui viaja e trabalha', 'Também é só um dos casos.'], ['Ou Rui não viaja, ou não trabalha', 'Essa tem o mesmo valor da frase original.']],
      steps: ['"Ou… ou" é V quando os valores diferem.', 'A negação é V quando os valores são iguais: bicondicional.']},
  ],

  exam: [
    {style: 'concurso', lesson: 'log', skill: 'negacao-condicional', kind: 'direct',
      q: 'A negação de "Se o servidor é aprovado no estágio, então é efetivado" é:', a: 'O servidor é aprovado no estágio e não é efetivado.',
      wrong: [['Se o servidor não é aprovado no estágio, então não é efetivado.', 'Essa é a inversa.'], ['Se o servidor é efetivado, então é aprovado no estágio.', 'Essa é a recíproca.'], ['O servidor não é aprovado no estágio e é efetivado.', 'Esse caso não contradiz a condicional.'], ['O servidor não é aprovado no estágio ou não é efetivado.', 'Essa é a negação de "é aprovado E é efetivado".']],
      steps: ['~(p → q) ≡ p ∧ ~q.']},
    {style: 'concurso', lesson: 'log', skill: 'contrapositiva', kind: 'concept',
      q: 'Uma afirmação equivalente a "Se Paulo é juiz, então Paulo é formado em Direito" é:', a: 'Se Paulo não é formado em Direito, então Paulo não é juiz.',
      wrong: [['Se Paulo é formado em Direito, então Paulo é juiz.', 'Recíproca: não é equivalente.'], ['Se Paulo não é juiz, então não é formado em Direito.', 'Inversa: não é equivalente.'], ['Paulo é juiz e é formado em Direito.', 'Isso afirma fatos; a original é uma condição.'], ['Paulo é juiz ou é formado em Direito.', 'A equivalente com "ou" é "não é juiz ou é formado".']],
      steps: ['Contrapositiva: ~q → ~p.']},
    {style: 'vestibular', lesson: 'log', skill: 'negacao-todo', kind: 'interpretation',
      q: 'Um fiscal afirmou: "Todos os produtos desta loja estão dentro da validade". Para provar que o fiscal errou, basta:', a: 'encontrar um produto fora da validade',
      wrong: [['mostrar que nenhum produto está na validade', 'Isso é mais do que o necessário.'], ['encontrar um produto dentro da validade', 'Isso é compatível com a afirmação.'], ['verificar todos os produtos da loja', 'Um único contraexemplo já basta.'], ['mostrar que a maioria está fora da validade', 'Basta um.']],
      steps: ['A negação de "todo" é "algum não".', 'Um contraexemplo derruba a afirmação.']},
    {style: 'ENEM', lesson: 'log', skill: 'condicional-regra', kind: 'context',
      q: 'Regra de um clube: "Se o sócio tem menos de 18 anos, então precisa de autorização para usar a piscina". Quatro fichas mostram: (1) 16 anos; (2) 25 anos; (3) com autorização; (4) sem autorização. Quais fichas precisam ser verificadas para checar a regra?', a: '1 e 4',
      wrong: [['1 e 3', 'Quem tem autorização não viola a regra, qualquer que seja a idade.'], ['Todas', 'A ficha 2 (adulto) e a ficha 3 (com autorização) não podem violar a regra.'], ['Só a 1', 'A ficha 4 pode ser de um menor sem autorização.'], ['2 e 3', 'Esses casos nunca violam a regra.']],
      steps: ['A regra só falha em "menor de 18 E sem autorização".', 'Verifique o menor (1) e quem está sem autorização (4).']},
    {style: 'faculdade', lesson: 'log', skill: 'equivalencia-codigo', kind: 'interpretation',
      q: 'Num programa, a condição "if not (a > 0 and b > 0)" é equivalente a:', a: 'a <= 0 or b <= 0',
      wrong: [['a <= 0 and b <= 0', 'A negação do "and" vira "or" (De Morgan).'], ['a < 0 or b < 0', 'A negação de a > 0 é a <= 0 (inclui o zero).'], ['not a > 0 and b > 0', 'Isso nega só a primeira condição.'], ['a > 0 or b > 0', 'Faltou negar as condições.']],
      steps: ['~(p ∧ q) ≡ ~p ∨ ~q.', '~(a > 0) é a ≤ 0.']},
  ],

  summary: `
- **Proposição:** frase declarativa V ou F. Perguntas, ordens e sentenças abertas não são.
- **e (∧):** V só se as duas V. **ou (∨):** F só se as duas F.
- **se… então (→):** F só em V → F. **se e somente se (↔):** V quando iguais.
- **Tabela-verdade:** 2ⁿ linhas.
- **Negações:** ~(p ∧ q) = ~p ∨ ~q; ~(p ∨ q) = ~p ∧ ~q; ~(p → q) = p ∧ ~q.
- **Quantificadores:** ~(todo) = algum não; ~(algum) = nenhum; ~(nenhum) = algum.
- **Equivalentes de p → q:** ~q → ~p (contrapositiva) e ~p ∨ q. A recíproca NÃO é.
- **Válidos:** modus ponens, modus tollens. **Inválido:** afirmar o consequente.
- **Problemas:** tabela de associação; hipótese e contradição para verdades e mentiras.
`,

  cards: [
    ['Quando p ∧ q é verdadeira?', 'Só quando p e q são verdadeiras.'],
    ['Quando p → q é falsa?', 'Só quando p é V e q é F.'],
    ['Negação de p → q', 'p ∧ ~q ("mantém, nega, e").'],
    ['Negação de "Todo A é B"', 'Algum A não é B.'],
    ['Negação de "Algum A é B"', 'Nenhum A é B.'],
    ['Contrapositiva de p → q', '~q → ~p (equivalente).'],
    ['~(p ∨ q)', '~p ∧ ~q.'],
    ['Linhas da tabela-verdade com n proposições', '2ⁿ.'],
    ['Modus tollens', 'p → q; ~q; logo ~p.'],
    ['"A rua molhou, logo choveu" é válido?', 'Não: afirma o consequente.'],
  ],

  minitest: [
    {lesson: 'log', skill: 'condicional', kind: 'direct', q: 'Sendo p verdadeira e q falsa, qual é o valor de p → q?', a: 'Falso',
      wrong: [['Verdadeiro', 'V → F é o único caso falso.'], ['Depende de q → p', 'O valor é dado pela tabela de p → q.'], ['Não está definido', 'A tabela cobre todos os casos.'], ['Verdadeiro e falso', 'Uma proposição tem um único valor.']],
      steps: ['V → F = F.']},
    {lesson: 'log', skill: 'negacao-ou', kind: 'direct', q: 'Qual é a negação de "Vou ao cinema ou ao teatro"?', a: 'Não vou ao cinema e não vou ao teatro',
      wrong: [['Não vou ao cinema ou não vou ao teatro', 'A negação do "ou" troca para "e".'], ['Vou ao cinema e ao teatro', 'Isso não nega a frase.'], ['Vou ao cinema e não vou ao teatro', 'Isso é compatível com a frase original.'], ['Se não vou ao cinema, vou ao teatro', 'Isso é equivalente à original, não a negação.']],
      steps: ['~(p ∨ q) ≡ ~p ∧ ~q.']},
    {lesson: 'log', skill: 'negacao-nenhum', kind: 'direct', q: 'Qual é a negação de "Nenhum gato late"?', a: 'Algum gato late',
      wrong: [['Todo gato late', 'Basta um gato latir.'], ['Algum gato não late', 'Isso é compatível com a original.'], ['Nenhum gato mia', 'Muda o assunto.'], ['Todo gato não late', 'Isso é a mesma afirmação da original.']],
      steps: ['~(nenhum A é B) ≡ algum A é B.']},
    {lesson: 'log', skill: 'contrapositiva', kind: 'concept', q: 'Qual é a contrapositiva de "Se chove, então a rua molha"?', a: 'Se a rua não molha, então não chove',
      wrong: [['Se a rua molha, então chove', 'Essa é a recíproca.'], ['Se não chove, então a rua não molha', 'Essa é a inversa.'], ['Chove e a rua não molha', 'Essa é a negação.'], ['Se chove, a rua não molha', 'Isso nega só o consequente.']],
      steps: ['~q → ~p.']},
    {lesson: 'log', skill: 'linhas-tabela', kind: 'direct', q: 'Quantas linhas tem a tabela-verdade de (p ∧ q) → (r ∨ s)?', a: '16',
      wrong: [['8', 'São 4 proposições simples: 2⁴.'], ['4', '4 é o número de proposições.'], ['32', '2⁵ seria para 5 proposições.'], ['12', 'A regra é 2ⁿ, não 3n.']],
      steps: ['p, q, r, s: 4 proposições.', '2⁴ = 16.']},
  ],
  review: 'questão 1 → seção 2.2; questões 2 e 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.2.',
};
