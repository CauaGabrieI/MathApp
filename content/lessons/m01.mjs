// Módulo 01 · aulas acrescentadas no caminho v3 (t11–t15).
// As aulas t01–t10 estão em content/review/module01.mjs.
import {lesson, mc, num, frac, byId} from './authoring.mjs';

// t11 · Regra de sinais e operações com inteiros
const t11 = (() => {
  const a = -6 * 3 - (-5);            // −13
  const b = (-24) / (-4) + (-7);      // −1
  const c = (-2) * (-3) * (-5);       // −30
  const d = -15 + 8 - (-4) - 9;       // −12
  const e = (-3) ** 2 - 2 * (-4);     // 17
  const f = (-12 + 4 * (-3)) / (-6);  // 4
  return lesson(1, 11, {
    title: 'Regra de sinais e operações com inteiros',
    objective: 'Somar, subtrair, multiplicar e dividir números inteiros com segurança, usando a reta numérica e a regra de sinais.',
    diagnostic: ['Quanto é (−4)·(−5)?', '20', 'O produto de dois números negativos é positivo.'],
    intro: 'Saldo bancário, temperatura e altitude usam números negativos. Para fazer contas com eles, só precisamos de duas ideias: na soma, pensamos em andar para a direita ou para a esquerda na reta; no produto e na divisão, contamos quantos sinais negativos aparecem.',
    concepts: [['Soma de inteiros', 'Sinais iguais: some os números e repita o sinal (−3 + (−5) = −8). Sinais diferentes: subtraia o menor do maior e fique com o sinal de quem “ganhou”, isto é, do número mais longe do zero (−9 + 4 = −5).'], ['Subtração', 'Subtrair é o mesmo que somar o oposto: a − b = a + (−b). Assim, 7 − (−2) = 7 + 2 = 9 e −3 − 5 = −3 + (−5) = −8.'], ['Produto e divisão', 'Sinais iguais dão resultado positivo; sinais diferentes, negativo. Com vários números, conte os negativos: quantidade par dá positivo; quantidade ímpar dá negativo.'], ['Potência de base negativa', '(−3)² = (−3)·(−3) = 9, mas −3² = −(3·3) = −9. O parêntese diz se o sinal faz parte da base.']],
    steps: [
      ['Troque cada subtração pela soma do oposto.', 'Assim toda a conta vira uma soma, e a regra da soma resolve tudo.'],
      ['Resolva primeiro produtos e divisões, aplicando a regra de sinais.', 'A ordem das operações continua valendo com negativos.'],
      ['Some os resultados da esquerda para a direita, olhando os sinais.', 'Andar na reta numérica evita trocar o sinal final.'],
    ],
    examples: [
      ['Produto e subtração', 'direct', `Calcule (−6)·3 − (−5).`, ['(−6)·3 = −18 (sinais diferentes).', '−18 − (−5) = −18 + 5.', '−18 + 5 = −13.'], num(a)],
      ['Temperatura na serra', 'context', 'Às 6 h a temperatura era −4 °C. Até o meio-dia subiu 11 °C e, à noite, caiu 9 °C. Qual a temperatura à noite?', ['−4 + 11 = 7.', '7 − 9 = −2.'], '−2 °C'],
    ],
    mistakes: [
      ['Usar “menos com menos dá mais” na soma.', '−3 − 4 = −7: os dois andam para a esquerda. A regra de sinais vale para multiplicação e divisão.'],
      ['Esquecer o parêntese da potência.', '(−2)² = 4, mas −2² = −4.'],
      ['Errar o sinal com três ou mais fatores.', 'Conte os negativos: (−1)·(−1)·(−1) tem três, logo o resultado é −1.'],
    ],
    summary: ['Subtrair é somar o oposto.', 'Na soma de sinais diferentes, prevalece o sinal do maior módulo.', 'No produto e na divisão, sinais iguais dão + e diferentes dão −.', 'Parênteses definem se o sinal pertence à base de uma potência.'],
    checks: [['Quanto é −8 + 3?', '−5'], ['Quanto é (−36) ÷ 9?', '−4'], ['Quanto é −2 − (−2)?', '0']],
    links: [[2, 'Retoma a ideia de inteiros e a reta numérica.'], ['m04.t01', 'Potências de base negativa usam a regra de sinais.'], ['m06.t01', 'Expressões algébricas com sinais seguem as mesmas regras.']],
    exercises: [
      mc('EASY', 'direct', 'soma-inteiros', 'Calcule −9 + 4.', num(-9 + 4), [['−13', 'Os sinais são diferentes: subtraia os módulos (9 − 4) em vez de somá-los.'], ['5', 'O resultado fica com o sinal do maior módulo, que é o 9 negativo.'], ['13', 'Não some os módulos e verifique o sinal do número de maior módulo.']], ['Sinais diferentes: 9 − 4 = 5.', 'O maior módulo é 9, negativo: resultado −5.']),
      mc('EASY', 'concept', 'regra-sinais', 'Qual é o resultado de (−24) ÷ (−4)?', num((-24) / (-4)), [['−6', 'Dois sinais iguais na divisão dão resultado positivo.'], ['−20', 'Isso seria uma soma; aqui a operação é divisão.'], ['−28', 'A divisão não junta os módulos; divida 24 por 4.']], ['Sinais iguais: resultado positivo.', '24 ÷ 4 = 6.']),
      mc('MEDIUM', 'direct', 'expressao-inteiros', 'Calcule −15 + 8 − (−4) − 9.', num(d), [['−20', 'Subtrair −4 é somar +4; não subtraia 4.'], ['−36', 'Os sinais de cada parcela precisam ser respeitados; nem tudo é negativo.'], ['12', 'O resultado é negativo: os negativos somam 24 e os positivos somam 12.']], ['Troque −(−4) por +4: −15 + 8 + 4 − 9.', 'Positivos: 8 + 4 = 12. Negativos: −15 − 9 = −24.', '12 − 24 = −12.']),
      mc('MEDIUM', 'context', 'interpretacao-inteiros', 'Um mergulhador está a 18 m abaixo do nível do mar (−18 m). Ele sobe 7 m e depois desce 12 m. Em que profundidade fica?', '−23 m', [['−13 m', 'Depois de subir para −11 m, ele desce 12 m: a profundidade aumenta.'], ['−37 m', 'Subir 7 m é somar 7, não subtrair.'], ['1 m', 'Ele continua abaixo do nível do mar, então a posição é negativa.']], ['Subir: −18 + 7 = −11.', 'Descer: −11 − 12 = −23.']),
      mc('HARD', 'multi-step', 'potencia-negativa', 'Calcule (−3)² − 2·(−4).', num(e), [['1', '2·(−4) = −8, e subtrair −8 é somar 8.'], ['−1', '(−3)² é positivo (9), pois o parêntese inclui o sinal na base.'], ['−17', '(−3)² = 9, não −9; e −2·(−4) = +8.']], ['(−3)² = 9.', '2·(−4) = −8.', '9 − (−8) = 9 + 8 = 17.']),
      mc('HARD', 'multi-step', 'expressao-inteiros', 'Calcule [−12 + 4·(−3)] ÷ (−6).', num(f), [['−4', 'O colchete vale −24 e o divisor é −6: sinais iguais dão quociente positivo.'], ['−24', 'Esse é o valor do colchete; ainda falta dividir por −6.'], ['24', 'Somando antes de multiplicar, você obteria (−8)·(−3) = 24. Faça primeiro 4·(−3) = −12.']], ['4·(−3) = −12.', '−12 + (−12) = −24.', '(−24) ÷ (−6) = 4.']),
    ],
  });
})();

