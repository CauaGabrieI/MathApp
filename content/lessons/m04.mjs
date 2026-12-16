// Módulo 04 · Potências e radicais
import {lesson, mc, num, frac, byId} from './authoring.mjs';

const t01 = lesson(4, 1, {
  title: 'Potenciação e propriedades',
  objective: 'Calcular potências de expoente natural e usar as propriedades para simplificar produtos e quocientes de potências.',
  diagnostic: ['Quanto é 2⁵?', '32', '2⁵ = 2·2·2·2·2 = 32.'],
  intro: 'Quando um número se multiplica por ele mesmo várias vezes, escrevemos uma potência: 3·3·3·3 = 3⁴. Isso aparece em áreas (lado²), volumes (aresta³), juros e crescimento de bactérias. As propriedades permitem fazer contas com potências sem calcular tudo.',
  concepts: [['Base e expoente', 'Em 2⁵, o 2 é a base (o número que se repete) e o 5 é o expoente (quantas vezes ele aparece na multiplicação): 2⁵ = 2·2·2·2·2 = 32. Dois casos especiais: a¹ = a, e a⁰ = 1 para qualquer base diferente de zero.'], ['Multiplicar e dividir com a mesma base', 'Quando a base é a mesma, não precisa calcular tudo. Na multiplicação, some os expoentes: 2³·2² = 2⁵. Na divisão, subtraia: 2⁷ ÷ 2³ = 2⁴.'], ['Potência de potência', 'Quando uma potência é elevada de novo, multiplique os expoentes: (2³)² = 2⁶. Se a base é um produto ou uma fração, o expoente vale para cada parte: (2·5)² = 2²·5² e (2/3)² = 4/9.'], ['Expoente negativo e base negativa', 'Expoente negativo vira fração: 2⁻³ = 1/2³ = 1/8. Base negativa com expoente par dá resultado positivo; com expoente ímpar, negativo: (−2)⁴ = 16 e (−2)³ = −8.']],
  steps: [['Se der, escreva todos os números com a mesma base (por exemplo, troque 8 por 2³).', 'As propriedades só funcionam quando as bases são iguais.'], ['Use as propriedades de dentro para fora: primeiro potência de potência, depois multiplicações e divisões.', 'Assim você mexe em cada expoente uma vez só.'], ['Só no final calcule o número.', 'Deixar a conta grande para o fim evita números enormes no meio do caminho.']],
  examples: [
    ['Usando propriedades', 'direct', 'Simplifique 2⁵·2³ ÷ 2⁶.', ['2⁵·2³ = 2⁸.', '2⁸ ÷ 2⁶ = 2².', '2² = 4.'], '4'],
    ['Bactérias que dobram', 'context', 'Uma colônia de bactérias dobra a cada hora. Começando com 1 bactéria, quantas haverá depois de 10 horas?', ['Cada hora multiplica por 2.', 'Depois de 10 horas: 2¹⁰.', '2¹⁰ = 1 024.'], '1 024 bactérias'],
  ],
  mistakes: [['Multiplicar a base pelo expoente: 3⁴ = 12.', 'Potência é multiplicação repetida: 3⁴ = 3·3·3·3 = 81.'], ['Multiplicar os expoentes num produto: 2³·2² = 2⁶.', 'Na multiplicação de mesma base, some os expoentes: 2³·2² = 2⁵.'], ['Achar que 7⁰ = 0.', 'Todo número diferente de zero elevado a zero vale 1: 7⁰ = 1.']],
  summary: ['Potência é multiplicação repetida: 3⁴ = 3·3·3·3.', 'Mesma base: na multiplicação some os expoentes; na divisão, subtraia.', 'Potência de potência: multiplique os expoentes.', 'a⁰ = 1, e expoente negativo vira fração: a⁻ⁿ = 1/aⁿ.'],
  checks: [['Quanto é 5³?', '125'], ['Simplifique x⁴·x²', 'x⁶'], ['Quanto é 10⁻²?', '0,01']],
  links: [['m01.t11', 'A regra de sinais decide o sinal de potências de base negativa.'], [2, 'Potências de dez são o caso mais usado das propriedades.'], ['m11.t01', 'Crescimento exponencial usa potências com expoente variável.']],
  exercises: [
    mc('EASY', 'direct', 'calculo-potencia', 'Quanto vale 3⁴?', num(3 ** 4), [['12', '3⁴ não é 3 × 4; são quatro fatores 3 multiplicados.'], ['64', '64 = 4³; a base é 3 e o expoente é 4.'], ['27', '27 = 3³; faltou mais um fator 3.']], ['3⁴ = 3·3·3·3.', '= 81.']),
    mc('EASY', 'concept', 'propriedades-potencia', 'Qual expressão é igual a 5³·5⁴?', '5⁷', [['5¹²', 'No produto de mesma base, somam-se os expoentes (3 + 4), não se multiplicam.'], ['25⁷', 'A base continua 5; só o expoente muda.'], ['5¹', 'Subtrair expoentes vale para divisão, não para multiplicação.']], ['Mesma base no produto: soma dos expoentes.', '5³·5⁴ = 5³⁺⁴ = 5⁷.']),
    mc('MEDIUM', 'direct', 'propriedades-potencia', 'Simplifique (2³)²·2⁻⁴ e dê o valor.', num(2 ** (6 - 4)), [['2', 'Em (2³)², os expoentes se multiplicam: 2⁶, e não 2⁵.'], ['1/4', 'O expoente final é 6 − 4 = 2, positivo.'], ['16', '2⁶·2⁻⁴ = 2², não 2⁴.']], ['(2³)² = 2⁶.', '2⁶·2⁻⁴ = 2².', '2² = 4.']),
    mc('MEDIUM', 'interpretation', 'base-negativa', 'Qual é o valor de (−2)⁴ − 2⁴?', num((-2) ** 4 - 2 ** 4), [['32', '(−2)⁴ = 16 e 2⁴ = 16; a diferença é zero.'], ['−32', '(−2)⁴ é positivo, pois o expoente é par.'], ['−16', '(−2)⁴ = +16, então 16 − 16 = 0.']], ['(−2)⁴ = 16 (expoente par).', '2⁴ = 16.', '16 − 16 = 0.']),
    mc('HARD', 'multi-step', 'mesma-base', 'Escreva 8²·4³ ÷ 2⁵ como uma potência de 2.', '2⁷', [['2⁸', '8² = 2⁶ e 4³ = 2⁶: soma 12; depois subtraia 5.'], ['2¹⁷', 'Na divisão, subtraia o expoente 5, não some.'], ['2¹', 'Converta 8 = 2³ e 4 = 2²: os expoentes são 6 e 6.']], ['8² = (2³)² = 2⁶ e 4³ = (2²)³ = 2⁶.', '2⁶·2⁶ = 2¹².', '2¹² ÷ 2⁵ = 2⁷.']),
    mc('HARD', 'context', 'crescimento-potencia', 'Uma corrente de mensagens começa com 1 pessoa; cada pessoa repassa para 3 novas pessoas, que fazem o mesmo. Quantas pessoas novas recebem a mensagem na 5ª rodada de envios?', num(3 ** 5), [['15', 'Cada rodada multiplica por 3; não soma 3.'], ['81', '81 = 3⁴ é a 4ª rodada.'], ['363', '363 é o total acumulado das 5 rodadas; a pergunta é só a 5ª.']], ['1ª rodada: 3; 2ª: 3²; …', '5ª rodada: 3⁵.', '3⁵ = 243.']),
  ],
});

