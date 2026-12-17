// Pack de Matemática · Módulo 19 · Matemática financeira
export default {
  number: 19, id: 'math.m21', title: 'Matemática financeira', level: 'Nível 3 · Médio',
  lessons: {js: 'math.m03.t07', jc: 'math.m03.t08', infl: 'math.m03.t09', modfin: 'math.m12.t08', cap: 'math.m21.t01', taxeq: 'math.m21.t02', vp: 'math.m21.t03', parc: 'math.m21.t04', inflac: 'math.m21.t06', real: 'math.m21.t07', invest: 'math.m21.t05', funcfin: 'math.m24.t03'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- calcular juros simples e compostos e entender por que os compostos crescem mais rápido;
- converter taxas equivalentes (mensal ↔ anual) e distinguir taxa nominal de taxa efetiva;
- trazer valores para o presente e levar para o futuro, para comparar pagamentos em datas diferentes;
- calcular prestações de financiamentos e decidir entre pagar à vista ou parcelado;
- acumular inflação e calcular o ganho real de um investimento.

**Pré-requisitos.** Módulo 6 (porcentagem e fator multiplicador), módulo 16 (exponencial e logaritmo) e módulo 18 (PA e PG).

**Por que importa.**

- **Escola:** educação financeira é parte do currículo, e juros ligam PA a juros simples e PG a juros compostos.
- **ENEM:** compras parceladas, financiamentos, comparação de investimentos e inflação são temas frequentes.
- **Vestibular:** juros compostos com logaritmo e valor presente.
- **Concurso:** matemática financeira é disciplina própria em concursos de bancos, fiscais e controle.
- **Faculdade:** é a base de economia, administração, contabilidade e engenharia econômica.
- **Vida:** cartão de crédito, cheque especial, financiamento de carro e de casa, poupança e aposentadoria.
`,

  theory: `
## 2.1 Juros simples

**Capital** (C) é o valor inicial; **taxa** (i) é a porcentagem por período; **tempo** (t) é o número de períodos; **montante** (M) é o capital mais os juros (J).

Nos **juros simples**, os juros de cada período são calculados **sempre sobre o capital inicial**:

$$
J = C \\cdot i \\cdot t \\qquad M = C(1 + i \\cdot t)
$$

O montante cresce como uma **PA** (função afim do tempo). Taxa e tempo devem estar na **mesma unidade**.

## 2.2 Juros compostos

Nos **juros compostos**, os juros de cada período são somados ao capital e passam a render juros ("juros sobre juros"):

$$
M = C(1 + i)^t
$$

O montante cresce como uma **PG** de razão (1 + i), ou seja, de forma exponencial.

**Por que a fórmula.** Cada período multiplica o saldo por (1 + i). Depois de t períodos, multiplicou-se t vezes.

**Comparação:** R$ 1 000 a 10% ao mês, por 3 meses: simples dá R$ 1 300; compostos dão R$ 1 331. No primeiro período os dois são iguais; depois, o composto sempre fica à frente.

**Achar o tempo:** use logaritmo. (1 + i)ᵗ = M/C → t = log(M/C) / log(1 + i).

## 2.3 Taxas equivalentes, nominais e efetivas

Duas taxas são **equivalentes** quando, aplicadas ao mesmo capital pelo mesmo tempo, dão o mesmo montante.

$$
(1 + i_{\\text{ano}}) = (1 + i_{\\text{mês}})^{12}
$$

1% ao mês **não** é 12% ao ano: (1,01)¹² ≈ 1,1268, ou seja, cerca de 12,68% ao ano.

Uma **taxa nominal** é uma taxa "anunciada" que não corresponde ao período de capitalização: "12% ao ano capitalizados mensalmente" significa, na verdade, 1% ao mês, e a **taxa efetiva** anual é 12,68%.

## 2.4 Valor presente e valor futuro

Dinheiro em datas diferentes **não** pode ser comparado diretamente: R$ 100 hoje valem mais que R$ 100 daqui a um ano, porque podem render.

$$
VF = VP(1 + i)^t \\qquad VP = \\frac{VF}{(1 + i)^t}
$$

**Trazer a valor presente** é "descontar" os juros. Para comparar propostas, leve todos os valores para a mesma data.

## 2.5 Prestações (parcelamentos)

Num financiamento de valor VP em n parcelas iguais P, com taxa i, o valor financiado é a soma dos valores presentes das parcelas (uma PG):

$$
VP = P \\cdot \\frac{1 - (1 + i)^{-n}}{i} \\qquad P = VP \\cdot \\frac{i}{1 - (1 + i)^{-n}}
$$

Essa é a **tabela Price** (parcelas iguais). Há também o **SAC** (amortizações iguais), em que as parcelas começam maiores e vão diminuindo.

**"Sem juros"?** Se o preço à vista tem desconto, o parcelado "sem juros" embute juros. Compare trazendo as parcelas a valor presente.

## 2.6 Inflação e juros reais

**Inflação** é o aumento geral dos preços. Inflações mensais se acumulam **multiplicando** fatores, como as variações sucessivas.

A **taxa real** é o ganho descontada a inflação:

$$
(1 + i_{\\text{real}}) = \\frac{1 + i_{\\text{nominal}}}{1 + i_{\\text{inflação}}}
$$

Um investimento que rendeu 10% num ano com inflação de 4%: 1,10/1,04 ≈ 1,0577, ganho real de cerca de 5,77% (e não 6%).
`,

  examples: `
**Exemplo 1 (simples × composto).** R$ 5 000 aplicados a 2% ao mês por 6 meses. Compare os montantes.

1. Simples: M = 5 000 · (1 + 0,02 · 6) = 5 000 · 1,12 = 5 600.
2. Composto: M = 5 000 · 1,02⁶ ≈ 5 000 · 1,1262 = 5 630,81.
3. Diferença: cerca de R$ 30,81.

**Resposta:** R$ 5 600 (simples) e cerca de R$ 5 630,81 (composto).

**Exemplo 2 (taxa equivalente).** Uma taxa de 1% ao mês corresponde a quanto ao ano?

1. (1,01)¹² ≈ 1,1268.
2. Taxa anual ≈ 12,68%.

**Resposta:** cerca de 12,68% ao ano.

**Exemplo 3 (à vista ou parcelado).** Uma TV custa R$ 2 000 à vista ou duas parcelas de R$ 1 050 (uma de entrada e outra em 30 dias). Qual é a taxa de juros embutida?

1. Pagando a entrada de 1 050, o cliente fica devendo 2 000 − 1 050 = 950.
2. Em 30 dias paga 1 050 por essa dívida de 950: 1 050/950 ≈ 1,1053.
3. Juros de cerca de 10,5% ao mês.

**Resposta:** cerca de 10,5% ao mês.

**Exemplo 4 (prestação).** Financiam-se R$ 10 000 em 12 parcelas mensais iguais, a 2% ao mês. Qual é a parcela? (1,02⁻¹² ≈ 0,7885.)

1. P = 10 000 · 0,02 / (1 − 0,7885).
2. = 200 / 0,2115.
3. ≈ 945,60.

**Resposta:** cerca de R$ 945,60 (total pago ≈ R$ 11 347).

**Exemplo 5 (ganho real).** Uma aplicação rendeu 8% num ano em que a inflação foi de 5%. Qual foi o ganho real?

1. 1,08/1,05 ≈ 1,0286.
2. Ganho real ≈ 2,86%.

**Resposta:** cerca de 2,86% (não 3%).
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Taxa e tempo em unidades diferentes | 2% ao mês por 2 anos: t = 2 | t = 24 meses |
| Taxa anual = 12 × mensal nos compostos | 1% a.m. = 12% a.a. | (1,01)¹² ≈ 12,68% a.a. |
| Juros compostos somando | 10% por 3 meses = 30% | 1,1³ = 1,331: 33,1% |
| Comparar valores em datas diferentes | 3 × 350 = 1 050 > 1 000 à vista, então "só R$ 50 de juros" | Traga as parcelas para hoje |
| Ganho real = nominal − inflação | 10% − 4% = 6% | 1,10/1,04 ≈ 5,77% |
| Acumular inflação somando | 1% ao mês por 12 meses = 12% | 1,01¹² ≈ 12,68% |
| Esquecer que parcela "sem juros" pode ter juros | Parcelado = à vista com desconto? | Calcule a taxa implícita |
`,

  shortcut: `
**O atalho (taxa implícita de um parcelamento de 2 vezes).** Quando há preço à vista V e duas parcelas P (uma de entrada e outra em 1 mês), a taxa mensal é

$$
i = \\frac{P}{V - P} - 1
$$

Ex.: V = 2 000, P = 1 050 → 1 050/950 − 1 ≈ 10,5% ao mês.

**Por que funciona.** Depois de pagar a entrada, a dívida é V − P. Um mês depois ela vira P. Então (V − P)(1 + i) = P.

**Quando não usar.**

- Com mais de duas parcelas, a conta exige a fórmula da prestação (ou uma calculadora financeira).
- Se a primeira parcela não é de entrada (vence em 30 dias), a dívida inicial é V inteiro.
- Para comparar com uma aplicação, a taxa deve estar no mesmo período (mensal com mensal).
`,

  application: `
**Cartão de crédito × empréstimo pessoal.** Uma pessoa tem uma dívida de R$ 1 000 no rotativo do cartão, que cobra 12% ao mês. Um banco oferece um empréstimo a 3% ao mês para quitar o cartão. Quanto cada dívida vira em 6 meses, sem pagamentos?

$$
1\\,000 \\cdot 1{,}12^6 \\approx 1\\,973{,}82 \\qquad 1\\,000 \\cdot 1{,}03^6 \\approx 1\\,194{,}05
$$

No cartão a dívida quase **dobra** em 6 meses (pela regra do 70, dobra em cerca de 70/12 ≈ 6 meses). No empréstimo, cresce menos de 20%. Trocar uma dívida cara por uma barata (a "portabilidade" ou "consolidação de dívidas") é uma das decisões financeiras que mais economizam dinheiro, e os juros compostos explicam o porquê.
`,

  exercises: [
    {level: 'easy', lesson: 'js', skill: 'juros-simples', kind: 'direct',
      q: 'Quanto rendem R$ 2 000 a juros simples de 3% ao mês, durante 5 meses?', a: 'R$ 300',
      wrong: [['R$ 2 300', 'R$ 2 300 é o montante; os juros são R$ 300.'], ['R$ 60', 'R$ 60 é o juro de um só mês.'], ['R$ 318,55', 'Isso é juros compostos.']],
      steps: ['J = 2 000 · 0,03 · 5 = 300.']},
    {level: 'easy', lesson: 'jc', skill: 'juros-compostos', kind: 'direct',
      q: 'Qual é o montante de R$ 1 000 a 10% ao mês, juros compostos, por 3 meses?', a: 'R$ 1 331',
      wrong: [['R$ 1 300', 'R$ 1 300 é o montante a juros simples.'], ['R$ 331', 'R$ 331 são os juros.'], ['R$ 1 030', '10% não é 1%.']],
      steps: ['M = 1 000 · 1,1³ = 1 331.']},
    {level: 'easy', lesson: 'js', skill: 'unidades-tempo', kind: 'concept',
      q: 'Um capital é aplicado a 1,5% ao mês por 2 anos, juros simples. Qual valor de t se usa na fórmula?', a: '24',
      wrong: [['2', 'A taxa é mensal; o tempo deve estar em meses.'], ['1/12', '1/12 converte um mês em ano.'], ['730', '730 seria em dias.']],
      steps: ['Taxa ao mês → tempo em meses.', '2 anos = 24 meses.']},
    {level: 'easy', lesson: 'cap', skill: 'simples-vs-composto', kind: 'concept',
      q: 'Para o mesmo capital, taxa e tempo maior que 1 período, qual regime dá mais juros?', a: 'Juros compostos',
      wrong: [['Juros simples', 'Nos compostos, os juros também rendem juros.'], ['Os dois dão sempre o mesmo', 'Só são iguais em exatamente 1 período.'], ['Depende do valor do capital', 'O capital multiplica os dois igualmente; o que muda é o regime.']],
      steps: ['Composto: juros sobre juros.', 'Para t > 1, (1 + i)ᵗ > 1 + it.']},
    {level: 'easy', lesson: 'infl', skill: 'inflacao-acumulada', kind: 'direct',
      q: 'A inflação foi de 2% num mês e 3% no seguinte. Qual é a inflação acumulada?', a: '5,06%',
      wrong: [['5%', 'Inflações se acumulam multiplicando: 1,02 · 1,03.'], ['6%', '2% · 3% não é a regra.'], ['1%', 'Não se subtraem as taxas.']],
      steps: ['1,02 · 1,03 = 1,0506.', '5,06%.']},
    {level: 'easy', lesson: 'vp', skill: 'valor-presente', kind: 'direct',
      q: 'Quanto é preciso aplicar hoje, a 10% ao ano (compostos), para ter R$ 1 210 em 2 anos?', a: 'R$ 1 000',
      wrong: [['R$ 1 008,33', 'Isso é juros simples: 1 210/1,2.'], ['R$ 1 089', 'Isso desconta 10% só uma vez, e do valor final.'], ['R$ 1 100', 'R$ 1 100 é o valor após 1 ano.']],
      steps: ['VP = 1 210/1,1² = 1 210/1,21 = 1 000.']},
    {level: 'easy', lesson: 'modfin', skill: 'js-pa', kind: 'concept',
      q: 'Os montantes ano a ano de uma aplicação a juros simples formam:', a: 'uma PA',
      wrong: [['uma PG', 'A PG corresponde aos juros compostos.'], ['uma sequência constante', 'O montante cresce a cada ano.'], ['uma sequência sem padrão', 'Cresce sempre o mesmo valor: C · i.']],
      steps: ['M(t) = C + C·i·t: soma C·i a cada período.']},
    {level: 'easy', lesson: 'real', skill: 'ganho-real', kind: 'direct',
      q: 'Uma aplicação rendeu 8% num ano com inflação de 5%. Qual foi o ganho real, aproximadamente?', a: '2,86%',
      wrong: [['3%', 'O ganho real é 1,08/1,05 − 1, não 8% − 5%.'], ['13%', 'A inflação se desconta, não se soma.'], ['1,6%', '8/5 = 1,6 não é a taxa real.']],
      steps: ['1,08/1,05 ≈ 1,0286.', 'Ganho real ≈ 2,86%.']},
    {level: 'medium', lesson: 'taxeq', skill: 'taxa-equivalente', kind: 'direct',
      q: 'Uma taxa de 1% ao mês, juros compostos, equivale a quanto ao ano, aproximadamente?', a: '12,68%',
      wrong: [['12%', 'Nos compostos, não se multiplica por 12.'], ['1,12%', 'A taxa anual é maior que a mensal.'], ['10,46%', '(1,01)¹² ≈ 1,1268.']],
      steps: ['(1,01)¹² ≈ 1,1268.', '≈ 12,68% ao ano.']},
    {level: 'medium', lesson: 'jc', skill: 'comparar-regimes', kind: 'multi-step',
      q: 'R$ 5 000 a 2% ao mês por 6 meses. Qual é, aproximadamente, a diferença entre os montantes em juros compostos e simples?', a: 'R$ 30,81',
      wrong: [['R$ 0', 'Para mais de 1 período, os compostos rendem mais.'], ['R$ 600', 'R$ 600 são os juros simples.'], ['R$ 630,81', 'R$ 630,81 são os juros compostos.']],
      steps: ['Simples: 5 600.', 'Composto: 5 000 · 1,02⁶ ≈ 5 630,81.', 'Diferença ≈ 30,81.']},
    {level: 'medium', lesson: 'parc', skill: 'taxa-implicita', kind: 'context',
      q: 'Uma TV custa R$ 2 000 à vista ou 2 parcelas de R$ 1 050 (entrada + 30 dias). Qual é a taxa mensal embutida, aproximadamente?', a: '10,5%',
      wrong: [['5%', '2 100/2 000 − 1 = 5% ignora que a entrada é paga hoje.'], ['2,5%', 'Os R$ 100 a mais incidem sobre a dívida de R$ 950.'], ['0%', 'O total parcelado é maior que o preço à vista.']],
      steps: ['Dívida após a entrada: 950.', '1 050/950 ≈ 1,105: 10,5% ao mês.']},
    {level: 'medium', lesson: 'inflac', skill: 'inflacao-anual', kind: 'direct',
      q: 'Uma inflação de 0,5% ao mês, por 12 meses, acumula quanto, aproximadamente?', a: '6,17%',
      wrong: [['6%', 'Inflações mensais se acumulam multiplicando.'], ['0,5%', 'A inflação se acumula mês a mês.'], ['60%', '0,5 · 12 = 6, e não 60.']],
      steps: ['1,005¹² ≈ 1,0617.', '≈ 6,17%.']},
    {level: 'medium', lesson: 'invest', skill: 'comparar-investimentos', kind: 'context',
      q: 'Aplicação A: 1% ao mês, compostos. Aplicação B: 12,5% ao ano. Para 1 ano, qual rende mais?', a: 'A, porque 1% ao mês equivale a cerca de 12,68% ao ano',
      wrong: [['B, porque 12,5% é maior que 12%', '1% ao mês composto dá 12,68% ao ano, não 12%.'], ['Rendem igual', '12,68% > 12,5%.'], ['Não dá para comparar taxas de períodos diferentes', 'Dá, convertendo para o mesmo período.']],
      steps: ['A: 1,01¹² ≈ 1,1268.', '12,68% > 12,5%.']},
    {level: 'medium', lesson: 'jc', skill: 'tempo-log', kind: 'multi-step',
      q: 'Em quanto tempo um capital dobra a 10% ao mês, juros compostos? (log 2 ≈ 0,301; log 1,1 ≈ 0,041.)', a: 'cerca de 7,3 meses',
      wrong: [['10 meses', '10 meses seria a juros simples (10% · 10 = 100%).'], ['cerca de 0,14 mês', 'A divisão é log 2 / log 1,1, não o contrário.'], ['20 meses', '1,1²⁰ ≈ 6,7: seria mais que o triplo.']],
      steps: ['1,1ᵗ = 2.', 't = 0,301/0,041 ≈ 7,3 meses.']},
    {level: 'medium', lesson: 'funcfin', skill: 'grafico-regimes', kind: 'interpretation',
      q: 'No gráfico do montante em função do tempo, juros simples e compostos (mesma taxa e capital) aparecem como:', a: 'uma reta e uma curva exponencial, que se cruzam em t = 0 e t = 1',
      wrong: [['duas retas paralelas', 'O composto não é linear.'], ['duas curvas exponenciais', 'O simples é uma função afim: reta.'], ['uma reta e uma curva que nunca se tocam', 'Em t = 0 e t = 1 os montantes são iguais.']],
      steps: ['Simples: M = C(1 + it), reta.', 'Composto: M = C(1 + i)ᵗ, exponencial.', 'Iguais em t = 0 e t = 1.']},
    {level: 'hard', lesson: 'parc', skill: 'prestacao-price', kind: 'multi-step',
      q: 'Financiam-se R$ 10 000 em 12 parcelas mensais iguais, a 2% ao mês (1,02⁻¹² ≈ 0,7885). Qual é a parcela, aproximadamente?', a: 'R$ 945,60',
      wrong: [['R$ 833,33', 'R$ 833,33 = 10 000/12 ignora os juros.'], ['R$ 1 033,33', 'Isso é juros simples sobre o total: (10 000 + 2 400)/12.'], ['R$ 200', 'R$ 200 são os juros do primeiro mês.']],
      steps: ['P = 10 000 · 0,02/(1 − 0,7885).', '= 200/0,2115 ≈ 945,60.']},
    {level: 'hard', lesson: 'vp', skill: 'comparar-propostas', kind: 'multi-step',
      q: 'Uma pessoa pode receber R$ 10 000 hoje ou R$ 11 000 daqui a 1 ano. Com uma aplicação que rende 12% ao ano, qual é melhor?', a: 'R$ 10 000 hoje, que viram R$ 11 200 em 1 ano',
      wrong: [['R$ 11 000 daqui a 1 ano, porque é mais dinheiro', 'Aplicando os 10 000 por 1 ano, a pessoa teria 11 200.'], ['As duas são iguais', '11 200 ≠ 11 000.'], ['Depende da inflação, que não foi dada', 'A comparação com a aplicação já decide.']],
      steps: ['10 000 · 1,12 = 11 200 em 1 ano.', '11 200 > 11 000.']},
    {level: 'hard', lesson: 'real', skill: 'taxa-nominal-necessaria', kind: 'multi-step',
      q: 'Um investidor quer ganho real de 5% num ano em que a inflação será de 6%. Qual taxa nominal ele precisa?', a: '11,3%',
      wrong: [['11%', 'As taxas se combinam multiplicando: 1,05 · 1,06.'], ['1%', 'Não se subtraem as taxas.'], ['30%', '5 · 6 = 30 não é a combinação.']],
      steps: ['1,05 · 1,06 = 1,113.', '11,3%.']},
    {level: 'hard', lesson: 'taxeq', skill: 'nominal-efetiva', kind: 'concept',
      q: 'Um banco anuncia "24% ao ano, capitalizados mensalmente". Qual é a taxa efetiva anual, aproximadamente? (1,02¹² ≈ 1,2682.)', a: '26,82%',
      wrong: [['24%', '24% é a taxa nominal; a capitalização mensal aumenta a efetiva.'], ['2%', '2% é a taxa mensal efetiva.'], ['288%', '24 × 12 não faz sentido.']],
      steps: ['24% ÷ 12 = 2% ao mês.', '1,02¹² ≈ 1,2682: 26,82% ao ano.']},
    {level: 'hard', lesson: 'jc', skill: 'cartao-credito', kind: 'context',
      q: 'Uma dívida de R$ 1 000 no rotativo do cartão, a 12% ao mês, vira quanto em 6 meses, aproximadamente? (1,12⁶ ≈ 1,9738.)', a: 'R$ 1 973,82',
      wrong: [['R$ 1 720', 'R$ 1 720 é o valor a juros simples.'], ['R$ 1 120', 'R$ 1 120 é o valor após 1 mês.'], ['R$ 1 072', '12% ao mês, não 12% ao ano.']],
      steps: ['1 000 · 1,12⁶ ≈ 1 973,82.']},
  ],

  exam: [
    {style: 'ENEM', lesson: 'parc', skill: 'avista-parcelado', kind: 'context',
      q: 'Uma geladeira custa R$ 3 000 à vista. A loja oferece também 3 parcelas mensais de R$ 1 050, a primeira em 30 dias. Uma pessoa tem o dinheiro numa aplicação que rende 1% ao mês. O que é mais vantajoso?', a: 'Pagar à vista, porque as parcelas trazidas a valor presente somam cerca de R$ 3 088',
      wrong: [['Parcelar, porque o dinheiro continua rendendo', 'O rendimento de 1% ao mês não compensa os juros do parcelamento.'], ['Tanto faz, porque 3 × 1 050 = 3 150 é quase igual', 'É preciso comparar na mesma data.'], ['Parcelar, porque as parcelas trazidas a hoje valem menos de R$ 3 000', '1 050/1,01 + 1 050/1,01² + 1 050/1,01³ ≈ 3 088.'], ['Parcelar, porque a taxa do parcelamento é menor que 1% ao mês', 'As parcelas trazidas a hoje somam R$ 3 088, mais que R$ 3 000: a taxa embutida passa de 1% ao mês.']],
      steps: ['VP = 1 050 (1/1,01 + 1/1,01² + 1/1,01³) ≈ 1 050 · 2,941 ≈ 3 088.', '3 088 > 3 000: pagar à vista é melhor.']},
    {style: 'vestibular', lesson: 'jc', skill: 'tempo-log', kind: 'multi-step',
      q: 'Um capital aplicado a 5% ao mês (compostos) triplica em aproximadamente quantos meses? (log 3 ≈ 0,477; log 1,05 ≈ 0,021.)', a: '23',
      wrong: [['40', '40 meses seria a juros simples (5% · 40 = 200%).'], ['60', '60 = 3 / 0,05 não é a conta.'], ['14', '14 meses é perto do tempo para dobrar.'], ['9', '0,477/0,021 ≈ 22,7.']],
      steps: ['1,05ᵗ = 3.', 't = 0,477/0,021 ≈ 22,7 ≈ 23 meses.']},
    {style: 'concurso', lesson: 'js', skill: 'juros-simples-taxa', kind: 'direct',
      q: 'Um capital de R$ 8 000 rendeu R$ 1 440 de juros simples em 6 meses. Qual foi a taxa mensal?', a: '3%',
      wrong: [['18%', '18% é a taxa total do período.'], ['1,8%', '1 440/8 000 = 0,18 em 6 meses: 0,03 ao mês.'], ['6%', '1 440/(8 000 · 6) = 0,03.'], ['0,3%', 'Confira a vírgula: 0,03 = 3%.']],
      steps: ['i = J/(C · t) = 1 440/48 000 = 0,03.', '3% ao mês.']},
    {style: 'concurso', lesson: 'vp', skill: 'desconto-composto', kind: 'direct',
      q: 'Um título de R$ 12 100, que vence em 2 meses, é pago hoje com desconto composto à taxa de 10% ao mês. Qual é o valor pago?', a: 'R$ 10 000',
      wrong: [['R$ 9 680', 'Isso é desconto simples sobre o valor final: 12 100 · 0,8.'], ['R$ 10 890', 'Isso desconta só 1 mês: 12 100 · 0,9.'], ['R$ 11 000', 'R$ 11 000 = 12 100/1,1, só 1 mês.'], ['R$ 9 801', 'Isso é 12 100 · 0,9², que não é o desconto composto racional.']],
      steps: ['VP = 12 100/1,1² = 12 100/1,21 = 10 000.']},
    {style: 'faculdade', lesson: 'real', skill: 'juros-reais', kind: 'interpretation',
      q: 'Num ano, a poupança rendeu 6% e a inflação foi de 7%. O que aconteceu com o poder de compra de quem deixou o dinheiro lá?', a: 'Caiu cerca de 0,93%',
      wrong: [['Subiu 6%', 'O rendimento nominal não desconta a inflação.'], ['Caiu exatamente 1%', '1,06/1,07 ≈ 0,9907: queda de 0,93%.'], ['Ficou igual', 'A inflação superou o rendimento.'], ['Subiu 1%', 'O rendimento foi menor que a inflação.']],
      steps: ['1,06/1,07 ≈ 0,9907.', 'Queda real ≈ 0,93%.']},
  ],

  summary: `
- **Juros simples:** J = C·i·t; M = C(1 + it). Montantes em PA.
- **Juros compostos:** M = C(1 + i)ᵗ. Montantes em PG.
- **Taxa e tempo na mesma unidade.**
- **Equivalentes:** (1 + i_ano) = (1 + i_mês)¹². 1% a.m. ≈ 12,68% a.a.
- **Nominal × efetiva:** "24% a.a. capitalizados mensalmente" = 2% a.m. = 26,82% a.a. efetivos.
- **VF = VP(1 + i)ᵗ; VP = VF/(1 + i)ᵗ.** Compare valores na mesma data.
- **Prestação (Price):** P = VP · i/[1 − (1 + i)⁻ⁿ].
- **Inflação acumulada:** multiplique os fatores.
- **Taxa real:** (1 + nominal)/(1 + inflação) − 1.
- **Tempo:** t = log(M/C)/log(1 + i).
`,

  cards: [
    ['Juros simples', 'J = C·i·t (sempre sobre o capital inicial).'],
    ['Montante a juros compostos', 'M = C(1 + i)ᵗ.'],
    ['1% ao mês equivale a quanto ao ano?', 'Cerca de 12,68% (1,01¹²).'],
    ['Valor presente', 'VP = VF/(1 + i)ᵗ.'],
    ['Fórmula da prestação (Price)', 'P = VP · i/[1 − (1 + i)⁻ⁿ].'],
    ['Taxa real', '(1 + nominal)/(1 + inflação) − 1.'],
    ['Inflação de 2% e depois 3%', '1,02 · 1,03 = 1,0506: 5,06%.'],
    ['Juros simples formam que sequência?', 'PA (os compostos, PG).'],
    ['Taxa implícita de 2 parcelas (entrada + 30 dias)', 'P/(V − P) − 1.'],
    ['Nominal × efetiva', 'A efetiva considera a capitalização; é maior que a nominal.'],
  ],

  minitest: [
    {lesson: 'js', skill: 'juros-simples', kind: 'direct', q: 'Qual é o montante de R$ 3 000 a juros simples de 2% ao mês, por 10 meses?', a: 'R$ 3 600',
      wrong: [['R$ 600', 'R$ 600 são os juros.'], ['R$ 3 657', 'Isso é juros compostos (aproximado).'], ['R$ 3 060', 'R$ 3 060 é o montante de 1 mês.'], ['R$ 9 000', 'A taxa é 2%, não 20%.']],
      steps: ['J = 3 000 · 0,02 · 10 = 600.', 'M = 3 600.']},
    {lesson: 'jc', skill: 'juros-compostos', kind: 'direct', q: 'Qual é o montante de R$ 2 000 a 5% ao mês, juros compostos, em 2 meses?', a: 'R$ 2 205',
      wrong: [['R$ 2 200', 'R$ 2 200 é a juros simples.'], ['R$ 2 100', 'R$ 2 100 é o montante de 1 mês.'], ['R$ 205', 'R$ 205 são os juros.'], ['R$ 2 010', '5% não é 0,5%.']],
      steps: ['2 000 · 1,05² = 2 205.']},
    {lesson: 'taxeq', skill: 'taxa-equivalente', kind: 'direct', q: 'Uma taxa de 10% ao mês equivale a quanto em 2 meses, juros compostos?', a: '21%',
      wrong: [['20%', 'Nos compostos, 1,1² = 1,21.'], ['10%', 'Em 2 meses a taxa acumulada é maior.'], ['100%', '10 · 10 não é a regra.'], ['11%', '1,1² = 1,21.']],
      steps: ['1,1² = 1,21: 21%.']},
    {lesson: 'vp', skill: 'valor-presente', kind: 'direct', q: 'Qual é o valor presente de R$ 1 100 a receber em 1 ano, com taxa de 10% ao ano?', a: 'R$ 1 000',
      wrong: [['R$ 990', 'Isso desconta 10% do valor final: 1 100 · 0,9.'], ['R$ 1 210', 'R$ 1 210 é o valor futuro em 2 anos.'], ['R$ 1 100', 'Dinheiro futuro vale menos hoje.'], ['R$ 110', 'R$ 110 seriam os juros.']],
      steps: ['VP = 1 100/1,1 = 1 000.']},
    {lesson: 'real', skill: 'ganho-real', kind: 'direct', q: 'Um salário teve reajuste de 10% num ano de inflação de 10%. Qual foi o ganho real?', a: '0%',
      wrong: [['10%', 'O reajuste só repôs a inflação.'], ['20%', 'As taxas não se somam.'], ['−10%', 'O reajuste compensou a inflação.'], ['1%', '1,10/1,10 = 1.']],
      steps: ['1,10/1,10 = 1.', 'Ganho real: 0%.']},
  ],
  review: 'questões 1 e 2 → seções 2.1 e 2.2; questão 3 → seção 2.3; questão 4 → seção 2.4; questão 5 → seção 2.6.',
};
