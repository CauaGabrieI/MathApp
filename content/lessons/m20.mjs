// Módulo 20 · Probabilidade
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(20, 1, {
  title: 'Espaço amostral e eventos',
  objective: 'Descrever o espaço amostral de um experimento aleatório e identificar eventos como subconjuntos dele.',
  diagnostic: ['Ao lançar um dado, quais resultados são possíveis?', '1, 2, 3, 4, 5, 6', 'Esse é o espaço amostral.'],
  intro: 'Um experimento aleatório tem resultados que não sabemos de antemão, como lançar um dado. O conjunto de todos os resultados possíveis é o espaço amostral Ω; um evento é qualquer parte dele.',
  concepts: [['Experimento aleatório', 'É algo que, repetido do mesmo jeito, pode dar resultados diferentes: jogar um dado, sortear um nome.'], ['Espaço amostral (Ω)', 'É a lista de todos os resultados possíveis. Num dado: {1, 2, 3, 4, 5, 6}.'], ['Evento', 'É um pedaço do espaço amostral que nos interessa. “Sair par” = {2, 4, 6}.'], ['Eventos especiais', 'Certo: sempre acontece (é o Ω inteiro). Impossível: nunca acontece (vazio). Excludentes: não podem acontecer juntos.']],
  steps: [
    ['Liste todos os resultados possíveis (use PFC ou árvore se forem muitos).', 'Forma Ω.'],
    ['Escreva o evento como conjunto.', 'Destaca os resultados favoráveis.'],
    ['Conte os elementos de Ω e do evento.', 'Base para a probabilidade.'],
  ],
  examples: [
    ['Dois dados', 'direct', 'Quantos elementos tem Ω ao lançar dois dados?', ['6·6 = 36.'], '36'],
    ['Evento', 'interpretation', 'Lançando duas moedas, escreva o evento "sair pelo menos uma cara".', ['Ω = {CC, CK, KC, KK}.', 'Evento: {CC, CK, KC}.'], '{CC, CK, KC}'],
  ],
  mistakes: [
    ['Contar (1, 2) e (2, 1) como o mesmo resultado em dois dados.', 'São dados diferentes: resultados diferentes.'],
    ['Confundir evento com probabilidade.', 'Evento é um conjunto; probabilidade é um número.'],
    ['Esquecer resultados ao listar.', 'Use árvore ou PFC.'],
  ],
  summary: ['Ω: todos os resultados.', 'Evento: subconjunto de Ω.', 'Certo, impossível, excludentes.'],
  checks: [['Quantos elementos tem Ω ao lançar 3 moedas?', '8']],
  links: [['m01.t15', 'Conjuntos.'], ['m19.t02', 'Árvores.'], [2, 'Eventos equiprováveis.']],
  exercises: [
    mc('EASY', 'direct', 'espaco-amostral', 'Quantos elementos tem o espaço amostral ao lançar uma moeda e um dado?', '12', [['8', '2·6 = 12.'], ['6', 'Falta a moeda.'], ['2', 'Falta o dado.']], ['2·6 = 12.']),
    mc('EASY', 'concept', 'evento-impossivel', 'Ao lançar um dado comum, o evento "sair 7" é:', 'impossível', [['certo', 'Não existe face 7.'], ['provável', 'Não há chance alguma.'], ['excludente com sair 1', 'Ele é vazio: impossível.']], ['Nenhum resultado favorável.']),
    mc('MEDIUM', 'direct', 'evento-soma', 'Lançando dois dados, quantos resultados dão soma 7?', '6', [['7', 'As somas 7 vêm de (1,6) até (6,1): 6 pares.'], ['3', '(1,6) e (6,1) são diferentes.'], ['36', '36 é todo o espaço amostral.']], ['(1,6), (2,5), (3,4), (4,3), (5,2), (6,1).']),
    mc('MEDIUM', 'interpretation', 'excludentes', 'Ao lançar um dado, quais eventos são mutuamente excludentes?', '"Sair par" e "sair 3"', [['"Sair par" e "sair maior que 3"', 'O 4 e o 6 estão nos dois.'], ['"Sair ímpar" e "sair primo"', 'O 3 e o 5 estão nos dois.'], ['"Sair menor que 4" e "sair 2"', 'O 2 está nos dois.']], ['3 não é par: não há resultado comum.']),
    mc('HARD', 'multi-step', 'espaco-sem-reposicao', 'Uma urna tem bolas 1, 2, 3 e 4. Retiram-se duas, em ordem e sem reposição. Quantos resultados têm soma par?', '4', [['6', 'Soma par exige dois pares ou dois ímpares.'], ['12', '12 é o total de resultados.'], ['2', '(1,3), (3,1), (2,4), (4,2) são 4.']], ['Ω: 4·3 = 12.', 'Par: (1,3), (3,1), (2,4), (4,2).']),
    mc('HARD', 'context', 'espaco-familia', 'Uma família planeja 3 filhos. Quantos resultados do espaço amostral (em ordem) têm exatamente 2 meninas?', '3', [['2', 'O menino pode ser o 1º, 2º ou 3º.'], ['8', '8 é o total.'], ['4', 'Só há 3 posições para o menino.']], ['MMH, MHM, HMM.']),
  ],
});

