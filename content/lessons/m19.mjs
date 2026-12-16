// Módulo 19 · Análise combinatória
import {lesson, mc, byId} from './authoring.mjs';

const t01 = lesson(19, 1, {
  title: 'Princípio fundamental da contagem',
  objective: 'Contar possibilidades de escolhas em etapas multiplicando o número de opções de cada etapa.',
  diagnostic: ['Com 3 camisas e 2 calças, quantos looks diferentes?', '6', '3·2 = 6.'],
  intro: 'Quando uma escolha é feita em etapas independentes, o total de possibilidades é o produto das opções de cada etapa. É a regra mais importante da contagem: todas as outras derivam dela.',
  concepts: [['Em etapas', 'Divida a escolha em etapas, uma depois da outra. Ex.: montar um lanche = escolher o pão, depois o recheio, depois a bebida.'], ['Multiplique', 'Se a 1ª etapa tem 3 opções e a 2ª tem 4, o total de combinações é 3 × 4 = 12. Com mais etapas, continue multiplicando.'], ['Comece pelo mais difícil', 'Se alguma etapa tem restrição (por exemplo, “não pode começar com zero”), resolva essa primeiro.']],
  steps: [
    ['Liste as etapas da escolha.', 'Organiza o problema.'],
    ['Conte as opções de cada etapa.', 'Considere o que já foi usado.'],
    ['Multiplique.', 'Cada opção de uma etapa combina com todas as das outras.'],
  ],
  examples: [
    ['Senhas', 'direct', 'Quantas senhas de 3 dígitos (0 a 9) existem, podendo repetir?', ['10·10·10.'], '1 000'],
    ['Placas', 'context', 'Um código tem 2 letras (26 opções) seguidas de 1 dígito. Quantos códigos?', ['26·26·10 = 6 760.'], '6 760'],
  ],
  mistakes: [
    ['Somar quando as etapas acontecem juntas.', 'Etapas "e" multiplicam.'],
    ['Esquecer que um item já usado não pode repetir.', 'Sem repetição, as opções diminuem.'],
    ['Começar pela etapa menos restrita.', 'Restrições primeiro evitam erros.'],
  ],
  summary: ['Etapas sucessivas: multiplique.', 'Sem repetição: opções diminuem.', 'Restrições primeiro.'],
  checks: [['3 entradas, 4 pratos e 2 sobremesas: quantos menus?', '24']],
  links: [['m01.t05', 'Multiplicação.'], [8, 'Princípio aditivo.'], [2, 'Árvores mostram as etapas.']],
  exercises: [
    mc('EASY', 'direct', 'pfc', 'Uma sorveteria tem 5 sabores e 3 tipos de casquinha. Quantas combinações de 1 sabor e 1 casquinha?', '15', [['8', 'Escolhas em etapas multiplicam: 5·3.'], ['5', 'Falta multiplicar pelas casquinhas.'], ['53', 'Não se juntam os algarismos.']], ['5·3 = 15.']),
    mc('EASY', 'concept', 'pfc-conceito', 'Pelo princípio fundamental da contagem, escolhas feitas em etapas sucessivas têm o total de possibilidades obtido por:', 'multiplicação das opções de cada etapa', [['soma das opções de cada etapa', 'Soma é para escolhas alternativas ("ou").'], ['divisão das opções', 'Não há divisão.'], ['a maior das opções', 'Todas as etapas contam.']], ['Etapas "e": multiplique.']),
    mc('MEDIUM', 'direct', 'pfc-sem-repeticao', 'Quantos números de 3 algarismos distintos podem ser formados com 1, 2, 3, 4, 5?', '60', [['125', '125 permite repetir.'], ['15', 'Multiplique 5·4·3.'], ['10', '10 é a combinação, sem ordem.']], ['5·4·3 = 60.']),
    mc('MEDIUM', 'interpretation', 'pfc-restricao', 'Quantos números de 3 algarismos (100 a 999) existem?', '900', [['1 000', 'O primeiro algarismo não pode ser 0.'], ['999', 'De 100 a 999 são 900.'], ['729', '729 exclui o 0 de todas as posições.']], ['9·10·10 = 900.']),
    mc('HARD', 'multi-step', 'pfc-par', 'Quantos números pares de 3 algarismos distintos podem ser formados com 1, 2, 3, 4, 5?', '24', [['60', '60 inclui os ímpares.'], ['48', 'O último algarismo só tem 2 opções.'], ['36', 'Depois do último, sobram 4 e 3 opções.']], ['Último: 2 ou 4 (2 opções).', 'Primeiro: 4; segundo: 3.', '2·4·3 = 24.']),
    mc('HARD', 'context', 'pfc-senha', 'Uma senha tem 4 dígitos, com o primeiro diferente de zero e sem repetir dígitos. Quantas senhas existem?', '4 536', [['5 040', '5 040 permite 0 no início.'], ['9 000', '9 000 permite repetição.'], ['3 024', 'O primeiro tem 9 opções, e o 0 volta a valer depois: 9·9·8·7.']], ['9 (1-9)·9·8·7 = 4 536.']),
  ],
});

