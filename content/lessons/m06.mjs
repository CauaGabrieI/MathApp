// Módulo 06 · Álgebra fundamental
import {lesson, mc, num, money, frac, byId} from './authoring.mjs';

const t01 = lesson(6, 1, {
  title: 'Variáveis e expressões',
  objective: 'Usar letras para representar números, traduzir frases em expressões algébricas e calcular o valor numérico de uma expressão.',
  diagnostic: ['Se x = 4, quanto vale 3x + 2?', '14', '3x significa 3 vezes x: 3·4 + 2 = 14.'],
  intro: 'Uma letra em Matemática é um número que ainda não conhecemos ou que pode mudar. Em vez de escrever "o preço de 3 cadernos mais a taxa de entrega", escrevemos 3c + 5. Assim uma única expressão serve para qualquer preço.',
  concepts: [['Variável', 'É uma letra que representa um número que pode mudar ou que ainda não sabemos: o preço c, a idade x, o tempo t.'], ['Expressão algébrica', 'É uma “conta com letras”, como 2x + 7 ou a² − 3b. Número colado na letra quer dizer multiplicação: 3x = 3 · x.'], ['Valor numérico', 'É o resultado quando trocamos cada letra por um número. Se x = 4, então 2x + 7 = 2 · 4 + 7 = 15.'], ['Termos semelhantes', 'São termos com a mesma parte de letras (a mesma “parte literal”), como 5x e −2x. Só eles podem ser juntados: 5x − 2x = 3x. Já 3x e 3x² são diferentes e não se juntam.']],
  steps: [
    ['Leia a frase e dê nome (letra) ao valor desconhecido.', 'Sem nomear o valor não dá para escrevê-lo nas contas.'],
    ['Traduza cada parte: "o dobro" → 2x, "a metade" → x/2, "mais 5" → + 5, "o quadrado" → x².', 'Cada palavra corresponde a uma operação.'],
    ['Para o valor numérico, substitua a letra usando parênteses e siga a ordem das operações.', 'Os parênteses evitam erros com números negativos: se x = −3, x² = (−3)² = 9.'],
  ],
  examples: [
    ['Valor numérico', 'direct', 'Calcule 2a² − 3b para a = −2 e b = 5.', ['2·(−2)² − 3·5.', '(−2)² = 4, então 2·4 = 8.', '8 − 15 = −7.'], '−7'],
    ['Corrida de aplicativo', 'context', 'Uma corrida custa R$ 4,00 fixos mais R$ 1,50 por km. Escreva a expressão do preço para x km e calcule para 12 km.', ['Parte fixa: 4. Parte variável: 1,5x.', 'Preço = 4 + 1,5x.', 'Para x = 12: 4 + 18 = 22.'], 'P = 4 + 1,5x; R$ 22,00'],
  ],
  mistakes: [
    ['Ler 3x como "3 e x", e para x = 4 escrever 34.', '3x é 3 vezes x: 3·4 = 12.'],
    ['Fazer −3² = 9 quando x = −3 em x².', 'Use parênteses: (−3)² = 9, mas −3² = −9. Substitua sempre a letra por (valor).'],
    ['Somar termos diferentes: 2x + 3 = 5x.', '2x e 3 não são semelhantes; a expressão já está simplificada.'],
  ],
  summary: ['Letra = número desconhecido ou variável.', 'Número colado na letra indica multiplicação.', 'Valor numérico: substituir com parênteses e calcular.', 'Só termos semelhantes se somam.'],
  checks: [['Traduza "o triplo de um número menos 4".', '3x − 4'], ['Simplifique 7y − 2y + y.', '6y']],
  links: [['m01.t06', 'A ordem das operações das expressões numéricas vale igual aqui.'], [2, 'A distributiva permite abrir parênteses de expressões.'], [6, 'Igualar uma expressão a um valor gera uma equação.']],
  exercises: [
    mc('EASY', 'direct', 'valor-numerico', 'Quanto vale 5x − 3 para x = 4?', num(5 * 4 - 3), [['51', '5x é 5 vezes x, não o número 54.'], ['23', '5·4 = 20; depois subtraia 3, não some.'], ['2', '5x − 3 com x = 4 é 20 − 3.']], ['Substitua: 5·4 − 3.', '20 − 3 = 17.']),
    mc('EASY', 'concept', 'traduzir-expressao', 'Qual expressão representa "a metade de um número somada a 7"?', 'x/2 + 7', [['(x + 7)/2', 'Assim a metade seria de toda a soma, não só do número.'], ['2x + 7', '2x é o dobro, não a metade.'], ['x/7 + 2', 'A divisão é por 2 e a soma é 7.']], ['A metade do número: x/2.', 'Somada a 7: x/2 + 7.']),
    mc('MEDIUM', 'direct', 'termos-semelhantes', 'Simplifique 4a + 3b − a + 2b − 5.', '3a + 5b − 5', [['5a + 5b − 5', '4a − a = 3a, não 5a.'], ['3a + b − 5', '3b + 2b = 5b.'], ['8ab − 5', 'a e b não são semelhantes; não se juntam.']], ['Junte os termos em a: 4a − a = 3a.', 'Junte os termos em b: 3b + 2b = 5b.', 'O número −5 fica sozinho.']),
    mc('MEDIUM', 'interpretation', 'valor-numerico', 'Qual o valor de x² − 2x para x = −3?', num(9 + 6), [['3', '(−3)² = 9 e −2·(−3) = +6; a soma é 15.'], ['−15', '(−3)² é positivo: 9.'], ['−3', 'Calcule cada termo: 9 e +6.']], ['(−3)² = 9.', '−2·(−3) = +6.', '9 + 6 = 15.']),
    mc('HARD', 'context', 'modelar-expressao', 'Um estacionamento cobra R$ 8 pela primeira hora e R$ 3 por hora adicional. Qual expressão dá o preço para h horas (h ≥ 1), e quanto custa 5 horas?', `8 + 3(h − 1); ${money(8 + 3 * 4)}`, [['8 + 3h; R$ 23,00', 'A primeira hora já está nos R$ 8; só h − 1 horas são adicionais.'], ['11h; R$ 55,00', 'Só a primeira hora custa 8; as outras custam 3.'], ['3 + 8(h − 1); R$ 35,00', 'Os valores estão trocados: 8 é da primeira hora.']], ['Horas adicionais: h − 1.', 'Preço: 8 + 3(h − 1).', 'h = 5: 8 + 3·4 = 20.']),
    mc('HARD', 'multi-step', 'perimetro-expressao', 'Um retângulo tem comprimento 2x + 3 e largura x − 1. Qual a expressão do perímetro e seu valor para x = 6?', `6x + 4; ${num(6 * 6 + 4)}`, [['3x + 2; 20', 'Isso é a soma de um comprimento e uma largura; o perímetro tem dois de cada.'], ['6x + 8; 44', 'As larguras somam 2(x − 1) = 2x − 2.'], ['2x² + x − 3; 75', 'Multiplicar os lados dá a área, não o perímetro.']], ['P = 2(2x + 3) + 2(x − 1).', '= 4x + 6 + 2x − 2 = 6x + 4.', 'x = 6: 36 + 4 = 40.']),
  ],
});

