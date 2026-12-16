// Módulo 02 · Razões e proporções
import {lesson, mc, num, frac, money, byId} from './authoring.mjs';

const t01 = lesson(2, 1, {
  title: 'Razão e taxa',
  objective: 'Comparar grandezas por meio de razões, simplificá-las e interpretar taxas com unidades.',
  diagnostic: ['Numa sala há 12 meninas e 18 meninos. Qual a razão meninas/meninos?', '2/3', '12/18 simplificado por 6 é 2/3.'],
  intro: 'Comparar por diferença diz “quanto a mais”; comparar por razão diz “quantas vezes”. Razões aparecem em receitas (2 xícaras de farinha para 1 de açúcar), em mapas e em preços por quilo. Quando as grandezas têm unidades diferentes, a razão vira uma taxa, como km/h ou R$/kg.',
  concepts: [['Razão', 'É uma comparação feita por divisão. A razão de a para b é a/b (também escrita a : b). A ordem importa: “meninas para meninos” é diferente de “meninos para meninas”.'], ['Simplificar', 'Uma razão se simplifica como uma fração: 12 : 18 = 2 : 3. Lemos assim: “para cada 2 de um, há 3 do outro”.'], ['Taxa', 'É uma razão entre coisas de tipos diferentes, por isso sempre tem unidade. 150 km em 2 h dá 150 ÷ 2 = 75 km/h. Preço por quilo (R$/kg) também é taxa.']],
  steps: [['Escreva na ordem pedida: “de a para b” vira a/b.', 'Se trocar a ordem, a razão fica invertida.'], ['Se as duas medidas são do mesmo tipo (dois tempos, dois comprimentos), coloque na mesma unidade.', 'Não dá para comparar minutos com horas diretamente.'], ['Simplifique e leia em voz alta: “para cada b, há a”.', 'Falar em frase ajuda a não interpretar errado.']],
  examples: [
    ['Razão simplificada', 'direct', 'Escreva a razão entre 45 minutos e 2 horas.', ['2 h = 120 min.', '45/120 = 3/8.'], '3/8'],
    ['Preço por quilo', 'context', 'Um pacote de 2,5 kg de arroz custa R$ 15,00 e outro de 5 kg custa R$ 27,50. Qual é mais barato por quilo?', ['15 ÷ 2,5 = R$ 6,00/kg.', '27,50 ÷ 5 = R$ 5,50/kg.'], 'O pacote de 5 kg (R$ 5,50/kg)'],
  ],
  mistakes: [['Inverter a ordem da razão.', '“Razão de A para B” é A/B: o primeiro citado fica em cima.'], ['Comparar medidas em unidades diferentes sem converter.', 'Converta horas e minutos (ou metros e centímetros) antes de dividir.']],
  summary: ['Razão compara por divisão: a/b.', 'A ordem importa: o primeiro citado vai em cima.', 'Taxa é uma razão com unidade, como km/h ou R$/kg.'],
  checks: [['Razão de 8 para 20?', '2/5'], ['300 km em 4 h: que taxa?', '75 km/h']],
  links: [['m01.t03', 'Razões são frações e se simplificam do mesmo jeito.'], [2, 'Razões iguais formam proporções.'], [7, 'Velocidade média é uma taxa.']],
  exercises: [
    mc('EASY', 'direct', 'razao', 'Qual a razão simplificada entre 15 e 25?', frac(15, 25), [['5/3', 'A razão de 15 para 25 é 15/25; a ordem foi invertida.'], ['2/5', '2/5 = 10/25; o numerador da razão é 15.'], ['10', '10 é a diferença; razão compara por divisão.']], ['15/25.', 'Divida por 5: 3/5.']),
    mc('EASY', 'concept', 'taxa', 'Um carro gastou 40 litros para rodar 480 km. Qual o consumo em km por litro?', '12 km/L', [['0,083 km/L', 'Essa é a razão litros por km invertida; pede-se km por litro.'], ['520 km/L', 'Taxa é divisão, não soma.'], ['19 200 km/L', 'Multiplicar não dá a taxa; divida km por litros.']], ['Consumo = 480 ÷ 40.', '= 12 km/L.']),
    mc('MEDIUM', 'direct', 'razao-unidades', 'Qual a razão entre 250 g e 2 kg?', frac(250, 2000), [['125', 'Converta 2 kg para 2 000 g antes de dividir.'], ['8', '8 é a razão de 2 kg para 250 g; a ordem pedida é a contrária.'], ['1/4', '250/2 000 simplifica para 1/8.']], ['2 kg = 2 000 g.', '250/2 000 = 1/8.']),
    mc('MEDIUM', 'context', 'comparar-taxas', 'Qual oferta de suco é mais vantajosa: 1,5 L por R$ 9,00 ou 2 L por R$ 11,00?', '2 L por R$ 11,00 (R$ 5,50/L)', [['1,5 L por R$ 9,00 (R$ 6,00/L)', 'R$ 6,00/L é mais caro que R$ 5,50/L.'], ['São iguais', 'Calcule o preço por litro de cada: 6,00 e 5,50.'], ['1,5 L por R$ 9,00, porque é mais barato no total', 'O preço total menor não significa preço por litro menor.']], ['9 ÷ 1,5 = 6,00 R$/L.', '11 ÷ 2 = 5,50 R$/L.', 'A embalagem de 2 L é mais vantajosa.']),
    mc('HARD', 'context', 'razao', 'Em uma receita, a razão entre farinha e leite é 3 : 2. Se forem usadas 750 g de farinha, quantos gramas de leite são necessários?', '500 g', [['1 125 g', 'Isso seria leite para farinha na razão 3 : 2 invertida.'], ['450 g', 'Cada parte vale 750 ÷ 3 = 250 g; leite são 2 partes.'], ['250 g', '250 g é uma parte; o leite tem duas partes.']], ['3 partes = 750 g → 1 parte = 250 g.', 'Leite = 2 partes = 500 g.']),
    mc('HARD', 'multi-step', 'razao', 'Numa escola há 480 alunos e a razão entre meninos e meninas é 5 : 7. Quantas meninas há?', num(480 / 12 * 7), [['200', '200 é o número de meninos (5 partes).'], ['336', '480 ÷ 12 = 40 por parte; 7 partes = 280.'], ['96', '96 = 480 ÷ 5; divida pelo total de partes (12).']], ['Total de partes: 5 + 7 = 12.', '480 ÷ 12 = 40 por parte.', 'Meninas: 7 × 40 = 280.']),
  ],
});