const t08 = lesson(19, 8, {
  title: 'Princípio aditivo e multiplicativo',
  objective: 'Decidir quando somar (casos separados, "ou") e quando multiplicar (etapas, "e").',
  diagnostic: ['Vou de ônibus (3 linhas) ou de metrô (2 linhas). Quantas opções?', '5', 'Escolhas alternativas somam.'],
  intro: 'Contar exige decidir entre somar e multiplicar. Casos que não acontecem juntos ("ou") somam; etapas que acontecem em sequência ("e") multiplicam.',
  concepts: [['Soma: “ou”', 'Se a escolha é uma coisa OU outra, e os casos não se misturam, some. 5 sabores de sorvete ou 3 de picolé: 5 + 3 = 8 opções.'], ['Multiplicação: “e”', 'Se a escolha tem etapas, uma E depois outra, multiplique. Um sorvete e uma cobertura: 5 × 4 = 20.'], ['Juntando os dois', 'Separe em casos; multiplique dentro de cada caso; depois some os casos.']],
  steps: [
    ['Pergunte: é "um caso ou outro" ou "uma etapa e outra"?', 'Define a operação.'],
    ['Garanta que os casos não se sobrepõem.', 'Senão haveria contagem dupla.'],
    ['Multiplique dentro dos casos e some os resultados.', 'Estratégia geral.'],
  ],
  examples: [
    ['Ou', 'direct', 'Um cardápio tem 4 massas e 3 carnes. Escolhendo um prato principal, quantas opções?', ['4 + 3.'], '7'],
    ['Casos', 'interpretation', 'Quantos números de 1 ou 2 algarismos distintos podem ser formados com 1, 2, 3?', ['1 algarismo: 3.', '2 algarismos: 3·2 = 6.', 'Total: 9.'], '9'],
  ],
  mistakes: [
    ['Multiplicar alternativas que não acontecem juntas.', '"Ou" soma.'],
    ['Somar casos que se sobrepõem.', 'Desconte a interseção.'],
    ['Esquecer algum caso.', 'Liste todos antes de calcular.'],
  ],
  summary: ['"Ou" (casos separados): soma.', '"E" (etapas): multiplica.', 'Casos + etapas: multiplique e depois some.'],
  checks: [['2 sucos ou 3 refrigerantes: quantas bebidas?', '5']],
  links: [[1, 'Princípio multiplicativo.'], ['m01.t15', 'União de conjuntos.'], [2, 'Árvore de possibilidades.']],
  exercises: [
    mc('EASY', 'direct', 'aditivo', 'Para viajar há 4 voos ou 3 ônibus. Escolhendo um meio de transporte, quantas opções?', '7', [['12', 'Só se escolhe um: 4 + 3.'], ['4', 'Some os ônibus.'], ['1', 'Há várias opções.']], ['4 + 3 = 7.']),
    mc('EASY', 'concept', 'aditivo-conceito', 'Quando as possibilidades são casos separados, que não ocorrem juntos, o total é obtido:', 'somando os casos', [['multiplicando os casos', 'Multiplicação é para etapas.'], ['subtraindo os casos', 'Subtração é para descontar sobreposições.'], ['pelo maior caso', 'Todos os casos contam.']], ['"Ou": soma.']),
    mc('MEDIUM', 'interpretation', 'aditivo-multiplicativo', 'Um cliente pode montar um lanche com pão (2 tipos) e recheio (5 tipos), ou pedir uma salada (3 tipos). Quantas opções?', '13', [['30', 'Lanche e salada são alternativas: 10 + 3.'], ['10', 'Faltam as 3 saladas.'], ['20', '2·5 + 3 = 13.']], ['Lanche: 2·5 = 10.', 'Salada: 3.', 'Total: 13.']),
    mc('MEDIUM', 'direct', 'casos', 'Quantos números de até 2 algarismos distintos (1 ou 2 algarismos) podem ser formados com 1, 2, 3, 4?', '16', [['12', 'Faltam os 4 números de 1 algarismo.'], ['20', '20 inclui algarismos repetidos.'], ['4', 'Faltam os de 2 algarismos.']], ['1 algarismo: 4.', '2 algarismos: 4·3 = 12.', 'Total: 16.']),
    mc('HARD', 'multi-step', 'casos-letras', 'Códigos com 1, 2 ou 3 letras distintas escolhidas entre A, B, C. Quantos códigos?', '15', [['27', '27 conta só 3 letras com repetição.'], ['6', 'Faltam os códigos de 1 e 2 letras.'], ['9', 'Some 3 + 6 + 6.']], ['1 letra: 3.', '2 letras: 6.', '3 letras: 6.', 'Total: 15.']),
    mc('HARD', 'context', 'sobreposicao', 'Numa turma, 12 jogam futebol, 8 jogam vôlei e 3 jogam os dois. Quantos jogam pelo menos um?', '17', [['20', 'Os 3 que jogam ambos foram contados duas vezes.'], ['23', 'Subtraia a interseção.'], ['14', '12 + 8 − 3 = 17.']], ['12 + 8 − 3 = 17.']),
  ],
});