// t12 · Operações com frações
const t12 = lesson(1, 12, {
  title: 'Operações com frações',
  objective: 'Somar, subtrair, multiplicar e dividir frações, simplificando o resultado.',
  diagnostic: ['Quanto é 1/2 + 1/4?', '3/4', 'Escreva 1/2 como 2/4 e some: 2/4 + 1/4 = 3/4.'],
  intro: 'Receitas, medidas e divisões de contas usam frações. Para somar pedaços, eles precisam ter o mesmo tamanho; para multiplicar, basta tomar “uma fração de outra”. Com quatro regras simples, você resolve qualquer conta com frações.',
  concepts: [['Mesmo denominador', 'Some ou subtraia só os numeradores e repita o denominador: 3/7 + 2/7 = 5/7.'], ['Denominadores diferentes', 'Primeiro deixe os pedaços do mesmo tamanho: troque cada fração por uma equivalente com o mesmo denominador (o MMC ajuda). 1/4 + 1/6 = 3/12 + 2/12 = 5/12.'], ['Multiplicação', 'Multiplique em linha: numerador com numerador, denominador com denominador. “2/3 de 3/5” é 2/3 × 3/5 = 6/15 = 2/5.'], ['Divisão', 'Repita a primeira fração e multiplique pela segunda virada de cabeça para baixo: 3/4 ÷ 1/2 = 3/4 × 2/1 = 3/2.']],
  steps: [
    ['Transforme números inteiros e mistos em frações (2 = 2/1; 1 1/2 = 3/2).', 'Assim todas as parcelas seguem a mesma regra.'],
    ['Na soma ou subtração, iguale os denominadores pelo MMC.', 'Só é possível juntar partes do mesmo tamanho.'],
    ['Na multiplicação, simplifique antes de multiplicar, cruzando fatores comuns.', 'Os números ficam menores e o resultado já sai simplificado.'],
    ['Simplifique o resultado dividindo numerador e denominador pelo MDC.', 'A forma irredutível facilita comparar e conferir.'],
  ],
  examples: [
    ['Soma com MMC', 'direct', 'Calcule 5/6 − 1/4.', ['MMC(6, 4) = 12.', '5/6 = 10/12 e 1/4 = 3/12.', '10/12 − 3/12 = 7/12.'], frac(5 * 2 - 3, 12)],
    ['Dividindo uma pizza', 'context', 'Sobrou 3/4 de uma pizza, que será dividida igualmente entre 3 pessoas. Que fração da pizza inteira cada uma recebe?', ['Dividir por 3 é multiplicar por 1/3.', '3/4 × 1/3 = 3/12.', '3/12 = 1/4.'], '1/4 da pizza'],
  ],
  mistakes: [
    ['Somar numeradores e denominadores: 1/2 + 1/3 = 2/5.', 'Iguale os denominadores: 3/6 + 2/6 = 5/6.'],
    ['Inverter a primeira fração na divisão.', 'Só a segunda fração (o divisor) é invertida.'],
    ['Esquecer de simplificar.', '6/8 está certo, mas a resposta completa é 3/4.'],
  ],
  summary: ['Para somar ou subtrair, os denominadores precisam ser iguais.', 'O MMC dá o menor denominador comum.', 'Multiplicação: em linha, numerador com numerador e denominador com denominador.', 'Dividir por uma fração é multiplicar pelo seu inverso.'],
  checks: [['Quanto é 2/5 + 1/5?', '3/5'], ['Quanto é 2/3 × 3/4?', '1/2'], ['Quanto é 1 ÷ 1/4?', '4']],
  links: [[3, 'Retoma o significado de fração e frações equivalentes.'], [10, 'O MMC encontra o denominador comum.'], ['m02.t05', 'Divisões proporcionais usam frações de um total.']],
  exercises: [
    mc('EASY', 'direct', 'soma-fracoes', 'Calcule 2/9 + 5/9.', frac(7, 9), [['7/18', 'Com denominadores iguais, mantém-se o denominador; não some 9 + 9.'], ['3/9', 'A operação é soma, não subtração.'], ['10/81', 'Isso seria a multiplicação das frações.']], ['Denominadores iguais: some os numeradores.', '2 + 5 = 7, resultado 7/9.']),
    mc('EASY', 'direct', 'multiplicacao-fracoes', 'Calcule 3/4 × 2/5 e simplifique.', frac(6, 20), [['5/9', 'Não se somam numeradores e denominadores na multiplicação.'], ['15/8', 'Isso é a divisão (multiplicar pelo inverso), não o produto.'], ['6/9', 'O denominador é 4 × 5 = 20, não 4 + 5.']], ['3 × 2 = 6 e 4 × 5 = 20.', '6/20 = 3/10.']),
    mc('MEDIUM', 'direct', 'soma-fracoes-mmc', 'Calcule 3/4 + 5/6.', frac(9 + 10, 12), [['8/10', 'Somar numeradores e denominadores separadamente não funciona; use o MMC.'], ['15/24', '15/24 é o produto 3/4 × 5/6; a operação pedida é a soma.'], ['17/12', '3/4 = 9/12 e 5/6 = 10/12: a soma dos numeradores é 19.']], ['MMC(4, 6) = 12.', '3/4 = 9/12 e 5/6 = 10/12.', '9/12 + 10/12 = 19/12.']),
    mc('MEDIUM', 'context', 'divisao-fracoes', 'Uma garrafa tem 3/2 litro de suco. Quantos copos de 1/4 litro dá para encher?', num((3 / 2) / (1 / 4)), [['3/8', 'Isso é 3/2 × 1/4; a pergunta é quantas vezes 1/4 cabe em 3/2, uma divisão.'], ['4', '4 copos de 1/4 L somam apenas 1 L.'], ['8', 'Confira: 8 × 1/4 = 2 L, mais do que a garrafa tem.']], ['Quantos 1/4 cabem em 3/2: 3/2 ÷ 1/4.', '3/2 × 4/1 = 12/2.', '12/2 = 6 copos.']),
    mc('HARD', 'multi-step', 'expressao-fracoes', 'Calcule (1/2 + 1/3) ÷ 5/9.', frac(5 * 9, 6 * 5), [['25/54', 'Na divisão, multiplique pelo inverso de 5/9, que é 9/5.'], ['18/25', 'Confira a soma: 1/2 + 1/3 = 5/6, e não 2/5.'], ['5/6', 'Esse é só o valor do parêntese; ainda falta dividir por 5/9.']], ['1/2 + 1/3 = 3/6 + 2/6 = 5/6.', '5/6 ÷ 5/9 = 5/6 × 9/5.', '= 45/30 = 3/2.']),
    mc('HARD', 'context', 'fracao-de-fracao', 'Ana gastou 2/5 do salário com aluguel e 1/3 do que sobrou com mercado. Que fração do salário restou?', frac(2, 5), [['1/5', 'Essa é a fração gasta com mercado (1/3 de 3/5); ainda é preciso ver o que restou.'], ['3/5', 'Essa é a fração que sobrou depois do aluguel; falta descontar o mercado.'], ['4/15', '4/15 vem de subtrair 1/3 diretamente de 3/5. O mercado leva 1/3 do que sobrou, isto é, 1/5 do salário.']], ['Depois do aluguel sobra 1 − 2/5 = 3/5.', 'Mercado: 1/3 de 3/5 = 1/5.', 'Restou 3/5 − 1/5 = 2/5 do salário.']),
  ],
});