const t02 = lesson(20, 2, {
  title: 'Eventos equiprováveis',
  objective: 'Calcular probabilidades quando todos os resultados têm a mesma chance: P = casos favoráveis ÷ casos possíveis.',
  diagnostic: ['Qual a chance de sair cara numa moeda honesta?', '1/2', '1 favorável em 2 possíveis.'],
  intro: 'Se todos os resultados são igualmente prováveis, a probabilidade de um evento é a fração dos resultados que o favorecem. Ela vai de 0 (impossível) a 1 (certo).',
  concepts: [['A conta básica', 'Probabilidade = casos favoráveis ÷ casos possíveis. Sair par num dado: 3 ÷ 6 = 1/2.'], ['De 0 a 1', 'A probabilidade fica entre 0 (impossível) e 1 (certo). Também se escreve em porcentagem: 1/2 = 50%.'], ['Condição', 'Só vale se todos os resultados tiverem a mesma chance (dado honesto, sorteio justo). Isso é ser “equiprovável”.']],
  steps: [
    ['Conte n(Ω).', 'Total de resultados equiprováveis.'],
    ['Conte n(A).', 'Resultados favoráveis.'],
    ['Divida e simplifique.', 'Pode converter para %.'],
  ],
  examples: [
    ['Dado', 'direct', 'Probabilidade de sair número maior que 4 num dado.', ['Favoráveis: 5, 6.', '2/6 = 1/3.'], '1/3'],
    ['Rifa', 'context', 'Uma rifa tem 200 números; você comprou 8. Qual a chance de ganhar?', ['8/200 = 0,04.'], '4%'],
  ],
  mistakes: [
    ['Usar a fórmula quando os casos não são equiprováveis.', 'Ex.: "chove ou não chove" não é 50%.'],
    ['Inverter a fração.', 'Favoráveis em cima.'],
    ['Esquecer resultados ao contar Ω.', 'Liste com cuidado.'],
  ],
  summary: ['P = favoráveis/possíveis.', '0 ≤ P ≤ 1.', 'Só com resultados equiprováveis.'],
  checks: [['Chance de tirar ás num baralho de 52 cartas?', '1/13']],
  links: [[1, 'Espaço amostral.'], ['m02.t01', 'Razão.'], [3, 'Complementar.']],
  exercises: [
    mc('EASY', 'direct', 'laplace', 'Uma urna tem 3 bolas vermelhas e 7 azuis. Qual a probabilidade de sortear uma vermelha?', '3/10', [['3/7', 'Divida pelo total, 10.'], ['7/10', '7/10 é de sortear azul.'], ['1/3', 'São 3 em 10.']], ['3/10.']),
    mc('EASY', 'concept', 'intervalo-probabilidade', 'Qual valor NÃO pode ser uma probabilidade?', '1,2', [['0', '0 é o evento impossível.'], ['1', '1 é o evento certo.'], ['0,5', '0,5 é válido.']], ['Probabilidades vão de 0 a 1.']),
    mc('MEDIUM', 'direct', 'dois-dados', 'Lançando dois dados, qual a probabilidade de a soma ser 7?', '1/6', [['7/36', 'São 6 casos favoráveis, não 7.'], ['1/12', '6/36 = 1/6.'], ['1/11', 'As 11 somas possíveis não são equiprováveis.']], ['6/36 = 1/6.']),
    mc('MEDIUM', 'interpretation', 'baralho', 'Num baralho de 52 cartas, qual a probabilidade de tirar uma carta de copas?', '1/4', [['1/13', '1/13 é a de tirar um ás.'], ['1/52', 'Há 13 cartas de copas.'], ['13/39', 'Divida pelo total de 52.']], ['13/52 = 1/4.']),
    mc('HARD', 'multi-step', 'multiplo', 'Sorteia-se um número de 1 a 30. Qual a probabilidade de ser múltiplo de 3 ou de 5?', '7/15', [['8/15', '10 + 6 conta o 15 e o 30 duas vezes.'], ['1/2', 'São 14 casos favoráveis.'], ['2/15', '2/15 são só os múltiplos de 15.']], ['Múltiplos de 3: 10; de 5: 6; de 15: 2.', '10 + 6 − 2 = 14.', '14/30 = 7/15.']),
    mc('HARD', 'context', 'equiprovavel-erro', 'Um aluno diz: "Lançando duas moedas, a chance de sair uma cara e uma coroa é 1/3, porque os resultados são 2 caras, 2 coroas ou 1 de cada." Qual a resposta correta?', '1/2', [['1/3', 'Esses 3 resultados não são equiprováveis.'], ['1/4', '1/4 é a de sair 2 caras.'], ['2/3', 'Os casos possíveis são 4: CC, CK, KC, KK.']], ['Ω = {CC, CK, KC, KK}.', 'Favoráveis: CK, KC.', '2/4 = 1/2.']),
  ],
});