const t02 = lesson(2, 2, {
  title: 'Proporcionalidade direta e inversa',
  objective: 'Reconhecer grandezas diretamente e inversamente proporcionais e usar a constante de proporcionalidade.',
  diagnostic: ['Se 3 cadernos custam R$ 24, quanto custam 6?', 'R$ 48', 'Dobrando a quantidade, o preço dobra: direta.'],
  intro: 'Antes de resolver um problema, pergunte: se uma grandeza dobra, o que acontece com a outra? Se também dobra, são diretamente proporcionais (quantidade e preço). Se cai pela metade, são inversamente proporcionais (velocidade e tempo de viagem).',
  concepts: [['Diretamente proporcionais', 'Uma dobra, a outra dobra; uma triplica, a outra triplica. A divisão entre elas fica sempre igual. Ex.: 1 kg custa R$ 5, 2 kg custam R$ 10, 3 kg custam R$ 15.'], ['Inversamente proporcionais', 'Uma dobra, a outra cai pela metade. A multiplicação entre elas fica sempre igual. Ex.: a 60 km/h a viagem leva 2 h; a 120 km/h leva 1 h (60 × 2 = 120 × 1).'], ['Proporção', 'É uma igualdade entre duas razões: a/b = c/d. Nela vale a “multiplicação em cruz”: a·d = b·c. Ex.: 2/3 = 4/6, e 2·6 = 3·4.']],
  steps: [['Faça o teste do dobro: se uma grandeza dobrar, o que acontece com a outra?', 'Se dobrar também, é direta. Se cair pela metade, é inversa.'], ['Na direta, iguale as divisões; na inversa, iguale as multiplicações.', 'É isso que fica constante em cada caso.'], ['Desconfie: nem tudo que cresce junto é proporcional.', 'Idade e altura crescem juntas, mas uma criança com o dobro da idade não tem o dobro da altura.']],
  examples: [
    ['Constante da direta', 'direct', 'x e y são diretamente proporcionais, e y = 12 quando x = 4. Quanto vale y quando x = 7?', ['k = 12/4 = 3.', 'y = 3 × 7 = 21.'], '21'],
    ['Pintores', 'context', '4 pintores pintam uma casa em 6 dias. Em quantos dias 3 pintores, no mesmo ritmo, pintariam a mesma casa?', ['Mais pintores → menos dias: inversa.', '4 × 6 = 24 pintor-dias.', '24 ÷ 3 = 8 dias.'], '8 dias'],
  ],
  mistakes: [['Achar que toda relação é direta.', 'Faça o teste do dobro: mais pedreiros terminam a obra em menos tempo, então é inversa.'], ['Achar que coisas que “crescem juntas” são proporcionais.', 'Só é proporcional se a divisão entre elas for sempre a mesma.']],
  summary: ['Direta: uma dobra, a outra dobra (divisão constante).', 'Inversa: uma dobra, a outra cai pela metade (multiplicação constante).', 'Em a/b = c/d, vale a·d = b·c.', 'O teste do dobro mostra o tipo.'],
  checks: [['Velocidade e tempo de viagem são…?', 'Inversamente proporcionais'], ['Resolva 3/5 = x/20.', 'x = 12']],
  links: [[1, 'Proporção é igualdade de razões.'], [3, 'A regra de três aplica proporções.'], ['m09.t06', 'Proporcionalidade direta é uma função linear.']],
  exercises: [
    mc('EASY', 'concept', 'tipo-proporcionalidade', 'Qual par de grandezas é inversamente proporcional?', 'Velocidade e tempo de uma viagem fixa', [['Quantidade de pães e preço total', 'Dobrando os pães, o preço dobra: direta.'], ['Lado e perímetro de um quadrado', 'Perímetro = 4 × lado: direta.'], ['Idade e altura de uma pessoa', 'Crescem juntas, mas não de forma proporcional.']], ['Dobrando a velocidade, o tempo cai pela metade: inversa.']),
    mc('EASY', 'direct', 'propriedade-fundamental', 'Na proporção 4/x = 6/15, quanto vale x?', num(4 * 15 / 6), [['22,5', 'Aplique a·d = b·c: 4 × 15 = 6x.'], ['3,6', '6x = 60 → x = 10.'], ['5', 'Confira: 4/5 ≠ 6/15.']], ['4 × 15 = 6x.', '60 = 6x → x = 10.']),
    mc('MEDIUM', 'direct', 'constante-inversa', 'x e y são inversamente proporcionais, e y = 8 quando x = 3. Quanto vale y quando x = 6?', num(4), [['16', 'Na inversa, dobrar x divide y por 2.'], ['11', 'Somar 3 não mantém nenhuma constante.'], ['8', 'y muda quando x muda.']], ['k = 3 × 8 = 24.', 'y = 24 ÷ 6 = 4.']),
    mc('MEDIUM', 'context', 'proporcionalidade-direta', 'Uma impressora imprime 45 páginas em 3 minutos. Quantas páginas imprime em 8 minutos?', num(120), [['50', 'Somar 5 minutos não soma 5 páginas; a razão é 15 páginas por minuto.'], ['135', '135 páginas correspondem a 9 minutos.'], ['16,9', 'Mais tempo dá mais páginas: relação direta.']], ['45 ÷ 3 = 15 páginas/min.', '15 × 8 = 120 páginas.']),
    mc('HARD', 'context', 'proporcionalidade-inversa', 'Uma torneira enche um tanque em 6 horas. Abrindo, ao mesmo tempo, mais duas torneiras iguais a ela, em quanto tempo o tanque enche?', '2 horas', [['18 horas', 'Mais torneiras enchem mais rápido: a relação é inversa.'], ['4 horas', 'São 3 torneiras no total, e 6 ÷ 3 = 2.'], ['3 horas', '3 horas seria com 2 torneiras.']], ['Total de torneiras: 3.', 'Inversa: 1 × 6 = 3 × t.', 't = 2 horas.']),
    mc('HARD', 'interpretation', 'tipo-proporcionalidade', 'Uma tabela mostra x = 2, 4, 5 e y = 10, 5, 4. Que relação há entre x e y?', 'Inversamente proporcionais, com x·y = 20', [['Diretamente proporcionais, com y/x = 5', 'y/x muda: 10/2 = 5, mas 5/4 = 1,25.'], ['Não há proporcionalidade', 'Os produtos são todos 20: há proporcionalidade inversa.'], ['Inversamente proporcionais, com x·y = 10', 'Calcule: 2 × 10 = 20.']], ['2 × 10 = 20; 4 × 5 = 20; 5 × 4 = 20.', 'O produto é constante: inversa, k = 20.']),
  ],
});