const t02 = lesson(19, 2, {
  title: 'Diagramas de árvore',
  objective: 'Usar a árvore de possibilidades para listar e contar resultados de escolhas em etapas.',
  diagnostic: ['Lançando uma moeda duas vezes, quais os resultados?', 'CC, CK, KC, KK', '4 resultados.'],
  intro: 'A árvore desenha cada etapa como galhos. Cada caminho do início ao fim é uma possibilidade. Ela ajuda a visualizar e a não esquecer casos, especialmente quando as etapas têm opções diferentes.',
  concepts: [['Galhos', 'Cada nível da árvore é uma etapa, e cada galho é uma opção daquela etapa.'], ['Caminhos', 'Cada caminho do começo até a ponta de um galho é um resultado possível. Contar as pontas é contar os resultados.'], ['Árvores tortas', 'Quando uma escolha muda as opções seguintes (ex.: sem repetir), a árvore mostra isso claramente: alguns galhos têm menos ramos.']],
  steps: [
    ['Desenhe a primeira etapa com seus galhos.', 'Início da árvore.'],
    ['De cada galho, desenhe as opções da etapa seguinte.', 'Considere o que já foi escolhido.'],
    ['Conte as pontas finais.', 'Cada ponta é um resultado.'],
  ],
  examples: [
    ['Moedas', 'direct', 'Lançando 3 moedas, quantos resultados?', ['2·2·2.'], '8'],
    ['Torneio', 'interpretation', 'Uma melhor de 3 termina quando alguém vence 2 jogos. Quantas sequências possíveis (A ou B vence cada jogo)?', ['AA, BB.', 'ABA, ABB, BAA, BAB.'], '6'],
  ],
  mistakes: [
    ['Esquecer galhos quando a árvore é irregular.', 'Desenhe tudo.'],
    ['Contar nós intermediários como resultados.', 'Só as pontas finais.'],
    ['Usar a árvore para casos enormes.', 'Para muitos casos, use o princípio multiplicativo.'],
  ],
  summary: ['Cada nível: uma etapa.', 'Cada caminho: um resultado.', 'Útil para árvores irregulares.'],
  checks: [['Árvore de 2 etapas com 3 e 4 galhos: quantas pontas?', '12']],
  links: [[1, 'PFC.'], ['m20.t01', 'Espaço amostral.'], ['m20.t08', 'Probabilidade em etapas.']],
  exercises: [
    mc('EASY', 'direct', 'arvore-moedas', 'Lançando uma moeda e um dado, quantos resultados possíveis?', '12', [['8', '2·6 = 12.'], ['6', 'Falta a moeda.'], ['2', 'Falta o dado.']], ['2·6 = 12.']),
    mc('EASY', 'concept', 'arvore-caminho', 'Numa árvore de possibilidades, cada resultado corresponde a:', 'um caminho do início até uma ponta final', [['um galho da primeira etapa', 'Um galho é só uma parte do caminho.'], ['um nível da árvore', 'Um nível é uma etapa.'], ['o número de etapas', 'As etapas formam os níveis.']], ['Caminho completo = resultado.']),
    mc('MEDIUM', 'interpretation', 'arvore-irregular', 'Uma pessoa escolhe entre suco ou café. Com suco, escolhe laranja ou uva; com café, escolhe com ou sem açúcar, e com ou sem leite. Quantas escolhas finais?', '6', [['8', 'O suco só tem 2 opções, não 4.'], ['4', 'O café tem 2·2 = 4 opções.'], ['5', '2 + 4 = 6.']], ['Suco: 2.', 'Café: 2·2 = 4.', 'Total: 6.']),
    mc('MEDIUM', 'direct', 'arvore-filhos', 'Um casal planeja 3 filhos. Considerando a ordem de nascimento (menino ou menina), quantas sequências possíveis?', '8', [['6', '2·2·2 = 8.'], ['4', 'São 3 etapas, não 2.'], ['3', 'Cada nascimento tem 2 opções.']], ['2³ = 8.']),
    mc('HARD', 'multi-step', 'arvore-torneio', 'Numa melhor de 5, vence quem ganhar 3 jogos primeiro. Em quantas sequências o time A vence em exatamente 4 jogos?', '3', [['4', 'O 4º jogo tem de ser de A: B vence 1 dos 3 primeiros.'], ['6', '6 conta também as vitórias de B.'], ['1', 'B pode vencer o 1º, o 2º ou o 3º jogo.']], ['A vence o 4º jogo.', 'Dos 3 primeiros, B vence 1: 3 posições.']),
    mc('HARD', 'context', 'arvore-caminhos', 'Para ir de casa à escola há 3 ruas até a praça e, da praça, 2 ruas até a escola. Quantos trajetos de ida e volta, sem repetir na volta a rua usada em cada trecho na ida?', '12', [['36', 'Na volta, cada trecho tem uma rua a menos.'], ['6', '6 é só a ida.'], ['24', 'Volta: 1·2 = 2 opções.']], ['Ida: 3·2 = 6.', 'Volta: 1·2 = 2.', 'Total: 12.']),
  ],
});

