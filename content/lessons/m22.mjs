// Módulo 22 · Funções e modelagem
import {lesson, mc, byId} from './authoring.mjs';

const t02 = lesson(22, 2, {
  title: 'Valor absoluto e módulo',
  objective: 'Entender o módulo como distância até zero e resolver equações e inequações modulares simples.',
  diagnostic: ['Qual a distância de −5 até 0 na reta?', '5', '|−5| = 5.'],
  intro: 'O módulo |x| é a distância de x até zero: nunca é negativo. |x − a| é a distância entre x e a. Essa ideia resolve equações e inequações modulares e aparece em erros, tolerâncias e distâncias.',
  concepts: [['O que é', 'O módulo |x| é o número sem o sinal: |5| = 5 e |−5| = 5. Em termos formais: se x é positivo ou zero, |x| = x; se é negativo, |x| = −x (que dá positivo).'], ['Distância', '|x − a| é a distância entre x e a na reta. |x − 3| = 2 quer dizer “x está a 2 casas do 3”: x = 1 ou x = 5.'], ['Equação', '|x| = k (com k positivo) tem duas respostas: x = k ou x = −k.'], ['Inequação', '|x| < k: x está perto do zero, entre −k e k. |x| > k: x está longe, menor que −k ou maior que k.'], ['Gráfico', 'y = |x| tem forma de V, com a ponta na origem.']],
  steps: [
    ['Isole o módulo.', 'Ex.: |x − 3| = 5.'],
    ['Abra em dois casos: positivo e negativo.', 'x − 3 = 5 ou x − 3 = −5.'],
    ['Resolva cada caso e confira.', 'x = 8 ou x = −2.'],
  ],
  examples: [
    ['Equação', 'direct', 'Resolva |x − 3| = 5.', ['x − 3 = 5 → x = 8.', 'x − 3 = −5 → x = −2.'], 'x = 8 ou x = −2'],
    ['Tolerância', 'context', 'Uma peça deve medir 50 mm com tolerância de 0,2 mm: |x − 50| ≤ 0,2. Que medidas são aceitas?', ['−0,2 ≤ x − 50 ≤ 0,2.', '49,8 ≤ x ≤ 50,2.'], 'de 49,8 a 50,2 mm'],
  ],
  mistakes: [
    ['Achar que |−x| é sempre negativo.', 'Módulo nunca é negativo.'],
    ['Esquecer o caso negativo.', '|x| = 4 tem duas soluções.'],
    ['Resolver |x| = −3.', 'Não há solução: módulo não é negativo.'],
  ],
  summary: ['|x|: distância até 0.', '|x| = k: x = ±k.', '|x| < k: −k < x < k.'],
  checks: [['Soluções de |x| = 7?', '7 e −7']],
  links: [['m01.t14', 'Reta numérica.'], ['m09.t04', 'Zero da função.'], [1, 'Funções por partes.']],
  exercises: [
    mc('EASY', 'direct', 'modulo', 'Quanto vale |−8| + |3|?', '11', [['−5', 'Módulos são sempre positivos: 8 + 3.'], ['5', '|−8| = 8, não −8.'], ['−11', 'Módulo nunca é negativo.']], ['8 + 3 = 11.']),
    mc('EASY', 'concept', 'modulo-distancia', '|x − 2| representa:', 'a distância entre x e 2 na reta', [['o dobro de x', 'Não há multiplicação.'], ['x menos 2, sempre', 'Se x < 2, x − 2 é negativo e o módulo o torna positivo.'], ['a distância entre x e −2', 'Essa seria |x + 2|.']], ['|x − a| = distância entre x e a.']),
    mc('MEDIUM', 'direct', 'equacao-modular', 'Quais são as soluções de |x + 1| = 4?', 'x = 3 ou x = −5', [['x = 3', 'Falta o caso x + 1 = −4.'], ['x = 5 ou x = −3', 'x + 1 = 4 dá x = 3.'], ['Não há solução', '4 é positivo: há duas soluções.']], ['x + 1 = 4 → x = 3.', 'x + 1 = −4 → x = −5.']),
    mc('MEDIUM', 'interpretation', 'inequacao-modular', 'Quais valores satisfazem |x| < 3?', '−3 < x < 3', [['x < 3', 'x = −10 tem |x| = 10 > 3.'], ['x < −3 ou x > 3', 'Isso é |x| > 3.'], ['x = 3 ou x = −3', 'Esses dão |x| = 3, não menor.']], ['Distância até 0 menor que 3.']),
    mc('HARD', 'multi-step', 'inequacao-deslocada', 'Qual o conjunto solução de |2x − 4| ≤ 6?', '−1 ≤ x ≤ 5', [['−5 ≤ x ≤ 1', 'Some 4 antes de dividir: −2 ≤ 2x ≤ 10.'], ['x ≤ 5', 'Falta o limite inferior.'], ['1 ≤ x ≤ 5', '−6 ≤ 2x − 4 → x ≥ −1.']], ['−6 ≤ 2x − 4 ≤ 6.', '−2 ≤ 2x ≤ 10.', '−1 ≤ x ≤ 5.']),
    mc('HARD', 'context', 'tolerancia', 'Um termômetro aceita temperatura T com |T − 37| ≤ 0,5. Qual leitura está FORA do aceito?', '37,6 °C', [['36,5 °C', '|36,5 − 37| = 0,5: aceito.'], ['37,0 °C', 'Distância 0: aceito.'], ['37,4 °C', 'Distância 0,4: aceito.']], ['|37,6 − 37| = 0,6 > 0,5.']),
  ],
});