const t03 = lesson(2, 3, {
  title: 'Regra de três simples',
  objective: 'Montar e resolver regras de três simples, diretas e inversas.',
  diagnostic: ['5 kg de carne custam R$ 150. Quanto custam 3 kg?', 'R$ 90', '150/5 = 30 por kg; 30 × 3 = 90.'],
  intro: 'A regra de três é o jeito organizado de resolver problemas de proporção: você conhece três valores e quer descobrir o quarto. O segredo está em decidir se a relação é direta ou inversa antes de multiplicar.',
  concepts: [['Montagem', 'Faça duas colunas, uma para cada grandeza (ex.: “kg” e “R$”). Cada linha é uma situação. Coloque x no valor que você quer descobrir.'], ['Regra de três direta', 'Quando as grandezas são diretamente proporcionais, multiplique em cruz. Ex.: 5 kg custam R$ 150; quanto custam 3 kg? 5/150 = 3/x, então 5x = 450 e x = 90.'], ['Regra de três inversa', 'Quando são inversamente proporcionais, multiplique na mesma linha e iguale: 4 pedreiros em 6 dias = 3 pedreiros em x dias → 4·6 = 3·x → x = 8.']],
  steps: [['Monte a tabela com duas colunas e duas linhas.', 'Valores da mesma situação ficam na mesma linha.'], ['Decida se é direta ou inversa: “se uma aumenta, a outra aumenta ou diminui?”.', 'Isso define como a conta é montada.'], ['Monte a conta, resolva e veja se a resposta faz sentido.', 'Se mais pedreiros derem mais dias, algo está errado.']],
  examples: [
    ['Direta', 'direct', 'Com 12 litros de tinta pintam-se 90 m². Quantos litros são necessários para 150 m²?', ['Direta: 12/90 = x/150.', '90x = 1 800.', 'x = 20 L.'], '20 litros'],
    ['Inversa', 'context', 'A 60 km/h, uma viagem leva 4 h. A 80 km/h, quanto tempo leva?', ['Mais velocidade → menos tempo: inversa.', '60 × 4 = 80 × t.', 't = 3 h.'], '3 horas'],
  ],
  mistakes: [['Multiplicar em cruz sem ver se a relação é inversa.', 'Na inversa, a cruz dá respostas absurdas, como mais pedreiros levando mais tempo.'], ['Misturar unidades numa mesma coluna.', 'Coloque todos os valores de uma coluna na mesma unidade (tudo em horas, ou tudo em minutos).']],
  summary: ['Você conhece três valores e quer achar o quarto.', 'Primeiro decida: direta ou inversa?', 'Direta: multiplique em cruz. Inversa: multiplique na linha e iguale.', 'Confira se o resultado faz sentido.'],
  checks: [['8 operários fazem um muro em 9 dias. 12 operários?', '6 dias'], ['2 L custam R$ 7. 5 L?', 'R$ 17,50']],
  links: [[2, 'A regra de três aplica a proporcionalidade direta e inversa.'], [4, 'A regra de três composta usa três ou mais grandezas.'], ['m03.t02', 'Cálculo percentual pode ser feito por regra de três.']],
  exercises: [
    mc('EASY', 'direct', 'regra-tres-direta', 'Se 4 canetas custam R$ 10, quanto custam 10 canetas?', money(25), [['R$ 4,00', 'Mais canetas custam mais: relação direta.'], ['R$ 16,00', 'Somar 6 canetas não soma R$ 6; cada caneta custa R$ 2,50.'], ['R$ 40,00', '40 = 4 × 10; divida por 4 para achar o preço unitário.']], ['Preço unitário: 10 ÷ 4 = 2,50.', '10 × 2,50 = R$ 25,00.']),
    mc('EASY', 'concept', 'regra-tres-tipo', '6 máquinas produzem um lote em 10 horas. Para saber o tempo com 4 máquinas, a regra de três é:', 'inversa, e o tempo aumenta', [['direta, e o tempo diminui', 'Menos máquinas não terminam mais rápido.'], ['direta, e o tempo aumenta', 'Se fosse direta, menos máquinas dariam menos tempo.'], ['inversa, e o tempo diminui', 'Na inversa, menos máquinas → mais tempo.']], ['Menos máquinas → mais tempo: inversa.', '6 × 10 = 4 × t → t = 15 h.']),
    mc('MEDIUM', 'context', 'regra-tres-inversa', '6 máquinas produzem um lote em 10 horas. Em quanto tempo 4 máquinas iguais produzem o mesmo lote?', '15 horas', [['6,7 horas', 'Menos máquinas levam mais tempo; a conta é inversa.'], ['12 horas', 'Use 6 × 10 = 4 × t.'], ['8 horas', 'Subtrair 2 horas não mantém a proporção.']], ['6 × 10 = 60 máquina-horas.', '60 ÷ 4 = 15 h.']),
    mc('MEDIUM', 'context', 'regra-tres-direta', 'Uma receita para 6 pessoas usa 450 g de macarrão. Quanto usar para 10 pessoas?', '750 g', [['270 g', 'Mais pessoas exigem mais macarrão: direta.'], ['460 g', 'Somar 4 g não é proporcional; são 75 g por pessoa.'], ['600 g', '75 × 10 = 750, não 600.']], ['450 ÷ 6 = 75 g por pessoa.', '75 × 10 = 750 g.']),
    mc('HARD', 'context', 'regra-tres-inversa', 'Um estoque de ração alimenta 30 cães por 12 dias. Chegaram mais 10 cães. Para quantos dias o estoque dura agora?', '9 dias', [['16 dias', 'Mais cães comem a ração mais rápido.'], ['4 dias', 'O total passa a 40 cães, não 10.'], ['8 dias', '30 × 12 = 360; 360 ÷ 40 = 9.']], ['Total de cães: 40.', '30 × 12 = 40 × d.', 'd = 360 ÷ 40 = 9 dias.']),
    mc('HARD', 'multi-step', 'regra-tres-direta', 'Uma torneira pinga e desperdiça 46 litros em 2 dias. Quantos litros desperdiça em 30 dias? E quanto isso custa, se 1 000 L custam R$ 8,00?', `${num(46 / 2 * 30)} L e ${money(46 / 2 * 30 / 1000 * 8)}`, [['690 L e R$ 55,20', 'Custo: 690 L = 0,69 m³; 0,69 × 8 = R$ 5,52.'], ['1 380 L e R$ 11,04', 'Em 2 dias são 46 L; em 30 dias, 15 × 46 = 690 L.'], ['23 L e R$ 0,18', '23 L é o desperdício de um dia apenas.']], ['Por dia: 46 ÷ 2 = 23 L.', '30 dias: 23 × 30 = 690 L.', 'Custo: 690/1 000 × 8 = R$ 5,52.']),
  ],
});