const t09 = lesson(19, 9, {
  title: 'Fatorial',
  objective: 'Calcular fatoriais e simplificar expressões com fatorial.',
  diagnostic: ['Quanto é 4·3·2·1?', '24', 'Isso é 4!.'],
  intro: 'O fatorial n! é o produto de todos os naturais de n até 1. Ele aparece sempre que contamos maneiras de ordenar coisas, e simplificar frações com fatoriais poupa muito cálculo.',
  concepts: [['O que é', 'n! (lê-se “n fatorial”) é a multiplicação de n até 1: 5! = 5 · 4 · 3 · 2 · 1 = 120.'], ['Casos especiais', '1! = 1 e, por combinação, 0! = 1.'], ['Atalho', 'n! = n · (n − 1)!. Ex.: 7! = 7 · 6!. Isso ajuda a simplificar divisões: 7! ÷ 5! = 7 · 6 = 42.']],
  steps: [
    ['Escreva o fatorial maior até chegar ao menor.', 'Ex.: 8! = 8·7·6!.'],
    ['Corte os fatoriais iguais.', 'Simplifica sem calcular números enormes.'],
    ['Multiplique o que sobrar.', 'Resultado final.'],
  ],
  examples: [
    ['Simplificar', 'direct', 'Calcule 8!/6!.', ['8! = 8·7·6!.', '8·7 = 56.'], '56'],
    ['Equação', 'interpretation', 'Resolva n!/(n − 1)! = 9.', ['n!/(n − 1)! = n.', 'n = 9.'], '9'],
  ],
  mistakes: [
    ['Achar que 0! = 0.', 'Por convenção, 0! = 1.'],
    ['Simplificar 8!/4! como 2!.', 'Fatoriais não se dividem como números: 8!/4! = 8·7·6·5.'],
    ['Somar fatoriais como (a + b)!.', '3! + 2! = 8, mas 5! = 120.'],
  ],
  summary: ['n! = n·(n − 1)·…·1.', '0! = 1.', 'n! = n·(n − 1)!.'],
  checks: [['5!?', '120']],
  links: [[3, 'Permutações usam n!.'], [1, 'PFC.'], ['m01.t05', 'Multiplicação.']],
  exercises: [
    mc('EASY', 'direct', 'fatorial', 'Quanto vale 5!?', '120', [['25', 'Multiplique 5·4·3·2·1.'], ['15', '15 é a soma 5 + 4 + 3 + 2 + 1.'], ['60', '60 = 5·4·3; falta 2·1.']], ['5·4·3·2·1 = 120.']),
    mc('EASY', 'concept', 'zero-fatorial', 'Por convenção, 0! vale:', '1', [['0', 'Por convenção, 0! = 1.'], ['indefinido', 'É definido como 1.'], ['infinito', 'É definido como 1.']], ['0! = 1.']),
    mc('MEDIUM', 'direct', 'simplificar-fatorial', 'Quanto vale 10!/8!?', '90', [['2', 'Fatoriais não se dividem como números.'], ['80', '10·9 = 90.'], ['45', '45 = 90/2; não há divisão por 2!.']], ['10! = 10·9·8!.', '10·9 = 90.']),
    mc('MEDIUM', 'interpretation', 'soma-fatorial', 'Quanto vale 3! + 2!?', '8', [['120', '120 = 5!; não se somam dentro do fatorial.'], ['5', '5 = 3 + 2.'], ['12', '3!·2! = 12.']], ['6 + 2 = 8.']),
    mc('HARD', 'multi-step', 'equacao-fatorial', 'Para que valor de n temos (n + 1)!/(n − 1)! = 30?', '5', [['6', '7·6 = 42 ≠ 30.'], ['30', 'Simplifique: (n + 1)·n = 30.'], ['4', '5·4 = 20 ≠ 30.']], ['(n + 1)·n = 30.', 'n = 5 (6·5 = 30).']),
    mc('HARD', 'context', 'fatorial-contexto', 'Simplifique 12!/(10!·2!), expressão que conta pares escolhidos entre 12 pessoas.', '66', [['132', 'Falta dividir por 2! = 2.'], ['6', 'Fatoriais não se dividem como 12/(10·2).'], ['24', '12·11/2 = 66.']], ['12!/10! = 12·11 = 132.', '132/2 = 66.']),
  ],
});