const t02 = lesson(4, 2, {
  title: 'Potências de dez',
  objective: 'Multiplicar e dividir por potências de dez deslocando a vírgula e converter entre 10ⁿ e números decimais.',
  diagnostic: ['Quanto é 10⁴?', '10 000', 'São quatro fatores 10: um 1 seguido de quatro zeros.'],
  intro: 'Nosso sistema de numeração é de base dez, por isso as potências de 10 são as mais úteis: elas mudam a ordem das casas. Multiplicar por 1 000 ou por 10³ é a mesma coisa, e basta deslocar a vírgula.',
  concepts: [['Expoente positivo', '10ⁿ é o 1 seguido de n zeros. 10³ = 1 000 (três zeros) e 10⁶ = 1 000 000 (um milhão).'], ['Expoente negativo', '10⁻ⁿ é uma fração: 1 dividido por 10ⁿ. Em decimal, o 1 fica na casa número n depois da vírgula: 10⁻¹ = 0,1; 10⁻² = 0,01; 10⁻³ = 0,001.'], ['Andar com a vírgula', 'Multiplicar por 10ⁿ empurra a vírgula n casas para a direita (o número cresce). Dividir por 10ⁿ empurra n casas para a esquerda (o número diminui). Ex.: 3,7 × 100 = 370 e 3,7 ÷ 100 = 0,037.']],
  steps: [['Olhe o expoente e o seu sinal.', 'O sinal diz para que lado a vírgula anda: positivo para a direita, negativo para a esquerda.'], ['Ande com a vírgula tantas casas quanto o expoente, completando com zeros se faltar algarismo.', 'Cada casa que a vírgula anda é uma multiplicação (ou divisão) por 10.'], ['Se aparecerem várias potências de 10 multiplicando, some os expoentes; dividindo, subtraia.', 'São potências de mesma base, então valem as propriedades da aula anterior.']],
  examples: [
    ['Deslocando a vírgula', 'direct', 'Calcule 3,7 × 10³ e 52 × 10⁻².', ['3,7 × 10³: vírgula 3 casas à direita → 3 700.', '52 × 10⁻²: vírgula 2 casas à esquerda → 0,52.'], '3 700 e 0,52'],
    ['Dinheiro em centavos', 'context', 'Um aplicativo guarda valores em centavos. Um saldo de R$ 1 234,56 vale quantos centavos?', ['1 real = 10² centavos.', '1 234,56 × 10² = 123 456.'], '123 456 centavos'],
  ],
  mistakes: [['Escrever 10⁻³ como 0,0001 (com três zeros antes do 1).', '10⁻³ = 0,001: o 1 fica na 3ª casa depois da vírgula.'], ['Colocar um zero no fim para multiplicar um decimal por 10: 2,5 × 10 = 2,50.', '2,50 é igual a 2,5. Multiplicar por 10 anda com a vírgula: 2,5 × 10 = 25.']],
  summary: ['10ⁿ é o 1 seguido de n zeros.', '10⁻ⁿ = 1/10ⁿ: o 1 fica na casa número n depois da vírgula.', 'Multiplicar por 10ⁿ: vírgula para a direita. Dividir: vírgula para a esquerda.', '10ᵃ·10ᵇ = 10ᵃ⁺ᵇ.'],
  checks: [['Quanto é 4,2 × 100?', '420'], ['Escreva 0,0001 como potência de 10.', '10⁻⁴']],
  links: [[1, 'As propriedades de potências valem para a base 10.'], [3, 'A notação científica usa potências de dez.'], ['m05.t01', 'Os prefixos do SI são potências de dez.']],
  exercises: [
    mc('EASY', 'direct', 'potencia-dez', 'Quanto é 6,4 × 10²?', num(640), [['6,400', 'Multiplicar por 10² desloca a vírgula, não acrescenta zeros depois dela.'], ['0,064', 'Expoente positivo desloca a vírgula para a direita.'], ['64', 'São duas casas: 6,4 → 64 → 640.']], ['Desloque a vírgula 2 casas para a direita.', '6,4 → 640.']),
    mc('EASY', 'concept', 'expoente-negativo', 'Qual número é igual a 10⁻³?', '0,001', [['−1 000', 'Expoente negativo não deixa o número negativo; indica 1/10³.'], ['0,0001', '0,0001 = 10⁻⁴: são quatro casas decimais.'], ['0,01', '0,01 = 10⁻².']], ['10⁻³ = 1/10³ = 1/1 000.', '= 0,001.']),
    mc('MEDIUM', 'direct', 'produto-potencias-dez', 'Calcule 10⁵ · 10⁻² ÷ 10.', '10²', [['10⁻¹⁰', 'Some e subtraia expoentes: 5 + (−2) − 1.'], ['10⁴', 'Faltou subtrair o expoente do 10 do divisor (10 = 10¹).'], ['10³', 'Não esqueça a divisão por 10¹: 10³ ÷ 10 = 10².']], ['10⁵·10⁻² = 10³.', '10³ ÷ 10¹ = 10².']),
    mc('MEDIUM', 'context', 'conversao-potencia-dez', 'Um arquivo tem 0,045 gigabyte. Sabendo que 1 GB = 10³ MB, quantos megabytes ele tem?', num(45), [['0,000045', 'Para passar a uma unidade menor, multiplica-se: a vírgula vai para a direita.'], ['4,5', 'São três casas: 0,045 → 45.'], ['450', 'Desloque exatamente três casas: 0,045 × 1 000 = 45.']], ['0,045 × 10³.', 'Vírgula 3 casas à direita: 45 MB.']),
    mc('HARD', 'multi-step', 'expressao-potencias-dez', 'Calcule (2 × 10³)·(4 × 10⁻⁵).', '0,08', [['0,8', '2 × 4 = 8 e 10³·10⁻⁵ = 10⁻²: 8 × 10⁻² = 0,08.'], ['8 × 10⁻¹⁵', 'No produto de potências de 10, somam-se os expoentes (3 + (−5)).'], ['80', 'O expoente final é negativo (−2).']], ['Multiplique os números: 2 × 4 = 8.', 'Some os expoentes: 10³⁺⁽⁻⁵⁾ = 10⁻².', '8 × 10⁻² = 0,08.']),
    mc('HARD', 'context', 'potencia-dez', 'Uma gota de água tem cerca de 5 × 10⁻² mL. Quantas gotas, aproximadamente, há em 1 litro (10³ mL)?', num(1000 / 0.05), [['50', '1 000 ÷ 0,05 aumenta o número: dividir por 5 × 10⁻² é multiplicar por 20.'], ['2 000', 'Confira o expoente: 10³ ÷ 10⁻² = 10⁵, e 10⁵ ÷ 5 = 20 000.'], ['200 000', '1 000 ÷ 0,05 = 20 000; há um zero a mais.']], ['Gotas = 10³ ÷ (5 × 10⁻²).', '= (1/5) × 10⁵ = 0,2 × 10⁵.', '= 20 000 gotas.']),
  ],
});