const t01 = lesson(22, 1, {
  title: 'Funções definidas por partes',
  objective: 'Ler, calcular e montar funções com regras diferentes em intervalos diferentes, como tarifas e impostos por faixa.',
  diagnostic: ['Um estacionamento cobra R$ 10 pela 1ª hora e R$ 4 por hora adicional. Quanto custa ficar 3 horas?', 'R$ 18', '10 + 2·4.'],
  intro: 'Muitas regras do dia a dia mudam conforme a faixa: tarifa de água, frete, imposto de renda, estacionamento. Funções definidas por partes usam uma fórmula para cada intervalo do domínio.',
  concepts: [['O que é', 'É uma função com regras diferentes para faixas diferentes de x. Ex.: conta de luz que cobra um preço até 100 kWh e outro preço acima disso.'], ['Como calcular', 'Primeiro veja em qual faixa o x está. Depois use só a regra daquela faixa.'], ['Gráfico', 'É feito de pedaços de gráficos. Na troca de faixa pode haver um “degrau” (salto).']],
  steps: [
    ['Identifique os intervalos e suas regras.', 'Leia as condições.'],
    ['Localize o x pedido.', 'Atenção aos sinais ≤ e <.'],
    ['Aplique a regra certa.', 'Só a do intervalo de x.'],
  ],
  examples: [
    ['Cálculo', 'direct', 'f(x) = 2x se x < 3; f(x) = x + 4 se x ≥ 3. Calcule f(1) e f(5).', ['f(1) = 2.', 'f(5) = 9.'], 'f(1) = 2; f(5) = 9'],
    ['Tarifa', 'context', 'Água: R$ 3 por m³ até 10 m³; acima disso, R$ 5 por m³ excedente. Conta para 14 m³?', ['10·3 = 30.', '4·5 = 20.', 'Total: 50.'], 'R$ 50'],
  ],
  mistakes: [
    ['Aplicar a tarifa mais alta a todo o consumo.', 'Em faixas progressivas, só o excedente paga mais.'],
    ['Confundir ≤ e < na fronteira.', 'Veja em qual regra o ponto de fronteira entra.'],
    ['Usar a regra errada.', 'Localize o x primeiro.'],
  ],
  summary: ['Uma regra por intervalo.', 'Localize x antes de calcular.', 'Faixas progressivas: só o excedente muda.'],
  checks: [['f(x) = x² se x < 0; 3 se x ≥ 0. f(−2)?', '4']],
  links: [['m09.t08', 'Tarifas na função afim.'], [2, 'Módulo é uma função por partes.'], [3, 'Gráficos e fórmulas.']],
  exercises: [
    mc('EASY', 'direct', 'por-partes', 'f(x) = x + 1 se x < 2; f(x) = 3x se x ≥ 2. Quanto vale f(4)?', '12', [['5', '4 ≥ 2: use 3x.'], ['7', 'Não se somam as regras.'], ['8', '3·4 = 12.']], ['4 ≥ 2 → f(4) = 3·4 = 12.']),
    mc('EASY', 'concept', 'por-partes-conceito', 'Numa função definida por partes, para calcular f(x) é preciso primeiro:', 'descobrir em qual intervalo está x', [['somar todas as regras', 'Usa-se só uma regra.'], ['usar sempre a primeira regra', 'Depende do intervalo.'], ['fazer a média das regras', 'Usa-se a regra do intervalo de x.']], ['Localize x.']),
    mc('MEDIUM', 'direct', 'fronteira', 'f(x) = 5 − x se x ≤ 1; f(x) = 2x se x > 1. Quanto vale f(1)?', '4', [['2', 'x = 1 entra na primeira regra (≤).'], ['6', '6 = 4 + 2 soma as regras.'], ['5', '5 − 1 = 4.']], ['1 ≤ 1 → f(1) = 5 − 1 = 4.']),
    mc('MEDIUM', 'interpretation', 'estacionamento', 'Um estacionamento cobra R$ 12 pelas 2 primeiras horas e R$ 5 por hora adicional. Quanto paga quem fica 5 horas?', 'R$ 27', [['R$ 25', '5·5 ignora a regra das 2 primeiras horas.'], ['R$ 37', 'São 3 horas adicionais, não 5.'], ['R$ 22', '12 + 3·5 = 27.']], ['2 primeiras: 12.', '3 adicionais: 15.', 'Total: 27.']),
    mc('HARD', 'multi-step', 'faixas-progressivas', 'Energia: R$ 0,50 por kWh até 100 kWh; R$ 0,80 por kWh de 100 a 200; R$ 1,00 acima de 200. Conta para 250 kWh?', 'R$ 180', [['R$ 250', 'Só o que passa de 200 paga R$ 1,00.'], ['R$ 200', '0,80·250 aplica uma faixa a tudo.'], ['R$ 130', 'Falta a terceira faixa: 50·1,00.']], ['100·0,50 = 50.', '100·0,80 = 80.', '50·1,00 = 50.', 'Total: 180.']),
    mc('HARD', 'context', 'montar-funcao', 'Um frete custa R$ 20 fixos para até 5 kg e R$ 3 por kg que passar de 5 kg. Qual a lei para x > 5 kg?', 'f(x) = 20 + 3(x − 5)', [['f(x) = 20 + 3x', 'Só os kg acima de 5 pagam R$ 3.'], ['f(x) = 3x', 'Falta o valor fixo.'], ['f(x) = 23x', 'Não se juntam fixo e taxa.']], ['Fixo: 20.', 'Excedente: x − 5, a R$ 3.']),
  ],
});