// t13 · Operações com decimais
const t13 = lesson(1, 13, {
  title: 'Operações com decimais',
  objective: 'Somar, subtrair, multiplicar e dividir números decimais, posicionando corretamente a vírgula.',
  diagnostic: ['Quanto é 0,5 × 0,4?', '0,2', '5 × 4 = 20; como há duas casas decimais nos fatores, 0,20 = 0,2.'],
  intro: 'Troco, preço por quilo, consumo de combustível: as contas do dia a dia são com vírgula. A regra de ouro é saber onde a vírgula vai parar. Na soma ela fica alinhada; na multiplicação contamos casas; na divisão deixamos o divisor sem vírgula.',
  concepts: [
    ['Adição e subtração', 'Escreva vírgula embaixo de vírgula e complete com zeros: 12,5 − 3,75 vira 12,50 − 3,75 = 8,75.'],
    ['Multiplicação', 'Multiplique como se não houvesse vírgula e, no resultado, conte da direita para a esquerda tantas casas quanto a soma das casas dos fatores: 1,2 × 0,3 → 12 × 3 = 36 → 0,36.'],
    ['Multiplicar e dividir por 10, 100, 1 000', 'Multiplicar por 10 desloca a vírgula uma casa para a direita; dividir por 10, uma casa para a esquerda: 3,45 × 100 = 345 e 3,45 ÷ 10 = 0,345.'],
    ['Divisão', 'Multiplique dividendo e divisor pela mesma potência de 10 até o divisor ficar inteiro: 4,5 ÷ 0,15 = 450 ÷ 15 = 30.'],
  ],
  steps: [
    ['Estime o resultado arredondando os números.', 'A estimativa mostra se a vírgula está no lugar certo.'],
    ['Faça a conta com o procedimento da operação (alinhar, contar casas ou tornar o divisor inteiro).', 'Cada operação tem sua regra para posicionar a vírgula.'],
    ['Compare com a estimativa e escreva a unidade.', 'Um resultado 10 vezes maior ou menor indica vírgula deslocada.'],
  ],
  examples: [
    ['Multiplicação com vírgula', 'direct', 'Calcule 2,4 × 1,5.', ['24 × 15 = 360.', 'Os fatores têm 1 + 1 = 2 casas decimais.', '3,60 = 3,6.'], num(2.4 * 1.5)],
    ['Preço por litro', 'context', 'Um motorista pagou R$ 247,50 por 45 litros de gasolina. Qual o preço do litro?', ['247,50 ÷ 45.', '45 × 5 = 225; sobram 22,50.', '22,50 ÷ 45 = 0,50; total 5,50.'], 'R$ 5,50'],
  ],
  mistakes: [
    ['Alinhar os números pela direita na soma: 3,5 + 1,25 = 1,60.', 'Alinhe as vírgulas: 3,50 + 1,25 = 4,75.'],
    ['Na multiplicação, alinhar as vírgulas como na soma.', 'Na multiplicação, conte as casas decimais dos fatores.'],
    ['Dividir por um decimal sem ajustar o dividendo.', 'Multiplique dividendo e divisor pela mesma potência de 10.'],
  ],
  summary: ['Soma e subtração: vírgula embaixo de vírgula.', 'Multiplicação: o resultado tem a soma das casas decimais dos fatores.', 'Divisão: torne o divisor inteiro multiplicando os dois termos por 10, 100…', 'A estimativa confere a posição da vírgula.'],
  checks: [['Quanto é 0,7 + 0,35?', '1,05'], ['Quanto é 0,3 × 0,3?', '0,09'], ['Quanto é 6 ÷ 0,5?', '12']],
  links: [[4, 'Retoma a leitura de decimais e conversões.'], [5, 'Usa os algoritmos das quatro operações.'], ['m03.t02', 'Porcentagens viram multiplicações por decimais.']],
  exercises: [
    mc('EASY', 'direct', 'soma-decimais', 'Calcule 3,5 + 1,25.', num(3.5 + 1.25), [['1,60', 'As vírgulas devem ficar alinhadas: 3,50 + 1,25.'], ['4,30', 'Some casa por casa: 5 décimos + 2 décimos = 7 décimos.'], ['16,0', 'A vírgula não pode ser ignorada na soma.']], ['Escreva 3,50 + 1,25 com as vírgulas alinhadas.', 'Resultado: 4,75.']),
    mc('EASY', 'concept', 'multiplicacao-decimais', 'Quanto é 0,2 × 0,3?', num(0.2 * 0.3), [['0,6', 'São duas casas decimais no total (uma em cada fator): 0,06.'], ['0,5', 'Isso seria a soma; a operação é multiplicação.'], ['6', 'Faltou posicionar a vírgula: 2 × 3 = 6, com duas casas → 0,06.']], ['2 × 3 = 6.', 'Os fatores têm 1 + 1 = 2 casas: 0,06.']),
    mc('MEDIUM', 'direct', 'divisao-decimais', 'Calcule 4,5 ÷ 0,15.', num(4.5 / 0.15), [['3', 'Multiplique os dois termos por 100: 450 ÷ 15.'], ['0,3', 'Dividir por um número menor que 1 aumenta o valor.'], ['300', 'Multiplicando por 100 os dois termos, a conta é 450 ÷ 15 = 30.']], ['Multiplique dividendo e divisor por 100: 450 ÷ 15.', '450 ÷ 15 = 30.']),
    mc('MEDIUM', 'context', 'troco-decimais', 'Uma compra custou R$ 37,85. Quanto de troco recebe quem paga com R$ 50,00?', 'R$ 12,15', [['R$ 13,25', 'Reagrupe com cuidado: 50,00 − 37,85 exige “emprestar” nas casas dos centavos.'], ['R$ 12,25', 'Confira os centavos: 100 − 85 = 15 centavos.'], ['R$ 87,85', 'Troco é diferença: subtraia o preço do valor pago.']], ['50,00 − 37,85.', 'Centavos: 1,00 − 0,85 = 0,15; reais: 49 − 37 = 12.', 'Troco: R$ 12,15.']),
    mc('HARD', 'context', 'multiplicacao-decimais', 'Uma família consome 0,35 kg de arroz por dia. Quanto consome em 30 dias, e quanto paga se o quilo custa R$ 6,20?', `${num(0.35 * 30)} kg e R$ ${num(0.35 * 30 * 6.2, 2)}`, [['105 kg e R$ 651,00', 'A vírgula se perdeu: 0,35 × 30 = 10,5 kg.'], ['10,5 kg e R$ 16,70', 'O custo é multiplicação: 10,5 × 6,20, não soma.'], ['1,05 kg e R$ 6,51', '0,35 × 30 = 10,5; confira a posição da vírgula.']], ['Consumo: 0,35 × 30 = 10,5 kg.', 'Custo: 10,5 × 6,20 = 65,10.', 'Resposta: 10,5 kg e R$ 65,10.']),
    mc('HARD', 'multi-step', 'expressao-decimais', 'Calcule 1,2 × (3,5 − 0,75) ÷ 0,3.', num(1.2 * (3.5 - 0.75) / 0.3), [['1,1', 'Dividir por 0,3 aumenta o valor; confira a divisão 3,3 ÷ 0,3.'], ['13,1', 'Primeiro resolva o parêntese: 3,5 − 0,75 = 2,75.'], ['0,99', 'Isso seria multiplicar por 0,3; a operação é divisão.']], ['Parêntese: 3,50 − 0,75 = 2,75.', '1,2 × 2,75 = 3,3.', '3,3 ÷ 0,3 = 33 ÷ 3 = 11.']),
  ],
});

