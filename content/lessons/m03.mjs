// Módulo 03 · Porcentagem e finanças básicas
import {lesson, mc, num, pct, money, round, byId} from './authoring.mjs';

const t01 = lesson(3, 1, {
  title: 'Conversão fração-decimal-percentual',
  objective: 'Passar de fração para decimal e porcentagem (e vice-versa) com segurança.',
  diagnostic: ['Quanto é 3/4 em porcentagem?', '75%', '3/4 = 0,75 = 75/100.'],
  intro: 'Porcentagem é só uma fração com denominador 100: 25% = 25/100 = 1/4 = 0,25. Saber trocar de forma — fração, decimal ou porcentagem — ajuda a escolher a mais fácil para cada conta.',
  concepts: [['Porcentagem', '“Por cento” quer dizer “a cada 100”. 40% é 40 de cada 100, ou seja, 40/100 = 0,4.'], ['Decimal e porcentagem', 'De decimal para porcentagem, multiplique por 100: 0,07 = 7%. De porcentagem para decimal, divida por 100: 12,5% = 0,125.'], ['Fração para porcentagem', 'Divida o de cima pelo de baixo e multiplique por 100: 3/8 = 0,375 = 37,5%.']],
  steps: [['Veja em que forma a resposta precisa estar: fração, decimal ou porcentagem.', 'Cada pergunta pede uma forma.'], ['Use o decimal como ponte entre as três formas.', 'Fração vira decimal dividindo; decimal vira porcentagem multiplicando por 100.'], ['Se a resposta for fração, simplifique no fim.', 'Ex.: 35% = 35/100 = 7/20.']],
  examples: [
    ['Três formas', 'direct', 'Escreva 3/5 como decimal e como porcentagem.', ['3 ÷ 5 = 0,6.', '0,6 × 100 = 60%.'], '0,6 e 60%'],
    ['Nota da prova', 'context', 'Um aluno acertou 18 de 24 questões. Qual o percentual de acertos?', ['18/24 = 3/4.', '3/4 = 0,75 = 75%.'], '75%'],
  ],
  mistakes: [['Achar que 0,5% é o mesmo que 0,5.', '0,5% = 0,005 (meio por cento). Já 0,5 = 50%.'], ['Dizer que 1/3 é exatamente 33%.', '1/3 ≈ 33,3%: é uma dízima, então 33% é só uma aproximação.']],
  summary: ['p% = p/100.', 'Decimal × 100 = porcentagem.', 'Fração → decimal → porcentagem.'],
  checks: [['0,08 em %?', '8%'], ['45% como fração irredutível?', '9/20']],
  links: [['m01.t04', 'Usa conversões entre frações e decimais.'], [2, 'Base para calcular porcentagens de quantias.']],
  exercises: [
    mc('EASY', 'direct', 'conversao-percentual', 'Quanto é 0,35 em porcentagem?', '35%', [['0,35%', 'Multiplique o decimal por 100.'], ['3,5%', '0,35 × 100 = 35.'], ['350%', '350% = 3,5.']], ['0,35 × 100 = 35%.']),
    mc('EASY', 'concept', 'conversao-percentual', 'Qual fração é igual a 20%?', '1/5', [['1/20', '1/20 = 5%.'], ['2/100', '2/100 = 2%.'], ['20/10', '20/10 = 2 = 200%.']], ['20% = 20/100 = 1/5.']),
    mc('MEDIUM', 'direct', 'fracao-percentual', 'Quanto é 7/8 em porcentagem?', pct(87.5), [['78%', 'Não se juntam numerador e denominador.'], ['8,75%', '7 ÷ 8 = 0,875 → 87,5%.'], ['0,875%', 'Ainda falta multiplicar por 100.']], ['7 ÷ 8 = 0,875.', '0,875 × 100 = 87,5%.']),
    mc('MEDIUM', 'context', 'fracao-percentual', 'Em uma turma de 40 alunos, 14 usam óculos. Que porcentagem usa óculos?', pct(35), [['14%', '14 de 40 não é 14 de 100.'], ['26%', '26 é quantos não usam óculos, e nem em %.'], ['2,86%', 'Calcule 14 ÷ 40, não 40 ÷ 14.']], ['14/40 = 0,35.', '0,35 = 35%.']),
    mc('HARD', 'interpretation', 'comparacao-percentual', 'Qual é a ordem crescente de 3/8, 0,4 e 35%?', '35%; 3/8; 0,4', [['3/8; 35%; 0,4', '3/8 = 37,5%, maior que 35%.'], ['0,4; 3/8; 35%', 'Essa é a ordem decrescente.'], ['35%; 0,4; 3/8', '0,4 = 40% é maior que 3/8 = 37,5%.']], ['3/8 = 37,5%; 0,4 = 40%.', '35% < 37,5% < 40%.']),
    mc('HARD', 'context', 'conversao-percentual', 'Num pacote, 0,6% da massa é sal. Quantos gramas de sal há em 500 g?', '3 g', [['30 g', '0,6% = 0,006, não 0,06.'], ['300 g', '0,6% é bem menos que 60%.'], ['0,3 g', '500 × 0,006 = 3.']], ['0,6% = 0,006.', '500 × 0,006 = 3 g.']),
  ],
});

