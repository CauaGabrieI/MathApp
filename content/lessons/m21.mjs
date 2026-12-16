// Módulo 21 · Matemática financeira avançada
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(21, 1, {
  title: 'Capitalização composta',
  objective: 'Calcular montantes com juros compostos, M = C·(1 + i)ⁿ, e compará-los com juros simples.',
  diagnostic: ['R$ 100 rendem 10% num mês. Quanto rendem no mês seguinte, se o dinheiro continuar aplicado?', 'R$ 11', '10% de R$ 110.'],
  intro: 'Nos juros compostos, os juros de cada período entram no saldo e passam a render também: são "juros sobre juros". É assim que funcionam poupança, investimentos e dívidas de cartão.',
  concepts: [['Fórmula', 'Montante = capital × (1 + taxa)ⁿ, com a taxa em decimal e n contado na mesma unidade da taxa (meses com taxa mensal).'], ['Juros', 'Juros = montante − capital.'], ['Comparação', 'Nos juros simples o dinheiro cresce em linha reta (soma o mesmo valor a cada período). Nos compostos, cresce cada vez mais rápido, porque os juros também rendem juros.']],
  steps: [
    ['Confira se taxa e tempo estão na mesma unidade.', 'Taxa mensal com tempo em meses.'],
    ['Calcule o fator (1 + i)ⁿ.', 'É o quanto o capital é multiplicado.'],
    ['Multiplique pelo capital.', 'Obtém o montante.'],
  ],
  examples: [
    ['Direto', 'direct', 'R$ 1 000 a 10% ao mês por 3 meses.', ['1,1³ = 1,331.', 'M = 1 331.'], 'R$ 1 331'],
    ['Simples × compostos', 'interpretation', 'Compare R$ 1 000 a 10% ao mês por 3 meses nos dois regimes.', ['Simples: 1 000 + 3·100 = 1 300.', 'Compostos: 1 331.', 'Diferença: R$ 31.'], 'R$ 31 a mais nos compostos'],
  ],
  mistakes: [
    ['Multiplicar a taxa pelo tempo nos compostos.', 'Isso é juros simples.'],
    ['Usar 10 em vez de 0,10.', 'A taxa entra em decimal.'],
    ['Misturar taxa anual com tempo em meses.', 'Converta antes.'],
  ],
  summary: ['M = C·(1 + i)ⁿ.', 'Juros sobre juros.', 'Taxa e tempo na mesma unidade.'],
  checks: [['R$ 500 a 20% ao ano por 2 anos?', 'R$ 720']],
  links: [['m03.t07', 'Juros simples.'], ['m11.t02', 'Função exponencial.'], [2, 'Taxas equivalentes.']],
  exercises: [
    mc('EASY', 'direct', 'montante', 'Qual o montante de R$ 1 000 aplicados a 10% ao mês por 2 meses, em juros compostos?', 'R$ 1 210', [['R$ 1 200', 'R$ 1 200 seria em juros simples.'], ['R$ 1 100', 'Esse é o montante de 1 mês.'], ['R$ 1 020', 'A taxa é 10%, não 1%.']], ['1 000·1,1² = 1 210.']),
    mc('EASY', 'concept', 'juros-compostos', 'O que caracteriza os juros compostos?', 'Os juros de cada período passam a render juros', [['Os juros são sempre iguais em todos os períodos', 'Isso é juros simples.'], ['Os juros são pagos só no fim', 'Isso não define o regime.'], ['A taxa diminui com o tempo', 'A taxa é a mesma; a base cresce.']], ['Juros sobre juros.']),
    mc('MEDIUM', 'direct', 'montante-anos', 'Qual o montante de R$ 2 000 a 5% ao ano por 3 anos, em juros compostos?', 'R$ 2 315,25', [['R$ 2 300,00', 'R$ 2 300 seria em juros simples.'], ['R$ 2 205,00', 'Esse é o montante de 2 anos.'], ['R$ 3 000,00', 'Use 1,05³, não 1,5.']], ['1,05³ = 1,157625.', '2 000·1,157625 = 2 315,25.']),
    mc('MEDIUM', 'interpretation', 'simples-compostos', 'Uma dívida de R$ 1 000 a 10% ao mês fica 3 meses sem ser paga. Quanto a mais se paga em juros compostos do que em simples?', 'R$ 31', [['R$ 0', 'Nos compostos, os juros também rendem.'], ['R$ 300', 'R$ 300 são os juros simples.'], ['R$ 331', 'R$ 331 são os juros compostos; a diferença é 31.']], ['Simples: 1 300.', 'Compostos: 1 331.', 'Diferença: 31.']),
    mc('HARD', 'multi-step', 'tempo-dobrar', 'A 10% ao mês em juros compostos, em que mês o saldo passa a ser mais que o dobro do capital inicial?', 'No 8º mês', [['No 10º mês', '10 meses dobraria em juros simples.'], ['No 7º mês', '1,1⁷ ≈ 1,95: ainda não dobrou.'], ['No 5º mês', '1,1⁵ ≈ 1,61.']], ['1,1⁷ ≈ 1,949.', '1,1⁸ ≈ 2,144 > 2.']),
    mc('HARD', 'context', 'cartao', 'Uma fatura de cartão de R$ 500 não paga cresce a 15% ao mês. Quanto ela valerá após 4 meses, aproximadamente?', 'R$ 874,50', [['R$ 800,00', 'R$ 800 seria em juros simples.'], ['R$ 575,00', 'Esse é o valor de 1 mês.'], ['R$ 760,44', 'Esse é o valor de 3 meses.']], ['1,15⁴ ≈ 1,749.', '500·1,749 ≈ 874,50.']),
  ],
});