const t03 = lesson(20, 3, {
  title: 'Complementar',
  objective: 'Usar P(não A) = 1 − P(A) para simplificar cálculos, especialmente com "pelo menos um".',
  diagnostic: ['Se a chance de chover é 30%, qual a de não chover?', '70%', '100% − 30%.'],
  intro: 'Um evento e o seu complementar cobrem todos os resultados. Muitas vezes é bem mais fácil calcular a chance de algo não acontecer e subtrair de 1.',
  concepts: [['O contrário', 'O complementar de A é “A não acontecer”. As duas chances somam 1: P(não A) = 1 − P(A).'], ['Pelo menos um', 'É mais fácil pelo contrário: P(pelo menos um) = 1 − P(nenhum).']],
  steps: [
    ['Veja se o complementar é mais simples.', '"Pelo menos um" é o caso típico.'],
    ['Calcule P do complementar.', 'Geralmente um só caso.'],
    ['Subtraia de 1.', 'Obtém P(A).'],
  ],
  examples: [
    ['Dado', 'direct', 'Probabilidade de não sair 6 num dado.', ['P(6) = 1/6.', '1 − 1/6 = 5/6.'], '5/6'],
    ['Pelo menos uma cara', 'interpretation', 'Lançando 3 moedas, qual a chance de sair pelo menos uma cara?', ['Nenhuma cara: 1/8.', '1 − 1/8 = 7/8.'], '7/8'],
  ],
  mistakes: [
    ['Calcular "pelo menos um" somando casos e esquecer algum.', 'Use 1 − P(nenhum).'],
    ['Achar que o complementar de "sair 6" é "sair 1".', 'É "sair 1, 2, 3, 4 ou 5".'],
    ['Esquecer de subtrair no final.', 'P(nenhum) não é a resposta.'],
  ],
  summary: ['P(Ā) = 1 − P(A).', 'Pelo menos um = 1 − nenhum.', 'Use o complementar quando ele tiver menos casos.'],
  checks: [['P(A) = 0,35. P(Ā)?', '0,65']],
  links: [[2, 'Probabilidade clássica.'], ['m19.t07', 'Complemento na contagem.'], [5, 'Independência para "nenhum" em várias etapas.']],
  exercises: [
    mc('EASY', 'direct', 'complementar', 'A probabilidade de um time vencer é 0,45. Qual a probabilidade de não vencer?', '0,55', [['0,45', 'Essa é a de vencer.'], ['0,5', '1 − 0,45 = 0,55.'], ['1,45', 'Subtraia de 1, não some.']], ['1 − 0,45 = 0,55.']),
    mc('EASY', 'concept', 'complementar-conceito', 'A soma da probabilidade de um evento com a do seu complementar é sempre:', '1', [['0', 'Juntos, cobrem todos os resultados.'], ['0,5', 'Só é meio a meio em casos específicos.'], ['depende do evento', 'A soma é sempre 1.']], ['P(A) + P(Ā) = 1.']),
    mc('MEDIUM', 'direct', 'pelo-menos-uma', 'Lançando 2 dados, qual a probabilidade de sair pelo menos um 6?', '11/36', [['1/3', '1/6 + 1/6 conta (6, 6) duas vezes.'], ['25/36', '25/36 é a de não sair nenhum 6.'], ['1/36', '1/36 é a de sair dois 6.']], ['Nenhum 6: 25/36.', '1 − 25/36 = 11/36.']),
    mc('MEDIUM', 'interpretation', 'complementar-carta', 'Qual a probabilidade de NÃO tirar uma figura (valete, dama ou rei) num baralho de 52 cartas?', '10/13', [['3/13', '3/13 é a de tirar figura.'], ['1/4', '1/4 é a chance de tirar copas.'], ['9/13', 'São 40 não figuras: 40/52.']], ['Figuras: 12.', 'Não figuras: 40/52 = 10/13.']),
    mc('HARD', 'multi-step', 'pelo-menos-moedas', 'Lançando 4 moedas, qual a probabilidade de sair pelo menos uma coroa?', '15/16', [['1/2', 'Calcule 1 − P(todas caras).'], ['1/16', '1/16 é a de não sair coroa.'], ['3/4', '1 − 1/16 = 15/16.']], ['Todas caras: (1/2)⁴ = 1/16.', '1 − 1/16 = 15/16.']),
    mc('HARD', 'context', 'falha-sistema', 'Um alarme falha com probabilidade 0,1. Há 3 alarmes independentes. Qual a probabilidade de pelo menos um funcionar?', '0,999', [['0,9', '0,9 é a de um alarme funcionar.'], ['0,3', '0,3 soma as falhas.'], ['0,729', '0,729 é a de todos funcionarem.']], ['Todos falham: 0,1³ = 0,001.', '1 − 0,001 = 0,999.']),
  ],
});