const t02 = lesson(3, 2, {
  title: 'Cálculo percentual',
  objective: 'Calcular p% de uma quantia, descobrir que porcentagem um valor representa e achar o total a partir de uma parte.',
  diagnostic: ['Quanto é 15% de 200?', '30', '0,15 × 200 = 30.'],
  intro: 'Todo problema de porcentagem envolve três números: a parte, o total e a porcentagem. Conhecendo dois, descobrimos o terceiro com a relação parte = porcentagem × total.',
  concepts: [['Porcentagem de um valor', 'Transforme a porcentagem em decimal e multiplique: 12% de 250 = 0,12 × 250 = 30.'], ['Que porcentagem é?', 'Divida a parte pelo total e multiplique por 100: 45 de 180 é 45 ÷ 180 = 0,25 = 25%.'], ['Achar o total pela parte', 'Se 30% de um valor é 60, o valor é 60 ÷ 0,3 = 200.'], ['Atalhos de cabeça', '10%: divida por 10. 1%: divida por 100. 50%: metade. 25%: um quarto. Ex.: 15% de 80 = 10% (8) + 5% (4) = 12.']],
  steps: [['Descubra quem é a parte, quem é o total e quem é a porcentagem.', 'Saber qual dos três está faltando diz qual conta fazer.'], ['Use sempre: parte = porcentagem (em decimal) × total.', 'É uma só relação para os três tipos de pergunta.'], ['Confira com uma estimativa rápida (por exemplo, usando 10%).', 'Ajuda a pegar erros de vírgula.']],
  examples: [
    ['Porcentagem de quantia', 'direct', 'Calcule 35% de 80.', ['10% de 80 = 8; 30% = 24; 5% = 4.', '24 + 4 = 28.'], '28'],
    ['Pesquisa', 'context', 'Em uma pesquisa, 126 pessoas (35% do total) preferem ônibus. Quantas pessoas foram entrevistadas?', ['0,35 × T = 126.', 'T = 126 ÷ 0,35 = 360.'], '360 pessoas'],
  ],
  mistakes: [['Dividir pela porcentagem como se fosse número inteiro: 126 ÷ 35.', 'Use a forma decimal: 126 ÷ 0,35.'], ['Calcular a porcentagem em cima do valor errado.', 'Pergunte sempre: “é porcentagem de quê?”.']],
  summary: ['parte = taxa × total.', 'taxa = parte ÷ total.', 'total = parte ÷ taxa.', '10% e 1% são bons atalhos.'],
  checks: [['20% de 45?', '9'], ['12 é quantos % de 48?', '25%']],
  links: [[1, 'Usa a forma decimal da porcentagem.'], [3, 'Acréscimos e descontos aplicam o cálculo percentual.'], ['m18.t01', 'Frequências relativas são porcentagens.']],
  exercises: [
    mc('EASY', 'direct', 'porcentagem-de', 'Quanto é 25% de 360?', num(90), [['9', '25% é um quarto: 360 ÷ 4 = 90.'], ['335', 'Não se subtrai 25 de 360.'], ['900', '0,25 × 360 = 90.']], ['25% = 1/4.', '360 ÷ 4 = 90.']),
    mc('EASY', 'direct', 'taxa-percentual', 'Um time venceu 18 de 30 jogos. Qual o percentual de vitórias?', pct(60), [['18%', '18 de 30 não é 18 de 100.'], ['40%', '40% é o percentual de jogos sem vitória.'], ['1,67%', 'Calcule 18 ÷ 30, não 30 ÷ 18.']], ['18 ÷ 30 = 0,6 = 60%.']),
    mc('MEDIUM', 'context', 'total-a-partir-parte', 'Uma loja vendeu 48 celulares, o que corresponde a 15% do estoque. Quantos celulares havia no estoque?', num(48 / 0.15), [['7,2', '7,2 é 15% de 48; a pergunta é o total.'], ['55,2', 'Somar 15% não dá o total.'], ['720', '48 ÷ 0,15 = 320.']], ['0,15 × T = 48.', 'T = 48 ÷ 0,15 = 320.']),
    mc('MEDIUM', 'context', 'porcentagem-de', 'O salário de Júlia é R$ 3 200,00 e 30% vão para o aluguel. Quanto sobra depois do aluguel?', money(3200 * 0.7), [['R$ 960,00', 'Esse é o valor do aluguel; a pergunta é quanto sobra.'], ['R$ 3 170,00', '30% não são R$ 30.'], ['R$ 2 300,00', '70% de 3 200 = 2 240.']], ['Sobra 70%.', '0,7 × 3 200 = R$ 2 240,00.']),
    mc('HARD', 'multi-step', 'porcentagem-de', 'Em uma escola, 40% dos alunos são do ensino médio. Desses, 25% fazem curso técnico. Que porcentagem do total de alunos faz curso técnico?', pct(10), [['65%', 'Porcentagem de porcentagem se multiplica: 0,4 × 0,25.'], ['15%', '40% − 25% não representa a situação.'], ['25%', '25% é só dos alunos do ensino médio.']], ['0,40 × 0,25 = 0,10.', '10% do total.']),
    mc('HARD', 'context', 'taxa-percentual', 'Um aluno acertou 42 questões e errou 18. Para ter 80% de acertos, quantas questões a mais, todas certas, precisaria fazer?', num(30), [['6', 'Com 6 a mais: 48 de 66 ≈ 72,7%.'], ['18', 'Com 18 a mais: 60 de 78 ≈ 76,9%.'], ['48', 'Teste: (42 + 30)/(60 + 30) = 72/90 = 80%; 48 é mais do que o necessário.']], ['Seja x: (42 + x)/(60 + x) = 0,8.', '42 + x = 48 + 0,8x → 0,2x = 6.', 'x = 30.']),
  ],
});