const t03 = lesson(4, 3, {
  title: 'Notação científica',
  objective: 'Escrever números muito grandes ou muito pequenos em notação científica e operar com eles.',
  diagnostic: ['Como se escreve 45 000 em notação científica?', '4,5 × 10⁴', 'O número entre 1 e 10 é 4,5; a vírgula andou 4 casas.'],
  intro: 'A distância da Terra ao Sol é cerca de 150 000 000 km; uma bactéria mede cerca de 0,000002 m. Para não errar a quantidade de zeros, a ciência escreve esses números como a × 10ⁿ, com a entre 1 e 10.',
  concepts: [['Como é escrita', 'É um número entre 1 e 10 multiplicado por uma potência de 10: a × 10ⁿ. Exemplos: 150 000 000 = 1,5 × 10⁸ e 0,000002 = 2 × 10⁻⁶. O primeiro número precisa ser pelo menos 1 e menor que 10.'], ['Como converter', 'Ande com a vírgula até ficar um só algarismo (diferente de zero) antes dela. Conte quantas casas andou: esse é o expoente. Se o número original era grande, o expoente é positivo; se era menor que 1, é negativo.'], ['Contas', 'Para multiplicar, multiplique os números da frente e some os expoentes. Para dividir, divida os números da frente e subtraia os expoentes. No fim, ajuste para o número da frente ficar entre 1 e 10.']],
  steps: [['Coloque a vírgula logo depois do primeiro algarismo diferente de zero.', 'Assim o número da frente fica entre 1 e 10.'], ['Conte quantas casas a vírgula andou e escolha o sinal do expoente.', 'Número grande: expoente positivo. Número menor que 1: expoente negativo.'], ['Depois de uma conta, ajuste: 12 × 10³ vira 1,2 × 10⁴.', 'Andar uma casa com a vírgula é compensado somando (ou tirando) 1 do expoente.']],
  examples: [
    ['Convertendo', 'direct', 'Escreva 0,00072 em notação científica.', ['A vírgula vai 4 casas para a direita, até 7,2.', 'Para a direita, expoente negativo: −4.'], '7,2 × 10⁻⁴'],
    ['Luz do Sol', 'context', 'A luz percorre cerca de 3 × 10⁵ km por segundo e leva cerca de 5 × 10² s para chegar do Sol à Terra. Qual é a distância aproximada?', ['Distância = velocidade × tempo.', '(3 × 10⁵)·(5 × 10²) = 15 × 10⁷.', 'Ajuste: 1,5 × 10⁸ km.'], '1,5 × 10⁸ km'],
  ],
  mistakes: [['Deixar o número da frente maior que 10, como 15 × 10⁷.', 'Ajuste: 15 × 10⁷ = 1,5 × 10⁸.'], ['Usar expoente positivo para números pequenos.', 'Números entre 0 e 1 têm expoente negativo: 0,003 = 3 × 10⁻³.']],
  summary: ['Notação científica: um número de 1 até menos de 10, vezes uma potência de 10.', 'Número grande: expoente positivo. Número pequeno: expoente negativo.', 'Multiplicação: multiplique os números da frente e some os expoentes.', 'Sempre ajuste no final.'],
  checks: [['Escreva 6 300 000 em notação científica.', '6,3 × 10⁶'], ['Quanto é 2 × 10³ · 3 × 10⁴?', '6 × 10⁷']],
  links: [[2, 'Usa o deslocamento de vírgula das potências de dez.'], [4, 'A ordem de grandeza vem da notação científica.'], ['m05.t06', 'Algarismos significativos usam o coeficiente da notação científica.']],
  exercises: [
    mc('EASY', 'direct', 'converter-notacao', 'Como se escreve 52 000 em notação científica?', '5,2 × 10⁴', [['52 × 10³', 'O coeficiente deve estar entre 1 e 10.'], ['5,2 × 10³', '5,2 × 10³ = 5 200; a vírgula andou 4 casas.'], ['5,2 × 10⁻⁴', 'Números maiores que 1 têm expoente positivo.']], ['Vírgula depois do 5: 5,2.', 'Ela andou 4 casas para a esquerda: 10⁴.']),
    mc('EASY', 'concept', 'converter-notacao', 'Qual número está escrito corretamente em notação científica?', '3,08 × 10⁻⁵', [['30,8 × 10⁻⁶', 'O coeficiente 30,8 é maior que 10.'], ['0,308 × 10⁻⁴', 'O coeficiente 0,308 é menor que 1.'], ['308 × 10⁻⁷', 'O coeficiente precisa ter um só algarismo antes da vírgula.']], ['O coeficiente deve satisfazer 1 ≤ a < 10.', 'Só 3,08 está nesse intervalo.']),
    mc('MEDIUM', 'direct', 'operacao-notacao', 'Calcule (4 × 10⁶) ÷ (8 × 10²) em notação científica.', '5 × 10³', [['0,5 × 10⁴', 'O valor está certo, mas o coeficiente precisa ficar entre 1 e 10.'], ['2 × 10⁴', '4 ÷ 8 = 0,5, não 2.'], ['5 × 10⁴', '0,5 × 10⁴ = 5 × 10³: ao andar a vírgula para a direita, o expoente diminui.']], ['4 ÷ 8 = 0,5 e 10⁶ ÷ 10² = 10⁴.', '0,5 × 10⁴ = 5 × 10³.']),
    mc('MEDIUM', 'context', 'converter-notacao', 'O diâmetro de um glóbulo vermelho é cerca de 0,0000075 m. Em notação científica:', '7,5 × 10⁻⁶ m', [['7,5 × 10⁻⁷ m', 'Conte as casas: a vírgula anda 6 casas até 7,5.'], ['7,5 × 10⁶ m', 'Números menores que 1 têm expoente negativo.'], ['75 × 10⁻⁷ m', 'O coeficiente deve estar entre 1 e 10.']], ['0,0000075 → 7,5 (vírgula 6 casas à direita).', 'Expoente −6.']),
    mc('HARD', 'context', 'operacao-notacao', 'Um computador faz 2,5 × 10⁹ operações por segundo. Quantas operações faz em 1 hora (3,6 × 10³ s)?', '9 × 10¹²', [['9 × 10²⁷', 'Os expoentes se somam (9 + 3), não se multiplicam.'], ['6,1 × 10¹²', 'Os coeficientes se multiplicam: 2,5 × 3,6 = 9.'], ['9 × 10¹¹', '10⁹·10³ = 10¹².']], ['2,5 × 3,6 = 9.', '10⁹·10³ = 10¹².', 'Total: 9 × 10¹² operações.']),
    mc('HARD', 'multi-step', 'operacao-notacao', 'Calcule (6 × 10⁻³)·(5 × 10⁷) ÷ (2 × 10²) em notação científica.', '1,5 × 10³', [['15 × 10²', 'O valor está certo, mas o coeficiente deve ficar entre 1 e 10.'], ['1,5 × 10⁴', '30 ÷ 2 = 15 e 10⁴ ÷ 10² = 10²: 15 × 10² = 1,5 × 10³.'], ['1,5 × 10²', 'Ao ajustar 15 para 1,5, o expoente aumenta 1.']], ['6 × 5 = 30 e 10⁻³·10⁷ = 10⁴.', '30 × 10⁴ ÷ (2 × 10²) = 15 × 10².', '= 1,5 × 10³.']),
  ],
});

