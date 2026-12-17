// Módulo 34 · Limites e continuidade (pack 26)
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(34, 1, {
  title: 'Ideia intuitiva de limite',
  objective: 'Entender o limite como o valor do qual f(x) se aproxima quando x se aproxima de um número, usando tabelas e gráficos.',
  diagnostic: ['Na sequência 0,9; 0,99; 0,999; …, de que número os termos se aproximam?', '1', 'Cada termo fica mais perto de 1, sem passar dele.'],
  intro: 'O limite responde à pergunta: “quando x chega cada vez mais perto de a, de que valor f(x) chega perto?”. O que importa é o comportamento perto de a, não o que acontece exatamente em a. Às vezes f(a) nem existe e o limite existe.',
  concepts: [
    ['Notação', 'lim (x→a) f(x) = L se lê “o limite de f(x), quando x tende a a, é L”. Significa que f(x) fica tão perto de L quanto se queira, desde que x esteja perto o bastante de a (com x ≠ a).'],
    ['Tabela de aproximação', 'Escolha valores de x cada vez mais próximos de a, pelos dois lados (por exemplo 1,9; 1,99; 2,01; 2,1 para a = 2), e observe para onde vão os valores de f(x).'],
    ['Leitura no gráfico', 'Siga a curva com o dedo pelos dois lados até a abscissa a e veja a altura de que a curva se aproxima. Uma “bolinha aberta” em a não muda o limite.'],
    ['Limite não é valor', 'O limite pode existir mesmo se f(a) não existir, e pode ser diferente de f(a). Ex.: f(x) = (x² − 4)/(x − 2) não está definida em 2, mas se aproxima de 4.'],
  ],
  steps: [
    ['Escolha valores de x cada vez mais próximos de a, pelos dois lados.', 'O limite depende do que acontece perto de a.'],
    ['Calcule f(x) nesses pontos e observe a tendência.', 'Os valores mostram para onde a função vai.'],
    ['Confira se os dois lados chegam ao mesmo número.', 'Se chegarem a números diferentes, o limite não existe.'],
  ],
  examples: [
    ['Por tabela', 'direct', 'Estime lim (x→2) (x² − 4)/(x − 2).', ['x = 1,99 → 3,99; x = 2,01 → 4,01.', 'Os dois lados se aproximam de 4.', 'De fato, (x² − 4)/(x − 2) = x + 2 para x ≠ 2.'], '4'],
    ['Pelo gráfico', 'interpretation', 'O gráfico de f é uma reta com uma bolinha aberta em (3, 5) e um ponto cheio em (3, 1). Quanto vale lim (x→3) f(x) e f(3)?', ['Perto de x = 3, a reta chega à altura 5.', 'O ponto cheio diz que f(3) = 1.'], 'limite 5; f(3) = 1'],
  ],
  mistakes: [
    ['Achar que o limite é sempre f(a).', 'O limite olha para perto de a; f(a) pode ser outro valor ou nem existir.'],
    ['Olhar só um lado.', 'Teste valores menores e maiores que a.'],
    ['Concluir que “não existe” porque deu 0/0 na substituição.', '0/0 é indeterminação: é preciso simplificar ou investigar.'],
  ],
  summary: ['O limite descreve para onde f(x) vai quando x se aproxima de a.', 'O valor em a não importa para o limite.', 'Os dois lados precisam chegar ao mesmo número.'],
  checks: [['lim (x→3) (2x + 1)?', '7']],
  links: [['m08.t05', 'Gráfico e tabela de funções.'], ['m12.t01', 'Sequências que se aproximam de um valor.'], [2, 'Cálculo de limites.']],
  exercises: [
    mc('EASY', 'direct', 'limite-polinomio', 'Quanto vale lim (x→3) (2x + 1)?', '7', [['6', '2 · 3 = 6, falta somar 1.'], ['5', 'Substitua x = 3: 2 · 3 + 1.'], ['Não existe', 'Polinômios têm limite em todo ponto.']], ['Substitua: 2 · 3 + 1 = 7.']),
    mc('EASY', 'concept', 'limite-ideia', 'O que significa lim (x→a) f(x) = L?', 'f(x) fica tão perto de L quanto se queira quando x está perto de a', [['f(a) é obrigatoriamente igual a L', 'O limite não depende do valor em a.'], ['x fica perto de L', 'Quem se aproxima de L é f(x), não x.'], ['f(x) nunca atinge L', 'Pode atingir; o limite só fala da aproximação.']], ['O limite descreve a tendência de f(x) perto de a.']),
    mc('MEDIUM', 'direct', 'tabela', 'Com f(1,9) = 3,8; f(1,99) = 3,98; f(2,01) = 4,02 e f(2,1) = 4,2, qual é a melhor estimativa para lim (x→2) f(x)?', '4', [['3,98', 'Esse é um valor perto do limite, não o limite.'], ['2', '2 é para onde x vai.'], ['4,2', 'Use os valores mais próximos de 2.']], ['Pelos dois lados, f(x) se aproxima de 4.']),
    mc('MEDIUM', 'interpretation', 'grafico-buraco', 'Um gráfico tem uma bolinha aberta em (1, 3) e nenhum outro ponto em x = 1. O que se pode dizer?', 'O limite em 1 é 3, mas f(1) não está definida', [['f(1) = 3', 'A bolinha aberta indica que o ponto não pertence ao gráfico.'], ['O limite em 1 não existe', 'A curva se aproxima de 3 pelos dois lados.'], ['O limite em 1 é 0', 'Nada indica altura 0.']], ['Bolinha aberta: a função não assume aquele valor.', 'Mas a curva se aproxima de 3.']),
    mc('HARD', 'multi-step', 'simplificar', 'Quanto vale lim (x→5) (x² − 25)/(x − 5)?', '10', [['0', 'Dar 0/0 não significa que o limite é 0.'], ['5', '(x² − 25)/(x − 5) = x + 5, que vai a 10.'], ['Não existe', 'Após simplificar, o limite existe.']], ['x² − 25 = (x − 5)(x + 5).', 'Para x ≠ 5, a fração vale x + 5.', 'Limite: 5 + 5 = 10.']),
    mc('HARD', 'context', 'velocidade', 'A distância percorrida por um carro é d(t) = t² metros. A velocidade média entre 3 s e t é (t² − 9)/(t − 3). De que valor ela se aproxima quando t → 3?', '6 m/s', [['9 m/s', '9 é d(3), não a velocidade.'], ['3 m/s', '(t² − 9)/(t − 3) = t + 3 → 6.'], ['0 m/s', '0/0 é indeterminação, não zero.']], ['(t² − 9)/(t − 3) = t + 3.', 't → 3: 6 m/s.']),
  ],
});