const t02 = lesson(21, 2, {
  title: 'Taxas equivalentes',
  objective: 'Converter taxas de juros compostos entre períodos: (1 + i_maior) = (1 + i_menor)ᵏ.',
  diagnostic: ['10% ao mês por 2 meses dá 20% ou mais que 20%?', 'Mais: 21%', '1,1² = 1,21.'],
  intro: 'Taxas equivalentes levam ao mesmo montante no mesmo tempo, em períodos diferentes. Em juros compostos, 1% ao mês não é 12% ao ano: é mais, porque os juros acumulam.',
  concepts: [['O que são', 'Taxas de períodos diferentes que levam ao mesmo resultado. Ex.: 1% ao mês é equivalente a cerca de 12,68% ao ano (e não 12%).'], ['De mês para ano', 'Multiplique o fator 12 vezes: (1 + taxa anual) = (1 + taxa mensal)¹².'], ['De ano para mês', 'Tire a raiz 12 do fator: (1 + taxa mensal) = (1 + taxa anual)^(1/12).'], ['Erro comum', 'Dividir ou multiplicar a taxa pelo número de períodos só funciona em juros simples.']],
  steps: [
    ['Escreva o fator: 1 + taxa.', 'Ex.: 2% → 1,02.'],
    ['Eleve à quantidade de períodos (ou à raiz, para diminuir).', 'Compõe ou decompõe.'],
    ['Subtraia 1 e converta para %.', 'Taxa equivalente.'],
  ],
  examples: [
    ['Mês → ano', 'direct', '1% ao mês equivale a quanto ao ano?', ['1,01¹² ≈ 1,1268.', '≈ 12,68% ao ano.'], '≈ 12,68% a.a.'],
    ['Ano → semestre', 'interpretation', '21% ao ano equivale a quanto ao semestre?', ['√1,21 = 1,1.', '10% ao semestre.'], '10% a.s.'],
  ],
  mistakes: [
    ['Multiplicar 1% por 12.', 'Em compostos, dá mais que 12%.'],
    ['Dividir 21% por 2.', 'Use a raiz: 10%, não 10,5%.'],
    ['Esquecer de subtrair 1.', '1,1268 é o fator; a taxa é 12,68%.'],
  ],
  summary: ['(1 + i_a) = (1 + i_m)¹².', 'Para diminuir o período, use raiz.', 'Não multiplique nem divida a taxa.'],
  checks: [['10% ao mês equivale a quanto ao bimestre?', '21%']],
  links: [[1, 'Capitalização composta.'], ['m04.t08', 'Expoentes fracionários.'], [7, 'Taxa nominal e efetiva.']],
  exercises: [
    mc('EASY', 'direct', 'bimestral', 'Qual a taxa bimestral equivalente a 10% ao mês em juros compostos?', '21%', [['20%', 'Em compostos, 1,1² = 1,21.'], ['5%', 'O período aumentou: a taxa sobe.'], ['11%', '1,1² − 1 = 0,21.']], ['1,1² = 1,21 → 21%.']),
    mc('EASY', 'concept', 'equivalente-conceito', 'Duas taxas são equivalentes quando:', 'levam ao mesmo montante no mesmo prazo', [['têm o mesmo número', '1% a.m. e 1% a.a. não são equivalentes.'], ['uma é o dobro da outra', 'Não há essa regra.'], ['têm o mesmo período', 'Equivalentes têm períodos diferentes.']], ['Mesmo montante, mesmo prazo.']),
    mc('MEDIUM', 'direct', 'anual-semestral', 'Qual a taxa semestral equivalente a 21% ao ano?', '10%', [['10,5%', 'Dividir por 2 vale só nos simples.'], ['42%', 'O período diminuiu.'], ['11%', '√1,21 = 1,1.']], ['√1,21 = 1,1 → 10%.']),
    mc('MEDIUM', 'interpretation', 'comparar-taxas', 'Qual taxa rende mais em um ano: 2% ao mês ou 26% ao ano (ambas compostas)?', '2% ao mês, que equivale a cerca de 26,8% ao ano', [['26% ao ano, porque 2·12 = 24 < 26', 'Em compostos, 2% a.m. dá 1,02¹² ≈ 1,268.'], ['São iguais', '26,8% > 26%.'], ['26% ao ano, que equivale a 2,5% ao mês', '1,26 ao ano equivale a menos de 2% ao mês.']], ['1,02¹² ≈ 1,2682.', '26,8% > 26%.']),
    mc('HARD', 'multi-step', 'anual-de-bianual', 'Um investimento rendeu 44% em 2 anos, a juros compostos. Qual a taxa anual?', '20%', [['22%', 'Dividir por 2 vale só nos simples.'], ['21%', '1,21 ao ano dá 1,4641 em 2 anos.'], ['12%', '√1,44 = 1,2.']], ['(1 + i)² = 1,44.', '1 + i = 1,2 → 20%.']),
    mc('HARD', 'context', 'cartao-anual', 'Os juros do rotativo de um cartão são de 12% ao mês. A quanto isso equivale ao ano, aproximadamente?', '290%', [['144%', '144% = 12·12, que seria em juros simples.'], ['12%', 'Essa é a taxa mensal.'], ['390%', '1,12¹² ≈ 3,90 é o fator; a taxa é 290%.']], ['1,12¹² ≈ 3,896.', 'Taxa ≈ 289,6% ≈ 290%.']),
  ],
});