const t02 = lesson(6, 2, {
  title: 'Propriedade distributiva',
  objective: 'Aplicar a propriedade distributiva para eliminar parênteses e colocar um fator comum em evidência.',
  diagnostic: ['Quanto é 3·(x + 4)?', '3x + 12', 'O 3 multiplica cada termo de dentro: 3·x + 3·4.'],
  intro: 'Comprar 3 kits com caderno e caneta custa o mesmo que comprar 3 cadernos e 3 canetas. Isso é a distributiva: a(b + c) = ab + ac. Ela é a ferramenta que mais se usa para simplificar expressões e resolver equações.',
  concepts: [['Distributiva', 'O número de fora multiplica cada termo de dentro do parêntese: 3(x + 4) = 3x + 12. Funciona igual com subtração: 2(x − 5) = 2x − 10.'], ['Menos na frente do parêntese', 'O sinal de menos troca o sinal de tudo o que está dentro: −(x − 5) = −x + 5.'], ['Dois parênteses', 'Cada termo do primeiro multiplica cada termo do segundo: (x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6.'], ['Pôr em evidência', 'É a distributiva ao contrário: tirar para fora o número que divide todos os termos. 6x + 9 = 3(2x + 3).']],
  steps: [
    ['Multiplique o fator de fora por cada termo de dentro, um de cada vez.', 'Esquecer um termo é o erro mais comum.'],
    ['Cuide dos sinais: (−)·(−) = (+).', 'É a regra de sinais da multiplicação.'],
    ['Junte os termos semelhantes no final.', 'A expressão fica na forma mais simples.'],
  ],
  examples: [
    ['Abrindo parênteses', 'direct', 'Simplifique 4(2x − 3) − 2(x − 5).', ['4·2x − 4·3 = 8x − 12.', '−2·x − 2·(−5) = −2x + 10.', '8x − 12 − 2x + 10 = 6x − 2.'], '6x − 2'],
    ['Área de um terreno', 'context', 'Um terreno retangular tem lados x + 3 e x + 2 metros. Escreva a área sem parênteses.', ['Área = (x + 3)(x + 2).', '= x·x + 2x + 3x + 6.', '= x² + 5x + 6.'], 'x² + 5x + 6'],
  ],
  mistakes: [
    ['3(x + 4) = 3x + 4.', 'O 3 multiplica também o 4: 3x + 12.'],
    ['−(x − 5) = −x − 5.', 'O menos troca o sinal de todos os termos: −x + 5.'],
    ['(x + 3)(x + 2) = x² + 6.', 'Faltam os produtos cruzados 2x e 3x: x² + 5x + 6.'],
  ],
  summary: ['O fator de fora multiplica cada termo de dentro.', 'Menos antes do parêntese troca todos os sinais.', 'Dois parênteses: cada termo com cada termo.', 'Pôr em evidência é a distributiva ao contrário.'],
  checks: [['Desenvolva 5(2 − y).', '10 − 5y'], ['Coloque em evidência 4x + 8.', '4(x + 2)']],
  links: [[1, 'Simplificar expressões depende de juntar termos semelhantes.'], [6, 'Resolver equações com parênteses começa pela distributiva.'], [3, 'Produtos notáveis são distributivas que aparecem sempre.']],
  exercises: [
    mc('EASY', 'direct', 'distributiva', 'Desenvolva 6(x + 2).', '6x + 12', [['6x + 2', 'O 6 multiplica também o 2.'], ['6x + 8', '6·2 = 12, não 6 + 2.'], ['x + 12', 'O 6 também multiplica o x.']], ['6·x = 6x.', '6·2 = 12.']),
    mc('EASY', 'concept', 'sinal-menos', 'Qual expressão é igual a −(3a − 7)?', '−3a + 7', [['−3a − 7', 'O menos troca o sinal de todos os termos: −7 vira +7.'], ['3a + 7', 'O 3a também troca de sinal.'], ['3a − 7', 'Isso é a expressão original, sem o menos.']], ['−1·3a = −3a.', '−1·(−7) = +7.']),
    mc('MEDIUM', 'direct', 'distributiva', 'Simplifique 3(2x − 1) − (x − 4).', '5x + 1', [['5x − 7', '−(x − 4) = −x + 4; o 4 entra positivo.'], ['7x + 1', '6x − x = 5x.'], ['5x − 5', '−3 + 4 = +1.']], ['3(2x − 1) = 6x − 3.', '−(x − 4) = −x + 4.', '6x − 3 − x + 4 = 5x + 1.']),
    mc('MEDIUM', 'interpretation', 'evidencia', 'Qual é a forma fatorada de 12x² − 18x?', '6x(2x − 3)', [['6(2x² − 18x)', 'O 6 precisa dividir também o 18x: 18x ÷ 6 = 3x.'], ['3x(4x − 18)', '18x ÷ 3x = 6; e dá para tirar um fator maior, 6x.'], ['6x(2x − 18)', '18x ÷ 6x = 3, não 18.']], ['MDC de 12 e 18: 6; x aparece nos dois termos.', 'Fator comum: 6x.', '12x² ÷ 6x = 2x; 18x ÷ 6x = 3.']),
    mc('HARD', 'multi-step', 'produto-parenteses', 'Desenvolva (2x − 3)(x + 4).', '2x² + 5x − 12', [['2x² − 12', 'Faltam os termos cruzados 8x e −3x.'], ['2x² + 11x − 12', '8x − 3x = 5x.'], ['2x² + 5x + 12', '(−3)·4 = −12.']], ['2x·x = 2x²; 2x·4 = 8x.', '−3·x = −3x; −3·4 = −12.', '2x² + 8x − 3x − 12 = 2x² + 5x − 12.']),
    mc('HARD', 'context', 'distributiva-contexto', 'Uma escola comprou n kits a R$ 12 cada e devolveu 5, recebendo o dinheiro de volta. Depois pagou R$ 30 de frete. Qual expressão dá o gasto total, e quanto foi para n = 40?', `12(n − 5) + 30; ${money(12 * 35 + 30)}`, [['12n − 5 + 30; R$ 505,00', 'A devolução abate 5 kits, isto é, 12·5 = 60 reais.'], ['12(n + 5) + 30; R$ 570,00', 'Devolver diminui a quantidade: n − 5.'], ['12(n − 5) − 30; R$ 390,00', 'O frete é pago, então soma.']], ['Kits que ficaram: n − 5.', 'Gasto: 12(n − 5) + 30.', 'n = 40: 12·35 + 30 = 450.']),
  ],
});