const t03 = lesson(3, 3, {
  title: 'Acréscimos e descontos',
  objective: 'Calcular aumentos e descontos percentuais usando o fator multiplicativo.',
  diagnostic: ['Um produto de R$ 80 teve 10% de desconto. Quanto custa agora?', 'R$ 72', '80 × 0,9 = 72.'],
  intro: 'Em vez de calcular o desconto e depois subtrair, dá para fazer em uma só conta: um desconto de 20% deixa 80% do preço, ou seja, multiplica por 0,8. Esse número é o fator multiplicativo.',
  concepts: [['Fator de aumento', 'Aumentar 15% é ficar com 100% + 15% = 115% do valor. Então basta multiplicar por 1,15.'], ['Fator de desconto', 'Dar 15% de desconto é ficar com 100% − 15% = 85% do valor. Basta multiplicar por 0,85.'], ['Quanto variou, em %', 'Divida a diferença pelo valor antigo e multiplique por 100: de 80 para 100 a variação é 20 ÷ 80 = 25%.']],
  steps: [['Transforme a porcentagem em fator: 1 + taxa (aumento) ou 1 − taxa (desconto).', 'Assim o valor final sai numa conta só.'], ['Multiplique o valor inicial pelo fator.', 'O fator já inclui o valor original mais (ou menos) a variação.'], ['Para descobrir a taxa, divida a diferença pelo valor antigo.', 'A comparação é sempre com o valor de antes.']],
  examples: [
    ['Aumento', 'direct', 'Um salário de R$ 2 500 recebe aumento de 8%. Qual o novo valor?', ['Fator: 1,08.', '2 500 × 1,08 = 2 700.'], 'R$ 2 700'],
    ['Liquidação', 'context', 'Uma blusa passou de R$ 120 para R$ 90. Qual foi o desconto percentual?', ['Variação: 30.', '30 ÷ 120 = 0,25.'], '25%'],
  ],
  mistakes: [['Calcular a variação em cima do valor novo.', 'A variação é sempre sobre o valor anterior.'], ['Achar que 200 × 0,1 é o preço com 10% de desconto.', '200 × 0,1 = 20 é só o desconto. O preço final é 200 × 0,9 = 180.']],
  summary: ['Aumento de p%: × (1 + p/100).', 'Desconto de p%: × (1 − p/100).', 'Variação = (novo − antigo)/antigo.'],
  checks: [['Fator de um aumento de 35%?', '1,35'], ['R$ 50 com 12% de desconto?', 'R$ 44']],
  links: [[2, 'Aplica o cálculo percentual.'], [4, 'Variações sucessivas multiplicam fatores.'], [6, 'Lucro e prejuízo são variações percentuais.']],
  exercises: [
    mc('EASY', 'direct', 'desconto', 'Um tênis de R$ 250 tem 20% de desconto. Qual o preço final?', money(200), [['R$ 50,00', 'R$ 50 é o desconto; o preço final é 250 − 50.'], ['R$ 230,00', '20% de 250 é 50, não 20.'], ['R$ 300,00', 'Desconto diminui o preço.']], ['Fator: 0,8.', '250 × 0,8 = R$ 200,00.']),
    mc('EASY', 'concept', 'fator-multiplicativo', 'Aumentar um valor em 6% é o mesmo que multiplicá-lo por:', '1,06', [['0,06', '0,06 dá só o aumento, não o valor final.'], ['1,6', '1,6 corresponde a um aumento de 60%.'], ['0,94', '0,94 corresponde a um desconto de 6%.']], ['Fator = 1 + 0,06 = 1,06.']),
    mc('MEDIUM', 'context', 'taxa-variacao', 'A passagem de ônibus subiu de R$ 4,50 para R$ 5,40. Qual foi o aumento percentual?', pct(20), [['90%', 'O aumento foi de R$ 0,90, mas a taxa é 0,90 ÷ 4,50.'], ['16,7%', '0,90 ÷ 5,40 usa o valor novo; a base é o antigo.'], ['0,2%', '0,2 = 20%.']], ['Variação: 5,40 − 4,50 = 0,90.', '0,90 ÷ 4,50 = 0,2 = 20%.']),
    mc('MEDIUM', 'context', 'acrescimo', 'Uma conta de R$ 180 paga com atraso tem multa de 2% mais R$ 3,60 de juros. Qual o total?', money(180 * 1.02 + 3.6), [['R$ 185,60', '2% de 180 é R$ 3,60, não R$ 2,00.'], ['R$ 183,60', 'Faltou somar a multa ou os juros.'], ['R$ 219,60', '2% de 180 não é R$ 36.']], ['Multa: 0,02 × 180 = 3,60.', 'Total: 180 + 3,60 + 3,60 = R$ 187,20.']),
    mc('HARD', 'interpretation', 'comparar-descontos', 'Uma TV custa R$ 2 000. Loja A: 15% de desconto. Loja B: R$ 250 de desconto e frete grátis. Na loja A o frete é R$ 40. Qual sai mais barato e por quanto?', 'Loja A, por R$ 10,00', [['Loja B, por R$ 10,00', 'B custa R$ 1 750 e A custa R$ 1 740 já com o frete.'], ['Loja A, por R$ 50,00', 'Sem o frete a diferença seria R$ 50; com o frete de R$ 40, cai para R$ 10.'], ['São iguais', 'Calcule cada total com frete: R$ 1 740 e R$ 1 750.']], ['A: 2 000 × 0,85 = 1 700 + 40 = 1 740.', 'B: 2 000 − 250 = 1 750.', 'A loja A é mais barata em R$ 10.']),
    mc('HARD', 'context', 'desconto', 'Num carrinho de R$ 400, o cupom dá 10% de desconto e o pagamento à vista dá mais 5% sobre o valor já descontado. Qual o valor pago?', money(400 * 0.9 * 0.95), [['R$ 340,00', '15% sobre 400 daria 340, mas o segundo desconto incide sobre 360.'], ['R$ 360,00', 'Faltou o desconto de 5% à vista.'], ['R$ 380,00', 'Os 10% vêm primeiro: 400 × 0,9 = 360.']], ['400 × 0,90 = 360.', '360 × 0,95 = R$ 342,00.']),
  ],
});

const t04 = lesson(3, 4, {
  title: 'Variações sucessivas',
  objective: 'Calcular o efeito de vários aumentos e descontos seguidos multiplicando os fatores.',
  diagnostic: ['Aumentar 10% e depois descontar 10% volta ao preço original?', 'Não; fica 1% menor.', '1,1 × 0,9 = 0,99.'],
  intro: 'Se um preço sobe 10% e depois cai 10%, ele não volta ao valor inicial, porque o desconto incide sobre um valor maior. Em variações seguidas, os fatores se multiplicam; as porcentagens não se somam.',
  concepts: [['Multiplique os fatores', 'Quando há uma variação depois da outra, multiplique os fatores. +20% e depois −10%: 1,2 × 0,9 = 1,08, ou seja, aumento total de 8%.'], ['Ler o resultado', 'Fator maior que 1 é aumento; menor que 1 é queda. 1,08 → +8%. 0,9 → −10%.'], ['O mesmo aumento várias vezes', 'n aumentos de 5% dão fator 1,05 × 1,05 × … = 1,05ⁿ. Essa é a ideia dos juros compostos.']],
  steps: [['Escreva o fator de cada variação.', 'Cada etapa é calculada em cima do valor que veio da etapa anterior.'], ['Multiplique todos os fatores.', 'É assim que as variações se acumulam.'], ['Transforme o fator total em porcentagem.', 'Tire 1 e multiplique por 100: 1,08 → 8%.']],
  examples: [
    ['Sobe e desce', 'direct', 'Um preço sobe 25% e depois cai 20%. Qual a variação total?', ['1,25 × 0,8 = 1.', 'Variação: 0%.'], 'Volta ao valor inicial (0%)'],
    ['Aluguel', 'context', 'Um aluguel de R$ 1 000 teve reajustes de 5% em dois anos seguidos. Qual o valor final?', ['1 000 × 1,05 × 1,05.', '= 1 000 × 1,1025 = 1 102,50.'], 'R$ 1 102,50'],
  ],
  mistakes: [['Somar as porcentagens: +10% e −10% = 0%.', 'Multiplique: 1,1 × 0,9 = 0,99. Houve queda de 1%.'], ['Achar que dois aumentos de 10% dão 20%.', '1,1 × 1,1 = 1,21: o aumento total é de 21%.']],
  summary: ['Variações sucessivas multiplicam fatores.', 'Porcentagens seguidas não se somam.', 'Variação total = fator − 1.'],
  checks: [['Dois aumentos de 20%: variação total?', '44%'], ['−50% e depois +50%?', '−25%']],
  links: [[3, 'Usa fatores de aumento e desconto.'], [8, 'Juros compostos são aumentos sucessivos iguais.'], ['m21.t06', 'A inflação acumulada também multiplica fatores.']],
  exercises: [
    mc('EASY', 'concept', 'variacoes-sucessivas', 'Um produto sobe 10% e depois mais 10%. A variação total é:', pct(21), [['20%', 'O segundo aumento incide sobre o valor já aumentado: 1,1 × 1,1 = 1,21.'], ['11%', 'Os fatores se multiplicam, não se somam como 1 + 0,1 + 0,01.'], ['100%', 'Só dois aumentos de 10% não dobram o preço.']], ['1,1 × 1,1 = 1,21.', 'Variação: 21%.']),
    mc('EASY', 'direct', 'variacoes-sucessivas', 'Um preço de R$ 200 sobe 10% e depois cai 10%. Qual o preço final?', money(200 * 1.1 * 0.9), [['R$ 200,00', 'O desconto incide sobre R$ 220, não sobre R$ 200.'], ['R$ 202,00', '1,1 × 0,9 = 0,99, então o preço diminui.'], ['R$ 180,00', 'Primeiro o preço sobe para R$ 220.']], ['200 × 1,1 = 220.', '220 × 0,9 = R$ 198,00.']),
    mc('MEDIUM', 'direct', 'variacoes-sucessivas', 'Um valor sofre aumento de 30% e depois desconto de 20%. Qual a variação total?', pct(4), [['10%', 'Não se subtraem as porcentagens: 1,3 × 0,8 = 1,04.'], ['−4%', 'O fator 1,04 é maior que 1: houve aumento.'], ['6%', 'Calcule 1,3 × 0,8 = 1,04.']], ['1,3 × 0,8 = 1,04.', 'Aumento de 4%.']),
    mc('MEDIUM', 'context', 'variacoes-sucessivas', 'As vendas de uma loja caíram 20% em março e subiram 20% em abril. Em relação a fevereiro, as vendas de abril estão:', '4% menores', [['iguais', '0,8 × 1,2 = 0,96: não voltam ao nível inicial.'], ['4% maiores', 'O fator 0,96 é menor que 1.'], ['40% menores', 'A variação é 0,96 − 1 = −0,04.']], ['0,8 × 1,2 = 0,96.', 'Queda de 4%.']),
    mc('HARD', 'context', 'variacao-necessaria', 'Uma ação caiu 20%. Que aumento percentual ela precisa ter para voltar ao valor inicial?', pct(25), [['20%', '20% de aumento sobre um valor menor não recupera a queda: 0,8 × 1,2 = 0,96.'], ['80%', '0,8 × 1,8 = 1,44, muito acima.'], ['22%', '0,8 × 1,22 = 0,976.']], ['Queremos 0,8 × f = 1.', 'f = 1,25.', 'Aumento de 25%.']),
    mc('HARD', 'multi-step', 'variacoes-sucessivas', 'Um produto teve três reajustes: +10%, +20% e −25%. Qual a variação total?', pct(-1), [['+5%', 'Some só se fossem juros simples; multiplique: 1,1 × 1,2 × 0,75.'], ['−5%', 'Calcule: 1,1 × 1,2 = 1,32; 1,32 × 0,75 = 0,99.'], ['0%', 'O fator final é 0,99, não 1.']], ['1,1 × 1,2 = 1,32.', '1,32 × 0,75 = 0,99.', 'Variação: −1%.']),
  ],
});