const t03 = lesson(21, 3, {
  title: 'Valor presente e futuro',
  objective: 'Levar valores para o futuro (VF = VP·(1 + i)ⁿ) e trazê-los para hoje (VP = VF/(1 + i)ⁿ) para comparar quantias em datas diferentes.',
  diagnostic: ['Prefere R$ 100 hoje ou R$ 100 daqui a um ano?', 'Hoje', 'Hoje dá para aplicar e ter mais no futuro.'],
  intro: 'Dinheiro em datas diferentes não pode ser comparado diretamente: R$ 100 hoje valem mais que R$ 100 no futuro, porque podem render. Para comparar, levamos todos os valores para a mesma data.',
  concepts: [['Valor futuro', 'Quanto um dinheiro de hoje vai valer daqui a n períodos: VF = VP × (1 + i)ⁿ.'], ['Valor presente', 'Quanto vale hoje um dinheiro que só será recebido no futuro: VP = VF ÷ (1 + i)ⁿ. É “trazer o valor para hoje”.'], ['Comparar na mesma data', 'R$ 1 000 hoje e R$ 1 000 daqui a um ano não valem o mesmo. Para comparar, leve os dois para a mesma data.']],
  steps: [
    ['Escolha uma data de referência (geralmente hoje).', 'Base comum.'],
    ['Leve cada valor a essa data com a taxa dada.', 'Multiplique ou divida por (1 + i)ⁿ.'],
    ['Compare.', 'O maior valor na mesma data é a melhor opção para quem recebe.'],
  ],
  examples: [
    ['Valor presente', 'direct', 'Quanto aplicar hoje a 5% ao ano para ter R$ 11 025 em 2 anos?', ['1,05² = 1,1025.', '11 025/1,1025 = 10 000.'], 'R$ 10 000'],
    ['Decisão', 'interpretation', 'Receber R$ 1 000 hoje ou R$ 1 080 em 1 ano, se o dinheiro rende 10% ao ano?', ['VP de 1 080 = 1 080/1,1 ≈ 981,82.', '1 000 > 981,82.'], 'Hoje'],
  ],
  mistakes: [
    ['Comparar valores de datas diferentes diretamente.', 'Leve tudo para a mesma data.'],
    ['Multiplicar quando deveria dividir.', 'Para trazer ao presente, divida.'],
    ['Usar juros simples sem ser pedido.', 'O padrão em finanças é composto.'],
  ],
  summary: ['VF = VP·(1 + i)ⁿ.', 'VP = VF/(1 + i)ⁿ.', 'Compare na mesma data.'],
  checks: [['VP de R$ 1 210 em 2 meses a 10% a.m.?', 'R$ 1 000']],
  links: [[1, 'Capitalização composta.'], [4, 'Parcelamentos.'], ['m24.t03', 'Função e finanças.']],
  exercises: [
    mc('EASY', 'direct', 'valor-presente', 'Qual o valor presente de R$ 1 210 a receber em 2 meses, com juros de 10% ao mês?', 'R$ 1 000', [['R$ 1 464,10', 'Para trazer ao presente, divida.'], ['R$ 1 010', '1 210 − 200 usa juros simples errados.'], ['R$ 1 100', '1 100 é o valor daqui a 1 mês.']], ['1 210/1,21 = 1 000.']),
    mc('EASY', 'concept', 'presente-futuro', 'Com juros positivos, o valor presente de uma quantia futura é:', 'menor que o valor futuro', [['maior que o valor futuro', 'Dinheiro hoje pode crescer até a data futura.'], ['igual ao valor futuro', 'Só se a taxa fosse zero.'], ['sempre a metade', 'Depende da taxa e do prazo.']], ['VP = VF/(1 + i)ⁿ < VF.']),
    mc('MEDIUM', 'direct', 'aplicar-hoje', 'Quanto é preciso aplicar hoje, a 5% ao ano, para ter R$ 11 025 daqui a 2 anos?', 'R$ 10 000', [['R$ 10 025', 'Divida por 1,05².'], ['R$ 9 922,50', '11 025·0,9 usa um desconto simples de 10%.'], ['R$ 12 155,06', 'Isso leva o valor ainda mais para o futuro.']], ['11 025/1,1025 = 10 000.']),
    mc('MEDIUM', 'interpretation', 'decidir-recebimento', 'Você pode receber R$ 1 000 hoje ou R$ 1 080 daqui a um ano. O dinheiro rende 10% ao ano. Qual opção vale mais?', 'R$ 1 000 hoje', [['R$ 1 080 daqui a um ano, porque é maior', 'Hoje, R$ 1 080 futuros valem cerca de R$ 981,82.'], ['São equivalentes', 'Seriam se o futuro fosse R$ 1 100.'], ['Não dá para comparar', 'Dá, levando à mesma data.']], ['VP de 1 080 = 981,82.', '1 000 > 981,82.']),
    mc('HARD', 'multi-step', 'a-vista-prazo', 'Um produto custa R$ 1 100 à vista ou R$ 1 200 em pagamento único daqui a 2 meses. Seu dinheiro rende 4% ao mês. Qual a melhor opção para você?', 'À vista, pois R$ 1 200 daqui a 2 meses equivalem a cerca de R$ 1 109 hoje', [['A prazo, pois R$ 1 200 futuros valem menos que R$ 1 100 hoje', '1 200/1,0816 ≈ 1 109,47 > 1 100.'], ['São iguais', '1 109,47 ≠ 1 100.'], ['A prazo, pois sempre é melhor pagar depois', 'Depende da taxa.']], ['VP de 1 200 = 1 200/1,04² ≈ 1 109,47.', 'Pagar 1 100 hoje é mais barato.']),
    mc('HARD', 'context', 'meta', 'Uma pessoa quer ter R$ 20 000 em 3 anos. Aplicando a 10% ao ano, quanto deve investir hoje, aproximadamente?', 'R$ 15 026', [['R$ 14 000', 'R$ 14 000 desconta 30% em juros simples.'], ['R$ 18 182', 'Esse é o valor presente de 1 ano só.'], ['R$ 26 620', 'Isso é o valor futuro, não o presente.']], ['1,1³ = 1,331.', '20 000/1,331 ≈ 15 026.']),
  ],
});