// t14 · Conjuntos numéricos e reta numérica
const t14 = lesson(1, 14, {
  title: 'Conjuntos numéricos e reta numérica',
  objective: 'Classificar números em naturais, inteiros, racionais, irracionais e reais e localizá-los na reta numérica.',
  diagnostic: ['0,25 é um número racional?', 'Sim.', '0,25 = 1/4, uma fração de inteiros.'],
  intro: 'Ao longo do módulo você usou números naturais, negativos, frações e decimais. Agora vamos organizar todos eles em “famílias” que cabem uma dentro da outra e ver que cada número tem um lugar exato na reta numérica.',
  concepts: [
    ['Naturais (ℕ) e inteiros (ℤ)', 'ℕ = {0, 1, 2, 3, …} servem para contar. ℤ = {…, −2, −1, 0, 1, 2, …} acrescenta os negativos.'],
    ['Racionais (ℚ)', 'São os números que podem ser escritos como fração a/b de inteiros, com b ≠ 0. Incluem os inteiros, os decimais finitos (0,75 = 3/4) e as dízimas periódicas (0,333… = 1/3).'],
    ['Irracionais', 'Têm representação decimal infinita e não periódica, como √2 = 1,4142… e π = 3,1415…. Não podem ser escritos como fração de inteiros.'],
    ['Reais (ℝ) e a reta', 'Racionais e irracionais juntos formam os reais. Cada real corresponde a um ponto da reta, e números mais à direita são maiores. Vale ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.'],
  ],
  steps: [
    ['Verifique se o número é inteiro (sem parte decimal).', 'Inteiros não negativos são naturais; negativos ficam só em ℤ.'],
    ['Se não for inteiro, tente escrevê-lo como fração de inteiros.', 'Decimais finitos e dízimas periódicas sempre viram fração: são racionais.'],
    ['Raízes não exatas e números como π são irracionais.', 'Sua expansão decimal nunca se repete.'],
    ['Para ordenar, converta todos para decimal aproximado e posicione na reta.', 'Na mesma forma, a comparação fica direta.'],
  ],
  examples: [
    ['Classificando números', 'direct', 'Classifique −3, 0,6, √9 e √5.', ['−3 é inteiro (e racional).', '0,6 = 3/5 é racional.', '√9 = 3 é natural.', '√5 ≈ 2,236… é irracional.'], '−3 ∈ ℤ; 0,6 ∈ ℚ; √9 ∈ ℕ; √5 é irracional'],
    ['Ordenando na reta', 'context', 'Em um painel de temperaturas aparecem −1,5; −2; 0,8 e −1/4. Ordene do menor para o maior.', ['−1/4 = −0,25.', 'Na reta: −2 < −1,5 < −0,25 < 0,8.'], '−2; −1,5; −1/4; 0,8'],
  ],
  mistakes: [
    ['Achar que toda dízima é irracional.', 'Dízimas periódicas, como 0,1212…, são racionais (= 12/99).'],
    ['Achar que √ sempre gera irracional.', '√16 = 4 é natural; só raízes não exatas de naturais são irracionais.'],
    ['Comparar negativos pelo módulo.', '−2 < −1,5, porque −2 está mais à esquerda na reta.'],
  ],
  summary: ['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.', 'Racional é todo número que pode ser escrito como fração de inteiros.', 'Irracionais têm decimal infinito e não periódico.', 'Na reta, quanto mais à direita, maior o número.'],
  checks: [['−7 é natural?', 'Não, é inteiro.'], ['π é racional?', 'Não, é irracional.'], ['Qual é maior: −0,5 ou −0,8?', '−0,5']],
  links: [[2, 'Os inteiros e a reta numérica.'], [4, 'Decimais finitos e conversões para fração.'], ['m04.t05', 'Raízes quadradas não exatas geram irracionais.']],
  exercises: [
    mc('EASY', 'concept', 'classificacao-numeros', 'Qual destes números é irracional?', '√2', [['0,5', '0,5 = 1/2 é fração de inteiros: racional.'], ['√16', '√16 = 4, um número natural.'], ['−3', '−3 é inteiro, portanto racional.']], ['√2 = 1,4142… tem decimal infinito e não periódico.']),
    mc('EASY', 'concept', 'inclusao-conjuntos', 'Qual afirmação é verdadeira?', 'Todo número inteiro é racional.', [['Todo número racional é inteiro.', '1/2 é racional e não é inteiro.'], ['Todo número real é racional.', '√2 e π são reais e não são racionais.'], ['Nenhum número natural é inteiro.', 'ℕ ⊂ ℤ: todo natural também é inteiro.']], ['Um inteiro n pode ser escrito como n/1, logo é racional.']),
    mc('MEDIUM', 'direct', 'ordenacao-reta', 'Qual é a ordem crescente de −1/2, −0,6, 0,4 e −1?', '−1; −0,6; −1/2; 0,4', [['−1/2; −0,6; −1; 0,4', 'Entre negativos, o de maior módulo é o menor: −1 vem primeiro.'], ['−0,6; −1/2; −1; 0,4', '−1 é o menor de todos, por estar mais à esquerda.'], ['0,4; −1/2; −0,6; −1', 'Essa é a ordem decrescente.']], ['−1/2 = −0,5.', 'Na reta: −1 < −0,6 < −0,5 < 0,4.']),
    mc('MEDIUM', 'interpretation', 'dizima-fracao', 'A dízima 0,444… é igual a qual fração?', frac(4, 9), [['4/10', '4/10 = 0,4, um decimal finito.'], ['44/100', '44/100 = 0,44, sem repetição infinita.'], ['1/4', '1/4 = 0,25.']], ['Chame x = 0,444…; então 10x = 4,444….', '10x − x = 4, logo 9x = 4.', 'x = 4/9.']),
    mc('HARD', 'interpretation', 'localizacao-reta', 'Entre quais inteiros consecutivos está √30 na reta numérica?', 'Entre 5 e 6', [['Entre 4 e 5', '5² = 25 ainda é menor que 30, então √30 > 5.'], ['Entre 6 e 7', '6² = 36 já passa de 30, então √30 < 6.'], ['Entre 15 e 16', 'A raiz não é a metade do número; compare quadrados.']], ['5² = 25 < 30 < 36 = 6².', 'Logo 5 < √30 < 6.']),
    mc('HARD', 'multi-step', 'classificacao-numeros', 'Quantos números do conjunto {−2; 0; 3/4; √7; 1,2; π; √25} são racionais?', '5', [['3', '0 e −2 também são racionais (todo inteiro é racional).'], ['4', '√25 = 5 é natural, logo racional.'], ['7', '√7 e π têm decimais infinitos não periódicos: são irracionais.']], ['Racionais: −2, 0, 3/4, 1,2 e √25 = 5.', 'Irracionais: √7 e π.', 'Total de racionais: 5.']),
  ],
});