const t05 = lesson(3, 5, {
  title: 'Porcentagem reversa',
  objective: 'Descobrir o valor original antes de um aumento ou desconto, dividindo pelo fator.',
  diagnostic: ['Depois de um aumento de 25%, um produto custa R$ 150. Quanto custava antes?', 'R$ 120', '150 ÷ 1,25 = 120.'],
  intro: 'Se sabemos o preço depois do aumento e queremos o preço antigo, não adianta tirar a mesma porcentagem do novo valor: a porcentagem foi aplicada sobre o antigo. O caminho certo é dividir pelo fator.',
  concepts: [['A ideia', 'Se novo = antigo × fator, então antigo = novo ÷ fator. Dividir desfaz a multiplicação.'], ['Depois de um aumento', 'Um produto custa R$ 115 depois de subir 15%. Antes custava 115 ÷ 1,15 = R$ 100.'], ['Depois de um desconto', 'Um produto custa R$ 85 depois de 15% de desconto. Antes custava 85 ÷ 0,85 = R$ 100.']],
  steps: [['Descubra qual fator foi usado (1 + taxa ou 1 − taxa).', 'É ele que liga o valor antigo ao novo.'], ['Divida o valor que você conhece pelo fator.', 'A divisão desfaz a multiplicação.'], ['Confira: multiplique o resultado pelo fator.', 'Tem que voltar ao valor dado no problema.']],
  examples: [
    ['Preço sem desconto', 'direct', 'Com 20% de desconto, uma camisa sai por R$ 64. Qual era o preço cheio?', ['Fator: 0,8.', '64 ÷ 0,8 = 80.'], 'R$ 80'],
    ['Valor sem imposto', 'context', 'Uma nota de R$ 230 já inclui 15% de taxa de serviço. Qual o valor antes da taxa?', ['Fator 1,15.', '230 ÷ 1,15 = 200.'], 'R$ 200'],
  ],
  mistakes: [['Tirar a porcentagem do valor novo: 150 − 25% de 150.', 'Isso dá 112,50, que está errado. Divida pelo fator: 150 ÷ 1,25 = 120.'], ['Usar o fator de aumento quando houve desconto (ou o contrário).', 'Releia: o valor dado é de depois do aumento ou do desconto?']],
  summary: ['antigo = novo ÷ fator.', 'Aumento: divida por (1 + p).', 'Desconto: divida por (1 − p).'],
  checks: [['R$ 99 após +10%: antigo?', 'R$ 90'], ['R$ 45 após −25%: antigo?', 'R$ 60']],
  links: [[3, 'Usa os mesmos fatores de aumento e desconto.'], [9, 'Descontar a inflação também é divisão por fator.']],
  exercises: [
    mc('EASY', 'direct', 'porcentagem-reversa', 'Após um aumento de 10%, um produto custa R$ 55. Qual era o preço antes?', money(50), [['R$ 49,50', 'Tirar 10% de 55 não volta ao preço antigo; divida por 1,1.'], ['R$ 45,00', 'Subtraiu-se 10 reais, não 10%.'], ['R$ 60,50', 'O preço antigo é menor que o novo.']], ['55 ÷ 1,1 = R$ 50,00.']),
    mc('EASY', 'concept', 'porcentagem-reversa', 'Um preço P, depois de um desconto de 30%, ficou R$ 140. Qual conta dá P?', '140 ÷ 0,7', [['140 × 1,3', 'Somar 30% sobre 140 não desfaz o desconto.'], ['140 ÷ 0,3', '0,3 é o desconto; o fator é 0,7.'], ['140 × 0,7', 'Isso aplica outro desconto.']], ['P × 0,7 = 140 → P = 140 ÷ 0,7 = 200.']),
    mc('MEDIUM', 'context', 'porcentagem-reversa', 'Um celular, com 15% de desconto, custa R$ 1 275. Qual o preço sem desconto?', money(1500), [['R$ 1 466,25', 'Somar 15% de 1 275 não desfaz o desconto.'], ['R$ 1 083,75', 'Esse é outro desconto de 15%.'], ['R$ 8 500,00', '1 275 ÷ 0,15 usa a taxa e não o fator 0,85.']], ['Fator 0,85.', '1 275 ÷ 0,85 = R$ 1 500,00.']),
    mc('MEDIUM', 'context', 'porcentagem-reversa', 'A população de uma cidade cresceu 4% e chegou a 52 000 habitantes. Quantos havia antes?', num(50000), [['49 920', '52 000 × 0,96 aplica uma queda; divida por 1,04.'], ['51 960', 'Não se subtraem 40 habitantes.'], ['54 080', 'A população antiga é menor que a atual.']], ['52 000 ÷ 1,04 = 50 000.']),
    mc('HARD', 'multi-step', 'porcentagem-reversa', 'Um produto teve aumento de 20% e depois desconto de 10%, e agora custa R$ 216. Qual era o preço original?', money(200), [['R$ 194,40', 'Aplicar os fatores ao contrário sobre 216 não funciona; divida por 1,2 × 0,9 = 1,08.'], ['R$ 196,36', 'O fator acumulado é 1,08, não 1,10.'], ['R$ 233,28', 'O preço original é menor, pois o fator total é maior que 1.']], ['Fator total: 1,2 × 0,9 = 1,08.', '216 ÷ 1,08 = R$ 200,00.']),
    mc('HARD', 'context', 'porcentagem-reversa', 'Num restaurante, a conta de R$ 132 já inclui 10% de serviço. Quanto foi o serviço?', money(12), [['R$ 13,20', '10% de 132 incide sobre o total com serviço; a taxa foi sobre 120.'], ['R$ 120,00', 'Esse é o consumo sem serviço.'], ['R$ 10,00', '132 ÷ 1,1 = 120; serviço = 12.']], ['Consumo: 132 ÷ 1,1 = 120.', 'Serviço: 132 − 120 = R$ 12.']),
  ],
});