const t02 = lesson(34, 2, {
  title: 'Cálculo de limites e indeterminações',
  objective: 'Calcular limites por substituição direta e resolver indeterminações 0/0 por fatoração e racionalização.',
  diagnostic: ['Fatore x² − 9.', '(x − 3)(x + 3)', 'Diferença de quadrados.'],
  intro: 'Para funções “bem comportadas” (polinômios, frações sem denominador zero), basta substituir. Quando a substituição dá 0/0, há uma indeterminação: o limite pode ser qualquer número, e é preciso reescrever a expressão antes.',
  concepts: [
    ['Substituição direta', 'Se f é polinômio, ou fração cujo denominador não zera em a, o limite é f(a).'],
    ['Propriedades', 'O limite da soma é a soma dos limites; o do produto é o produto; o do quociente é o quociente (se o limite do denominador não for zero).'],
    ['Indeterminação 0/0', 'Indica um fator comum (x − a) escondido no numerador e no denominador. Fatore e cancele.'],
    ['Racionalização', 'Com raízes, multiplique pelo conjugado: (√x − 2)(√x + 2) = x − 4.'],
  ],
  steps: [
    ['Substitua x = a.', 'Se der um número, esse é o limite.'],
    ['Se der 0/0, fatore ou racionalize.', 'Isso revela o fator (x − a).'],
    ['Cancele o fator comum e substitua de novo.', 'A expressão simplificada vale o mesmo perto de a.'],
  ],
  examples: [
    ['Fatoração', 'direct', 'Calcule lim (x→3) (x² − 9)/(x − 3).', ['Substituindo: 0/0.', '(x − 3)(x + 3)/(x − 3) = x + 3.', 'x → 3: 6.'], '6'],
    ['Racionalização', 'multi-step', 'Calcule lim (x→4) (√x − 2)/(x − 4).', ['Substituindo: 0/0.', 'x − 4 = (√x − 2)(√x + 2).', 'Fica 1/(√x + 2) → 1/4.'], '1/4'],
  ],
  mistakes: [
    ['Dizer que 0/0 = 0 ou 0/0 = 1.', '0/0 é indeterminação: simplifique antes.'],
    ['Cancelar termos de uma soma: (x² − 9)/(x − 3) = x² − 3.', 'Só se cancelam fatores; fatore primeiro.'],
    ['Racionalizar e esquecer de multiplicar o denominador.', 'Multiplique em cima e embaixo pelo conjugado.'],
  ],
  summary: ['Substitua primeiro.', '0/0: fatore ou racionalize e cancele (x − a).', 'Número/0 (com numerador não nulo): o limite tende a infinito ou não existe.'],
  checks: [['lim (x→1) (x² − 1)/(x − 1)?', '2']],
  links: [[1, 'Ideia de limite.'], ['m06.t04', 'Fatoração algébrica.'], [3, 'Limites laterais e no infinito.']],
  exercises: [
    mc('EASY', 'direct', 'substituicao', 'Quanto vale lim (x→2) (x³ − 3x + 1)?', '3', [['1', '8 − 6 + 1 = 3.'], ['−1', '2³ = 8, não 4.'], ['9', '3x = 6 é subtraído.']], ['2³ − 3 · 2 + 1 = 8 − 6 + 1 = 3.']),
    mc('EASY', 'concept', 'indeterminacao', 'Ao substituir x = a num limite, você obtém 0/0. O que isso significa?', 'É uma indeterminação: é preciso simplificar antes', [['O limite é 0', '0/0 não tem valor definido.'], ['O limite é 1', '0/0 não é 1.'], ['O limite não existe', 'Muitas vezes existe; é preciso investigar.']], ['0/0 pede fatoração ou racionalização.']),
    mc('MEDIUM', 'direct', 'fatoracao', 'Quanto vale lim (x→3) (x² − 9)/(x − 3)?', '6', [['0', 'Dar 0/0 não significa limite 0.'], ['3', 'Após cancelar, fica x + 3 = 6.'], ['9', '9 é x² em 3.']], ['(x − 3)(x + 3)/(x − 3) = x + 3 → 6.']),
    mc('MEDIUM', 'multi-step', 'fatoracao-trinomio', 'Quanto vale lim (x→2) (x² − 5x + 6)/(x − 2)?', '−1', [['1', '(x − 2)(x − 3)/(x − 2) = x − 3 → −1.'], ['6', '6 é o termo independente.'], ['0', '0/0 é indeterminação.']], ['x² − 5x + 6 = (x − 2)(x − 3).', 'Limite de x − 3 em 2: −1.']),
    mc('HARD', 'multi-step', 'racionalizacao', 'Quanto vale lim (x→4) (√x − 2)/(x − 4)?', '1/4', [['1/2', 'O resultado é 1/(√4 + 2) = 1/4.'], ['0', '0/0 é indeterminação.'], ['4', 'Racionalize: o fator que sobra é 1/(√x + 2).']], ['x − 4 = (√x − 2)(√x + 2).', 'Fica 1/(√x + 2).', 'x → 4: 1/4.']),
    mc('HARD', 'context', 'custo-medio', 'O custo médio de produção é C(x) = (x² − 100)/(x − 10) reais por peça, perto de x = 10 peças. De que valor ele se aproxima quando x → 10?', 'R$ 20', [['R$ 10', '(x − 10)(x + 10)/(x − 10) = x + 10 → 20.'], ['R$ 100', '100 é o termo constante.'], ['R$ 0', '0/0 não é zero.']], ['C(x) = x + 10 para x ≠ 10.', 'x → 10: R$ 20.']),
  ],
});