const t04 = lesson(4, 4, {
  title: 'Ordem de grandeza',
  objective: 'Estimar a ordem de grandeza de uma quantidade, isto é, a potência de 10 mais próxima dela.',
  diagnostic: ['Qual a ordem de grandeza de 8 000?', '10⁴', '8 × 10³: como 8 é maior que 3,16, arredonda-se para 10⁴.'],
  intro: 'Às vezes não precisamos do valor exato, só da “escala”: são dezenas, milhares ou milhões? A ordem de grandeza responde isso com uma potência de 10 e ajuda a conferir se uma conta faz sentido.',
  concepts: [['O que é', 'É a potência de 10 mais perto do número. Ela responde: “isso está na casa das dezenas, dos milhares ou dos milhões?”. Serve para estimar e para conferir se um resultado faz sentido.'], ['Regra prática', 'Escreva o número em notação científica, a × 10ⁿ. Se o número da frente for menor que 3,16, a ordem de grandeza é 10ⁿ. Se for 3,16 ou mais, é 10ⁿ⁺¹ (sobe um).'], ['Por que 3,16 e não 5?', 'As potências de 10 crescem multiplicando (1, 10, 100…), não somando. O “meio do caminho” entre 1 e 10, nessa escala, é √10, que é cerca de 3,16.']],
  steps: [['Escreva a quantidade em notação científica.', 'É o número da frente que decide o arredondamento.'], ['Compare o número da frente com 3,16.', 'Esse é o ponto de corte entre duas potências de 10 vizinhas.'], ['Se for menor, mantenha o expoente; se for maior ou igual, some 1.', 'Assim você chega à potência de 10 mais próxima.']],
  examples: [
    ['Regra prática', 'direct', 'Qual a ordem de grandeza de 0,0042?', ['0,0042 = 4,2 × 10⁻³.', '4,2 ≥ 3,16: aumenta-se o expoente.', 'OG = 10⁻².'], '10⁻²'],
    ['Batimentos na vida', 'context', 'Um coração bate cerca de 70 vezes por minuto. Qual a ordem de grandeza dos batimentos em um ano (≈ 5,3 × 10⁵ minutos)?', ['70 × 5,3 × 10⁵ ≈ 3,7 × 10⁷.', '3,7 ≥ 3,16 → OG 10⁸.'], '10⁸ batimentos'],
  ],
  mistakes: [['Usar sempre o expoente da notação científica.', '9 × 10⁵ está bem mais perto de 10⁶ do que de 10⁵. Como 9 ≥ 3,16, a ordem de grandeza é 10⁶.'], ['Arredondar pelo 5, como nos decimais.', 'O corte é 3,16, porque a escala das potências de 10 é de multiplicação.']],
  summary: ['Ordem de grandeza é a potência de 10 mais próxima.', 'Escreva em notação científica e compare o número da frente com 3,16.', 'Se for 3,16 ou mais, some 1 ao expoente.'],
  checks: [['OG de 2 500?', '10³'], ['OG de 0,07?', '10⁻¹']],
  links: [[3, 'A notação científica é o primeiro passo.'], ['m05.t05', 'Estimativas usam a ordem de grandeza para conferir resultados.']],
  exercises: [
    mc('EASY', 'direct', 'ordem-grandeza', 'Qual a ordem de grandeza de 200?', '10²', [['10³', '200 = 2 × 10²; como 2 < 3,16, fica 10².'], ['10¹', '200 é muito maior que 10.'], ['2 × 10²', 'A ordem de grandeza é só a potência de 10.']], ['200 = 2 × 10².', '2 < 3,16 → OG = 10².']),
    mc('EASY', 'concept', 'ordem-grandeza', 'A ordem de grandeza de um número é:', 'a potência de 10 mais próxima dele', [['o número de algarismos dele', '800 tem 3 algarismos, mas sua OG é 10³, não 3.'], ['o valor arredondado para a dezena', 'Isso é arredondamento, não ordem de grandeza.'], ['o expoente da notação científica sem ajuste', 'O expoente aumenta 1 quando o coeficiente é ≥ 3,16.']], ['Por definição, a OG é a potência de 10 mais próxima.']),
    mc('MEDIUM', 'direct', 'ordem-grandeza', 'Qual a ordem de grandeza de 0,00058?', '10⁻³', [['10⁻⁴', '0,00058 = 5,8 × 10⁻⁴ e 5,8 ≥ 3,16, então sobe para 10⁻³.'], ['10⁻⁵', 'O expoente da notação científica é −4, e o arredondamento só pode subir.'], ['10³', 'Números menores que 1 têm OG com expoente negativo.']], ['0,00058 = 5,8 × 10⁻⁴.', '5,8 ≥ 3,16 → 10⁻³.']),
    mc('MEDIUM', 'context', 'estimativa-og', 'Uma cidade tem 2,8 milhões de habitantes. Qual a ordem de grandeza?', '10⁶', [['10⁷', '2,8 × 10⁶: como 2,8 < 3,16, a OG é 10⁶.'], ['10⁵', 'Milhões correspondem a 10⁶.'], ['3 × 10⁶', 'A ordem de grandeza é só a potência de 10, sem coeficiente.']], ['2,8 milhões = 2,8 × 10⁶.', '2,8 < 3,16 → OG = 10⁶.']),
    mc('HARD', 'context', 'estimativa-og', 'Uma escola tem 1 200 alunos, e cada um usa cerca de 40 folhas de papel por mês. Qual a ordem de grandeza das folhas usadas em um ano letivo de 10 meses?', '10⁶', [['10⁵', '1 200 × 40 × 10 = 4,8 × 10⁵; como 4,8 ≥ 3,16, sobe para 10⁶.'], ['10⁴', 'Multiplique os três fatores: alunos, folhas e meses.'], ['10⁷', '4,8 × 10⁵ está mais perto de 10⁶.']], ['1 200 × 40 = 48 000 por mês.', '× 10 meses = 480 000 = 4,8 × 10⁵.', '4,8 ≥ 3,16 → 10⁶.']),
    mc('HARD', 'multi-step', 'estimativa-og', 'Estime a ordem de grandeza do número de segundos em um ano.', '10⁷', [['10⁸', '1 ano ≈ 3,15 × 10⁷ s; como 3,15 < 3,16, a OG é 10⁷.'], ['10⁵', 'Um dia já tem 86 400 s ≈ 10⁵; um ano tem 365 dias.'], ['10⁶', 'Multiplique 86 400 por 365: dá cerca de 3,15 × 10⁷.']], ['1 dia = 24 × 3 600 = 86 400 s.', '365 × 86 400 ≈ 3,15 × 10⁷.', '3,15 < 3,16 → OG = 10⁷.']),
  ],
});