const t03 = lesson(22, 3, {
  title: 'Relação entre gráficos e fórmulas',
  objective: 'Reconhecer o tipo de função pelo gráfico e prever o efeito de mudanças na fórmula (deslocamentos, reflexões e esticamentos).',
  diagnostic: ['O gráfico de y = x² + 3 fica acima ou abaixo de y = x²?', 'Acima', 'Soma 3 a todos os valores.'],
  intro: 'Saber ler um gráfico e ligar à fórmula é essencial para modelar. Pequenas mudanças na fórmula movem o gráfico de formas previsíveis.',
  concepts: [['Reconhecer a forma', 'Reta: função afim. Parábola: quadrática. Curva que sobe cada vez mais rápido: exponencial. Formato de V: módulo.'], ['Subir e descer', 'Somar k na saída, f(x) + k, sobe o gráfico k casas; subtrair desce.'], ['Ir para os lados', 'Trocar x por (x − h) empurra o gráfico h casas para a direita; (x + h), para a esquerda.'], ['Espelhar e esticar', '−f(x) vira o gráfico de cabeça para baixo (espelha no eixo x). a · f(x) estica o gráfico na vertical se a > 1 e achata se a estiver entre 0 e 1.']],
  steps: [
    ['Identifique a forma básica.', 'Que família de função é.'],
    ['Veja os deslocamentos pelo vértice ou por pontos marcantes.', 'Revela h e k.'],
    ['Confira com um ponto do gráfico.', 'Valida a fórmula.'],
  ],
  examples: [
    ['Deslocamento', 'direct', 'O vértice de y = (x − 2)² + 1 fica onde?', ['Direita 2, acima 1.'], '(2, 1)'],
    ['Identificar', 'interpretation', 'Um gráfico passa por (0, 1), (1, 2), (2, 4), (3, 8). Que função é?', ['Cada passo dobra.', 'y = 2ˣ.'], 'y = 2ˣ'],
  ],
  mistakes: [
    ['Achar que f(x − 2) vai para a esquerda.', 'Vai para a direita.'],
    ['Confundir −f(x) com f(−x).', '−f(x) espelha no eixo x; f(−x) no eixo y.'],
    ['Chamar qualquer curva crescente de exponencial.', 'Confira se as razões são constantes.'],
  ],
  summary: ['+k sobe; −k desce.', 'f(x − h): direita h.', '−f(x): espelho no eixo x.'],
  checks: [['Vértice de y = (x + 3)² − 2?', '(−3, −2)']],
  links: [['m10.t05', 'Deslocamentos da parábola.'], [1, 'Funções por partes.'], [7, 'Linear × exponencial.']],
  exercises: [
    mc('EASY', 'direct', 'deslocamento-vertical', 'O gráfico de y = x² − 4 é o de y = x²:', 'deslocado 4 unidades para baixo', [['deslocado 4 unidades para cima', 'Subtrair 4 desce o gráfico.'], ['deslocado 4 unidades para a direita', 'Isso seria (x − 4)².'], ['espelhado no eixo x', 'Isso seria −x².']], ['−4 fora: desce 4.']),
    mc('EASY', 'concept', 'forma-grafico', 'Um gráfico em forma de reta corresponde a uma função:', 'afim', [['quadrática', 'Quadrática é parábola.'], ['exponencial', 'Exponencial é curva.'], ['modular', 'Módulo tem forma de V.']], ['Reta: afim.']),
    mc('MEDIUM', 'direct', 'vertice-deslocado', 'Qual o vértice de y = (x − 5)² + 3?', '(5, 3)', [['(−5, 3)', 'x − 5 desloca para a direita.'], ['(5, −3)', '+3 sobe.'], ['(3, 5)', 'A ordem é (h, k).']], ['h = 5; k = 3.']),
    mc('MEDIUM', 'interpretation', 'identificar-funcao', 'Uma tabela tem x = 0, 1, 2, 3 e y = 3, 6, 12, 24. Que fórmula a descreve?', 'y = 3·2ˣ', [['y = 3x + 3', 'As diferenças (3, 6, 12) não são constantes.'], ['y = 3x²', 'Para x = 0, daria 0, não 3.'], ['y = 2·3ˣ', 'Para x = 0, daria 2, não 3.']], ['Razão constante 2 e valor inicial 3.']),
    mc('HARD', 'multi-step', 'formula-de-grafico', 'Uma parábola tem vértice (1, −4) e passa por (3, 0). Qual a fórmula?', 'y = (x − 1)² − 4', [['y = (x + 1)² − 4', 'Vértice em x = 1: (x − 1).'], ['y = 2(x − 1)² − 4', 'Em x = 3, daria 4, não 0.'], ['y = (x − 1)² + 4', 'O vértice está em y = −4.']], ['y = a(x − 1)² − 4.', 'Em (3, 0): 4a − 4 = 0 → a = 1.']),
    mc('HARD', 'context', 'reflexao', 'O lucro de uma empresa é L(x). Se os custos dobrarem e virarem prejuízo exatamente simétrico, a nova função é −L(x). O que acontece com o gráfico?', 'É espelhado em relação ao eixo x', [['É espelhado em relação ao eixo y', 'Isso seria L(−x).'], ['Desloca-se para baixo', 'Deslocar seria L(x) − k.'], ['Não muda', 'Todos os valores trocam de sinal.']], ['−L(x): troca o sinal de y.']),
  ],
});