const t04 = lesson(2, 4, {
  title: 'Regra de três composta',
  objective: 'Resolver problemas com três ou mais grandezas, analisando cada uma em relação à incógnita.',
  diagnostic: ['Se 2 pessoas fazem 2 bolos em 2 horas, quantos bolos 4 pessoas fazem em 4 horas?', '8 bolos', 'Dobrar as pessoas dobra; dobrar as horas dobra de novo.'],
  intro: 'Quando o resultado depende de várias grandezas ao mesmo tempo — número de operários, horas por dia, dias de trabalho —, usamos a regra de três composta. A ideia é comparar cada grandeza com a incógnita, uma de cada vez.',
  concepts: [['Quando usar', 'Quando a resposta depende de várias coisas ao mesmo tempo: número de pessoas, horas por dia, quantidade de trabalho…'], ['Comparar com o x, uma por vez', 'Compare cada coluna só com a coluna do x, fingindo que as outras não mudam. Pergunte: “se esta aumentar, o x aumenta ou diminui?”.'], ['Montagem', 'A razão do x é igual à multiplicação das outras razões, virando de cabeça para baixo as que forem inversas.'], ['Outro caminho: quanto rende 1', 'Calcule quanto 1 pessoa faz em 1 hora e depois multiplique para a nova situação. Muitas vezes é mais intuitivo.']],
  steps: [['Faça uma tabela com uma coluna para cada grandeza e uma linha para cada situação.', 'Assim nada fica fora do lugar.'], ['Compare cada coluna com a do x: direta ou inversa?', 'Uma de cada vez, como se as outras ficassem paradas.'], ['Monte x/valor conhecido = multiplicação das razões (invertendo as inversas) e resolva.', 'Cada razão representa o efeito de uma grandeza sobre o x.']],
  examples: [
    ['Operários e dias', 'direct', '8 operários, trabalhando 6 h por dia, constroem um muro em 15 dias. Em quantos dias 10 operários, trabalhando 8 h por dia, constroem o mesmo muro?', ['Mais operários → menos dias (inversa).', 'Mais horas/dia → menos dias (inversa).', 'x = 15 × (8/10) × (6/8) = 9.'], '9 dias'],
    ['Produção de peças', 'context', '5 máquinas produzem 400 peças em 8 horas. Quantas peças 3 máquinas produzem em 10 horas?', ['Por máquina-hora: 400 ÷ (5 × 8) = 10 peças.', '3 × 10 × 10 = 300 peças.'], '300 peças'],
  ],
  mistakes: [['Comparar as colunas entre si.', 'Cada coluna se compara só com a coluna do x.'], ['Esquecer de inverter as razões inversas.', 'Sem inverter, a resposta sai absurda. Confira se faz sentido.']],
  summary: ['Compare cada grandeza com o x, uma por vez.', 'Inverta as razões inversas.', 'Multiplique as razões.', 'Alternativa: descubra quanto rende 1 pessoa em 1 hora.'],
  checks: [['3 torneiras enchem 2 tanques em 4 h. 6 torneiras, 4 tanques?', '4 h']],
  links: [[3, 'Estende a regra de três simples.'], [2, 'Cada comparação é direta ou inversa.']],
  exercises: [
    mc('EASY', 'concept', 'regra-tres-composta', '10 costureiras fazem 50 camisas em 5 dias. Em relação ao número de dias, o número de costureiras é uma grandeza:', 'inversamente proporcional', [['diretamente proporcional', 'Mais costureiras terminam em menos dias.'], ['sem relação', 'O número de costureiras muda o tempo de trabalho.'], ['igual', 'Grandezas diferentes não são iguais; elas se relacionam.']], ['Mantendo as camisas fixas, mais costureiras → menos dias.', 'Logo, inversa.']),
    mc('EASY', 'direct', 'regra-tres-composta', 'Se 2 pessoas pintam 4 salas em 1 dia, quantas salas 4 pessoas pintam em 3 dias?', num(4 / 2 * 4 * 3), [['12', '4 pessoas pintam 8 salas por dia; em 3 dias, 24.'], ['6', 'Mais pessoas e mais dias aumentam o número de salas.'], ['16', 'Multiplique por 3 dias: 8 × 3 = 24.']], ['1 pessoa pinta 2 salas por dia.', '4 pessoas × 3 dias × 2 = 24 salas.']),
    mc('MEDIUM', 'context', 'regra-tres-composta', '5 máquinas produzem 400 peças em 8 horas. Quantas horas 4 máquinas levam para produzir 600 peças?', '15 horas', [['9,6 horas', 'Mais peças exigem mais tempo e menos máquinas também.'], ['12 horas', '400 ÷ 40 = 10 peças por máquina-hora; 600 ÷ (4 × 10) = 15.'], ['20 horas', 'Confira: 4 máquinas × 20 h × 10 = 800 peças.']], ['Produção: 400 ÷ (5 × 8) = 10 peças por máquina-hora.', 'Horas = 600 ÷ (4 × 10) = 15 h.']),
    mc('MEDIUM', 'direct', 'regra-tres-composta', '8 operários, 6 h por dia, fazem um muro em 15 dias. Em quantos dias 10 operários, 8 h por dia, fazem o mesmo muro?', num(15 * 8 / 10 * 6 / 8), [['25', 'As duas grandezas são inversas em relação aos dias.'], ['12', 'Também é preciso considerar as horas por dia (6 → 8).'], ['11,25', '15 × 8/10 × 6/8 = 9.']], ['Total: 8 × 6 × 15 = 720 operário-horas.', 'Novo: 10 × 8 = 80 operário-horas por dia.', '720 ÷ 80 = 9 dias.']),
    mc('HARD', 'context', 'regra-tres-composta', 'Um hotel gasta 1 200 L de água em 3 dias com 20 hóspedes. Quantos litros gastará em 5 dias com 30 hóspedes?', '3 000 L', [['1 800 L', 'Também aumentam os dias (3 → 5).'], ['2 000 L', 'Também aumentam os hóspedes (20 → 30).'], ['720 L', 'Mais hóspedes e mais dias aumentam o consumo.']], ['Por hóspede-dia: 1 200 ÷ (20 × 3) = 20 L.', '30 × 5 × 20 = 3 000 L.']),
    mc('HARD', 'multi-step', 'regra-tres-composta', 'Para cavar 120 m de vala, 12 homens trabalharam 5 dias de 8 h. Quantos homens são necessários para cavar 90 m em 6 dias de 6 h?', num(90 / (120 / (12 * 5 * 8)) / (6 * 6)), [['5', 'Calcule a produção por homem-hora: 120 ÷ 480 = 0,25 m.'], ['15', '90 m ÷ (0,25 × 36) = 10 homens.'], ['12', 'Menos metros, mas menos horas por dia também: refaça a conta.']], ['Total anterior: 12 × 5 × 8 = 480 homem-horas para 120 m → 0,25 m por homem-hora.', '90 m exigem 360 homem-horas.', 'Cada homem dá 6 × 6 = 36 h → 360 ÷ 36 = 10 homens.']),
  ],
});