const t05 = lesson(4, 5, {
  title: 'Raiz quadrada e cúbica',
  objective: 'Calcular raízes quadradas e cúbicas exatas, estimar raízes não exatas e relacioná-las a áreas e volumes.',
  diagnostic: ['Qual o lado de um quadrado de área 49 m²?', '7 m', '√49 = 7, pois 7² = 49.'],
  intro: 'A raiz desfaz a potência. Se um quadrado tem área 36 m², o lado é o número que ao quadrado dá 36: √36 = 6. Se um cubo tem volume 27 cm³, a aresta é ∛27 = 3.',
  concepts: [['Raiz quadrada', '√a é o número (positivo ou zero) que, multiplicado por ele mesmo, dá a. √81 = 9, porque 9 × 9 = 81. Não existe raiz quadrada de número negativo nos números reais.'], ['Raiz cúbica', '∛a é o número que, multiplicado por ele mesmo três vezes, dá a. ∛64 = 4, porque 4 × 4 × 4 = 64. Ela existe para negativos: ∛(−8) = −2.'], ['Quadrados e cubos perfeitos', 'São os números com raiz exata. Quadrados perfeitos: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100… Cubos perfeitos: 1, 8, 27, 64, 125, 216…'], ['Estimar raízes', 'Se a raiz não é exata, procure os quadrados perfeitos vizinhos. Como 36 < 40 < 49, a √40 fica entre 6 e 7.']],
  steps: [['Veja se o número é um quadrado (ou cubo) perfeito.', 'Se for, a raiz é exata e a conta termina aqui.'], ['Se não for, fatore em primos e forme pares de fatores iguais (ou trios, na raiz cúbica).', 'Cada par sai da raiz quadrada como um único fator.'], ['Para estimar, coloque o número entre dois quadrados perfeitos.', 'A raiz fica entre as raízes desses dois vizinhos.']],
  examples: [
    ['Raiz por fatoração', 'direct', 'Calcule √324.', ['324 = 2² × 3⁴.', '√324 = 2 × 3² = 18.'], '18'],
    ['Caixa cúbica', 'context', 'Uma caixa cúbica tem volume de 125 litros (125 dm³). Qual a medida da aresta?', ['Aresta = ∛125.', '5³ = 125.'], '5 dm'],
  ],
  mistakes: [['Dividir por 2 para achar a raiz: √16 = 8.', 'Raiz não é metade. √16 = 4, porque 4 × 4 = 16.'], ['Juntar raízes numa soma: √9 + √16 = √25.', 'Calcule cada uma: √9 + √16 = 3 + 4 = 7, e √25 = 5. Não é igual.'], ['Escrever √25 = ±5.', 'O símbolo √ indica só o resultado positivo: √25 = 5. O ±5 aparece quando resolvemos a equação x² = 25.']],
  summary: ['√a: o número positivo que ao quadrado dá a.', '∛a: o número que ao cubo dá a; existe para negativos.', 'Fatorar em primos ajuda a calcular raízes.', 'Raiz não exata fica entre as raízes dos quadrados perfeitos vizinhos.'],
  checks: [['√144?', '12'], ['∛1 000?', '10'], ['Entre quais inteiros está √20?', '4 e 5']],
  links: [[1, 'A raiz é a operação inversa da potência.'], [6, 'Simplificar radicais usa a fatoração da raiz.'], ['m13.t07', 'O teorema de Pitágoras usa raiz quadrada.']],
  exercises: [
    mc('EASY', 'direct', 'raiz-exata', 'Quanto vale √121?', num(11), [['60,5', 'Raiz quadrada não é a metade do número.'], ['12', '12² = 144.'], ['14 641', 'Isso é 121², a operação inversa.']], ['11² = 121.', 'Logo √121 = 11.']),
    mc('EASY', 'concept', 'raiz-cubica', 'Quanto vale ∛(−27)?', num(-3), [['3', '3³ = 27, positivo; precisamos de um cubo igual a −27.'], ['−9', '(−9)³ = −729.'], ['Não existe', 'Raiz cúbica de negativo existe: (−3)³ = −27.']], ['(−3)³ = −27.', '∛(−27) = −3.']),
    mc('MEDIUM', 'interpretation', 'estimativa-raiz', 'Entre quais números inteiros consecutivos está √70?', 'Entre 8 e 9', [['Entre 7 e 8', '8² = 64 < 70, então √70 > 8.'], ['Entre 9 e 10', '9² = 81 > 70, então √70 < 9.'], ['Entre 35 e 36', 'Raiz quadrada não é a metade.']], ['8² = 64 < 70 < 81 = 9².', 'Logo 8 < √70 < 9.']),
    mc('MEDIUM', 'context', 'raiz-area', 'Um terreno quadrado tem área de 225 m². Quanto mede o perímetro?', '60 m', [['15 m', '15 m é o lado; o perímetro é 4 lados.'], ['56,25 m', 'Não divida a área por 4; primeiro ache o lado.'], ['900 m', '225 × 4 mistura área e perímetro.']], ['Lado = √225 = 15 m.', 'Perímetro = 4 × 15 = 60 m.']),
    mc('HARD', 'multi-step', 'raiz-fatoracao', 'Calcule √(2⁴ × 3² × 5²).', num(4 * 3 * 5), [['120', 'Cada fator sai com metade do expoente: 2², 3 e 5.'], ['30', '√(2⁴) = 2² = 4, não 2.'], ['3 600', 'Esse é o próprio número dentro da raiz.']], ['√(2⁴) = 2² = 4; √(3²) = 3; √(5²) = 5.', '4 × 3 × 5 = 60.']),
    mc('HARD', 'context', 'raiz-cubica', 'Um reservatório cúbico de 8 000 litros (8 m³) será trocado por outro cúbico com o dobro da aresta. Qual a capacidade do novo, em m³?', num(64), [['16', 'Dobrar a aresta multiplica o volume por 2³ = 8, não por 2.'], ['32', 'O volume depende do cubo da aresta: (2a)³ = 8a³.'], ['4', 'A aresta do original é ∛8 = 2 m; a nova é 4 m e o volume 4³.']], ['Aresta original: ∛8 = 2 m.', 'Nova aresta: 4 m.', 'Volume: 4³ = 64 m³.']),
  ],
});