const t03 = lesson(19, 3, {
  title: 'Permutação simples',
  objective: 'Contar as maneiras de ordenar n elementos distintos: Pₙ = n!.',
  diagnostic: ['De quantas formas 3 pessoas podem fazer fila?', '6', '3·2·1 = 6.'],
  intro: 'Permutar é trocar de lugar. Ordenando todos os n elementos distintos, há n opções para o primeiro lugar, n − 1 para o segundo, e assim por diante: n!.',
  concepts: [['Permutar', 'É arrumar todos os elementos em fila, de todos os jeitos possíveis. Com n elementos diferentes, são n! jeitos. 3 pessoas numa fila: 3! = 6.'], ['Anagramas', 'Anagrama é uma “palavra” com as mesmas letras em outra ordem. Se não há letras repetidas, são n!: AMOR tem 4! = 24.'], ['Elementos grudados', 'Se alguns precisam ficar juntos, trate-os como um bloco só. Arrume os blocos e depois arrume quem está dentro do bloco.']],
  steps: [
    ['Verifique se todos os elementos são usados e distintos.', 'Condição da permutação simples.'],
    ['Aplique restrições primeiro (posições fixas, blocos).', 'Reduz o problema.'],
    ['Calcule o fatorial do que sobrou.', 'Resultado.'],
  ],
  examples: [
    ['Anagramas', 'direct', 'Quantos anagramas tem AMOR?', ['4 letras distintas.', '4! = 24.'], '24'],
    ['Posição fixa', 'interpretation', 'Quantos anagramas de LIVRO começam com L?', ['L fixo.', '4! = 24.'], '24'],
  ],
  mistakes: [
    ['Usar n! quando há letras repetidas.', 'Use permutação com repetição.'],
    ['Esquecer de permutar dentro do bloco.', 'Bloco AB pode ser AB ou BA.'],
    ['Fixar uma posição e esquecer de tirar o elemento da contagem.', 'Sobra n − 1.'],
  ],
  summary: ['Pₙ = n!.', 'Posição fixa: (n − 1)!.', 'Bloco: trate como um elemento e multiplique pelas ordens internas.'],
  checks: [['Anagramas de SOL?', '6']],
  links: [[9, 'Fatorial.'], [4, 'Permutação com repetição.'], [5, 'Arranjo.']],
  exercises: [
    mc('EASY', 'direct', 'permutacao', 'De quantas formas 5 livros diferentes podem ser arrumados numa prateleira?', '120', [['25', '5! = 120, não 5².'], ['5', 'Cada posição tem várias opções.'], ['15', '15 é a soma 1 + 2 + 3 + 4 + 5.']], ['5! = 120.']),
    mc('EASY', 'concept', 'permutacao-conceito', 'Uma permutação simples conta:', 'as ordenações de todos os elementos distintos', [['os subconjuntos de elementos', 'Isso é combinação.'], ['as ordenações com elementos repetidos', 'Essa é a permutação com repetição.'], ['as escolhas de parte dos elementos em ordem', 'Isso é arranjo.']], ['Todos os elementos, em ordem.']),
    mc('MEDIUM', 'direct', 'anagrama-fixo', 'Quantos anagramas de CADERNO começam e terminam com vogal?', '720', [['5 040', '5 040 = 7! sem restrição.'], ['1 440', 'Há 3 vogais: 3·2 = 6 escolhas para as pontas.'], ['120', 'O meio tem 5 letras: 5! = 120, vezes 6.']], ['Vogais A, E, O: pontas 3·2 = 6.', 'Meio: 5! = 120.', '6·120 = 720.']),
    mc('MEDIUM', 'interpretation', 'bloco', 'De quantas formas 4 amigos podem sentar em fila se Ana e Beto ficam juntos?', '12', [['24', '24 é sem restrição.'], ['6', 'Ana e Beto podem trocar de lugar: ×2.'], ['48', 'O bloco conta como 1: 3!·2 = 12.']], ['Bloco + 2 pessoas: 3! = 6.', 'Ordem no bloco: 2.', '12.']),
    mc('HARD', 'multi-step', 'separados', 'De quantas formas 5 pessoas podem fazer fila se Carla e Davi não ficam juntos?', '72', [['48', '48 é o número de filas com eles juntos.'], ['120', '120 é o total sem restrição.'], ['96', '120 − 48 = 72.']], ['Total: 120.', 'Juntos: 4!·2 = 48.', 'Separados: 72.']),
    mc('HARD', 'context', 'mesa-circular', 'De quantas formas 5 pessoas podem sentar ao redor de uma mesa circular (girar não muda a disposição)?', '24', [['120', 'Na mesa circular, rotações são a mesma disposição: (5 − 1)!.'], ['60', '120/2 consideraria também a reflexão.'], ['5', '(5 − 1)! = 24.']], ['Fixe uma pessoa.', 'Ordene as outras 4: 4! = 24.']),
  ],
});

const t04 = lesson(19, 4, {
  title: 'Permutação com repetição',
  objective: 'Contar ordenações quando há elementos repetidos, dividindo pelas trocas que não mudam o resultado.',
  diagnostic: ['Quantos anagramas tem OVO?', '3', 'OVO, OOV, VOO.'],
  intro: 'Se há letras iguais, trocá-las de lugar não cria uma palavra nova. Por isso dividimos n! pelos fatoriais das repetições.',
  concepts: [['Fórmula', 'Quando há elementos repetidos, trocar dois iguais de lugar não cria nada novo. Divida pelos fatoriais das repetições: n! ÷ (a! · b! · …). Ex.: ARARA: 5! ÷ (3! · 2!) = 10.'], ['Caminhos numa grade', 'Ir de um canto ao outro dando d passos para a direita e c para cima: (d + c)! ÷ (d! · c!) caminhos.']],
  steps: [
    ['Conte o total de elementos n.', 'Numerador.'],
    ['Conte quantas vezes cada elemento se repete.', 'Denominador.'],
    ['Divida n! pelo produto dos fatoriais das repetições.', 'Remove duplicatas.'],
  ],
  examples: [
    ['Anagramas', 'direct', 'Anagramas de BANANA.', ['n = 6; A: 3; N: 2.', '720/(6·2) = 60.'], '60'],
    ['Grade', 'interpretation', 'Numa grade, ir de (0, 0) a (3, 2) só andando para a direita ou para cima. Quantos caminhos?', ['3 D e 2 C: DDDCC.', '5!/(3!·2!) = 10.'], '10'],
  ],
  mistakes: [
    ['Usar n! sem dividir.', 'Repetições geram anagramas iguais.'],
    ['Dividir pela quantidade em vez do fatorial.', 'Divida por a!, não por a.'],
    ['Esquecer uma letra repetida.', 'Conte todas as repetições.'],
  ],
  summary: ['n!/(a!·b!·…).', 'Divida pelo fatorial de cada repetição.', 'Caminhos em grade são permutações com repetição.'],
  checks: [['Anagramas de ARARA?', '10']],
  links: [[3, 'Permutação simples.'], [9, 'Fatorial.'], [6, 'Combinação.']],
  exercises: [
    mc('EASY', 'direct', 'anagrama-repeticao', 'Quantos anagramas tem a palavra ASSA?', '6', [['24', 'Há repetições: 4!/(2!·2!).'], ['12', 'Divida também pelo 2! do A.'], ['4', '24/4 = 6.']], ['4!/(2!·2!) = 6.']),
    mc('EASY', 'concept', 'repeticao-conceito', 'Na permutação com repetição, dividimos n! pelos fatoriais das repetições porque:', 'trocar elementos iguais não gera uma ordenação nova', [['há menos elementos', 'Usamos todos os elementos.'], ['a ordem não importa', 'A ordem importa; só iguais não se distinguem.'], ['é uma regra sem motivo', 'O motivo é eliminar duplicatas.']], ['Iguais trocados → mesma palavra.']),
    mc('MEDIUM', 'direct', 'anagrama-medio', 'Quantos anagramas tem MATEMATICA? (M: 2, A: 3, T: 2, E, I, C)', '151 200', [['3 628 800', 'Esse é 10! sem dividir.'], ['302 400', 'Divida também pelo 2! do T.'], ['75 600', 'Divida por 2!·3!·2! = 24.']], ['10! = 3 628 800.', '÷ (2!·3!·2!) = 24 → 151 200.']),
    mc('MEDIUM', 'interpretation', 'caminhos-grade', 'Quantos caminhos mínimos levam de A a B numa grade de 4 quadras para a direita e 3 para cima?', '35', [['12', '12 = 4·3 não conta as ordens.'], ['5 040', '7! sem dividir.'], ['7', '7 é o número de passos.']], ['7 passos: 4 D e 3 C.', '7!/(4!·3!) = 35.']),
    mc('HARD', 'multi-step', 'anagrama-restricao', 'Quantos anagramas de BANANA começam com B?', '10', [['60', '60 é o total sem restrição.'], ['20', 'Restam AAANN: 5!/(3!·2!) = 10.'], ['120', '5! sem dividir.']], ['B fixo.', 'AAANN: 5!/(3!·2!) = 10.']),
    mc('HARD', 'context', 'moedas-ordem', 'Lançando uma moeda 6 vezes, em quantas sequências aparecem exatamente 2 caras?', '15', [['12', 'Escolha as 2 posições das caras: 6!/(2!·4!).'], ['64', '64 é o total de sequências.'], ['30', 'Divida também por 2!: 30/2 = 15.']], ['CCKKKK permutado.', '6!/(2!·4!) = 15.']),
  ],
});