const t04 = lesson(21, 4, {
  title: 'Parcelamentos e prestações',
  objective: 'Calcular prestações fixas (tabela Price) e identificar juros embutidos em compras parceladas.',
  diagnostic: ['R$ 1 200 em 4 parcelas sem juros: quanto é cada parcela?', 'R$ 300', '1 200/4.'],
  intro: 'No parcelamento com juros, cada parcela paga juros e uma parte da dívida. A fórmula da prestação fixa (Price) vem de igualar o valor à vista à soma dos valores presentes das parcelas.',
  concepts: [['Prestação fixa', 'Num financiamento com parcelas iguais (a primeira um período depois da compra): parcela = valor financiado × i ÷ [1 − (1 + i)⁻ⁿ].'], ['Equivalência', 'O valor à vista é igual à soma de todas as parcelas trazidas para hoje (valor presente de cada uma).'], ['“Sem juros” com juros', 'Se a loja dá desconto para pagar à vista, o parcelado “sem juros” na verdade tem juros escondidos.']],
  steps: [
    ['Identifique o valor financiado (à vista menos entrada).', 'É o PV.'],
    ['Aplique a fórmula da prestação ou compare VPs.', 'Encontra a parcela ou a taxa.'],
    ['Compare o total pago com o valor à vista.', 'Mostra o custo dos juros.'],
  ],
  examples: [
    ['Prestação', 'direct', 'R$ 1 000 em 2 parcelas mensais iguais a 10% ao mês (1ª em 30 dias).', ['PMT = 100/(1 − 1,1⁻²).', '≈ 576,19.'], '≈ R$ 576,19'],
    ['Juros escondidos', 'interpretation', 'À vista R$ 900 ou 2 × R$ 500 (uma hoje e uma em 30 dias). Qual a taxa?', ['Financia: 900 − 500 = 400.', 'Paga 500 depois: 500/400 = 1,25.'], '25% ao mês'],
  ],
  mistakes: [
    ['Dividir o total com juros simples pelo número de parcelas.', 'Use a fórmula da prestação.'],
    ['Esquecer de tirar a entrada do valor financiado.', 'Financia-se só o restante.'],
    ['Aceitar "sem juros" sem comparar com o preço à vista.', 'Desconto à vista revela juros.'],
  ],
  summary: ['PMT = PV·i/(1 − (1 + i)⁻ⁿ).', 'À vista = soma dos VPs das parcelas.', 'Desconto à vista indica juros no parcelado.'],
  checks: [['3 parcelas de R$ 150: total pago?', 'R$ 450']],
  links: [[3, 'Valor presente.'], ['m12.t05', 'Soma da PG.'], [5, 'Comparação de investimentos.']],
  exercises: [
    mc('EASY', 'direct', 'parcela-sem-juros', 'Uma TV de R$ 2 400 é vendida em 6 parcelas sem juros. Qual o valor de cada parcela?', 'R$ 400', [['R$ 480', 'Divida 2 400 por 6.'], ['R$ 240', '2 400/10 = 240; são 6 parcelas.'], ['R$ 600', '600 seriam 4 parcelas.']], ['2 400/6 = 400.']),
    mc('EASY', 'concept', 'juros-embutidos', 'Uma loja vende um produto por R$ 1 000 em 5 × R$ 200 "sem juros" ou por R$ 900 à vista. Isso indica que:', 'há juros embutidos no parcelamento', [['o parcelamento é realmente sem juros', 'Quem parcela paga R$ 100 a mais.'], ['o preço à vista tem juros', 'À vista não há prazo.'], ['as opções são equivalentes', 'Pagar mais a prazo é juros.']], ['Diferença de R$ 100 = juros.']),
    mc('MEDIUM', 'direct', 'prestacao-price', 'Uma compra de R$ 1 000 é paga em 2 parcelas mensais iguais, a primeira em 30 dias, com juros de 10% ao mês. Qual a parcela, aproximadamente?', 'R$ 576,19', [['R$ 550,00', '550 usa juros simples sobre metade.'], ['R$ 500,00', 'Sem juros seria 500.'], ['R$ 605,00', '605 = 1 210/2, juros de 2 meses sobre tudo.']], ['PMT = 1 000·0,1/(1 − 1,1⁻²).', '≈ 100/0,17355 ≈ 576,19.']),
    mc('MEDIUM', 'interpretation', 'taxa-embutida', 'Um celular custa R$ 900 à vista ou 2 × R$ 500 (entrada + 30 dias). Qual a taxa de juros mensal?', '25%', [['11,1%', '11,1% = 100/900, mas só R$ 400 são financiados.'], ['10%', '500/400 = 1,25.'], ['20%', '100/500 usa a base errada.']], ['Financiado: 900 − 500 = 400.', '500/400 = 1,25 → 25%.']),
    mc('HARD', 'multi-step', 'prestacao-12', 'Um empréstimo de R$ 10 000 é pago em 12 prestações mensais iguais a 2% ao mês (Price). Qual a prestação, aproximadamente?', 'R$ 945,60', [['R$ 1 033,33', '1 033,33 usa juros simples: (10 000 + 2 400)/12.'], ['R$ 833,33', 'Sem juros seria 833,33.'], ['R$ 1 056,87', '1 056,87 = 10 000·1,02¹²/12, juros sobre tudo por 12 meses.']], ['PMT = 10 000·0,02/(1 − 1,02⁻¹²).', '≈ 200/0,2115 ≈ 945,60.']),
    mc('HARD', 'context', 'total-juros', 'No empréstimo de R$ 10 000 em 12 parcelas de R$ 945,60, quanto se paga de juros no total?', 'R$ 1 347,20', [['R$ 2 400,00', '2 400 seriam juros simples de 2% por 12 meses.'], ['R$ 945,60', 'Esse é o valor de uma parcela.'], ['R$ 11 347,20', 'Esse é o total pago; tire os R$ 10 000.']], ['Total: 12·945,60 = 11 347,20.', 'Juros: 1 347,20.']),
  ],
});