const t03 = lesson(34, 3, {
  title: 'Limites laterais e no infinito',
  objective: 'Calcular limites pela esquerda e pela direita, decidir se o limite existe e estudar limites quando x cresce sem parar.',
  diagnostic: ['Quanto vale 1/1 000 000?', '0,000001', 'Quanto maior o denominador, menor a fração.'],
  intro: 'Às vezes a função se aproxima de valores diferentes conforme x chega a a pela esquerda ou pela direita. E muitas vezes queremos saber o que acontece com f(x) quando x fica enorme: é o limite no infinito, que descreve o comportamento “a longo prazo”.',
  concepts: [
    ['Limites laterais', 'lim (x→a⁻) é pela esquerda (x < a); lim (x→a⁺) é pela direita (x > a).'],
    ['Existência', 'O limite em a existe se e somente se os dois limites laterais existem e são iguais.'],
    ['Limite infinito', 'Se f(x) cresce sem parar perto de a, escreve-se lim = +∞. Ex.: 1/x² quando x → 0.'],
    ['Limite no infinito', 'lim (x→∞) 1/x = 0. Em frações de polinômios, divida tudo pela maior potência de x do denominador.'],
    ['Regra dos graus', 'Para P(x)/Q(x) com x → ∞: grau de P menor → 0; graus iguais → razão dos coeficientes líderes; grau de P maior → ±∞.'],
  ],
  steps: [
    ['Para limites laterais, use a expressão válida de cada lado.', 'Funções por partes mudam de fórmula em a.'],
    ['Compare os dois lados.', 'Iguais: o limite existe; diferentes: não existe.'],
    ['No infinito, compare os graus ou divida pela maior potência.', 'Os termos de menor grau ficam desprezíveis.'],
  ],
  examples: [
    ['Função por partes', 'interpretation', 'f(x) = x + 1 se x < 2 e f(x) = 5 − x se x ≥ 2. O limite em 2 existe?', ['Esquerda: 2 + 1 = 3.', 'Direita: 5 − 2 = 3.', 'Os dois lados valem 3.'], 'Sim, vale 3'],
    ['No infinito', 'direct', 'Calcule lim (x→∞) (3x² + 1)/(x² − 4).', ['Graus iguais (2 e 2).', 'Razão dos coeficientes líderes: 3/1.'], '3'],
  ],
  mistakes: [
    ['Achar que ∞ é um número e fazer ∞ − ∞ = 0.', '∞ − ∞ é indeterminação.'],
    ['Concluir que o limite existe olhando só um lado.', 'Os dois laterais devem ser iguais.'],
    ['No infinito, dividir pelos termos de menor grau.', 'Os termos de maior grau é que mandam.'],
  ],
  summary: ['Laterais iguais → o limite existe.', 'lim (x→∞) 1/x = 0.', 'P/Q no infinito: compare os graus.'],
  checks: [['lim (x→∞) 5/x?', '0']],
  links: [[2, 'Cálculo de limites.'], ['m22.t01', 'Funções definidas por partes.'], [5, 'Assíntotas.']],
  exercises: [
    mc('EASY', 'direct', 'infinito-basico', 'Quanto vale lim (x→∞) 7/x?', '0', [['7', 'O denominador cresce: a fração encolhe.'], ['∞', 'O numerador é fixo e o denominador cresce.'], ['1', '7/x vai a 0.']], ['Quanto maior x, menor 7/x.']),
    mc('EASY', 'concept', 'laterais', 'Os limites laterais de f em 1 são 4 (pela esquerda) e 6 (pela direita). O limite de f em 1:', 'não existe', [['vale 5', 'Não se faz média dos laterais.'], ['vale 4', 'É preciso que os dois lados concordem.'], ['vale 6', 'É preciso que os dois lados concordem.']], ['Laterais diferentes → o limite não existe.']),
    mc('MEDIUM', 'direct', 'graus-iguais', 'Quanto vale lim (x→∞) (4x² − x)/(2x² + 3)?', '2', [['4', 'Divida 4 por 2.'], ['0', 'Os graus são iguais, não menor em cima.'], ['∞', 'Os graus são iguais.']], ['Graus iguais: 4/2 = 2.']),
    mc('MEDIUM', 'interpretation', 'partes', 'f(x) = 2x se x < 3 e f(x) = x + 4 se x ≥ 3. Quais são os limites laterais em 3?', 'esquerda 6, direita 7', [['esquerda 7, direita 6', 'Pela esquerda vale 2x; pela direita, x + 4.'], ['os dois valem 6', 'Pela direita: 3 + 4 = 7.'], ['os dois valem 7', 'Pela esquerda: 2 · 3 = 6.']], ['Esquerda: 2 · 3 = 6.', 'Direita: 3 + 4 = 7.']),
    mc('HARD', 'multi-step', 'grau-menor', 'Quanto vale lim (x→∞) (5x + 2)/(x² + 1)?', '0', [['5', 'O denominador tem grau maior.'], ['∞', 'Quem cresce mais rápido é o denominador.'], ['2', '2 é termo constante do numerador.']], ['Grau do numerador (1) menor que o do denominador (2).', 'Limite 0.']),
    mc('HARD', 'context', 'populacao', 'Uma população de peixes num lago segue P(t) = 800t/(t + 4), com t em anos. Para que valor a população tende a longo prazo?', '800 peixes', [['400 peixes', '400 é P(4); a longo prazo, t cresce muito e P(t) → 800.'], ['Cresce sem limite', 'Graus iguais: o limite é finito.'], ['0 peixes', 'Numerador e denominador crescem juntos.']], ['Graus iguais: 800/1.', 'P(t) → 800.']),
  ],
});