const t06 = lesson(3, 6, {
  title: 'Lucro e prejuízo',
  objective: 'Calcular lucro, prejuízo e margens percentuais sobre o custo e sobre a venda.',
  diagnostic: ['Um produto custa R$ 40 e é vendido por R$ 50. Qual o lucro percentual sobre o custo?', '25%', '10/40 = 25%.'],
  intro: 'Quem vende precisa saber se está ganhando. Lucro é a diferença entre o preço de venda e o custo; prejuízo é quando essa diferença é negativa. A porcentagem pode ser calculada sobre o custo ou sobre a venda — e isso muda o resultado.',
  concepts: [['Lucro', 'Lucro = preço de venda − custo. Se der negativo, houve prejuízo.'], ['Lucro em % do custo', 'Divida o lucro pelo custo: comprou por 50 e vendeu por 60, lucrou 10, que é 10 ÷ 50 = 20% do custo.'], ['Lucro em % da venda', 'Divida o lucro pela venda: 10 ÷ 60 ≈ 16,7%. É o mesmo lucro, mas comparado com outra base.']],
  steps: [['Calcule lucro = venda − custo.', 'O sinal mostra se houve lucro ou prejuízo.'], ['Veja se o problema quer a porcentagem sobre o custo ou sobre a venda.', 'A mesma diferença dá porcentagens diferentes em bases diferentes.'], ['Divida pela base escolhida e multiplique por 100.', 'Porcentagem = parte ÷ base × 100.']],
  examples: [
    ['Margens', 'direct', 'Custo R$ 80, venda R$ 100. Calcule as margens sobre custo e sobre venda.', ['L = 20.', 'Sobre o custo: 20/80 = 25%.', 'Sobre a venda: 20/100 = 20%.'], '25% sobre o custo e 20% sobre a venda'],
    ['Preço de venda', 'context', 'Uma loja quer lucro de 40% sobre o custo em um produto que custa R$ 35. Por quanto deve vender?', ['V = C × 1,4.', '35 × 1,4 = 49.'], 'R$ 49'],
  ],
  mistakes: [['Misturar as bases.', 'Lucro sobre o custo e lucro sobre a venda são números diferentes.'], ['Esquecer custos extras, como frete e taxas.', 'O custo total inclui todas as despesas.']],
  summary: ['Lucro = venda − custo.', 'Margem sobre custo = L/C.', 'Margem sobre venda = L/V.'],
  checks: [['C = 60, V = 45: lucro ou prejuízo?', 'Prejuízo de R$ 15'], ['C = 50, lucro de 20% sobre C: V?', 'R$ 60']],
  links: [[3, 'Lucro é uma variação percentual.'], [5, 'Achar o custo a partir da venda usa porcentagem reversa.']],
  exercises: [
    mc('EASY', 'direct', 'lucro', 'Um artesão gasta R$ 18 para fazer uma peça e a vende por R$ 30. Qual o lucro por peça?', money(12), [['R$ 48,00', 'Lucro é a diferença, não a soma.'], ['R$ 1,67', 'Essa é a razão venda/custo.'], ['R$ 18,00', 'R$ 18 é o custo.']], ['L = 30 − 18 = R$ 12.']),
    mc('EASY', 'concept', 'margem', 'Custo R$ 50 e venda R$ 60. O lucro percentual sobre o custo é:', pct(20), [['10%', 'O lucro é R$ 10, mas a taxa é 10 ÷ 50.'], ['16,7%', '16,7% é sobre a venda (10 ÷ 60).'], ['120%', '120% é a razão venda/custo.']], ['L = 10.', '10 ÷ 50 = 20%.']),
    mc('MEDIUM', 'context', 'margem-venda', 'Um produto custa R$ 120 e é vendido por R$ 150. Qual a margem de lucro sobre o preço de venda?', pct(20), [['25%', '25% é sobre o custo (30 ÷ 120).'], ['30%', 'R$ 30 é o lucro em reais.'], ['80%', '80% é a razão custo/venda.']], ['L = 30.', '30 ÷ 150 = 20%.']),
    mc('MEDIUM', 'context', 'prejuizo', 'Uma loja comprou um estoque por R$ 2 000 e, numa liquidação, vendeu tudo por R$ 1 700. Qual foi o prejuízo percentual sobre o custo?', pct(15), [['17,6%', '17,6% usa a venda como base; o prejuízo é sobre o custo.'], ['30%', 'R$ 300 de prejuízo sobre 2 000 é 15%.'], ['85%', '85% é a fração do custo recuperada.']], ['Prejuízo: 2 000 − 1 700 = 300.', '300 ÷ 2 000 = 15%.']),
    mc('HARD', 'context', 'preco-venda', 'Um comerciante quer lucro de 25% sobre o preço de venda. Se o produto custa R$ 60, por quanto deve vendê-lo?', money(80), [['R$ 75,00', 'R$ 75 dá 25% sobre o custo, mas só 20% sobre a venda.'], ['R$ 85,00', 'Confira: com V = 80, L = 20 = 25% de 80.'], ['R$ 45,00', 'O preço de venda tem de ser maior que o custo.']], ['L = 0,25V e V = C + L.', 'V = 60 + 0,25V → 0,75V = 60.', 'V = R$ 80.']),
    mc('HARD', 'multi-step', 'lucro', 'Uma empresa compra camisetas a R$ 25 cada, paga R$ 200 de frete por lote de 100 e vende cada uma por R$ 40. Qual o lucro total por lote?', money(100 * 40 - 100 * 25 - 200), [['R$ 1 500,00', 'Faltou descontar o frete.'], ['R$ 1 700,00', 'O frete é custo e deve ser subtraído.'], ['R$ 4 000,00', 'R$ 4 000 é a receita; falta subtrair os custos.']], ['Receita: 100 × 40 = 4 000.', 'Custo: 100 × 25 + 200 = 2 700.', 'Lucro: R$ 1 300.']),
  ],
});