const t04 = lesson(20, 4, {
  title: 'União e interseção',
  objective: 'Calcular P(A ∪ B) e P(A ∩ B) usando P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
  diagnostic: ['Num dado, quantos números são pares ou maiores que 4?', '4', '{2, 4, 5, 6}.'],
  intro: 'A união "A ou B" reúne os resultados de qualquer um dos eventos; a interseção "A e B" pega os comuns. Somando P(A) e P(B), a interseção conta duas vezes, por isso subtraímos uma vez.',
  concepts: [['União (“ou”)', 'A ∪ B: acontece A, ou B, ou os dois.'], ['Interseção (“e”)', 'A ∩ B: acontecem A e B ao mesmo tempo.'], ['Fórmula da união', 'P(A ou B) = P(A) + P(B) − P(A e B). Tira-se a interseção porque ela foi contada duas vezes.'], ['Sem nada em comum', 'Se A e B não podem acontecer juntos, basta somar: P(A ou B) = P(A) + P(B).']],
  steps: [
    ['Calcule P(A) e P(B).', 'Partes da união.'],
    ['Encontre a interseção.', 'Resultados comuns.'],
    ['Aplique a fórmula; um diagrama de Venn ajuda.', 'Evita dupla contagem.'],
  ],
  examples: [
    ['Dado', 'direct', 'P(par ou maior que 4) num dado.', ['P(par) = 3/6; P(>4) = 2/6; P(ambos) = 1/6 (o 6).', '3/6 + 2/6 − 1/6 = 4/6 = 2/3.'], '2/3'],
    ['Pesquisa', 'context', 'Numa escola, 60% gostam de música, 50% de esporte e 30% de ambos. Qual a chance de um aluno gostar de pelo menos um?', ['0,6 + 0,5 − 0,3 = 0,8.'], '80%'],
  ],
  mistakes: [
    ['Somar P(A) e P(B) sem descontar a interseção.', 'Só vale para eventos excludentes.'],
    ['Confundir "e" com "ou".', '"E" é interseção; "ou" é união.'],
    ['Obter probabilidade maior que 1.', 'Sinal de que a interseção não foi descontada.'],
  ],
  summary: ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'Excludentes: só somar.', 'Venn ajuda a visualizar.'],
  checks: [['P(A) = 0,5; P(B) = 0,4; P(A ∩ B) = 0,2. P(A ∪ B)?', '0,7']],
  links: [['m01.t15', 'União e interseção de conjuntos.'], [2, 'Probabilidade clássica.'], [5, 'Independência.']],
  exercises: [
    mc('EASY', 'direct', 'uniao-excludentes', 'Num dado, qual a probabilidade de sair 1 ou 2?', '1/3', [['1/6', 'Some os dois casos: 2/6.'], ['1/36', 'Não é interseção de dois lançamentos.'], ['1/2', 'São 2 favoráveis em 6.']], ['1/6 + 1/6 = 1/3.']),
    mc('EASY', 'concept', 'excludentes-formula', 'Se A e B são mutuamente excludentes, então P(A ∩ B) vale:', '0', [['P(A)·P(B)', 'Isso vale para eventos independentes.'], ['1', 'Excludentes nunca acontecem juntos.'], ['P(A) + P(B)', 'Essa é a união de excludentes.']], ['Sem resultados comuns: 0.']),
    mc('MEDIUM', 'direct', 'uniao-formula', 'P(A) = 0,5, P(B) = 0,3 e P(A ∩ B) = 0,1. Quanto vale P(A ∪ B)?', '0,7', [['0,8', 'Subtraia a interseção.'], ['0,9', 'Subtraia, não some, a interseção.'], ['0,15', '0,15 é o produto, não a união.']], ['0,5 + 0,3 − 0,1 = 0,7.']),
    mc('MEDIUM', 'interpretation', 'uniao-baralho', 'Num baralho de 52 cartas, qual a probabilidade de tirar uma carta de copas ou um rei?', '4/13', [['17/52', '13 + 4 conta o rei de copas duas vezes.'], ['1/52', '1/52 é a interseção.'], ['1/4', 'Falta somar os outros 3 reis.']], ['13/52 + 4/52 − 1/52 = 16/52 = 4/13.']),
    mc('HARD', 'multi-step', 'intersecao-incognita', 'P(A) = 0,6, P(B) = 0,5 e P(A ∪ B) = 0,8. Quanto vale P(A ∩ B)?', '0,3', [['1,1', '1,1 = 0,6 + 0,5 não é probabilidade.'], ['0,2', '0,6 + 0,5 − 0,8 = 0,3.'], ['0,1', 'Isole: P(A ∩ B) = P(A) + P(B) − P(A ∪ B).']], ['0,8 = 0,6 + 0,5 − x.', 'x = 0,3.']),
    mc('HARD', 'context', 'nenhum-dos-dois', 'Numa cidade, 40% leem o jornal A, 30% o B e 15% leem os dois. Qual a porcentagem que não lê nenhum?', '45%', [['30%', 'Primeiro ache a união: 55%.'], ['55%', '55% leem pelo menos um.'], ['15%', '15% leem os dois.']], ['União: 40 + 30 − 15 = 55%.', 'Nenhum: 100 − 55 = 45%.']),
  ],
});