const t04 = lesson(34, 4, {
  title: 'Continuidade',
  objective: 'Reconhecer quando uma função é contínua num ponto, identificar tipos de descontinuidade e usar o teorema do valor intermediário.',
  diagnostic: ['Dá para desenhar o gráfico de y = x² sem tirar o lápis do papel?', 'Sim', 'A parábola não tem saltos nem buracos.'],
  intro: 'Intuitivamente, uma função é contínua se o gráfico pode ser desenhado sem tirar o lápis do papel. Com limites, isso vira uma condição precisa: o limite em a existe e é igual a f(a).',
  concepts: [
    ['Definição', 'f é contínua em a quando: (1) f(a) existe; (2) lim (x→a) f(x) existe; (3) os dois são iguais.'],
    ['Funções contínuas', 'Polinômios, exponenciais, seno e cosseno são contínuos em todos os reais; frações são contínuas onde o denominador não zera.'],
    ['Tipos de descontinuidade', 'Removível (um “buraco”: o limite existe, mas é diferente de f(a) ou f(a) não existe); salto (laterais diferentes); infinita (assíntota vertical).'],
    ['Teorema do valor intermediário', 'Se f é contínua em [a, b] e f(a) e f(b) têm sinais opostos, então f tem uma raiz entre a e b.'],
  ],
  steps: [
    ['Calcule f(a).', 'Primeira condição.'],
    ['Calcule o limite em a (laterais, se preciso).', 'Segunda condição.'],
    ['Compare os dois.', 'Iguais: contínua; diferentes: descontínua.'],
  ],
  examples: [
    ['Ajustar parâmetro', 'multi-step', 'Para que k a função f(x) = x² se x < 2 e f(x) = kx se x ≥ 2 é contínua em 2?', ['Esquerda: 2² = 4.', 'Direita e f(2): 2k.', '2k = 4 → k = 2.'], 'k = 2'],
    ['Raiz garantida', 'interpretation', 'f(x) = x³ − x − 1 tem uma raiz entre 1 e 2?', ['f(1) = −1 < 0.', 'f(2) = 5 > 0.', 'f é contínua: há raiz entre 1 e 2.'], 'Sim'],
  ],
  mistakes: [
    ['Achar que ter limite basta para ser contínua.', 'O limite também precisa ser igual a f(a).'],
    ['Usar o valor intermediário em função descontínua.', 'O teorema exige continuidade no intervalo todo.'],
    ['Achar que 1/x é descontínua em todos os pontos.', 'Só em x = 0, onde não está definida.'],
  ],
  summary: ['Contínua em a: f(a) = lim (x→a) f(x).', 'Descontinuidades: removível, salto ou infinita.', 'Sinais opostos + continuidade → existe raiz no meio.'],
  checks: [['Onde f(x) = 1/(x − 3) é descontínua?', 'x = 3']],
  links: [[3, 'Limites laterais.'], ['m10.t02', 'Zeros de funções.'], [5, 'Assíntotas e limites fundamentais.'], ['m35.t01', 'Derivadas.']],
  exercises: [
    mc('EASY', 'concept', 'definicao', 'Uma função é contínua em x = a quando:', 'f(a) existe e é igual ao limite de f(x) quando x → a', [['f(a) existe', 'Também é preciso que o limite exista e seja igual.'], ['o limite em a existe', 'O limite também precisa ser igual a f(a).'], ['f(a) = 0', 'O valor pode ser qualquer um.']], ['As três condições: f(a), limite, igualdade.']),
    mc('EASY', 'direct', 'ponto-descontinuidade', 'Em qual ponto f(x) = (x + 1)/(x − 4) é descontínua?', 'x = 4', [['x = −1', 'Em −1 o numerador zera; a função existe e vale 0.'], ['x = 0', 'Em 0 a função vale −1/4.'], ['Em nenhum', 'Em 4 o denominador zera.']], ['Denominador zero em x = 4.']),
    mc('MEDIUM', 'multi-step', 'parametro', 'Para que k a função f(x) = x² se x < 2 e f(x) = kx se x ≥ 2 é contínua em 2?', '2', [['4', '2k = 4 → k = 2.'], ['1', 'Com k = 1, à direita vale 2 e à esquerda 4.'], ['0', 'Com k = 0, à direita vale 0.']], ['Esquerda: 4.', 'Direita: 2k.', 'k = 2.']),
    mc('MEDIUM', 'interpretation', 'tipo', 'Uma função tem limite 3 em x = 1, mas f(1) = 5. Que tipo de descontinuidade é essa?', 'removível', [['salto', 'Salto exige laterais diferentes.'], ['infinita', 'O limite é finito (3).'], ['nenhuma, é contínua', 'O limite (3) difere de f(1) = 5.']], ['O limite existe; basta redefinir f(1) = 3.']),
    mc('HARD', 'multi-step', 'tvi', 'Para f(x) = x³ − 4x + 1, em qual destes intervalos o teorema do valor intermediário garante uma raiz?', 'entre 0 e 1', [['entre 3 e 4', 'f(3) = 16 e f(4) = 49: sem troca de sinal.'], ['entre 2 e 3', 'f(2) = 1 e f(3) = 16: sem troca de sinal.'], ['entre −1 e 0', 'f(−1) = 4 e f(0) = 1: sem troca de sinal.']], ['f(0) = 1 > 0.', 'f(1) = −2 < 0.', 'Troca de sinal: raiz entre 0 e 1.']),
    mc('HARD', 'context', 'tarifa', 'Uma tarifa de táxi é T(d) = 5 + 2d para d ≤ 10 km e T(d) = 3d − c para d > 10 km. Para que c a tarifa não “salta” em 10 km?', '5', [['25', '25 é o valor da tarifa em 10 km.'], ['0', 'Com c = 0, à direita vale 30.'], ['10', 'Com c = 10, à direita vale 20.']], ['Esquerda: 5 + 20 = 25.', 'Direita: 30 − c = 25.', 'c = 5.']),
  ],
});