const t07 = lesson(3, 7, {
  title: 'Juros simples',
  objective: 'Calcular juros e montante no regime simples e identificar capital, taxa e tempo.',
  diagnostic: ['R$ 1 000 a 2% ao mês, em juros simples, rendem quanto em 3 meses?', 'R$ 60', '1 000 × 0,02 × 3.'],
  intro: 'Quando alguém empresta dinheiro, cobra um “aluguel” por ele: os juros. No regime simples, os juros de cada período são sempre calculados sobre o valor inicial, então crescem de forma constante.',
  concepts: [['Os nomes', 'Capital (C): o dinheiro inicial. Taxa (i): a porcentagem cobrada por período. Tempo (t): quantos períodos. Juros (J): o que se ganha ou paga a mais. Montante (M): capital + juros.'], ['A conta', 'Nos juros simples, os juros são iguais em todo período: J = C × i × t, com a taxa em decimal. Ex.: R$ 1 000 a 2% ao mês por 3 meses: J = 1 000 × 0,02 × 3 = R$ 60.'], ['Taxa e tempo combinando', 'Taxa ao mês pede tempo em meses; taxa ao ano pede tempo em anos.']],
  steps: [['Anote C, a taxa em decimal e o tempo na mesma unidade da taxa.', 'Taxa mensal com tempo em anos dá resultado errado.'], ['Calcule J = C × i × t.', 'Cada período rende a mesma quantia.'], ['Some os juros ao capital para achar o montante.', 'M = C + J.']],
  examples: [
    ['Montante', 'direct', 'Calcule o montante de R$ 2 000 a 1,5% ao mês por 8 meses.', ['J = 2 000 × 0,015 × 8 = 240.', 'M = 2 240.'], 'R$ 2 240'],
    ['Empréstimo', 'context', 'Uma pessoa pegou R$ 800 emprestados e devolveu R$ 920 após 5 meses, em juros simples. Qual a taxa mensal?', ['J = 120.', '120 = 800 × i × 5 → i = 0,03.'], '3% ao mês'],
  ],
  mistakes: [['Colocar a taxa em porcentagem na conta: 2 000 × 1,5 × 8.', 'Use a taxa em decimal: 1,5% = 0,015.'], ['Misturar as unidades de taxa e tempo.', '6% ao ano por 6 meses é 6% × 0,5 = 3%.']],
  summary: ['J = C·i·t.', 'M = C + J.', 'Taxa e tempo na mesma unidade.', 'Juros simples crescem linearmente.'],
  checks: [['C = 500, i = 4% a.m., t = 6 meses: J?', 'R$ 120'], ['12% ao ano em 3 meses: taxa do período?', '3%']],
  links: [[2, 'Usa porcentagem de um valor.'], [8, 'Juros compostos comparam com os simples.'], ['m09.t08', 'O montante simples é uma função afim do tempo.']],
  exercises: [
    mc('EASY', 'direct', 'juros-simples', 'Quanto rende R$ 1 500 a 2% ao mês, em juros simples, durante 4 meses?', money(1500 * 0.02 * 4), [['R$ 30,00', 'R$ 30 é o juro de um só mês.'], ['R$ 12 000,00', 'Use a taxa decimal 0,02, não 2.'], ['R$ 1 620,00', 'Esse é o montante; a pergunta é o rendimento (juros).']], ['J = 1 500 × 0,02 × 4 = R$ 120.']),
    mc('EASY', 'concept', 'juros-simples', 'Em juros simples, os juros de cada mês são calculados sobre:', 'o capital inicial', [['o montante do mês anterior', 'Isso é juros compostos.'], ['os juros do mês anterior', 'Juros não incidem só sobre juros.'], ['o montante final', 'O montante final só é conhecido no fim.']], ['No regime simples, a base é sempre o capital inicial.']),
    mc('MEDIUM', 'direct', 'montante-simples', 'Qual o montante de R$ 3 000 aplicados a 18% ao ano, juros simples, por 8 meses?', money(3000 * (1 + 0.18 * 8 / 12)), [['R$ 7 320,00', 'A taxa é anual; 8 meses são 8/12 de ano.'], ['R$ 3 540,00', 'R$ 540 seria o juro de 1 ano inteiro.'], ['R$ 360,00', 'R$ 360 são os juros; falta somar o capital.']], ['8 meses = 8/12 ano.', 'J = 3 000 × 0,18 × 8/12 = 360.', 'M = R$ 3 360.']),
    mc('MEDIUM', 'context', 'taxa-juros-simples', 'Um empréstimo de R$ 2 500 foi pago com R$ 2 800 após 6 meses, juros simples. Qual a taxa mensal?', pct(2), [['12%', '12% é a taxa do período todo (300 ÷ 2 500).'], ['3%', 'Calcule: 300 ÷ (2 500 × 6) = 0,02.'], ['50%', 'R$ 300 não são 50% do capital.']], ['J = 300.', '300 = 2 500 × i × 6 → i = 0,02 = 2% a.m.']),
    mc('HARD', 'context', 'tempo-juros-simples', 'Em quantos meses um capital dobra a 4% ao mês, em juros simples?', '25 meses', [['18 meses', 'Para dobrar, os juros precisam ser 100% do capital: 4% × t = 100%.'], ['50 meses', '50 meses daria 200% de juros, triplicando o capital.'], ['4 meses', 'Em 4 meses rende só 16%.']], ['Dobrar: J = C → C × 0,04 × t = C.', 't = 1 ÷ 0,04 = 25 meses.']),
    mc('HARD', 'multi-step', 'juros-simples', 'Ana aplicou R$ 4 000: metade a 1% a.m. e metade a 1,5% a.m., ambas em juros simples por 10 meses. Quanto recebeu de juros no total?', money(2000 * 0.01 * 10 + 2000 * 0.015 * 10), [['R$ 1 000,00', 'Calcule cada metade: 200 + 300 = 500.'], ['R$ 400,00', 'Faltou a segunda aplicação, a 1,5%.'], ['R$ 600,00', 'R$ 600 seria tudo a 1,5%.']], ['2 000 × 0,01 × 10 = 200.', '2 000 × 0,015 × 10 = 300.', 'Total: R$ 500.']),
  ],
});