const t05 = lesson(20, 5, {
  title: 'Eventos independentes',
  objective: 'Reconhecer eventos independentes e calcular P(A ∩ B) = P(A)·P(B).',
  diagnostic: ['Lançando uma moeda duas vezes, qual a chance de duas caras?', '1/4', '1/2·1/2.'],
  intro: 'Dois eventos são independentes quando um acontecer não muda a chance do outro, como lançamentos de moeda ou sorteios com reposição. Nesse caso, a chance de ambos é o produto.',
  concepts: [['Independentes', 'Um não muda a chance do outro. Aí P(A e B) = P(A) × P(B). Duas moedas: cara e cara = 1/2 × 1/2 = 1/4.'], ['Com reposição', 'Sortear, devolver e sortear de novo: os sorteios são independentes.'], ['Sem reposição', 'Sem devolver, o segundo sorteio depende do primeiro (sobrou menos coisa): não são independentes.'], ['A moeda não tem memória', 'Depois de 5 caras seguidas, a chance de cara na próxima continua 1/2.']],
  steps: [
    ['Verifique se um evento afeta o outro.', 'Condição para multiplicar direto.'],
    ['Calcule cada probabilidade isoladamente.', 'P(A) e P(B).'],
    ['Multiplique.', 'Chance de ambos.'],
  ],
  examples: [
    ['Dado e moeda', 'direct', 'P(cara na moeda e 6 no dado).', ['1/2·1/6 = 1/12.'], '1/12'],
    ['Com reposição', 'interpretation', 'Urna com 2 vermelhas e 3 azuis. Duas retiradas com reposição: P(duas vermelhas)?', ['2/5·2/5 = 4/25.'], '4/25'],
  ],
  mistakes: [
    ['Multiplicar probabilidades de eventos dependentes sem ajustar.', 'Sem reposição, a segunda chance muda.'],
    ['Achar que depois de 5 caras é mais provável sair coroa.', 'Cada lançamento continua 1/2.'],
    ['Confundir independentes com excludentes.', 'Excludentes não ocorrem juntos; independentes podem ocorrer juntos.'],
  ],
  summary: ['Independentes: P(A ∩ B) = P(A)·P(B).', 'Com reposição: independência.', 'Moedas não têm memória.'],
  checks: [['P(dois 6 em dois dados)?', '1/36']],
  links: [[4, 'Interseção.'], [6, 'Condicional.'], [8, 'Múltiplas etapas.']],
  exercises: [
    mc('EASY', 'direct', 'independentes', 'Qual a probabilidade de sair cara em duas moedas lançadas?', '1/4', [['1/2', 'Multiplique: 1/2·1/2.'], ['1', 'Não se somam as chances.'], ['3/4', '3/4 é a chance de sair pelo menos uma cara.']], ['1/2·1/2 = 1/4.']),
    mc('EASY', 'concept', 'falacia', 'Uma moeda honesta deu cara 5 vezes seguidas. A probabilidade de dar coroa no 6º lançamento é:', '1/2', [['maior que 1/2', 'A moeda não tem memória.'], ['menor que 1/2', 'Os lançamentos são independentes.'], ['1/64', '1/64 é a chance da sequência inteira.']], ['Cada lançamento: 1/2.']),
    mc('MEDIUM', 'direct', 'reposicao', 'Uma urna tem 4 bolas brancas e 6 pretas. Retiram-se duas com reposição. Qual a probabilidade de ambas serem pretas?', '9/25', [['1/3', '1/3 seria sem reposição: 6/10·5/9.'], ['3/5', 'Multiplique as duas retiradas.'], ['6/25', '6/10·6/10 = 36/100.']], ['6/10·6/10 = 36/100 = 9/25.']),
    mc('MEDIUM', 'interpretation', 'independente-excludente', 'Lançando um dado duas vezes, os eventos "1º lançamento dá 6" e "2º lançamento dá 6" são:', 'independentes, mas não excludentes', [['excludentes', 'Podem ocorrer juntos: (6, 6).'], ['dependentes', 'Um lançamento não afeta o outro.'], ['excludentes e independentes', 'Não são excludentes.']], ['Podem ocorrer juntos e não se influenciam.']),
    mc('HARD', 'multi-step', 'tres-independentes', 'Três atiradores acertam o alvo com probabilidades 0,5, 0,6 e 0,8, de forma independente. Qual a probabilidade de os três acertarem?', '0,24', [['1,9', 'Não se somam.'], ['0,04', '0,04 é a de todos errarem.'], ['0,63', 'Multiplique: 0,5·0,6·0,8.']], ['0,5·0,6·0,8 = 0,24.']),
    mc('HARD', 'context', 'senha-chute', 'Um teste tem 3 questões com 4 alternativas cada. Chutando todas, qual a probabilidade de acertar as três?', '1/64', [['3/4', 'Multiplique as chances: (1/4)³.'], ['1/12', '1/12 multiplica 1/4 por 3.'], ['27/64', '27/64 é a de errar as três.']], ['(1/4)³ = 1/64.']),
  ],
});