const t07 = lesson(22, 7, {
  title: 'Comparação de crescimento linear e exponencial',
  objective: 'Distinguir crescimento linear (soma constante) de exponencial (multiplicação constante) e prever qual supera o outro.',
  diagnostic: ['Ganhar R$ 100 por dia ou começar com R$ 1 e dobrar todo dia: qual é maior no 20º dia?', 'Dobrar', '2¹⁹ passa de 500 mil.'],
  intro: 'No crescimento linear, soma-se sempre a mesma quantidade; no exponencial, multiplica-se pelo mesmo fator. No começo o linear pode ganhar, mas o exponencial sempre acaba ultrapassando.',
  concepts: [['Linear', 'Soma sempre o mesmo valor a cada passo: f(n) = a + b · n. As diferenças entre termos seguidos são iguais.'], ['Exponencial', 'Multiplica sempre pelo mesmo fator a cada passo: f(n) = a · qⁿ. As divisões entre termos seguidos são iguais.'], ['Teste na tabela', 'Diferenças iguais → linear. Divisões (razões) iguais → exponencial. No longo prazo, a exponencial (com q > 1) sempre passa a linear.']],
  steps: [
    ['Calcule diferenças e razões entre termos seguidos.', 'Identifica o tipo.'],
    ['Escreva a fórmula.', 'Linear ou exponencial.'],
    ['Compare em vários pontos (ou resolva a desigualdade).', 'Descobre quando um supera o outro.'],
  ],
  examples: [
    ['Tabela', 'direct', 'Tabela: 5, 10, 20, 40. Linear ou exponencial?', ['Razões: 2, 2, 2.'], 'Exponencial'],
    ['Ultrapassagem', 'interpretation', 'A: 100 + 50n. B: 10·2ⁿ. A partir de que n B supera A?', ['n = 5: A = 350; B = 320.', 'n = 6: A = 400; B = 640.'], 'n = 6'],
  ],
  mistakes: [
    ['Achar que linear sempre vence por começar maior.', 'O exponencial acaba ultrapassando.'],
    ['Classificar pelo começo do gráfico.', 'Use diferenças e razões.'],
    ['Confundir crescer 10% ao mês com crescer 10 unidades.', 'Porcentagem constante é exponencial.'],
  ],
  summary: ['Linear: soma constante.', 'Exponencial: multiplicação constante.', 'O exponencial sempre ultrapassa.'],
  checks: [['3, 6, 9, 12 é linear ou exponencial?', 'Linear']],
  links: [['m09.t06', 'Taxa constante.'], ['m11.t02', 'Função exponencial.'], [6, 'Modelos não lineares.']],
  exercises: [
    mc('EASY', 'direct', 'identificar-tabela', 'A sequência 7, 14, 28, 56 representa crescimento:', 'exponencial', [['linear', 'As diferenças (7, 14, 28) não são constantes.'], ['constante', 'Os valores mudam.'], ['decrescente', 'Os valores aumentam.']], ['Razão constante 2.']),
    mc('EASY', 'concept', 'linear-conceito', 'No crescimento linear, a cada período:', 'soma-se sempre a mesma quantidade', [['multiplica-se pelo mesmo fator', 'Isso é exponencial.'], ['o valor dobra', 'Dobrar é exponencial.'], ['a variação aumenta', 'A variação é constante.']], ['Diferença constante.']),
    mc('MEDIUM', 'interpretation', 'porcentagem-exponencial', 'Uma cidade cresce 3% ao ano. Esse crescimento é:', 'exponencial, porque a população é multiplicada por 1,03 a cada ano', [['linear, porque 3% é sempre igual', 'A quantidade somada cresce a cada ano.'], ['linear, porque soma 3 pessoas por ano', '3% não é 3 pessoas.'], ['constante', 'A população aumenta.']], ['Fator constante 1,03: exponencial.']),
    mc('MEDIUM', 'direct', 'comparar-valores', 'A recebe 100 + 20n reais; B recebe 5·2ⁿ reais. Quanto cada um recebe em n = 5?', 'A: R$ 200; B: R$ 160', [['A: R$ 200; B: R$ 320', '5·2⁵ = 5·32 = 160.'], ['A: R$ 120; B: R$ 160', '100 + 20·5 = 200.'], ['A: R$ 200; B: R$ 50', '5·2⁵ não é 5·10.']], ['A: 100 + 100 = 200.', 'B: 5·32 = 160.']),
    mc('HARD', 'multi-step', 'ultrapassagem', 'A: 100 + 20n. B: 5·2ⁿ. Para qual menor n inteiro B supera A?', 'n = 6', [['n = 5', 'Em n = 5, A = 200 > B = 160.'], ['n = 7', 'Em n = 6 já ocorre: B = 320 > A = 220.'], ['n = 4', 'Em n = 4, A = 180 > B = 80.']], ['n = 5: 200 × 160.', 'n = 6: 220 × 320.']),
    mc('HARD', 'context', 'proposta-salario', 'Proposta 1: R$ 3 000 por mês com aumento de R$ 200 por ano. Proposta 2: R$ 3 000 com aumento de 6% ao ano. No 10º ano (após 9 aumentos), qual paga mais?', 'A proposta 2, cerca de R$ 5 068 contra R$ 4 800', [['A proposta 1, com R$ 4 800', '3 000·1,06⁹ ≈ 5 068.'], ['São iguais', '4 800 ≠ 5 068.'], ['A proposta 2, com R$ 4 620', '3 000 + 9·180 = 4 620 é linear; 6% composto dá ≈ 5 068.']], ['1: 3 000 + 9·200 = 4 800.', '2: 3 000·1,06⁹ ≈ 5 068.']),
  ],
});