const t08 = (() => {
  const m1 = round(1000 * 1.1 ** 3, 2);
  return lesson(3, 8, {
    title: 'Juros compostos',
    objective: 'Calcular o montante em juros compostos e compará-lo com os juros simples.',
    diagnostic: ['R$ 100 a 10% ao mês em juros compostos viram quanto em 2 meses?', 'R$ 121', '100 × 1,1 × 1,1 = 121.'],
    intro: 'Nos juros compostos, os juros de cada período entram no capital e passam também a render juros: são os “juros sobre juros”. É o regime de poupanças, financiamentos e cartões de crédito.',
    concepts: [['A ideia', 'Nos juros compostos, os juros de cada período entram na conta do período seguinte: é “juros sobre juros”. A cada período o saldo é multiplicado por (1 + i).'], ['A conta', 'M = C × (1 + i)ᵗ, com a taxa em decimal. Ex.: R$ 1 000 a 10% ao ano por 2 anos: 1 000 × 1,1 × 1,1 = R$ 1 210. Os juros são M − C = R$ 210.'], ['Comparando com os simples', 'Depois do 1º período, os compostos rendem mais que os simples, e a diferença cresce com o tempo. No exemplo, os simples dariam R$ 200; os compostos dão R$ 210.']],
    steps: [['Escreva o fator (1 + i).', 'É ele que se repete a cada período.'], ['Eleve o fator ao número de períodos.', 'Cada período multiplica o saldo uma vez.'], ['Multiplique pelo capital e, se pedirem os juros, tire o capital.', 'M = C(1 + i)ᵗ e J = M − C.']],
    examples: [
      ['Três meses', 'direct', 'Calcule o montante de R$ 1 000 a 10% ao mês por 3 meses, juros compostos.', ['1,1³ = 1,331.', '1 000 × 1,331 = 1 331.'], money(m1)],
      ['Simples × compostos', 'context', 'Compare R$ 1 000 por 3 meses a 10% a.m. nos dois regimes.', ['Simples: 1 000 + 3 × 100 = 1 300.', 'Compostos: 1 331.', 'Diferença: R$ 31 de juros sobre juros.'], 'Compostos rendem R$ 31 a mais'],
    ],
    mistakes: [['Multiplicar a taxa pelo tempo, como nos simples.', 'Nos compostos, eleva-se o fator: (1 + i)ᵗ.'], ['Elevar só a taxa: C × (1 + iᵗ).', 'O expoente vale para o fator inteiro (1 + i).']],
    summary: ['M = C(1 + i)ᵗ.', 'Juros sobre juros.', 'Rende mais que os simples ao longo do tempo.'],
    checks: [['R$ 500 a 20% a.a. por 2 anos?', 'R$ 720'], ['Fator para 3 meses a 2% a.m.?', '1,02³ ≈ 1,0612']],
    links: [[4, 'Juros compostos são aumentos sucessivos.'], ['m04.t01', 'Usa potências.'], ['m11.t08', 'Logaritmos resolvem “em quanto tempo”.'], ['m12.t06', 'O montante forma uma progressão geométrica.']],
    exercises: [
      mc('EASY', 'direct', 'juros-compostos', 'Quanto vale o montante de R$ 2 000 a 10% ao ano por 2 anos, em juros compostos?', money(2000 * 1.21), [['R$ 2 400,00', 'Esse é o resultado em juros simples.'], ['R$ 2 200,00', 'Esse é o valor depois de 1 ano.'], ['R$ 4 000,00', 'Não dobra em 2 anos a 10%.']], ['2 000 × 1,1² = 2 000 × 1,21.', '= R$ 2 420,00.']),
      mc('EASY', 'concept', 'juros-compostos', 'Qual expressão dá o montante de C reais a 3% ao mês por 5 meses, em juros compostos?', 'C·1,03⁵', [['C·(1 + 0,03·5)', 'Essa é a fórmula dos juros simples.'], ['C·1,3⁵', 'A taxa decimal de 3% é 0,03, não 0,3.'], ['C·(1 + 0,03⁵)', 'O expoente vale para o fator inteiro (1 + i).']], ['M = C(1 + i)ᵗ = C·1,03⁵.']),
      mc('MEDIUM', 'direct', 'juros-compostos', 'Uma dívida de R$ 5 000 cresce 2% ao mês, juros compostos. Quanto será depois de 3 meses?', money(round(5000 * 1.02 ** 3, 2)), [['R$ 5 300,00', 'R$ 5 300 é o valor em juros simples.'], ['R$ 5 304,00', '1,02³ = 1,061208, então M = 5 306,04.'], ['R$ 5 100,00', 'Esse é o valor depois de 1 mês.']], ['1,02³ = 1,061208.', '5 000 × 1,061208 = R$ 5 306,04.']),
      mc('MEDIUM', 'context', 'comparar-regimes', 'Aplicando R$ 10 000 a 5% ao ano por 2 anos, quanto os juros compostos rendem a mais que os simples?', money(10000 * 1.05 ** 2 - 10000 * 1.1), [['R$ 0,00', 'No 2º ano, os juros compostos incidem também sobre os R$ 500 do 1º ano.'], ['R$ 250,00', '5% de 500 é 25, não 250.'], ['R$ 1 025,00', 'R$ 1 025 são os juros compostos totais; a pergunta é a diferença.']], ['Simples: J = 1 000.', 'Compostos: 10 000 × 1,1025 − 10 000 = 1 025.', 'Diferença: R$ 25.']),
      mc('HARD', 'context', 'juros-compostos', 'Uma fatura de cartão de R$ 1 000 não paga cresce 12% ao mês, juros compostos. Aproximadamente quanto será a dívida em 6 meses?', money(round(1000 * 1.12 ** 6, 2)), [['R$ 1 720,00', 'R$ 1 720 é o valor com juros simples.'], ['R$ 1 120,00', 'Esse é o valor depois de 1 mês.'], ['R$ 7 200,00', 'Não se multiplica 1 000 por 1,2 × 6.']], ['1,12⁶ ≈ 1,9738.', '1 000 × 1,9738 ≈ R$ 1 973,82 — quase o dobro.']),
      mc('HARD', 'multi-step', 'juros-compostos', 'Um capital aplicado a juros compostos virou R$ 1 210 em 2 meses a 10% ao mês. Qual era o capital?', money(1000), [['R$ 1 008,33', '1 210 ÷ 1,2 usa juros simples; divida por 1,1² = 1,21.'], ['R$ 1 089,00', '1 210 × 0,9 não desfaz o crescimento.'], ['R$ 990,00', 'Divida 1 210 por 1,21.']], ['C·1,1² = 1 210.', 'C = 1 210 ÷ 1,21 = R$ 1 000.']),
    ],
  });
})();