const t06 = lesson(20, 6, {
  title: 'Probabilidade condicional',
  objective: 'Calcular P(A | B), a probabilidade de A sabendo que B ocorreu, por redução do espaço amostral ou por P(A ∩ B)/P(B).',
  diagnostic: ['Saiu um número par no dado. Qual a chance de ser o 2?', '1/3', 'Os pares são 2, 4, 6.'],
  intro: 'Uma informação nova muda as chances. Sabendo que B aconteceu, o espaço amostral fica restrito a B, e só contam os casos de A dentro de B.',
  concepts: [['A ideia', 'P(A | B) é a chance de A sabendo que B já aconteceu. A informação nova diminui o espaço amostral.'], ['Contando casos', 'Com casos igualmente prováveis: P(A | B) = casos de A e B ÷ casos de B. Ex.: num dado, sabendo que saiu par, a chance de ser 6 é 1/3.'], ['Fórmula', 'P(A | B) = P(A e B) ÷ P(B). Ao contrário: P(A e B) = P(B) × P(A | B).'], ['Tabelas ajudam', 'Numa tabela de dupla entrada, olhe só a linha (ou coluna) da condição dada.']],
  steps: [
    ['Identifique a condição (o que já se sabe).', 'Ela vira o novo espaço amostral.'],
    ['Conte os casos de A dentro da condição.', 'Interseção.'],
    ['Divida pelo total da condição.', 'P(A | B).'],
  ],
  examples: [
    ['Tabela', 'context', 'Numa turma, 12 meninas usam óculos e 18 não; 8 meninos usam óculos e 22 não. Sorteada uma pessoa de óculos, qual a chance de ser menina?', ['De óculos: 12 + 8 = 20.', 'Meninas de óculos: 12.', '12/20 = 3/5.'], '3/5'],
    ['Fórmula', 'direct', 'P(A ∩ B) = 0,12 e P(B) = 0,4. P(A | B)?', ['0,12/0,4 = 0,3.'], '0,3'],
  ],
  mistakes: [
    ['Dividir pelo total geral em vez do total da condição.', 'A condição reduz o espaço.'],
    ['Confundir P(A | B) com P(B | A).', 'Geralmente são diferentes.'],
    ['Ignorar a informação dada.', 'A informação muda a probabilidade.'],
  ],
  summary: ['P(A | B) = P(A ∩ B)/P(B).', 'A condição é o novo espaço.', 'P(A | B) ≠ P(B | A) em geral.'],
  checks: [['Dado: sabendo que saiu > 3, chance de ser 6?', '1/3']],
  links: [[5, 'Independência: P(A | B) = P(A).'], [8, 'Múltiplas etapas.'], ['m18.t01', 'Tabelas de frequência.']],
  exercises: [
    mc('EASY', 'direct', 'condicional-dado', 'Num dado, sabendo que saiu um número ímpar, qual a probabilidade de ser 5?', '1/3', [['1/6', 'Os ímpares são só 3: 1, 3, 5.'], ['1/2', 'Há 3 ímpares, não 2.'], ['5/6', '5 é o valor, não a quantidade.']], ['Ímpares: {1, 3, 5}.', '1/3.']),
    mc('EASY', 'concept', 'condicional-conceito', 'Na probabilidade condicional P(A | B), o espaço amostral passa a ser:', 'o evento B', [['o evento A', 'A é o que se quer calcular.'], ['o espaço amostral original', 'A condição o reduz.'], ['A ∪ B', 'Só B é dado como certo.']], ['A condição B é o novo universo.']),
    mc('MEDIUM', 'direct', 'condicional-formula', 'P(A ∩ B) = 0,2 e P(B) = 0,5. Quanto vale P(A | B)?', '0,4', [['0,1', '0,1 = 0,2·0,5; divida.'], ['2,5', 'Inverteu a fração.'], ['0,7', 'Não se soma.']], ['0,2/0,5 = 0,4.']),
    mc('MEDIUM', 'interpretation', 'condicional-tabela', 'Numa pesquisa, de 50 fumantes, 20 têm tosse; de 150 não fumantes, 15 têm tosse. Escolhida uma pessoa com tosse, qual a chance de ser fumante?', '4/7', [['2/5', '2/5 = 20/50 é P(tosse | fumante).'], ['1/10', '20/200 usa o total geral.'], ['3/7', '3/7 é a de não ser fumante.']], ['Com tosse: 35.', 'Fumantes com tosse: 20.', '20/35 = 4/7.']),
    mc('HARD', 'multi-step', 'sem-reposicao', 'Uma urna tem 3 bolas vermelhas e 2 azuis. Retiram-se duas sem reposição. Qual a probabilidade de ambas serem vermelhas?', '3/10', [['9/25', '9/25 seria com reposição.'], ['3/5', 'Multiplique pela segunda retirada: 2/4.'], ['1/2', '3/5·2/4 = 3/10.']], ['1ª: 3/5.', '2ª dada a 1ª: 2/4.', '3/5·2/4 = 6/20 = 3/10.']),
    mc('HARD', 'context', 'condicional-familia', 'Uma família tem 2 filhos e sabe-se que pelo menos um é menina. Qual a probabilidade de os dois serem meninas?', '1/3', [['1/2', 'Os casos com pelo menos uma menina são MM, MH, HM.'], ['1/4', '1/4 ignora a informação dada.'], ['2/3', '2/3 é a de ter um menino.']], ['Condição: {MM, MH, HM}.', 'MM: 1 caso.', '1/3.']),
  ],
});