const t06 = lesson(22, 6, {
  title: 'Modelos não lineares',
  objective: 'Escolher e usar modelos quadráticos, exponenciais, de proporção inversa e de raiz para descrever situações reais.',
  diagnostic: ['Dobrando a velocidade, o tempo de uma viagem fica como?', 'Pela metade', 'Tempo e velocidade são inversamente proporcionais.'],
  intro: 'Nem tudo cresce em linha reta. Área cresce com o quadrado do lado; populações crescem exponencialmente; tempo de viagem cai com a velocidade. Escolher o modelo certo é o coração da modelagem.',
  concepts: [['Quadrático', 'y = ax² + bx + c. Aparece em áreas, trajetórias e lucros que têm um valor máximo.'], ['Exponencial', 'y = a · qˣ. Aparece em juros, populações e decaimento.'], ['Inversamente proporcional', 'y = k ÷ x: a multiplicação x · y é sempre a mesma. Ex.: velocidade e tempo de uma viagem.'], ['Raiz', 'y = a√x: cresce, mas cada vez mais devagar.']],
  steps: [
    ['Observe o padrão dos dados ou a natureza do fenômeno.', 'Sugere o modelo.'],
    ['Teste: diferenças segundas constantes (quadrático), razões constantes (exponencial), produto constante (inverso).', 'Confirma o modelo.'],
    ['Ache os parâmetros com pontos conhecidos.', 'Monta a fórmula.'],
  ],
  examples: [
    ['Inverso', 'direct', '4 pintores fazem um muro em 6 dias. Quantos dias levariam 8?', ['Produto constante: 24.', '24/8 = 3.'], '3 dias'],
    ['Quadrático', 'interpretation', 'Tabela: x = 0, 1, 2, 3; y = 1, 3, 9, 19. Que modelo?', ['Diferenças: 2, 6, 10.', 'Segundas diferenças: 4, 4.', 'Quadrático.'], 'Quadrático'],
  ],
  mistakes: [
    ['Usar modelo linear para tudo.', 'Teste diferenças e razões.'],
    ['Achar que inversamente proporcional é "subtrair".', 'É dividir: x·y constante.'],
    ['Extrapolar um modelo para valores sem sentido.', 'Modelos valem num intervalo.'],
  ],
  summary: ['Quadrático: segundas diferenças constantes.', 'Exponencial: razões constantes.', 'Inverso: produto constante.'],
  checks: [['x·y = 36. Se x = 9, y?', '4']],
  links: [[7, 'Linear × exponencial.'], ['m10.t01', 'Parábolas.'], ['m02.t02', 'Proporcionalidade inversa.']],
  exercises: [
    mc('EASY', 'direct', 'inversa', '6 torneiras enchem um tanque em 4 horas. Quantas horas levariam 3 torneiras iguais?', '8', [['2', 'Menos torneiras: mais tempo.'], ['4,5', 'Produto constante: 24/3.'], ['12', '6·4 = 24; 24/3 = 8.']], ['6·4 = 24.', '24/3 = 8.']),
    mc('EASY', 'concept', 'modelo-area', 'A área de um quadrado em função do lado segue um modelo:', 'quadrático', [['linear', 'Dobrando o lado, a área quadruplica.'], ['exponencial', 'Não há multiplicação por um fator a cada passo.'], ['de proporção inversa', 'Área e lado crescem juntos.']], ['A = ℓ².']),
    mc('MEDIUM', 'interpretation', 'segundas-diferencas', 'Uma tabela tem y = 2, 5, 10, 17, 26 para x = 0, 1, 2, 3, 4. Que modelo a descreve?', 'Quadrático: y = x² + 2', [['Linear: y = 3x + 2', 'As diferenças 3, 5, 7, 9 não são constantes.'], ['Exponencial: y = 2·2ˣ', 'Em x = 2, daria 8, não 10.'], ['Inverso: y = 2/x', 'Os valores crescem.']], ['Segundas diferenças constantes (2).', 'y = x² + 2 confere.']),
    mc('MEDIUM', 'direct', 'decaimento', 'Um remédio perde metade da quantidade no sangue a cada 4 horas. De 200 mg, quanto resta após 12 horas?', '25 mg', [['50 mg', '50 mg é após 8 horas.'], ['0 mg', 'Decaimento exponencial nunca zera de uma vez.'], ['100 mg', '100 mg é após 4 horas.']], ['12 h = 3 meias-vidas.', '200·(1/2)³ = 25.']),
    mc('HARD', 'multi-step', 'modelo-inverso', 'Uma viagem leva 3 h a 80 km/h. Em quanto tempo, a 120 km/h?', '2 h', [['4,5 h', 'Mais velocidade, menos tempo.'], ['1 h', 'Distância 240 km; 240/120 = 2.'], ['2,5 h', 'O produto v·t = 240 é constante.']], ['d = 80·3 = 240 km.', 't = 240/120 = 2 h.']),
    mc('HARD', 'context', 'modelo-raiz', 'O alcance da visão até o horizonte é aproximadamente d = 3,6√h (d em km, h em metros). Para quadruplicar o alcance, a altura deve ser multiplicada por:', '16', [['4', 'd ∝ √h: para 4× em d, h aumenta 4² = 16.'], ['2', '√4 = 2 apenas dobra o alcance.'], ['8', '4² = 16.']], ['4d = 3,6√(kh) → √k = 4.', 'k = 16.']),
  ],
});