const t05 = lesson(19, 5, {
  title: 'Arranjo',
  objective: 'Contar escolhas ordenadas de p elementos entre n distintos: A(n, p) = n!/(n − p)!.',
  diagnostic: ['Entre 5 atletas, de quantas formas se distribuem ouro e prata?', '20', '5·4 = 20.'],
  intro: 'Arranjo é escolher parte dos elementos quando a ordem (ou a posição, ou o cargo) importa. Pódio, presidente e vice, senhas sem repetição: tudo arranjo.',
  concepts: [['O que é', 'Escolher p elementos de n, numa ordem que importa. Ex.: 1º, 2º e 3º lugar entre 10 corredores: 10 · 9 · 8 = 720.'], ['Fórmula', 'A(n, p) = n! ÷ (n − p)!, que é o mesmo que multiplicar p números a partir de n, descendo.'], ['Como saber se é arranjo', 'Troque dois escolhidos de lugar. Mudou o resultado? É arranjo. Ficou igual? É combinação.']],
  steps: [
    ['Confirme que a ordem importa.', 'Teste da troca.'],
    ['Multiplique p fatores decrescentes a partir de n.', 'PFC sem repetição.'],
    ['Ou use n!/(n − p)!.', 'Mesmo resultado.'],
  ],
  examples: [
    ['Pódio', 'direct', 'Em 8 corredores, quantos pódios (1º, 2º, 3º)?', ['8·7·6 = 336.'], '336'],
    ['Cargos', 'interpretation', 'Numa turma de 30, escolher presidente, vice e secretário.', ['30·29·28 = 24 360.'], '24 360'],
  ],
  mistakes: [
    ['Usar arranjo quando a ordem não importa.', 'Comissões sem cargos são combinações.'],
    ['Usar n·p.', 'São p fatores decrescentes.'],
    ['Errar n − p no denominador.', 'A(8, 3) = 8!/5!.'],
  ],
  summary: ['A(n, p) = n!/(n − p)!.', 'Ordem importa.', 'Teste da troca.'],
  checks: [['A(6, 2)?', '30']],
  links: [[1, 'PFC.'], [6, 'Combinação.'], [3, 'Permutação é arranjo com p = n.']],
  exercises: [
    mc('EASY', 'direct', 'arranjo', 'De quantas formas se escolhem presidente e vice entre 10 pessoas?', '90', [['45', '45 é a combinação: aqui os cargos são diferentes.'], ['100', 'A mesma pessoa não ocupa os dois cargos.'], ['20', 'Multiplique 10·9.']], ['10·9 = 90.']),
    mc('EASY', 'concept', 'arranjo-conceito', 'Em qual situação a ordem dos escolhidos importa?', 'Escolher o 1º, 2º e 3º colocados de uma corrida', [['Escolher 3 frutas para uma salada', 'A salada é a mesma em qualquer ordem.'], ['Escolher 3 pessoas para uma comissão sem cargos', 'Sem cargos, a ordem não importa.'], ['Escolher 6 números na loteria', 'O bilhete é o mesmo em qualquer ordem.']], ['Posições diferentes: ordem importa.']),
    mc('MEDIUM', 'direct', 'arranjo-calculo', 'Quanto vale A(7, 3)?', '210', [['35', '35 é C(7, 3).'], ['343', '343 = 7³ com repetição.'], ['5 040', '5 040 = 7!.']], ['7·6·5 = 210.']),
    mc('MEDIUM', 'interpretation', 'arranjo-senha', 'Uma senha usa 4 letras distintas entre as 26. Quantas senhas existem?', '358 800', [['456 976', '26⁴ permite repetição.'], ['14 950', '14 950 é C(26, 4), sem ordem.'], ['104', '26·4 não conta as escolhas.']], ['26·25·24·23 = 358 800.']),
    mc('HARD', 'multi-step', 'arranjo-restricao', 'Em 6 finalistas, um é brasileiro. Em quantos pódios (ouro, prata, bronze) o brasileiro ganha o ouro?', '20', [['120', '120 são todos os pódios.'], ['60', 'Com ouro fixo, restam 5·4.'], ['10', 'Prata e bronze têm ordem: 5·4.']], ['Ouro fixo.', 'Prata e bronze: 5·4 = 20.']),
    mc('HARD', 'context', 'arranjo-bandeira', 'Uma bandeira tem 3 listras horizontais de cores diferentes, escolhidas entre 5 cores. Quantas bandeiras?', '60', [['10', '10 ignora a ordem das listras.'], ['125', '125 permite cores repetidas.'], ['15', '5·4·3 = 60.']], ['5·4·3 = 60.']),
  ],
});