const t07 = lesson(20, 7, {
  title: 'Contagem em probabilidades',
  objective: 'Usar permutações, arranjos e combinações para contar casos favoráveis e possíveis.',
  diagnostic: ['Quantos grupos de 2 pessoas existem entre 5?', '10', 'C(5, 2) = 10.'],
  intro: 'Quando os casos são muitos para listar, usamos a análise combinatória para contar o numerador e o denominador da probabilidade. A regra de ouro: os dois devem ser contados do mesmo jeito (com ou sem ordem).',
  concepts: [['Mesmo jeito de contar', 'Se você contou os casos possíveis com combinação, conte os favoráveis com combinação também.'], ['Loteria', 'A chance de acertar é 1 ÷ (número de jogos possíveis). Ex.: 6 números entre 60: 1 em C(60, 6) = 1 em 50 063 860.'], ['Grupos com condição', 'Favoráveis = multiplicação das combinações de cada tipo. Ex.: 2 meninas de 5 e 1 menino de 4: C(5, 2) × C(4, 1).']],
  steps: [
    ['Conte o total de resultados (geralmente uma combinação).', 'Denominador.'],
    ['Conte os favoráveis com o mesmo método.', 'Numerador.'],
    ['Divida e simplifique.', 'Probabilidade.'],
  ],
  examples: [
    ['Comissão', 'direct', 'Em 4 homens e 3 mulheres, sorteia-se uma dupla. P(duas mulheres)?', ['Total: C(7, 2) = 21.', 'Favoráveis: C(3, 2) = 3.', '3/21 = 1/7.'], '1/7'],
    ['Loteria', 'context', 'Apostando 6 números de 60, qual a chance de acertar os 6?', ['1/C(60, 6) = 1/50 063 860.'], '1/50 063 860'],
  ],
  mistakes: [
    ['Contar o total com combinação e os favoráveis com arranjo.', 'Use o mesmo critério.'],
    ['Esquecer de multiplicar as escolhas de cada grupo.', 'PFC nos favoráveis.'],
    ['Somar quando deveria multiplicar.', 'Grupos escolhidos juntos multiplicam.'],
  ],
  summary: ['P = favoráveis/total, contados do mesmo jeito.', 'Combinação para grupos.', 'PFC para várias exigências.'],
  checks: [['Entre 5 pessoas, sorteiam-se 2. P(Ana estar na dupla)?', '2/5']],
  links: [['m19.t06', 'Combinação.'], [2, 'Probabilidade clássica.'], [3, 'Complementar com contagem.']],
  exercises: [
    mc('EASY', 'direct', 'contagem-dupla', 'Entre 6 alunos, sorteiam-se 2. Qual a probabilidade de a dupla ser formada por Ana e Bia?', '1/15', [['1/6', 'O total de duplas é C(6, 2) = 15.'], ['1/30', '30 conta a ordem; aqui use 15.'], ['2/6', 'Só 1 dupla é Ana e Bia.']], ['1/C(6, 2) = 1/15.']),
    mc('EASY', 'concept', 'coerencia', 'Ao calcular uma probabilidade com contagem, favoráveis e possíveis devem ser contados:', 'com o mesmo critério (ambos com ou ambos sem ordem)', [['um com ordem e outro sem', 'Misturar critérios dá resultado errado.'], ['sempre com arranjo', 'O critério depende do problema, mas deve ser o mesmo.'], ['sempre com permutação', 'Depende do problema; o essencial é a coerência.']], ['Mesmo critério nos dois.']),
    mc('MEDIUM', 'direct', 'contagem-comissao', 'Uma urna tem 5 bolas brancas e 3 pretas. Retiram-se 3 de uma vez. Qual a probabilidade de serem todas brancas?', '5/28', [['5/56', 'Há C(5, 3) = 10 trios brancos, não 5.'], ['1/56', 'Há C(5, 3) = 10 trios brancos.'], ['5/8', '5/8 é a chance de uma só bola branca.']], ['Total: C(8, 3) = 56.', 'Brancas: C(5, 3) = 10.', '10/56 = 5/28.']),
    mc('MEDIUM', 'interpretation', 'contagem-pessoa', 'Entre 10 pessoas, sorteia-se uma comissão de 3. Qual a probabilidade de Caio estar nela?', '3/10', [['1/10', '1/10 seria para escolher só uma pessoa.'], ['1/120', '1/120 é a chance de uma comissão específica.'], ['3/120', 'Comissões com Caio: C(9, 2) = 36.']], ['Total: 120.', 'Com Caio: C(9, 2) = 36.', '36/120 = 3/10.']),
    mc('HARD', 'multi-step', 'contagem-mista', 'De 4 homens e 4 mulheres, sorteia-se uma comissão de 3. Qual a probabilidade de ter exatamente 2 mulheres?', '3/7', [['6/56', 'Multiplique por C(4, 1) = 4 homens.'], ['1/2', '24/56 = 3/7.'], ['4/7', '4/7 = 32/56; com exatamente 2 mulheres são 24 casos.']], ['Total: C(8, 3) = 56.', '2 mulheres e 1 homem: 6·4 = 24.', '24/56 = 3/7.']),
    mc('HARD', 'context', 'contagem-anagrama', 'Formando ao acaso um anagrama de AMOR, qual a probabilidade de ele começar com vogal?', '1/2', [['1/4', 'Há 2 vogais: A e O.'], ['1/24', '1/24 é a de um anagrama específico.'], ['2/24', 'Com vogal no início: 2·3! = 12.']], ['Total: 24.', 'Com vogal: 2·6 = 12.', '12/24 = 1/2.']),
  ],
});