const t06 = lesson(6, 6, {
  title: 'Equação do primeiro grau',
  objective: 'Resolver equações do 1º grau com uma incógnita, inclusive com parênteses e frações, e conferir a solução.',
  diagnostic: ['Qual número somado a 7 dá 19?', '12', 'x + 7 = 19 → x = 19 − 7 = 12.'],
  intro: 'Uma equação é como uma balança em equilíbrio: o lado esquerdo pesa o mesmo que o direito. Para descobrir o valor da incógnita, fazemos a mesma operação nos dois lados até sobrar só x de um lado.',
  concepts: [['Equação', 'É uma igualdade com um valor desconhecido (a incógnita, em geral x), como 3x + 5 = 20. Resolver é descobrir o número que deixa a igualdade verdadeira. Aqui, x = 5.'], ['A balança', 'Pense numa balança equilibrada: se você fizer a mesma coisa dos dois lados (somar, tirar, multiplicar ou dividir pelo mesmo número), ela continua equilibrada.'], ['“Passar para o outro lado”', 'É um atalho da balança: o que está somando passa subtraindo, e o que está multiplicando passa dividindo.'], ['Conferir', 'Troque x pela resposta na equação original. Se os dois lados derem o mesmo número, está certo.']],
  steps: [
    ['Elimine parênteses (distributiva) e denominadores (multiplique tudo pelo MMC).', 'Assim a equação fica só com termos simples.'],
    ['Junte os termos com x de um lado e os números do outro.', 'Isola a incógnita.'],
    ['Divida pelo coeficiente de x.', 'Sobra x = valor.'],
    ['Confira substituindo na equação original.', 'Detecta erros de sinal ou de conta.'],
  ],
  examples: [
    ['Com parênteses', 'direct', 'Resolva 3(x − 2) = x + 8.', ['3x − 6 = x + 8.', '3x − x = 8 + 6 → 2x = 14.', 'x = 7.', 'Conferência: 3·5 = 15 e 7 + 8 = 15. ✓'], 'x = 7'],
    ['Com frações', 'interpretation', 'Resolva x/2 + x/3 = 10.', ['MMC(2, 3) = 6: multiplique tudo por 6.', '3x + 2x = 60.', '5x = 60 → x = 12.'], 'x = 12'],
  ],
  mistakes: [
    ['Passar o número sem trocar a operação: x + 5 = 12 → x = 12 + 5.', 'O que soma passa subtraindo: x = 12 − 5 = 7.'],
    ['Em 3x = 12, fazer x = 12 − 3.', '3x é multiplicação; passa dividindo: x = 12 ÷ 3 = 4.'],
    ['Multiplicar só alguns termos pelo MMC.', 'Todos os termos dos dois lados precisam ser multiplicados.'],
  ],
  summary: ['Equação é uma balança: mesma operação nos dois lados.', 'Tire parênteses e denominadores primeiro.', 'Isole x e divida pelo coeficiente.', 'Sempre confira a solução.'],
  checks: [['Resolva 2x − 7 = 11.', 'x = 9'], ['Resolva 5 − x = 2.', 'x = 3']],
  links: [[2, 'A distributiva elimina os parênteses.'], ['m01.t12', 'O MMC elimina os denominadores.'], [9, 'Problemas do dia a dia viram equações.']],
  exercises: [
    mc('EASY', 'direct', 'equacao-1grau', 'Resolva 4x − 5 = 23.', 'x = 7', [['x = 4,5', 'Some 5 aos dois lados: 4x = 28.'], ['x = 72', 'Depois de 4x = 28, divida por 4.'], ['x = 28', '28 é o valor de 4x, não de x.']], ['4x = 23 + 5 = 28.', 'x = 28 ÷ 4 = 7.']),
    mc('EASY', 'concept', 'principio-balanca', 'Em 7x = 42, qual operação isola x?', 'Dividir os dois lados por 7', [['Subtrair 7 dos dois lados', '7x é 7 vezes x; desfaz-se dividindo.'], ['Multiplicar os dois lados por 7', 'Multiplicar aumentaria o coeficiente.'], ['Dividir só o lado esquerdo por 7', 'A mesma operação precisa ser feita nos dois lados.']], ['A operação inversa da multiplicação é a divisão.', '7x ÷ 7 = 42 ÷ 7 → x = 6.']),
    mc('MEDIUM', 'direct', 'equacao-parenteses', 'Resolva 5(x − 1) = 2(x + 8).', 'x = 7', [['x = 3', '5x − 5 = 2x + 16 → 3x = 21.'], ['x = 13/3', '−5 passa para o outro lado somando: 16 + 5 = 21.'], ['x = 3/7', 'De 3x = 21 vem x = 21 ÷ 3.']], ['5x − 5 = 2x + 16.', '3x = 21.', 'x = 7.']),
    mc('MEDIUM', 'interpretation', 'equacao-fracao', 'Resolva (x + 1)/3 = (x − 1)/2.', 'x = 5', [['x = 1', 'Multiplique cruzado: 2(x + 1) = 3(x − 1).'], ['x = −5', '2x + 2 = 3x − 3 → 5 = x.'], ['x = 1/5', 'Os termos em x são 2x e 3x; a diferença é x.']], ['2(x + 1) = 3(x − 1).', '2x + 2 = 3x − 3.', '5 = x.']),
    mc('HARD', 'multi-step', 'equacao-fracao', 'Resolva x/4 − (x − 2)/6 = 1.', 'x = 8', [['x = 16', 'MMC = 12: 3x − 2(x − 2) = 12 → x + 4 = 12.'], ['x = 4', '−2(x − 2) = −2x + 4; então x + 4 = 12.'], ['x = 20', 'O +4 passa subtraindo: x = 12 − 4.']], ['Multiplique tudo por 12: 3x − 2(x − 2) = 12.', '3x − 2x + 4 = 12.', 'x = 8.']),
    mc('HARD', 'context', 'equacao-contexto', 'Dois planos de celular: A cobra R$ 30 fixos + R$ 0,50 por minuto; B cobra R$ 12 fixos + R$ 0,80 por minuto. Com quantos minutos os dois custam o mesmo?', '60 minutos', [['36 minutos', '30 + 0,5m = 12 + 0,8m → 18 = 0,3m.'], ['22,5 minutos', '18 ÷ 0,3 = 60; não divida por 0,8.'], ['Nunca custam o mesmo', 'Iguale as expressões: há uma solução positiva.']], ['30 + 0,5m = 12 + 0,8m.', '18 = 0,3m.', 'm = 60.']),
  ],
});