const t09 = lesson(3, 9, {
  title: 'Taxa de juros e inflação',
  objective: 'Interpretar a inflação como perda de poder de compra e calcular o ganho real de uma aplicação.',
  diagnostic: ['Se o salário subiu 5% e a inflação foi 5%, o poder de compra mudou?', 'Não', 'O fator real é 1,05 ÷ 1,05 = 1.'],
  intro: 'Inflação é o aumento geral dos preços. Se uma aplicação rende 10% e a inflação é 6%, o dinheiro cresceu, mas compra só um pouco mais do que antes. O ganho que importa é o real.',
  concepts: [['Inflação', 'É a alta média dos preços. Inflação de 4% quer dizer que, em média, o que custava R$ 100 passou a custar R$ 104.'], ['Ganho real', 'É quanto o seu dinheiro cresceu descontando a alta dos preços. Divida os fatores: (1 + taxa do investimento) ÷ (1 + inflação), e tire 1. Não é só subtrair as taxas.'], ['Poder de compra', 'Com inflação, o mesmo dinheiro compra menos. Se os preços sobem 25%, R$ 100 passam a comprar o que antes custava 100 ÷ 1,25 = R$ 80.']],
  steps: [['Escreva os dois fatores: o do investimento (1 + i) e o da inflação (1 + inflação).', 'São duas variações que acontecem juntas.'], ['Divida o fator do investimento pelo fator da inflação.', 'Isso “desconta” a alta dos preços.'], ['Tire 1 e transforme em porcentagem.', 'O resultado é o ganho real.']],
  examples: [
    ['Rendimento real', 'direct', 'Uma aplicação rendeu 10% num ano de inflação de 6%. Qual o rendimento real?', ['1,10 ÷ 1,06 ≈ 1,0377.', 'Real ≈ 3,77%.'], '≈ 3,77%'],
    ['Salário', 'context', 'Um salário teve reajuste de 3% num ano de inflação de 5%. O trabalhador ganhou ou perdeu poder de compra?', ['1,03 ÷ 1,05 ≈ 0,981.', 'Perda de cerca de 1,9%.'], 'Perdeu cerca de 1,9%'],
  ],
  mistakes: [['Subtrair as taxas: 10% − 6% = 4%.', 'O certo é 1,10 ÷ 1,06 − 1 ≈ 3,77%. A subtração é só uma aproximação.'], ['Achar que todo rendimento positivo é ganho.', 'Se o rendimento for menor que a inflação, você perdeu poder de compra.']],
  summary: ['Inflação reduz o poder de compra.', 'Fator real = fator nominal ÷ fator da inflação.', 'Subtrair taxas é só aproximação.'],
  checks: [['Nominal 8%, inflação 8%: real?', '0%'], ['R$ 100 com inflação de 25% compram o equivalente a quanto de antes?', 'R$ 80']],
  links: [[4, 'Usa fatores e variações sucessivas.'], [8, 'Rendimentos nominais vêm de juros compostos.'], ['m21.t07', 'Retomado em juros nominais e reais.']],
  exercises: [
    mc('EASY', 'concept', 'inflacao', 'Num ano com inflação de 10%, um produto que custava R$ 50 passa a custar, em média:', money(55), [['R$ 60,00', '10% de 50 é 5, não 10.'], ['R$ 45,00', 'Inflação aumenta os preços.'], ['R$ 50,10', '10% não são 10 centavos.']], ['50 × 1,10 = R$ 55.']),
    mc('EASY', 'concept', 'taxa-real', 'Um investimento rendeu 4% num ano em que a inflação foi 6%. Houve:', 'perda real de poder de compra', [['ganho real de 2%', 'O rendimento foi menor que a inflação.'], ['ganho real de 10%', 'Não se somam rendimento e inflação.'], ['nenhuma mudança', 'Rendimento e inflação são diferentes.']], ['1,04 ÷ 1,06 < 1: perda real.']),
    mc('MEDIUM', 'direct', 'taxa-real', 'Rendimento nominal de 12% com inflação de 5%. Qual a taxa real (aproximada)?', pct(round((1.12 / 1.05 - 1) * 100, 2)), [['7%', 'Subtrair é só aproximação; o correto é 1,12/1,05 − 1.'], ['17,6%', 'Não se multiplicam os fatores; divide-se.'], ['2,4%', 'Calcule 1,12 ÷ 1,05 ≈ 1,0667.']], ['1,12 ÷ 1,05 ≈ 1,0667.', 'Real ≈ 6,67%.']),
    mc('MEDIUM', 'context', 'poder-compra', 'Com inflação acumulada de 25%, R$ 1 000 hoje compram o mesmo que quanto comprava antes?', money(800), [['R$ 750,00', 'Dividir por 1,25 dá 800, não subtrair 25%.'], ['R$ 1 250,00', 'Esse é quanto se precisa hoje para comprar o que R$ 1 000 compravam.'], ['R$ 975,00', '25% não são R$ 25.']], ['1 000 ÷ 1,25 = R$ 800.']),
    mc('HARD', 'context', 'reajuste-necessario', 'A inflação de dois anos foi 6% e 4%. Que reajuste total um salário precisa para manter o poder de compra?', pct(round((1.06 * 1.04 - 1) * 100, 2)), [['10%', 'As inflações se acumulam multiplicando: 1,06 × 1,04.'], ['5%', 'Média das taxas não acumula a inflação.'], ['10,4%', '1,06 × 1,04 = 1,1024, ou seja, 10,24%.']], ['1,06 × 1,04 = 1,1024.', 'Reajuste necessário: 10,24%.']),
    mc('HARD', 'multi-step', 'taxa-real', 'Uma poupança rendeu 7% ao ano e a inflação foi 3% ao ano. Quanto, em valores de hoje, uma aplicação de R$ 5 000 ganha de poder de compra em 1 ano (aproximadamente)?', money(round(5000 * (1.07 / 1.03 - 1), 2)), [['R$ 200,00', 'Subtrair as taxas (4%) é só aproximação: o real é 1,07/1,03 − 1 ≈ 3,88%.'], ['R$ 350,00', 'R$ 350 é o rendimento nominal.'], ['R$ 500,00', 'Não se somam rendimento e inflação.']], ['1,07 ÷ 1,03 ≈ 1,03883.', '5 000 × 0,03883 ≈ R$ 194,17.']),
  ],
});

export const M03_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08, t09]);