const t06 = lesson(4, 6, {
  title: 'Simplificação de radicais',
  objective: 'Simplificar radicais retirando fatores quadrados perfeitos e somar radicais semelhantes.',
  diagnostic: ['Simplifique √12.', '2√3', '12 = 4 × 3 e √4 = 2.'],
  intro: 'Nem toda raiz é exata, mas muitas podem ficar mais simples. √50 parece estranho, mas como 50 = 25 × 2, ele é igual a 5√2. Com radicais simplificados é possível somar, comparar e conferir resultados.',
  concepts: [['Separar a raiz', 'A raiz de uma multiplicação é a multiplicação das raízes: √(a·b) = √a·√b (para a e b positivos). Por isso √50 = √(25·2) = √25·√2 = 5√2.'], ['Achar o quadrado perfeito escondido', 'Procure o maior quadrado perfeito que divide o número de dentro da raiz (o radicando). Em 72 = 36·2, temos √72 = 6√2.'], ['Somar raízes', 'Só dá para somar raízes iguais (mesmo número dentro, mesmo tipo de raiz), como se fossem objetos iguais: 3√2 + 5√2 = 8√2. Já √2 + √3 não junta.']],
  steps: [['Fatore o número de dentro da raiz em primos.', 'Assim você enxerga os pares de fatores iguais.'], ['Cada par de fatores iguais sai da raiz como um só fator.', 'Porque √(p·p) = p.'], ['Multiplique o que saiu e deixe dentro o que sobrou sem par.', 'Essa é a forma simplificada.'], ['Numa soma, simplifique cada raiz e junte as que ficaram iguais.', 'Raízes com números diferentes dentro não se somam.']],
  examples: [
    ['Simplificando', 'direct', 'Simplifique √180.', ['180 = 2² × 3² × 5.', '√180 = 2 × 3 × √5.'], '6√5'],
    ['Soma de radicais', 'direct', 'Calcule √8 + √18.', ['√8 = 2√2 e √18 = 3√2.', '2√2 + 3√2 = 5√2.'], '5√2'],
    ['Cerca da horta', 'context', 'Uma horta quadrada tem 50 m² de área. Escreva o lado em forma simplificada.', ['Lado = √50.', '50 = 25 × 2.', '√50 = 5√2 m ≈ 7,07 m.'], '5√2 m'],
  ],
  mistakes: [['Somar os números de dentro: √2 + √3 = √5.', 'Não vale: √2 + √3 ≈ 3,15, enquanto √5 ≈ 2,24. Só se somam raízes iguais.'], ['Tirar da raiz um fator que não forma par.', 'Em √(2³) = √(2·2·2), só um par sai: o resultado é 2√2.']],
  summary: ['√(a·b) = √a·√b.', 'Fatores que formam par saem da raiz.', 'Só se somam raízes iguais: 3√2 + 5√2 = 8√2.'],
  checks: [['Simplifique √48.', '4√3'], ['3√5 + √20 = ?', '5√5']],
  links: [[5, 'Usa raízes quadradas e fatoração.'], [7, 'Racionalizar também usa propriedades de radicais.'], ['m13.t07', 'Medidas de Pitágoras frequentemente ficam como radicais.']],
  exercises: [
    mc('EASY', 'direct', 'simplificar-radical', 'Qual é a forma simplificada de √20?', '2√5', [['4√5', '√4 = 2, não 4.'], ['5√2', '20 = 4 × 5, não 25 × 2.'], ['10', '√20 não é exata: 4² = 16 e 5² = 25.']], ['20 = 4 × 5.', '√20 = √4·√5 = 2√5.']),
    mc('EASY', 'concept', 'radicais-semelhantes', 'Qual soma pode ser escrita como um único radical?', '4√3 + √3', [['√3 + √2', 'Radicandos diferentes: não são semelhantes.'], ['2√5 + 5√2', 'Os radicandos 5 e 2 são diferentes.'], ['√7 + 7', '7 não é radical; os termos não são semelhantes.']], ['4√3 e √3 têm o mesmo radicando.', '4√3 + √3 = 5√3.']),
    mc('MEDIUM', 'direct', 'simplificar-radical', 'Simplifique √72.', '6√2', [['3√8', 'Está correto, mas não simplificado: √8 ainda tem o fator 4.'], ['2√18', 'Ainda dá para simplificar √18 = 3√2.'], ['8√3', '72 = 36 × 2, não 64 × 3.']], ['72 = 36 × 2.', '√72 = 6√2.']),
    mc('MEDIUM', 'direct', 'soma-radicais', 'Calcule √50 − √8.', '3√2', [['√42', 'Não se subtraem radicandos.'], ['7√2', '√50 = 5√2 e √8 = 2√2: a diferença é 3√2.'], ['3', 'O √2 continua no resultado.']], ['√50 = 5√2.', '√8 = 2√2.', '5√2 − 2√2 = 3√2.']),
    mc('HARD', 'multi-step', 'soma-radicais', 'Calcule 2√27 + √75 − √12.', '9√3', [['5√3', 'Simplifique cada termo: 2√27 = 6√3, √75 = 5√3, √12 = 2√3.'], ['√90', 'Radicais não se somam pelos radicandos.'], ['13√3', 'O último termo é subtraído: 6 + 5 − 2 = 9.']], ['2√27 = 2·3√3 = 6√3.', '√75 = 5√3; √12 = 2√3.', '6√3 + 5√3 − 2√3 = 9√3.']),
    mc('HARD', 'context', 'simplificar-radical', 'A diagonal de um quadrado de lado 6 cm mede √72 cm. Qual é essa medida simplificada e aproximadamente quanto vale (√2 ≈ 1,41)?', '6√2 cm ≈ 8,46 cm', [['6√2 cm ≈ 7,41 cm', '6√2 = 6 × 1,41, não 6 + 1,41.'], ['3√8 cm ≈ 8,46 cm', 'O valor está certo, mas 3√8 ainda não está simplificado.'], ['8√2 cm ≈ 11,28 cm', '72 = 36 × 2, então sai 6 da raiz.']], ['72 = 36 × 2 → √72 = 6√2.', '6 × 1,41 = 8,46 cm.']),
  ],
});