const t09 = lesson(6, 9, {
  title: 'Problemas com incógnitas',
  objective: 'Transformar problemas escritos em equações do 1º grau, resolvê-las e responder ao que foi perguntado.',
  diagnostic: ['A soma de um número com o seu dobro é 27. Que número é esse?', '9', 'x + 2x = 27 → 3x = 27 → x = 9.'],
  intro: 'A maior dificuldade dos problemas não é a conta, é a tradução. Quando você escolhe bem a incógnita e escreve a equação, o resto é o que já aprendeu na aula anterior.',
  concepts: [['Escolher o x', 'Chame de x a quantidade mais simples do problema e escreva as outras a partir dela: o dobro é 2x; cinco a mais é x + 5.'], ['Achar a igualdade', 'Procure no texto a frase que diz que duas coisas são iguais: “a soma é…”, “o total dá…”, “custam o mesmo”. É ela que vira a equação.'], ['Responder a pergunta', 'Depois de achar x, releia a pergunta: às vezes o problema quer 2x ou x + 5, e não o próprio x.']],
  steps: [
    ['Leia o problema e diga em palavras o que é x.', 'Evita confundir as quantidades no final.'],
    ['Escreva as demais quantidades em função de x.', 'Fica uma só incógnita.'],
    ['Monte a equação com a informação de igualdade e resolva.', 'É uma equação do 1º grau.'],
    ['Responda à pergunta e confira no texto.', 'A solução precisa fazer sentido (sem pessoas fracionárias, por exemplo).'],
  ],
  examples: [
    ['Idades', 'context', 'Ana tem o triplo da idade de Bia. Juntas têm 48 anos. Qual a idade de Ana?', ['Bia: x; Ana: 3x.', 'x + 3x = 48 → 4x = 48 → x = 12.', 'Ana: 3·12 = 36.'], '36 anos'],
    ['Números consecutivos', 'interpretation', 'A soma de três números inteiros consecutivos é 72. Quais são?', ['Números: x, x + 1, x + 2.', '3x + 3 = 72 → x = 23.', 'São 23, 24 e 25.'], '23, 24 e 25'],
  ],
  mistakes: [
    ['Responder x quando a pergunta era outra quantidade.', 'Releia a pergunta: no exemplo, x era a idade de Bia, mas pediram a de Ana.'],
    ['Usar duas letras para quantidades ligadas.', 'Se uma depende da outra, escreva tudo com uma só letra.'],
    ['Traduzir "5 a menos que x" como 5 − x.', '5 a menos que x é x − 5.'],
  ],
  summary: ['Diga em palavras quem é x.', 'Escreva tudo em função de x.', 'Ache a igualdade no texto.', 'Responda exatamente o que foi pedido.'],
  checks: [['Um número mais 15 é igual ao seu dobro. Qual é?', '15']],
  links: [[6, 'Cada problema termina numa equação do 1º grau.'], [8, 'Com duas incógnitas independentes, usamos sistemas.'], ['m02.t05', 'Divisões proporcionais também são resolvidas com incógnitas.']],
  exercises: [
    mc('EASY', 'context', 'problema-equacao', 'Um número somado ao seu triplo dá 52. Qual é o número?', '13', [['17,3', 'Número + triplo = 4x, não 3x.'], ['39', '39 é o triplo; o número é 13.'], ['26', '4x = 52 → x = 13.']], ['x + 3x = 52.', '4x = 52 → x = 13.']),
    mc('EASY', 'concept', 'traduzir-equacao', 'Qual equação traduz "o dobro de um número, diminuído de 8, é igual a 30"?', '2x − 8 = 30', [['2(x − 8) = 30', 'Aqui o 8 seria tirado antes de dobrar.'], ['8 − 2x = 30', '"Diminuído de 8" significa tirar 8 do dobro.'], ['x/2 − 8 = 30', 'Dobro é 2x, não a metade.']], ['O dobro: 2x.', 'Diminuído de 8: 2x − 8.', 'É igual a 30.']),
    mc('MEDIUM', 'context', 'problema-equacao', 'Um caderno custa R$ 7 a mais que uma caneta. Juntos custam R$ 19. Quanto custa o caderno?', money(13), [['R$ 6,00', 'R$ 6 é a caneta; o caderno custa 6 + 7.'], ['R$ 12,00', 'x + (x + 7) = 19 → 2x = 12 → x = 6.'], ['R$ 9,50', 'Os dois não custam o mesmo.']], ['Caneta: x; caderno: x + 7.', '2x + 7 = 19 → x = 6.', 'Caderno: 13.']),
    mc('MEDIUM', 'interpretation', 'consecutivos', 'A soma de dois números pares consecutivos é 94. Qual o maior?', '48', [['47', 'Pares consecutivos diferem de 2: x e x + 2.'], ['46', '46 é o menor.'], ['49', 'O resultado precisa ser par.']], ['x + (x + 2) = 94.', '2x = 92 → x = 46.', 'Maior: 48.']),
    mc('HARD', 'multi-step', 'problema-equacao', 'Pedro gastou 1/3 do salário com aluguel e 1/4 com alimentação, e sobraram R$ 1 500. Qual o salário?', money(3600), [['R$ 2 571,43', 'O que sobrou é 1 − 1/3 − 1/4 = 5/12 do salário.'], ['R$ 2 625,00', 'Os gastos somam 7/12, não 1/3 · 1/4.'], ['R$ 6 000,00', '1 500 é 5/12 do salário, não 1/4.']], ['Gastos: 1/3 + 1/4 = 7/12.', 'Sobrou 5/12 do salário: (5/12)S = 1 500.', 'S = 1 500 · 12 ÷ 5 = 3 600.']),
    mc('HARD', 'context', 'problema-equacao', 'Num estacionamento há carros e motos, 30 veículos ao todo. Sabendo que há 100 rodas, quantas são as motos?', '10', [['20', '20 é o número de carros: 4·20 + 2·10 = 100.'], ['15', 'Com 15 de cada há 90 rodas.'], ['25', 'Teste: 4·5 + 2·25 = 70 rodas.']], ['Motos: m; carros: 30 − m.', '2m + 4(30 − m) = 100 → 120 − 2m = 100.', 'm = 10.']),
  ],
});