const t05 = lesson(22, 5, {
  title: 'Composição de modelos',
  objective: 'Encadear modelos com composição de funções, f(g(x)), e interpretar a função composta.',
  diagnostic: ['Uma fábrica produz 10 peças por hora e cada peça dá R$ 3 de lucro. Quanto lucra em 2 horas?', 'R$ 60', '20 peças·3.'],
  intro: 'Muitas situações têm etapas: o tempo define a produção, e a produção define o custo. Compor funções liga essas etapas numa só fórmula: a saída de uma vira a entrada da outra.',
  concepts: [['Uma depois da outra', 'f(g(x)) quer dizer: aplique g primeiro e, no resultado, aplique f. Ex.: g converte horas em km rodados e f converte km em litros de combustível.'], ['A ordem importa', 'Em geral, f(g(x)) é diferente de g(f(x)).'], ['As unidades precisam combinar', 'O que sai de g precisa ser do tipo que f recebe (se f recebe km, g precisa entregar km).']],
  steps: [
    ['Calcule a função de dentro, g(x).', 'Primeira etapa.'],
    ['Use o resultado como entrada de f.', 'Segunda etapa.'],
    ['Para a fórmula, substitua g(x) no lugar de x em f.', 'Função composta.'],
  ],
  examples: [
    ['Numérico', 'direct', 'f(x) = 2x + 1 e g(x) = x². Calcule f(g(3)) e g(f(3)).', ['g(3) = 9 → f(9) = 19.', 'f(3) = 7 → g(7) = 49.'], '19 e 49'],
    ['Produção', 'context', 'Produção: p(t) = 50t peças em t horas. Custo: C(p) = 200 + 4p. Custo em função do tempo?', ['C(p(t)) = 200 + 4·50t.', '= 200 + 200t.'], 'C(t) = 200 + 200t'],
  ],
  mistakes: [
    ['Fazer f primeiro em f(g(x)).', 'Comece pela função de dentro.'],
    ['Multiplicar f(x)·g(x).', 'Composição não é produto.'],
    ['Achar que a ordem não importa.', 'f(g(x)) ≠ g(f(x)) em geral.'],
  ],
  summary: ['f(g(x)): g primeiro.', 'Ordem importa.', 'Encadeia etapas de um modelo.'],
  checks: [['f(x) = x + 5; g(x) = 3x. f(g(2))?', '11']],
  links: [['m08.t09', 'Composição e inversa.'], [6, 'Modelos não lineares.'], [4, 'Otimização.']],
  exercises: [
    mc('EASY', 'direct', 'composicao', 'f(x) = x + 4 e g(x) = 2x. Quanto vale f(g(3))?', '10', [['14', '14 = g(f(3)): a ordem foi invertida.'], ['7', 'Calcule g(3) = 6 primeiro.'], ['24', 'Composição não é produto.']], ['g(3) = 6.', 'f(6) = 10.']),
    mc('EASY', 'concept', 'composicao-ordem', 'Em f(g(x)), qual função é aplicada primeiro?', 'g', [['f', 'f é aplicada ao resultado de g.'], ['As duas ao mesmo tempo', 'Há uma ordem.'], ['A que tiver a fórmula maior', 'A ordem é dada pela escrita.']], ['Primeiro a de dentro.']),
    mc('MEDIUM', 'direct', 'composicao-formula', 'f(x) = x² e g(x) = x − 1. Qual a fórmula de f(g(x))?', '(x − 1)²', [['x² − 1', 'x² − 1 = g(f(x)).'], ['x³ − x²', 'Composição não é produto.'], ['x − 1', 'Falta elevar ao quadrado.']], ['f(g(x)) = (g(x))² = (x − 1)².']),
    mc('MEDIUM', 'interpretation', 'composicao-contexto', 'A temperatura em °C de um forno após t minutos é T(t) = 20 + 10t. A conversão para °F é F(C) = 1,8C + 32. Quanto marca em °F após 5 minutos?', '158 °F', [['70 °F', '70 é a temperatura em °C.'], ['122 °F', '122 °F seria 50 °C.'], ['104 °F', '104 °F seria 40 °C.']], ['T(5) = 70 °C.', 'F(70) = 126 + 32 = 158.']),
    mc('HARD', 'multi-step', 'composicao-custo', 'Uma padaria produz p(t) = 30t pães em t horas. O custo é C(p) = 50 + 0,5p reais. Qual o custo de 4 horas de produção?', 'R$ 110', [['R$ 52', '0,5·4 usa as horas no lugar dos pães.'], ['R$ 170', 'C(120) = 50 + 60.'], ['R$ 60', 'Falta somar o custo fixo de 50.']], ['p(4) = 120 pães.', 'C(120) = 50 + 60 = 110.']),
    mc('HARD', 'context', 'composicao-raio', 'Uma mancha circular tem raio r(t) = 2t cm após t segundos. A área é A(r) = πr². Qual a área em função do tempo?', 'A(t) = 4πt²', [['A(t) = 2πt²', '(2t)² = 4t².'], ['A(t) = 2πt', 'Falta elevar o raio ao quadrado.'], ['A(t) = πt²', 'O raio é 2t, não t.']], ['A(r(t)) = π(2t)² = 4πt².']),
  ],
});

