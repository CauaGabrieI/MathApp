// Pack de Matemática · Módulo 22 · Probabilidade e estatística
export default {
  number: 22, id: 'math.m20', title: 'Probabilidade e estatística', level: 'Nível 3 · Médio',
  lessons: {esp: 'math.m20.t01', equi: 'math.m20.t02', compl: 'math.m20.t03', uni: 'math.m20.t04', indep: 'math.m20.t05', cond: 'math.m20.t06', cont: 'math.m20.t07', etapas: 'math.m20.t08', pcomb: 'math.m24.t02',
    amost: 'math.m23.t01', vies: 'math.m23.t02', corr: 'math.m23.t03', interp: 'math.m23.t04', serie: 'math.m23.t05', box: 'math.m23.t06', normal: 'math.m23.t07', decis: 'math.m23.t08', estint: 'math.m24.t06'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- descrever espaço amostral e eventos e calcular probabilidades em casos equiprováveis;
- usar complementar, união, interseção, independência e probabilidade condicional;
- calcular probabilidades em várias etapas, com árvores e com contagem;
- entender amostragem, viés e a diferença entre correlação e causalidade;
- ler boxplots e séries temporais, usar a ideia de distribuição normal e tomar decisões com dados.

**Pré-requisitos.** Módulo 12 (estatística descritiva), módulo 13 (conjuntos) e módulo 21 (combinatória).

**Por que importa.**

- **Escola:** probabilidade explica jogos, genética, previsão do tempo e pesquisas eleitorais.
- **ENEM:** probabilidade simples, condicional e com contagem, além de leitura crítica de pesquisas, estão em toda prova.
- **Vestibular:** probabilidade condicional e eventos independentes são clássicos.
- **Concurso:** probabilidade e estatística são disciplinas de muitos editais.
- **Faculdade:** é a base de estatística, ciência de dados, medicina baseada em evidências, finanças e seguros.
`,

  theory: `
## 2.1 Espaço amostral e eventos

Um **experimento aleatório** tem resultados imprevisíveis (lançar um dado). O **espaço amostral** Ω é o conjunto de todos os resultados possíveis: no dado, Ω = {1, 2, 3, 4, 5, 6}. Um **evento** é um subconjunto de Ω: "sair par" = {2, 4, 6}.

Quando todos os resultados têm a **mesma chance** (equiprováveis):

$$
P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{\\text{casos favoráveis}}{\\text{casos possíveis}}
$$

P(par no dado) = 3/6 = 1/2. Toda probabilidade está entre 0 (impossível) e 1 (certo).

## 2.2 Complementar, união e interseção

**Complementar:** P(não A) = 1 − P(A). Muito útil para "pelo menos um".

**União (A ou B):**

$$
P(A \\cup B) = P(A) + P(B) - P(A \\cap B)
$$

(É a mesma ideia de contagem do Módulo 13: a interseção foi contada duas vezes.) Se A e B são **mutuamente exclusivos** (não podem ocorrer juntos), P(A ∪ B) = P(A) + P(B).

## 2.3 Condicional e independência

**Probabilidade condicional:** a probabilidade de A **sabendo que** B ocorreu:

$$
P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}
$$

**Por que funciona.** Saber que B ocorreu "encolhe" o espaço amostral para B. Dentro de B, os casos favoráveis são os de A ∩ B.

Ex.: num dado, P(sair 6 | saiu par) = (1/6)/(1/2) = 1/3.

**Independência:** A e B são independentes quando saber de um não muda a chance do outro: P(A | B) = P(A). Nesse caso:

$$
P(A \\cap B) = P(A) \\cdot P(B)
$$

Lançamentos de moedas são independentes: a moeda "não lembra" do resultado anterior.

## 2.4 Várias etapas e contagem

Numa **árvore de probabilidades**, multiplique ao longo dos galhos ("e") e some os caminhos que levam ao evento ("ou").

Ex.: uma urna tem 3 bolas azuis e 2 vermelhas. Tiram-se 2, **sem reposição**. P(duas azuis) = 3/5 · 2/4 = 6/20 = 3/10.

Com **contagem**: P = C(3, 2)/C(5, 2) = 3/10. Os dois caminhos dão o mesmo resultado.

## 2.5 Amostragem, viés, correlação

Uma **amostra** é uma parte da população usada para tirar conclusões sobre o todo. Ela precisa ser **representativa**: idealmente, sorteada (aleatória).

**Viés** é um erro sistemático que distorce o resultado: pesquisar hábitos de leitura só numa livraria, ou fazer uma enquete on-line em que só responde quem quer.

**Correlação não é causalidade.** Duas variáveis podem subir juntas (venda de sorvete e afogamentos) porque ambas dependem de uma terceira (o calor), sem que uma cause a outra.

**Interpolar** (estimar dentro do intervalo dos dados) é razoável; **extrapolar** (fora do intervalo) é arriscado.

## 2.6 Boxplot e distribuição normal

O **boxplot** resume os dados em cinco números: mínimo, Q1, mediana, Q3 e máximo. A "caixa" vai de Q1 a Q3 e contém os 50% centrais. Pontos muito afastados aparecem como **outliers**.

A **distribuição normal** tem forma de sino, simétrica em torno da média μ. Regra prática (68-95-99,7):

- cerca de 68% dos dados ficam entre μ − σ e μ + σ;
- cerca de 95%, entre μ − 2σ e μ + 2σ;
- cerca de 99,7%, entre μ − 3σ e μ + 3σ.

Ex.: alturas com média 170 cm e desvio 8 cm → cerca de 95% entre 154 e 186 cm.
`,

  examples: `
**Exemplo 1 (dois dados).** Lançam-se dois dados. Qual a probabilidade de a soma ser 7?

1. Espaço amostral: 6 · 6 = 36 pares.
2. Soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 pares.
3. P = 6/36 = 1/6.

**Resposta:** 1/6.

**Exemplo 2 (pelo menos um).** Lança-se uma moeda 4 vezes. Qual a probabilidade de sair pelo menos uma cara?

1. Nenhuma cara (4 coroas): (1/2)⁴ = 1/16.
2. Pelo menos uma: 1 − 1/16 = 15/16.

**Resposta:** 15/16.

**Exemplo 3 (condicional por tabela).** Numa escola com 200 alunos, 120 são meninas; 30 meninas e 20 meninos usam óculos. Sorteado um aluno que usa óculos, qual a probabilidade de ser menina?

1. Usam óculos: 30 + 20 = 50.
2. Desses, meninas: 30.
3. P = 30/50 = 3/5.

**Resposta:** 60%.

**Exemplo 4 (sem reposição).** Uma urna tem 3 bolas azuis e 2 vermelhas. Tiram-se duas sem reposição. Qual a probabilidade de serem de cores diferentes?

1. Azul e depois vermelha: 3/5 · 2/4 = 6/20.
2. Vermelha e depois azul: 2/5 · 3/4 = 6/20.
3. Soma: 12/20 = 3/5.

**Resposta:** 3/5.

**Exemplo 5 (normal).** Notas de uma prova têm média 60 e desvio padrão 10, com distribuição aproximadamente normal. Que porcentagem dos alunos tirou mais de 80?

1. 80 = μ + 2σ.
2. Entre 40 e 80 ficam cerca de 95%; fora, 5%, metade de cada lado.
3. Acima de 80: cerca de 2,5%.

**Resposta:** cerca de 2,5%.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Achar que a moeda "compensa" | Depois de 5 caras, coroa é mais provável | Lançamentos independentes: 1/2 sempre |
| Somar probabilidades de eventos que se sobrepõem | P(par ou > 3) = 1/2 + 1/2 = 1 | Tire a interseção {4, 6}: 2/3 |
| Multiplicar eventos dependentes como independentes | Sem reposição: 3/5 · 3/5 | Ajuste o 2º: 3/5 · 2/4 |
| Confundir P(A dado B) com P(B dado A) | P(menina dado óculos) = P(óculos dado menina) | 30/50 ≠ 30/120 |
| Contar (1,6) e (6,1) como um só | Soma 7 com 2 dados: 3/36 | São 6 pares ordenados |
| Concluir causalidade a partir de correlação | Sorvete causa afogamento | Há uma terceira variável (calor) |
| Confiar numa amostra enviesada | Enquete on-line representa todos | Só responde quem quer: viés |
`,

  shortcut: `
**O atalho (complementar para "pelo menos um").** Sempre que aparecer "pelo menos um", calcule a chance de **nenhum** e subtraia de 1:

P(pelo menos um) = 1 − P(nenhum).

Ex.: um remédio tem 10% de chance de causar enjoo. Em 3 pessoas, P(pelo menos uma enjoar) = 1 − 0,9³ = 1 − 0,729 = 0,271.

**Por que funciona.** "Pelo menos um" e "nenhum" são complementares: um ou outro sempre acontece, e nunca os dois. Calcular "nenhum" é um único caso; "pelo menos um" teria muitos casos (exatamente 1, 2, 3…).

**Quando não usar.**

- Para "exatamente um", o complementar não ajuda; conte os casos.
- Se os eventos não são independentes, a chance de "nenhum" não é o produto simples: ajuste cada etapa.
- Para "pelo menos dois", o complementar é "nenhum ou exatamente um".
`,

  application: `
**Um teste positivo significa doença?** Uma doença atinge 1% da população. Um exame acerta 90% dos doentes (dá positivo) e dá falso positivo em 9% dos saudáveis. Uma pessoa testou positivo. Qual a chance de estar doente?

Imagine 10 000 pessoas: 100 doentes (90 testam positivo) e 9 900 saudáveis (891 testam positivo).

$$
P(\\text{doente} \\mid \\text{positivo}) = \\frac{90}{90 + 891} = \\frac{90}{981} \\approx 9{,}2\\%
$$

Apesar de o exame "acertar 90%", só cerca de 9% dos positivos estão de fato doentes, porque a doença é rara e os falsos positivos, numerosos. Por isso médicos pedem um segundo exame antes de confirmar um diagnóstico. A probabilidade condicional evita conclusões precipitadas.
`,

  exercises: [
    {level: 'easy', lesson: 'equi', skill: 'probabilidade-simples', kind: 'direct',
      q: 'Lança-se um dado comum. Qual é a probabilidade de sair um número maior que 4?', a: '1/3',
      wrong: [['1/2', 'Maiores que 4 são só 5 e 6: 2 de 6.'], ['2/3', '2/3 é a chance de sair 4 ou menos.'], ['1/6', 'São 2 resultados favoráveis, não 1.']],
      steps: ['Favoráveis: {5, 6}.', '2/6 = 1/3.']},
    {level: 'easy', lesson: 'esp', skill: 'espaco-amostral', kind: 'concept',
      q: 'Quantos elementos tem o espaço amostral do lançamento de dois dados?', a: '36',
      wrong: [['12', '6 + 6 soma; cada resultado de um dado combina com cada do outro.'], ['11', '11 é o número de somas possíveis (2 a 12).'], ['21', '21 conta pares sem ordem; os dados são distintos.']],
      steps: ['6 · 6 = 36.']},
    {level: 'easy', lesson: 'compl', skill: 'complementar', kind: 'direct',
      q: 'A probabilidade de chover amanhã é 0,35. Qual é a probabilidade de não chover?', a: '0,65',
      wrong: [['0,35', 'Essa é a de chover.'], ['0,5', 'Não há motivo para 50%.'], ['1,35', 'Probabilidade não passa de 1.']],
      steps: ['1 − 0,35 = 0,65.']},
    {level: 'easy', lesson: 'indep', skill: 'independentes', kind: 'concept',
      q: 'Uma moeda honesta deu cara 5 vezes seguidas. Qual é a probabilidade de dar cara no 6º lançamento?', a: '1/2',
      wrong: [['1/64', '1/64 é a chance de 6 caras seguidas, vista antes de começar.'], ['menor que 1/2', 'A moeda não "lembra" os resultados anteriores.'], ['maior que 1/2', 'Cada lançamento é independente.']],
      steps: ['Lançamentos independentes: P(cara) = 1/2.']},
    {level: 'easy', lesson: 'equi', skill: 'baralho', kind: 'direct',
      q: 'Numa urna há 4 bolas vermelhas, 5 azuis e 1 branca. Qual é a probabilidade de sortear uma azul?', a: '1/2',
      wrong: [['5/9', 'O total de bolas é 10, não 9.'], ['1/3', 'Há 3 cores, mas não em quantidades iguais.'], ['1/5', '1/5 = 2/10 não corresponde a nenhuma cor.']],
      steps: ['5/10 = 1/2.']},
    {level: 'easy', lesson: 'amost', skill: 'amostragem', kind: 'concept',
      q: 'Qual é a melhor forma de escolher uma amostra para estimar a opinião dos alunos de uma escola?', a: 'Sortear alunos de todas as turmas',
      wrong: [['Perguntar só aos alunos da biblioteca', 'Quem está na biblioteca pode ter hábitos diferentes: viés.'], ['Perguntar só aos amigos do pesquisador', 'Amigos tendem a pensar parecido: amostra não representativa.'], ['Fazer uma enquete opcional no site', 'Só responde quem quer: viés de autosseleção.']],
      steps: ['A amostra deve ser aleatória e cobrir toda a população.']},
    {level: 'easy', lesson: 'corr', skill: 'correlacao-causalidade', kind: 'interpretation',
      q: 'Nos meses em que se vendem mais sorvetes, há mais afogamentos. O que se pode concluir?', a: 'Há correlação, provavelmente explicada pelo calor',
      wrong: [['Sorvete causa afogamentos', 'Correlação não prova causalidade.'], ['Proibir sorvete reduziria afogamentos', 'Os dois aumentam por causa do calor, não um pelo outro.'], ['Não há relação nenhuma entre os dados', 'Os dados variam juntos: há correlação.']],
      steps: ['As duas variáveis crescem no verão.', 'Terceira variável: temperatura.']},
    {level: 'easy', lesson: 'box', skill: 'boxplot', kind: 'interpretation',
      q: 'Num boxplot, a caixa vai de 20 a 35 e a linha dentro dela está em 28. O que representa o 28?', a: 'A mediana',
      wrong: [['A média', 'O boxplot mostra a mediana, não a média.'], ['A moda', 'A moda não aparece no boxplot.'], ['O 1º quartil', 'O 1º quartil é a borda inferior da caixa (20).']],
      steps: ['A linha dentro da caixa é a mediana (Q2).']},
    {level: 'medium', lesson: 'cont', skill: 'dois-dados', kind: 'direct',
      q: 'Lançam-se dois dados. Qual é a probabilidade de a soma ser 7?', a: '1/6',
      wrong: [['1/11', 'As 11 somas possíveis não são equiprováveis.'], ['1/12', 'Há 6 pares com soma 7, não 3.'], ['7/36', 'São 6 pares favoráveis, não 7.']],
      steps: ['6 pares de 36: 6/36 = 1/6.']},
    {level: 'medium', lesson: 'uni', skill: 'uniao', kind: 'direct',
      q: 'Num dado, qual é a probabilidade de sair par ou maior que 3?', a: '2/3',
      wrong: [['1', 'Somar 1/2 + 1/2 conta duas vezes o 4 e o 6.'], ['1/3', '1/3 é a interseção {4, 6}.'], ['5/6', 'O evento é {2, 4, 5, 6}: 4 de 6.']],
      steps: ['Par: {2, 4, 6}; > 3: {4, 5, 6}.', 'União: {2, 4, 5, 6} → 4/6 = 2/3.']},
    {level: 'medium', lesson: 'compl', skill: 'pelo-menos-um', kind: 'multi-step',
      q: 'Lança-se uma moeda 4 vezes. Qual é a probabilidade de sair pelo menos uma cara?', a: '15/16',
      wrong: [['1/16', '1/16 é a chance de nenhuma cara.'], ['1/2', 'Com 4 lançamentos a chance de alguma cara é bem maior.'], ['4/16', '4/16 é a chance de exatamente uma cara.']],
      steps: ['Nenhuma cara: (1/2)⁴ = 1/16.', '1 − 1/16 = 15/16.']},
    {level: 'medium', lesson: 'cond', skill: 'condicional-tabela', kind: 'context',
      q: 'Numa escola de 200 alunos, 120 são meninas; 30 meninas e 20 meninos usam óculos. Sorteado um aluno de óculos, qual é a probabilidade de ser menina?', a: '3/5',
      wrong: [['1/4', '30/120 é P(óculos | menina), não P(menina | óculos).'], ['3/20', '30/200 é P(menina e óculos).'], ['3/8', '30/80 divide pelo número de meninos; divida pelos que usam óculos (50).']],
      steps: ['De óculos: 50.', 'Meninas entre eles: 30 → 30/50 = 3/5.']},
    {level: 'medium', lesson: 'etapas', skill: 'sem-reposicao', kind: 'multi-step',
      q: 'Uma urna tem 3 bolas azuis e 2 vermelhas. Tiram-se 2, sem reposição. Qual é a probabilidade de as duas serem azuis?', a: '3/10',
      wrong: [['9/25', '9/25 = 3/5 · 3/5 seria com reposição.'], ['3/5', '3/5 é a chance de só a primeira ser azul.'], ['1/2', 'Confira: 3/5 · 2/4 = 6/20.']],
      steps: ['3/5 · 2/4 = 6/20 = 3/10.']},
    {level: 'medium', lesson: 'normal', skill: 'regra-68-95', kind: 'interpretation',
      q: 'Alturas têm média 170 cm e desvio padrão 8 cm, com distribuição aproximadamente normal. Cerca de 95% das pessoas têm altura entre:', a: '154 cm e 186 cm',
      wrong: [['162 cm e 178 cm', 'Esse intervalo (± 1σ) contém cerca de 68%.'], ['146 cm e 194 cm', 'Esse intervalo (± 3σ) contém cerca de 99,7%.'], ['165 cm e 175 cm', 'Esse intervalo não corresponde a um número inteiro de desvios.']],
      steps: ['95% ≈ μ ± 2σ.', '170 ± 16: de 154 a 186.']},
    {level: 'medium', lesson: 'vies', skill: 'vies', kind: 'interpretation',
      q: 'Uma revista de viagens pergunta a seus leitores quantas viagens fazem por ano e conclui que "o brasileiro viaja 4 vezes por ano". Qual é o problema?', a: 'A amostra é enviesada: leitores dessa revista viajam mais que a média',
      wrong: [['A amostra é pequena demais, mas sem viés', 'O problema principal é quem foi ouvido, não só quantos.'], ['Não há problema, porque os leitores são brasileiros', 'Ser brasileiro não torna a amostra representativa.'], ['O erro está na conta da média', 'O erro está na escolha da amostra.']],
      steps: ['Quem lê revista de viagens tende a viajar mais.', 'Amostra não representativa → viés.']},
    {level: 'hard', lesson: 'etapas', skill: 'cores-diferentes', kind: 'multi-step',
      q: 'Uma urna tem 3 bolas azuis e 2 vermelhas. Tiram-se 2, sem reposição. Qual é a probabilidade de serem de cores diferentes?', a: '3/5',
      wrong: [['3/10', '3/10 conta só "azul depois vermelha"; falta "vermelha depois azul".'], ['12/25', '12/25 seria com reposição.'], ['1/2', 'Some os dois caminhos: 6/20 + 6/20.']],
      steps: ['AV: 3/5 · 2/4 = 6/20; VA: 2/5 · 3/4 = 6/20.', 'Total: 12/20 = 3/5.']},
    {level: 'hard', lesson: 'cond', skill: 'teste-diagnostico', kind: 'context',
      q: 'Uma doença atinge 1% da população. Um exame dá positivo em 90% dos doentes e em 9% dos saudáveis. Uma pessoa testou positivo. Qual é, aproximadamente, a chance de estar doente?', a: '9%',
      wrong: [['90%', '90% é P(positivo | doente), não P(doente | positivo).'], ['1%', 'O teste positivo aumenta a chance, mas pouco.'], ['50%', 'Em 10 000 pessoas: 90 doentes positivos contra 891 saudáveis positivos.']],
      steps: ['10 000 pessoas: 100 doentes (90 positivos); 9 900 saudáveis (891 positivos).', '90/981 ≈ 9,2%.']},
    {level: 'hard', lesson: 'pcomb', skill: 'probabilidade-combinacao', kind: 'multi-step',
      q: 'Numa turma de 6 meninas e 4 meninos, sorteiam-se 3 alunos. Qual é a probabilidade de serem todos meninas?', a: '1/6',
      wrong: [['3/5', '3/5 é a chance de uma só menina num sorteio.'], ['27/125', '(3/5)³ supõe reposição.'], ['1/2', 'C(6, 3)/C(10, 3) = 20/120.']],
      steps: ['C(6, 3) = 20; C(10, 3) = 120.', '20/120 = 1/6.']},
    {level: 'hard', lesson: 'compl', skill: 'pelo-menos-um-nao-moeda', kind: 'context',
      q: 'Um remédio causa enjoo em 10% das pessoas. Três pessoas tomam o remédio. Qual é a probabilidade de pelo menos uma enjoar?', a: '0,271',
      wrong: [['0,3', 'Somar 3 · 0,1 conta casos repetidos.'], ['0,001', '0,001 é a chance de as três enjoarem.'], ['0,729', '0,729 é a chance de ninguém enjoar.']],
      steps: ['Nenhuma: 0,9³ = 0,729.', '1 − 0,729 = 0,271.']},
    {level: 'hard', lesson: 'interp', skill: 'extrapolacao', kind: 'interpretation',
      q: 'Uma criança cresceu 6 cm por ano dos 4 aos 10 anos. Um modelo linear prevê que aos 40 anos ela terá 2,9 m. O que está errado?', a: 'É uma extrapolação: o modelo só vale no intervalo dos dados',
      wrong: [['A conta está errada, deveria ser 2,5 m', 'O problema não é a conta, é usar o modelo fora do intervalo.'], ['O crescimento deveria ser exponencial', 'O crescimento humano para; nenhum dos dois modelos vale aos 40.'], ['Nada, modelos lineares sempre valem', 'O crescimento humano para na adolescência.']],
      steps: ['Os dados vão de 4 a 10 anos.', 'Prever aos 40 é extrapolar para muito fora do intervalo.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'cond', skill: 'condicional-tabela', kind: 'context',
      q: 'Uma pesquisa com 500 pessoas mostrou: 300 usam transporte público, das quais 120 têm carro; das 200 que não usam, 150 têm carro. Sorteando-se uma pessoa que tem carro, a probabilidade de ela usar transporte público é de cerca de:', a: '44%',
      wrong: [['40%', '120/300 é P(carro | usa transporte).'], ['24%', '120/500 é P(carro e transporte).'], ['54%', 'Os que têm carro são 270; 120/270 ≈ 44%.'], ['60%', '300/500 é P(usa transporte), sem condição.']],
      steps: ['Têm carro: 120 + 150 = 270.', 'Usam transporte entre eles: 120.', '120/270 ≈ 44%.']},
    {style: 'vestibular', lesson: 'indep', skill: 'independentes', kind: 'multi-step',
      q: 'A probabilidade de A acertar um alvo é 0,6 e a de B é 0,5, de forma independente. Os dois atiram uma vez. Qual é a probabilidade de o alvo ser atingido?', a: '0,8',
      wrong: [['1,1', 'Probabilidade não passa de 1: a interseção foi contada duas vezes.'], ['0,3', '0,3 é a chance de os dois acertarem.'], ['0,2', '0,2 é a chance de os dois errarem.'], ['0,5', 'Basta um acertar.']],
      steps: ['Ninguém acerta: 0,4 · 0,5 = 0,2.', 'Alvo atingido: 1 − 0,2 = 0,8.']},
    {style: 'concurso', lesson: 'cont', skill: 'probabilidade-contagem', kind: 'direct',
      q: 'Escolhe-se ao acaso um número de 1 a 50. Qual é a probabilidade de ser múltiplo de 3 ou de 5?', a: '23/50',
      wrong: [['26/50', '16 + 10 conta duas vezes os múltiplos de 15 (15, 30, 45).'], ['16/50', '16/50 conta só os múltiplos de 3.'], ['3/50', '3/50 conta só os múltiplos de 15.'], ['8/50', '8/50 não corresponde ao evento.']],
      steps: ['Múltiplos de 3: 16; de 5: 10; de 15: 3.', '16 + 10 − 3 = 23 → 23/50.']},
    {style: 'concurso', lesson: 'box', skill: 'amplitude-interquartil', kind: 'interpretation',
      q: 'Um boxplot de salários mostra Q1 = R$ 2 000, mediana = R$ 2 800 e Q3 = R$ 4 000. Qual afirmação é correta?', a: 'Metade dos salários está entre R$ 2 000 e R$ 4 000',
      wrong: [['A média dos salários é R$ 2 800', 'R$ 2 800 é a mediana; a média não aparece no boxplot.'], ['25% ganham mais de R$ 2 800', '50% ganham mais que a mediana.'], ['A amplitude dos salários é R$ 2 000', 'R$ 2 000 é a amplitude interquartil (Q3 − Q1).'], ['Ninguém ganha menos de R$ 2 000', '25% ganham menos que Q1.']],
      steps: ['Entre Q1 e Q3 estão os 50% centrais.']},
    {style: 'faculdade', lesson: 'decis', skill: 'decisao-normal', kind: 'interpretation',
      q: 'Uma máquina enche pacotes com média 500 g e desvio padrão 5 g (distribuição normal). Um pacote com 485 g é encontrado. O que isso sugere?', a: 'É um valor raro (3 desvios abaixo da média); vale verificar a máquina',
      wrong: [['É um valor comum, dentro de 1 desvio', '485 está 15 g abaixo, ou seja, 3 desvios.'], ['A média da máquina certamente mudou para 485 g', 'Um único pacote não basta para concluir isso.'], ['A máquina está perfeita, porque a média é 500 g', 'Um valor tão afastado é um sinal de alerta.'], ['Cerca de 16% dos pacotes têm menos de 485 g', '16% corresponde a 1 desvio abaixo; para 3 desvios, cerca de 0,15%.']],
      steps: ['(485 − 500)/5 = −3.', 'Menos de 0,15% dos pacotes ficariam abaixo disso: é raro.']},
  ],

  summary: `
- **Equiprovável:** P = favoráveis ÷ possíveis. 0 ≤ P ≤ 1.
- **Complementar:** P(não A) = 1 − P(A). **Pelo menos um** = 1 − nenhum.
- **União:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- **Condicional:** P(A | B) = P(A ∩ B)/P(B) (reduza o espaço a B).
- **Independentes:** P(A ∩ B) = P(A)·P(B).
- **Etapas:** multiplique nos galhos, some os caminhos. Sem reposição: ajuste as frações.
- **Amostra:** aleatória e representativa; cuidado com viés.
- **Correlação ≠ causalidade.** Extrapolar é arriscado.
- **Boxplot:** mín, Q1, mediana, Q3, máx.
- **Normal:** 68% em μ ± σ; 95% em μ ± 2σ; 99,7% em μ ± 3σ.
`,

  cards: [
    ['Probabilidade em casos equiprováveis', 'Favoráveis ÷ possíveis.'],
    ['P(pelo menos um)', '1 − P(nenhum).'],
    ['P(A ∪ B)', 'P(A) + P(B) − P(A ∩ B).'],
    ['P(A | B)', 'P(A ∩ B) ÷ P(B).'],
    ['Eventos independentes', 'P(A ∩ B) = P(A) · P(B).'],
    ['Soma 7 com dois dados', '6/36 = 1/6.'],
    ['Sem reposição', 'A 2ª retirada tem uma bola a menos no total.'],
    ['Correlação implica causalidade?', 'Não; pode haver uma terceira variável.'],
    ['Regra 68-95-99,7', 'Porcentagens dentro de 1, 2 e 3 desvios da média (normal).'],
    ['O que é viés amostral?', 'Erro sistemático por amostra não representativa.'],
  ],

  minitest: [
    {lesson: 'equi', skill: 'probabilidade-simples', kind: 'direct', q: 'Qual é a probabilidade de sair um número primo num dado?', a: '1/2',
      wrong: [['2/3', 'Os primos de 1 a 6 são 2, 3 e 5.'], ['1/3', 'São 3 primos, não 2.'], ['1/6', 'Há mais de um primo.'], ['5/6', '1, 4 e 6 não são primos.']],
      steps: ['Primos: {2, 3, 5}.', '3/6 = 1/2.']},
    {lesson: 'compl', skill: 'pelo-menos-um', kind: 'direct', q: 'Lançam-se 3 moedas. Qual é a probabilidade de sair pelo menos uma coroa?', a: '7/8',
      wrong: [['1/8', '1/8 é a chance de nenhuma coroa.'], ['3/8', '3/8 é a chance de exatamente uma coroa.'], ['1/2', 'Com 3 moedas, a chance de alguma coroa é maior.'], ['3/4', '1 − 1/8 = 7/8.']],
      steps: ['Nenhuma coroa: 1/8.', '1 − 1/8 = 7/8.']},
    {lesson: 'indep', skill: 'independentes', kind: 'direct', q: 'Lançam-se um dado e uma moeda. Qual é a probabilidade de sair 6 e cara?', a: '1/12',
      wrong: [['2/3', '1/6 + 1/2 soma; para "e" com independentes, multiplica.'], ['1/8', '1/8 não corresponde ao experimento.'], ['1/6', 'Faltou multiplicar pela chance de cara.'], ['1/2', 'Faltou a condição do dado.']],
      steps: ['1/6 · 1/2 = 1/12.']},
    {lesson: 'cond', skill: 'condicional-dado', kind: 'direct', q: 'Num dado, sabendo que saiu número par, qual é a probabilidade de ter saído 6?', a: '1/3',
      wrong: [['1/6', 'Saber que é par reduz o espaço a {2, 4, 6}.'], ['1/2', 'Entre 3 pares, o 6 é um.'], ['1/12', 'Não se multiplica; reduz-se o espaço.'], ['2/3', '2/3 é a chance de o par ser 2 ou 4.']],
      steps: ['Espaço reduzido: {2, 4, 6}.', '1/3.']},
    {lesson: 'normal', skill: 'regra-68-95', kind: 'interpretation', q: 'Numa distribuição normal, cerca de que porcentagem dos dados fica a até 1 desvio padrão da média?', a: '68%',
      wrong: [['95%', '95% é para 2 desvios.'], ['50%', '50% é a metade abaixo da média.'], ['99,7%', '99,7% é para 3 desvios.'], ['34%', '34% é só de um lado.']],
      steps: ['Regra 68-95-99,7.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questões 3 e 4 → seção 2.3; questão 5 → seção 2.6.',
};