const t07 = lesson(6, 7, {
  title: 'Inequações de primeiro grau',
  objective: 'Resolver inequações do 1º grau, representar a solução na reta e lembrar de inverter o sinal ao multiplicar ou dividir por negativo.',
  diagnostic: ['Quais números inteiros positivos satisfazem x + 3 < 7?', '1, 2 e 3', 'x < 4; positivos: 1, 2 e 3.'],
  intro: 'Nem toda pergunta tem uma única resposta. "Quantas horas posso usar o plano sem passar de R$ 50?" tem várias respostas: todas as que ficam abaixo de um limite. Isso é uma inequação.',
  concepts: [['Os sinais', '< menor que; > maior que; ≤ menor ou igual; ≥ maior ou igual. Uma inequação pergunta “para quais números isto é verdade?”, e a resposta costuma ter infinitos números.'], ['Como resolver', 'Do mesmo jeito que uma equação: pode somar ou subtrair o mesmo número dos dois lados sem mexer no sinal.'], ['A regra especial', 'Multiplicou ou dividiu os dois lados por um número negativo? Vire o sinal. Ex.: −2x > 6 vira x < −3. (Pense: 2 < 3, mas −2 > −3.)'], ['A resposta é um intervalo', 'x < −3 são todos os números à esquerda de −3 na reta. Bolinha aberta em −3, porque o −3 não entra.']],
  steps: [
    ['Resolva como equação: tire parênteses, junte termos.', 'As mesmas regras valem.'],
    ['Ao dividir pelo coeficiente, veja o sinal dele; se for negativo, inverta a desigualdade.', 'Multiplicar por negativo inverte a ordem: 2 < 3, mas −2 > −3.'],
    ['Escreva a solução e teste um número dela.', 'O teste mostra se o sentido está certo.'],
  ],
  examples: [
    ['Dividindo por negativo', 'direct', 'Resolva 5 − 3x ≥ 14.', ['−3x ≥ 9.', 'Divida por −3 e inverta: x ≤ −3.', 'Teste x = −4: 5 + 12 = 17 ≥ 14 ✓.'], 'x ≤ −3'],
    ['Limite de gasto', 'context', 'Um plano custa R$ 20 mais R$ 1,50 por GB extra. Quantos GB extras, no máximo, cabem em R$ 50?', ['20 + 1,5g ≤ 50.', '1,5g ≤ 30 → g ≤ 20.'], 'até 20 GB'],
  ],
  mistakes: [
    ['Dividir por número negativo sem inverter o sinal.', '−2x < 8 → x > −4 (o sinal vira).'],
    ['Inverter o sinal ao somar ou subtrair.', 'Só multiplicação e divisão por negativo invertem.'],
    ['Usar bolinha fechada em x < a.', 'Fechada só com ≤ ou ≥; com < ou > a bolinha é aberta.'],
  ],
  summary: ['Resolve-se como equação.', 'Por negativo (× ou ÷), o sinal inverte.', 'A solução é um intervalo.', 'Teste um número da resposta.'],
  checks: [['Resolva −x > 2.', 'x < −2'], ['Resolva 3x − 1 ≤ 8.', 'x ≤ 3']],
  links: [[6, 'Os passos são os mesmos da equação.'], ['m01.t14', 'A solução é representada na reta numérica.'], ['m09.t05', 'O estudo do sinal da função afim usa inequações.']],
  exercises: [
    mc('EASY', 'direct', 'inequacao', 'Resolva 2x + 3 < 11.', 'x < 4', [['x > 4', 'O coeficiente 2 é positivo: o sinal não inverte.'], ['x < 7', '2x < 8 → divida por 2.'], ['x = 4', 'Inequação tem como resposta um intervalo.']], ['2x < 8.', 'x < 4.']),
    mc('EASY', 'concept', 'inversao-sinal', 'Em qual passagem o sinal da desigualdade deve ser invertido?', 'Ao dividir os dois lados por −4', [['Ao somar −4 aos dois lados', 'Somar ou subtrair, mesmo negativos, não inverte.'], ['Ao multiplicar os dois lados por 4', 'Só multiplicação por negativo inverte.'], ['Ao trocar x de lado sem mudar nada', 'Isso altera a desigualdade de forma errada.']], ['Multiplicar ou dividir por negativo inverte a ordem dos números.']),
    mc('MEDIUM', 'direct', 'inequacao', 'Resolva 7 − 2x ≤ 1.', 'x ≥ 3', [['x ≤ 3', 'Ao dividir por −2, o sinal ≤ vira ≥.'], ['x ≥ −3', '−2x ≤ −6 → x ≥ 3 (−6 ÷ −2 = 3).'], ['x ≤ −3', 'Faltou inverter e o sinal do número está errado.']], ['−2x ≤ −6.', 'Divida por −2 e inverta: x ≥ 3.']),
    mc('MEDIUM', 'interpretation', 'inteiros-solucao', 'Quantos números inteiros satisfazem −2 < x ≤ 3?', '5', [['6', '−2 não entra (sinal <): são −1, 0, 1, 2, 3.'], ['4', 'O 3 entra (sinal ≤).'], ['3', 'Conte também −1 e 0.']], ['Inteiros maiores que −2: −1, 0, 1, …', 'Até 3, incluindo: −1, 0, 1, 2, 3.', 'Total: 5.']),
    mc('HARD', 'multi-step', 'inequacao', 'Resolva 3(x − 2) − 5x > 4.', 'x < −5', [['x > −5', 'Ao dividir por −2, inverta o sinal.'], ['x < 5', '−2x > 10 → x < −5.'], ['x > 5', 'Sinal e valor errados: −2x > 10.']], ['3x − 6 − 5x > 4.', '−2x > 10.', 'x < −5.']),
    mc('HARD', 'context', 'inequacao-contexto', 'Um aluno tem notas 6,0 e 5,5 e fará a terceira prova. Para passar, a média das três precisa ser pelo menos 7,0. Qual a nota mínima?', num(21 - 11.5), [['7,0', 'Soma necessária: 21; já tem 11,5.'], ['8,5', '21 − 11,5 = 9,5.'], ['10,5', 'A soma das três precisa ser 3·7 = 21.']], ['(6 + 5,5 + n)/3 ≥ 7.', '11,5 + n ≥ 21.', 'n ≥ 9,5.']),
  ],
});

const t08 = lesson(6, 8, {
  title: 'Sistemas lineares 2x2',
  objective: 'Resolver sistemas de duas equações do 1º grau com duas incógnitas pelos métodos da substituição e da adição.',
  diagnostic: ['Dois números somam 10 e diferem de 2. Quais são?', '6 e 4', 'x + y = 10 e x − y = 2: somando, 2x = 12.'],
  intro: 'Quando um problema tem duas quantidades desconhecidas e duas informações, montamos duas equações. A solução do sistema é o par (x, y) que satisfaz as duas ao mesmo tempo.',
  concepts: [['O que é', 'São duas equações com duas incógnitas que precisam ser verdadeiras ao mesmo tempo, como x + y = 10 e x − y = 2. A resposta é um par de números (x, y); aqui, (6, 4).'], ['Método da substituição', 'Isole uma letra numa equação (y = 10 − x) e coloque esse valor na outra. Sobra uma equação com uma letra só.'], ['Método da adição', 'Some (ou subtraia) as duas equações para uma letra sumir. Às vezes é preciso multiplicar uma delas antes, para os números ficarem opostos.'], ['Quantas soluções', 'Em geral há uma solução. Mas um sistema pode não ter nenhuma (impossível) ou ter infinitas (indeterminado).']],
  steps: [
    ['Escolha o método: substituição quando uma letra já está isolada ou tem coeficiente 1; adição quando os coeficientes se cancelam facilmente.', 'O método certo deixa as contas menores.'],
    ['Elimine uma incógnita e resolva a equação que sobra.', 'Uma equação do 1º grau você já sabe resolver.'],
    ['Volte em qualquer equação para achar a outra incógnita.', 'O par precisa ficar completo.'],
    ['Confira o par nas duas equações.', 'Precisa servir para as duas.'],
  ],
  examples: [
    ['Método da adição', 'direct', 'Resolva {2x + 3y = 12; 4x − 3y = 6}.', ['Some: 6x = 18 → x = 3.', '2·3 + 3y = 12 → 3y = 6 → y = 2.'], '(3, 2)'],
    ['Ingressos', 'context', 'Um cinema vendeu 200 ingressos: inteira a R$ 30 e meia a R$ 15, arrecadando R$ 4 800. Quantas inteiras?', ['i + m = 200 e 30i + 15m = 4 800.', 'm = 200 − i → 30i + 15(200 − i) = 4 800.', '15i + 3 000 = 4 800 → i = 120.'], '120 inteiras'],
  ],
  mistakes: [
    ['Achar x e esquecer de calcular y.', 'A solução é o par (x, y).'],
    ['Somar as equações sem que uma letra se cancele.', 'Multiplique antes uma equação para os coeficientes ficarem opostos.'],
    ['Conferir só em uma equação.', 'O par tem que satisfazer as duas.'],
  ],
  summary: ['Duas incógnitas pedem duas equações.', 'Substituição: isole e troque.', 'Adição: cancele uma letra.', 'A resposta é um par; confira nas duas.'],
  checks: [['Resolva {x + y = 7; x − y = 1}.', '(4, 3)']],
  links: [[6, 'Cada método termina numa equação do 1º grau.'], ['m09.t07', 'Graficamente, a solução é o cruzamento de duas retas.'], ['m07.t05', 'Sistemas com equação do 2º grau usam a substituição.']],
  exercises: [
    mc('EASY', 'direct', 'sistema-adicao', 'Resolva {x + y = 15; x − y = 3}.', '(9, 6)', [['(6, 9)', 'Somando: 2x = 18 → x = 9; então y = 6.'], ['(12, 3)', '12 + 3 = 15, mas 12 − 3 = 9 ≠ 3.'], ['(9, 3)', '9 + 3 ≠ 15.']], ['Some as equações: 2x = 18 → x = 9.', 'y = 15 − 9 = 6.']),
    mc('EASY', 'concept', 'sistema-conferencia', 'Qual par é solução de {2x + y = 7; x − y = 2}?', '(3, 1)', [['(2, 3)', '2 − 3 = −1, não 2.'], ['(1, 5)', '1 − 5 = −4, não 2.'], ['(4, 2)', '2·4 + 2 = 10, não 7.']], ['Teste (3, 1): 2·3 + 1 = 7 ✓.', '3 − 1 = 2 ✓.']),
    mc('MEDIUM', 'direct', 'sistema-substituicao', 'Resolva {y = 2x − 1; 3x + y = 19}.', '(4, 7)', [['(7, 4)', 'x = 4 e y = 7; a ordem do par é (x, y).'], ['(3,6; 6,2)', '3x + 2x − 1 = 19 → 5x = 20.'], ['(4, 9)', 'y = 2·4 − 1 = 7.']], ['3x + (2x − 1) = 19.', '5x = 20 → x = 4.', 'y = 7.']),
    mc('MEDIUM', 'interpretation', 'tipo-sistema', 'O sistema {x + 2y = 4; 2x + 4y = 10} é:', 'impossível (sem solução)', [['possível e determinado', 'Multiplicando a 1ª por 2: 2x + 4y = 8, que contradiz 10.'], ['indeterminado (infinitas soluções)', 'Seria indeterminado se o lado direito fosse 8.'], ['possível, com solução (0, 2)', '(0, 2) satisfaz a 1ª, mas 2·0 + 4·2 = 8 ≠ 10.']], ['2·(x + 2y) = 8.', 'A 2ª diz que o mesmo valor é 10: contradição.']),
    mc('HARD', 'multi-step', 'sistema-adicao', 'Resolva {3x + 2y = 16; 5x − 3y = 14}.', '(4, 2)', [['(2, 5)', '5·2 − 3·5 = −5 ≠ 14.'], ['(4, −2)', '3·4 + 2·(−2) = 8 ≠ 16.'], ['(6, −1)', '5·6 − 3·(−1) = 33 ≠ 14.']], ['Multiplique a 1ª por 3 e a 2ª por 2: 9x + 6y = 48 e 10x − 6y = 28.', 'Some: 19x = 76 → x = 4.', '3·4 + 2y = 16 → y = 2.']),
    mc('HARD', 'context', 'sistema-contexto', 'Numa lanchonete, 2 sucos e 3 pães custam R$ 19; 1 suco e 2 pães custam R$ 11. Quanto custa um suco?', money(5), [['R$ 3,00', 'R$ 3 é o pão.'], ['R$ 4,00', 'Teste: 2·4 + 3p = 19 e 4 + 2p = 11 dão p diferentes.'], ['R$ 6,50', 'Multiplique a 2ª por 2 e subtraia da 1ª: p = 3.']], ['2s + 3p = 19 e s + 2p = 11.', '2·(2ª): 2s + 4p = 22; subtraindo a 1ª: p = 3.', 's = 11 − 6 = 5.']),
  ],
});