const t05 = lesson(2, 5, {
  title: 'Divisão em partes proporcionais',
  objective: 'Repartir uma quantia em partes diretamente ou inversamente proporcionais a números dados.',
  diagnostic: ['Dividir R$ 100 entre duas pessoas na razão 2 : 3. Quanto recebe cada uma?', 'R$ 40 e R$ 60', 'São 5 partes de R$ 20.'],
  intro: 'Sócios que investiram valores diferentes dividem o lucro de forma proporcional ao que investiram. Prêmios, heranças e contas de condomínio também são repartidos assim. A ideia é calcular quanto vale uma “parte” e multiplicar.',
  concepts: [['Partes diretamente proporcionais', 'Quem tem peso maior recebe mais. Para dividir R$ 900 entre pesos 2, 3 e 4: são 2 + 3 + 4 = 9 partes, cada parte vale 900 ÷ 9 = 100, e cada um recebe 200, 300 e 400.'], ['Partes inversamente proporcionais', 'Quem tem o número maior recebe menos (por exemplo, quem faltou mais dias). Use os inversos dos números: 1/a, 1/b, 1/c.'], ['Conferir', 'Somando o que cada um recebeu, tem que voltar ao total.']],
  steps: [['Some os pesos (no caso inverso, some os inversos).', 'Essa soma é o número total de partes.'], ['Divida a quantia pelo total de partes.', 'O resultado é quanto vale uma parte.'], ['Multiplique cada peso pelo valor de uma parte e confira a soma.', 'A soma das parcelas tem que dar o total.']],
  examples: [
    ['Lucro de sócios', 'context', 'Ana investiu R$ 20 mil e Beto R$ 30 mil. O lucro de R$ 15 mil é dividido proporcionalmente ao investimento. Quanto recebe cada um?', ['Pesos 2 e 3: 5 partes.', '15 000 ÷ 5 = 3 000 por parte.', 'Ana: 6 000; Beto: 9 000.'], 'Ana R$ 6 000 e Beto R$ 9 000'],
    ['Inversamente proporcional', 'direct', 'Divida 260 em partes inversamente proporcionais a 2, 3 e 4.', ['Use os inversos 1/2, 1/3 e 1/4; com denominador 12 eles viram 6, 4 e 3 (13 partes).', '260 ÷ 13 = 20.', 'Partes: 120, 80 e 60.'], '120, 80 e 60'],
  ],
  mistakes: [['Dividir igualmente quando a divisão é proporcional.', 'Cada um recebe conforme o seu peso.'], ['No caso inverso, usar os próprios números.', 'Use os inversos: quem tem o número maior recebe menos.']],
  summary: ['Some os pesos e descubra quanto vale uma parte.', 'Multiplique cada peso pelo valor da parte.', 'No caso inverso, use os inversos dos números.', 'A soma das parcelas é o total.'],
  checks: [['Divida 90 na razão 1 : 2.', '30 e 60'], ['Divida 70 em partes proporcionais a 2, 5 e 7.', '10, 25 e 35']],
  links: [[1, 'Usa razões entre as partes.'], ['m01.t12', 'Os inversos e o MMC aparecem no caso inverso.'], ['m24.t01', 'Problemas integrados combinam proporção com geometria.']],
  exercises: [
    mc('EASY', 'direct', 'partes-proporcionais', 'Divida 120 em partes diretamente proporcionais a 1, 2 e 3.', '20, 40 e 60', [['40, 40 e 40', 'A divisão é proporcional, não igual.'], ['10, 20 e 30', 'A soma deve ser 120; cada parte vale 120 ÷ 6 = 20.'], ['60, 40 e 20', 'Quem tem o maior peso recebe mais.']], ['Total de partes: 6.', '120 ÷ 6 = 20.', '20, 40 e 60.']),
    mc('EASY', 'context', 'partes-proporcionais', 'Dois irmãos dividem R$ 600 na razão 1 : 3. Quanto recebe quem fica com mais?', money(450, 2), [['R$ 200,00', 'R$ 200 seria a razão 1 : 2.'], ['R$ 300,00', 'A divisão não é igual.'], ['R$ 150,00', 'R$ 150 é a parte de quem recebe menos.']], ['4 partes de R$ 150.', 'Maior parte: 3 × 150 = R$ 450.']),
    mc('MEDIUM', 'context', 'partes-proporcionais', 'Três sócios investiram R$ 4 mil, R$ 6 mil e R$ 10 mil. O lucro de R$ 8 mil é dividido proporcionalmente. Quanto recebe quem investiu R$ 6 mil?', money(8000 * 6 / 20, 2), [['R$ 2 666,67', 'A divisão não é igual entre os três.'], ['R$ 1 600,00', 'R$ 1 600 é a parte de quem investiu R$ 4 mil.'], ['R$ 4 000,00', 'R$ 4 000 é a parte de quem investiu R$ 10 mil.']], ['Pesos 4, 6 e 10 → 20 partes.', '8 000 ÷ 20 = 400.', '6 × 400 = R$ 2 400.']),
    mc('MEDIUM', 'direct', 'partes-inversas', 'Divida 90 em partes inversamente proporcionais a 2 e 4.', '60 e 30', [['30 e 60', 'Na inversa, quem tem o maior número (4) recebe menos.'], ['45 e 45', 'A divisão é proporcional aos inversos, não igual.'], ['36 e 54', 'Os inversos 1/2 e 1/4 estão na razão 2 : 1.']], ['Inversos 1/2 e 1/4 → razão 2 : 1.', '90 ÷ 3 = 30.', '60 e 30.']),
    mc('HARD', 'context', 'partes-inversas', 'Um prêmio de R$ 1 300 é dividido entre três funcionários em partes inversamente proporcionais ao número de faltas: 2, 3 e 4. Quanto recebe quem teve 2 faltas?', money(1300 * 6 / 13, 2), [['R$ 288,89', 'Use os inversos: quem faltou menos recebe mais.'], ['R$ 433,33', 'A divisão não é igual.'], ['R$ 400,00', 'R$ 400 é a parte de quem teve 3 faltas.']], ['Inversos 1/2, 1/3, 1/4 → com MMC 12: 6, 4, 3 (13 partes).', '1 300 ÷ 13 = 100.', 'Com 2 faltas: 6 × 100 = R$ 600.']),
    mc('HARD', 'multi-step', 'partes-proporcionais', 'Uma conta de luz de R$ 252 é dividida entre três apartamentos proporcionalmente ao número de moradores: 2, 3 e 4. Quanto paga a mais o apartamento de 4 moradores em relação ao de 2?', money(252 / 9 * 2, 2), [['R$ 84,00', 'R$ 84 é a parte do apartamento de 3 moradores.'], ['R$ 112,00', 'R$ 112 é o total do apartamento de 4 moradores; a pergunta é a diferença.'], ['R$ 28,00', 'R$ 28 é uma parte; a diferença é de 2 partes.']], ['9 partes: 252 ÷ 9 = 28.', '4 moradores: 112; 2 moradores: 56.', 'Diferença: R$ 56.']),
  ],
});