const t07 = lesson(4, 7, {
  title: 'Racionalização simples',
  objective: 'Eliminar a raiz do denominador de frações do tipo a/√b e a/(b√c).',
  diagnostic: ['Escreva 1/√2 sem raiz no denominador.', '√2/2', 'Multiplique numerador e denominador por √2.'],
  intro: 'Dividir por 1,414… é difícil; dividir por 2 é fácil. Racionalizar é reescrever uma fração com raiz no denominador em outra equivalente com denominador inteiro, o que facilita cálculos e comparações.',
  concepts: [['A ideia', 'Multiplicar o numerador e o denominador pelo mesmo número não muda o valor da fração. Escolhemos esse número de propósito, para fazer a raiz sumir de baixo.'], ['Caso 1: só a raiz embaixo (a/√b)', 'Multiplique em cima e embaixo por √b. Como √b·√b = b, a raiz some: 3/√2 = 3√2/2.'], ['Caso 2: número vezes raiz embaixo (a/(c√b))', 'Multiplique também só por √b: 5/(2√3) = 5√3/(2·3) = 5√3/6.']],
  steps: [['Veja qual raiz está no denominador.', 'É ela que você quer eliminar.'], ['Multiplique em cima e embaixo por essa raiz.', 'Fazer a mesma coisa nos dois mantém a fração igual.'], ['Simplifique o resultado.', 'Muitas vezes sobra um fator comum, como em 6√3/3 = 2√3.']],
  examples: [
    ['Racionalizando', 'direct', 'Racionalize 6/√3.', ['6/√3 · √3/√3 = 6√3/3.', 'Simplifique: 2√3.'], '2√3'],
    ['Lado a partir da diagonal', 'context', 'A diagonal de um quadrado mede 10 cm, e o lado mede 10/√2 cm. Escreva o lado racionalizado e aproximado (√2 ≈ 1,41).', ['10/√2 · √2/√2 = 10√2/2 = 5√2.', '5 × 1,41 = 7,05.'], '5√2 cm ≈ 7,05 cm'],
  ],
  mistakes: [['Multiplicar só o denominador.', 'Isso muda o valor da fração. Multiplique sempre em cima e embaixo.'], ['Parar em 6√3/3.', 'Simplifique: 6√3/3 = 2√3.']],
  summary: ['Racionalizar é tirar a raiz do denominador.', 'Multiplique em cima e embaixo pela raiz que está embaixo.', 'Simplifique no final.'],
  checks: [['Racionalize 5/√5.', '√5'], ['Racionalize 3/(2√3).', '√3/2']],
  links: [[6, 'Usa as propriedades de radicais.'], ['m15.t02', 'Valores de seno e cosseno dos ângulos notáveis aparecem racionalizados.']],
  exercises: [
    mc('EASY', 'direct', 'racionalizar', 'Racionalize 1/√5.', '√5/5', [['5/√5', 'Essa fração vale √5, não 1/√5.'], ['1/5', 'O √5 vai para o numerador; não desaparece.'], ['√5', 'Faltou dividir por 5.']], ['Multiplique por √5/√5.', '1/√5 = √5/5.']),
    mc('EASY', 'concept', 'racionalizar', 'Para racionalizar 7/√2, devemos multiplicar numerador e denominador por:', '√2', [['2', 'Multiplicar por 2 não elimina a raiz: fica 2√2 embaixo.'], ['7', 'O objetivo é eliminar a raiz do denominador.'], ['√7', 'Multiplicar por √7 deixaria √7·√2 = √14 no denominador.']], ['√2·√2 = 2, que é inteiro.']),
    mc('MEDIUM', 'direct', 'racionalizar', 'Racionalize e simplifique 14/√7.', '2√7', [['14√7', 'Faltou dividir por 7.'], ['√98', '√98 = 7√2, que não é igual a 14/√7.'], ['2', 'O √7 permanece no numerador.']], ['14/√7 · √7/√7 = 14√7/7.', '= 2√7.']),
    mc('MEDIUM', 'direct', 'racionalizar', 'Racionalize 4/(3√2).', '2√2/3', [['4√2/3', '3√2·√2 = 3·2 = 6; então 4√2/6 = 2√2/3.'], ['4/6', 'O √2 vai para o numerador.'], ['√2/3', '4√2/6 simplifica para 2√2/3, não √2/3.']], ['Multiplique por √2/√2: 4√2/(3·2).', '4√2/6 = 2√2/3.']),
    mc('HARD', 'multi-step', 'racionalizar', 'Calcule 6/√3 + √12 e simplifique.', '4√3', [['2√3', '6/√3 = 2√3 e √12 = 2√3: a soma é 4√3.'], ['√15', 'Radicais não se somam pelos radicandos.'], ['6√3', '6/√3 = 2√3, não 4√3.']], ['6/√3 = 6√3/3 = 2√3.', '√12 = 2√3.', '2√3 + 2√3 = 4√3.']),
    mc('HARD', 'context', 'racionalizar', 'A altura de um triângulo equilátero de lado ℓ é ℓ√3/2. Se a altura mede 6 cm, o lado mede 12/√3 cm. Qual é esse valor racionalizado?', '4√3 cm', [['12√3 cm', 'Faltou dividir por 3.'], ['4 cm', 'O √3 vai para o numerador e permanece.'], ['2√3 cm', '12√3/3 = 4√3.']], ['12/√3 · √3/√3 = 12√3/3.', '= 4√3 cm ≈ 6,93 cm.']),
  ],
});