const t05 = lesson(34, 5, {
  title: 'Assíntotas e limites fundamentais',
  objective: 'Encontrar assíntotas verticais e horizontais e usar os limites fundamentais de sen x/x e de (1 + 1/n)ⁿ.',
  diagnostic: ['O gráfico de y = 1/x cruza o eixo x?', 'Não', '1/x nunca vale 0.'],
  intro: 'Assíntotas são retas das quais o gráfico se aproxima sem nunca “descolar”. Elas aparecem nos limites infinitos e no infinito. Dois limites especiais aparecem em todo o Cálculo: sen x/x → 1 e (1 + 1/n)ⁿ → e.',
  concepts: [
    ['Assíntota vertical', 'x = a é assíntota vertical se f(x) → ±∞ quando x → a. Em frações, aparece onde o denominador zera e o numerador não.'],
    ['Assíntota horizontal', 'y = L é assíntota horizontal se f(x) → L quando x → +∞ ou −∞.'],
    ['Limite fundamental trigonométrico', 'lim (x→0) sen x/x = 1 (com x em radianos). Para x pequeno, sen x ≈ x.'],
    ['Número e', 'lim (n→∞) (1 + 1/n)ⁿ = e ≈ 2,718. É o limite dos juros compostos capitalizados continuamente.'],
  ],
  steps: [
    ['Assíntotas verticais: zeros do denominador que não zeram o numerador.', 'Ali a função explode.'],
    ['Assíntotas horizontais: calcule o limite no infinito.', 'Se for finito, é a altura da assíntota.'],
    ['Limites com seno: reescreva para aparecer sen u/u.', 'Use que ele tende a 1.'],
  ],
  examples: [
    ['Assíntotas', 'direct', 'Ache as assíntotas de f(x) = (2x + 1)/(x − 3).', ['Denominador zera em 3 (numerador vale 7): vertical x = 3.', 'Graus iguais: 2/1 = 2: horizontal y = 2.'], 'x = 3 e y = 2'],
    ['Seno', 'multi-step', 'Calcule lim (x→0) sen(5x)/x.', ['Reescreva: 5 · sen(5x)/(5x).', 'sen(5x)/(5x) → 1.', 'Resultado: 5.'], '5'],
  ],
  mistakes: [
    ['Colocar assíntota vertical onde numerador e denominador zeram juntos.', 'Aí pode ser só um buraco: simplifique antes.'],
    ['Usar sen x/x → 1 com x em graus.', 'O resultado vale com x em radianos.'],
    ['Achar que (1 + 1/n)ⁿ → 1 porque 1 + 1/n → 1.', 'A base vai a 1, mas o expoente cresce: o limite é e.'],
  ],
  summary: ['Vertical: denominador zero, numerador não.', 'Horizontal: limite finito no infinito.', 'sen x/x → 1; (1 + 1/n)ⁿ → e.'],
  checks: [['Assíntota horizontal de y = 3 + 1/x?', 'y = 3']],
  links: [[3, 'Limites no infinito.'], ['m11.t08', 'Juros e crescimento exponencial.'], ['m15.t07', 'Radianos.']],
  exercises: [
    mc('EASY', 'direct', 'vertical', 'Qual é a assíntota vertical de f(x) = 4/(x + 2)?', 'x = −2', [['x = 2', 'O denominador zera em x = −2.'], ['y = 4', '4 é o numerador.'], ['y = 0', 'Essa é a assíntota horizontal.']], ['x + 2 = 0 → x = −2.']),
    mc('EASY', 'concept', 'fundamental', 'Quanto vale lim (x→0) sen x/x, com x em radianos?', '1', [['0', 'Embora sen 0 = 0, a razão tende a 1.'], ['Não existe', 'O limite existe e vale 1.'], ['∞', 'sen x ≈ x perto de 0.']], ['Limite fundamental: 1.']),
    mc('MEDIUM', 'direct', 'horizontal', 'Qual é a assíntota horizontal de f(x) = (6x − 1)/(2x + 5)?', 'y = 3', [['y = 6', 'Divida 6 por 2.'], ['x = −5/2', 'Essa é a vertical.'], ['y = −1/5', 'Use os coeficientes líderes.']], ['Graus iguais: 6/2 = 3.']),
    mc('MEDIUM', 'multi-step', 'seno', 'Quanto vale lim (x→0) sen(3x)/x?', '3', [['1/3', '3 · sen(3x)/(3x) → 3.'], ['1', 'Ajuste o denominador: aparece o fator 3.'], ['0', 'A razão não vai a 0.']], ['sen(3x)/x = 3 · sen(3x)/(3x).', '→ 3 · 1 = 3.']),
    mc('HARD', 'interpretation', 'buraco', 'f(x) = (x² − 1)/(x − 1). A reta x = 1 é assíntota vertical?', 'Não; em x = 1 há só um buraco (o limite vale 2)', [['Sim, porque o denominador zera em 1', 'O numerador também zera: simplifica para x + 1.'], ['Sim, e f → ∞ em 1', 'f(x) = x + 1 perto de 1, que vai a 2.'], ['Não, porque f(1) = 2', 'f(1) não está definida.']], ['(x² − 1)/(x − 1) = x + 1 para x ≠ 1.', 'Limite 2: descontinuidade removível.']),
    mc('HARD', 'context', 'numero-e', 'R$ 1 000 aplicados a 100% ao ano, com juros capitalizados “continuamente”, viram R$ 1 000 · e em 1 ano. Qual é esse valor, aproximadamente?', 'R$ 2 718', [['R$ 2 000', 'Isso seria capitalização anual simples.'], ['R$ 2 500', '(1 + 1/2)² = 2,25; o limite é e ≈ 2,718.'], ['R$ 1 000', 'Os juros fazem o valor crescer.']], ['(1 + 1/n)ⁿ → e ≈ 2,718.', '1 000 · 2,718 ≈ 2 718.']),
  ],
});

export const M34_LESSONS = byId([t01, t02, t03, t04, t05]);