const t06 = lesson(2, 6, {
  title: 'Escalas',
  objective: 'Usar escalas numéricas para converter medidas entre mapas, plantas e a realidade.',
  diagnostic: ['Numa escala 1 : 100, 3 cm no desenho valem quanto na realidade?', '300 cm = 3 m', 'Cada centímetro do desenho vale 100 cm reais.'],
  intro: 'Mapas, plantas de casas e maquetes são versões reduzidas da realidade. A escala diz quantas vezes foi reduzido: em 1 : 50 000, 1 cm no mapa corresponde a 50 000 cm (500 m) no terreno.',
  concepts: [['O que é escala', 'Diz quantas vezes o desenho foi reduzido. Na escala 1 : 200, cada 1 cm do desenho vale 200 cm (2 m) na realidade. A escala não tem unidade: vale para cm, m, o que for.'], ['Converter', 'Do desenho para o real: multiplique pelo número da escala. Do real para o desenho: divida. Depois troque a unidade se precisar (cm → m → km).'], ['Áreas', 'Se os comprimentos foram reduzidos k vezes, a área foi reduzida k × k vezes. Na escala 1 : 100, 1 cm² do desenho vale 10 000 cm² (1 m²) de verdade.']],
  steps: [['Escreva a escala como 1 : N.', 'N diz quantas vezes a realidade é maior.'], ['Multiplique (ou divida) por N, mantendo a mesma unidade.', 'Se o desenho está em cm, o resultado sai em cm.'], ['No fim, converta para a unidade pedida.', 'Deixar para o fim evita errar o número de zeros.']],
  examples: [
    ['Mapa', 'direct', 'Num mapa de escala 1 : 250 000, duas cidades estão a 6 cm. Qual a distância real?', ['6 × 250 000 = 1 500 000 cm.', '1 500 000 cm = 15 km.'], '15 km'],
    ['Planta de casa', 'context', 'Uma sala real de 5 m de comprimento aparece com 10 cm numa planta. Qual é a escala?', ['5 m = 500 cm.', '10 : 500 = 1 : 50.'], '1 : 50'],
  ],
  mistakes: [['Usar unidades diferentes no desenho e no real ao montar a escala.', 'Coloque os dois na mesma unidade antes de dividir.'], ['Usar a escala normal para áreas.', 'Para áreas, use o quadrado da escala.']],
  summary: ['Escala = desenho : real, na mesma unidade.', 'Real = desenho × N.', 'Converta as unidades no final.', 'Áreas mudam com o quadrado da escala.'],
  checks: [['Escala 1 : 1 000; 4 cm no desenho = ?', '40 m'], ['20 m reais em escala 1 : 200 = ?', '10 cm']],
  links: [[1, 'Escala é uma razão.'], ['m05.t02', 'As conversões de comprimento finalizam o cálculo.'], ['m13.t05', 'Desenhos em escala são figuras semelhantes.']],
  exercises: [
    mc('EASY', 'direct', 'escala', 'Numa planta em escala 1 : 100, uma parede mede 4,5 cm. Qual o comprimento real?', '4,5 m', [['45 cm', '4,5 × 100 = 450 cm, não 45 cm.'], ['45 m', '450 cm = 4,5 m.'], ['0,045 m', 'O real é maior que o desenho: multiplique.']], ['4,5 × 100 = 450 cm.', '450 cm = 4,5 m.']),
    mc('EASY', 'concept', 'escala', 'O que significa a escala 1 : 50 000 num mapa?', '1 cm no mapa equivale a 50 000 cm reais', [['1 cm no mapa equivale a 50 000 km reais', '50 000 cm = 500 m, não 50 000 km.'], ['50 000 cm no mapa equivalem a 1 cm real', 'O mapa é menor que a realidade.'], ['O mapa é 50 000 vezes maior que a realidade', 'É a realidade que é 50 000 vezes maior.']], ['Escala 1 : N → 1 unidade no desenho vale N da mesma unidade na realidade.']),
    mc('MEDIUM', 'direct', 'escala', 'Num mapa de escala 1 : 2 000 000, duas cidades distam 7,5 cm. Qual a distância real?', '150 km', [['15 km', '7,5 × 2 000 000 = 15 000 000 cm = 150 km.'], ['1 500 km', 'Confira: 1 km = 100 000 cm.'], ['266 km', 'Multiplique pelo denominador, não divida.']], ['7,5 × 2 000 000 = 15 000 000 cm.', '15 000 000 cm = 150 km.']),
    mc('MEDIUM', 'context', 'determinar-escala', 'Uma maquete de 30 cm de altura representa um prédio de 45 m. Qual é a escala?', '1 : 150', [['1 : 1,5', 'Converta 45 m para centímetros: 4 500 cm.'], ['1 : 15', '4 500 ÷ 30 = 150.'], ['150 : 1', 'A maquete é menor: a escala é 1 : 150.']], ['45 m = 4 500 cm.', '30 : 4 500 = 1 : 150.']),
    mc('HARD', 'context', 'escala-area', 'Na planta em escala 1 : 200, um terreno retangular mede 10 cm por 6 cm. Qual a área real?', '240 m²', [['60 m²', 'Esses são os números da planta; converta os lados antes de multiplicar.'], ['24 m²', 'Converta corretamente: 10 cm × 200 = 2 000 cm = 20 m.'], ['2 400 m²', 'Confira: 20 m × 12 m = 240 m².']], ['Lados reais: 10 × 200 = 2 000 cm = 20 m e 6 × 200 = 1 200 cm = 12 m.', 'Área: 20 × 12 = 240 m² (a área cresce 200² vezes).']),
    mc('HARD', 'multi-step', 'escala', 'Dois mapas mostram a mesma estrada: no mapa A (1 : 500 000) ela mede 8 cm. Quanto ela mede no mapa B, de escala 1 : 2 000 000?', '2 cm', [['32 cm', 'O mapa B reduz mais (denominador maior), então a estrada fica menor.'], ['4 cm', 'O denominador é 4 vezes maior; 8 ÷ 4 = 2 cm.'], ['40 km', 'A pergunta é a medida no mapa B, não a real.']], ['Real: 8 × 500 000 = 4 000 000 cm = 40 km.', 'No mapa B: 4 000 000 ÷ 2 000 000 = 2 cm.']),
  ],
});