// t15 · Noções de conjuntos
const t15 = (() => {
  const both = 12, onlyF = 28 - both, onlyV = 20 - both, none = 50 - (28 + 20 - both);
  return lesson(1, 15, {
    title: 'Noções de conjuntos (união, interseção, Venn)',
    objective: 'Representar conjuntos, usar união, interseção e diferença e resolver problemas de contagem com diagramas de Venn.',
    diagnostic: ['Se A = {1, 2, 3} e B = {2, 3, 4}, quem é A ∩ B?', '{2, 3}', 'A interseção reúne os elementos que estão nos dois conjuntos.'],
    intro: 'Pesquisas do tipo “quem gosta de futebol, quem gosta de vôlei, quem gosta dos dois” aparecem em provas e no dia a dia. A linguagem de conjuntos organiza essas informações e evita contar a mesma pessoa duas vezes. Ela também prepara a probabilidade.',
    concepts: [
      ['Conjunto e pertinência', 'Um conjunto é uma coleção de elementos. Escrevemos 2 ∈ A (2 pertence a A) e 5 ∉ A. Quando todos os elementos de A estão em B, A ⊂ B.'],
      ['União e interseção', 'A ∪ B tem os elementos que estão em A ou em B (ou nos dois). A ∩ B tem os elementos que estão em A e em B ao mesmo tempo.'],
      ['Diferença e complementar', 'A − B tem os elementos de A que não estão em B. O complementar de A é o que falta para completar o conjunto universo.'],
      ['Contagem', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B): subtraímos a interseção porque ela foi contada duas vezes.'],
    ],
    steps: [
      ['Desenhe dois círculos que se cruzam dentro de um retângulo (o universo).', 'Cada região representa um grupo diferente de elementos.'],
      ['Preencha primeiro a interseção.', 'Ela é a informação compartilhada pelos dois conjuntos.'],
      ['Complete as partes “só A” e “só B” subtraindo a interseção do total de cada conjunto.', 'Assim ninguém é contado duas vezes.'],
      ['O que sobra do total vai para fora dos círculos.', 'São os elementos que não estão em nenhum dos conjuntos.'],
    ],
    examples: [
      ['Operações entre conjuntos', 'direct', 'A = {1, 2, 3, 4} e B = {3, 4, 5}. Determine A ∪ B, A ∩ B e A − B.', ['A ∪ B = {1, 2, 3, 4, 5}.', 'A ∩ B = {3, 4}.', 'A − B = {1, 2}.'], 'A ∪ B = {1, 2, 3, 4, 5}; A ∩ B = {3, 4}; A − B = {1, 2}'],
      ['Pesquisa de esportes', 'context', `Numa turma de 50 alunos, 28 jogam futebol, 20 jogam vôlei e ${both} jogam os dois. Quantos não jogam nenhum?`, [`Só futebol: 28 − ${both} = ${onlyF}.`, `Só vôlei: 20 − ${both} = ${onlyV}.`, `Pelo menos um: ${onlyF} + ${onlyV} + ${both} = ${onlyF + onlyV + both}.`, `Nenhum: 50 − ${onlyF + onlyV + both} = ${none}.`], `${none} alunos`],
    ],
    mistakes: [
      ['Somar n(A) + n(B) para obter a união.', 'Subtraia a interseção: ela foi contada nos dois conjuntos.'],
      ['Confundir “ou” com “e”.', '“Ou” corresponde à união; “e”, à interseção.'],
      ['Colocar o total de A na parte “só A” do diagrama.', 'A parte exclusiva é n(A) − n(A ∩ B).'],
    ],
    summary: ['∪ junta, ∩ fica com o que é comum.', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', 'No diagrama de Venn, comece pela interseção.', 'O que não está em nenhum conjunto fica fora dos círculos.'],
    checks: [['A = {a, b}, B = {b, c}. Quem é A ∪ B?', '{a, b, c}'], ['Se n(A) = 10, n(B) = 7 e n(A ∩ B) = 3, quanto é n(A ∪ B)?', '14'], ['O que é A − B?', 'Os elementos de A que não estão em B.']],
    links: [[14, 'Os conjuntos numéricos usam a mesma linguagem de inclusão.'], ['m20.t04', 'União e interseção de eventos em probabilidade.'], ['m25.t07', 'Conectivos lógicos “e” e “ou” correspondem a ∩ e ∪.']],
    exercises: [
      mc('EASY', 'direct', 'uniao-intersecao', 'Se A = {2, 4, 6, 8} e B = {4, 8, 12}, quem é A ∩ B?', '{4, 8}', [['{2, 4, 6, 8, 12}', 'Esse é A ∪ B; a interseção tem só os elementos comuns.'], ['{2, 6}', 'Esse é A − B.'], ['{12}', '12 está só em B.']], ['Elementos que estão nos dois: 4 e 8.']),
      mc('EASY', 'concept', 'linguagem-conjuntos', 'Em linguagem de conjuntos, “alunos que estudam inglês ou espanhol” corresponde a:', 'I ∪ E', [['I ∩ E', 'A interseção é “inglês e espanhol”, ao mesmo tempo.'], ['I − E', 'A diferença seria “inglês, mas não espanhol”.'], ['E − I', 'A diferença seria “espanhol, mas não inglês”.']], ['“Ou” inclui quem está em pelo menos um dos conjuntos: união.']),
      mc('MEDIUM', 'direct', 'contagem-uniao', 'n(A) = 15, n(B) = 12 e n(A ∩ B) = 5. Quanto vale n(A ∪ B)?', num(15 + 12 - 5), [['27', 'A interseção foi contada duas vezes; subtraia 5.'], ['32', 'A interseção deve ser subtraída, não somada.'], ['10', '10 = 15 − 5 é só a parte exclusiva de A; falta somar B.']], ['n(A ∪ B) = 15 + 12 − 5.', '= 22.']),
      mc('MEDIUM', 'context', 'diagrama-venn', 'Numa pesquisa com 40 pessoas, 25 leem jornal, 18 leem revista e 10 leem os dois. Quantas leem só revista?', num(18 - 10), [['18', 'Das 18 que leem revista, 10 também leem jornal.'], ['15', '15 leem só jornal (25 − 10).'], ['33', '33 é o total que lê pelo menos um.']], ['Só revista = total de revista − os dois.', '18 − 10 = 8.']),
      mc('HARD', 'context', 'diagrama-venn', `Numa turma de 50 alunos, 28 jogam futebol, 20 jogam vôlei e ${both} jogam os dois. Quantos não jogam nenhum dos dois?`, num(none), [[num(50 - 48), 'Subtrair 28 + 20 = 48 de 50 conta duas vezes os que jogam os dois.'], [num(both), `${both} é a interseção, não o grupo de fora.`], [num(onlyF + onlyV), 'Esse é o número de quem joga só um dos esportes.']], [`Pelo menos um: 28 + 20 − ${both} = ${48 - both}.`, `Nenhum: 50 − ${48 - both} = ${none}.`]),
      mc('HARD', 'multi-step', 'diagrama-venn', 'Em um grupo, 30 pessoas tomam café, 22 tomam chá, 9 tomam os dois e 7 não tomam nenhum. Quantas pessoas há no grupo?', num(30 + 22 - 9 + 7), [['59', 'Os 9 que tomam os dois foram contados em café e em chá: subtraia 9.'], ['43', 'Faltou somar as 7 pessoas que não tomam nenhum.'], ['52', '30 + 22 conta duas vezes quem toma os dois e esquece os 7 que não tomam nenhum.']], ['Pelo menos um: 30 + 22 − 9 = 43.', 'Total: 43 + 7 = 50.']),
    ],
  });
})();

export const M01_NEW_LESSONS = byId([t11, t12, t13, t14, t15]);