const t06 = lesson(19, 6, {
  title: 'Combinação',
  objective: 'Contar escolhas de p elementos entre n quando a ordem não importa: C(n, p) = n!/(p!·(n − p)!).',
  diagnostic: ['Entre 4 amigos, quantas duplas diferentes?', '6', 'AB, AC, AD, BC, BD, CD.'],
  intro: 'Combinação é escolher um grupo sem se importar com a ordem: comissões, times, apostas de loteria. Partimos do arranjo e dividimos pelas p! ordens de cada grupo.',
  concepts: [['O que é', 'Escolher p elementos de n, quando a ordem não importa (um grupo, uma comissão). Ex.: escolher 3 de 5 amigos: C(5, 3) = 10.'], ['Fórmula', 'C(n, p) = n! ÷ [p! · (n − p)!]. É o arranjo dividido por p!, porque cada grupo foi contado p! vezes em ordens diferentes.'], ['Simetria', 'C(n, p) = C(n, n − p): escolher quem entra é o mesmo que escolher quem fica de fora.'], ['Casos fáceis', 'C(n, 0) = C(n, n) = 1 e C(n, 1) = n.']],
  steps: [
    ['Confirme que a ordem não importa.', 'Teste da troca.'],
    ['Calcule o arranjo e divida por p!.', 'Remove as ordens.'],
    ['Use a simetria para facilitar.', 'C(20, 18) = C(20, 2).'],
  ],
  examples: [
    ['Comissão', 'direct', 'Comissões de 3 pessoas entre 8.', ['A(8, 3) = 336.', '336/3! = 56.'], '56'],
    ['Loteria', 'context', 'Quantas apostas de 6 números entre 60 existem?', ['C(60, 6) = 50 063 860.'], '50 063 860'],
  ],
  mistakes: [
    ['Usar arranjo para grupos sem ordem.', 'Divida por p!.'],
    ['Dividir por n! em vez de p!.', 'São as ordens dos p escolhidos.'],
    ['Esquecer o PFC quando há dois grupos.', 'Escolha cada grupo e multiplique.'],
  ],
  summary: ['C(n, p) = n!/(p!(n − p)!).', 'Ordem não importa.', 'C(n, p) = C(n, n − p).'],
  checks: [['C(5, 2)?', '10']],
  links: [[5, 'Arranjo.'], [7, 'Contagem com restrições.'], ['m20.t07', 'Contagem em probabilidades.']],
  exercises: [
    mc('EASY', 'direct', 'combinacao', 'Quantas duplas podem ser formadas com 6 pessoas?', '15', [['30', '30 conta AB e BA separadamente.'], ['36', 'Ninguém faz dupla consigo mesmo.'], ['12', 'C(6, 2) = 6·5/2 = 15.']], ['6·5/2 = 15.']),
    mc('EASY', 'concept', 'combinacao-conceito', 'Escolher 3 sabores de sorvete para uma taça (sem ordem) é um problema de:', 'combinação', [['arranjo', 'A ordem dos sabores não importa.'], ['permutação simples', 'Não se ordenam todos os sabores.'], ['princípio aditivo', 'Os sabores são escolhidos juntos.']], ['Grupo sem ordem: combinação.']),
    mc('MEDIUM', 'direct', 'combinacao-calculo', 'Quanto vale C(10, 3)?', '120', [['720', '720 = A(10, 3); divida por 3!.'], ['30', '10·3 não é a fórmula.'], ['240', '720/3 dividiu por 3, não por 3! = 6.']], ['10·9·8 = 720.', '720/6 = 120.']),
    mc('MEDIUM', 'interpretation', 'simetria', 'Quanto vale C(20, 18)?', '190', [['380', '380 = A(20, 2).'], ['20', 'C(20, 18) = C(20, 2).'], ['360', '20·18 não é a fórmula.']], ['C(20, 18) = C(20, 2) = 20·19/2 = 190.']),
    mc('HARD', 'multi-step', 'dois-grupos', 'Uma comissão terá 2 professores (entre 5) e 3 alunos (entre 6). Quantas comissões?', '200', [['30', 'Some não; multiplique C(5, 2)·C(6, 3).'], ['462', '462 = C(11, 5) ignora a divisão em grupos.'], ['120', 'C(6, 3) = 20, não 12.']], ['C(5, 2) = 10.', 'C(6, 3) = 20.', '10·20 = 200.']),
    mc('HARD', 'context', 'apertos-mao', 'Numa reunião com 12 pessoas, cada uma aperta a mão de todas as outras uma vez. Quantos apertos de mão?', '66', [['132', '132 conta cada aperto duas vezes.'], ['144', 'Ninguém aperta a própria mão.'], ['24', 'C(12, 2) = 66.']], ['C(12, 2) = 12·11/2 = 66.']),
  ],
});