const t06 = lesson(21, 6, {
  title: 'Inflação acumulada',
  objective: 'Calcular a inflação acumulada de vários períodos e seu efeito no poder de compra.',
  diagnostic: ['Um preço sobe 10% e depois mais 10%. Subiu 20% no total?', 'Não, 21%', '1,1·1,1 = 1,21.'],
  intro: 'Inflação é o aumento geral de preços. Como cada aumento incide sobre o preço já aumentado, as taxas de vários períodos se acumulam multiplicando fatores, como nos juros compostos.',
  concepts: [['Acumular', 'Multiplique os fatores de cada período, não some as taxas: (1 + acumulada) = (1 + i₁) × (1 + i₂) × … Ex.: 10% e 10% acumulam 21%.'], ['Poder de compra', 'Se o salário não muda e a inflação acumulada é I, o salário passa a comprar o que antes custava salário ÷ (1 + I).'], ['Deflação', 'É quando a taxa é negativa: os preços caem.']],
  steps: [
    ['Transforme cada taxa em fator.', '5% → 1,05; −1% → 0,99.'],
    ['Multiplique os fatores.', 'Acumulado.'],
    ['Subtraia 1 para obter a taxa.', 'Inflação do período todo.'],
  ],
  examples: [
    ['Dois anos', 'direct', 'Inflação de 10% num ano e 20% no seguinte.', ['1,1·1,2 = 1,32.', '32%.'], '32%'],
    ['Poder de compra', 'interpretation', 'Um salário fica igual enquanto a inflação acumula 25%. Quanto cai o poder de compra?', ['1/1,25 = 0,8.', 'Queda de 20%.'], '20%'],
  ],
  mistakes: [
    ['Somar as taxas.', 'Multiplique os fatores.'],
    ['Achar que inflação de 25% reduz o poder de compra em 25%.', 'Reduz em 1 − 1/1,25 = 20%.'],
    ['Esquecer que taxa negativa vira fator menor que 1.', '−2% → 0,98.'],
  ],
  summary: ['Multiplique os fatores.', 'Poder de compra: ÷(1 + I).', 'Taxas não se somam.'],
  checks: [['5% e 10%: acumulada?', '15,5%']],
  links: [['m03.t04', 'Variações sucessivas.'], ['m03.t09', 'Taxa de juros e inflação.'], [7, 'Juros reais.']],
  exercises: [
    mc('EASY', 'direct', 'preco-inflacao', 'Um produto custa R$ 50. Com inflação de 20%, quanto passa a custar?', 'R$ 60', [['R$ 70', '20% de 50 é 10.'], ['R$ 52', 'R$ 52 seria 4%.'], ['R$ 40', 'A inflação aumenta o preço.']], ['50·1,2 = 60.']),
    mc('EASY', 'concept', 'acumulada-conceito', 'Para calcular a inflação acumulada de vários meses, devemos:', 'multiplicar os fatores (1 + taxa) de cada mês', [['somar as taxas de cada mês', 'Somar ignora o efeito acumulado.'], ['fazer a média das taxas', 'A média não dá o acumulado.'], ['usar só a maior taxa', 'Todos os meses contam.']], ['Multiplique os fatores.']),
    mc('MEDIUM', 'direct', 'tres-meses', 'A inflação foi de 1% ao mês por 3 meses. Qual a inflação acumulada?', '3,03%', [['3%', 'Somar ignora a composição.'], ['1%', 'Essa é a taxa de um mês.'], ['3,3%', '1,01³ ≈ 1,0303.']], ['1,01³ = 1,030301 → 3,03%.']),
    mc('MEDIUM', 'interpretation', 'deflacao', 'Num ano, a inflação foi de 10% no 1º semestre e −10% (deflação) no 2º. O que aconteceu com os preços no ano?', 'Caíram 1%', [['Ficaram iguais', '1,1·0,9 = 0,99.'], ['Subiram 1%', '0,99 < 1: caíram.'], ['Caíram 10%', 'A queda incide sobre o preço já aumentado.']], ['1,1·0,9 = 0,99 → −1%.']),
    mc('HARD', 'multi-step', 'tres-anos', 'Em 3 anos, a inflação foi de 5%, 4% e 6%. Qual a inflação acumulada, aproximadamente?', '15,75%', [['15%', 'Somar dá 15%; multiplicando dá mais.'], ['5%', '5% é a média.'], ['17,25%', '1,05·1,04·1,06 ≈ 1,1575.']], ['1,05·1,04 = 1,092.', '1,092·1,06 ≈ 1,1575 → 15,75%.']),
    mc('HARD', 'context', 'poder-compra', 'O salário de uma pessoa ficou em R$ 2 000 enquanto a inflação acumulou 25%. Quanto caiu seu poder de compra?', '20%', [['25%', 'O poder de compra é multiplicado por 1/1,25 = 0,8.'], ['R$ 500', 'A queda é percentual, de 20%.'], ['80%', '80% é o que sobrou do poder de compra.']], ['1/1,25 = 0,8.', 'Queda: 20%.']),
  ],
});