const t03 = lesson(6, 3, {
  title: 'Produtos notáveis',
  objective: 'Reconhecer e desenvolver rapidamente o quadrado da soma, o quadrado da diferença e o produto da soma pela diferença.',
  diagnostic: ['Desenvolva (x + 3)².', 'x² + 6x + 9', '(x + 3)(x + 3) = x² + 3x + 3x + 9.'],
  intro: 'Alguns produtos aparecem tanto que vale decorar o resultado. Eles são só a distributiva feita uma vez; depois você usa o "atalho" e economiza tempo e erros.',
  concepts: [['Quadrado da soma', '(a + b)² = a² + 2ab + b²: o quadrado do primeiro, mais duas vezes o primeiro vezes o segundo, mais o quadrado do segundo. Ex.: (x + 3)² = x² + 6x + 9.'], ['Quadrado da diferença', '(a − b)² = a² − 2ab + b²: igual ao anterior, só o termo do meio fica negativo.'], ['Soma vezes diferença', '(a + b)(a − b) = a² − b²: os termos do meio se cancelam. Ex.: (x + 5)(x − 5) = x² − 25.'], ['Desenho', 'Um quadrado de lado a + b pode ser dividido em um quadrado a², um quadrado b² e dois retângulos ab. Por isso aparece o 2ab.']],
  steps: [
    ['Identifique o formato: (a + b)², (a − b)² ou (a + b)(a − b).', 'Cada formato tem sua regra.'],
    ['Descubra quem é a e quem é b (podem ser 2x, 3y…).', 'O quadrado de 2x é 4x², não 2x².'],
    ['Aplique a regra e simplifique.', 'Evita fazer toda a distributiva.'],
  ],
  examples: [
    ['Quadrado da diferença', 'direct', 'Desenvolva (2x − 5)².', ['a = 2x, b = 5.', 'a² = 4x²; 2ab = 20x; b² = 25.', '4x² − 20x + 25.'], '4x² − 20x + 25'],
    ['Conta de cabeça', 'interpretation', 'Calcule 51 × 49 sem calculadora.', ['51 × 49 = (50 + 1)(50 − 1).', '= 50² − 1² = 2 500 − 1.', '= 2 499.'], '2 499'],
  ],
  mistakes: [
    ['(a + b)² = a² + b².', 'Falta o termo 2ab: (x + 3)² = x² + 6x + 9.'],
    ['(3x)² = 3x².', 'O expoente vale para o 3 também: 9x².'],
    ['(a − b)² = a² − b².', '(a − b)² = a² − 2ab + b²; a² − b² é (a + b)(a − b).'],
  ],
  summary: ['(a + b)² = a² + 2ab + b².', '(a − b)² = a² − 2ab + b².', '(a + b)(a − b) = a² − b².', 'Cuidado com o quadrado de termos como 2x.'],
  checks: [['Desenvolva (y − 1)².', 'y² − 2y + 1'], ['Desenvolva (x + 7)(x − 7).', 'x² − 49']],
  links: [[2, 'Produtos notáveis são distributivas.'], [4, 'Lidos ao contrário, viram fatoração.'], ['m07.t01', 'Completar quadrados ajuda a entender a equação do 2º grau.']],
  exercises: [
    mc('EASY', 'direct', 'quadrado-soma', 'Desenvolva (x + 4)².', 'x² + 8x + 16', [['x² + 16', 'Falta o termo 2·x·4 = 8x.'], ['x² + 4x + 16', 'O termo do meio é 2·x·4 = 8x.'], ['x² + 8x + 8', '4² = 16.']], ['x² + 2·x·4 + 4².', '= x² + 8x + 16.']),
    mc('EASY', 'concept', 'soma-diferenca', 'Qual produto é igual a x² − 36?', '(x + 6)(x − 6)', [['(x − 6)²', '(x − 6)² = x² − 12x + 36.'], ['(x − 18)(x + 2)', 'Dá x² − 16x − 36.'], ['(x − 6)(x − 6)', 'É o mesmo que (x − 6)².']], ['a² − b² = (a + b)(a − b).', 'x² − 6² = (x + 6)(x − 6).']),
    mc('MEDIUM', 'direct', 'quadrado-diferenca', 'Desenvolva (3x − 2)².', '9x² − 12x + 4', [['3x² − 12x + 4', '(3x)² = 9x².'], ['9x² − 6x + 4', '2·3x·2 = 12x.'], ['9x² − 4', 'Falta o termo do meio, −12x.']], ['(3x)² = 9x².', '2·3x·2 = 12x (com sinal −).', '2² = 4.']),
    mc('MEDIUM', 'interpretation', 'calculo-mental', 'Usando produtos notáveis, quanto é 102²?', num(102 ** 2), [['10 044', '2·100·2 = 400, então são 4 centenas: 10 404.'], ['10 004', 'Falta 2·100·2 = 400.'], ['10 204', '2·100·2 = 400, não 200.']], ['(100 + 2)².', '10 000 + 400 + 4.', '= 10 404.']),
    mc('HARD', 'multi-step', 'simplificar-notavel', 'Simplifique (x + 3)² − (x − 3)².', '12x', [['18', '(x + 3)² − (x − 3)² = (x² + 6x + 9) − (x² − 6x + 9).'], ['2x² + 18', 'Os termos x² e 9 se cancelam na subtração.'], ['0', 'Os termos 6x e −6x não se cancelam: 6x − (−6x) = 12x.']], ['(x² + 6x + 9) − (x² − 6x + 9).', '= 6x + 6x.', '= 12x.']),
    mc('HARD', 'context', 'notavel-area', 'Um quadrado de lado x cm teve cada lado aumentado em 5 cm. Em quanto a área aumentou?', '(10x + 25) cm²', [['25 cm²', 'A área nova é (x + 5)² = x² + 10x + 25; aumentou 10x + 25.'], ['(5x + 25) cm²', 'O termo do meio é 2·5·x = 10x.'], ['(x² + 25) cm²', 'O aumento é a área nova menos x².']], ['Nova área: (x + 5)² = x² + 10x + 25.', 'Aumento: 10x + 25.']),
  ],
});