const t07 = lesson(19, 7, {
  title: 'Contagem com restrições',
  objective: 'Resolver contagens com condições (incluir, excluir, "pelo menos um") usando casos, complemento e restrições primeiro.',
  diagnostic: ['De 10 senhas possíveis, 3 são proibidas. Quantas são válidas?', '7', 'Total menos proibidas.'],
  intro: 'Problemas reais vêm com condições: "pelo menos um", "sem que", "deve incluir". Três estratégias resolvem quase todos: tratar a restrição primeiro, dividir em casos e contar o complemento.',
  concepts: [['Restrição primeiro', 'Resolva antes as posições ou escolhas obrigatórias, e depois o resto.'], ['Contar o contrário', 'Às vezes é mais fácil: desejados = total − indesejados. Ótimo para “pelo menos um”.'], ['Separar em casos', 'Divida em casos que não se misturam, conte cada um e some.']],
  steps: [
    ['Identifique a restrição.', 'É ela que muda a conta.'],
    ['Escolha a estratégia: fixar, complemento ou casos.', '"Pelo menos" costuma pedir complemento.'],
    ['Confira com um caso pequeno.', 'Evita dupla contagem.'],
  ],
  examples: [
    ['Pelo menos uma mulher', 'interpretation', 'Grupo de 5 homens e 3 mulheres. Comissões de 3 com pelo menos uma mulher.', ['Total: C(8, 3) = 56.', 'Só homens: C(5, 3) = 10.', '56 − 10 = 46.'], '46'],
    ['Pessoa obrigatória', 'direct', 'Comissões de 4 entre 10 pessoas, incluindo obrigatoriamente Ana.', ['Ana dentro.', 'Escolher 3 entre 9: 84.'], '84'],
  ],
  mistakes: [
    ['Contar "pelo menos um" fixando um e escolhendo o resto livremente.', 'Isso conta grupos repetidos; use o complemento.'],
    ['Esquecer de tirar a pessoa obrigatória do total restante.', 'Sobram n − 1 pessoas.'],
    ['Somar casos que se sobrepõem.', 'Os casos devem ser disjuntos.'],
  ],
  summary: ['Restrição primeiro.', '"Pelo menos um": total − nenhum.', 'Casos disjuntos somam.'],
  checks: [['Comissões de 2 entre 6 que excluem Beto?', '10']],
  links: [[6, 'Combinação.'], [8, 'Casos e princípio aditivo.'], ['m20.t03', 'Complementar em probabilidade.']],
  exercises: [
    mc('EASY', 'direct', 'excluir', 'De quantas formas escolher 2 pessoas entre 7, sem incluir Caio?', '15', [['21', '21 inclui Caio; escolha entre 6.'], ['6', 'C(6, 2) = 15.'], ['30', '30 conta a ordem.']], ['Sem Caio: C(6, 2) = 15.']),
    mc('EASY', 'concept', 'complemento', 'Para contar grupos com "pelo menos um" elemento de um tipo, a estratégia mais segura é:', 'total menos os grupos sem nenhum desse tipo', [['fixar um e escolher o resto livremente', 'Isso conta grupos repetidos.'], ['multiplicar todos os tipos', 'Isso não respeita a condição.'], ['contar só os grupos com exatamente um', 'Faltariam os com dois ou mais.']], ['Pelo menos um = total − nenhum.']),
    mc('MEDIUM', 'direct', 'incluir', 'Quantas comissões de 3 pessoas podem ser formadas entre 8, incluindo obrigatoriamente Lia?', '21', [['56', '56 é o total sem restrição.'], ['35', 'C(7, 3) = 35 exclui Lia.'], ['7', 'Escolha 2 entre os outros 7.']], ['Lia fixa.', 'C(7, 2) = 21.']),
    mc('MEDIUM', 'interpretation', 'pelo-menos', 'Num grupo de 4 meninos e 4 meninas, quantas comissões de 3 têm pelo menos uma menina?', '52', [['56', '56 é o total.'], ['4', '4 = só meninos; subtraia.'], ['84', '84 = C(9, 3), número errado de pessoas.']], ['Total: C(8, 3) = 56.', 'Só meninos: C(4, 3) = 4.', '56 − 4 = 52.']),
    mc('HARD', 'multi-step', 'exatamente', 'Num grupo de 5 médicos e 4 enfermeiros, quantas equipes de 4 têm exatamente 2 médicos?', '60', [['126', '126 = C(9, 4) é o total.'], ['16', 'C(5, 2) = 10 e C(4, 2) = 6: multiplique.'], ['120', '10·6 = 60.']], ['Médicos: C(5, 2) = 10.', 'Enfermeiros: C(4, 2) = 6.', '60.']),
    mc('HARD', 'context', 'nao-juntos', 'Entre 10 pessoas, escolhe-se uma comissão de 3. Ana e Beto não aceitam participar juntos. Quantas comissões são possíveis?', '112', [['120', '120 inclui as 8 com Ana e Beto juntos.'], ['56', '56 = C(8, 3), excluindo os dois.'], ['8', '8 são as comissões proibidas.']], ['Total: C(10, 3) = 120.', 'Com os dois: C(8, 1) = 8.', '120 − 8 = 112.']),
  ],
});

export const M19_LESSONS = byId([t01, t08, t02, t09, t03, t04, t05, t06, t07]);