const t07 = lesson(2, 7, {
  title: 'Velocidade média como razão',
  objective: 'Calcular velocidade média, distância e tempo e converter entre km/h e m/s.',
  diagnostic: ['Um carro percorre 180 km em 2 h. Qual a velocidade média?', '90 km/h', 'v = d/t = 180/2.'],
  intro: 'Velocidade média é a razão entre a distância percorrida e o tempo gasto. Ela não diz se o carro parou no caminho; diz como seria se ele andasse sempre no mesmo ritmo.',
  concepts: [['Fórmula', 'Velocidade média = distância ÷ tempo (v = d/t). Daí também saem d = v·t e t = d/v.'], ['Unidades', 'As mais comuns são km/h e m/s. Para passar de km/h para m/s, divida por 3,6. De m/s para km/h, multiplique por 3,6. Ex.: 72 km/h = 20 m/s.'], ['Viagem com trechos', 'A velocidade média da viagem toda é a distância total dividida pelo tempo total. Não é a média das velocidades dos trechos.']],
  steps: [['Ache a distância e o tempo e deixe em unidades que combinam (km com h, ou m com s).', 'Misturar km com minutos dá resultado errado.'], ['Use v = d/t, ou isole o que for pedido.', 'A fórmula é a mesma; só muda o que você procura.'], ['Converta a unidade, se o problema pedir.', 'Lembre: 1 km/h é 1 000 m em 3 600 s, por isso o 3,6.']],
  examples: [
    ['Tempo de viagem', 'direct', 'Quanto tempo leva para percorrer 270 km a 90 km/h?', ['t = d/v = 270/90.', 't = 3 h.'], '3 horas'],
    ['Corrida', 'context', 'Um corredor faz 100 m em 10 s. Qual a velocidade em km/h?', ['v = 100/10 = 10 m/s.', '10 × 3,6 = 36 km/h.'], '36 km/h'],
  ],
  mistakes: [['Fazer a média simples das velocidades dos trechos.', 'Use distância total ÷ tempo total.'], ['Usar 60 em vez de 3,6 para converter km/h e m/s.', 'O número certo é 3,6.'], ['Escrever 1 h 30 min como 1,30 h.', '30 min é meia hora: 1 h 30 min = 1,5 h.']],
  summary: ['v = d/t.', 'km/h ÷ 3,6 = m/s.', 'Velocidade média = distância total ÷ tempo total.', 'Minutos viram horas dividindo por 60.'],
  checks: [['72 km/h em m/s?', '20 m/s'], ['A 60 km/h, quantos km em 45 min?', '45 km']],
  links: [[1, 'Velocidade é uma taxa.'], [3, 'Problemas de velocidade são regras de três.'], ['m09.t06', 'Velocidade constante é uma taxa constante de uma função afim.']],
  exercises: [
    mc('EASY', 'direct', 'velocidade-media', 'Um ciclista percorre 45 km em 3 horas. Qual a velocidade média?', '15 km/h', [['135 km/h', 'Velocidade é distância dividida pelo tempo.'], ['48 km/h', 'Não se somam distância e tempo.'], ['0,07 km/h', 'A razão é distância/tempo, não tempo/distância.']], ['v = 45 ÷ 3 = 15 km/h.']),
    mc('EASY', 'concept', 'conversao-velocidade', 'Quanto é 90 km/h em m/s?', '25 m/s', [['324 m/s', 'Para passar de km/h para m/s, divide-se por 3,6.'], ['1,5 m/s', 'Dividir por 60 não converte km/h em m/s.'], ['90 000 m/s', 'Também é preciso converter horas em segundos.']], ['90 ÷ 3,6 = 25 m/s.']),
    mc('MEDIUM', 'context', 'tempo-viagem', 'Um ônibus viaja a 80 km/h. Quanto tempo leva para percorrer 200 km?', '2 h 30 min', [['2 h 50 min', '2,5 h = 2 h + 0,5 h = 2 h 30 min.'], ['2 h 05 min', '0,5 h corresponde a 30 min.'], ['16 000 h', 't = d/v, não d × v.']], ['t = 200 ÷ 80 = 2,5 h.', '0,5 h = 30 min.']),
    mc('MEDIUM', 'direct', 'distancia', 'A que distância chega quem anda 1 h 15 min a 60 km/h?', '75 km', [['69 km', '1 h 15 min = 1,25 h, não 1,15 h.'], ['60 km', 'Faltaram os 15 minutos (15 km).'], ['48 km', 'd = v × t: 60 × 1,25.']], ['1 h 15 min = 1,25 h.', 'd = 60 × 1,25 = 75 km.']),
    mc('HARD', 'context', 'velocidade-media-trechos', 'Um carro faz 120 km a 60 km/h e depois mais 120 km a 120 km/h. Qual a velocidade média da viagem?', '80 km/h', [['90 km/h', '90 é a média das velocidades; use distância total ÷ tempo total.'], ['100 km/h', 'O carro passa mais tempo no trecho lento.'], ['70 km/h', 'Tempo total: 2 h + 1 h = 3 h; 240 ÷ 3 = 80.']], ['Tempos: 120/60 = 2 h e 120/120 = 1 h.', 'Total: 240 km em 3 h.', 'v = 80 km/h.']),
    mc('HARD', 'multi-step', 'velocidade-media', 'Dois trens partem ao mesmo tempo, de cidades a 300 km uma da outra, um em direção ao outro, a 70 km/h e 80 km/h. Depois de quanto tempo se encontram?', '2 horas', [['4 horas', 'As velocidades se somam porque eles se aproximam.'], ['30 minutos', 'A cada hora eles se aproximam 150 km.'], ['3 horas', '300 ÷ 150 = 2.']], ['Velocidade de aproximação: 70 + 80 = 150 km/h.', 't = 300 ÷ 150 = 2 h.']),
  ],
});