const t04 = lesson(6, 4, {
  title: 'Fatoração algébrica',
  objective: 'Fatorar expressões por fator comum, agrupamento, diferença de quadrados e trinômio quadrado perfeito.',
  diagnostic: ['Fatore 5x + 15.', '5(x + 3)', '5 é fator comum: 5x = 5·x e 15 = 5·3.'],
  intro: 'Fatorar é escrever uma soma como produto. É o caminho inverso dos produtos notáveis e serve para simplificar frações, resolver equações do 2º grau e fazer contas de cabeça.',
  concepts: [['Fatorar', 'É transformar uma soma numa multiplicação. É o caminho contrário da distributiva.'], ['Fator comum', 'Tire para fora o que divide todos os termos: ax + ay = a(x + y); 4x + 6 = 2(2x + 3).'], ['Agrupamento', 'Com 4 termos, junte dois a dois e tire o fator comum de cada par: ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y).'], ['Diferença de quadrados e quadrado perfeito', 'a² − b² = (a + b)(a − b). E a² + 2ab + b² = (a + b)², mas só se o termo do meio for mesmo 2ab.']],
  steps: [
    ['Procure sempre primeiro um fator comum.', 'Ele simplifica tudo o que vem depois.'],
    ['Conte os termos: 2 termos → diferença de quadrados; 3 → trinômio; 4 → agrupamento.', 'O número de termos sugere o método.'],
    ['Confira multiplicando de volta.', 'A fatoração deve reproduzir a expressão original.'],
  ],
  examples: [
    ['Fator comum e diferença de quadrados', 'direct', 'Fatore 2x² − 18.', ['Fator comum 2: 2(x² − 9).', 'x² − 9 = (x + 3)(x − 3).', '2(x + 3)(x − 3).'], '2(x + 3)(x − 3)'],
    ['Agrupamento', 'interpretation', 'Fatore xy + 3x + 2y + 6.', ['x(y + 3) + 2(y + 3).', '(y + 3) é comum: (x + 2)(y + 3).'], '(x + 2)(y + 3)'],
  ],
  mistakes: [
    ['Tirar um fator comum que não divide todos os termos.', 'Em 4x + 6, o fator comum é 2, não 4: 2(2x + 3).'],
    ['Fatorar x² + 9 como (x + 3)(x − 3).', 'Soma de quadrados não fatora nos reais; só a diferença.'],
    ['Achar que x² + 5x + 9 é quadrado perfeito.', 'Seria se o meio fosse 2·x·3 = 6x.'],
  ],
  summary: ['Primeiro, fator comum.', '2 termos: diferença de quadrados.', '3 termos: confira o quadrado perfeito.', '4 termos: agrupamento. Sempre confira multiplicando.'],
  checks: [['Fatore x² − 25.', '(x + 5)(x − 5)'], ['Fatore x² + 10x + 25.', '(x + 5)²']],
  links: [[3, 'Fatorar é ler os produtos notáveis ao contrário.'], [5, 'Simplificar frações algébricas exige fatorar.'], ['m07.t01', 'Equações do 2º grau podem ser resolvidas fatorando.']],
  exercises: [
    mc('EASY', 'direct', 'fator-comum', 'Fatore 7x − 21.', '7(x − 3)', [['7(x − 21)', '21 ÷ 7 = 3.'], ['7x(1 − 3)', 'O 21 não tem x.'], ['x(7 − 21)', 'O x não aparece no 21.']], ['Fator comum: 7.', '7x ÷ 7 = x; 21 ÷ 7 = 3.']),
    mc('EASY', 'concept', 'diferenca-quadrados', 'Qual expressão pode ser fatorada como diferença de quadrados?', '4x² − 9', [['x² + 16', 'É soma de quadrados; não fatora assim.'], ['x² − 7x', 'Tem fator comum x, mas não é diferença de quadrados.'], ['x³ − 8', '8 e x³ são cubos, não quadrados.']], ['4x² = (2x)² e 9 = 3².', '4x² − 9 = (2x + 3)(2x − 3).']),
    mc('MEDIUM', 'direct', 'quadrado-perfeito', 'Fatore x² − 14x + 49.', '(x − 7)²', [['(x + 7)²', 'O termo do meio é negativo: (x − 7)².'], ['(x − 7)(x + 7)', 'Isso dá x² − 49.'], ['(x − 49)²', '49 = 7²; o termo é 7.']], ['x² = (x)²; 49 = 7².', '2·x·7 = 14x, com sinal −.', '(x − 7)².']),
    mc('MEDIUM', 'interpretation', 'agrupamento', 'Fatore ab + 2a + 5b + 10.', '(a + 5)(b + 2)', [['(a + 2)(b + 5)', 'Multiplique: (a + 2)(b + 5) = ab + 5a + 2b + 10.'], ['(a + b)(2 + 5)', 'Isso dá 7a + 7b.'], ['ab(2 + 5 + 10)', 'Nem todos os termos têm ab.']], ['a(b + 2) + 5(b + 2).', '(a + 5)(b + 2).']),
    mc('HARD', 'multi-step', 'fatoracao-completa', 'Fatore completamente 3x³ − 12x.', '3x(x + 2)(x − 2)', [['3x(x² − 4)', 'x² − 4 ainda fatora: (x + 2)(x − 2).'], ['3(x³ − 4x)', 'O x também é comum.'], ['3x(x − 2)²', '(x − 2)² = x² − 4x + 4, não x² − 4.']], ['Fator comum: 3x(x² − 4).', 'x² − 4 = (x + 2)(x − 2).']),
    mc('HARD', 'context', 'fatoracao-calculo', 'Use fatoração para calcular 87² − 13².', num(87 ** 2 - 13 ** 2), [['74²', '(a − b)² ≠ a² − b².'], ['5 476', 'Isso é 74²; a² − b² = (a + b)(a − b).'], ['10 000', '100² seria (87 + 13)²; aqui é (87 + 13)(87 − 13).']], ['87² − 13² = (87 + 13)(87 − 13).', '= 100 · 74.', '= 7 400.']),
  ],
});