const t07 = lesson(21, 7, {
  title: 'Análise crítica de juros nominais e reais',
  objective: 'Distinguir taxa nominal, efetiva e real e calcular o ganho real descontando a inflação: (1 + n) = (1 + r)(1 + inf).',
  diagnostic: ['Um investimento rendeu 10% e a inflação foi 10%. Você ficou mais rico?', 'Não', 'O ganho foi engolido pela inflação.'],
  intro: 'Uma aplicação que rende 10% parece boa, mas se os preços subirem 10%, você compra o mesmo de antes. A taxa real mede o ganho de poder de compra. Além disso, taxas anunciadas "ao ano com capitalização mensal" escondem a taxa efetiva.',
  concepts: [['Nominal e real', 'Nominal é a taxa anunciada. Real é o ganho de verdade, descontando a inflação.'], ['Relação de Fisher', '(1 + nominal) = (1 + real) × (1 + inflação). Por isso a real é: (1 + nominal) ÷ (1 + inflação) − 1.'], ['Nominal × efetiva', '“12% ao ano com capitalização mensal” quer dizer 1% ao mês, o que dá, de fato, 12,68% ao ano. A efetiva é a que realmente acontece.']],
  steps: [
    ['Transforme as taxas em fatores.', '12% → 1,12.'],
    ['Divida o fator nominal pelo fator da inflação.', 'Fator real.'],
    ['Subtraia 1.', 'Taxa real (pode ser negativa).'],
  ],
  examples: [
    ['Taxa real', 'direct', 'Rendimento de 12% com inflação de 5%.', ['1,12/1,05 ≈ 1,0667.', '≈ 6,67%.'], '≈ 6,67%'],
    ['Efetiva', 'interpretation', 'Um banco anuncia 24% ao ano com capitalização mensal. Qual a taxa efetiva anual?', ['2% ao mês.', '1,02¹² ≈ 1,268 → 26,8%.'], '≈ 26,8% a.a.'],
  ],
  mistakes: [
    ['Subtrair a inflação do rendimento: 12% − 5% = 7%.', 'É uma aproximação; o certo é dividir os fatores: 6,67%.'],
    ['Confundir taxa nominal com efetiva.', 'Capitalização mensal aumenta a taxa efetiva anual.'],
    ['Achar que taxa real negativa é impossível.', 'Se a inflação supera o rendimento, o ganho real é negativo.'],
  ],
  summary: ['(1 + n) = (1 + r)(1 + inf).', 'Real = fator nominal ÷ fator inflação − 1.', 'Nominal com capitalização ≠ efetiva.'],
  checks: [['Rendeu 10%, inflação 10%: taxa real?', '0%']],
  links: [[6, 'Inflação acumulada.'], [2, 'Taxas equivalentes.'], [5, 'Comparar investimentos.']],
  exercises: [
    mc('EASY', 'direct', 'real-zero', 'Um investimento rendeu 8% num ano em que a inflação foi de 8%. Qual foi o ganho real?', '0%', [['8%', 'A inflação consumiu todo o rendimento.'], ['16%', 'Não se somam.'], ['−8%', 'O dinheiro manteve o poder de compra.']], ['1,08/1,08 = 1 → 0%.']),
    mc('EASY', 'concept', 'taxa-real-conceito', 'A taxa real de juros mede:', 'o ganho de poder de compra, descontada a inflação', [['o rendimento antes da inflação', 'Isso é a taxa nominal.'], ['a inflação do período', 'Inflação é outra taxa.'], ['os impostos cobrados', 'Impostos não definem a taxa real.']], ['Real = nominal descontada a inflação.']),
    mc('MEDIUM', 'direct', 'fisher', 'Um investimento rendeu 12% com inflação de 5%. Qual a taxa real, aproximadamente?', '6,67%', [['7%', '7% é a subtração simples, uma aproximação.'], ['17,6%', 'Multiplicar os fatores daria 1,176; divida.'], ['5%', '5% é a inflação.']], ['1,12/1,05 ≈ 1,0667 → 6,67%.']),
    mc('MEDIUM', 'interpretation', 'real-negativo', 'Uma aplicação rendeu 6% num ano com inflação de 8%. O que aconteceu com o poder de compra?', 'Caiu cerca de 1,85%', [['Subiu 6%', 'A inflação foi maior que o rendimento.'], ['Caiu exatamente 2%', '1,06/1,08 ≈ 0,9815: queda de 1,85%.'], ['Ficou igual', 'Ficaria igual só com rendimento de 8%.']], ['1,06/1,08 ≈ 0,9815.', 'Queda ≈ 1,85%.']),
    mc('HARD', 'multi-step', 'nominal-efetiva', 'Um financiamento cobra "12% ao ano, capitalizados mensalmente". Qual a taxa efetiva anual?', '12,68%', [['12%', '12% é a taxa nominal.'], ['1%', '1% é a taxa mensal.'], ['13,2%', '1,01¹² ≈ 1,1268.']], ['12%/12 = 1% ao mês.', '1,01¹² ≈ 1,1268 → 12,68%.']),
    mc('HARD', 'context', 'poupanca-real', 'Uma aplicação rendeu 7% ao ano e a inflação foi de 4,5%. Qual o ganho real, aproximadamente?', '2,39%', [['2,5%', '2,5% é a subtração simples.'], ['11,8%', 'Divida os fatores, não multiplique.'], ['7%', '7% é a taxa nominal.']], ['1,07/1,045 ≈ 1,0239 → 2,39%.']),
  ],
});

