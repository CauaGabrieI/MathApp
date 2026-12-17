// Pack de Matemática · Módulo 6 · Razão, proporção, regra de três e porcentagem
export default {
  number: 6, id: 'math.m02', title: 'Razão, proporção, regra de três e porcentagem', level: 'Nível 1 · Base',
  lessons: {razao: 'math.m02.t01', prop: 'math.m02.t02', r3: 'math.m02.t03', r3c: 'math.m02.t04', partes: 'math.m02.t05', escala: 'math.m02.t06', veloc: 'math.m02.t07', dens: 'math.m02.t08',
    pconv: 'math.m03.t01', pcalc: 'math.m03.t02', acr: 'math.m03.t03', suc: 'math.m03.t04', rev: 'math.m03.t05', lucro: 'math.m03.t06'},

  objectives: `
**Ao terminar este módulo, você vai conseguir:**

- comparar grandezas por meio de razões e taxas (velocidade, densidade, escala, preço por unidade);
- reconhecer grandezas diretamente e inversamente proporcionais e montar a regra de três certa;
- resolver regras de três compostas e dividir quantias em partes proporcionais;
- calcular porcentagens, acréscimos, descontos e variações sucessivas usando o fator multiplicador;
- encontrar o valor original antes de um aumento ou desconto e calcular lucro e prejuízo.

**Pré-requisitos.** Módulos 1, 3 e 5: operações, frações, decimais e potências de 10.

**Por que importa.**

- **Escola:** proporção é a base de semelhança, funções afim, física e química.
- **ENEM:** é o assunto mais cobrado de Matemática: escalas, regra de três, porcentagem, juros e leitura de gráficos com porcentagens.
- **Vestibular:** porcentagem reversa e variações sucessivas são pegadinhas clássicas.
- **Concurso:** regra de três composta, divisão proporcional e porcentagem estão em quase todo edital.
- **Faculdade:** taxas de variação, densidade e conversões de unidades são a linguagem da engenharia, da economia e da saúde.
`,

  theory: `
## 2.1 Razão e taxa

**Razão** entre a e b (b ≠ 0) é o quociente a/b, lido "a está para b". Ela compara duas quantidades.

- Numa sala com 12 meninas e 18 meninos, a razão meninas/meninos é 12/18 = 2/3: para cada 2 meninas há 3 meninos.
- A razão meninas/total é 12/30 = 2/5: 2 em cada 5 alunos são meninas.

**Taxa** é uma razão entre grandezas de tipos diferentes, com unidade: 120 km em 2 h dá 60 km/h; R$ 18 por 3 kg dá R$ 6/kg. As taxas mais comuns:

- **Velocidade média** = distância ÷ tempo.
- **Densidade** = massa ÷ volume (g/cm³). **Densidade demográfica** = habitantes ÷ área.
- **Vazão** = volume ÷ tempo (L/min).
- **Escala** = medida no desenho ÷ medida real, nas mesmas unidades. Escala 1 : 50 000 quer dizer que 1 cm no mapa vale 50 000 cm = 500 m na realidade.

**Por que comparar por razão.** Um mercado vende 2 kg por R$ 9 e outro 5 kg por R$ 21. Só a taxa (R$/kg) permite comparar: 4,50 contra 4,20.

## 2.2 Proporção e grandezas proporcionais

**Proporção** é a igualdade de duas razões: a/b = c/d. A **propriedade fundamental** é

$$
\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c
$$

**Por que vale.** Multiplicando os dois lados por b · d, os denominadores somem: a · d = c · b.

**Diretamente proporcionais:** quando uma dobra, a outra dobra; a **razão** entre elas é constante (y/x = k). Exemplo: quantidade de pães e preço.

**Inversamente proporcionais:** quando uma dobra, a outra cai pela metade; o **produto** entre elas é constante (x · y = k). Exemplo: número de pedreiros e tempo para fazer o mesmo muro; velocidade e tempo para a mesma viagem.

**Como saber qual é.** Pergunte: "se uma aumenta, a outra aumenta ou diminui **na mesma proporção**?" Cuidado: idade e altura crescem juntas, mas não proporcionalmente (dobrar a idade não dobra a altura).

## 2.3 Regra de três simples

Serve para achar um valor desconhecido quando duas grandezas são proporcionais.

1. Monte uma tabela com as grandezas em colunas e os valores correspondentes nas linhas.
2. Decida se são diretamente ou inversamente proporcionais.
3. Direta: multiplique "em cruz". Inversa: inverta uma das colunas antes (ou use que o produto é constante).

**Direta:** 3 kg custam R$ 12,60; quanto custam 5 kg? 3/5 = 12,60/x, então 3x = 63 e x = R$ 21.

**Inversa:** 4 pedreiros fazem um muro em 6 dias; em quanto tempo 3 pedreiros fazem? O produto pedreiros × dias é constante: 4 × 6 = 3 × x, então x = 8 dias.

## 2.4 Regra de três composta

Quando há três ou mais grandezas, compare **cada uma** com a grandeza da incógnita, separadamente, mantendo as outras fixas.

**Exemplo:** 6 máquinas produzem 900 peças em 5 horas. Quantas peças 8 máquinas produzem em 3 horas?

- Mais máquinas → mais peças: direta. Mais horas → mais peças: direta.

$$
x = 900 \\cdot \\frac{8}{6} \\cdot \\frac{3}{5} = 720 \\text{ peças}
$$

**Por que funciona.** Multiplicamos o valor conhecido pelo "efeito" de cada mudança: as máquinas passam de 6 para 8 (fator 8/6) e as horas de 5 para 3 (fator 3/5). Numa grandeza inversa, o fator entra invertido.

## 2.5 Divisão em partes proporcionais

Dividir 1 200 reais entre três sócios **diretamente proporcional** a 2, 3 e 5: as partes são 2k, 3k e 5k, com 2k + 3k + 5k = 1 200, logo 10k = 1 200, k = 120 e as partes são 240, 360 e 600.

**Inversamente proporcional** a 2, 3 e 6: use os inversos 1/2, 1/3 e 1/6 (ou, multiplicando pelo MMC 6, os números 3, 2 e 1). Quem tem o maior número recebe menos. Exemplo clássico: prêmio dividido inversamente às faltas.

## 2.6 Porcentagem

**Porcentagem** é uma razão com denominador 100: 35% = 35/100 = 0,35. Para converter:

- Fração → porcentagem: transforme em decimal e multiplique por 100. 3/8 = 0,375 = 37,5%.
- Porcentagem → decimal: divida por 100. 4,5% = 0,045.

**Calcular p% de um valor:** multiplique pelo decimal. 15% de 240 = 0,15 × 240 = 36.

**Que porcentagem a é de b:** a ÷ b × 100. 18 de 72 é 18/72 = 0,25 = 25%.

**Cálculo mental.** 10% é dividir por 10; 1% é dividir por 100; 5% é metade de 10%. 15% de 240 = 24 + 12 = 36.

## 2.7 Acréscimos, descontos e o fator multiplicador

Aumentar um valor em p% é multiplicar por (1 + p/100); diminuir em p% é multiplicar por (1 − p/100).

$$
\\text{aumento de } 20\\%: \\times 1{,}20 \\qquad \\text{desconto de } 15\\%: \\times 0{,}85
$$

**Por que funciona.** Aumentar 20% é ficar com o valor todo (100%) mais 20% dele: 120% = 1,20 do valor. Com o desconto, sobra 85%.

**Variações sucessivas:** multiplique os fatores. Um aumento de 10% seguido de um desconto de 10% dá 1,10 × 0,90 = 0,99: uma **queda** de 1%, e não "volta ao preço original". Dois aumentos de 10% dão 1,1 × 1,1 = 1,21, ou 21% (não 20%).

**Variação percentual:** (valor novo − valor antigo) ÷ valor antigo × 100. A base é sempre o valor **antigo**.

## 2.8 Porcentagem reversa, lucro e prejuízo

**Porcentagem reversa:** se um produto custa R$ 138 depois de um aumento de 15%, o preço antigo **não** é 138 − 15% de 138. Use o fator: antigo × 1,15 = 138, então antigo = 138 ÷ 1,15 = R$ 120.

**Lucro e prejuízo:** lucro = venda − custo (se negativo, é prejuízo). A porcentagem de lucro pode ser sobre o custo ou sobre a venda; o enunciado diz qual. Comprado por R$ 80 e vendido por R$ 100: lucro de R$ 20, que é 25% do custo ou 20% da venda.
`,

  examples: `
**Exemplo 1 (escala).** Num mapa de escala 1 : 250 000, duas cidades estão a 6,4 cm. Qual a distância real, em km?

1. 1 cm no mapa vale 250 000 cm na realidade.
2. 6,4 × 250 000 = 1 600 000 cm.
3. 1 600 000 cm = 16 000 m = 16 km.

**Resposta:** 16 km.

**Exemplo 2 (inversa).** Viajando a 80 km/h, um ônibus faz um percurso em 3 h. Quanto tempo levaria a 60 km/h?

1. Mesma distância: velocidade e tempo são inversamente proporcionais (o produto é a distância).
2. 80 × 3 = 60 × t, então 240 = 60t.
3. t = 4 h.

**Resposta:** 4 horas.

**Exemplo 3 (composta com grandeza inversa).** 5 costureiras fazem 60 camisas em 4 dias. Quantos dias 8 costureiras levam para fazer 96 camisas?

1. Mais costureiras → menos dias (inversa): fator 5/8.
2. Mais camisas → mais dias (direta): fator 96/60.
3. x = 4 × 5/8 × 96/60 = 4 × 0,625 × 1,6 = 4.

**Resposta:** 4 dias.

**Exemplo 4 (sucessivas).** Uma ação subiu 25% num mês e caiu 20% no seguinte. Qual a variação total?

1. Fatores: 1,25 e 0,80.
2. 1,25 × 0,80 = 1,00.
3. A ação voltou exatamente ao valor inicial: variação de 0%.

**Resposta:** 0%. (Somar +25% e −20% daria +5%, o que está errado: o desconto incide sobre um valor maior.)

**Exemplo 5 (reversa).** Na promoção, com 30% de desconto, uma camisa sai por R$ 63. Qual era o preço sem desconto?

1. Com desconto de 30% paga-se 70%: preço × 0,70 = 63.
2. Preço = 63 ÷ 0,70 = 90.
3. Conferência: 30% de 90 = 27 e 90 − 27 = 63.

**Resposta:** R$ 90,00.
`,

  mistakes: `
| Erro | Exemplo errado | Correção |
| --- | --- | --- |
| Usar regra de três direta para grandezas inversas | 4 pedreiros em 6 dias → 3 pedreiros em 4,5 dias | Menos pedreiros levam mais tempo: 4 × 6 = 3 × x, x = 8 dias |
| Somar porcentagens sucessivas | +10% e +10% = +20% | 1,1 × 1,1 = 1,21: +21% |
| Achar que +x% e −x% se anulam | +10% e −10% voltam ao início | 1,1 × 0,9 = 0,99: queda de 1% |
| Calcular porcentagem reversa sobre o valor final | 138 com 15% de aumento → antigo = 138 − 20,70 | Divida pelo fator: 138 ÷ 1,15 = 120 |
| Usar a base errada na variação | De 80 para 100: "20% de aumento" | A base é o valor antigo: 20 ÷ 80 = 25% |
| Escala com unidades diferentes | 1 : 100 000 com 3 cm → 300 000 km | 3 × 100 000 = 300 000 cm = 3 km |
| Confundir pontos percentuais com porcentagem | Juros de 10% para 12% subiram 2% | Subiram 2 pontos percentuais, ou 20% em relação a 10% |
| Achar que tudo que cresce junto é proporcional | Idade e altura | Proporcional exige razão constante |
`,

  shortcut: `
**O atalho (fator multiplicador).** Transforme toda porcentagem num fator e faça uma única conta:

- +p% → × (1 + p/100); −p% → × (1 − p/100).
- Várias variações seguidas → multiplique os fatores.
- Valor antes da variação → divida pelo fator.

Exemplo: preço de R$ 250 com aumento de 8% e depois desconto de 5%: 250 × 1,08 × 0,95 = 256,50.

**Por que funciona.** Cada variação incide sobre o valor que existe naquele momento, e "p% a mais do valor atual" é exatamente "valor atual × (1 + p/100)". Multiplicações seguidas podem ser feitas de uma vez.

**Quando não usar.**

- Quando o enunciado diz que os descontos são **sobre o preço original** (e não acumulados), eles se somam: 10% + 5% de desconto sobre o original = × 0,85.
- Em **juros simples**, os juros não incidem sobre juros: some as porcentagens de cada período (Módulo 19).
- Em diferenças de **pontos percentuais** (de 10% para 12%), não multiplique fatores; subtraia.
`,

  application: `
**Comparar promoções no mercado.** O sabão em pó de 1,6 kg custa R$ 19,20 e o de 2,4 kg custa R$ 27,60. Outra loja oferece "leve 3, pague 2" no de 1,6 kg. Qual é mais barato por quilo?

$$
\\frac{19{,}20}{1{,}6} = 12{,}00 \\qquad \\frac{27{,}60}{2{,}4} = 11{,}50 \\qquad \\frac{2 \\times 19{,}20}{3 \\times 1{,}6} = \\frac{38{,}40}{4{,}8} = 8{,}00
$$

Os preços por quilo são R$ 12,00, R$ 11,50 e R$ 8,00. O "leve 3, pague 2" é um desconto de 1/3 ≈ 33,3% por quilo e vence com folga, **se** você for usar os 4,8 kg antes de vencer. A embalagem maior economiza só 4,2% (0,50 ÷ 12). Comparar por taxa (R$/kg) é o que torna essas ofertas comparáveis.
`,

  exercises: [
    {level: 'easy', lesson: 'razao', skill: 'razao', kind: 'concept',
      q: 'Numa sala há 12 meninas e 18 meninos. Qual é a razão entre o número de meninas e o total de alunos?', a: '2/5',
      wrong: [['2/3', '2/3 é a razão meninas/meninos; o pedido é meninas/total.'], ['3/5', '3/5 é a razão meninos/total.'], ['3/2', '3/2 é a razão meninos/meninas.']],
      steps: ['Total: 12 + 18 = 30.', 'Meninas/total = 12/30 = 2/5.']},
    {level: 'easy', lesson: 'veloc', skill: 'velocidade-media', kind: 'direct',
      q: 'Um carro percorreu 210 km em 2 h 30 min. Qual foi a velocidade média, em km/h?', a: '84 km/h',
      wrong: [['91,3 km/h', '2 h 30 min = 2,5 h, não 2,3 h.'], ['105 km/h', 'Faltou contar os 30 minutos.'], ['525 km/h', 'Velocidade é distância ÷ tempo, não o produto.']],
      steps: ['2 h 30 min = 2,5 h.', '210 ÷ 2,5 = 84 km/h.']},
    {level: 'easy', lesson: 'r3', skill: 'regra-tres-direta', kind: 'context',
      q: '3 kg de feijão custam R$ 12,60. Quanto custam 5 kg?', a: 'R$ 21,00',
      wrong: [['R$ 7,56', 'Mais quilos custam mais: a regra de três é direta.'], ['R$ 14,60', 'Somar 2 reais por quilo extra não é proporcional.'], ['R$ 63,00', 'Faltou dividir por 3: 5 × 12,60 ÷ 3.']],
      steps: ['Preço por kg: 12,60 ÷ 3 = 4,20.', '5 × 4,20 = 21,00.']},
    {level: 'easy', lesson: 'pcalc', skill: 'calculo-percentual', kind: 'direct',
      q: 'Quanto é 15% de 240?', a: '36',
      wrong: [['16', '15% de 240 é 0,15 × 240, não 240 ÷ 15.'], ['3,6', 'Confira a vírgula: 10% de 240 é 24.'], ['225', 'Isso é 240 − 15.']],
      steps: ['10% de 240 = 24; 5% = 12.', '15% = 24 + 12 = 36.']},
    {level: 'easy', lesson: 'pconv', skill: 'conversao-percentual', kind: 'direct',
      q: 'Escreva 3/8 em porcentagem.', a: '37,5%',
      wrong: [['38%', 'Isso é um arredondamento; o valor exato é 37,5%.'], ['3,8%', '3/8 = 0,375, que é 37,5%.'], ['0,375%', 'Faltou multiplicar o decimal por 100.']],
      steps: ['3/8 = 3 ÷ 8 = 0,375.', '0,375 × 100 = 37,5%.']},
    {level: 'easy', lesson: 'escala', skill: 'escala', kind: 'context',
      q: 'Num mapa de escala 1 : 250 000, duas cidades estão a 6,4 cm. Qual é a distância real?', a: '16 km',
      wrong: [['1 600 km', '6,4 × 250 000 = 1 600 000 cm, que são 16 km, não 1 600 km.'], ['160 km', 'Confira a conversão: 100 000 cm = 1 km.'], ['1,6 km', '1 600 000 cm = 16 000 m = 16 km.']],
      steps: ['6,4 × 250 000 = 1 600 000 cm.', '1 600 000 cm = 16 000 m = 16 km.']},
    {level: 'easy', lesson: 'acr', skill: 'acrescimo', kind: 'direct',
      q: 'Um produto de R$ 80,00 teve aumento de 15%. Qual é o novo preço?', a: 'R$ 92,00',
      wrong: [['R$ 95,00', 'Aumento de 15% não é somar 15 reais.'], ['R$ 12,00', 'R$ 12 é só o valor do aumento.'], ['R$ 68,00', 'Isso é um desconto de 15%.']],
      steps: ['Fator: 1,15.', '80 × 1,15 = 92.']},
    {level: 'easy', lesson: 'dens', skill: 'densidade', kind: 'direct',
      q: 'Um bloco de 540 g ocupa 200 cm³. Qual é a densidade, em g/cm³?', a: '2,7 g/cm³',
      wrong: [['0,37 g/cm³', 'Isso é volume ÷ massa; densidade é massa ÷ volume.'], ['108 000 g/cm³', 'Densidade é a divisão, não o produto.'], ['27 g/cm³', 'Confira a vírgula: 540 ÷ 200 = 2,7.']],
      steps: ['Densidade = massa ÷ volume.', '540 ÷ 200 = 2,7 g/cm³.']},
    {level: 'medium', lesson: 'prop', skill: 'regra-tres-inversa', kind: 'context',
      q: 'Viajando a 80 km/h, um ônibus faz um percurso em 3 h. Quanto tempo levaria a 60 km/h?', a: '4 h',
      wrong: [['2 h 15 min', 'Mais devagar leva mais tempo: as grandezas são inversas.'], ['2 h', 'Diminuir 20 km/h não tira 1 hora; a relação é inversa: 80 × 3 = 60 × t.'], ['3 h 20 min', 'O produto velocidade × tempo é constante: 240 ÷ 60 = 4.']],
      steps: ['Distância: 80 × 3 = 240 km.', 'Tempo: 240 ÷ 60 = 4 h.']},
    {level: 'medium', lesson: 'r3c', skill: 'regra-tres-composta', kind: 'multi-step',
      q: '6 máquinas produzem 900 peças em 5 horas. Quantas peças 8 máquinas produzem em 3 horas?', a: '720',
      wrong: [['1 200', 'Isso considera só as máquinas; com menos horas, a produção cai.'], ['540', 'Isso considera só as horas; com mais máquinas, a produção sobe.'], ['405', 'O fator das máquinas entrou invertido: 6/8 em vez de 8/6.']],
      steps: ['Máquinas e peças: direta, fator 8/6.', 'Horas e peças: direta, fator 3/5.', '900 × 8/6 × 3/5 = 720.']},
    {level: 'medium', lesson: 'partes', skill: 'divisao-proporcional', kind: 'multi-step',
      q: 'Três sócios vão dividir R$ 1 200,00 de lucro em partes diretamente proporcionais a 2, 3 e 5. Quanto recebe o que tem a maior parte?', a: 'R$ 600,00',
      wrong: [['R$ 400,00', 'Dividir em partes iguais ignora a proporção.'], ['R$ 500,00', 'As partes são 2k, 3k e 5k, com k = 120; a maior é 5 × 120.'], ['R$ 240,00', 'Essa é a menor parte (2 × 120).']],
      steps: ['2k + 3k + 5k = 1 200, então 10k = 1 200 e k = 120.', 'Maior parte: 5 × 120 = 600.']},
    {level: 'medium', lesson: 'suc', skill: 'variacoes-sucessivas', kind: 'concept',
      q: 'Um preço subiu 10% e depois baixou 10%. Em relação ao preço inicial, o preço final é:', a: '1% menor',
      wrong: [['igual', 'O desconto de 10% incide sobre um valor maior: 1,1 × 0,9 = 0,99.'], ['1% maior', 'O resultado é 0,99 do inicial, ou seja, menor.'], ['10% menor', 'Os fatores se multiplicam: 1,1 × 0,9 = 0,99, queda de 1%.']],
      steps: ['Fatores: 1,10 e 0,90.', '1,10 × 0,90 = 0,99: queda de 1%.']},
    {level: 'medium', lesson: 'rev', skill: 'porcentagem-reversa', kind: 'multi-step',
      q: 'Depois de um aumento de 15%, um produto passou a custar R$ 138,00. Qual era o preço antes do aumento?', a: 'R$ 120,00',
      wrong: [['R$ 117,30', 'Descontar 15% do preço novo não desfaz o aumento: a base do aumento era o preço antigo.'], ['R$ 123,00', 'Subtrair 15 reais não tem relação com 15%.'], ['R$ 158,70', 'Isso é mais um aumento de 15% sobre 138.']],
      steps: ['Antigo × 1,15 = 138.', 'Antigo = 138 ÷ 1,15 = 120.']},
    {level: 'medium', lesson: 'pcalc', skill: 'variacao-percentual', kind: 'direct',
      q: 'O preço de um produto passou de R$ 80,00 para R$ 100,00. Qual foi o aumento percentual?', a: '25%',
      wrong: [['20%', 'A base da variação é o valor antigo (80), não o novo.'], ['80%', '80 é o valor antigo, não a variação percentual.'], ['125%', '125% é a razão novo/antigo; o aumento é 25%.']],
      steps: ['Aumento: 100 − 80 = 20.', '20 ÷ 80 = 0,25 = 25%.']},
    {level: 'medium', lesson: 'lucro', skill: 'lucro-prejuizo', kind: 'context',
      q: 'Um comerciante compra um produto por R$ 80,00 e o vende por R$ 100,00. Qual é o lucro em porcentagem do preço de venda?', a: '20%',
      wrong: [['25%', '25% é o lucro sobre o custo; o pedido é sobre a venda.'], ['80%', '80% é a razão custo/venda.'], ['125%', '125% é a razão venda/custo, não o lucro.']],
      steps: ['Lucro: 100 − 80 = 20.', 'Sobre a venda: 20 ÷ 100 = 20%.']},
    {level: 'hard', lesson: 'r3c', skill: 'regra-tres-composta', kind: 'multi-step',
      q: '5 costureiras fazem 60 camisas em 4 dias. Em quantos dias 8 costureiras fazem 96 camisas?', a: '4 dias',
      wrong: [['10,24 dias', 'Mais costureiras levam menos tempo: o fator das costureiras é 5/8, não 8/5.'], ['2,5 dias', 'Mais camisas exigem mais tempo: o fator das camisas é 96/60, não 60/96.'], ['6,4 dias', 'Faltou considerar o aumento de costureiras (fator 5/8).']],
      steps: ['Costureiras e dias: inversa, fator 5/8.', 'Camisas e dias: direta, fator 96/60.', '4 × 5/8 × 96/60 = 4 dias.']},
    {level: 'hard', lesson: 'partes', skill: 'divisao-inversa', kind: 'multi-step',
      q: 'Um prêmio de R$ 1 800,00 será dividido entre três funcionários em partes inversamente proporcionais ao número de faltas: 2, 3 e 6. Quanto recebe quem faltou 2 vezes?', a: 'R$ 900,00',
      wrong: [['R$ 327,27', 'Isso é a divisão diretamente proporcional; quem falta menos deve receber mais.'], ['R$ 600,00', 'A divisão não é em partes iguais.'], ['R$ 300,00', 'Essa é a parte de quem faltou 6 vezes.']],
      steps: ['Inversos de 2, 3 e 6: 1/2, 1/3 e 1/6; multiplicando por 6: 3, 2 e 1.', '3k + 2k + k = 1 800, então k = 300.', 'Quem faltou 2 vezes: 3 × 300 = 900.']},
    {level: 'hard', lesson: 'suc', skill: 'variacoes-sucessivas', kind: 'multi-step',
      q: 'Uma ação subiu 25% num mês. De quanto deve cair no mês seguinte para voltar exatamente ao valor inicial?', a: '20%',
      wrong: [['25%', '1,25 × 0,75 = 0,9375: cairia abaixo do inicial.'], ['30%', 'Queda grande demais: 1,25 × 0,7 = 0,875.'], ['12,5%', '1,25 × 0,875 ≈ 1,09: ainda ficaria acima.']],
      steps: ['Fator de queda f: 1,25 × f = 1.', 'f = 1 ÷ 1,25 = 0,80, queda de 20%.']},
    {level: 'hard', lesson: 'rev', skill: 'porcentagem-reversa', kind: 'context',
      q: 'Uma loja deu 30% de desconto e a camisa saiu por R$ 63,00. Depois, o caixa cobrou 10% de taxa de serviço sobre esse valor. Qual era o preço original e quanto o cliente pagou?', a: 'Original R$ 90,00; pagou R$ 69,30',
      wrong: [['Original R$ 81,90; pagou R$ 69,30', 'O original não é 63 + 30% de 63: use 63 ÷ 0,70.'], ['Original R$ 90,00; pagou R$ 72,00', '72 vem de 90 × 0,80; a taxa é 10% sobre 63: 63 × 1,10.'], ['Original R$ 90,00; pagou R$ 63,00', 'Faltou a taxa de 10%: 63 × 1,10.']],
      steps: ['Original × 0,70 = 63 → original = 90.', 'Pago: 63 × 1,10 = 69,30.']},
    {level: 'hard', lesson: 'escala', skill: 'escala-area', kind: 'multi-step',
      q: 'Numa planta na escala 1 : 50, uma sala aparece como um retângulo de 8 cm por 6 cm. Qual é a área real da sala?', a: '12 m²',
      wrong: [['48 m²', '8 × 6 = 48 cm² é a área no desenho; precisa converter cada lado.'], ['120 m²', 'A área real é 120 000 cm², mas 1 m² = 10 000 cm²: são 12 m².'], ['0,24 m²', 'Multiplicou a área por 50 (2 400 cm²), mas em área a escala entra ao quadrado.']],
      steps: ['Lados reais: 8 × 50 = 400 cm = 4 m e 6 × 50 = 300 cm = 3 m.', 'Área: 4 × 3 = 12 m².'],
      note: 'Em área, a razão é o quadrado da escala: 1 : 2 500.'},
  ],

  exam: [
    {style: 'ENEM', lesson: 'razao', skill: 'comparar-taxas', kind: 'context',
      q: 'Um sabão em pó de 1,6 kg custa R$ 19,20 e o de 2,4 kg custa R$ 27,60. Outra loja vende o de 1,6 kg na promoção "leve 3, pague 2". Qual é o menor preço por quilo?', a: 'R$ 8,00/kg, na promoção',
      wrong: [['R$ 11,50/kg, na embalagem grande', 'A embalagem grande é melhor que a pequena, mas a promoção sai por 38,40 ÷ 4,8 = 8,00.'], ['R$ 12,00/kg, na embalagem pequena', 'Esse é o maior preço por quilo.'], ['R$ 6,40/kg, na promoção', 'Na promoção se pagam 2 unidades: 38,40 por 4,8 kg.'], ['R$ 4,00/kg, na promoção', 'Os 4,8 kg custam 38,40, não 19,20.']],
      steps: ['Pequena: 19,20 ÷ 1,6 = 12,00.', 'Grande: 27,60 ÷ 2,4 = 11,50.', 'Promoção: 2 × 19,20 = 38,40 por 3 × 1,6 = 4,8 kg → 8,00.']},
    {style: 'vestibular', lesson: 'suc', skill: 'variacoes-sucessivas', kind: 'multi-step',
      q: 'Um produto teve dois aumentos sucessivos de 20% e depois um desconto de 25%. A variação total do preço foi de:', a: '+8%',
      wrong: [['+15%', 'Porcentagens sucessivas não se somam.'], ['0%', '1,2 × 1,2 × 0,75 = 1,08.'], ['−5%', 'O desconto incide sobre um valor já aumentado.'], ['+44%', '1,44 é o efeito só dos dois aumentos.']],
      steps: ['1,20 × 1,20 = 1,44.', '1,44 × 0,75 = 1,08: aumento de 8%.']},
    {style: 'concurso', lesson: 'r3c', skill: 'regra-tres-composta', kind: 'multi-step',
      q: 'Trabalhando 8 horas por dia, 12 operários fazem uma obra em 15 dias. Quantos dias 10 operários, trabalhando 6 horas por dia, levam para fazer a mesma obra?', a: '24',
      wrong: [['9,4', 'Menos operários e menos horas exigem MAIS dias; as duas grandezas são inversas.'], ['18', 'Faltou considerar a redução das horas por dia.'], ['20', 'Faltou considerar a redução de operários.'], ['12,5', 'O fator dos operários entrou invertido (10/12) e as horas foram ignoradas.']],
      steps: ['Operários e dias: inversa, fator 12/10.', 'Horas por dia e dias: inversa, fator 8/6.', '15 × 12/10 × 8/6 = 15 × 1,2 × 4/3 = 24.']},
    {style: 'concurso', lesson: 'rev', skill: 'porcentagem-reversa', kind: 'context',
      q: 'Após um desconto de 12%, um televisor passou a custar R$ 2 200,00. O preço sem desconto era:', a: 'R$ 2 500,00',
      wrong: [['R$ 2 464,00', 'Somar 12% de 2 200 não desfaz o desconto: divida por 0,88.'], ['R$ 1 936,00', 'Isso é dar mais 12% de desconto.'], ['R$ 2 212,00', 'Porcentagem não é somar 12 reais.'], ['R$ 2 640,00', 'Isso é 2 200 × 1,2.']],
      steps: ['Com 12% de desconto paga-se 88%: preço × 0,88 = 2 200.', 'Preço = 2 200 ÷ 0,88 = 2 500.']},
    {style: 'faculdade', lesson: 'dens', skill: 'densidade-demografica', kind: 'context',
      q: 'Uma cidade A tem 450 000 habitantes em 300 km² e uma cidade B tem 1 200 000 habitantes em 1 000 km². Qual afirmação é correta?', a: 'A densidade de A é 25% maior que a de B',
      wrong: [['A densidade de B é maior, porque B tem mais habitantes', 'Densidade compara habitantes por km²: 1 500 em A e 1 200 em B.'], ['As densidades são iguais', '1 500 hab/km² e 1 200 hab/km² são diferentes.'], ['A densidade de A é 20% maior que a de B', 'A base da comparação é B: 300 ÷ 1 200 = 25%.'], ['A densidade de A é 300 hab/km² maior, ou seja, 300% maior', '300 é a diferença absoluta; em porcentagem de 1 200, é 25%.']],
      steps: ['A: 450 000 ÷ 300 = 1 500 hab/km².', 'B: 1 200 000 ÷ 1 000 = 1 200 hab/km².', '(1 500 − 1 200) ÷ 1 200 = 0,25 = 25%.']},
  ],

  summary: `
- **Razão:** a/b compara quantidades. **Taxa:** razão com unidade (km/h, g/cm³, R$/kg).
- **Escala:** desenho ÷ real, nas mesmas unidades. Em área, a escala entra ao quadrado.
- **Proporção:** a/b = c/d ⇔ ad = bc.
- **Direta:** razão constante (dobra-dobra). **Inversa:** produto constante (dobra-metade).
- **Regra de três composta:** compare cada grandeza com a incógnita; multiplique pelos fatores (invertidos nas inversas).
- **Partes proporcionais:** 2k + 3k + 5k = total. Inversas: use os inversos.
- **Porcentagem:** p% = p/100. p% de x = (p/100)·x. Variação = (novo − antigo) ÷ antigo.
- **Fator:** +p% → ×(1 + p/100); −p% → ×(1 − p/100). Sucessivas: multiplique os fatores.
- **Reversa:** valor antigo = valor novo ÷ fator.
- **Lucro:** venda − custo; a porcentagem pode ser sobre o custo ou sobre a venda.
`,

  cards: [
    ['Diferença entre razão e taxa', 'Taxa é uma razão entre grandezas de tipos diferentes, com unidade (km/h, R$/kg).'],
    ['O que significa escala 1 : 50 000?', '1 cm no mapa vale 50 000 cm = 500 m na realidade.'],
    ['Propriedade fundamental da proporção', 'a/b = c/d ⇔ a · d = b · c.'],
    ['Como reconhecer grandezas inversamente proporcionais?', 'Quando uma dobra a outra cai pela metade; o produto é constante.'],
    ['Fator de um aumento de 20% e de um desconto de 15%', '× 1,20 e × 0,85.'],
    ['+10% seguido de −10%', '1,1 × 0,9 = 0,99: queda de 1%.'],
    ['Preço era quanto antes de +15% se agora é 138?', '138 ÷ 1,15 = 120.'],
    ['Variação de 80 para 100', '20 ÷ 80 = 25% de aumento (base = valor antigo).'],
    ['Dividir 1 200 em partes proporcionais a 2, 3 e 5', '10k = 1 200, k = 120: 240, 360 e 600.'],
    ['De 10% para 12%: quanto subiu?', '2 pontos percentuais, ou 20% em relação a 10%.'],
  ],

  minitest: [
    {lesson: 'pcalc', skill: 'calculo-percentual', kind: 'direct', q: 'Quanto é 35% de 60?', a: '21',
      wrong: [['25', 'Porcentagem não é subtrair: 60 − 35.'], ['2,1', 'Confira a vírgula: 10% de 60 é 6.'], ['210', '0,35 × 60 = 21.'], ['39', 'Isso é 60 − 21.']],
      steps: ['10% de 60 = 6; 30% = 18; 5% = 3.', '35% = 18 + 3 = 21.']},
    {lesson: 'prop', skill: 'regra-tres-inversa', kind: 'context', q: '4 pedreiros fazem um muro em 6 dias. Em quantos dias 3 pedreiros fazem o mesmo muro?', a: '8',
      wrong: [['4,5', 'Menos pedreiros levam mais tempo: a relação é inversa.'], ['5', 'O produto pedreiros × dias é constante: 24 ÷ 3.'], ['7', 'Tirar um pedreiro não acrescenta só um dia.'], ['2', 'A conta não é 6 ÷ 3.']],
      steps: ['4 × 6 = 24 "pedreiros-dia".', '24 ÷ 3 = 8 dias.']},
    {lesson: 'acr', skill: 'desconto', kind: 'direct', q: 'Um produto de R$ 250,00 tem 20% de desconto. Quanto custa com desconto?', a: 'R$ 200,00',
      wrong: [['R$ 230,00', 'Desconto de 20% não é tirar 20 reais.'], ['R$ 50,00', 'R$ 50 é o valor do desconto.'], ['R$ 300,00', 'Isso é um aumento de 20%.'], ['R$ 125,00', 'Isso é um desconto de 50%.']],
      steps: ['Fator: 0,80.', '250 × 0,80 = 200.']},
    {lesson: 'suc', skill: 'variacoes-sucessivas', kind: 'concept', q: 'Dois aumentos sucessivos de 10% equivalem a um aumento único de:', a: '21%',
      wrong: [['20%', 'O segundo aumento incide sobre um valor já aumentado.'], ['11%', '1,1 × 1,1 = 1,21.'], ['100%', 'Não há motivo para multiplicar 10 × 10.'], ['10,5%', '1,1 × 1,1 = 1,21: 21%.']],
      steps: ['1,10 × 1,10 = 1,21.', 'Aumento único de 21%.']},
    {lesson: 'rev', skill: 'porcentagem-reversa', kind: 'multi-step', q: 'Com 30% de desconto, uma camisa custa R$ 63,00. Qual era o preço sem desconto?', a: 'R$ 90,00',
      wrong: [['R$ 81,90', 'Somar 30% de 63 não desfaz o desconto.'], ['R$ 93,00', 'Porcentagem não é somar 30 reais.'], ['R$ 44,10', 'Isso é dar mais 30% de desconto.'], ['R$ 210,00', 'Isso é 63 ÷ 0,30; quem paga 63 paga 70%.']],
      steps: ['Preço × 0,70 = 63.', 'Preço = 63 ÷ 0,70 = 90.']},
  ],
  review: 'questão 1 → seção 2.6; questão 2 → seção 2.3 e o exemplo 2; questões 3 e 4 → seção 2.7 e o exemplo 4; questão 5 → seção 2.8 e o exemplo 5.',
};