const t04 = lesson(22, 4, {
  title: 'Otimização contextualizada',
  objective: 'Montar uma função a partir de um problema real e encontrar o máximo ou o mínimo, principalmente pelo vértice da parábola.',
  diagnostic: ['Com 20 m de cerca, qual retângulo tem maior área?', 'O quadrado de 5 m de lado', 'Área 25 m².'],
  intro: 'Maximizar lucro, área ou volume e minimizar custo são problemas de otimização. Em muitos casos, a função montada é quadrática e o ótimo está no vértice.',
  concepts: [['Montar', 'Escreva o que você quer maximizar ou minimizar (lucro, área, custo) usando uma letra só.'], ['Vértice', 'Se ficou uma função do 2º grau, o melhor valor está em x = −b/(2a).'], ['Faz sentido?', 'Confira se a resposta serve na prática: positiva, inteira quando for número de pessoas ou objetos, dentro dos limites do problema.']],
  steps: [
    ['Defina a variável e escreva a função a otimizar.', 'Use as restrições para eliminar variáveis.'],
    ['Ache o vértice: x = −b/(2a).', 'Máximo se a < 0; mínimo se a > 0.'],
    ['Calcule o valor ótimo e interprete.', 'Responda com unidade.'],
  ],
  examples: [
    ['Cercado', 'direct', 'Com 40 m de cerca, qual a maior área retangular?', ['Lados x e 20 − x.', 'A = x(20 − x); vértice x = 10.', 'A = 100 m².'], '100 m²'],
    ['Receita', 'context', 'Um show vende 300 ingressos a R$ 50; cada R$ 5 de desconto vende 50 a mais. Qual preço maximiza a receita?', ['R = (50 − 5k)(300 + 50k).', '= 15 000 + 1 000k − 250k².', 'k = 2: preço R$ 40, receita R$ 16 000.'], 'R$ 40'],
  ],
  mistakes: [
    ['Deixar a função com duas variáveis.', 'Use a restrição para eliminar uma.'],
    ['Responder o x do vértice quando pedem o valor máximo.', 'Calcule f no vértice.'],
    ['Ignorar o domínio.', 'Ex.: quantidades não podem ser negativas.'],
  ],
  summary: ['Monte f com uma variável.', 'Ótimo em x = −b/(2a).', 'Responda o que foi pedido.'],
  checks: [['L(x) = −x² + 10x. x que maximiza?', '5']],
  links: [['m10.t03', 'Máximos e mínimos.'], ['m10.t06', 'Problemas de área.'], [5, 'Composição de modelos.']],
  exercises: [
    mc('EASY', 'direct', 'vertice-maximo', 'O lucro de uma loja é L(x) = −x² + 12x, em mil reais. Para qual x o lucro é máximo?', '6', [['12', '12 é onde o lucro volta a zero.'], ['36', '36 é o lucro máximo, não o x.'], ['−6', 'x = −12/(2·(−1)) = 6.']], ['x = −b/(2a) = −12/(−2) = 6.']),
    mc('EASY', 'concept', 'maximo-minimo', 'A função f(x) = 2x² − 8x + 3 tem, no vértice, um:', 'mínimo, porque a > 0', [['máximo, porque a > 0', 'a > 0: parábola para cima, mínimo.'], ['máximo, porque c > 0', 'O sinal de a decide.'], ['zero da função', 'O vértice não é necessariamente zero.']], ['a = 2 > 0: concavidade para cima.']),
    mc('MEDIUM', 'direct', 'cercado', 'Com 60 m de cerca, qual a maior área retangular possível?', '225 m²', [['900 m²', '30·30 usa o perímetro como lado.'], ['200 m²', 'O quadrado de lado 15 dá 225.'], ['15 m²', '15 é o lado, não a área.']], ['Lados x e 30 − x.', 'Vértice: x = 15.', 'A = 225.']),
    mc('MEDIUM', 'interpretation', 'muro', 'Um terreno retangular encostado num muro será cercado em 3 lados com 40 m de tela. Qual a área máxima?', '200 m²', [['100 m²', '100 seria cercando os 4 lados.'], ['400 m²', 'A = x(40 − 2x) tem máximo em x = 10: 10·20.'], ['133 m²', 'O ótimo é x = 10, lado paralelo ao muro 20.']], ['A = x(40 − 2x).', 'Vértice: x = 10.', 'A = 10·20 = 200.']),
    mc('HARD', 'multi-step', 'receita', 'Um ingresso custa R$ 50 e vende 300 unidades. Cada R$ 5 de desconto aumenta as vendas em 50. Qual a receita máxima?', 'R$ 16 000', [['R$ 15 000', 'Essa é a receita sem desconto.'], ['R$ 40', 'R$ 40 é o preço ótimo, não a receita.'], ['R$ 18 000', 'Com k = 2: 40·400 = 16 000.']], ['R = (50 − 5k)(300 + 50k).', 'Vértice em k = 2.', 'R = 40·400 = 16 000.']),
    mc('HARD', 'context', 'altura-maxima', 'Uma bola é lançada com altura h(t) = −5t² + 20t + 1 (metros, segundos). Qual a altura máxima?', '21 m', [['2 m', '2 s é o instante, não a altura.'], ['20 m', 'Some o 1: h(2) = −20 + 40 + 1.'], ['41 m', 'h(2) = −5·4 + 40 + 1 = 21.']], ['t = −20/(−10) = 2.', 'h(2) = 21.']),
  ],
});

export const M22_LESSONS = byId([t02, t01, t03, t07, t06, t05, t04]);
