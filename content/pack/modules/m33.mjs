// Pack de Matemática · Módulo 33 · Probabilidade e inferência estatística
export default {
  number: 33, id: 'math.m41', title: 'Probabilidade e inferência estatística', level: 'Nível 4 · Avançado',
  lessons: {va: 'math.m41.t01', bin: 'math.m41.t02', nor: 'math.m41.t03', ic: 'math.m41.t04', th: 'math.m41.t05'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- descrever experimentos com variáveis aleatórias e calcular esperança e variância;
- usar a distribuição binomial em situações de “sucesso ou fracasso” repetidas;
- usar a curva normal, o escore z e a regra 68–95–99,7;
- construir e interpretar intervalos de confiança;
- realizar testes de hipótese e interpretar o valor-p.

**Pré-requisitos.** Módulo 18 (estatística), módulo 19 (combinatória), módulo 20 (probabilidade) e módulo 23 (inferência intuitiva).

**Por que importa.**

- **Escola:** dá sentido às pesquisas eleitorais e aos dados do noticiário.
- **ENEM:** esperança, binomial simples e leitura de margem de erro aparecem em questões contextualizadas.
- **Vestibular:** probabilidade binomial é clássica.
- **Concurso:** estatística inferencial é cobrada em áreas fiscais, de controle e de dados.
- **Faculdade:** base de Ciência de Dados, Economia, Medicina, Psicologia e Engenharia.
`,

  theory: `
## 2.1 Variáveis aleatórias e esperança

Uma **variável aleatória** X associa um número a cada resultado de um experimento. Sua **distribuição** lista os valores e as probabilidades, que somam 1.

$$
E(X) = \\sum x \\cdot P(X = x) \\qquad \\text{Var}(X) = E(X^2) - [E(X)]^2
$$

A esperança é a média de longo prazo. Ex.: num dado honesto, E(X) = 21/6 = 3,5.

## 2.2 Distribuição binomial

São n tentativas independentes, cada uma com sucesso de probabilidade p. O número X de sucessos tem:

$$
P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k} \\qquad E(X) = np \\qquad \\text{Var}(X) = np(1-p)
$$

Para “pelo menos um sucesso”, use o complementar: 1 − (1 − p)ⁿ.

## 2.3 Distribuição normal

Curva em sino, simétrica em torno da média μ, com largura dada pelo desvio padrão σ. A probabilidade é a **área** sob a curva.

$$
z = \\frac{x - \\mu}{\\sigma}
$$

| Faixa | Porcentagem dos dados |
| --- | --- |
| μ ± 1σ | cerca de 68% |
| μ ± 2σ | cerca de 95% |
| μ ± 3σ | cerca de 99,7% |

## 2.4 Intervalos de confiança

A média de uma amostra de tamanho n varia com **erro padrão** σ/√n. Para uma proporção, o erro padrão é √(p(1 − p)/n).

$$
\\text{IC}_{95\\%} = \\text{estimativa} \\pm 1{,}96 \\cdot \\text{erro padrão}
$$

Interpretação: o método acerta o valor verdadeiro em cerca de 95% das amostras. Para cortar a margem pela metade, é preciso **quadruplicar** n.

## 2.5 Testes de hipótese

1. **H₀** (nula): não há efeito (ex.: μ = 500). **H₁**: há efeito (ex.: μ ≠ 500).
2. Estatística: z = (x̄ − μ₀)/(σ/√n).
3. Decisão a 5% bilateral: rejeita H₀ se o módulo de z passa de 1,96, ou se o **valor-p** for menor que α = 0,05.

**Erro tipo I:** rejeitar H₀ verdadeira (probabilidade α). **Erro tipo II:** não rejeitar H₀ falsa. Não rejeitar H₀ **não prova** H₀.
`,

  examples: `
**Exemplo 1 (esperança).** Um jogo custa R$ 5. Lança-se um dado: com 6, você recebe R$ 24; com 5, recebe R$ 6; nos demais, nada. Qual o ganho esperado?

1. E(prêmio) = 24·(1/6) + 6·(1/6) = 4 + 1 = 5.
2. Ganho = 5 − 5 = 0.

**Resposta:** R$ 0: o jogo é justo.

**Exemplo 2 (binomial).** Chutando 4 questões de 5 alternativas, qual a probabilidade de acertar exatamente 2?

1. n = 4, p = 0,2, k = 2; C(4, 2) = 6.
2. 6·(0,2)²·(0,8)² = 6·0,04·0,64 = 0,1536.

**Resposta:** cerca de 15,4%.

**Exemplo 3 (normal).** O QI tem μ = 100 e σ = 15. Que porcentagem tem QI entre 85 e 130?

1. 85 = μ − σ; 130 = μ + 2σ.
2. De μ − σ a μ: 34%. De μ a μ + 2σ: 47,5%.

**Resposta:** cerca de 81,5%.

**Exemplo 4 (intervalo).** Numa amostra de 900 eleitores, 40% votam em A. Qual a margem de erro de 95%?

1. EP = √(0,4·0,6/900) = √(0,24)/30 ≈ 0,49/30 ≈ 0,0163.
2. 1,96·0,0163 ≈ 0,032.

**Resposta:** cerca de 3,2 pontos: IC de 36,8% a 43,2%.

**Exemplo 5 (teste).** Uma máquina deve encher 1 000 ml (σ = 20 ml). Uma amostra de 25 garrafas tem média 990 ml. A 5%, a máquina está desregulada?

1. EP = 20/5 = 4.
2. z = (990 − 1 000)/4 = −2,5. O módulo 2,5 passa de 1,96.

**Resposta:** sim, rejeita-se H₀.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Esperar que E(X) aconteça | “No dado vai sair 3,5” | É a média de longo prazo |
| Binomial sem C(n, k) | P(2 caras em 4) = (1/2)⁴ | 6·(1/2)⁴ = 3/8 |
| Escore z sem dividir por σ | z = 70 − 50 = 20 | z = 20/10 = 2 |
| Erro padrão com n | σ/n | σ/√n |
| Dobrar n para cortar a margem pela metade | n = 800 | n = 1 600 (quatro vezes) |
| “Não rejeitar” como “provar” | “Provamos que μ = 500” | Não há evidência contra H₀ |
| Valor-p como chance de H₀ ser verdadeira | “2% de chance de H₀” | Chance dos dados, supondo H₀ |
`,

  shortcut: `
**O atalho (z ≈ 2 é a fronteira).** Na prática, “a 5%” quer dizer: **o resultado está a mais de 2 erros padrão do esperado?**

- Moeda com 60 caras em 100: EP = 5 caras. 60 está a 2 EP de 50 → no limite; com 1,96 exato, rejeita.
- Pesquisa com n = 400 e p = 50%: margem ≈ 2·√(0,25/400) = 2·0,025 = 5 pontos.
- Atalho de pesquisa: margem máxima de 95% ≈ **1/√n**. Com n = 2 500, margem ≈ 2 pontos.

**Por que funciona.** 1,96 ≈ 2, e p(1 − p) é no máximo 0,25, então 2·√(0,25/n) = 1/√n.

**Quando não usar.**

- Para níveis diferentes de 95% (90% usa 1,645; 99% usa 2,576).
- Com amostras pequenas e σ desconhecido, a distribuição t é mais larga.
- Quando a proporção é muito pequena (como 1%), 1/√n superestima bastante a margem.
`,

  application: `
**Testes A/B em aplicativos.** Uma empresa quer saber se um botão verde gera mais cliques que o azul. Ela mostra o azul a 2 000 pessoas (10% clicam) e o verde a outras 2 000 (12% clicam).

A pergunta é se essa diferença de 2 pontos é real ou acaso. O erro padrão de cada proporção é cerca de √(0,11·0,89/2 000) ≈ 0,7 ponto; o da diferença é cerca de 1 ponto. Assim, z ≈ 2: a diferença fica bem na fronteira dos 5%.

A decisão prudente é coletar mais dados antes de mudar o botão para todos. Empresas de tecnologia fazem milhares desses testes por ano, e é exatamente a matemática deste módulo que evita decisões baseadas em acaso.
`,

  exercises: [
    {level: 'easy', lesson: 'va', skill: 'esperanca', kind: 'direct',
      q: 'X vale 0, 10 ou 20 com probabilidades 0,5, 0,3 e 0,2. Qual é E(X)?', a: '7',
      wrong: [['10', 'Pondere pelas probabilidades.'], ['30', 'Isso é a soma dos valores.'], ['3', '0 + 3 + 4 = 7.']],
      steps: ['0·0,5 + 10·0,3 + 20·0,2 = 7.']},
    {level: 'easy', lesson: 'va', skill: 'distribuicao', kind: 'concept',
      q: 'Uma distribuição tem P(X = 1) = 0,1, P(X = 2) = 0,6 e P(X = 3) = k. Quanto vale k?', a: '0,3',
      wrong: [['0,7', '0,1 + 0,6 = 0,7; falta 0,3.'], ['0,6', 'As probabilidades somam 1.'], ['1', 'k é só a parte que falta.']],
      steps: ['k = 1 − 0,7 = 0,3.']},
    {level: 'easy', lesson: 'bin', skill: 'media', kind: 'direct',
      q: 'Uma vacina protege 90% das pessoas. Num grupo de 200 vacinados, quantos se espera que fiquem protegidos?', a: '180',
      wrong: [['190', 'np = 200·0,9.'], ['20', '20 é o número esperado de não protegidos.'], ['90', '90% de 200 é 180.']],
      steps: ['np = 180.']},
    {level: 'easy', lesson: 'bin', skill: 'exato', kind: 'direct',
      q: 'Qual é a probabilidade de nenhuma cara em 3 moedas honestas?', a: '1/8',
      wrong: [['3/8', 'Isso é para exatamente 1 cara.'], ['0', 'É possível sair só coroa.'], ['1/3', '(1/2)³ = 1/8.']],
      steps: ['(1/2)³ = 1/8.']},
    {level: 'easy', lesson: 'nor', skill: 'z', kind: 'direct',
      q: 'μ = 60 e σ = 4. Qual é o z de x = 66?', a: '1,5',
      wrong: [['6', 'Divida por σ.'], ['−1,5', 'x está acima da média.'], ['0,67', '6/4, não 4/6.']],
      steps: ['(66 − 60)/4 = 1,5.']},
    {level: 'easy', lesson: 'nor', skill: 'regra', kind: 'concept',
      q: 'Numa normal, cerca de que porcentagem dos dados está a até 2 desvios padrão da média?', a: '95%',
      wrong: [['68%', '68% é para 1σ.'], ['99,7%', '99,7% é para 3σ.'], ['50%', '50% é um lado da média.']],
      steps: ['Regra 68–95–99,7.']},
    {level: 'easy', lesson: 'ic', skill: 'erro-padrao', kind: 'direct',
      q: 'σ = 30 e n = 100. Qual é o erro padrão da média?', a: '3',
      wrong: [['0,3', 'Divida por √100 = 10.'], ['30', 'Falta dividir por √n.'], ['300', 'Divide-se, não se multiplica.']],
      steps: ['30/10 = 3.']},
    {level: 'easy', lesson: 'th', skill: 'decisao', kind: 'concept',
      q: 'Com α = 5%, um teste deu valor-p = 0,01. O que se conclui?', a: 'Rejeita-se H₀',
      wrong: [['Não se rejeita H₀', '0,01 < 0,05.'], ['H₀ é verdadeira com 99%', 'Valor-p não é a chance de H₀.'], ['O teste é inconclusivo', 'Há evidência contra H₀.']],
      steps: ['0,01 < 0,05 → rejeita H₀.']},
    {level: 'medium', lesson: 'va', skill: 'jogo', kind: 'context',
      q: 'Uma loteria custa R$ 4 e paga R$ 1 000 com probabilidade 1/500. Qual é o ganho esperado por aposta?', a: 'R$ −2',
      wrong: [['R$ 2', 'Desconte o custo: 1 000/500 − 4.'], ['R$ 996', 'Só com probabilidade 1/500.'], ['R$ −4', 'Há prêmio esperado de R$ 2.']],
      steps: ['E(prêmio) = 1 000/500 = 2.', '2 − 4 = −2.']},
    {level: 'medium', lesson: 'bin', skill: 'formula', kind: 'multi-step',
      q: 'Uma moeda honesta é lançada 5 vezes. Qual é a probabilidade de exatamente 2 caras?', a: '10/32',
      wrong: [['2/32', 'Falta C(5, 2) = 10.'], ['2/5', 'Use a fórmula binomial.'], ['5/32', 'Isso é para exatamente 1 cara.']],
      steps: ['C(5, 2) = 10.', '10·(1/2)⁵ = 10/32.']},
    {level: 'medium', lesson: 'bin', skill: 'pelo-menos', kind: 'context',
      q: 'Um alarme falha com probabilidade 0,1. Com 3 alarmes independentes, qual a probabilidade de pelo menos um funcionar?', a: '0,999',
      wrong: [['0,9', 'Com três, só falha se todos falharem.'], ['0,729', '0,729 é a chance de todos funcionarem.'], ['0,3', '1 − 0,1³ = 0,999.']],
      steps: ['P(todos falham) = 0,001.', '1 − 0,001 = 0,999.']},
    {level: 'medium', lesson: 'nor', skill: 'acima', kind: 'context',
      q: 'A duração de pilhas tem μ = 40 h e σ = 5 h. Que porcentagem dura menos de 30 h?', a: 'cerca de 2,5%',
      wrong: [['cerca de 5%', '5% é fora de ±2σ nos dois lados.'], ['cerca de 16%', '16% é abaixo de μ − σ.'], ['cerca de 47,5%', '47,5% é entre 30 h e 40 h.']],
      steps: ['30 = μ − 2σ.', '5%/2 = 2,5%.']},
    {level: 'medium', lesson: 'ic', skill: 'ic-media', kind: 'multi-step',
      q: 'n = 49, x̄ = 120 e σ = 14. Qual é o IC de 95% para a média (z = 1,96)?', a: '[116,08; 123,92]',
      wrong: [['[119,44; 120,56]', 'EP = 14/7 = 2, não 14/49.'], ['[92,56; 147,44]', 'Falta dividir σ por √49.'], ['[118; 122]', 'Multiplique o EP por 1,96.']],
      steps: ['EP = 2.', '1,96·2 = 3,92.']},
    {level: 'medium', lesson: 'th', skill: 'z', kind: 'multi-step',
      q: 'H₀: μ = 80; σ = 12; n = 36; x̄ = 83. Qual é z?', a: '1,5',
      wrong: [['0,25', 'Divida pelo erro padrão 12/6 = 2.'], ['3', '3 é x̄ − μ₀.'], ['0,5', '3/2 = 1,5.']],
      steps: ['EP = 2.', 'z = 3/2 = 1,5.']},
    {level: 'medium', lesson: 'th', skill: 'erro-tipo', kind: 'interpretation',
      q: 'Um teste não detecta que uma máquina está desregulada, quando ela de fato está. Que erro é esse?', a: 'Erro tipo II',
      wrong: [['Erro tipo I', 'Tipo I é rejeitar H₀ verdadeira.'], ['Nenhum erro', 'A conclusão é falsa.'], ['Erro de cálculo', 'É um erro inerente à amostragem.']],
      steps: ['Não se rejeitou H₀ falsa.']},
    {level: 'hard', lesson: 'va', skill: 'variancia', kind: 'multi-step',
      q: 'X vale 1 ou 3, cada um com probabilidade 1/2. Qual é o desvio padrão de X?', a: '1',
      wrong: [['2', '2 é a média.'], ['5', '5 é E(X²).'], ['√2', 'Var = 5 − 4 = 1.']],
      steps: ['E(X) = 2; E(X²) = (1 + 9)/2 = 5.', 'Var = 1; σ = 1.']},
    {level: 'hard', lesson: 'bin', skill: 'chute', kind: 'multi-step',
      q: 'Chutando 4 questões de 5 alternativas, qual é a probabilidade de acertar pelo menos 1?', a: '1 − 0,8⁴ ≈ 0,59',
      wrong: [['4·0,2 = 0,8', 'Somar chances superconta os casos com vários acertos.'], ['0,8⁴ ≈ 0,41', 'Essa é a chance de errar todas.'], ['0,2⁴', 'Essa é a chance de acertar todas.']],
      steps: ['P(nenhum) = 0,8⁴ = 0,4096.', '1 − 0,4096 ≈ 0,59.']},
    {level: 'hard', lesson: 'ic', skill: 'tamanho', kind: 'multi-step',
      q: 'Quantas pessoas, aproximadamente, uma pesquisa precisa ouvir para ter margem de erro de 2 pontos (95%), no pior caso?', a: '2 500',
      wrong: [['50', 'Margem ≈ 1/√n: √n = 50.'], ['1 000', 'Com 1 000, margem ≈ 3,2 pontos.'], ['10 000', 'Com 10 000, margem ≈ 1 ponto.']],
      steps: ['1/√n = 0,02 → √n = 50.', 'n = 2 500.']},
    {level: 'hard', lesson: 'th', skill: 'moeda', kind: 'context',
      q: 'Um dado deu 6 em 30 de 120 lançamentos. Teste a 5% (bilateral) se ele favorece o 6.', a: 'z ≈ 2,45: rejeita H₀',
      wrong: [['z ≈ 0,08: não rejeita', 'Divida pelo erro padrão, não use só a diferença.'], ['z ≈ 1,5: não rejeita', 'EP = √(1/6·5/6/120) ≈ 0,034.'], ['z = 10: rejeita', '30 − 20 = 10 casos, não 10 erros padrão.']],
      steps: ['p̂ = 0,25; p₀ = 1/6 ≈ 0,167.', 'EP ≈ 0,034; z ≈ 0,083/0,034 ≈ 2,45 > 1,96.']},
    {level: 'hard', lesson: 'nor', skill: 'comparar', kind: 'interpretation',
      q: 'Carlos fez 82 em Física (μ = 70, σ = 8) e 75 em Química (μ = 60, σ = 12). Em qual foi relativamente melhor?', a: 'Física (z = 1,5 contra 1,25)',
      wrong: [['Química (z = 1,5 contra 1,25)', 'Física: 12/8 = 1,5; Química: 15/12 = 1,25.'], ['Física, porque 82 > 75', 'Compare z, não notas brutas.'], ['Igual nas duas', 'Os escores z diferem.']],
      steps: ['z(F) = 1,5.', 'z(Q) = 1,25.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'va', skill: 'jogo', kind: 'context',
      q: 'Numa quermesse, um jogo custa R$ 3. Gira-se uma roleta com 10 setores iguais: 1 setor dá R$ 20, 2 setores dão R$ 5 e os demais nada. Qual é o ganho médio do jogador por rodada?', a: 'R$ 0',
      wrong: [['R$ 3', 'Desconte o custo: 3 − 3.'], ['R$ 2', 'E(prêmio) = 2 + 1 = 3.'], ['R$ −1', 'Prêmio esperado é 3, igual ao custo.'], ['R$ 27', 'Some prêmios × probabilidade.']],
      steps: ['E(prêmio) = 20·0,1 + 5·0,2 = 3.', 'Ganho = 3 − 3 = 0.']},
    {style: 'vestibular', lesson: 'bin', skill: 'exato', kind: 'multi-step',
      q: 'Um casal planeja 4 filhos; cada um tem probabilidade 1/2 de ser menina. Qual é a probabilidade de exatamente 2 meninas?', a: '3/8',
      wrong: [['1/2', 'C(4, 2)/16 = 6/16.'], ['1/16', 'Falta C(4, 2) = 6.'], ['1/4', '6/16 = 3/8.'], ['6/32', 'Há 16 casos, não 32: 6/16.']],
      steps: ['C(4, 2) = 6.', '6/16 = 3/8.']},
    {style: 'ENEM', lesson: 'ic', skill: 'interpretar', kind: 'interpretation',
      q: 'Uma pesquisa indica 35% de intenção de voto para um candidato, com margem de erro de 3 pontos e 95% de confiança. Qual afirmação é correta?', a: 'A intenção de voto real provavelmente está entre 32% e 38%.',
      wrong: [['Exatamente 35% votarão no candidato.', '35% é só a estimativa da amostra.'], ['A intenção real certamente está entre 32% e 38%.', 'Há 95% de confiança, não certeza.'], ['95% dos eleitores votarão no candidato.', 'Os 95% se referem à confiança do método.'], ['A intenção real está entre 34,7% e 35,3%.', 'A margem é de 3 pontos, não 0,3.']],
      steps: ['IC = 35 ± 3.']},
    {style: 'concurso', lesson: 'nor', skill: 'entre', kind: 'context',
      q: 'Salários numa empresa seguem distribuição aproximadamente normal com média R$ 4 000 e desvio padrão R$ 500. Que porcentagem ganha entre R$ 3 500 e R$ 5 000?', a: 'cerca de 81,5%',
      wrong: [['cerca de 68%', '5 000 é μ + 2σ.'], ['cerca de 95%', '3 500 é só μ − σ.'], ['cerca de 34%', 'Some 34% + 47,5%.'], ['cerca de 47,5%', 'Falta a parte abaixo da média.']],
      steps: ['μ − σ a μ: 34%.', 'μ a μ + 2σ: 47,5%.', 'Total: 81,5%.']},
    {style: 'faculdade', lesson: 'th', skill: 'teste', kind: 'multi-step',
      q: 'Afirma-se que um pacote pesa em média 500 g (σ = 15 g). Uma amostra de 25 pacotes tem média 494 g. A 5% (bilateral), qual a conclusão?', a: 'z = −2: rejeita-se H₀; há evidência de que a média é diferente de 500 g',
      wrong: [['z = −0,4: não se rejeita H₀', 'EP = 15/5 = 3.'], ['z = −2: não se rejeita H₀', 'O módulo 2 passa de 1,96.'], ['z = −6: rejeita-se H₀', '−6 é x̄ − μ₀, não z.'], ['Prova-se que a média é 494 g', 'O teste não prova o valor exato.']],
      steps: ['EP = 3.', 'z = −6/3 = −2; módulo maior que 1,96.']},
  ],

  summary: `
- **Variável aleatória:** E(X) = Σ x·P(x); Var(X) = E(X²) − [E(X)]².
- **Binomial:** P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ; média np; variância np(1 − p).
- **Normal:** z = (x − μ)/σ; regra 68–95–99,7.
- **Intervalo de 95%:** estimativa ± 1,96·EP; EP = σ/√n; margem cai com √n.
- **Teste:** z = (x̄ − μ₀)/EP; rejeita H₀ se valor-p < α. Não rejeitar não prova H₀.
`,

  cards: [
    ['Esperança', 'E(X) = Σ x·P(X = x).'],
    ['Variância', 'E(X²) − [E(X)]².'],
    ['Fórmula binomial', 'C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ.'],
    ['Média da binomial', 'np.'],
    ['Escore z', '(x − μ)/σ.'],
    ['Regra 68–95–99,7', 'Porcentagens a 1, 2 e 3 desvios da média.'],
    ['Erro padrão da média', 'σ/√n.'],
    ['IC de 95%', 'Estimativa ± 1,96·EP.'],
    ['Valor-p', 'Chance de dados tão extremos, supondo H₀.'],
    ['Erro tipo I', 'Rejeitar H₀ verdadeira; probabilidade α.'],
  ],

  minitest: [
    {lesson: 'va', skill: 'esperanca', kind: 'direct', q: 'X vale 2 ou 8 com probabilidades 0,75 e 0,25. Qual é E(X)?', a: '3,5',
      wrong: [['5', 'Pondere: 1,5 + 2.'], ['10', 'Isso é a soma.'], ['4', '0,75·2 + 0,25·8 = 3,5.'], ['2', 'Inclua o valor 8.']],
      steps: ['1,5 + 2 = 3,5.']},
    {lesson: 'bin', skill: 'media', kind: 'direct', q: 'Numa binomial com n = 50 e p = 0,2, qual é a média?', a: '10',
      wrong: [['8', 'Isso é a variância.'], ['25', 'np = 10.'], ['0,2', 'p é a probabilidade.'], ['50', 'n é o número de tentativas.']],
      steps: ['50·0,2 = 10.']},
    {lesson: 'nor', skill: 'z', kind: 'direct', q: 'μ = 200 e σ = 25. Qual é o z de 150?', a: '−2',
      wrong: [['2', '150 está abaixo da média.'], ['−50', 'Divida por σ.'], ['−0,5', '−50/25 = −2.'], ['−1', 'São 2 desvios.']],
      steps: ['(150 − 200)/25 = −2.']},
    {lesson: 'ic', skill: 'amostra', kind: 'concept', q: 'Para reduzir a margem de erro à metade, a amostra deve ser multiplicada por:', a: '4',
      wrong: [['2', 'A margem cai com √n.'], ['1/2', 'Menos dados aumentam a margem.'], ['8', '√4 = 2 já basta.'], ['16', '√16 = 4: reduziria a 1/4.']],
      steps: ['Margem ∝ 1/√n.']},
    {lesson: 'th', skill: 'decisao', kind: 'concept', q: 'Com α = 5%, o valor-p foi 0,30. A conclusão é:', a: 'não há evidência para rejeitar H₀',
      wrong: [['rejeita-se H₀', '0,30 > 0,05.'], ['H₀ está provada', 'Não rejeitar não prova.'], ['H₀ tem 30% de chance de ser verdadeira', 'Valor-p não é isso.'], ['H₁ está provada', 'Não há evidência.']],
      steps: ['0,30 > 0,05.']},
  ],
  review: 'questão 1 → seção 2.1; questão 2 → seção 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.5.',
};