const t05 = lesson(6, 5, {
  title: 'Frações algébricas',
  objective: 'Simplificar, somar, multiplicar e dividir frações algébricas, indicando os valores proibidos.',
  diagnostic: ['Simplifique 6x/9.', '2x/3', 'Divida numerador e denominador por 3.'],
  intro: 'Frações algébricas seguem exatamente as regras das frações numéricas. A diferença é que, para simplificar, precisamos fatorar, e o denominador nunca pode ser zero.',
  concepts: [['O denominador não pode ser zero', 'Em 3/(x − 2), x não pode ser 2, porque daria divisão por zero. Esses valores proibidos são a “condição de existência”.'], ['Simplificar', 'Fatore em cima e embaixo e cancele os fatores iguais. Só se cancela o que está multiplicando, nunca o que está somando.'], ['Somar e subtrair', 'Como nas frações de números: deixe os denominadores iguais (MMC) e depois some os de cima.'], ['Multiplicar e dividir', 'Multiplique em cima com em cima e embaixo com embaixo. Para dividir, multiplique pela segunda fração invertida.']],
  steps: [
    ['Anote os valores que zeram o denominador.', 'A resposta só vale fora deles.'],
    ['Fatore tudo o que for possível.', 'Os fatores comuns aparecem.'],
    ['Opere (MMC para somar, produto para multiplicar) e cancele fatores iguais.', 'É a mesma regra das frações.'],
  ],
  examples: [
    ['Simplificando', 'direct', 'Simplifique (x² − 9)/(x + 3).', ['x ≠ −3.', 'x² − 9 = (x + 3)(x − 3).', 'Cancela (x + 3): x − 3.'], 'x − 3 (x ≠ −3)'],
    ['Somando', 'interpretation', 'Calcule 2/x + 3/(2x).', ['MMC(x, 2x) = 2x.', '2/x = 4/(2x).', '4/(2x) + 3/(2x) = 7/(2x).'], '7/(2x)'],
  ],
  mistakes: [
    ['Cancelar parcelas: (x + 5)/x = 5.', 'Só fatores se cancelam; (x + 5)/x não simplifica assim.'],
    ['Somar numeradores e denominadores: 1/x + 1/y = 2/(x + y).', '1/x + 1/y = (y + x)/(xy).'],
    ['Esquecer a condição de existência.', 'x que zera o denominador original nunca é permitido.'],
  ],
  summary: ['Denominador ≠ 0.', 'Simplificar = fatorar e cancelar fatores.', 'Somar com MMC.', 'Dividir = multiplicar pelo inverso.'],
  checks: [['Simplifique (2x + 4)/2.', 'x + 2'], ['Para quais x a fração 1/(x − 5) existe?', 'x ≠ 5']],
  links: [['m01.t12', 'As regras são as das frações numéricas.'], [4, 'Simplificar depende de fatorar.'], ['m08.t02', 'O domínio de uma função exclui os valores proibidos.']],
  exercises: [
    mc('EASY', 'direct', 'simplificar-fracao', 'Simplifique 12x²/(4x), com x ≠ 0.', '3x', [['3x²', 'x² ÷ x = x.'], ['8x', '12 ÷ 4 = 3.'], ['3', 'Sobra um fator x.']], ['12 ÷ 4 = 3.', 'x² ÷ x = x.']),
    mc('EASY', 'concept', 'condicao-existencia', 'Para quais valores de x a fração 5/(x + 4) não existe?', 'x = −4', [['x = 4', 'x + 4 = 0 quando x = −4.'], ['x = 0', 'Com x = 0 o denominador vale 4.'], ['x = 5', 'O numerador pode valer qualquer número.']], ['Denominador zero: x + 4 = 0.', 'x = −4.']),
    mc('MEDIUM', 'direct', 'simplificar-fracao', 'Simplifique (x² − 4x)/(x² − 16), com x ≠ ±4.', 'x/(x + 4)', [['−4x/(−16)', 'Não se cancelam parcelas; fatore primeiro.'], ['x/(x − 4)', 'O fator cancelado é (x − 4); sobra (x + 4) embaixo.'], ['(x − 4)/(x + 4)', 'O numerador fatora como x(x − 4).']], ['x² − 4x = x(x − 4).', 'x² − 16 = (x + 4)(x − 4).', 'Cancela (x − 4): x/(x + 4).']),
    mc('MEDIUM', 'interpretation', 'soma-fracao', 'Calcule 3/x − 1/(x + 1).', '(2x + 3)/(x(x + 1))', [['2/(x(x + 1))', '3(x + 1) − x = 2x + 3.'], ['2/1', 'Não se subtraem denominadores.'], ['(2x + 4)/(x(x + 1))', '3(x + 1) − x = 3x + 3 − x.']], ['MMC: x(x + 1).', '3(x + 1) − 1·x = 2x + 3.']),
    mc('HARD', 'multi-step', 'divisao-fracao', 'Calcule (x² − 1)/(2x) ÷ (x + 1)/(4x²), com x ≠ 0 e x ≠ −1.', '2x(x − 1)', [['(x − 1)/(8x³)', 'Para dividir, multiplique pelo inverso da segunda fração.'], ['2x(x + 1)', 'x² − 1 = (x + 1)(x − 1); cancela (x + 1).'], ['x − 1', 'Sobra também 4x²/(2x) = 2x.']], ['Inverta a segunda: (x² − 1)/(2x) · 4x²/(x + 1).', '(x + 1)(x − 1)·4x² / (2x(x + 1)).', '= 2x(x − 1).']),
    mc('HARD', 'context', 'fracao-algebrica-contexto', 'Uma torneira enche um tanque em x horas e outra em 2x horas. Que fração do tanque as duas enchem juntas em 1 hora?', '3/(2x)', [['2/(3x)', 'Some 1/x + 1/(2x) = 2/(2x) + 1/(2x).'], ['1/(3x)', 'Não se somam os tempos; somam-se as frações por hora.'], ['2/(2x)', 'Falta a parte da segunda torneira, 1/(2x).']], ['Em 1 h: 1/x e 1/(2x).', '1/x + 1/(2x) = 3/(2x).']),
  ],
});

export const M06_LESSONS = byId([t01, t02, t06, t09, t07, t08, t03, t04, t05]);