const t05 = lesson(21, 5, {
  title: 'Comparação de investimentos',
  objective: 'Comparar investimentos colocando as taxas no mesmo período e considerando impostos e taxas.',
  diagnostic: ['O que rende mais: 1% ao mês ou 12% ao ano (compostos)?', '1% ao mês', '1,01¹² ≈ 12,68%.'],
  intro: 'Para escolher entre investimentos, compare taxas no mesmo período, descontando impostos e taxas de administração, e considere prazo, risco e liquidez.',
  concepts: [['Mesma base', 'Antes de comparar, coloque todas as taxas no mesmo período (tudo ao mês ou tudo ao ano).'], ['Rendimento líquido', 'Desconte imposto de renda e taxas: o que importa é o que sobra no seu bolso.'], ['Simples × compostos', 'Por menos de um período, os simples podem render mais; a partir daí, os compostos sempre vencem, e a vantagem cresce com o tempo.']],
  steps: [
    ['Converta as taxas para a mesma unidade.', 'Comparação justa.'],
    ['Calcule o rendimento líquido de cada opção.', 'O que realmente fica.'],
    ['Considere prazo e risco.', 'Decisão completa.'],
  ],
  examples: [
    ['Impostos', 'interpretation', 'A rende 10% com 15% de imposto sobre o ganho; B rende 9% isento.', ['A líquido: 10%·0,85 = 8,5%.', 'B: 9%.'], 'B'],
    ['Mesma base', 'direct', 'A: 1% ao mês. B: 12,5% ao ano. Qual rende mais?', ['A: 1,01¹² ≈ 12,68% a.a.', '12,68% > 12,5%.'], 'A'],
  ],
  mistakes: [
    ['Comparar taxas de períodos diferentes.', 'Converta antes.'],
    ['Esquecer impostos e taxas.', 'O ganho líquido é o que importa.'],
    ['Olhar só a taxa e ignorar o risco.', 'Rendimento maior costuma ter mais risco.'],
  ],
  summary: ['Mesma base de tempo.', 'Rendimento líquido.', 'Prazo e risco contam.'],
  checks: [['10% com 20% de IR sobre o ganho: líquido?', '8%']],
  links: [[2, 'Taxas equivalentes.'], [7, 'Juros reais.'], ['m23.t08', 'Variabilidade e decisões.']],
  exercises: [
    mc('EASY', 'direct', 'mesma-base', 'Qual rende mais em um ano: A, a 1% ao mês (compostos), ou B, a 12,5% ao ano?', 'A, que equivale a cerca de 12,68% ao ano', [['B, porque 12,5% > 12%', '1% a.m. composto dá mais que 12% ao ano.'], ['São iguais', '12,68% ≠ 12,5%.'], ['B, que equivale a 1,1% ao mês', '12,5% ao ano equivale a menos de 1% ao mês.']], ['1,01¹² ≈ 1,1268.']),
    mc('EASY', 'concept', 'comparar-conceito', 'Para comparar dois investimentos de forma justa, é preciso:', 'colocar as taxas no mesmo período e descontar impostos e taxas', [['olhar só o nome do banco', 'Não é um critério financeiro.'], ['escolher sempre a maior taxa anunciada', 'Taxas podem estar em períodos diferentes e antes dos impostos.'], ['somar as taxas', 'Somar não compara.']], ['Mesma base e valores líquidos.']),
    mc('MEDIUM', 'interpretation', 'imposto', 'O investimento A rende 10% ao ano, com imposto de 15% sobre o rendimento. O B rende 9% ao ano, isento. Qual rende mais, líquido?', 'B, pois A rende 8,5% líquido', [['A, pois 10% > 9%', 'Descontado o imposto, A rende 8,5%.'], ['A, pois rende 8,5% contra 7,65% de B', 'B é isento: rende 9%.'], ['São iguais', '8,5% ≠ 9%.']], ['A: 10·0,85 = 8,5%.', 'B: 9%.']),
    mc('MEDIUM', 'direct', 'simples-curto', 'Para R$ 10 000 por 6 meses, o que rende mais: 1% ao mês em compostos ou 1,1% ao mês em simples?', '1,1% simples, com R$ 660 contra cerca de R$ 615', [['1% compostos, porque compostos sempre rendem mais', 'Com taxas diferentes e prazo curto, não necessariamente.'], ['São iguais', '660 ≠ 615,20.'], ['1% compostos, com R$ 720', '1,01⁶ ≈ 1,0615: juros de R$ 615,20.']], ['Simples: 10 000·0,011·6 = 660.', 'Compostos: 10 000·(1,01⁶ − 1) ≈ 615,20.']),
    mc('HARD', 'multi-step', 'equivalentes-2anos', 'Em 2 anos, A rende 10% ao ano em juros compostos e B paga 21% de uma vez no fim do período. Qual rende mais?', 'Rendem o mesmo', [['A, porque compostos rendem mais', '1,1² = 1,21: o mesmo que B.'], ['B, porque 21% > 20%', 'A não rende 20%; rende 21%.'], ['A, com 22%', '1,1² − 1 = 0,21.']], ['A: 1,1² = 1,21.', 'B: 1,21.']),
    mc('HARD', 'context', 'taxa-administracao', 'Um fundo rende 11% ao ano, mas cobra uma taxa de administração que reduz o rendimento em 2 pontos percentuais. Um título rende 9,5% ao ano sem taxas. Qual rende mais, se o imposto é igual nos dois?', 'O título, com 9,5% contra 9% do fundo', [['O fundo, com 11%', 'Descontada a taxa, o fundo rende 9%.'], ['O fundo, com 13%', 'A taxa reduz, não aumenta.'], ['São iguais', '9% ≠ 9,5%.']], ['Fundo: 11 − 2 = 9%.', 'Título: 9,5%.']),
  ],
});

export const M21_LESSONS = byId([t01, t02, t03, t04, t06, t07, t05]);