const t08 = lesson(2, 8, {
  title: 'Densidade e vazão',
  objective: 'Calcular densidade (massa/volume) e vazão (volume/tempo) e usá-las para resolver problemas.',
  diagnostic: ['Uma torneira enche um balde de 12 L em 3 min. Qual a vazão?', '4 L/min', 'Vazão = volume ÷ tempo.'],
  intro: 'Por que o óleo boia na água? Porque é menos denso: tem menos massa em cada litro. E quanto tempo leva para encher uma piscina? Depende da vazão da mangueira. Densidade e vazão são taxas do dia a dia.',
  concepts: [['Densidade', 'É quanta massa cabe em cada pedaço de volume: d = massa ÷ volume. A água tem 1 g/cm³ (ou 1 kg/L). O que tem densidade maior que a da água afunda; o que tem menor boia.'], ['Densidade demográfica', 'É quantas pessoas vivem em cada km²: população ÷ área.'], ['Vazão', 'É quanto líquido passa em cada unidade de tempo: Q = volume ÷ tempo (L/min, L/s, m³/h). O tempo para encher algo é t = volume ÷ vazão.']],
  steps: [['Veja qual taxa o problema pede e escreva a fórmula (d = m/V ou Q = V/t).', 'Cada taxa tem o seu “em cima” e o seu “embaixo”.'], ['Converta as unidades: 1 m³ = 1 000 L e 1 L = 1 000 cm³.', 'As unidades precisam combinar com a resposta.'], ['Isole o que falta e calcule (m = d·V; V = Q·t).', 'É a mesma fórmula, lida ao contrário.']],
  examples: [
    ['Densidade', 'direct', 'Um bloco de 540 g ocupa 200 cm³. Qual a densidade?', ['d = 540 ÷ 200.', 'd = 2,7 g/cm³ (alumínio).'], '2,7 g/cm³'],
    ['Piscina', 'context', 'Uma piscina de 36 m³ é enchida com vazão de 20 L/min. Quanto tempo leva?', ['36 m³ = 36 000 L.', 't = 36 000 ÷ 20 = 1 800 min.', '1 800 min = 30 h.'], '30 horas'],
  ],
  mistakes: [['Inverter a fórmula da densidade.', 'Densidade é massa dividida por volume: d = m/V.'], ['Esquecer que 1 m³ = 1 000 L.', 'Converta antes de dividir.']],
  summary: ['Densidade: d = m/V.', 'Vazão: Q = V/t.', '1 m³ = 1 000 L e 1 L = 1 000 cm³.', 'Densidade demográfica = habitantes ÷ área.'],
  checks: [['Massa de 3 L de água?', '3 kg'], ['Vazão de 600 L em 2 h, em L/min?', '5 L/min']],
  links: [[1, 'Densidade e vazão são taxas.'], ['m05.t03', 'Usa a relação entre litro e metro cúbico.']],
  exercises: [
    mc('EASY', 'direct', 'densidade', 'Um objeto de 300 g ocupa 150 cm³. Qual sua densidade?', '2 g/cm³', [['0,5 g/cm³', 'Densidade é massa ÷ volume, não volume ÷ massa.'], ['450 g/cm³', 'Densidade é uma divisão.'], ['45 000 g/cm³', 'Multiplicar massa e volume não dá densidade.']], ['d = 300 ÷ 150 = 2 g/cm³.']),
    mc('EASY', 'direct', 'vazao', 'Uma mangueira enche 120 L em 8 min. Qual a vazão?', '15 L/min', [['960 L/min', 'Vazão é volume dividido pelo tempo.'], ['0,067 L/min', 'Inverteu-se a razão: L por minuto é 120 ÷ 8.'], ['112 L/min', 'Não se subtrai o tempo do volume.']], ['Q = 120 ÷ 8 = 15 L/min.']),
    mc('MEDIUM', 'context', 'densidade-demografica', 'Uma cidade tem 240 000 habitantes e área de 800 km². Qual a densidade demográfica?', '300 hab/km²', [['3 000 hab/km²', '240 000 ÷ 800 = 300.'], ['0,0033 hab/km²', 'Divida habitantes pela área, não o contrário.'], ['30 hab/km²', 'Confira os zeros: 2 400 ÷ 8 = 300.']], ['240 000 ÷ 800 = 300 hab/km².']),
    mc('MEDIUM', 'context', 'massa-densidade', 'O óleo tem densidade 0,9 kg/L. Qual a massa de 5 L de óleo?', '4,5 kg', [['5,56 kg', 'm = d × V; não se divide o volume pela densidade.'], ['5,9 kg', 'Não se soma; multiplica-se.'], ['45 kg', '0,9 × 5 = 4,5.']], ['m = 0,9 × 5 = 4,5 kg.']),
    mc('HARD', 'context', 'vazao-tempo', 'Uma caixa d’água de 1,5 m³ está vazia. Uma torneira despeja 25 L/min. Em quanto tempo a caixa enche?', '1 h', [['6 min', 'Converta 1,5 m³ em 1 500 L antes de dividir.'], ['37,5 min', 'Divida o volume pela vazão: 1 500 ÷ 25.'], ['10 h', '1 500 ÷ 25 = 60 min = 1 h.']], ['1,5 m³ = 1 500 L.', 't = 1 500 ÷ 25 = 60 min = 1 h.']),
    mc('HARD', 'multi-step', 'vazao', 'Um tanque de 2 000 L tem uma torneira que enche a 50 L/min e um ralo que esvazia a 30 L/min. Com os dois abertos e o tanque vazio, em quanto tempo ele enche?', '100 min', [['40 min', '40 min seria só com a torneira; o ralo tira água ao mesmo tempo.'], ['25 min', 'A vazão efetiva é 50 − 30 = 20 L/min, não 80.'], ['67 min', '2 000 ÷ 20 = 100.']], ['Vazão efetiva: 50 − 30 = 20 L/min.', 't = 2 000 ÷ 20 = 100 min.']),
  ],
});

export const M02_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