const t08 = lesson(20, 8, {
  title: 'Probabilidade de múltiplas etapas',
  objective: 'Calcular probabilidades em experimentos de várias etapas com árvores, multiplicando ao longo dos ramos e somando caminhos.',
  diagnostic: ['Em uma árvore, como combinamos as probabilidades ao longo de um mesmo caminho?', 'Multiplicando', 'Etapas sucessivas multiplicam.'],
  intro: 'Muitos problemas têm etapas: tirar duas cartas, passar por dois semáforos, fazer um exame. Na árvore de probabilidades, multiplicamos ao longo de um caminho e somamos os caminhos que levam ao mesmo resultado.',
  concepts: [['Ao longo de um caminho', 'Na árvore, multiplique as probabilidades dos galhos de um mesmo caminho (usando a condicional se uma etapa depende da outra).'], ['Entre caminhos', 'Some os caminhos que levam ao resultado que você quer.'], ['Probabilidade total', 'P(A) = P(B) × P(A | B) + P(não B) × P(A | não B): some as chances de chegar em A por cada caminho.']],
  steps: [
    ['Desenhe a árvore com as probabilidades em cada galho.', 'Os galhos de cada nó somam 1.'],
    ['Multiplique ao longo dos caminhos que interessam.', 'Chance de cada caminho.'],
    ['Some esses caminhos.', 'Chance do evento.'],
  ],
  examples: [
    ['Duas urnas', 'interpretation', 'Escolhe-se uma urna ao acaso: A (2 vermelhas, 3 azuis) ou B (4 vermelhas, 1 azul). Depois tira-se uma bola. P(vermelha)?', ['1/2·2/5 + 1/2·4/5.', '= 1/5 + 2/5 = 3/5.'], '3/5'],
    ['Cores diferentes', 'direct', 'Urna com 3 vermelhas e 2 azuis; duas retiradas sem reposição. P(cores diferentes)?', ['VA: 3/5·2/4 = 6/20.', 'AV: 2/5·3/4 = 6/20.', 'Total: 12/20 = 3/5.'], '3/5'],
  ],
  mistakes: [
    ['Somar ao longo do caminho.', 'Ao longo do caminho, multiplique.'],
    ['Esquecer um dos caminhos (ex.: VA e AV).', 'Liste todos os caminhos favoráveis.'],
    ['Não ajustar as chances sem reposição.', 'A segunda etapa depende da primeira.'],
  ],
  summary: ['Caminho: multiplique.', 'Caminhos diferentes: some.', 'Probabilidade total soma os ramos.'],
  checks: [['Moeda duas vezes: P(exatamente uma cara)?', '1/2']],
  links: [['m19.t02', 'Árvores.'], [6, 'Condicional.'], [5, 'Independência.']],
  exercises: [
    mc('EASY', 'concept', 'arvore-regra', 'Numa árvore de probabilidades, para obter a chance de um evento formado por vários caminhos, devemos:', 'multiplicar ao longo de cada caminho e somar os caminhos', [['somar ao longo de cada caminho e multiplicar os caminhos', 'É o contrário.'], ['somar todas as probabilidades da árvore', 'A soma de todos os caminhos é 1.'], ['multiplicar todos os galhos da árvore', 'Só os do caminho.']], ['Caminho: ×; caminhos: +.']),
    mc('EASY', 'direct', 'duas-etapas', 'Um semáforo fica verde 40% do tempo. Passando por dois semáforos independentes, qual a chance de pegar os dois verdes?', '0,16', [['0,8', 'Não se somam: 0,4·0,4.'], ['0,4', 'Falta o segundo semáforo.'], ['0,36', '0,36 é a de pegar os dois não verdes.']], ['0,4·0,4 = 0,16.']),
    mc('MEDIUM', 'direct', 'exatamente-uma', 'Lançando 3 moedas, qual a probabilidade de sair exatamente uma cara?', '3/8', [['1/8', 'Há 3 caminhos com uma cara.'], ['1/2', '3/8 < 1/2.'], ['7/8', '7/8 é a de pelo menos uma cara.']], ['CKK, KCK, KKC: 3 caminhos de 1/8.', '3/8.']),
    mc('MEDIUM', 'interpretation', 'cores-diferentes', 'Uma urna tem 4 bolas brancas e 2 pretas. Retiram-se 2 sem reposição. Qual a probabilidade de saírem cores diferentes?', '8/15', [['4/15', 'Some BP e PB.'], ['4/9', '4/9 seria com reposição.'], ['2/5', '2/5 é a de saírem duas brancas.']], ['BP: 4/6·2/5 = 8/30.', 'PB: 2/6·4/5 = 8/30.', '16/30 = 8/15.']),
    mc('HARD', 'multi-step', 'probabilidade-total', 'Uma fábrica tem duas máquinas: A faz 60% das peças, com 2% de defeito; B faz 40%, com 5% de defeito. Qual a probabilidade de uma peça ser defeituosa?', '3,2%', [['7%', 'Pondere pela produção: 0,6·0,02 + 0,4·0,05.'], ['3,5%', '3,5% é a média simples das taxas.'], ['2%', '2% é só a taxa de A.']], ['0,6·0,02 = 0,012.', '0,4·0,05 = 0,020.', 'Total: 0,032 = 3,2%.']),
    mc('HARD', 'context', 'teste-medico', 'Uma doença atinge 1% da população. Um teste dá positivo em 90% dos doentes e em 10% dos saudáveis. Qual a probabilidade de um teste dar positivo?', '10,8%', [['90%', '90% é a sensibilidade, só para doentes.'], ['9,9%', '9,9% são só os falsos positivos.'], ['1%', '1% é a taxa da doença.']], ['Doentes: 0,01·0,9 = 0,009.', 'Saudáveis: 0,99·0,1 = 0,099.', 'Total: 0,108 = 10,8%.']),
  ],
});

export const M20_LESSONS = byId([t01, t02, t03, t04, t05, t06, t07, t08]);