const t08 = lesson(4, 8, {
  title: 'Expoentes fracionários',
  objective: 'Interpretar potências de expoente fracionário como raízes e calcular valores como 8^(2/3).',
  diagnostic: ['Quanto é 9^(1/2)?', '3', '9^(1/2) = √9 = 3.'],
  intro: 'As propriedades das potências continuam valendo quando o expoente é uma fração. Como (a^(1/2))² = a¹ = a, o número a^(1/2) só pode ser √a. Assim, raiz e potência viram uma coisa só.',
  concepts: [['Expoente fração = raiz', 'O denominador do expoente é o tipo de raiz: a^(1/2) = √a e a^(1/3) = ∛a. Em geral, a^(m/n) = (ⁿ√a)ᵐ, para a positivo.'], ['Como calcular', 'Faça primeiro a raiz (o número de baixo da fração) e depois a potência (o número de cima). Ex.: 8^(2/3) = (∛8)² = 2² = 4.'], ['Expoente fração negativo', 'O sinal de menos vira fração, como antes: 16^(−1/2) = 1/16^(1/2) = 1/4.']],
  steps: [['Leia o expoente: o número de baixo é a raiz; o de cima é a potência.', 'É exatamente o que a^(m/n) significa.'], ['Calcule a raiz primeiro.', 'O número fica menor e a conta fica mais fácil.'], ['Eleve ao número de cima e, se o expoente for negativo, inverta o resultado.', 'Expoente negativo quer dizer “1 dividido por”.']],
  examples: [
    ['Calculando', 'direct', 'Calcule 27^(2/3).', ['∛27 = 3.', '3² = 9.'], '9'],
    ['Lei de escala', 'context', 'Em um modelo biológico, a taxa de energia de um animal é proporcional a m^(3/4). Para m = 16 kg, quanto vale m^(3/4)?', ['⁴√16 = 2.', '2³ = 8.'], '8'],
  ],
  mistakes: [['Multiplicar a base pelo expoente: 16^(1/2) = 8.', '16^(1/2) = √16 = 4.'], ['Trocar os papéis do numerador e do denominador.', 'Em 8^(2/3), o 3 diz a raiz (cúbica) e o 2 diz a potência (ao quadrado).']],
  summary: ['a^(1/n) é a raiz n de a.', 'a^(m/n) = (ⁿ√a)ᵐ: primeiro a raiz, depois a potência.', 'Expoente negativo inverte o número.'],
  checks: [['Quanto é 32^(1/5)?', '2'], ['Escreva √x como potência.', 'x^(1/2)']],
  links: [[5, 'Raízes são potências de expoente fracionário.'], [1, 'Todas as propriedades de potências continuam valendo.'], ['m11.t03', 'Equações exponenciais usam expoentes fracionários.']],
  exercises: [
    mc('EASY', 'direct', 'expoente-fracionario', 'Quanto vale 25^(1/2)?', num(5), [['12,5', '25^(1/2) é √25, não 25 ÷ 2.'], ['625', '625 = 25².'], ['50', 'O expoente 1/2 indica raiz quadrada.']], ['25^(1/2) = √25 = 5.']),
    mc('EASY', 'concept', 'expoente-fracionario', 'Qual expressão é igual a ∛(x²)?', 'x^(2/3)', [['x^(3/2)', 'O índice da raiz (3) vai para o denominador.'], ['x⁶', 'Raiz não multiplica expoentes desse jeito.'], ['x^(1/6)', 'O 2 é o numerador e o 3 o denominador: x^(2/3).']], ['ⁿ√(aᵐ) = a^(m/n).', '∛(x²) = x^(2/3).']),
    mc('MEDIUM', 'direct', 'expoente-fracionario', 'Calcule 8^(2/3).', num(4), [['16/3', 'O expoente não multiplica a base.'], ['64', '64 = 8²; faltou tirar a raiz cúbica.'], ['2', '2 = ∛8; ainda falta elevar ao quadrado.']], ['∛8 = 2.', '2² = 4.']),
    mc('MEDIUM', 'direct', 'expoente-negativo-fracionario', 'Calcule 16^(−1/2).', frac(1, 4), [['−4', 'Expoente negativo inverte o número; não o torna negativo.'], ['4', '16^(1/2) = 4; com expoente negativo, fica 1/4.'], ['−8', 'O expoente −1/2 indica 1/√16.']], ['16^(1/2) = 4.', '16^(−1/2) = 1/4.']),
    mc('HARD', 'multi-step', 'expoente-fracionario', 'Calcule 81^(3/4) − 32^(2/5).', num(27 - 4), [['19', '32^(2/5) = (⁵√32)² = 2² = 4, e 81^(3/4) = 3³ = 27.'], ['31', 'O segundo termo é subtraído.'], ['5', '81^(3/4) = (⁴√81)³ = 3³ = 27, não 9.']], ['⁴√81 = 3 → 3³ = 27.', '⁵√32 = 2 → 2² = 4.', '27 − 4 = 23.']),
    mc('HARD', 'interpretation', 'expoente-fracionario', 'Simplifique (x^(1/2) · x^(1/3))⁶, com x > 0.', 'x⁵', [['x', 'Some os expoentes primeiro: 1/2 + 1/3 = 5/6; depois × 6.'], ['x^(5/36)', 'Potência de potência multiplica: (5/6)·6 = 5.'], ['x³⁶', 'Os expoentes 1/2 e 1/3 se somam no produto.']], ['x^(1/2)·x^(1/3) = x^(5/6).', '(x^(5/6))⁶ = x⁵.']),
  ],
});

export const M04_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
